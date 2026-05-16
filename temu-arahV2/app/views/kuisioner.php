<div class="px-6 md:px-12 py-20 flex justify-center animate-fadeIn min-h-[85vh]">
    
    <!-- STATE 1: PERTANYAAN AKTIF -->
    <div id="quiz-active-state" class="w-full max-w-5xl bg-white rounded-[4rem] shadow-[0_40px_100px_rgba(0,0,0,0.06)] border border-gray-50 overflow-hidden relative">
        <div class="absolute top-0 left-0 w-full h-2 bg-gray-50">
            <div id="quiz-progress-bar" class="h-full bg-[#FFD52E] transition-all duration-700 ease-out shadow-[0_0_15px_rgba(255,213,46,0.5)]" style="width: 0%"></div>
        </div>
        
        <div class="px-8 md:px-16 py-10 border-b flex justify-between items-center bg-gray-50/30">
            <div><h2 class="text-3xl font-black uppercase tracking-tighter italic">ANALISIS KARAKTER</h2></div>
            <div class="text-right">
                <span id="quiz-current-num" class="text-black font-black text-2xl italic tracking-tighter">1</span>
                <span id="quiz-total-num" class="text-gray-300 font-black text-xl italic tracking-tighter"> / 30</span>
            </div>
        </div>
        
        <div class="p-8 md:p-16">
            <div class="mb-14 min-h-[120px]">
                <p id="scenario-text" class="text-[#FFD52E] font-black text-xs uppercase tracking-[0.3em] mb-4">Skenario 1</p>
                <h3 id="question-text" class="text-3xl md:text-4xl font-semibold text-[#1A1A1A] leading-tight tracking-tight italic">...</h3>
            </div>
            <div id="options-container" class="grid gap-4 md:grid-cols-2">
                <!-- Dirender JS -->
            </div>
        </div>
    </div>

    <!-- STATE 2: SELESAI / DATA DIPROSES -->
    <div id="quiz-finished-state" class="hidden flex-col items-center justify-center text-center w-full">
        <div class="relative">
            <div class="absolute inset-0 bg-[#FFD52E] blur-[100px] opacity-20 rounded-full animate-pulse"></div>
            <div class="relative w-32 h-32 bg-white rounded-[2.5rem] flex items-center justify-center mb-10 border border-gray-100 shadow-2xl mx-auto animate-bounce duration-[2000ms]">
                <i data-lucide="check-circle-2" class="w-16 h-16 text-[#FFD52E]"></i>
            </div>
        </div>
        <h2 class="text-6xl font-black mb-6 uppercase tracking-tighter italic">DATA DIPROSES!</h2>
        <p class="text-gray-400 max-w-xl text-xl mb-14 font-medium leading-relaxed">
            Luar biasa! Berdasarkan pola dari 30 keputusan yang Anda buat, kami telah menyusun profil minat dan rekomendasi arah yang tepat.
        </p>
        <div class="flex flex-col sm:flex-row gap-6 justify-center">
            <button data-nav-link="roadmap" class="bg-[#FFD52E] text-black px-12 py-5 rounded-2xl font-black flex items-center gap-4 hover:scale-110 active:scale-95 transition-all shadow-xl shadow-yellow-500/20 uppercase tracking-[0.2em]">
                LIHAT HASIL & ROADMAP <i data-lucide="arrow-right" class="w-6 h-6"></i>
            </button>
            <button id="btn-retake-quiz" type="button" class="bg-white border-2 border-gray-100 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:border-black transition-all">
                ULANG KUISIONER
            </button>
        </div>
    </div>

</div>
