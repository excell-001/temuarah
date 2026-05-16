/**
 * assets/js/pages/profil.js
 * Profile page — view/edit user info and logout.
 * Zero inline handlers — all wired here.
 */
import { apiFetch } from '../api.js';

let isEditing = false;

export function init() {
    const App = window.App;

    // Populate fields
    document.getElementById('prof-email').value   = App.userEmail;
    document.getElementById('prof-nama').value    = App.profile.fullName || '';
    document.getElementById('prof-sekolah').value = App.profile.school   || '';
    document.getElementById('prof-telepon').value = App.profile.phone    || '';

    // Wire buttons
    document.getElementById('btn-edit-profil')?.addEventListener('click', () => toggleEdit(true));
    document.getElementById('btn-batal-edit') ?.addEventListener('click', () => toggleEdit(false));

    document.getElementById('form-profil')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        await saveProfile(App);
    });

    // Logout button is wired globally in auth.js via event delegation
}

// ── Edit Toggle ───────────────────────────────────────────

function toggleEdit(editing) {
    isEditing = editing;

    const inputs  = document.querySelectorAll('.prof-input');
    const icons   = ['nama', 'sekolah', 'telepon'].map(id => document.getElementById(`icon-${id}`));
    const btnEdit = document.getElementById('btn-edit-profil');
    const btnActs = document.getElementById('btn-actions-edit');

    btnEdit?.classList.toggle('hidden', editing);
    if (btnActs) {
        btnActs.classList.toggle('hidden', !editing);
        btnActs.classList.toggle('flex',   editing);
    }

    inputs.forEach(input => {
        input.readOnly = !editing;
        input.classList.toggle('bg-gray-50',  !editing);
        input.classList.toggle('bg-white',     editing);
        input.classList.toggle('border-2',     editing);
        input.classList.toggle('border-black', editing);
    });

    icons.forEach(icon => {
        icon?.classList.toggle('text-gray-400', !editing);
        icon?.classList.toggle('text-black',     editing);
    });

    if (editing) {
        document.getElementById('prof-nama')?.focus();
    }
}

// ── Save ──────────────────────────────────────────────────

async function saveProfile(App) {
    const newData = {
        fullName: document.getElementById('prof-nama').value.trim(),
        school:   document.getElementById('prof-sekolah').value.trim(),
        phone:    document.getElementById('prof-telepon').value.trim(),
    };

    // Basic phone validation
    if (newData.phone && !/^[0-9+\-\s()]{7,20}$/.test(newData.phone)) {
        App.showToast('Format nomor telepon tidak valid.', true);
        return;
    }

    const res = await apiFetch('user/profile', 'POST', newData);

    if (res.success) {
        App.profile = newData;
        App.showToast('Profil berhasil disimpan!');
        toggleEdit(false);
    } else {
        App.showToast(res.message ?? 'Gagal menyimpan profil.', true);
    }
}
