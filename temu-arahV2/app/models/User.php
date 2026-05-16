<?php
/**
 * app/models/User.php
 * All DB operations related to users, profiles, and progress.
 */
require_once dirname(__DIR__, 2) . '/config/database.php';

class User
{
    private PDO $db;

    public function __construct()
    {
        $this->db = DB::get();
    }

    /** Find user by email. Returns row or false. */
    public function findByEmail(string $email): array|false
    {
        $stmt = $this->db->prepare(
            'SELECT id, email, password FROM users WHERE email = ? LIMIT 1'
        );
        $stmt->execute([$email]);
        return $stmt->fetch();
    }

    /** Find user by ID. Returns row or false. */
    public function findById(int $id): array|false
    {
        $stmt = $this->db->prepare(
            'SELECT id, email FROM users WHERE id = ? LIMIT 1'
        );
        $stmt->execute([$id]);
        return $stmt->fetch();
    }

    /** Insert new user; returns new user ID. */
    public function create(string $email, string $hashedPassword): int
    {
        $stmt = $this->db->prepare(
            'INSERT INTO users (email, password) VALUES (?, ?)'
        );
        $stmt->execute([$email, $hashedPassword]);
        return (int) $this->db->lastInsertId();
    }

    /** Initialise empty profile and progress rows for a new user. */
    public function initUserData(int $userId): void
    {
        $this->db->prepare(
            'INSERT INTO user_profiles (user_id) VALUES (?)'
        )->execute([$userId]);

        $this->db->prepare(
            "INSERT INTO user_progress (user_id, answers, results, roadmap_progress)
             VALUES (?, '[]', 'null', '{}')"
        )->execute([$userId]);
    }

    /** Get profile by user ID. */
    public function getProfile(int $userId): array|false
    {
        $stmt = $this->db->prepare(
            'SELECT full_name AS fullName, school, phone
               FROM user_profiles
              WHERE user_id = ? LIMIT 1'
        );
        $stmt->execute([$userId]);
        return $stmt->fetch();
    }

    /** Update profile fields. */
    public function updateProfile(int $userId, string $fullName, string $school, string $phone): void
    {
        $stmt = $this->db->prepare(
            'UPDATE user_profiles
                SET full_name = ?, school = ?, phone = ?
              WHERE user_id = ?'
        );
        $stmt->execute([$fullName, $school, $phone, $userId]);
    }

    /** Get quiz progress by user ID. */
    public function getProgress(int $userId): array|false
    {
        $stmt = $this->db->prepare(
            'SELECT answers, results, roadmap_progress AS roadmapProgress
               FROM user_progress
              WHERE user_id = ? LIMIT 1'
        );
        $stmt->execute([$userId]);
        return $stmt->fetch();
    }

    /** Upsert quiz progress columns selectively. */
    public function updateProgress(int $userId, array $fields): void
    {
        $allowed  = ['answers', 'results', 'roadmap_progress'];
        $setClauses = [];
        $params     = [];

        foreach ($fields as $column => $value) {
            if (in_array($column, $allowed, true)) {
                $setClauses[] = "$column = ?";
                $params[]     = $value;
            }
        }

        if (empty($setClauses)) return;

        $params[] = $userId;
        $sql      = 'UPDATE user_progress SET ' . implode(', ', $setClauses) . ' WHERE user_id = ?';
        $this->db->prepare($sql)->execute($params);
    }
}
