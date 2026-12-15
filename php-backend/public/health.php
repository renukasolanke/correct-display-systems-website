<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../src/Cors.php';
require_once __DIR__ . '/../src/Security.php';

Security::sendHeaders();
Cors::handle();

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'code' => 'METHOD_NOT_ALLOWED', 'error' => 'Use GET.']);
    exit;
}

try {
    $pdo = Database::getConnection();
    $cats = (int) $pdo->query('SELECT COUNT(*) FROM categories')->fetchColumn();
    $prods = (int) $pdo->query('SELECT COUNT(*) FROM products WHERE is_active = 1')->fetchColumn();

    http_response_code(200);
    echo json_encode([
        'ok' => true,
        'database' => 'connected',
        'categoriesSeeded' => $cats,
        'activeProductsSeeded' => $prods,
        'timestampUtc' => gmdate('c'),
    ]);
} catch (DatabaseConfigurationException) {
    http_response_code(503);
    echo json_encode([
        'ok' => false,
        'database' => 'not_configured',
        'error' => 'Set DB_NAME, DB_USER, and DB_PASS in .env.',
    ]);
} catch (Throwable) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'database' => 'error',
        'error' => 'Could not connect to MySQL.',
    ]);
}
