/**
 * assets/js/api.js
 * Centralised HTTP client.
 * All backend calls go through apiFetch() — never raw fetch() elsewhere.
 */

/**
 * @param {string} endpoint  e.g. 'auth/login'
 * @param {'GET'|'POST'} method
 * @param {object|null} body
 * @returns {Promise<object>}
 */
export async function apiFetch(endpoint, method = 'GET', body = null) {
    // Construct base URL dynamically to handle sub-folders
    const currentPath = window.location.pathname;
    const isPublicPath = currentPath.includes('/public');
    const base = isPublicPath ? currentPath.split('/public')[0] + '/public' : '/';
    const baseUrl = base.replace(/\/$/, ''); // Remove trailing slash

    /** @type {RequestInit} */
    const options = {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin', // send session cookie
    };

    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    try {
        const url = `${baseUrl}/api/${endpoint}`;
        const res = await fetch(url, options);

        // Try JSON parse; fall back to text on failure
        const text = await res.text();
        
        try {
            const json = JSON.parse(text);
            return json;
        } catch {
            return { success: false, message: 'Respons server tidak valid.' };
        }
    } catch (err) {
        return { success: false, message: 'Gagal terhubung ke server.' };
    }
}
