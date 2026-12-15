<?php
declare(strict_types=1);

final class DuplicateEnquiryException extends RuntimeException
{
    public function __construct(public readonly string $existingReferenceNumber)
    {
        parent::__construct(
            'A matching enquiry was already received moments ago (Reference: ' . $existingReferenceNumber . ').'
        );
    }
}

final class RateLimitExceededException extends RuntimeException
{
}

final class EnquiryRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    public static function generateReferenceNumber(): string
    {
        $datePart = gmdate('Ymd');
        $randomHex = strtoupper(bin2hex(random_bytes(3)));
        return 'CDS-' . $datePart . '-' . $randomHex;
    }

    /**
     * Checks IP submission rate in the database, prevents idempotency & 90s duplicates,
     * upserts customer, and inserts the enquiry cleanly in an atomic PDO transaction.
     *
     * @param array<string, mixed> $validated
     * @return array<string, mixed>
     */
    public function createEnquiry(
        array $validated,
        string $ipHash,
        string $userAgent,
        int $rateLimitMax = 8,
        int $rateWindowSeconds = 900
    ): array {
        // 1. Database-level IP rate check
        $windowCutoff = gmdate('Y-m-d H:i:s', time() - $rateWindowSeconds);
        $stmtRate = $this->pdo->prepare(
            'SELECT COUNT(*) FROM enquiries WHERE ip_hash = :ip_hash AND created_at >= :cutoff'
        );
        $stmtRate->execute([
            ':ip_hash' => $ipHash,
            ':cutoff' => $windowCutoff,
        ]);
        if ((int) $stmtRate->fetchColumn() >= $rateLimitMax) {
            throw new RateLimitExceededException(
                'Too many enquiry attempts from this network. Wait a few minutes before retrying.'
            );
        }

        $this->pdo->beginTransaction();

        try {
            // 2. Idempotency key check
            $stmtIdem = $this->pdo->prepare(
                'SELECT reference_number FROM enquiries WHERE idempotency_key = :idem LIMIT 1'
            );
            $stmtIdem->execute([':idem' => $validated['idempotencyKey']]);
            $existingRef = $stmtIdem->fetchColumn();
            if (is_string($existingRef) && $existingRef !== '') {
                $this->pdo->rollBack();
                throw new DuplicateEnquiryException($existingRef);
            }

            // 3. 90-second identical submission guard
            $dupCutoff = gmdate('Y-m-d H:i:s', time() - 90);
            $stmtDup = $this->pdo->prepare(
                'SELECT e.reference_number
                 FROM enquiries e
                 INNER JOIN customers c ON c.id = e.customer_id
                 WHERE c.email_normalized = :email_norm
                   AND e.product_code = :prod_code
                   AND e.required_quantity = :qty
                   AND e.dimensions_summary = :dims
                   AND e.created_at >= :cutoff
                 LIMIT 1'
            );
            $stmtDup->execute([
                ':email_norm' => $validated['emailNormalized'],
                ':prod_code' => $validated['productCode'],
                ':qty' => $validated['requiredQuantity'],
                ':dims' => $validated['dimensionsSummary'],
                ':cutoff' => $dupCutoff,
            ]);
            $recentRef = $stmtDup->fetchColumn();
            if (is_string($recentRef) && $recentRef !== '') {
                $this->pdo->rollBack();
                throw new DuplicateEnquiryException($recentRef);
            }

            // 4. Upsert customer (portable SQL across MySQL/SQLite)
            $stmtCust = $this->pdo->prepare(
                'SELECT id FROM customers WHERE email_normalized = :email_norm LIMIT 1'
            );
            $stmtCust->execute([':email_norm' => $validated['emailNormalized']]);
            $customerId = $stmtCust->fetchColumn();

            $nowUtc = gmdate('Y-m-d H:i:s');
            if ($customerId !== false) {
                $customerId = (int) $customerId;
                $stmtUpd = $this->pdo->prepare(
                    'UPDATE customers
                     SET full_name = :full_name,
                         email = :email,
                         mobile_number = :mobile,
                         normalized_mobile = :norm_mobile,
                         company_name = :company,
                         city_location = :city,
                         updated_at = :updated_at
                     WHERE id = :id'
                );
                $stmtUpd->execute([
                    ':full_name' => $validated['fullName'],
                    ':email' => $validated['email'],
                    ':mobile' => $validated['mobileNumber'],
                    ':norm_mobile' => $validated['normalizedMobile'],
                    ':company' => $validated['companyName'],
                    ':city' => $validated['cityLocation'],
                    ':updated_at' => $nowUtc,
                    ':id' => $customerId,
                ]);
            } else {
                $stmtInsCust = $this->pdo->prepare(
                    'INSERT INTO customers
                     (full_name, email, email_normalized, mobile_number, normalized_mobile, company_name, city_location, created_at, updated_at)
                     VALUES (:full_name, :email, :email_norm, :mobile, :norm_mobile, :company, :city, :created_at, :updated_at)'
                );
                $stmtInsCust->execute([
                    ':full_name' => $validated['fullName'],
                    ':email' => $validated['email'],
                    ':email_norm' => $validated['emailNormalized'],
                    ':mobile' => $validated['mobileNumber'],
                    ':norm_mobile' => $validated['normalizedMobile'],
                    ':company' => $validated['companyName'],
                    ':city' => $validated['cityLocation'],
                    ':created_at' => $nowUtc,
                    ':updated_at' => $nowUtc,
                ]);
                $customerId = (int) $this->pdo->lastInsertId();
            }

            // 5. Insert enquiry with unique reference number
            $referenceNumber = self::generateReferenceNumber();
            $stmtEnq = $this->pdo->prepare(
                'INSERT INTO enquiries (
                    reference_number, idempotency_key, customer_id, category_id, product_id,
                    product_code, product_name, product_category, is_general_enquiry,
                    required_quantity, board_height, board_width, measurement_unit,
                    standard_size_selection, dimensions_summary, surface_preference,
                    mounting_preference, installation_required, additional_requirements,
                    consent_accepted, consent_accepted_at, status,
                    company_email_status, customer_email_status, ip_hash, user_agent,
                    created_at, updated_at
                 ) VALUES (
                    :reference_number, :idempotency_key, :customer_id, :category_id, :product_id,
                    :product_code, :product_name, :product_category, :is_general_enquiry,
                    :required_quantity, :board_height, :board_width, :measurement_unit,
                    :standard_size_selection, :dimensions_summary, :surface_preference,
                    :mounting_preference, :installation_required, :additional_requirements,
                    1, :consent_accepted_at, :status,
                    :company_email_status, :customer_email_status, :ip_hash, :user_agent,
                    :created_at, :updated_at
                 )'
            );
            $stmtEnq->execute([
                ':reference_number' => $referenceNumber,
                ':idempotency_key' => $validated['idempotencyKey'],
                ':customer_id' => $customerId,
                ':category_id' => $validated['categoryId'],
                ':product_id' => $validated['productId'],
                ':product_code' => $validated['productCode'],
                ':product_name' => $validated['productName'],
                ':product_category' => $validated['productCategory'],
                ':is_general_enquiry' => $validated['isGeneralEnquiry'] ? 1 : 0,
                ':required_quantity' => $validated['requiredQuantity'],
                ':board_height' => $validated['boardHeight'],
                ':board_width' => $validated['boardWidth'],
                ':measurement_unit' => $validated['measurementUnit'],
                ':standard_size_selection' => $validated['standardSizeSelection'],
                ':dimensions_summary' => $validated['dimensionsSummary'],
                ':surface_preference' => $validated['surfacePreference'],
                ':mounting_preference' => $validated['mountingPreference'],
                ':installation_required' => $validated['installationRequired'],
                ':additional_requirements' => $validated['additionalRequirements'],
                ':consent_accepted_at' => $nowUtc,
                ':status' => 'new',
                ':company_email_status' => 'not_configured',
                ':customer_email_status' => 'not_configured',
                ':ip_hash' => $ipHash,
                ':user_agent' => mb_substr($userAgent, 0, 255, 'UTF-8'),
                ':created_at' => $nowUtc,
                ':updated_at' => $nowUtc,
            ]);

            $enquiryId = (int) $this->pdo->lastInsertId();
            $this->pdo->commit();

            return [
                'enquiryId' => $enquiryId,
                'customerId' => $customerId,
                'referenceNumber' => $referenceNumber,
                'submittedAt' => gmdate('c'),
                'enquiry' => $validated,
            ];
        } catch (Throwable $e) {
            if ($this->pdo->inTransaction()) {
                $this->pdo->rollBack();
            }
            throw $e;
        }
    }

    public function updateEmailStatus(
        string $referenceNumber,
        string $companyStatus,
        string $customerStatus
    ): void {
        $stmt = $this->pdo->prepare(
            'UPDATE enquiries
             SET company_email_status = :company_status,
                 customer_email_status = :customer_status,
                 updated_at = :updated_at
             WHERE reference_number = :ref'
        );
        $stmt->execute([
            ':company_status' => $companyStatus,
            ':customer_status' => $customerStatus,
            ':updated_at' => gmdate('Y-m-d H:i:s'),
            ':ref' => $referenceNumber,
        ]);
    }
}
