/**
 * assets/js/auth.js
 * Auth form logic: login / register toggle, form submit, logout.
 * No inline handlers — wired via initAuth().
 */
import { apiFetch } from './api.js';
import { getAuthSuccessCallback } from './modal.js';

let isRegistering = false;

/**
 * Initialise auth form events.
 * @param {object} callbacks
 * @param {Function} callbacks.onLoginSuccess  called with user email on success
 * @param {Function} callbacks.onLogout        called after successful logout
 */
export function initAuth({ onLoginSuccess, onLogout }) {
    const form      = document.getElementById('auth-form');
    const toggleBtn = document.getElementById('auth-toggle-btn');
    const submitBtn = document.getElementById('auth-submit-btn');

    // Form submit
    form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        await handleSubmit();
    });

    // Alternative: direct button click (in case form submit doesn't fire)
    submitBtn?.addEventListener('click', async (e) => {
        e.preventDefault();
        await handleSubmit();
    });

    toggleBtn?.addEventListener('click', () => {
        isRegistering = !isRegistering;
        setMode(isRegistering);
    });

    // Wire logout button (delegated — button may not exist at boot time)
    document.addEventListener('click', async (e) => {
        if (e.target.closest('#btn-logout')) {
            await logout(onLogout);
        }
    });
}

// ── Handlers ──────────────────────────────────────────────

async function handleSubmit() {
    const email    = document.getElementById('auth-email')?.value.trim();
    const password = document.getElementById('auth-password')?.value;
    const errorDiv = document.getElementById('auth-error');

    // Frontend validation
    if (!email || !password) {
        showError('Email dan password wajib diisi.');
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('Format email tidak valid.');
        return;
    }
    if (password.length < 6) {
        showError('Kata sandi minimal 6 karakter.');
        return;
    }

    const submitBtn = document.getElementById('auth-submit-btn');
    setLoading(submitBtn, true);
    errorDiv?.classList.add('hidden');

    try {
        const endpoint = isRegistering ? 'auth/register' : 'auth/login';
        const res = await apiFetch(endpoint, 'POST', { email, password });

        setLoading(submitBtn, false);

        if (res.success) {
            isRegistering = false; // Reset mode for next open
            setMode(false);
            // Call the actual success callback from modals
            const onSuccess = getAuthSuccessCallback();
            await onSuccess(email);
        } else {
            showError(res.message ?? 'Terjadi kesalahan.');
        }
    } catch (err) {
        setLoading(submitBtn, false);
        showError('Terjadi kesalahan saat memproses login.');
    }
}

async function logout(onLogout) {
    const res = await apiFetch('auth/logout', 'POST');
    if (res.success) onLogout();
}

// ── Helpers ───────────────────────────────────────────────

function setMode(registering) {
    const title     = document.getElementById('auth-title');
    const subtitle  = document.getElementById('auth-subtitle');
    const submitBtn = document.getElementById('auth-submit-btn');
    const toggleBtn = document.getElementById('auth-toggle-btn');
    const error     = document.getElementById('auth-error');

    if (title)     title.textContent    = registering ? 'Daftar Akun'    : 'Masuk Sistem';
    if (subtitle)  subtitle.textContent = registering ? 'Buat profil untuk menyimpan progress Anda.' : 'Silakan masuk untuk melanjutkan navigasi.';
    if (submitBtn) submitBtn.textContent = registering ? 'Daftar Sekarang' : 'Masuk';
    if (toggleBtn) toggleBtn.textContent = registering ? 'Sudah punya akun? Masuk di sini' : 'Belum punya akun? Daftar gratis';
    error?.classList.add('hidden');
}

function showError(msg) {
    const div = document.getElementById('auth-error');
    if (!div) return;
    div.textContent = msg;
    div.classList.remove('hidden');
}

function setLoading(btn, loading) {
    if (!btn) return;
    btn.disabled     = loading;
    btn.textContent  = loading ? 'Memproses...' : (isRegistering ? 'Daftar Sekarang' : 'Masuk');
}
