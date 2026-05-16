/**
 * assets/js/pages/roadmap.js
 * Roadmap page — sidebar passion list + step detail panel.
 */

export function init() {
    const App = window.App;

    if (!App.progress.results?.length) {
        document.getElementById('roadmap-empty-state')?.classList.remove('hidden');
        document.getElementById('roadmap-content-state')?.classList.add('hidden');

        document.getElementById('btn-goto-kuisioner-roadmap')
            ?.addEventListener('click', () => App.navigate('kuisioner'));
        return;
    }

    document.getElementById('roadmap-empty-state')?.classList.add('hidden');
    const content = document.getElementById('roadmap-content-state');
    if (content) {
        content.classList.remove('hidden');
        content.classList.add('grid');
    }

    let currentPassion = App.progress.results[0];

    // Expose setter for cross-page navigation (passion.js → roadmap.js)
    window._roadmapSetPassion = (id) => {
        const found = App.progress.results.find(r => r.id === id);
        if (found) { currentPassion = found; render(); }
    };

    render();

    function render() {
        renderSidebar(App, currentPassion, (id) => {
            currentPassion = App.progress.results.find(r => r.id === id);
            render();
        });
        renderDetail(App, currentPassion, async (stepId) => {
            App.progress.roadmapProgress[stepId] = true;
            await App.saveProgressToBackend();
            render();
        });
        if (window.lucide) lucide.createIcons();
    }
}

// ── Sidebar ───────────────────────────────────────────────

function renderSidebar(App, currentPassion, onSelect) {
    const sidebar = document.getElementById('roadmap-sidebar');
    if (!sidebar) return;

    sidebar.innerHTML = App.progress.results.map(item => {
        const isActive = item.id === currentPassion.id;
        return `
        <div
            role="button"
            tabindex="0"
            aria-label="Pilih passion ${item.title}"
            aria-pressed="${isActive}"
            data-passion-id="${item.id}"
            class="p-6 md:p-8 rounded-[2.5rem] border-2 cursor-pointer transition-all duration-500 relative overflow-hidden group
                   ${isActive ? 'border-[#FFD52E] bg-white shadow-2xl translate-x-4 scale-105' : 'border-gray-50 hover:border-gray-200 opacity-70 hover:opacity-100'}"
        >
            <div class="flex items-center justify-between mb-4">
                <div class="p-4 rounded-2xl transition-all duration-300 ${isActive ? 'bg-[#FFD52E] text-black rotate-6' : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'}" aria-hidden="true">
                    <i data-lucide="${item.icon}" class="w-8 h-8"></i>
                </div>
                <span class="text-3xl font-black italic" aria-label="${item.percentage} persen">${item.percentage}%</span>
            </div>
            <h3 class="text-lg font-black uppercase italic leading-tight group-hover:text-[#FFD52E] transition-colors">${item.title}</h3>
            <div class="mt-6 w-full bg-gray-50 h-2.5 rounded-full overflow-hidden" role="progressbar" aria-valuenow="${item.percentage}" aria-valuemin="0" aria-valuemax="100">
                <div class="h-full transition-all duration-1000 ease-out ${isActive ? 'bg-[#FFD52E]' : 'bg-gray-200'}" style="width: ${item.percentage}%"></div>
            </div>
        </div>`;
    }).join('');

    sidebar.querySelectorAll('[data-passion-id]').forEach(el => {
        el.addEventListener('click',   () => onSelect(el.dataset.passionId));
        el.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(el.dataset.passionId); }
        });
    });
}

// ── Detail Panel ──────────────────────────────────────────

function renderDetail(App, currentPassion, onTrack) {
    const progress     = calculateProgress(App, currentPassion.id);
    const fullPassion  = App.passionData.find(p => p.id === currentPassion.id);

    const titleEl = document.getElementById('rm-detail-title');
    const barEl   = document.getElementById('rm-detail-progress-bar');
    const textEl  = document.getElementById('rm-detail-progress-text');

    if (titleEl) titleEl.textContent = currentPassion.title;
    if (barEl)   barEl.style.width   = `${progress}%`;
    if (textEl)  textEl.textContent  = `${progress}%`;

    const stepsEl = document.getElementById('rm-detail-steps');
    if (!stepsEl || !fullPassion) return;

    stepsEl.innerHTML = `
        <div class="absolute left-[3.4rem] top-20 bottom-20 w-1 bg-gray-50" aria-hidden="true"></div>
        ${fullPassion.roadmap.map((step, idx) => buildStep(App, step, idx, onTrack)).join('')}
    `;

    stepsEl.querySelectorAll('[data-step-id]').forEach(link => {
        link.addEventListener('click', () => onTrack(link.dataset.stepId));
    });
}

function buildStep(App, step, idx, onTrack) {
    const isDone = !!App.progress.roadmapProgress[step.id];
    return `
    <div class="flex gap-10 group duration-700">
        <div class="relative z-10">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center font-black italic text-xl transition-all duration-500 shadow-lg
                        ${isDone ? 'bg-[#FFD52E] text-black shadow-yellow-500/20 scale-110' : 'bg-white border-2 border-gray-100 text-gray-300 group-hover:border-black group-hover:text-black group-hover:scale-110'}"
                 aria-label="${isDone ? 'Selesai' : `Langkah ${idx + 1}`}">
                ${isDone ? '<i data-lucide="check-circle-2" class="w-6 h-6" aria-hidden="true"></i>' : idx + 1}
            </div>
        </div>
        <div class="flex-1">
            <div class="flex flex-col md:flex-row justify-between items-start gap-6 mb-6">
                <div class="group-hover:translate-x-2 transition-transform duration-300">
                    <h4 class="text-2xl font-black uppercase italic tracking-tight mb-2 group-hover:text-[#FFD52E] transition-colors">${step.title}</h4>
                    <p class="text-gray-500 text-lg font-medium leading-relaxed max-w-xl">${step.desc}</p>
                </div>
                <a href="${step.video}"
                   target="_blank"
                   rel="noopener noreferrer"
                   data-step-id="${step.id}"
                   aria-label="${isDone ? 'Sudah dipelajari' : 'Pelajari'} ${step.title}"
                   class="shrink-0 px-6 py-3 rounded-xl font-black uppercase text-xs tracking-widest flex items-center gap-3 transition-all duration-300 hover:scale-105 active:scale-95
                          ${isDone ? 'bg-black text-white shadow-lg' : 'bg-gray-50 text-gray-400 hover:bg-[#FFD52E] hover:text-black hover:shadow-xl hover:shadow-yellow-500/20'}">
                    ${isDone ? 'DIPELAJARI' : 'PELAJARI'} <i data-lucide="youtube" class="w-4 h-4" aria-hidden="true"></i>
                </a>
            </div>
        </div>
    </div>`;
}

function calculateProgress(App, passionId) {
    const passion = App.passionData.find(p => p.id === passionId);
    if (!passion?.roadmap.length) return 0;
    const done = passion.roadmap.filter(s => App.progress.roadmapProgress[s.id]).length;
    return Math.round((done / passion.roadmap.length) * 100);
}
