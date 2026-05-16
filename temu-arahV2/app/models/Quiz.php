<?php
/**
 * app/models/Quiz.php
 * Thin model for quiz-result persistence (future expansion).
 */
require_once dirname(__DIR__, 2) . '/config/database.php';

class Quiz
{
    private PDO $db;

    public function __construct()
    {
        $this->db = DB::get();
    }

    /** Save a quiz result entry (for analytics / history). */
    public function saveResult(int $userId, string $dominantType): void
    {
        $stmt = $this->db->prepare(
            'INSERT INTO quiz_results (user_id, result) VALUES (?, ?)'
        );
        $stmt->execute([$userId, $dominantType]);
    }

    /** Get all results for a user. */
    public function getResults(int $userId): array
    {
        $stmt = $this->db->prepare(
            'SELECT result, created_at FROM quiz_results WHERE user_id = ? ORDER BY created_at DESC'
        );
        $stmt->execute([$userId]);
        return $stmt->fetchAll();
    }
}
