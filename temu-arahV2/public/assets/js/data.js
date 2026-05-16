/**
 * assets/js/data.js
 * Static passion catalogue and type-to-passion mapping.
 * Keeping data separate makes it easy to swap with a dynamic API later.
 */

/** @type {Array<PassionItem>} */
export const passionData = [
    {
        id: 'bisnis',
        title: 'Bisnis & Kewirausahaan',
        faculty: 'Ekonomi & Bisnis',
        icon: 'briefcase',
        description: 'Fokus pada penciptaan peluang, manajemen keuangan, kepemimpinan pasar, dan pengembangan profit.',
        roadmap: [
            { id: 'bs-1', title: 'Dasar Kewirausahaan',   desc: 'Mempelajari cara validasi ide bisnis.',                   video: 'https://youtube.com' },
            { id: 'bs-2', title: 'Manajemen Keuangan',     desc: 'Memahami arus kas, proyeksi laba rugi.',                 video: 'https://youtube.com' },
            { id: 'bs-3', title: 'Pemasaran Digital',      desc: 'Strategi akuisisi pelanggan melalui medsos.',            video: 'https://youtube.com' },
            { id: 'bs-4', title: 'Strategi Skala Bisnis',  desc: 'Cara membangun tim dan ekspansi bisnis.',                video: 'https://youtube.com' },
        ],
    },
    {
        id: 'sains',
        title: 'Sains & Analisis Data',
        faculty: 'MIPA / Ilmu Data',
        icon: 'microscope',
        description: 'Mengedepankan logika, riset mendalam, pemahaman teori, dan pengambilan keputusan berbasis data.',
        roadmap: [
            { id: 'sn-1', title: 'Metodologi Riset',   desc: 'Merumuskan hipotesis dan metode pengumpulan data.',    video: 'https://youtube.com' },
            { id: 'sn-2', title: 'Statistika Terapan', desc: 'Memahami probabilitas dan pengujian statistik.',        video: 'https://youtube.com' },
            { id: 'sn-3', title: 'Analisis Data',       desc: 'Pengolahan data menggunakan Python atau R.',            video: 'https://youtube.com' },
            { id: 'sn-4', title: 'Visualisasi Data',    desc: 'Menyajikan temuan menggunakan Tableau/PowerBI.',        video: 'https://youtube.com' },
        ],
    },
    {
        id: 'seni',
        title: 'Seni & Desain Kreatif',
        faculty: 'Seni Rupa & Desain',
        icon: 'palette',
        description: 'Mengekspresikan ide melalui visual, karya seni, konten multimedia, dan pengalaman pengguna yang estetis.',
        roadmap: [
            { id: 'ds-1', title: 'Prinsip Dasar Desain', desc: 'Mempelajari teori warna dan tipografi.',                video: 'https://youtube.com' },
            { id: 'ds-2', title: 'Software Kreatif',      desc: 'Penguasaan Adobe Illustrator / Figma.',                video: 'https://youtube.com' },
            { id: 'ds-3', title: 'UI/UX Design',          desc: 'Merancang antarmuka aplikasi.',                        video: 'https://youtube.com' },
            { id: 'ds-4', title: 'Pembuatan Portofolio',  desc: 'Menyusun karya untuk dipresentasikan.',               video: 'https://youtube.com' },
        ],
    },
    {
        id: 'sosial',
        title: 'Ilmu Sosial & Psikologi',
        faculty: 'Psikologi / Ilmu Sosial',
        icon: 'heart-handshake',
        description: 'Berfokus pada interaksi manusia, empati, membantu masyarakat, dan memahami dinamika sosial.',
        roadmap: [
            { id: 'so-1', title: 'Pengantar Psikologi',         desc: 'Dasar perilaku dan kognisi manusia.',                  video: 'https://youtube.com' },
            { id: 'so-2', title: 'Komunikasi Interpersonal',    desc: 'Teknik mendengarkan dan komunikasi empatik.',           video: 'https://youtube.com' },
            { id: 'so-3', title: 'Sosiologi & Komunitas',       desc: 'Struktur sosial dan dinamika masyarakat.',             video: 'https://youtube.com' },
            { id: 'so-4', title: 'Manajemen Relawan',           desc: 'Merancang program berdampak sosial.',                  video: 'https://youtube.com' },
        ],
    },
    {
        id: 'informatika',
        title: 'Teknik Informatika',
        faculty: 'Ilmu Komputer',
        icon: 'cpu',
        description: 'Membangun solusi melalui teknologi, perangkat lunak, sistem komputasi, dan kecerdasan buatan.',
        roadmap: [
            { id: 'it-1', title: 'Dasar Pemrograman',          desc: 'Logika pemrograman dasar (Python/C++).',               video: 'https://youtube.com' },
            { id: 'it-2', title: 'Struktur Data & Algoritma',  desc: 'Mengatur data secara efisien di memori.',               video: 'https://youtube.com' },
            { id: 'it-3', title: 'Pengembangan Web',           desc: 'Kerangka kerja modern untuk aplikasi.',                 video: 'https://youtube.com' },
            { id: 'it-4', title: 'Basis Data & Cloud',         desc: 'Menyimpan data aplikasi secara permanen.',              video: 'https://youtube.com' },
        ],
    },
    {
        id: 'industri',
        title: 'Manajemen & Teknik Industri',
        faculty: 'Teknik / Manajemen',
        icon: 'settings',
        description: 'Optimalisasi sistem, pengorganisasian alur kerja, manajemen rantai pasok, dan efisiensi operasional.',
        roadmap: [
            { id: 'id-1', title: 'Manajemen Operasi',      desc: 'Perencanaan produksi dan inventaris.',                 video: 'https://youtube.com' },
            { id: 'id-2', title: 'Ergonomi & Desain',       desc: 'Merancang lingkungan kerja produktif.',                video: 'https://youtube.com' },
            { id: 'id-3', title: 'Manajemen Proyek',        desc: 'Mengatur jadwal, tim, dan anggaran.',                  video: 'https://youtube.com' },
            { id: 'id-4', title: 'Pengendalian Kualitas',   desc: 'Metode Six Sigma dan standar ISO.',                    video: 'https://youtube.com' },
        ],
    },
];

/**
 * Maps quiz answer type (A–F) to a passion ID.
 * @type {Record<string, string>}
 */
export const typeToPassionId = {
    A: 'bisnis',
    B: 'sains',
    C: 'seni',
    D: 'sosial',
    E: 'informatika',
    F: 'industri',
};
