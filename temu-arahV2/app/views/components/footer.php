<footer class="bg-white border-t py-12 px-6 md:px-12 text-sm text-gray-500 mt-auto" role="contentinfo">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <!-- Brand -->
        <div class="col-span-1 md:col-span-2">
            <div class="flex items-center gap-2 mb-4">
                <span class="bg-[#FFD52E] p-1 rounded-md" aria-hidden="true">
                    <i data-lucide="compass" class="text-black w-4 h-4"></i>
                </span>
                <span class="text-black font-black uppercase text-lg">Temu Arah</span>
            </div>
            <p class="max-w-sm leading-relaxed text-gray-400">
                Platform navigasi pendidikan yang membantu generasi muda menemukan passion.
            </p>
        </div>

        <!-- Nav Links -->
        <nav aria-label="Footer navigasi">
            <h2 class="text-black font-black uppercase mb-6 tracking-widest text-sm">Navigasi</h2>
            <ul class="space-y-4 font-bold">
                <li><button class="hover:text-[#FFD52E] transition-colors" data-nav-link="beranda">Beranda</button></li>
                <li><button class="hover:text-[#FFD52E] transition-colors" data-nav-link="kuisioner">Kuisioner</button></li>
                <li><button class="hover:text-[#FFD52E] transition-colors" data-nav-link="roadmap">Road Map</button></li>
                <li><button class="hover:text-[#FFD52E] transition-colors" data-nav-link="passion">Passion</button></li>
            </ul>
        </nav>

        <!-- Contact -->
        <address class="not-italic">
            <h2 class="text-black font-black uppercase mb-6 tracking-widest text-sm">Hubungi Kami</h2>
            <p class="font-bold">
                <a href="mailto:support@temuarah.edu" class="hover:text-[#FFD52E] transition-colors">support@temuarah.edu</a>
            </p>
            <p class="mt-2 text-xs">Bandung, Indonesia</p>
        </address>
    </div>

    <div class="max-w-7xl mx-auto border-t border-gray-100 mt-12 pt-8 text-center md:text-left">
        <p>© <?= date('Y') ?> Temu Arah. Hak Cipta Terpelihara.</p>
    </div>
</footer>
