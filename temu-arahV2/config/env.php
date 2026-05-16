<?php
/**
 * config/env.php
 * Loads .env variables into PHP constants.
 */
$envFile = dirname(__DIR__) . '/.env';

if (!file_exists($envFile)) {
    die(json_encode(['success' => false, 'message' => 'File .env tidak ditemukan.']));
}

$lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
foreach ($lines as $line) {
    if (str_starts_with(trim($line), '#')) continue;
    if (!str_contains($line, '=')) continue;

    [$key, $value] = explode('=', $line, 2);
    $key   = trim($key);
    $value = trim($value, " \t\n\r\0\x0B\"");

    if (!defined($key)) {
        define($key, $value);
    }
}
