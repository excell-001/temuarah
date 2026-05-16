<?php
/**
 * public/index.php
 * Single entry point for all requests.
 *
 * API calls  -> routed to controllers via routes/web.php
 * ?view=name -> outputs the requested PHP view fragment (for SPA page loads)
 * default    -> outputs the SPA shell
 */
define('ROOT_PATH', dirname(__DIR__));

require_once ROOT_PATH . '/config/session.php';
require_once ROOT_PATH . '/routes/web.php';

$method = $_SERVER['REQUEST_METHOD'];
$uri    = $_SERVER['REQUEST_URI'];

// If this is an API call, dispatch and stop.
if (str_contains($uri, '/api/')) {
    dispatch($method, $uri);
    exit;
}

// If a view fragment is requested (by the JS router), serve only the view.
if (isset($_GET['view'])) {
    $viewName  = preg_replace('/[^a-z0-9_-]/i', '', $_GET['view']); // Sanitize
    $viewFile  = ROOT_PATH . "/app/views/{$viewName}.php";

    if (file_exists($viewFile)) {
        require $viewFile;
    } else {
        http_response_code(404);
        echo '<div class="p-20 text-center text-red-500 font-bold">Halaman tidak ditemukan.</div>';
    }
    exit;
}

// Default: serve the SPA shell.
require_once ROOT_PATH . '/app/views/shell.php';
