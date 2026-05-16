-- ============================================================
-- database/temuarahV2.sql
-- Temu Arah — full schema with indexes and foreign keys.
-- Run with: mysql -u root -p < database/temuarahV2.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS temuarahV2
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE temuarahV2;

-- ── Users ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id         INT          UNSIGNED NOT NULL AUTO_INCREMENT,
    email      VARCHAR(255) NOT NULL,
    password   VARCHAR(255) NOT NULL,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── User Profiles ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS user_profiles (
    id         INT          UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id    INT          UNSIGNED NOT NULL,
    full_name  VARCHAR(255)          DEFAULT NULL,
    school     VARCHAR(255)          DEFAULT NULL,
    phone      VARCHAR(30)           DEFAULT NULL,
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_profiles_user (user_id),
    CONSTRAINT fk_profiles_user
        FOREIGN KEY (user_id) REFERENCES users (id)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── User Progress (Quiz + Roadmap) ─────────────────────────
CREATE TABLE IF NOT EXISTS user_progress (
    id               INT      UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id          INT      UNSIGNED NOT NULL,
    answers          JSON              DEFAULT NULL COMMENT 'Array of {type: A-F} answer objects',
    results          JSON              DEFAULT NULL COMMENT 'Sorted array of passion results',
    roadmap_progress JSON              DEFAULT NULL COMMENT 'Map of step_id -> true',
    updated_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_progress_user (user_id),
    CONSTRAINT fk_progress_user
        FOREIGN KEY (user_id) REFERENCES users (id)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Quiz Results History (optional analytics) ──────────────
CREATE TABLE IF NOT EXISTS quiz_results (
    id         INT       UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id    INT       UNSIGNED NOT NULL,
    result     VARCHAR(100)       NOT NULL COMMENT 'Dominant passion ID',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_results_user (user_id),
    CONSTRAINT fk_results_user
        FOREIGN KEY (user_id) REFERENCES users (id)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
