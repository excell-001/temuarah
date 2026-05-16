/**
 * assets/js/app.js
 * Application bootstrap — single entry point.
 *
 * Responsibilities:
 *  - Manage global auth state (isLoggedIn, email, profile, progress)
 *  - Coordinate router, navbar, modals, auth, and toast modules
 *  - Expose a minimal window.App API consumed by page modules
 */
import { apiFetch }        from './api.js';
import { passionData, typeToPassionId } from './data.js';
import { navigate, loadPage } from './router.js';
import { renderNavbar }    from './navbar.js';
import { initModals, closeAll, openLoginPrompt, openAuth, openPassionDetail, getPendingPage } from './modal.js';
import { initAuth }        from './auth.js';
import { showToast }       from './toast.js';

// ── App State ─────────────────────────────────────────────

const state = {
    isLoggedIn:    false,
    userEmail:     '',
    profile:       { fullName: '', school: '', phone: '' },
    progress:      { answers: [], results: null, roadmapProgress: {} },
    passionData,
    typeToPassionId,
};

// ── Internal Helpers ──────────────────────────────────────

function rebuildUI() {
    renderNavbar(state.isLoggedIn, goTo, openAuth);
    if (window.lucide) lucide.createIcons();
}

async function goTo(page) {
    await navigate(page, state.isLoggedIn, (pendingPage) => {
        openLoginPrompt(pendingPage);
    });
}

async function loadUserData() {
    const res = await apiFetch('quiz/data');
    if (res.success && res.isLoggedIn) {
        state.isLoggedIn = true;
        state.userEmail  = res.email;
        if (res.profile)  state.profile  = res.profile;
        if (res.progress) {
            state.progress = {
                answers:         Array.isArray(res.progress.answers) ? res.progress.answers : [],
                results:         res.progress.results ?? null,
                roadmapProgress: (res.progress.roadmapProgress && !Array.isArray(res.progress.roadmapProgress))
                                    ? res.progress.roadmapProgress
                                    : {},
            };
        }
    }
}

async function saveProgress() {
    if (!state.isLoggedIn) return;
    await apiFetch('quiz/save', 'POST', {
        type:            'progress',
        answers:         state.progress.answers,
        results:         state.progress.results,
        roadmapProgress: state.progress.roadmapProgress,
    });
}

// ── window.App public API (used by page modules) ──────────

window.App = {
    get isLoggedIn()    { return state.isLoggedIn; },
    get userEmail()     { return state.userEmail; },
    get profile()       { return state.profile; },
    set profile(v)      { state.profile = v; },
    get progress()      { return state.progress; },
    set progress(v)     { state.progress = v; },
    get passionData()   { return state.passionData; },
    get typeToPassionId(){ return state.typeToPassionId; },

    navigate:           goTo,
    saveProgressToBackend: saveProgress,
    closeModals:        closeAll,
    openAuthModal:      openAuth,
    showToast:          (msg, isError = false) => showToast(msg, isError ? 'error' : 'success'),
    openPassionDetail:  openPassionDetail,
};

// ── Boot ──────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', async () => {

    // 1. Init modals (wire close buttons, escape key, etc.)
    initModals({
        onAuthSuccess: async (email) => {
            state.isLoggedIn = true;
            state.userEmail  = email;
            await loadUserData();
            rebuildUI();
            closeAll();
            showToast('Berhasil masuk!');

            const pending = getPendingPage();
            await goTo(pending ?? 'beranda');
        },
    });

    // 2. Init auth form (submit + toggle)
    initAuth({
        onLoginSuccess: () => {},   // handled inside initModals callback
        onLogout: async () => {
            state.isLoggedIn = false;
            state.userEmail  = '';
            state.profile    = { fullName: '', school: '', phone: '' };
            state.progress   = { answers: [], results: null, roadmapProgress: {} };
            rebuildUI();
            showToast('Anda telah keluar.');
            await goTo('beranda');
        },
    });

     // 3. Check session (auto-login if cookie exists)
    await loadUserData();

    // 4. Build navbar and render initial page
    rebuildUI();
    await goTo('beranda');
});
