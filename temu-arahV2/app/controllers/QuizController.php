<?php
/**
 * app/controllers/QuizController.php
 * Handles quiz progress: load user data (profile + progress) and save.
 */
require_once dirname(__DIR__) . '/middleware/auth.php';
require_once dirname(__DIR__) . '/models/User.php';

class QuizController
{
    private User $userModel;

    public function __construct()
    {
        requireAuth();
        $this->userModel = new User();
    }

    /**
     * GET /api/quiz/data
     * Returns full user context: profile + progress.
     */
    public function getData(): void
    {
        $userId   = (int) $_SESSION['user_id'];
        $profile  = $this->userModel->getProfile($userId);
        $progress = $this->userModel->getProgress($userId);

        // Decode stored JSON columns
        $answers        = json_decode($progress['answers']        ?? '[]',   true) ?: [];
        $results        = json_decode($progress['results']        ?? 'null', true);
        $roadmapProgress = json_decode($progress['roadmapProgress'] ?? '{}',  true) ?: [];

        // PHP encodes empty arrays as [] — keep as object for JS
        if (empty($roadmapProgress)) {
            $roadmapProgress = new stdClass();
        }

        $this->json([
            'success'    => true,
            'isLoggedIn' => true,
            'email'      => $_SESSION['email'],
            'profile'    => $profile ?: ['fullName' => '', 'school' => '', 'phone' => ''],
            'progress'   => [
                'answers'         => $answers,
                'results'         => $results,
                'roadmapProgress' => $roadmapProgress,
            ],
        ]);
    }

    /**
     * POST /api/quiz/save
     * Accepts { type: 'progress'|'profile', ...fields }
     */
    public function save(): void
    {
        $data   = $this->getJson();
        $userId = (int) $_SESSION['user_id'];
        $type   = $data['type'] ?? '';

        if ($type === 'profile') {
            $this->userModel->updateProfile(
                $userId,
                trim($data['fullName'] ?? ''),
                trim($data['school']   ?? ''),
                trim($data['phone']    ?? '')
            );
            $this->json(['success' => true, 'message' => 'Profil disimpan.']);
            return;
        }

        if ($type === 'progress') {
            $fields = [];

            if (isset($data['answers'])) {
                $fields['answers'] = json_encode($data['answers']);
            }
            if (array_key_exists('results', $data)) {
                $fields['results'] = json_encode($data['results']);
            }
            if (isset($data['roadmapProgress'])) {
                $fields['roadmap_progress'] = json_encode($data['roadmapProgress']);
            }

            $this->userModel->updateProgress($userId, $fields);
            $this->json(['success' => true, 'message' => 'Progress disimpan.']);
            return;
        }

        $this->json(['success' => false, 'message' => 'Tipe request tidak dikenal.'], 400);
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
