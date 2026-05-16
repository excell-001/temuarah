<?php
/**
 * routes/web.php
 * Simple front-controller router.
 *
 * URL pattern: /api/{resource}/{action}
 *   e.g.  POST /api/auth/login
 *         GET  /api/quiz/data
 */
require_once dirname(__DIR__) . '/app/controllers/AuthController.php';
require_once dirname(__DIR__) . '/app/controllers/QuizController.php';
require_once dirname(__DIR__) . '/app/controllers/UserController.php';

function dispatch(string $method, string $uri): void
{
    // Strip query-string
    $path = parse_url($uri, PHP_URL_PATH);

    // Normalize: remove leading /public (when dev server maps /public as root)
    $path = preg_replace('#^/public#', '', $path);

    // Remove base sub-directory prefix if app lives in a sub-folder
    // e.g. /temu-arah/public/api/auth/login -> /api/auth/login
    $path = preg_replace('#^.*/public#', '', $path);

    $segments = array_values(array_filter(explode('/', $path)));
    // Expected: ['api', 'resource', 'action']

    if (($segments[0] ?? '') !== 'api') return; // Not an API call — serve SPA

    $resource = $segments[1] ?? '';
    $action   = $segments[2] ?? '';

    header('Content-Type: application/json');

    match (true) {
        $resource === 'auth' && $action === 'login'    && $method === 'POST' => (new AuthController())->login(),
        $resource === 'auth' && $action === 'register' && $method === 'POST' => (new AuthController())->register(),
        $resource === 'auth' && $action === 'logout'   && $method === 'POST' => (new AuthController())->logout(),
        $resource === 'auth' && $action === 'me'       && $method === 'GET'  => (new AuthController())->me(),
        $resource === 'quiz' && $action === 'data'     && $method === 'GET'  => (new QuizController())->getData(),
        $resource === 'quiz' && $action === 'save'     && $method === 'POST' => (new QuizController())->save(),
        $resource === 'user' && $action === 'profile'  && $method === 'GET'  => (new UserController())->getProfile(),
        $resource === 'user' && $action === 'profile'  && $method === 'POST' => (new UserController())->updateProfile(),
        default => notFound($resource, $action),
    };
}

function notFound(string $resource, string $action): void
{
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => "Route /{$resource}/{$action} tidak ditemukan."]);
}
