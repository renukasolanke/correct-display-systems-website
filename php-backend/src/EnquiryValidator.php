<?php
declare(strict_types=1);

final class EnquiryValidator
{
    public const MEASUREMENT_UNITS = ['Feet', 'Inches', 'Millimeters'];
    public const MOUNTING_OPTIONS = ['Wall Mounted', 'With Stand', 'Not Sure', 'Not Applicable'];
    public const INSTALLATION_OPTIONS = ['Yes', 'No', 'Not Sure'];

    public static function sanitizeSingleLine(mixed $value, int $maxLength): string
    {
        if (!is_string($value) && !is_numeric($value)) {
            return '';
        }
        $str = (string) $value;
        $str = preg_replace('/[\x00-\x1F\x7F]/u', ' ', $str) ?? '';
        $str = str_replace(['<', '>'], '', $str);
        $str = preg_replace('/\s+/u', ' ', $str) ?? '';
        $str = trim($str);
        return mb_substr($str, 0, $maxLength, 'UTF-8');
    }

    public static function sanitizeMultiline(mixed $value, int $maxLength): string
    {
        if (!is_string($value)) {
            return '';
        }
        $str = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
        $str = str_replace(['<', '>'], '', $str);
        $str = trim($str);
        return mb_substr($str, 0, $maxLength, 'UTF-8');
    }

    public static function normalizeIndianMobile(string $input): ?string
    {
        $digitsOnly = preg_replace('/[\s\-().]/', '', $input) ?? '';
        $national = $digitsOnly;

        if (str_starts_with($national, '+91')) {
            $national = substr($national, 3);
        } elseif (str_starts_with($national, '91') && strlen($national) === 12) {
            $national = substr($national, 2);
        } elseif (str_starts_with($national, '0') && strlen($national) === 11) {
            $national = substr($national, 1);
        }

        if (preg_match('/^[6-9]\d{9}$/', $national) === 1) {
            return '+91 ' . substr($national, 0, 5) . ' ' . substr($national, 5);
        }
        return null;
    }

