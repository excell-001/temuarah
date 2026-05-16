/**
 * assets/js/navbar.js
 * Renders nav links and wires up the mobile hamburger toggle.
 * No inline onclick — all event listeners added here.
 */

const NAV_ITEMS = [
    { label: 'Beranda',    page: 'beranda',    protected: false },
    { label: 'Passion',    page: 'passion',    protected: true  },
    { label: 'Kuisioner',  page: 'kuisioner',  protected: true  },
    { label: 'Road Map',   page: 'roadmap',    protected: true  },
    { label: 'About',      page: 'about',      protected: false },
];

/**
 * Re-render both desktop and mobile menus.
 * @param {boolean}  isLoggedIn
 * @param {Function} navigateFn
 * @param {Function} openAuthFn
 */
export function renderNavbar(isLoggedIn, navigateFn, openAuthFn) {
    const desktop = document.getElementById('nav-menu-desktop');
    const mobile  = document.getElementById('mobile-menu');
    if (!desktop || !mobile) return;

    desktop.innerHTML = buildDesktopHTML(isLoggedIn);
    mobile.innerHTML  = buildMobileHTML(isLoggedIn);

    // Wire up nav-link buttons
    [...desktop.querySelectorAll('[data-page]'), ...mobile.querySelectorAll('[data-page]')]
        .forEach(btn => {
            btn.addEventListener('click', () => navigateFn(btn.dataset.page));
        });

    // Auth buttons
    desktop.querySelector('#btn-nav-auth')  ?.addEventListener('click', openAuthFn);
    mobile.querySelector('#btn-nav-auth-m') ?.addEventListener('click', openAuthFn);

    if (window.lucide) lucide.createIcons();

    // Wire hamburger button (idempotent — removeEventListener before add)
    const hamburger = document.getElementById('btn-mobile-menu');
    if (hamburger) {
        const clone = hamburger.cloneNode(true);
        hamburger.replaceWith(clone);
        clone.addEventListener('click', () => {
            const isOpen = !mobile.classList.contains('hidden');
            mobile.classList.toggle('hidden', isOpen);
            clone.setAttribute('aria-expanded', String(!isOpen));
        });
    }
}

function buildDesktopHTML(isLoggedIn) {
    const links = NAV_ITEMS.map(item => {
        const lockIcon = item.protected && !isLoggedIn
            ? `<i data-lucide="lock" class="w-3 h-3 opacity-50" aria-hidden="true"></i>`
            : '';
        return `
            <button
                data-page="${item.page}"
                aria-label="${item.label}${item.protected && !isLoggedIn ? ' (butuh login)' : ''}"
                class="nav-link pb-1 text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
            >${item.label} ${lockIcon}</button>`;
    }).join('');

    const authBtn = isLoggedIn
        ? `<button data-page="profil" class="nav-link bg-white/10 text-white hover:bg-[#FFD52E] hover:text-black px-6 py-2 rounded-lg font-black transition-all flex items-center gap-2" aria-label="Buka profil saya">
               <i data-lucide="user" class="w-4 h-4" aria-hidden="true"></i> PROFIL
           </button>`
        : `<button id="btn-nav-auth" class="bg-[#FFD52E] text-black px-6 py-2 rounded-lg font-black hover:bg-yellow-400 transition-all flex items-center gap-2" aria-label="Masuk atau daftar akun">
               <i data-lucide="user" class="w-4 h-4" aria-hidden="true"></i> MASUK
           </button>`;

    return links + authBtn;
}

function buildMobileHTML(isLoggedIn) {
    const links = NAV_ITEMS.map(item => {
        const lockIcon = item.protected && !isLoggedIn
            ? `<i data-lucide="lock" class="w-4 h-4 opacity-50" aria-hidden="true"></i>`
            : '';
        return `
            <button
                data-page="${item.page}"
                class="nav-link text-left text-lg font-black uppercase text-gray-400 hover:text-[#FFD52E] flex justify-between transition-colors"
                aria-label="${item.label}"
            >${item.label} ${lockIcon}</button>`;
    }).join('');

    const authBtn = isLoggedIn
        ? `<button data-page="profil" class="nav-link w-full bg-white/10 text-white hover:bg-[#FFD52E] hover:text-black py-3 rounded-xl font-black uppercase flex justify-center items-center gap-2 transition-all" aria-label="Profil saya">
               <i data-lucide="user" class="w-5 h-5" aria-hidden="true"></i> Profil Saya
           </button>`
        : `<button id="btn-nav-auth-m" class="w-full bg-[#FFD52E] text-black py-3 rounded-xl font-black uppercase flex justify-center items-center gap-2" aria-label="Masuk atau daftar">
               <i data-lucide="user" class="w-5 h-5" aria-hidden="true"></i> Masuk / Daftar
           </button>`;

    return links + `<div class="pt-4 border-t border-white/10">${authBtn}</div>`;
}
