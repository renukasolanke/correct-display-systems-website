<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/env.php';

final class Cors
{
    public static function getAllowedOrigins(): array
    {
        $raw = envValue('ALLOWED_ORIGINS');
        $origins = array_values(
            array_filter(
                array_map('trim', explode(',', $raw)),
                static fn(string $o): bool => $o !== ''
            )
        );

        if (envValue('APP_ENV', 'production') === 'local') {
            $origins[] = 'http://localhost:5173';
            $origins[] = 'http://127.0.0.1:5173';
        }

        return array_unique($origins);
    }

    /**
     * Enforces strict domain-scoped CORS headers and handles OPTIONS preflight requests.
     * Exits early with 204 (OPTIONS) or 403 (disallowed origin).
     */
    public static function handle(): void
    {
        header('Vary: Origin');

        $origin = trim((string) ($_SERVER['HTTP_ORIGIN'] ?? ''));
        if ($origin !== '') {
            $allowed = self::getAllowedOrigins();
            if (!in_array($origin, $allowed, true)) {
                http_response_code(403);
                header('Content-Type: application/json; charset=utf-8');
                echo json_encode([
                    'ok' => false,
                    'code' => 'FORBIDDEN_ORIGIN',
                    'error' => 'Cross-origin request rejected.',
                ]);
                exit;
            }

            header('Access-Control-Allow-Origin: ' . $origin);
            header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
            header('Access-Control-Allow-Headers: Content-Type, Idempotency-Key');
            header('Access-Control-Max-Age: 86400');
        }

        if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
            http_response_code(204);
            exit;
        }
    }
}
