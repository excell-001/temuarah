/**
 * assets/js/modal.js
 * Controls all modal dialogs:  loginPrompt, auth (login/register), passionDetail.
 * Zero inline handlers — all wired here.
 */

/** @type {string|null} Pending page to navigate to after login. */
let pendingPage = null;

/** Callback assigned by app.js to navigate after successful auth. */
let onAuthSuccess = () => {};

/**
 * Initialise modal event listeners.
 * Call once at app boot.
 *
 * @param {{ onAuthSuccess: Function }} options
 */
export function initModals({ onAuthSuccess: successCb }) {
    onAuthSuccess = successCb;
    wireClose();
}

/**
 * Get the onAuthSuccess callback (called by auth.js after successful login).
 */
export function getAuthSuccessCallback() {
    return onAuthSuccess;
}

// ── Public API ────────────────────────────────────────────

export function closeAll() {
    get('modal-login-prompt')?.classList.add('hidden');
    get('modal-auth')?.classList.add('hidden');
    get('modal-passion-detail')?.classList.add('hidden');
}

export function openLoginPrompt(redirectPage = null) {
    pendingPage = redirectPage;
    closeAll();
    get('modal-login-prompt')?.classList.remove('hidden');
    get('btn-close-login-prompt')?.focus();
}

export function openAuth() {
    closeAll();
    resetAuthForm();
    get('modal-auth')?.classList.remove('hidden');
    get('auth-email')?.focus();
}

export function openPassionDetail(contentHtml) {
    const detailEl = get('passion-detail-content');
    if (!detailEl) return;
    detailEl.innerHTML = contentHtml;
    get('modal-passion-detail')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons({ el: detailEl });
}

/** Returns the page name that triggered the login prompt (if any). */
export function getPendingPage() {
    const p = pendingPage;
    pendingPage = null;
    return p;
}

// ── Private ───────────────────────────────────────────────

function wireClose() {
    // Click backdrop to close
    ['modal-login-prompt', 'modal-auth', 'modal-passion-detail'].forEach(id => {
        get(id)?.addEventListener('click', e => {
            if (e.target === e.currentTarget) closeAll();
        });
    });

    // Explicit close buttons
    get('btn-close-login-prompt')?.addEventListener('click', closeAll);
    get('btn-close-auth')?.addEventListener('click', closeAll);

    // "Go to login" from prompt
    get('btn-goto-auth')?.addEventListener('click', openAuth);

    // Escape key
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeAll();
    });
}

function resetAuthForm() {
    const emailEl = get('auth-email');
    const passEl = get('auth-password');
    if (emailEl) emailEl.value = '';
    if (passEl) passEl.value = '';
    get('auth-error')?.classList.add('hidden');
}

function get(id) { return document.getElementById(id); }
