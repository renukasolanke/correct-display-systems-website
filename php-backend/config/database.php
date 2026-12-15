<?php
declare(strict_types=1);

require_once __DIR__ . '/env.php';

final class DatabaseConfigurationException extends RuntimeException
{
}

/**
 * Singleton PDO MySQL connection configured for prepared statements and strict error mode.
 */
final class Database
{
    private static ?PDO $instance = null;

    public static function getConnection(): PDO
    {
        if (self::$instance instanceof PDO) {
            return self::$instance;
        }

        $host = envValue('DB_HOST', '127.0.0.1');
        $port = envValue('DB_PORT', '3306');
        $dbName = envValue('DB_NAME');
        $user = envValue('DB_USER');
        $pass = envValue('DB_PASS');

        if ($dbName === '' || $user === '') {
            throw new DatabaseConfigurationException(
                'MySQL database credentials (DB_NAME / DB_USER) are not configured on the PHP server.'
            );
        }

        $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4', $host, $port, $dbName);
        $options = [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ];

        self::$instance = new PDO($dsn, $user, $pass, $options);
        return self::$instance;
    }

    /**
     * Allows injecting a pre-configured PDO instance for automated testing.
     */
    public static function setConnection(?PDO $pdo): void
    {
        self::$instance = $pdo;
    }
}
