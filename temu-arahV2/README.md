# Temu Arah 🧭

> Platform quiz interaktif untuk menemukan passion dan rekomendasi jurusan kuliah.

[![PHP](https://img.shields.io/badge/PHP-8.1+-777BB4?style=flat-square&logo=php)](https://php.net)
[![MySQL](https://img.shields.io/badge/MySQL-8.0+-4479A1?style=flat-square&logo=mysql)](https://mysql.com)
[![JavaScript](https://img.shields.io/badge/JS-ES6+%20Modules-F7DF1E?style=flat-square&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## Deskripsi

**Temu Arah** adalah platform berbasis web yang membantu pelajar menemukan passion mereka melalui kuisioner interaktif, kemudian memberikan rekomendasi jurusan kuliah beserta roadmap pembelajaran yang sesuai.

---

## Fitur Utama

- 🔐 **Autentikasi** — Register & login dengan session PHP yang aman
- 📝 **Kuisioner Adaptif** — 30 pertanyaan skenario dengan 6 kategori passion
- 📊 **Analisis Hasil** — Persentase distribusi minat dan passion dominan
- 🗺️ **Roadmap Belajar** — Peta jalan per bidang dengan tracking progres
- 👤 **Profil Pengguna** — Simpan dan edit data diri
- 💾 **Progres Persisten** — Auto-save ke MySQL via session PHP

---

## Stack Teknologi

| Layer      | Teknologi                        |
|------------|----------------------------------|
| Frontend   | HTML5 Semantic, CSS Modular, Vanilla JS ES6 Modules |
| Styling    | Tailwind CSS (CDN), CSS Variables |
| Icons      | Lucide Icons                     |
| Backend    | Native PHP 8.1+ (MVC-like)      |
| Database   | MySQL 8.0+ via PDO               |
| Auth       | PHP Session (HttpOnly, SameSite) |

---

## Struktur Project

```
temu-arah/
│
├── public/                  ← Document root (arahkan webserver ke sini)
│   ├── index.php            ← Front controller (single entry point)
│   ├── .htaccess            ← URL rewriting & security headers
│   └── assets/
│       ├── css/
│       │   ├── variables.css   ← Design tokens (warna, spacing)
│       │   ├── base.css        ← Global resets
│       │   ├── components.css  ← Reusable component styles
│       │   └── animations.css  ← Keyframe animations
│       ├── js/
│       │   ├── app.js          ← Entry point & state management
│       │   ├── api.js          ← Centralised HTTP client
│       │   ├── auth.js         ← Auth form logic
│       │   ├── data.js         ← Passion catalogue (static data)
│       │   ├── modal.js        ← Modal controller
│       │   ├── navbar.js       ← Navbar renderer
│       │   ├── router.js       ← Client-side page loader
│       │   ├── toast.js        ← Toast notifications
│       │   └── pages/          ← Per-page JS modules
│       │       ├── kuisioner.js
│       │       ├── passion.js
│       │       ├── roadmap.js
│       │       └── profil.js
│       ├── data/
│       │   └── pertanyaan.json ← Bank soal kuisioner
│       └── images/
│
├── app/
│   ├── views/               ← PHP view fragments (served via ?view=)
│   │   ├── shell.php        ← SPA shell (layout utama)
│   │   ├── beranda.php
│   │   ├── kuisioner.php
│   │   ├── passion.php
│   │   ├── roadmap.php
│   │   ├── profil.php
│   │   ├── about.php
│   │   └── components/
│   │       ├── footer.php
│   │       └── modal.php
│   ├── controllers/
│   │   ├── AuthController.php   ← Login, register, logout, me
│   │   ├── QuizController.php   ← Get & save progress
│   │   └── UserController.php  ← Profile CRUD
│   ├── models/
│   │   ├── User.php             ← All user-related DB queries
│   │   └── Quiz.php             ← Quiz result persistence
│   └── middleware/
│       └── auth.php             ← requireAuth() guard
│
├── config/
│   ├── database.php   ← PDO singleton (DB::get())
│   ├── env.php        ← .env loader
│   └── session.php    ← Secure session bootstrap
│
├── routes/
│   └── web.php        ← API route dispatch table
│
├── database/
│   └── temuarah.sql   ← Full schema with indexes & FK
│
├── storage/
│   └── logs/          ← Application logs (writable)
│
├── .env               ← Environment variables (JANGAN commit!)
├── .gitignore
└── README.md
```

---

## Instalasi

### Prasyarat

- PHP ≥ 8.1 dengan ekstensi: `pdo`, `pdo_mysql`, `json`
- MySQL ≥ 8.0 atau MariaDB ≥ 10.6
- Apache dengan `mod_rewrite` aktif (atau Nginx dengan konfigurasi setara)

### Langkah Setup

**1. Clone repository**

```bash
git clone https://github.com/username/temu-arah.git
cd temu-arah
```

**2. Konfigurasi environment**

```bash
cp .env .env.local   # atau langsung edit .env
```

Edit `.env`:

```env
APP_NAME="Temu Arah"
APP_ENV=development
APP_URL=http://localhost/temu-arah/public

DB_HOST=localhost
DB_NAME=temuarah
DB_USER=root
DB_PASS=your_password

SESSION_NAME=temu_arah_sess
SESSION_LIFETIME=7200
```

**3. Import database**

```bash
mysql -u root -p < database/temuarah.sql
```

**4. Konfigurasi webserver**

Arahkan document root ke folder `public/`. Contoh untuk Apache VirtualHost:

```apache
<VirtualHost *:80>
    DocumentRoot "/path/to/temu-arah/public"
    ServerName temuarah.local

    <Directory "/path/to/temu-arah/public">
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

Untuk XAMPP, letakkan project di `htdocs/temu-arah` dan akses via:
`http://localhost/temu-arah/public`

**5. Permission storage**

```bash
chmod -R 755 storage/logs/
```

---

## API Endpoints

Semua endpoint diawali dengan `/api/`.

| Method | Endpoint           | Auth | Deskripsi                |
|--------|--------------------|------|--------------------------|
| POST   | `/api/auth/login`    | ✗    | Login dengan email+password |
| POST   | `/api/auth/register` | ✗    | Registrasi akun baru     |
| POST   | `/api/auth/logout`   | ✓    | Hapus session            |
| GET    | `/api/auth/me`       | ✗    | Cek status login         |
| GET    | `/api/quiz/data`     | ✓    | Load profil + progress   |
| POST   | `/api/quiz/save`     | ✓    | Simpan progress/profil   |
| GET    | `/api/user/profile`  | ✓    | Get profil               |
| POST   | `/api/user/profile`  | ✓    | Update profil            |

---

## Security Checklist

- [x] Password hashing dengan `PASSWORD_BCRYPT`
- [x] Prepared statements di semua query (zero SQL injection)
- [x] Session hardening: HttpOnly, SameSite=Strict, Secure flag
- [x] Session ID regeneration saat login (session fixation protection)
- [x] Input validation di frontend **dan** backend
- [x] `htmlspecialchars()` pada output PHP
- [x] Security headers via `.htaccess` (X-Frame-Options, X-Content-Type-Options)
- [x] Directory listing dinonaktifkan (`Options -Indexes`)
- [x] `.env` tidak di-commit (ada di `.gitignore`)
- [x] Phone number regex validation
- [x] Email validation dengan `FILTER_VALIDATE_EMAIL`

---

## Upgrade ke Laravel

Arsitektur ini dirancang agar mudah dimigrasi ke Laravel:

| Temu Arah            | Laravel Equivalent     |
|----------------------|------------------------|
| `routes/web.php`     | `routes/web.php` + `routes/api.php` |
| `app/controllers/`   | `app/Http/Controllers/` |
| `app/models/`        | `app/Models/` (Eloquent) |
| `app/middleware/`    | `app/Http/Middleware/`  |
| `config/database.php`| `config/database.php`  |
| `app/views/`         | `resources/views/`     |
| `public/assets/`     | `public/` + `resources/` |

---

## Lisensi

MIT License — bebas digunakan untuk portfolio dan pengembangan lebih lanjut.

---

*Dibuat dengan ❤️ untuk pelajar Indonesia.*
