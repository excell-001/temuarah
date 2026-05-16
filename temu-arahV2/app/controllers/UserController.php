<?php
/**
 * app/controllers/UserController.php
 * Handles user profile read & update.
 */
require_once dirname(__DIR__) . '/middleware/auth.php';
require_once dirname(__DIR__) . '/models/User.php';

class UserController
{
    private User $userModel;

    public function __construct()
    {
        requireAuth();
        $this->userModel = new User();
    }

    /** GET /api/user/profile */
    public function getProfile(): void
    {
        $userId  = (int) $_SESSION['user_id'];
        $profile = $this->userModel->getProfile($userId);

        $this->json([
            'success' => true,
            'profile' => $profile ?: ['fullName' => '', 'school' => '', 'phone' => ''],
        ]);
    }

    /** POST /api/user/profile */
    public function updateProfile(): void
    {
        $data     = $this->getJson();
        $userId   = (int) $_SESSION['user_id'];
        $fullName = trim($data['fullName'] ?? '');
        $school   = trim($data['school']   ?? '');
        $phone    = trim($data['phone']    ?? '');

        // Basic phone sanitisation
        if ($phone && !preg_match('/^[0-9+\-\s()]{7,20}$/', $phone)) {
            $this->json(['success' => false, 'message' => 'Format nomor telepon tidak valid.'], 422);
            return;
        }

        $this->userModel->updateProfile($userId, $fullName, $school, $phone);
        $this->json(['success' => true, 'message' => 'Profil berhasil disimpan.']);
    }

    // ── Helpers ──────────────────────────────────────────────

    private function getJson(): array
    {
        return json_decode(file_get_contents('php://input'), true) ?? [];
    }

    private function json(array $payload, int $status = 200): void
    {
        http_response_code($status);
        header('Content-Type: application/json');
        echo json_encode($payload);
    }
}
