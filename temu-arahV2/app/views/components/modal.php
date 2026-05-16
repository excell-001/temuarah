<!-- =============================================
     MODAL 1: Login Prompt (akses terbatas)
============================================= -->
<div
    id="modal-login-prompt"
    class="hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4 animate-fadeIn"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-login-prompt-title"
    aria-describedby="modal-login-prompt-desc"
>
    <div class="bg-white rounded-[3rem] w-full max-w-sm p-10 text-center shadow-2xl relative">
        <button
            id="btn-close-login-prompt"
            aria-label="Tutup dialog"
            class="absolute top-6 right-6 p-2 bg-gray-100 text-gray-500 hover:text-black rounded-full transition-colors"
        >
            <i data-lucide="x" class="w-4 h-4" aria-hidden="true"></i>
        </button>

        <div class="flex justify-center mb-6" aria-hidden="true">
            <span class="bg-[#FFD52E]/20 p-4 rounded-full">
                <i data-lucide="lock" class="w-8 h-8 text-black"></i>
            </span>
        </div>

        <h2 id="modal-login-prompt-title" class="text-2xl font-black uppercase tracking-tighter italic mb-4">
            Akses Terbatas
        </h2>
        <p id="modal-login-prompt-desc" class="text-gray-500 font-medium mb-8 leading-relaxed">
            Login terlebih dahulu, apabila ingin melanjutkan.
        </p>
        <button
            id="btn-goto-auth"
            class="w-full bg-[#FFD52E] text-black py-4 rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-xl shadow-yellow-500/20"
        >
            Lanjut Ke Login <i data-lucide="arrow-right" class="w-5 h-5" aria-hidden="true"></i>
        </button>
    </div>
</div>

<!-- =============================================
     MODAL 2: Auth Form (Login & Register)
============================================= -->
<div
    id="modal-auth"
    class="hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fadeIn"
    role="dialog"
    aria-modal="true"
    aria-labelledby="auth-title"
    aria-describedby="auth-subtitle"
>
    <div class="bg-white rounded-[3rem] w-full max-w-md p-10 relative shadow-2xl border-2 border-gray-100">
        <button
            id="btn-close-auth"
            aria-label="Tutup form login"
            class="absolute top-6 right-6 p-2 bg-gray-100 text-gray-500 hover:text-black rounded-full transition-colors"
        >
            <i data-lucide="x" class="w-5 h-5" aria-hidden="true"></i>
        </button>

        <div class="flex justify-center mb-6" aria-hidden="true">
            <span class="bg-[#FFD52E] p-4 rounded-2xl shadow-lg">
                <i data-lucide="lock" class="w-8 h-8 text-black"></i>
            </span>
        </div>

        <h2 id="auth-title" class="text-3xl font-black text-center uppercase tracking-tighter italic mb-2">
            Masuk Sistem
        </h2>
        <p id="auth-subtitle" class="text-gray-500 text-center mb-8 font-medium">
            Silakan masuk untuk melanjutkan navigasi.
        </p>

        <div id="auth-error" role="alert" aria-live="assertive" class="hidden bg-red-50 text-red-500 p-4 rounded-xl mb-6 text-sm font-bold border border-red-100 text-center"></div>

        <form id="auth-form" novalidate class="space-y-4">
            <div class="relative">
                <i data-lucide="mail" class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" aria-hidden="true"></i>
                <label for="auth-email" class="sr-only">Alamat Email</label>
                <input
                    type="email"
                    id="auth-email"
                    name="email"
                    required
                    autocomplete="email"
                    placeholder="Alamat Email"
                    class="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 pl-12 pr-4 font-medium outline-none focus:border-[#FFD52E] focus:ring-4 focus:ring-[#FFD52E]/20 transition-all"
                >
            </div>
            <div class="relative">
                <i data-lucide="lock" class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" aria-hidden="true"></i>
                <label for="auth-password" class="sr-only">Kata Sandi</label>
                <input
                    type="password"
                    id="auth-password"
                    name="password"
                    required
                    minlength="6"
                    autocomplete="current-password"
                    placeholder="Kata Sandi (Min. 6 Karakter)"
                    class="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 pl-12 pr-4 font-medium outline-none focus:border-[#FFD52E] focus:ring-4 focus:ring-[#FFD52E]/20 transition-all"
                >
            </div>
            <button
                type="submit"
                id="auth-submit-btn"
                class="w-full bg-black text-white py-4 rounded-2xl font-black uppercase tracking-widest mt-4 hover:bg-[#FFD52E] hover:text-black hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-300"
            >
                Masuk
            </button>
        </form>

        <div class="mt-8 text-center">
            <button type="button" id="auth-toggle-btn" class="text-gray-500 font-bold text-sm hover:text-black transition-colors">
                Belum punya akun? Daftar gratis
            </button>
        </div>
    </div>
</div>

<!-- =============================================
     MODAL 3: Passion Detail
============================================= -->
<div
    id="modal-passion-detail"
    class="hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4 animate-fadeIn"
    role="dialog"
    aria-modal="true"
    aria-labelledby="passion-detail-heading"
>
    <div id="passion-detail-content" class="bg-white rounded-[3rem] w-full max-w-2xl p-8 md:p-12 relative shadow-2xl">
        <!-- Content rendered dynamically by passion.js -->
    </div>
</div>
