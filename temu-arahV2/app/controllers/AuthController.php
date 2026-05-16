<?php
/**
 * app/controllers/AuthController.php
 * Handles login, register, logout, and current-user check.
 */
require_once dirname(__DIR__, 2) . '/config/session.php';
require_once dirname(__DIR__) . '/models/User.php';

class AuthController
{
    private User $userModel;

    public function __construct()
    {
        $this->userModel = new User();
    }

    /** POST /api/auth/login */
    public function login(): void
    {
        $data = $this->getJson();

        $email    = trim($data['email']    ?? '');
        $password = trim($data['password'] ?? '');

        if (!$email || !$password) {
            $this->json(['success' => false, 'message' => 'Email dan password wajib diisi.'], 422);
            return;
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->json(['success' => false, 'message' => 'Format email tidak valid.'], 422);
            return;
        }

        $user = $this->userModel->findByEmail($email);

        if (!$user || !password_verify($password, $user['password'])) {
            $this->json(['success' => false, 'message' => 'Email atau password salah.'], 401);
            return;
        }

        session_regenerate_id(true);
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['email']   = $user['email'];

        $this->json(['success' => true, 'message' => 'Login berhasil.']);
    }

    /** POST /api/auth/register */
    public function register(): void
    {
        $data = $this->getJson();

        $email    = trim($data['email']    ?? '');
        $password = trim($data['password'] ?? '');

        if (!$email || !$password) {
            $this->json(['success' => false, 'message' => 'Email dan password wajib diisi.'], 422);
            return;
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->json(['success' => false, 'message' => 'Format email tidak valid.'], 422);
            return;
        }

        if (strlen($password) < 6) {
            $this->json(['success' => false, 'message' => 'Password minimal 6 karakter.'], 422);
            return;
        }

        if ($this->userModel->findByEmail($email)) {
            $this->json(['success' => false, 'message' => 'Email sudah terdaftar.'], 409);
            return;
        }

        $hashed = password_hash($password, PASSWORD_BCRYPT);
        $userId = $this->userModel->create($email, $hashed);
        $this->userModel->initUserData($userId);

        session_regenerate_id(true);
        $_SESSION['user_id'] = $userId;
        $_SESSION['email']   = $email;

        $this->json(['success' => true, 'message' => 'Registrasi berhasil.'], 201);
    }

    /** POST /api/auth/logout */
    public function logout(): void
    {
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $p = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
        }
        session_destroy();
        $this->json(['success' => true, 'message' => 'Berhasil logout.']);
    }

    /** GET /api/auth/me */
    public function me(): void
    {
        if (empty($_SESSION['user_id'])) {
            $this->json(['success' => false, 'isLoggedIn' => false, 'message' => 'Belum login.']);
            return;
        }
        $this->json(['success' => true, 'isLoggedIn' => true, 'email' => $_SESSION['email']]);
    }

    // ── Helpers ──────────────────────────────────────────────

    private function getJson(): array
    {
        $raw = file_get_contents('php://input');
        return json_decode($raw, true) ?? [];
    }

    private function json(array $payload, int $status = 200): void
    {
        http_response_code($status);
        header('Content-Type: application/json');
        echo json_encode($payload);
    }
}
