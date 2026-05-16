/**
 * assets/js/router.js
 * Client-side page loader.
 * Fetches PHP views from the server and mounts them into #app-container.
 */

/** Pages that need auth (matched by name). */
const PROTECTED_PAGES = new Set(['passion', 'kuisioner', 'roadmap', 'profil']);

/** Cache for fetched HTML to avoid repeat network requests. */
const pageCache = new Map();

/**
 * Wire up all data-nav-link buttons on the current page.
 * Called after each page load to attach event listeners.
 */
function wireNavLinks() {
    document.querySelectorAll('[data-nav-link]').forEach(el => {
        el.addEventListener('click', () => {
            const App = window.App;
            if (App?.navigate) {
                App.navigate(el.dataset.navLink);
            }
        });
    });
}

/**
 * Navigate to a page by name.
 * If the page is protected and user is not logged in, shows login prompt.
 *
 * @param {string}   pageName
 * @param {boolean}  isLoggedIn
 * @param {Function} showLoginPrompt  callback to show the login modal
 */
export async function navigate(pageName, isLoggedIn, showLoginPrompt) {
    const name = pageName.toLowerCase();

    // Guard protected routes
    if (PROTECTED_PAGES.has(name) && !isLoggedIn) {
        showLoginPrompt(name);
        return;
    }

    // Close mobile menu
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.add('hidden');
        document.getElementById('btn-mobile-menu')?.setAttribute('aria-expanded', 'false');
    }

    await loadPage(name);
}

/**
 * Fetch and mount a page view.
 * @param {string} name
 */
export async function loadPage(name) {
    const container = document.getElementById('app-container');
    if (!container) return;

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        const isActive = link.dataset.page === name;
        link.classList.toggle('active', isActive);
        link.setAttribute('aria-current', isActive ? 'page' : 'false');
    });

    try {
        let html = pageCache.get(name);

        if (!html) {
            // Views are served from the PHP backend at /?view=<name>
            // Here we fetch the static .php file through the front controller.
            const res = await fetch(`?view=${encodeURIComponent(name)}`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            html = await res.text();
            pageCache.set(name, html);
        }

        container.innerHTML = html;

        // Dynamically import page-specific JS module
        try {
            const modPath = `./pages/${name}.js`;
            const mod = await import(modPath);
            if (typeof mod.init === 'function') await mod.init();
        } catch (err) {
            // No page module — silently skip
        }

        // Re-render Lucide icons after DOM update
        if (window.lucide) lucide.createIcons();

        // Wire up data-nav-link buttons on dynamically loaded pages
        wireNavLinks();

        window.scrollTo({ top: 0, behavior: 'instant' });

    } catch (err) {
        console.error(`[Router] Failed to load page: ${name}`, err);
        container.innerHTML = `
            <div class="p-20 text-center" role="alert">
                <h1 class="text-3xl font-bold text-red-500">Halaman tidak ditemukan</h1>
                <p class="mt-4 text-gray-500">${name}</p>
            </div>`;
    }
}
