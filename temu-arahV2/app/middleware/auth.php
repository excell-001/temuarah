<?php
/**
 * app/middleware/auth.php
 * Guards API endpoints that require an active login session.
 * Returns JSON 401 and exits if user is not authenticated.
 */
require_once dirname(__DIR__, 2) . '/config/session.php';

function requireAuth(): void
{
    if (empty($_SESSION['user_id'])) {
        http_response_code(401);
        echo json_encode([
            'success'    => false,
            'isLoggedIn' => false,
            'message'    => 'Sesi tidak ditemukan. Silakan login kembali.',
        ]);
        exit;
    }
}
