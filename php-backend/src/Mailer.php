<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/env.php';

/**
 * Dependency-free encrypted SMTP client using PHP streams + OpenSSL.
 * Works cleanly on Hostinger shared hosting without requiring Composer.
 */
final class Mailer
{
    public static function esc(string $value): string
    {
        return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }

    /**
     * Dispatches company alert and customer confirmation emails after DB save.
     *
     * @param array<string, mixed> $record
     * @return array{configured: bool, companyNotified: bool, customerAcknowledged: bool, companyEmailStatus: string, customerEmailStatus: string}
     */
    public static function sendNotifications(array $record): array
    {
        $host = envValue('SMTP_HOST');
        $port = (int) envValue('SMTP_PORT', '465');
        $encryption = strtolower(envValue('SMTP_ENCRYPTION', 'ssl'));
        $user = envValue('SMTP_USER');
        $pass = envValue('SMTP_PASS');
        $from = envValue('SMTP_FROM', $user);
        $fromName = envValue('SMTP_FROM_NAME', 'Correct Display Systems');
        $companyEmail = envValue('COMPANY_ENQUIRY_EMAIL');

        if ($host === '' || $user === '' || $pass === '' || $from === '' || $companyEmail === '') {
            return [
                'configured' => false,
                'companyNotified' => false,
                'customerAcknowledged' => false,
                'companyEmailStatus' => 'not_configured',
                'customerEmailStatus' => 'not_configured',
            ];
        }

        $e = $record['enquiry'];
        $ref = (string) $record['referenceNumber'];
        $productLabel = $e['isGeneralEnquiry']
            ? $e['productName']
            : ($e['productCode'] . ' ' . $e['productName']);

        $rows = [
            ['Reference Number', $ref],
            ['Full Name', $e['fullName']],
            ['Mobile Number', $e['normalizedMobile']],
            ['Email', $e['email']],
            ['Company / Organization', $e['companyName'] !== '' ? $e['companyName'] : 'Not specified'],
            ['City / Location', $e['cityLocation']],
            ['Product Category', $e['productCategory']],
            ['Product', $productLabel],
            ['Required Quantity', (string) $e['requiredQuantity']],
            ['Dimensions', $e['dimensionsSummary']],
            ['Surface Preference', $e['surfacePreference']],
            ['Mounting Preference', $e['mountingPreference']],
            ['Installation Required', $e['installationRequired']],
            ['Additional Requirements', $e['additionalRequirements'] !== '' ? $e['additionalRequirements'] : 'None'],
        ];

        $rowsHtml = '';
        foreach ($rows as [$label, $val]) {
            $rowsHtml .= '<tr>'
                . '<td style="padding:8px 10px;border:1px solid #E5E2E0;font-weight:600;background:#F9F8F7;width:38%;">' . self::esc($label) . '</td>'
                . '<td style="padding:8px 10px;border:1px solid #E5E2E0;">' . self::esc($val) . '</td>'
                . '</tr>';
        }

        $companyHtml = '<div style="font-family:Inter,Arial,sans-serif;color:#141414;max-width:640px;">'
            . '<div style="background:#141414;color:#FFFFFF;padding:16px 20px;border-bottom:3px solid #D41918;">'
            . '<h2 style="margin:0;font-size:18px;">New Product Enquiry - ' . self::esc($ref) . '</h2>'
            . '</div>'
            . '<table style="width:100%;border-collapse:collapse;margin-top:12px;font-size:14px;"><tbody>'
            . $rowsHtml
            . '</tbody></table></div>';

        $customerHtml = '<div style="font-family:Inter,Arial,sans-serif;color:#141414;max-width:600px;">'
            . '<div style="background:#141414;color:#FFFFFF;padding:16px 20px;border-bottom:3px solid #D41918;">'
            . '<h2 style="margin:0;font-size:18px;">Enquiry Received - Correct Display Systems</h2>'
            . '</div>'
            . '<div style="padding:18px 20px;border:1px solid #E5E2E0;">'
            . '<p style="margin-top:0;">Dear ' . self::esc($e['fullName']) . ',</p>'
            . '<p>Thank you for contacting Correct Display Systems. Your enquiry has been recorded for manufacturing and specification review.</p>'
            . '<p style="padding:10px 14px;background:#FDF5F4;border:1px solid #EAC0BC;color:#9A2B0E;font-weight:700;">'
            . 'Enquiry Reference Number: ' . self::esc($ref)
            . '</p>'
            . '<ul style="padding-left:18px;">'
            . '<li><strong>Product:</strong> ' . self::esc($productLabel) . '</li>'
            . '<li><strong>Category:</strong> ' . self::esc($e['productCategory']) . '</li>'
            . '<li><strong>Quantity:</strong> ' . self::esc((string) $e['requiredQuantity']) . '</li>'
            . '<li><strong>Dimensions:</strong> ' . self::esc($e['dimensionsSummary']) . '</li>'
            . '<li><strong>Location:</strong> ' . self::esc($e['cityLocation']) . '</li>'
            . '</ul>'
            . '<p style="font-size:13px;color:#555555;">Note: Standard sizes, 4 x 10 ft special orders, and custom dimensions remain subject to manufacturing confirmation prior to order acceptance.</p>'
            . '</div></div>';

        $companySent = self::sendSmtpEmail(
            $host,
            $port,
            $encryption,
            $user,
            $pass,
            $from,
            $fromName,
            $companyEmail,
            $e['email'],
            '[' . $ref . '] Product Enquiry: ' . $productLabel . ' (Qty: ' . $e['requiredQuantity'] . ')',
            $companyHtml
        );

        $customerSent = self::sendSmtpEmail(
            $host,
            $port,
            $encryption,
            $user,
            $pass,
            $from,
            $fromName,
            $e['email'],
            $companyEmail,
            'Enquiry Confirmation [' . $ref . '] - Correct Display Systems',
            $customerHtml
        );

        return [
            'configured' => true,
            'companyNotified' => $companySent,
            'customerAcknowledged' => $customerSent,
            'companyEmailStatus' => $companySent ? 'sent' : 'failed',
            'customerEmailStatus' => $customerSent ? 'sent' : 'failed',
        ];
    }

