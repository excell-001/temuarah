<?php
/**
 * config/session.php
 * Centralized, hardened session bootstrap.
 * Always require this before session_start() anywhere.
 */
require_once __DIR__ . '/env.php';

if (session_status() === PHP_SESSION_NONE) {
    $cookieParams = [
        'lifetime' => (int)(SESSION_LIFETIME ?? 7200),
        'path'     => '/',
        'secure'   => isset($_SERVER['HTTPS']),
        'httponly' => true,
        'samesite' => 'Strict',
    ];
    session_set_cookie_params($cookieParams);
    session_name(SESSION_NAME ?? 'temu_arah_sess');
    session_start();

    // Session fixation protection: regenerate ID on fresh sessions
    if (empty($_SESSION['_initiated'])) {
        session_regenerate_id(true);
        $_SESSION['_initiated'] = true;
    }
}
