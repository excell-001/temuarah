/**
 * assets/js/pages/passion.js
 * Passion exploration page — card grid + detail modal.
 */

export function init() {
    const App = window.App;
    renderGrid(App);
}

// ── Grid ──────────────────────────────────────────────────

function renderGrid(App) {
    const container = document.getElementById('passion-grid-container');
    if (!container) return;

    container.innerHTML = App.passionData.map(item => buildCard(item)).join('');

    // Wire card click events (no inline onclick)
    container.querySelectorAll('[data-passion-id]').forEach(card => {
        card.addEventListener('click', () => openDetail(card.dataset.passionId, App));

        // Keyboard accessibility
        card.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openDetail(card.dataset.passionId, App);
            }
        });
    });

    // "Uji Sekarang" button
    document.getElementById('btn-goto-kuisioner')
        ?.addEventListener('click', () => App.navigate('kuisioner'));

    if (window.lucide) lucide.createIcons();
}

function buildCard(item) {
    return `
    <article
        class="bg-white p-12 rounded-[4rem] shadow-sm border border-gray-100 hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] hover:-translate-y-2 transition-all duration-500 flex flex-col relative group cursor-pointer"
        data-passion-id="${item.id}"
        role="button"
        tabindex="0"
        aria-label="Lihat detail ${item.title}"
    >
        <div class="absolute top-8 right-8 text-gray-50 group-hover:text-[#FFD52E]/10 group-hover:scale-125 transition-all duration-700" aria-hidden="true">
            <i data-lucide="${item.icon}" class="w-24 h-24"></i>
        </div>
        <div class="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center text-black mb-10 group-hover:bg-[#FFD52E] group-hover:rotate-6 transition-all duration-300 relative z-10" aria-hidden="true">
            <i data-lucide="${item.icon}" class="w-10 h-10"></i>
        </div>
        <h3 class="text-3xl font-black mb-5 tracking-tight uppercase italic relative z-10 group-hover:text-[#FFD52E] transition-colors">${item.title}</h3>
        <p class="text-gray-400 font-bold text-xs uppercase tracking-widest mb-6 relative z-10">Fakultas ${item.faculty}</p>
        <p class="text-gray-500 mb-10 leading-relaxed font-medium text-lg flex-grow relative z-10">${item.description}</p>
        <span class="w-full border-2 border-gray-100 group-hover:border-[#FFD52E] group-hover:bg-[#FFD52E] group-hover:text-black py-4 rounded-2xl font-black transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2 relative z-10 bg-white" aria-hidden="true">
            LIHAT DETAIL <i data-lucide="arrow-right" class="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all"></i>
        </span>
    </article>`;
}

// ── Modal Detail ──────────────────────────────────────────

function openDetail(id, App) {
    const data = App.passionData.find(p => p.id === id);
    if (!data) return;

    const stepsHtml = data.roadmap.map((step, idx) => `
        <div class="flex items-start gap-3">
            <div class="w-6 h-6 rounded-full bg-[#FFD52E]/20 text-black flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                <span class="text-xs font-black">${idx + 1}</span>
            </div>
            <p class="text-sm leading-tight">${step.title}</p>
        </div>`).join('');

    const html = `
        <button id="btn-close-passion-detail" aria-label="Tutup detail passion"
            class="absolute top-6 right-6 p-2 bg-gray-100 text-gray-500 hover:text-black rounded-full transition-colors">
            <i data-lucide="x" class="w-5 h-5" aria-hidden="true"></i>
        </button>

        <div class="flex items-center gap-6 mb-8">
            <div class="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center text-black shadow-inner" aria-hidden="true">
                <i data-lucide="${data.icon}" class="w-10 h-10"></i>
            </div>
            <div>
                <h2 id="passion-detail-heading" class="text-3xl font-black uppercase tracking-tighter italic">${data.title}</h2>
                <p class="text-[#FFD52E] font-black text-xs uppercase tracking-widest mt-1">Fakultas ${data.faculty}</p>
            </div>
        </div>

        <div class="space-y-6 text-gray-600 font-medium leading-relaxed">
            <p class="text-lg bg-gray-50 p-6 rounded-3xl border border-gray-100">${data.description}</p>
            <div>
                <h3 class="text-sm font-black uppercase tracking-widest text-black mb-4">Materi Utama Yang Dipelajari:</h3>
                <div class="grid sm:grid-cols-2 gap-4">${stepsHtml}</div>
            </div>
        </div>

        <div class="mt-10 pt-8 border-t border-gray-100 flex justify-end gap-4">
            <button id="btn-passion-close" class="px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-gray-50 transition-all text-gray-500">
                Tutup
            </button>
            <button id="btn-passion-roadmap" data-id="${data.id}"
                class="bg-[#FFD52E] text-black px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-yellow-500/20">
                Lihat Road Map <i data-lucide="arrow-right" class="w-4 h-4" aria-hidden="true"></i>
            </button>
        </div>
    `;

    App.openPassionDetail(html);

    // Wire buttons inside modal after render
    document.getElementById('btn-close-passion-detail')?.addEventListener('click', () => App.closeModals());
    document.getElementById('btn-passion-close')?.addEventListener('click', () => App.closeModals());
    document.getElementById('btn-passion-roadmap')?.addEventListener('click', () => {
        const passionId = document.getElementById('btn-passion-roadmap')?.dataset.id;
        App.closeModals();
        App.navigate('roadmap').then(() => {
            // Give roadmap.js time to mount, then set active passion
            setTimeout(() => window._roadmapSetPassion?.(passionId), 150);
        });
    });
}
