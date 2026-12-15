<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../src/Cors.php';
require_once __DIR__ . '/../src/Security.php';
require_once __DIR__ . '/../src/EnquiryValidator.php';
require_once __DIR__ . '/../src/EnquiryRepository.php';
require_once __DIR__ . '/../src/Mailer.php';

Security::sendHeaders();
Cors::handle();

if (!Security::enforceHttpsInProduction()) {
    http_response_code(403);
    echo json_encode([
        'ok' => false,
        'code' => 'HTTPS_REQUIRED',
        'error' => 'Enquiry API requests must use HTTPS in production.',
    ]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    header('Allow: POST, OPTIONS');
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'code' => 'METHOD_NOT_ALLOWED',
        'error' => 'Only POST requests are accepted at this endpoint.',
    ]);
    exit;
}

$ip = Security::getClientIp();
$ipHash = Security::hashIp($ip);

if (!Security::checkFileRateLimit($ipHash)) {
    http_response_code(429);
    echo json_encode([
        'ok' => false,
        'code' => 'RATE_LIMITED',
        'error' => 'Too many enquiry attempts from this network. Wait a few minutes before retrying.',
    ]);
    exit;
}

$rawBody = file_get_contents('php://input', false, null, 0, 32769);
if ($rawBody === false || strlen($rawBody) > 32768) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'code' => 'INVALID_JSON',
        'error' => 'Enquiry payload is missing or exceeds the 32 KB limit.',
    ]);
    exit;
}

$decoded = json_decode($rawBody, true);
if (!is_array($decoded)) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'code' => 'INVALID_JSON',
        'error' => 'Malformed JSON request body.',
    ]);
    exit;
}

try {
    $pdo = Database::getConnection();
    $headerIdemKey = trim((string) ($_SERVER['HTTP_IDEMPOTENCY_KEY'] ?? ''));

    $validation = EnquiryValidator::validate($decoded, $pdo, $headerIdemKey);
    if (!$validation['ok']) {
        http_response_code(400);
        echo json_encode([
            'ok' => false,
            'code' => 'VALIDATION_ERROR',
            'error' => $validation['error'],
            'fieldErrors' => $validation['fieldErrors'],
        ]);
        exit;
    }

    $repo = new EnquiryRepository($pdo);
    $rateLimitMax = max(1, (int) envValue('RATE_LIMIT_MAX', '8'));
    $rateWindowSec = max(60, (int) envValue('RATE_LIMIT_WINDOW_SECONDS', '900'));
    $userAgent = (string) ($_SERVER['HTTP_USER_AGENT'] ?? '');

    $saved = $repo->createEnquiry(
        $validation['data'],
        $ipHash,
        $userAgent,
        $rateLimitMax,
        $rateWindowSec
    );

    $mailOutcome = Mailer::sendNotifications($saved);
    $repo->updateEmailStatus(
        $saved['referenceNumber'],
        $mailOutcome['companyEmailStatus'],
        $mailOutcome['customerEmailStatus']
    );

    $e = $saved['enquiry'];
    $productLabel = $e['isGeneralEnquiry']
        ? $e['productName']
        : ($e['productCode'] . ' ' . $e['productName']);

    http_response_code(201);
    echo json_encode([
        'ok' => true,
        'referenceId' => $saved['referenceNumber'],
        'submittedAt' => $saved['submittedAt'],
        'message' => 'Your product enquiry has been received and saved for manufacturing review.',
        'emailNotification' => [
            'configured' => $mailOutcome['configured'],
            'companyNotified' => $mailOutcome['companyNotified'],
            'customerAcknowledged' => $mailOutcome['customerAcknowledged'],
        ],
        'enquirySummary' => [
            'fullName' => $e['fullName'],
            'normalizedMobile' => $e['normalizedMobile'],
            'email' => $e['email'],
            'cityLocation' => $e['cityLocation'],
            'productCategory' => $e['productCategory'],
            'productLabel' => $productLabel,
            'dimensionsSummary' => $e['dimensionsSummary'],
            'requiredQuantity' => $e['requiredQuantity'],
        ],
    ]);
} catch (DuplicateEnquiryException $dup) {
    http_response_code(409);
    echo json_encode([
        'ok' => false,
        'code' => 'DUPLICATE_SUBMISSION',
        'error' => $dup->getMessage(),
    ]);
} catch (RateLimitExceededException $rl) {
    http_response_code(429);
    echo json_encode([
        'ok' => false,
        'code' => 'RATE_LIMITED',
        'error' => $rl->getMessage(),
    ]);
} catch (DatabaseConfigurationException) {
    http_response_code(503);
    echo json_encode([
        'ok' => false,
        'code' => 'DATABASE_NOT_CONFIGURED',
        'error' => 'MySQL database connection is not yet configured on the PHP server. Your enquiry could not be saved.',
    ]);
} catch (PDOException $e) {
    error_log('[cds-php-api] PDO error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'code' => 'SERVER_ERROR',
        'error' => 'Unable to process your enquiry right now due to a database error. Your entered details have been kept.',
    ]);
} catch (Throwable $e) {
    error_log('[cds-php-api] Unexpected error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'code' => 'SERVER_ERROR',
        'error' => 'An unexpected server error occurred. Your entered details have been kept so you can retry.',
    ]);
}