    private static function sendSmtpEmail(
        string $host,
        int $port,
        string $encryption,
        string $user,
        string $pass,
        string $from,
        string $fromName,
        string $to,
        string $replyTo,
        string $subject,
        string $htmlBody
    ): bool {
        $transport = $encryption === 'ssl' ? 'ssl://' . $host : $host;
        $socket = @stream_socket_client($transport . ':' . $port, $errno, $errstr, 10);
        if (!is_resource($socket)) {
            return false;
        }

        stream_set_timeout($socket, 10);

        $read = static function () use ($socket): string {
            $resp = '';
            while (($line = fgets($socket, 515)) !== false) {
                $resp .= $line;
                if (isset($line[3]) && $line[3] === ' ') {
                    break;
                }
            }
            return $resp;
        };

        $cmd = static function (string $command, string $expectPrefix) use ($socket, $read): bool {
            fwrite($socket, $command . "\r\n");
            $resp = $read();
            return str_starts_with($resp, $expectPrefix);
        };

        try {
            if (!str_starts_with($read(), '220')) {
                return false;
            }
            $serverHost = $_SERVER['SERVER_NAME'] ?? 'localhost';
            if (!$cmd('EHLO ' . $serverHost, '250')) {
                return false;
            }
            if ($encryption === 'tls') {
                if (!$cmd('STARTTLS', '220')) {
                    return false;
                }
                if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                    return false;
                }
                if (!$cmd('EHLO ' . $serverHost, '250')) {
                    return false;
                }
            }
            if (!$cmd('AUTH LOGIN', '334')) {
                return false;
            }
            if (!$cmd(base64_encode($user), '334')) {
                return false;
            }
            if (!$cmd(base64_encode($pass), '235')) {
                return false;
            }
            if (!$cmd('MAIL FROM:<' . $from . '>', '250')) {
                return false;
            }
            if (!$cmd('RCPT TO:<' . $to . '>', '250')) {
                return false;
            }
            if (!$cmd('DATA', '354')) {
                return false;
            }

            $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
            $safeFromName = str_replace(["\r", "\n"], '', $fromName);
            $safeReplyTo = str_replace(["\r", "\n"], '', $replyTo);
            $headers = [
                'Date: ' . gmdate('r'),
                'From: "' . addslashes($safeFromName) . '" <' . $from . '>',
                'To: <' . $to . '>',
                'Reply-To: <' . $safeReplyTo . '>',
                'Subject: ' . $encodedSubject,
                'MIME-Version: 1.0',
                'Content-Type: text/html; charset=UTF-8',
                'Content-Transfer-Encoding: base64',
            ];

            $payload = implode("\r\n", $headers)
                . "\r\n\r\n"
                . chunk_split(base64_encode($htmlBody))
                . "\r\n.";

            if (!$cmd($payload, '250')) {
                return false;
            }
            $cmd('QUIT', '221');
            return true;
        } catch (Throwable) {
            return false;
        } finally {
            fclose($socket);
        }
    }
}
