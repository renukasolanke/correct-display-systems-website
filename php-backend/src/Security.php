<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/env.php';

final class Security
{
    public static function sendHeaders(): void
    {
        header('Content-Type: application/json; charset=utf-8');
        header('X-Content-Type-Options: nosniff');
        header('X-Frame-Options: DENY');
        header('Referrer-Policy: strict-origin-when-cross-origin');
        header('Cache-Control: no-store, no-cache, must-revalidate');
    }

    public static function enforceHttpsInProduction(): bool
    {
        if (envValue('APP_ENV', 'production') !== 'production') {
            return true;
        }

        $https = strtolower((string) ($_SERVER['HTTPS'] ?? ''));
        $forwardedProto = strtolower((string) ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? ''));
        $port = (string) ($_SERVER['SERVER_PORT'] ?? '');

        return $https === 'on' || $https === '1' || $forwardedProto === 'https' || $port === '443';
    }

    public static function getClientIp(): string
    {
        $forwarded = trim((string) ($_SERVER['HTTP_X_FORWARDED_FOR'] ?? ''));
        if ($forwarded !== '') {
            $parts = explode(',', $forwarded);
            $first = trim($parts[0]);
            if (filter_var($first, FILTER_VALIDATE_IP)) {
                return $first;
            }
        }

        $remote = trim((string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'));
        return filter_var($remote, FILTER_VALIDATE_IP) ? $remote : '0.0.0.0';
    }

    public static function hashIp(string $ip): string
    {
        $salt = envValue('IP_HASH_SALT', 'cds-default-salt-change-in-production');
        return hash('sha256', $salt . '|' . $ip);
    }

    /**
     * Lightweight filesystem sliding-window rate limiter to absorb request floods
     * before hitting MySQL.
     */
    public static function checkFileRateLimit(string $ipHash): bool
    {
        $maxRequests = max(1, (int) envValue('RATE_LIMIT_MAX', '8'));
        $windowSeconds = max(60, (int) envValue('RATE_LIMIT_WINDOW_SECONDS', '900'));

        $dir = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'cds_rate_limits';
        if (!is_dir($dir)) {
            @mkdir($dir, 0750, true);
        }

        $file = $dir . DIRECTORY_SEPARATOR . $ipHash . '.json';
        $fh = @fopen($file, 'c+');
        if ($fh === false) {
            return true; // Fail open on temp permissions without crashing valid requests
        }

        try {
            if (!flock($fh, LOCK_EX)) {
                return true;
            }
            $now = time();
            $raw = stream_get_contents($fh);
            $data = is_string($raw) && $raw !== '' ? json_decode($raw, true) : null;

            $timestamps = [];
            if (is_array($data) && isset($data['hits']) && is_array($data['hits'])) {
                foreach ($data['hits'] as $ts) {
                    if (is_int($ts) && ($now - $ts) < $windowSeconds) {
                        $timestamps[] = $ts;
                    }
                }
            }

            if (count($timestamps) >= $maxRequests) {
                return false;
            }

            $timestamps[] = $now;
            ftruncate($fh, 0);
            rewind($fh);
            fwrite($fh, json_encode(['hits' => $timestamps]));
            fflush($fh);
            return true;
        } finally {
            flock($fh, LOCK_UN);
            fclose($fh);
        }
    }
}
