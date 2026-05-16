/**
 * assets/js/pages/kuisioner.js
 * Quiz page controller.
 * Manages question rendering, answer collection, and result calculation.
 */

let questionsData = [];
let currentQuestion = 0;
let retakeButtonWired = false;
let navLinkWired = false;

export async function init() {
    const App = window.App;

    // Reset wiring flags for fresh init
    retakeButtonWired = false;
    navLinkWired = false;

    // If quiz already completed, show finished state immediately
    if (App.progress.results?.length > 0) {
        renderFinishedState();
        return;
    }

    // Load questions
    try {
        const res = await fetch('assets/data/pertanyaan.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        questionsData = await res.json();
    } catch (err) {
        console.error('[Kuisioner] Gagal load pertanyaan:', err);
        showError('Gagal memuat data pertanyaan. Coba muat ulang halaman.');
        return;
    }

    // Resume from saved progress
    if (App.progress.answers?.length > 0) {
        currentQuestion = App.progress.answers.length;
        if (currentQuestion >= questionsData.length) {
            renderFinishedState();
            return;
        }
    } else {
        currentQuestion = 0;
    }

    renderQuestion();
}

// ── Rendering ────────────────────────────────────────────

function renderQuestion() {
    const q = questionsData[currentQuestion];
    if (!q) return;

    const progress = ((currentQuestion + 1) / questionsData.length) * 100;

    const bar    = document.getElementById('quiz-progress-bar');
    const curr   = document.getElementById('quiz-current-num');
    const total  = document.getElementById('quiz-total-num');
    const scen   = document.getElementById('scenario-text');
    const qText  = document.getElementById('question-text');
    const opts   = document.getElementById('options-container');

    if (bar)   bar.style.width    = `${progress}%`;
    if (curr)  curr.textContent   = currentQuestion + 1;
    if (total) total.textContent  = ` / ${questionsData.length}`;
    if (scen)  scen.textContent   = `Skenario ${currentQuestion + 1}`;
    if (qText) qText.textContent  = `"${q.text}"`;

    if (opts) {
        opts.innerHTML = '';
        q.options.forEach((opt, idx) => {
            const btn = buildOptionButton(opt, idx);
            opts.appendChild(btn);
        });
    }

    if (window.lucide) lucide.createIcons();
}

function buildOptionButton(opt, idx) {
    const btn = document.createElement('button');
    btn.type  = 'button';
    btn.setAttribute('aria-label', `Pilihan ${opt.label}: ${opt.text}`);
    btn.className = `
        w-full p-6 text-left border-2 border-gray-100 rounded-[2.5rem]
        transition-all duration-300 flex items-start gap-6 group shadow-sm
        hover:shadow-xl hover:border-[#FFD52E] hover:bg-yellow-50/30 animate-fadeIn
    `.replace(/\s+/g, ' ').trim();
    btn.style.animationDelay = `${idx * 50}ms`;

    btn.innerHTML = `
        <div class="w-12 h-12 shrink-0 rounded-2xl border-2 border-gray-100 flex items-center justify-center font-black text-lg group-hover:bg-black group-hover:border-black group-hover:text-white group-hover:rotate-12 transition-all bg-white" aria-hidden="true">
            ${opt.label}
        </div>
        <div class="flex-1 mt-3">
            <span class="text-lg font-medium leading-relaxed text-gray-600 group-hover:text-black transition-colors">${opt.text}</span>
        </div>
    `;

    btn.addEventListener('click', () => handleAnswer(opt.type));
    return btn;
}

function renderFinishedState() {
    document.getElementById('quiz-active-state')?.classList.add('hidden');
    const fin = document.getElementById('quiz-finished-state');
    if (fin) {
        fin.classList.remove('hidden');
        fin.classList.add('flex');
    }
    wireRetakeButton();
    wireNavLink();
    if (window.lucide) lucide.createIcons();
}

function showError(msg) {
    const container = document.getElementById('quiz-active-state');
    if (container) {
        container.innerHTML = `<div class="p-10 text-center text-red-500 font-bold">${msg}</div>`;
    }
}

// ── Logic ────────────────────────────────────────────────

async function handleAnswer(type) {
    const App = window.App;
    App.progress.answers.push({ type });

    if (currentQuestion < questionsData.length - 1) {
        currentQuestion++;
        renderQuestion();
        App.saveProgressToBackend(); // fire-and-forget auto-save
    } else {
        await calculateResults();
    }
}

async function calculateResults() {
    const App    = window.App;
    const counts = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };

    App.progress.answers.forEach(a => { if (counts[a.type] !== undefined) counts[a.type]++; });

    const calculated = Object.keys(counts).map(typeKey => {
        const passionId = App.typeToPassionId[typeKey];
        const pd        = App.passionData.find(p => p.id === passionId);
        return {
            id:         passionId,
            percentage: Math.round((counts[typeKey] / questionsData.length) * 100),
            title:      pd?.title ?? passionId,
            icon:       pd?.icon  ?? 'help-circle',
        };
    }).sort((a, b) => b.percentage - a.percentage);

    App.progress.results         = calculated;
    App.progress.roadmapProgress = {};

    await App.saveProgressToBackend();
    renderFinishedState();
}

function wireRetakeButton() {
    // Prevent wiring multiple times
    if (retakeButtonWired) return;
    retakeButtonWired = true;

    const btn = document.getElementById('btn-retake-quiz');
    btn?.addEventListener('click', async () => {
        const App         = window.App;
        App.progress      = { answers: [], results: null, roadmapProgress: {} };
        currentQuestion   = 0;

        await App.saveProgressToBackend();

        document.getElementById('quiz-finished-state')?.classList.add('hidden');
        document.getElementById('quiz-finished-state')?.classList.remove('flex');

        const active = document.getElementById('quiz-active-state');
        active?.classList.remove('hidden');

        // Ensure questions are loaded before rendering
        if (questionsData.length > 0) {
            renderQuestion();
        }
    });
}

function wireNavLink() {
    // Prevent wiring multiple times
    if (navLinkWired) return;
    navLinkWired = true;

    const btn = document.querySelector('[data-nav-link="roadmap"]');
    btn?.addEventListener('click', () => {
        const App = window.App;
        App.navigate('roadmap');
    });
}