    /**
     * Validates and sanitizes incoming enquiry JSON against all catalogue rules stored in MySQL.
     *
     * @return array{ok: true, data: array<string, mixed>}
     *       | array{ok: false, error: string, fieldErrors: array<string, string>, isSpam?: bool}
     */
    public static function validate(array $body, PDO $pdo, string $headerIdempotencyKey = ''): array
    {
        $websiteUrl = trim((string) ($body['websiteUrl'] ?? ''));
        if ($websiteUrl !== '') {
            return [
                'ok' => false,
                'error' => 'Automated submission rejected.',
                'fieldErrors' => [],
                'isSpam' => true,
            ];
        }

        if (isset($body['formStartedAt']) && is_numeric($body['formStartedAt'])) {
            $elapsedMs = (int) (microtime(true) * 1000) - (int) $body['formStartedAt'];
            if ($elapsedMs < 800) {
                return [
                    'ok' => false,
                    'error' => 'Submission was received too quickly. Review your details and try again.',
                    'fieldErrors' => [],
                    'isSpam' => true,
                ];
            }
        }

        $fieldErrors = [];

        $fullName = self::sanitizeSingleLine($body['fullName'] ?? '', 120);
        if (mb_strlen($fullName, 'UTF-8') < 2) {
            $fieldErrors['fullName'] = 'Enter your full name (at least 2 characters).';
        }

        $mobileRaw = self::sanitizeSingleLine($body['mobileNumber'] ?? '', 30);
        $normalizedMobile = self::normalizeIndianMobile($mobileRaw);
        if ($mobileRaw === '') {
            $fieldErrors['mobileNumber'] = 'Enter a mobile or WhatsApp number so our team can reach you.';
        } elseif ($normalizedMobile === null) {
            $fieldErrors['mobileNumber'] =
                'Enter a valid 10-digit Indian mobile number, such as 9876543210 or +91 98765 43210.';
        }

        $email = self::sanitizeSingleLine($body['email'] ?? '', 160);
        if ($email === '') {
            $fieldErrors['email'] = 'Enter your email address.';
        } elseif (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            $fieldErrors['email'] = 'Enter a valid email address like name@organization.com.';
        }

        $companyName = self::sanitizeSingleLine($body['companyName'] ?? '', 150);

        $cityLocation = self::sanitizeSingleLine($body['cityLocation'] ?? '', 120);
        if (mb_strlen($cityLocation, 'UTF-8') < 2) {
            $fieldErrors['cityLocation'] = 'Enter your city or delivery location (at least 2 characters).';
        }

        $rawCategory = self::sanitizeSingleLine($body['productCategory'] ?? '', 80);
        $rawProductCode = self::sanitizeSingleLine($body['productCode'] ?? '', 16);
        $rawProductName = self::sanitizeSingleLine($body['productName'] ?? '', 140);

        $categoryRow = null;
        if ($rawCategory !== '') {
            $stmtCat = $pdo->prepare('SELECT id, category_number, name FROM categories WHERE name = :name LIMIT 1');
            $stmtCat->execute([':name' => $rawCategory]);
            $categoryRow = $stmtCat->fetch() ?: null;
            if ($categoryRow === null) {
                $fieldErrors['productCategory'] = 'Selected product category is invalid.';
            }
        }

        $productRow = null;
        if ($rawProductCode !== '' || $rawProductName !== '') {
            $stmtProd = $pdo->prepare(
                'SELECT p.id, p.product_code, p.name, p.category_id, p.variants_json, p.sizes_label,
                        p.is_consumable_accessory, p.custom_order_allowed,
                        c.name AS category_name
                 FROM products p
                 INNER JOIN categories c ON c.id = p.category_id
                 WHERE p.is_active = 1
                   AND (LOWER(p.product_code) = LOWER(:code) OR LOWER(p.name) = LOWER(:name))
                 LIMIT 1'
            );
            $stmtProd->execute([
                ':code' => $rawProductCode !== '' ? $rawProductCode : '__NO_CODE__',
                ':name' => $rawProductName !== '' ? $rawProductName : '__NO_NAME__',
            ]);
            $productRow = $stmtProd->fetch() ?: null;

            if ($productRow === null) {
                $fieldErrors['productName'] = 'Selected product was not found in the active catalogue.';
            } elseif ($categoryRow !== null && (int) $productRow['category_id'] !== (int) $categoryRow['id']) {
                $fieldErrors['productName'] = 'Selected product does not belong to the chosen category.';
            }
        }

        $isConsumable = $productRow !== null && (int) $productRow['is_consumable_accessory'] === 1;
        $prodNumericId = $productRow !== null ? (int) $productRow['id'] : 0;
        $isStandOnly = $prodNumericId >= 49 && $prodNumericId <= 54;
        $isAccessoryOrProfile = $prodNumericId >= 55;
        $isBuiltInStand = $productRow !== null && $productRow['category_name'] === 'Boards With Stands';

        $showDimensions = !$isConsumable;
        $showMounting = $productRow === null || (!$isAccessoryOrProfile && !$isStandOnly && !$isBuiltInStand);
        $showInstallation = !$isConsumable;

        // Quantity validation
        $qtyRaw = $body['requiredQuantity'] ?? null;
        $qtyFiltered = filter_var($qtyRaw, FILTER_VALIDATE_INT, [
            'options' => ['min_range' => 1, 'max_range' => 100000],
        ]);
        if ($qtyFiltered === false) {
            $fieldErrors['requiredQuantity'] = 'Enter a whole-number quantity of 1 or more.';
        }

        // Dimensions & Unit validation
        $boardHeight = null;
        $boardWidth = null;
        $measurementUnitRaw = self::sanitizeSingleLine($body['measurementUnit'] ?? 'Feet', 20);
        $measurementUnit = in_array($measurementUnitRaw, self::MEASUREMENT_UNITS, true)
            ? $measurementUnitRaw
            : 'Feet';
        $standardSizeSelection = self::sanitizeSingleLine($body['standardSizeSelection'] ?? '', 120);

        if ($showDimensions) {
            $hRaw = $body['boardHeight'] ?? null;
            if ($hRaw !== null && $hRaw !== '') {
                if (!is_numeric($hRaw) || (float) $hRaw <= 0 || (float) $hRaw > 10000) {
                    $fieldErrors['boardHeight'] = 'Enter a positive height value, or leave blank.';
                } else {
                    $boardHeight = round((float) $hRaw, 2);
                }
            }

            $wRaw = $body['boardWidth'] ?? null;
            if ($wRaw !== null && $wRaw !== '') {
                if (!is_numeric($wRaw) || (float) $wRaw <= 0 || (float) $wRaw > 10000) {
                    $fieldErrors['boardWidth'] = 'Enter a positive width value, or leave blank.';
                } else {
                    $boardWidth = round((float) $wRaw, 2);
                }
            }
        }

        // Surface preference strictly matched against catalogue variants
        $rawSurface = self::sanitizeSingleLine($body['surfacePreference'] ?? '', 120);
        $surfacePreference = 'To be recommended';
        if ($productRow !== null) {
            $variants = json_decode((string) $productRow['variants_json'], true);
            $variants = is_array($variants) ? $variants : [];
            if ($rawSurface !== '' && in_array($rawSurface, $variants, true)) {
                $surfacePreference = $rawSurface;
            } elseif ($rawSurface !== '' && count($variants) > 0) {
                $fieldErrors['surfacePreference'] =
                    'Surface preference must match an option confirmed for this product.';
            } else {
                $surfacePreference = $variants[0] ?? 'Standard specification';
            }
        }

        // Mounting preference
        $rawMounting = self::sanitizeSingleLine($body['mountingPreference'] ?? '', 40);
        $mountingPreference = 'Not Applicable';
        if ($showMounting) {
            $mountingPreference = in_array($rawMounting, ['Wall Mounted', 'With Stand', 'Not Sure'], true)
                ? $rawMounting
                : 'Not Sure';
        } elseif ($isBuiltInStand) {
            $mountingPreference = 'With Stand';
        }

        // Installation requirement
        $rawInstall = self::sanitizeSingleLine($body['installationRequired'] ?? '', 20);
        $installationRequired = 'Not Sure';
        if (!$showInstallation) {
            $installationRequired = 'No';
        } elseif (in_array($rawInstall, self::INSTALLATION_OPTIONS, true)) {
            $installationRequired = $rawInstall;
        } else {
            $fieldErrors['installationRequired'] = 'Please select Yes, No, or Not Sure for installation.';
        }

        $additionalRequirements = self::sanitizeMultiline($body['additionalRequirements'] ?? '', 2000);

        if (($body['consentAccepted'] ?? false) !== true) {
            $fieldErrors['consentAccepted'] = 'Confirm contact consent above before sending your enquiry.';
        }

        if (count($fieldErrors) > 0) {
            return [
                'ok' => false,
                'error' => 'Review the highlighted fields below and correct any missing or invalid entries.',
                'fieldErrors' => $fieldErrors,
            ];
        }

        // Idempotency key sanitization (from header or body, or deterministic fallback per payload+bucket)
        $rawIdempotency = trim($headerIdempotencyKey !== '' ? $headerIdempotencyKey : (string) ($body['idempotencyKey'] ?? ''));
        $cleanIdempotency = preg_replace('/[^A-Za-z0-9_\-]/', '', $rawIdempotency) ?? '';
        if (strlen($cleanIdempotency) < 16 || strlen($cleanIdempotency) > 128) {
            $cleanIdempotency = hash('sha256', strtolower($email) . '|' . ($productRow['product_code'] ?? 'GENERAL') . '|' . (string) $qtyFiltered . '|' . gmdate('YmdHi'));
        }

        // Dimensions summary
        $dimensionsSummary = 'Not specified (To be confirmed)';
        if ($isConsumable) {
            $dimensionsSummary = ($productRow['sizes_label'] ?? '') !== ''
                ? (string) $productRow['sizes_label']
                : 'As per stocked SKU (Custom sizes N/A)';
        } elseif ($boardHeight !== null && $boardWidth !== null) {
            $dimensionsSummary = sprintf(
                '%s x %s %s (Custom dimensions, subject to manufacturing confirmation)',
                rtrim(rtrim(number_format($boardHeight, 2, '.', ''), '0'), '.'),
                rtrim(rtrim(number_format($boardWidth, 2, '.', ''), '0'), '.'),
                $measurementUnit
            );
        } elseif ($boardHeight !== null || $boardWidth !== null) {
            $val = $boardHeight ?? $boardWidth;
            $lbl = $boardHeight !== null ? 'Height' : 'Width';
            $dimensionsSummary = sprintf(
                '%s: %s %s (Partial dimension, subject to manufacturing confirmation)',
                $lbl,
                rtrim(rtrim(number_format((float) $val, 2, '.', ''), '0'), '.'),
                $measurementUnit
            );
        } elseif ($standardSizeSelection !== '') {
            $dimensionsSummary = $standardSizeSelection;
        }

        return [
            'ok' => true,
            'data' => [
                'idempotencyKey' => $cleanIdempotency,
                'fullName' => $fullName,
                'mobileNumber' => $mobileRaw,
                'normalizedMobile' => $normalizedMobile,
                'email' => $email,
                'emailNormalized' => strtolower($email),
                'companyName' => $companyName,
                'cityLocation' => $cityLocation,
                'categoryId' => $productRow !== null
                    ? (int) $productRow['category_id']
                    : ($categoryRow !== null ? (int) $categoryRow['id'] : null),
                'productId' => $productRow !== null ? (int) $productRow['id'] : null,
                'productCategory' => $productRow !== null
                    ? (string) $productRow['category_name']
                    : ($categoryRow !== null ? (string) $categoryRow['name'] : 'General / Unspecified'),
                'productCode' => $productRow !== null ? (string) $productRow['product_code'] : 'GENERAL',
                'productName' => $productRow !== null
                    ? (string) $productRow['name']
                    : 'Not Sure / General Product Recommendation',
                'isGeneralEnquiry' => $productRow === null,
                'requiredQuantity' => (int) $qtyFiltered,
                'boardHeight' => $boardHeight,
                'boardWidth' => $boardWidth,
                'measurementUnit' => $showDimensions ? $measurementUnit : null,
                'standardSizeSelection' => $showDimensions ? $standardSizeSelection : '',
                'dimensionsSummary' => $dimensionsSummary,
                'surfacePreference' => $surfacePreference,
                'mountingPreference' => $mountingPreference,
                'installationRequired' => $installationRequired,
                'additionalRequirements' => $additionalRequirements,
            ],
        ];
    }
}
