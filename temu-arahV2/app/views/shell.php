<?php
/**
 * app/views/shell.php
 * The SPA shell served for every non-API request.
 * All dynamic content is rendered client-side via JavaScript modules.
 */
$appName = APP_NAME ?? 'Temu Arah';
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- SEO -->
    <title><?= htmlspecialchars($appName) ?> — Temukan Passion & Jurusan Terbaikmu</title>
    <meta name="description" content="Platform quiz interaktif untuk menemukan passion dan rekomendasi jurusan kuliah yang paling sesuai dengan karakter dan minatmu.">
    <meta name="robots" content="index, follow">

    <!-- Open Graph -->
    <meta property="og:title" content="<?= htmlspecialchars($appName) ?>">
    <meta property="og:description" content="Temukan passion dan jurusan kuliah terbaikmu lewat quiz interaktif.">
    <meta property="og:type" content="website">

    <!-- External CDN (defer = non-blocking) -->
    <script src="https://cdn.tailwindcss.com" defer></script>
    <script src="https://unpkg.com/lucide@latest" defer></script>

    <!-- Local styles -->
    <link rel="stylesheet" href="assets/css/variables.css">
    <link rel="stylesheet" href="assets/css/base.css">
    <link rel="stylesheet" href="assets/css/components.css">
    <link rel="stylesheet" href="assets/css/animations.css">
</head>
<body class="flex flex-col min-h-screen bg-[--color-bg] font-sans text-[--color-text] pt-[72px]">

    <!-- =============================================
         NAVBAR
    ============================================= -->
    <header role="banner">
        <nav
            id="main-navbar"
            aria-label="Navigasi utama"
            class="bg-[#1A1A1A] text-white py-4 px-6 md:px-12 flex justify-between items-center fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-md bg-opacity-90 transition-all duration-300 shadow-lg"
        >
            <!-- Logo -->
            <a
                href="#"
                aria-label="Temu Arah — Beranda"
                class="flex items-center gap-2 group"
                data-nav-link="beranda"
            >
                <span class="bg-[#FFD52E] p-1.5 rounded-lg shadow-lg shadow-yellow-500/20 group-hover:rotate-12 transition-transform duration-300" aria-hidden="true">
                    <i data-lucide="compass" class="text-black w-6 h-6"></i>
                </span>
                <span class="text-xl font-black tracking-tight uppercase group-hover:text-[#FFD52E] transition-colors">
                    Temu Arah
                </span>
            </a>

            <!-- Desktop menu (rendered by JS) -->
            <div
                id="nav-menu-desktop"
                role="list"
                aria-label="Menu desktop"
                class="hidden md:flex gap-8 items-center text-sm font-bold uppercase tracking-widest"
            ></div>

            <!-- Mobile hamburger -->
            <button
                id="btn-mobile-menu"
                aria-expanded="false"
                aria-controls="mobile-menu"
                aria-label="Buka menu navigasi"
                class="md:hidden text-white hover:text-[#FFD52E] transition-colors"
            >
                <i data-lucide="menu" aria-hidden="true"></i>
            </button>

            <!-- Mobile dropdown menu (rendered by JS) -->
            <div
                id="mobile-menu"
                role="list"
                aria-label="Menu mobile"
                class="hidden absolute top-full left-0 w-full bg-[#1A1A1A] border-b border-white/10 p-6 flex-col gap-6 shadow-2xl"
            ></div>
        </nav>
    </header>

    <!-- =============================================
         MAIN CONTENT (SPA Container)
    ============================================= -->
    <main id="app-container" class="flex-grow max-w-7xl mx-auto w-full pb-20" role="main" aria-live="polite"></main>

    <!-- =============================================
         FOOTER
    ============================================= -->
    <?php require_once __DIR__ . '/components/footer.php'; ?>

    <!-- =============================================
         MODALS
    ============================================= -->
    <?php require_once __DIR__ . '/components/modal.php'; ?>

    <!-- Toast container -->
    <div
        id="toast-container"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        class="fixed bottom-5 right-5 z-[200] flex flex-col gap-2"
    ></div>

    <!-- App entry point (type=module = deferred by default) -->
    <script type="module" src="assets/js/app.js"></script>

</body>
</html>
