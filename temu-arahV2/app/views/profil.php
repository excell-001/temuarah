<div class="px-6 md:px-12 py-20 animate-fadeIn max-w-4xl mx-auto">
    <section
        aria-labelledby="profil-heading"
        class="bg-white rounded-[4rem] shadow-2xl border border-gray-100 overflow-hidden relative group"
    >
        <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FFD52E]/20 rounded-full blur-[100px] -z-10 group-hover:scale-150 transition-transform duration-[3s]" aria-hidden="true"></div>

        <!-- Header -->
        <div class="px-10 py-12 md:px-16 md:py-16 border-b border-gray-50 bg-gray-50/50 flex flex-col md:flex-row justify-between items-center gap-8">
            <div class="flex items-center gap-6">
                <div class="w-24 h-24 bg-[#FFD52E] rounded-[2rem] flex items-center justify-center shadow-lg shadow-yellow-500/20 rotate-3" aria-hidden="true">
                    <i data-lucide="user" class="w-10 h-10 text-black"></i>
                </div>
                <div>
                    <h1 id="profil-heading" class="text-4xl font-black uppercase tracking-tighter italic text-black">Data Profil</h1>
                    <p class="text-gray-500 font-medium mt-1">Kelola informasi identitas Anda.</p>
                </div>
            </div>
            <button
                id="btn-edit-profil"
                type="button"
                aria-label="Edit profil"
                class="bg-black text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center gap-2 hover:bg-[#FFD52E] hover:text-black transition-all shadow-xl hover:shadow-yellow-500/20 active:scale-95"
            >
                <i data-lucide="edit-3" class="w-4 h-4" aria-hidden="true"></i> Edit Profil
            </button>
        </div>

        <!-- Form -->
        <form id="form-profil" novalidate class="p-10 md:p-16 space-y-8">
            <div class="grid md:grid-cols-2 gap-8">
                <!-- Email (readonly) -->
                <div class="space-y-3">
                    <label for="prof-email" class="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Alamat Email (Akun)</label>
                    <div class="relative">
                        <i data-lucide="mail" class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" aria-hidden="true"></i>
                        <input type="email" id="prof-email" name="email" disabled
                            class="w-full bg-gray-100 rounded-2xl py-4 pl-14 pr-5 font-bold text-gray-500 cursor-not-allowed">
                    </div>
                </div>

                <!-- Nama -->
                <div class="space-y-3">
                    <label for="prof-nama" class="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Nama Lengkap</label>
                    <div class="relative">
                        <i data-lucide="user" id="icon-nama" class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" aria-hidden="true"></i>
                        <input type="text" id="prof-nama" name="fullName" readonly placeholder="Belum diisi"
                            class="w-full bg-gray-50 rounded-2xl py-4 pl-14 pr-5 font-bold text-gray-600 outline-none transition-all prof-input">
                    </div>
                </div>

                <!-- Sekolah -->
                <div class="space-y-3">
                    <label for="prof-sekolah" class="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Asal Sekolah / Instansi</label>
                    <div class="relative">
                        <i data-lucide="book-open" id="icon-sekolah" class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" aria-hidden="true"></i>
                        <input type="text" id="prof-sekolah" name="school" readonly placeholder="Belum diisi"
                            class="w-full bg-gray-50 rounded-2xl py-4 pl-14 pr-5 font-bold text-gray-600 outline-none transition-all prof-input">
                    </div>
                </div>

                <!-- Telepon -->
                <div class="space-y-3">
                    <label for="prof-telepon" class="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Nomor Telepon</label>
                    <div class="relative">
                        <i data-lucide="phone" id="icon-telepon" class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" aria-hidden="true"></i>
                        <input type="tel" id="prof-telepon" name="phone" readonly placeholder="Belum diisi"
                            class="w-full bg-gray-50 rounded-2xl py-4 pl-14 pr-5 font-bold text-gray-600 outline-none transition-all prof-input">
                    </div>
                </div>
            </div>

            <div class="pt-8 mt-8 border-t border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center">
                <button
                    type="button"
                    id="btn-logout"
                    aria-label="Keluar dari aplikasi"
                    class="px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm text-red-500 bg-red-50 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2 w-full md:w-auto"
                >
                    <i data-lucide="log-out" class="w-4 h-4" aria-hidden="true"></i> Keluar dari Aplikasi
                </button>

                <div id="btn-actions-edit" class="hidden gap-4 w-full md:w-auto justify-end" aria-live="polite">
                    <button type="button" id="btn-batal-edit"
                        class="px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm text-gray-500 hover:bg-gray-100 transition-all">
                        Batal
                    </button>
                    <button type="submit"
                        class="bg-[#FFD52E] text-black px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center gap-2 hover:scale-105 transition-all shadow-xl active:scale-95">
                        <i data-lucide="save" class="w-4 h-4" aria-hidden="true"></i> Simpan
                    </button>
                </div>
            </div>
        </form>
    </section>
</div>
