/**
 * assets/js/toast.js
 * Lightweight toast notification system.
 */

/**
 * Show a toast message.
 * @param {string}  message
 * @param {'success'|'error'} type
 * @param {number}  duration  ms before auto-dismiss
 */
export function showToast(message, type = 'success', duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast--${type} animate-fadeIn`;
    toast.setAttribute('role', 'status');

    const icon = type === 'error' ? 'alert-circle' : 'check-circle';
    toast.innerHTML = `
        <i data-lucide="${icon}" class="w-5 h-5 shrink-0" aria-hidden="true"></i>
        <span>${escapeHtml(message)}</span>
    `;

    toast.style.animation = `slideIn 0.3s ease forwards, fadeOut 0.3s ease ${duration - 300}ms forwards`;

    container.appendChild(toast);

    if (window.lucide) lucide.createIcons({ el: toast });

    setTimeout(() => toast.remove(), duration);
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
