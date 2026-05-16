<div class="px-6 md:px-12 py-20 animate-fadeIn">
    <!-- JIKA BELUM ADA DATA -->
    <div id="roadmap-empty-state" class="mb-20 p-10 bg-yellow-50 rounded-[3rem] border-2 border-[#FFD52E]/20 flex flex-col md:flex-row items-center gap-10 shadow-2xl shadow-yellow-500/5">
        <div class="bg-[#FFD52E] p-5 rounded-[2rem] text-black shadow-xl animate-bounce duration-[3000ms]"><i data-lucide="info" class="w-10 h-10"></i></div>
        <div class="flex-1 text-center md:text-left">
            <p class="font-black text-2xl uppercase tracking-tighter italic">MODE PREVIEW</p>
            <p class="text-gray-600 font-medium text-lg mt-1">Lengkapi kuisioner terlebih dahulu untuk mendapatkan peta jalan pribadi yang paling sesuai dengan potensi Anda.</p>
        </div>
        <button id="btn-goto-kuisioner-roadmap" class="bg-black text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all">MULAI SEKARANG</button>
    </div>

    <!-- JIKA DATA SUDAH ADA -->
    <div id="roadmap-content-state" class="hidden grid lg:grid-cols-12 gap-12">
        <div class="lg:col-span-4 space-y-6">
            <div class="mb-10">
                <span class="text-[#FFD52E] font-black text-sm tracking-[0.4em] uppercase">DISTRIBUSI MINAT</span>
                <h2 class="text-4xl font-black text-black uppercase tracking-tighter mt-2 italic">Rekomendasi</h2>
            </div>
            <div id="roadmap-sidebar" class="flex flex-col gap-4"></div>
        </div>

        <div class="lg:col-span-8">
            <div class="bg-white border border-gray-50 rounded-[4rem] shadow-2xl shadow-gray-100 overflow-hidden sticky top-32">
                <div class="p-10 md:p-12 border-b bg-gray-50/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div>
                        <h3 id="rm-detail-title" class="text-4xl font-black text-black uppercase tracking-tighter italic mb-2">...</h3>
                        <div class="flex items-center gap-4 font-bold text-gray-400 uppercase text-xs tracking-widest">
                            <span class="flex items-center gap-2"><i data-lucide="target" class="w-4 h-4"></i> 4 Langkah Utama</span>
                        </div>
                    </div>
                    <div class="bg-white px-8 py-4 rounded-3xl border border-gray-100 flex items-center gap-6 shadow-sm hover:shadow-lg transition-all duration-500">
                        <div>
                            <p class="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Progres Roadmap</p>
                            <div class="w-24 h-2 bg-gray-100 rounded-full overflow-hidden mt-1">
                                <div id="rm-detail-progress-bar" class="bg-[#FFD52E] h-full transition-all duration-[1.5s]" style="width: 0%"></div>
                            </div>
                        </div>
                        <span id="rm-detail-progress-text" class="text-2xl font-black italic">0%</span>
                    </div>
                </div>
                <div class="p-10 md:p-16 space-y-16 relative" id="rm-detail-steps">
                     <!-- Dirender JS -->
                </div>
            </div>
        </div>
    </div>
</div>
