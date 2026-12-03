/**
 * ============================================================================
 * RAZ Download Manager - Main Bilingual Localization System
 * File: website/js/RAZMainLang.js
 * Deskripsi: Modul lokalisasi bilingual (Indonesia & Inggris) untuk situs resmi
 *            RAZ Download Manager (dm.it-raz.com).
 * Terakhir Diupdate: 2026-11-16 22:40 WIB
 * Versi: 1.0.0 (RAZ DM Modern Tech Release - Added Tour Masonry Gallery Keys)
 * Standar: RAZ Enterprise Language Protocol (Gaya Santai, Presisi, Ramah Awam)
 * ============================================================================
 */

const RAZMainLang = {
    STORAGE_KEY: 'raz_site_lang',
    DEFAULT_LANG: 'id',

    translations: {
        id: {
            // Splash & Controls
            'splash-loading': 'Memuat RAZ Download Manager...',
            'switch-lang': 'Ganti Bahasa',
            'switch-theme': 'Ubah Tema',

            // Navbar
            'nav-home': 'Beranda',
            'nav-features': 'Fitur Unggulan',
            'nav-benchmark': 'Benchmark vs IDM',
            'nav-compare': 'Perbandingan',
            'nav-download': 'Donlot Installer',
            'nav-faq': 'FAQ',
            'nav-docs': 'Dokumentasi',
            'nav-donate': 'Donasi',
            'nav-btn-download': 'Download Gratis',

            // Hero Section
            'hero-badge': 'The Next-Gen High-Speed Download Manager',
            'hero-title-1': 'Download Ngebut Tanpa Batas,',
            'hero-title-2': 'Bebas Lisensi & Nol Iklan',
            'hero-subtitle': 'Download manager modern berbasis Rust dengan arsitektur multi-thread hingga 64 jalur simultan. Gak ada lagi drama pop-up lisensi bajakan atau trial expired. Terintegrasi BitTorrent, video sniffer, dan AI Assistant.',
            'hero-btn-download': 'Donlot Installer (v1.0.1)',
            'hero-btn-benchmark': 'Lihat Benchmark vs IDM',
            'hero-btn-donate': 'Donasi QRIS',
            'hero-meta': 'Windows 10/11 (64-bit) • 100% Open Source • Terverifikasi Bebas Virus/Malware',

            // Speed Metric Bar
            'metric-speed-val': '5.4×',
            'metric-speed-title': 'Lebih Cepat dari IDM',
            'metric-speed-desc': 'Berdasarkan pengujian resmi file 1 GiB dengan koneksi multi-part paralel.',
            'metric-threads-val': '64',
            'metric-threads-title': 'Koneksi Simultan',
            'metric-threads-desc': 'Membagi file jadi puluhan bagian dan menariknya bersamaan.',
            'metric-bloat-val': '0 MB',
            'metric-bloat-title': 'Zero Bloatware',
            'metric-bloat-desc': 'Murni dibuat dengan Rust native, tanpa Java, tanpa Electron.',
            'metric-sat-val': '100%',
            'metric-sat-title': 'Saturasi Bandwidth',
            'metric-sat-desc': 'Maksimalkan throughput ISP lo sampai ke batas kapasitas tertinggi.',

            // Interactive Benchmark
            'bench-label': 'Pembuktian Kecepatan Nyata',
            'bench-title-1': 'Bukan Sekadar Klaim,',
            'bench-title-2': 'Tapi Teruji Sampai Milidetik',
            'bench-desc': 'Hasil benchmark kami di PC yang sama, server lokal yang sama, dan diuji secara bergantian.',
            'bench-tab-1gib': 'File 1 GiB (Koneksi Cepat)',
            'bench-tab-small': 'File Kecil (256 KiB)',
            'bench-tab-conns': 'Server Batas 2 Koneksi',
            'bench-ratio': '5.4×',
            'bench-ratio-label': 'Lebih Kencang',
            'bench-replay': 'Putar Ulang Race',
            'bench-note': 'Dimainkan sesuai durasi nyata. RAZ DM langsung menyedot semua koneksi dari milidetik pertama.',

            // App Tour
            'tour-label': 'Tampilan Antarmuka',
            'tour-title-1': 'Desain Klasik yang Lo Kenal,',
            'tour-title-2': 'Engine Modern yang Jauh Lebih Kencang',
            'tour-desc': 'Layout praktis dan familiar seperti download manager yang lo pake selama bertahun-tahun, tapi dengan teknologi modern dan fitur yang belum pernah ada sebelumnya.',
            'tour-filter-all': 'Semua Tampilan',
            'tour-filter-dark': 'Mode Gelap',
            'tour-filter-light': 'Mode Terang',
            'tour-filter-main': 'Jendela Utama',
            'tour-filter-download': 'Proses Unduhan',
            'tour-filter-settings': 'Konfigurasi & Folder',
            'tour-filter-media': 'Media & Torrent',
            'tour-filter-tools': 'Alat & Bantuan',
            'tour-toggle-all': 'Buka Semua Detail',
            'tour-toggle-all-collapse': 'Tutup Semua Detail',
            'tour-show-all-btn': 'Tampilkan Semua 28 Antarmuka',
            'tour-hide-btn': 'Ciutkan Tampilan Antarmuka',
            'tour-btn-view': 'Lihat Penuh',
            'tour-tab-main-title': 'Layar Utama (Mode Gelap)',
            'tour-tab-main-desc': 'Daftar donlotan bersih, kategorisasi otomatis (Dokumen, Video, Program, Musik), dan toolbar emas responsif.',
            'tour-tab-main-light-title': 'Layar Utama (Mode Terang)',
            'tour-tab-main-light-desc': 'Tampilan antarmuka mode terang Windows dengan kontras presisi tinggi, pill hangat, dan teks tajam.',
            'tour-tab-catch-title': 'Konfirmasi Donlotan (Mode Gelap)',
            'tour-tab-catch-desc': 'Pop-up otomatis dari browser untuk memilih folder simpan, kategori, dan mulai donlotan (Obsidian Dark).',
            'tour-tab-catch-light-title': 'Konfirmasi Donlotan (Mode Terang)',
            'tour-tab-catch-light-desc': 'Tampilan pop-up tangkapan link bertema terang Windows dengan tombol amber dan pemilih kategori.',
            'tour-tab-progress-title': 'Proses Donlot (Mode Gelap)',
            'tour-tab-progress-desc': 'Pantau kecepatan, bendera server, dan segmen multi-thread secara real-time (Tema Obsidian Gelap).',
            'tour-tab-progress-light-title': 'Proses Donlot (Mode Terang)',
            'tour-tab-progress-light-desc': 'Tampilan dialog progres tema terang Windows dengan kontras tajam dan pemantauan thread live.',
            'tour-tab-completed-title': 'Donlotan Selesai (Mode Gelap)',
            'tour-tab-completed-desc': 'Notifikasi instan dengan opsi langsung buka file, buka folder tujuan, atau buka dengan aplikasi (Obsidian Dark).',
            'tour-tab-completed-light-title': 'Donlotan Selesai (Mode Terang)',
            'tour-tab-completed-light-desc': 'Tampilan dialog donlotan selesai tema terang Windows dengan tombol aksi amber presisi.',
            'tour-tab-options-title': 'Konfigurasi (Mode Gelap)',
            'tour-tab-options-desc': 'Integrasi browser otomatis, manajemen koneksi, proxy, hingga opsi perilaku sistem semau lo.',
            'tour-tab-options-light-title': 'Konfigurasi (Mode Terang)',
            'tour-tab-options-light-desc': 'Tampilan panel pengaturan tema terang dengan tombol aksen dan navigasi tab yang bersih.',
            'tour-tab-scheduler-title': 'Penjadwal (Mode Gelap)',
            'tour-tab-scheduler-desc': 'Otomasi download malam hari, manajemen antrean tugas, dan auto-shutdown PC (Obsidian Dark).',
            'tour-tab-scheduler-light-title': 'Penjadwal (Mode Terang)',
            'tour-tab-scheduler-light-desc': 'Tampilan jendela jadwal download tema terang Windows dengan kontrol waktu dan tombol amber.',
            'tour-tab-language-title': 'Pilihan Bahasa (Mode Gelap)',
            'tour-tab-language-desc': 'Dukungan 86+ bahasa dunia termasuk Bahasa Indo Oke yang santai dan ramah pengguna (Obsidian Dark).',
            'tour-tab-language-light-title': 'Pilihan Bahasa (Mode Terang)',
            'tour-tab-language-light-desc': 'Tampilan pemilihan bahasa tema terang Windows dengan pencarian cepat dan tombol amber.',
            'tour-tab-torrents-title': 'BitTorrent (Mode Gelap)',
            'tour-tab-torrents-desc': 'Buka magnet link dan file .torrent langsung di daftar download tanpa software terpisah (Obsidian Gold).',
            'tour-tab-torrents-light-title': 'BitTorrent (Mode Terang)',
            'tour-tab-torrents-light-desc': 'Dukungan penuh tema terang Windows dengan kontras tajam, tombol aksen amber, dan visualisasi file yang bersih.',
            'tour-tab-torrent-pieces-title': 'Visualisasi Potongan Torrent',
            'tour-tab-torrent-pieces-desc': 'Pantau blok file yang sedang diunduh secara grafis real-time, peer aktif, dan laju transfer.',
            'tour-tab-video-button-title': 'Tombol Unduh Video Browser',
            'tour-tab-video-button-desc': 'Tombol melayang 1-klik dengan logo resmi RAZ yang muncul otomatis di pojok video player browser.',
            'tour-tab-video-title': 'Donlot Video Web (Mode Gelap)',
            'tour-tab-video-desc': 'Download video sampai 4K dan ekstrak audio MP3 dari YouTube, TikTok, dll (Tema Obsidian Gelap).',
            'tour-tab-video-light-title': 'Donlot Video Web (Mode Terang)',
            'tour-tab-video-light-desc': 'Dukungan penuh tema terang Windows dengan kontras tajam, tombol aksen amber, dan pemilih resolusi.',
            'tour-tab-about-title': 'Tentang RAZ DM (Mode Gelap)',
            'tour-tab-about-desc': 'Informasi lisensi GPL-3, versi biner, dan atribusi komponen open-source (Obsidian Dark).',
            'tour-tab-about-light-title': 'Tentang RAZ DM (Mode Terang)',
            'tour-tab-about-light-desc': 'Tampilan jendela tentang aplikasi tema terang Windows dengan kontras tajam dan tombol amber.',
            'tour-tab-updates-title': 'Cek Update (Mode Gelap)',
            'tour-tab-updates-desc': 'Verifikasi otomatis rilis terbaru dan opsi pengecekan update saat startup (Obsidian Dark).',
            'tour-tab-updates-light-title': 'Cek Update (Mode Terang)',
            'tour-tab-updates-light-desc': 'Tampilan dialog cek update tema terang Windows dengan tombol amber presisi.',
            'tour-tab-integration-title': 'Uji Integrasi Browser (Mode Gelap)',
            'tour-tab-integration-desc': 'Pengujian koneksi ekstensi browser, native messaging host, dan tangkapan link otomatis (Obsidian Dark).',
            'tour-tab-integration-light-title': 'Uji Integrasi Browser (Mode Terang)',
            'tour-tab-integration-light-desc': 'Tampilan panel integrasi browser tema terang Windows dengan tombol uji dan opsi tombol pintas.',
            'tour-tab-saveto-title': 'Folder Simpan Ke (Mode Gelap)',
            'tour-tab-saveto-desc': 'Kategorisasi otomatis per tipe file, direktori unduhan per kategori, dan arsitektur tanpa direktori sementara (Obsidian Dark).',
            'tour-tab-saveto-light-title': 'Folder Simpan Ke (Mode Terang)',
            'tour-tab-saveto-light-desc': 'Tampilan panel pengaturan folder tema terang Windows dengan kontrol jalur folder dan tombol aksi amber presisi.',

            // Core Features
            'feat-label': 'Fitur Unggulan',
            'feat-title-1': 'Semua Kebutuhan Download Lo,',
            'feat-title-2': 'Sudah Ada di Dalamnya',
            'feat-desc': 'Didesain untuk efisiensi maksimal, performa tinggi, dan kenyamanan pengguna tanpa kompromi.',
            'feat-1-title': 'Akselerasi Multi-Thread Turbo',
            'feat-1-desc': 'Membagi file menjadi hingga 64 segmen simultan dan otomatis memecah ulang segmen yang lambat.',
            'feat-2-title': 'Torrent & Magnet Client',
            'feat-2-desc': 'Download file torrent langsung dengan kontrol file selektif dan visualisasi pieces yang detail.',
            'feat-3-title': 'Video & Media Sniffer Otomatis',
            'feat-3-desc': 'Ekstensi browser mendeteksi video, audio, dan galeri secara otomatis untuk didonlot 1-klik.',
            'feat-4-title': 'Dukungan Akun Debrid',
            'feat-4-desc': 'Integrasi langsung dengan Real-Debrid, AllDebrid, dan Debrid-Link untuk direct link premium.',
            'feat-5-title': 'Ekstensi Semua Browser',
            'feat-5-desc': 'Kompatibel penuh dengan Chrome, Edge, Firefox, Brave, Opera, dan Vivaldi tanpa ribet.',
            'feat-6-title': 'AI Assistant MCP Server',
            'feat-6-desc': 'Hubungkan ke Claude, Gemini, atau ChatGPT untuk menambah, memantau, dan mengelola donlotan via prompt AI.',
            'feat-7-title': 'Smart Scheduler & Antrean',
            'feat-7-desc': 'Manajemen antrean download berbasis waktu, batas kecepatan (speed limiter), dan auto shutdown.',
            'feat-8-title': 'Organisir & Verifikasi Hash',
            'feat-8-desc': 'Kategorisasi file otomatis (Dokumen, Video, Musik, Program) dan verifikasi hash MD5/SHA-256.',
            'feat-9-title': 'CLI & JSON IPC API',
            'feat-9-desc': 'Kendalikan RAZ DM via command line (CLI) atau integrasikan ke skrip otomatisasi headless.',

            // Comparison
            'comp-label': 'Komparasi Terbuka',
            'comp-title-1': 'Kenapa Pindah ke',
            'comp-title-2': 'RAZ Download Manager?',
            'comp-desc': 'Bandingkan langsung RAZ Download Manager dengan software legendaris berbayar dan alternatif lainnya.',
            'comp-th-param': 'Fitur / Parameter',
            'comp-th-raz': 'RAZ Download Manager',
            'comp-th-idm': 'Internet Download Manager (IDM)',
            'comp-th-others': 'Download Manager Lain (FDM/Motrix)',
            'comp-price': 'Harga & Lisensi',
            'comp-price-raz': '100% Gratis Selamanya (GPL-3.0)',
            'comp-price-idm': 'Berbayar ($24.95 / lisensi atau langganan)',
            'comp-price-others': 'Gratis (Sebagian ada iklan/telemetri)',
            'comp-speed': 'Kecepatan File 1 GiB',
            'comp-speed-raz': '1.01 detik (5.4× lebih cepat)',
            'comp-speed-idm': '5.46 detik (median test)',
            'comp-speed-others': '3 - 6 detik',
            'comp-engine': 'Teknologi Engine',
            'comp-engine-raz': 'Rust Native (Ringan, Aman, 0 Memory Leak)',
            'comp-engine-idm': 'C++ Legacy (32-bit/64-bit klasik)',
            'comp-engine-others': 'Electron / Java (Boros RAM)',
            'comp-torrent': 'BitTorrent & Magnet',
            'comp-torrent-raz': 'Ya, Terintegrasi Langsung',
            'comp-torrent-idm': 'Tidak Didukung',
            'comp-torrent-others': 'Sebagian Mendukung',
            'comp-video': 'Video Sniffer dari Web',
            'comp-video-raz': 'Ya (Didukung engine yt-dlp & FFmpeg)',
            'comp-video-idm': 'Ya (Panel download video)',
            'comp-video-others': 'Terbatas / Butuh plugin tambahan',
            'comp-debrid': 'Integrasi Debrid',
            'comp-debrid-raz': 'Ya (Real-Debrid, AllDebrid, Debrid-Link)',
            'comp-debrid-idm': 'Tidak (Manual generate)',
            'comp-debrid-others': 'Tidak Ada',
            'comp-ai': 'AI MCP Assistant',
            'comp-ai-raz': 'Ya (Model Context Protocol resmi)',
            'comp-ai-idm': 'Tidak Ada',
            'comp-ai-others': 'Tidak Ada',
            'comp-popup': 'Pop-up Lisensi Palsu',
            'comp-popup-raz': 'Gak Pernah Ada Pop-up!',
            'comp-popup-idm': 'Sering muncul pop-up fake serial / expired',
            'comp-popup-others': 'Tergantung software',

            // Download Center
            'dl-label': 'Pusat Donlotan',
            'dl-title-1': 'Donlot RAZ Download Manager',
            'dl-title-2': 'Versi 1.0.1 Resmi',
            'dl-desc': 'Gratis selamanya buat siapa aja. Tanpa registrasi akun, tanpa iklan, dan tanpa installer titipan.',
            'dl-win-installer-title': 'Windows Installer (.exe)',
            'dl-win-installer-meta': 'Rekomendasi untuk Windows 10 & 11 (64-bit). Integrasi otomatis ke browser dan shortcut Start Menu.',
            'dl-win-installer-btn': 'Donlot Installer (setup.exe)',
            'dl-win-portable-title': 'Windows Portable (.zip)',
            'dl-win-portable-meta': 'Tanpa instalasi. Tinggal ekstrak ke folder atau flashdisk USB, semua data tersimpan di foldernya.',
            'dl-win-portable-btn': 'Donlot Portable (portable.zip)',
            'dl-win-binaries-title': 'Windows Binaries (.zip)',
            'dl-win-binaries-meta': 'Paket binary mandiri untuk power user dan otomasi skrip (razdownloadmanager.exe + CLI + MCP).',
            'dl-win-binaries-btn': 'Donlot Binaries (x64.zip)',
            'dl-other-title': 'Platform macOS & Linux',
            'dl-other-desc': 'Tersedia juga paket AppImage, .deb, dan .rpm untuk Linux, serta .dmg untuk macOS Apple Silicon & Intel.',
            'dl-other-btn': 'Lihat Rilis GitHub',
            'dl-checksum-btn': 'Lihat Checksum SHA-256',

            // Browser Extensions
            'browser-compat-title': 'Kompatibel Penuh dengan Browser Favorit Lo',

            // FAQ Section
            'faq-label': 'Pertanyaan Umum',
            'faq-title-1': 'Hal-Hal yang Sering Ditanyakan',
            'faq-title-2': 'Seputar RAZ Download Manager',
            'faq-desc': 'Penjelasan transparan dan santai biar lo makin paham cara kerja dan keunggulan RAZ Download Manager.',
            'faq-q1': 'Apakah RAZ Download Manager beneran 100% gratis selamanya?',
            'faq-a1': 'Iya, beneran 100% gratis! RAZ Download Manager dirilis dengan lisensi open-source GNU General Public License v3 (GPL-3.0). Gak ada sistem langganan bulanan, gak ada biaya lisensi tersembunyi, gak ada batas waktu trial 30 hari, dan gak akan pernah ada iklan sama sekali.',
            'faq-q2': 'Kenapa kecepatannya bisa 5.4× lebih cepat dari IDM?',
            'faq-a2': 'RAZ Download Manager ditulis murni menggunakan bahasa Rust yang terkenal sangat kencang dan aman dari memori leak. Engine kami membuka koneksi paralel secara simultan seketika sejak milidetik pertama dan langsung melakukan pembagian ulang potongan file (re-splitting) secara cerdas jika ada jalur koneksi yang lambat atau terhenti.',
            'faq-q3': 'Apakah aman dari virus, malware, atau adware?',
            'faq-a3': 'Sangat aman! Seluruh baris source code Open Source untuk diaudit publik di GitHub. Build aplikasi dikompilasi secara otomatis melalui GitHub Actions CI/CD langsung dari source code publik, bukan dari laptop pribadi. Setiap file rilis dilengkapi dengan hash SHA-256 resmi untuk verifikasi integritas file.',
            'faq-q4': 'Apakah saya bisa download Torrent langsung tanpa software lain?',
            'faq-a4': 'Bisa banget! RAZ Download Manager memiliki engine BitTorrent bawaan berbasis librqbit. Lo cukup klik link magnet atau buka file .torrent, pilih file mana saja yang ingin didonlot, dan pantau potongan file (pieces) secara real-time langsung di jendela utama.',
            'faq-q5': 'Bagaimana cara memasang ekstensi ke Google Chrome dan browser lain?',
            'faq-a5': 'Saat lo menjalankan installer (setup.exe), pastikan opsi integrasi browser dicentang. Ekstensi untuk Chrome, Edge, Brave, Opera, dan Firefox bisa langsung didonlot secara direct dari halaman donlotan resmi kami (Pusat Ekstensi) tanpa perlu melewati Chrome Web Store atau Add-ons Store.',
            'faq-q6': 'Bisa nggak saya impor riwayat atau daftar download lama saya dari IDM?',
            'faq-a6': 'Bisa! Di IDM, pilih menu Tasks → Export → To IDM export file. Kemudian di RAZ Download Manager, cukup buka menu Tasks → Import → From IDM export file. Semua link dan status antrean lo akan langsung berpindah.',

            // Footer
            'footer-tag': 'RAZ Download Manager adalah proyek download manager modern open-source berkecepatan tinggi dari ekosistem RAZ Creative Studio.',
            'footer-quick': 'Navigasi Cepat',
            'footer-product': 'Produk & Rilis',
            'footer-help': 'Panduan & Bantuan',
            'footer-ecosystem': 'Ekosistem RAZ',
            'footer-copyright': 'RAZ Creative Studio & Kontributor Open Source. Hak Cipta Dilindungi.',
        },
        en: {
            // Splash & Controls
            'splash-loading': 'Loading RAZ Download Manager...',
            'switch-lang': 'Switch Language',
            'switch-theme': 'Toggle Theme',

            // Navbar
            'nav-home': 'Home',
            'nav-features': 'Features',
            'nav-benchmark': 'Benchmark vs IDM',
            'nav-compare': 'Comparison',
            'nav-download': 'Download Installer',
            'nav-faq': 'FAQ',
            'nav-docs': 'Documentation',
            'nav-donate': 'Donate',
            'nav-btn-download': 'Free Download',

            // Hero Section
            'hero-badge': 'The Next-Gen High-Speed Download Manager',
            'hero-title-1': 'Blazing Fast Downloads,',
            'hero-title-2': 'No License Keys & Zero Ads',
            'hero-subtitle': 'A modern open-source download manager built from scratch in Rust with up to 64 parallel threads. No more fake serial key pop-ups or expired trials. Built-in BitTorrent, video sniffer, and AI Assistant.',
            'hero-btn-download': 'Download Installer (v1.0.1)',
            'hero-btn-benchmark': 'View Benchmark vs IDM',
            'hero-btn-donate': 'Donate (QRIS)',
            'hero-meta': 'Windows 10/11 (64-bit) • 100% Open Source • Verified Virus & Malware Free',

            // Speed Metric Bar
            'metric-speed-val': '5.4×',
            'metric-speed-title': 'Faster than IDM',
            'metric-speed-desc': 'Based on official 1 GiB file benchmark using parallel multi-part connections.',
            'metric-threads-val': '64',
            'metric-threads-title': 'Simultaneous Connections',
            'metric-threads-desc': 'Splits each file into dozens of segments and fetches them simultaneously.',
            'metric-bloat-val': '0 MB',
            'metric-bloat-title': 'Zero Bloatware',
            'metric-bloat-desc': 'Engineered purely with native Rust, no Java runtime, no Electron.',
            'metric-sat-val': '100%',
            'metric-sat-title': 'Bandwidth Saturation',
            'metric-sat-desc': 'Pushes your ISP connection throughput to its theoretical maximum.',

            // Interactive Benchmark
            'bench-label': 'Proven Performance',
            'bench-title-1': 'Not Just Big Claims,',
            'bench-title-2': 'Timed to the Millisecond',
            'bench-desc': 'Our benchmark conducted on the exact same PC and local test server, in alternating runs.',
            'bench-tab-1gib': '1 GiB File (Fast Link)',
            'bench-tab-small': 'Small File (256 KiB)',
            'bench-tab-conns': 'Server Limiting 2 Conns',
            'bench-ratio': '5.4×',
            'bench-ratio-label': 'Faster',
            'bench-replay': 'Replay Benchmark',
            'bench-note': 'Replayed in real-time. RAZ DM saturates all available connections from the very first millisecond.',

            // App Tour
            'tour-label': 'User Interface',
            'tour-title-1': 'The Classic Layout You Know,',
            'tour-title-2': 'A Modern Engine That Flies',
            'tour-desc': 'The familiar layout you have trusted for years, rebuilt with cutting-edge engineering and modern capabilities.',
            'tour-filter-all': 'All Views',
            'tour-filter-dark': 'Dark Mode',
            'tour-filter-light': 'Light Mode',
            'tour-filter-main': 'Main Window',
            'tour-filter-download': 'Download Flow',
            'tour-filter-settings': 'Settings & Folders',
            'tour-filter-media': 'Media & Torrent',
            'tour-filter-tools': 'Tools & Help',
            'tour-toggle-all': 'Expand All Details',
            'tour-toggle-all-collapse': 'Collapse All Details',
            'tour-show-all-btn': 'Show All 28 Interfaces',
            'tour-hide-btn': 'Collapse Screenshots',
            'tour-btn-view': 'Full Preview',
            'tour-tab-main-title': 'Main Window (Dark Mode)',
            'tour-tab-main-desc': 'Clean download manager list with automatic categorization (Documents, Videos, Programs, Music) and responsive toolbar.',
            'tour-tab-main-light-title': 'Main Window (Light Mode)',
            'tour-tab-main-light-desc': 'Windows light mode interface with high contrast, warm amber accents, and razor-sharp text.',
            'tour-tab-catch-title': 'Download Confirmation (Dark Mode)',
            'tour-tab-catch-desc': 'Instant browser pop-up to choose destination folder, category, and start downloading (Obsidian Dark).',
            'tour-tab-catch-light-title': 'Download Confirmation (Light Mode)',
            'tour-tab-catch-light-desc': 'Windows light mode download confirmation pop-up with warm amber button and category selector.',
            'tour-tab-progress-title': 'Download Progress (Dark Mode)',
            'tour-tab-progress-desc': 'Monitor transfer rate, server location flag, and live multi-thread byte segments (Obsidian Dark Theme).',
            'tour-tab-progress-light-title': 'Download Progress (Light Mode)',
            'tour-tab-progress-light-desc': 'Windows light mode progress dialog with high contrast and live connection tracking.',
            'tour-tab-completed-title': 'Download Completed (Dark Mode)',
            'tour-tab-completed-desc': 'Instant completion dialog with direct actions to open the file, open destination folder, or choose app (Obsidian Dark).',
            'tour-tab-completed-light-title': 'Download Completed (Light Mode)',
            'tour-tab-completed-light-desc': 'Windows light mode completion dialog with warm amber action buttons and clean file details.',
            'tour-tab-options-title': 'Settings (Dark Mode)',
            'tour-tab-options-desc': 'Automatic browser integration, network connection tuning, proxies, and custom behaviors.',
            'tour-tab-options-light-title': 'Settings (Light Mode)',
            'tour-tab-options-light-desc': 'Light mode settings panel with clean tab navigation and warm amber accents.',
            'tour-tab-scheduler-title': 'Scheduler (Dark Mode)',
            'tour-tab-scheduler-desc': 'Night schedule automation, download queues, and PC auto-shutdown options (Obsidian Dark).',
            'tour-tab-scheduler-light-title': 'Scheduler (Light Mode)',
            'tour-tab-scheduler-light-desc': 'Windows light mode download scheduler dialog with clean time pickers and warm amber buttons.',
            'tour-tab-language-title': 'Language Selection (Dark Mode)',
            'tour-tab-language-desc': 'Over 86 world languages supported including Bahasa Indo Oke for modern informal UI (Obsidian Dark).',
            'tour-tab-language-light-title': 'Language Selection (Light Mode)',
            'tour-tab-language-light-desc': 'Windows light mode language selection dialog with instant search and warm amber button.',
            'tour-tab-torrents-title': 'Built-in BitTorrent (Dark)',
            'tour-tab-torrents-desc': 'Open magnet links and .torrent files directly without separate client (Obsidian Gold theme).',
            'tour-tab-torrents-light-title': 'Built-in BitTorrent (Light)',
            'tour-tab-torrents-light-desc': 'Full Windows light mode support with high contrast, warm amber accents, and clean file tree.',
            'tour-tab-torrent-pieces-title': 'Torrent Pieces Visualization',
            'tour-tab-torrent-pieces-desc': 'Real-time graphical piece block monitoring, active peers, and transfer speed.',
            'tour-tab-video-button-title': 'Browser Video Sniffer Button',
            'tour-tab-video-button-desc': '1-click floating button with official RAZ logo appearing automatically on web video players.',
            'tour-tab-video-title': 'Web Video Downloader (Dark Mode)',
            'tour-tab-video-desc': 'Download up to 4K video and extract MP3 audio from YouTube, TikTok, etc. (Obsidian Dark Theme).',
            'tour-tab-video-light-title': 'Web Video Downloader (Light Mode)',
            'tour-tab-video-light-desc': 'Full Windows light mode support with high contrast, warm amber buttons, and stream quality selector.',
            'tour-tab-about-title': 'About RAZ DM (Dark Mode)',
            'tour-tab-about-desc': 'GPL-3 license details, binary build hash, and open-source component attribution (Obsidian Dark).',
            'tour-tab-about-light-title': 'About RAZ DM (Light Mode)',
            'tour-tab-about-light-desc': 'Windows light mode about dialog with crisp contrast, warm amber button, and project links.',
            'tour-tab-updates-title': 'Check for Updates (Dark Mode)',
            'tour-tab-updates-desc': 'Automatic version verification and check-on-startup settings (Obsidian Dark).',
            'tour-tab-updates-light-title': 'Check for Updates (Light Mode)',
            'tour-tab-updates-light-desc': 'Windows light mode update check dialog with crisp contrast and warm amber button.',
            'tour-tab-integration-title': 'Browser Integration Test (Dark Mode)',
            'tour-tab-integration-desc': 'Extension connection testing, native messaging host check, and auto-download capture (Obsidian Dark).',
            'tour-tab-integration-light-title': 'Browser Integration Test (Light Mode)',
            'tour-tab-integration-light-desc': 'Windows light mode browser integration settings with connection test button and hotkey config.',
            'tour-tab-saveto-title': 'Save To Directory (Dark Mode)',
            'tour-tab-saveto-desc': 'Automatic categorization by file type, per-category destination folders, and direct-to-disk writing (Obsidian Dark).',
            'tour-tab-saveto-light-title': 'Save To Directory (Light Mode)',
            'tour-tab-saveto-light-desc': 'Windows light mode download folder configuration with browse controls and warm amber actions.',

            // Core Features
            'feat-label': 'Core Features',
            'feat-title-1': 'Everything You Need,',
            'feat-title-2': 'Right Out of the Box',
            'feat-desc': 'Engineered for maximum efficiency, high throughput, and seamless user experience without compromise.',
            'feat-1-title': 'Turbo Multi-Thread Acceleration',
            'feat-1-desc': 'Divides downloads into up to 64 concurrent streams and dynamically re-splits slower segments.',
            'feat-2-title': 'Native BitTorrent & Magnet',
            'feat-2-desc': 'Download torrents seamlessly with selective file downloading and visual piece mapping.',
            'feat-3-title': 'Automatic Media Sniffer',
            'feat-3-desc': 'Browser extension sniffs videos, audios, and galleries automatically for one-click downloading.',
            'feat-4-title': 'Debrid Accounts Integration',
            'feat-4-desc': 'Native integration with Real-Debrid, AllDebrid, and Debrid-Link for unrestricted direct downloads.',
            'feat-5-title': 'All Modern Browsers Supported',
            'feat-5-desc': 'Full compatibility with Chrome, Edge, Firefox, Brave, Opera, and Vivaldi.',
            'feat-6-title': 'AI Assistant MCP Server',
            'feat-6-desc': 'Connect Claude, Gemini, or ChatGPT via Model Context Protocol to manage downloads via AI.',
            'feat-7-title': 'Smart Scheduler & Queue',
            'feat-7-desc': 'Time-based automated queues, dynamic speed limiters, and computer shutdown on completion.',
            'feat-8-title': 'Auto Categorizer & Hash Verifier',
            'feat-8-desc': 'Automated file categorization (Documents, Video, Music, Programs) and MD5/SHA-256 hash checks.',
            'feat-9-title': 'CLI & JSON IPC API',
            'feat-9-desc': 'Control RAZ DM from command-line interface or script it headlessly with JSON IPC automation.',

            // Comparison
            'comp-label': 'Transparent Comparison',
            'comp-title-1': 'Why Switch to',
            'comp-title-2': 'RAZ Download Manager?',
            'comp-desc': 'Directly compare RAZ Download Manager against legacy paid managers and other alternatives.',
            'comp-th-param': 'Feature / Metric',
            'comp-th-raz': 'RAZ Download Manager',
            'comp-th-idm': 'Internet Download Manager (IDM)',
            'comp-th-others': 'Other Download Managers (FDM/Motrix)',
            'comp-price': 'Price & Licensing',
            'comp-price-raz': '100% Free Forever (GPL-3.0)',
            'comp-price-idm': 'Paid ($24.95 / license or yearly sub)',
            'comp-price-others': 'Free (Some include ads/telemetry)',
            'comp-speed': '1 GiB Download Time',
            'comp-speed-raz': '1.01 seconds (5.4× faster)',
            'comp-speed-idm': '5.46 seconds (median run)',
            'comp-speed-others': '3 - 6 seconds',
            'comp-engine': 'Core Engine',
            'comp-engine-raz': 'Native Rust (Fast, Memory-safe, Zero Leaks)',
            'comp-engine-idm': 'Legacy C++ (Classic 32/64-bit)',
            'comp-engine-others': 'Electron / Java (Heavy RAM consumption)',
            'comp-torrent': 'BitTorrent & Magnet Links',
            'comp-torrent-raz': 'Yes, Native Built-in',
            'comp-torrent-idm': 'Not Supported',
            'comp-torrent-others': 'Some support it',
            'comp-video': 'Web Video Sniffer',
            'comp-video-raz': 'Yes (yt-dlp & FFmpeg integrated)',
            'comp-video-idm': 'Yes (Floating download bar)',
            'comp-video-others': 'Limited / Requires extra plugins',
            'comp-debrid': 'Debrid Accounts',
            'comp-debrid-raz': 'Yes (Real-Debrid, AllDebrid, Debrid-Link)',
            'comp-debrid-idm': 'No (Manual link generation)',
            'comp-debrid-others': 'None',
            'comp-ai': 'AI MCP Assistant',
            'comp-ai-raz': 'Yes (Official Model Context Protocol)',
            'comp-ai-idm': 'None',
            'comp-ai-others': 'None',
            'comp-popup': 'Fake Serial / Expired Popups',
            'comp-popup-raz': 'Zero Pop-ups, Ever!',
            'comp-popup-idm': 'Frequent fake serial / expired alerts',
            'comp-popup-others': 'Depends on software',

            // Download Center
            'dl-label': 'Download Center',
            'dl-title-1': 'Download RAZ Download Manager',
            'dl-title-2': 'Official Version 1.0.1',
            'dl-desc': 'Free forever for everyone. No sign-up required, no ads, nothing bundled.',
            'dl-win-installer-title': 'Windows Installer (.exe)',
            'dl-win-installer-meta': 'Recommended for Windows 10 & 11 (64-bit). Connects your browsers and creates Start menu shortcuts.',
            'dl-win-installer-btn': 'Download Installer (setup.exe)',
            'dl-win-portable-title': 'Windows Portable (.zip)',
            'dl-win-portable-meta': 'No installation required. Unzip anywhere or run from a USB drive. All data stays in its folder.',
            'dl-win-portable-btn': 'Download Portable (portable.zip)',
            'dl-win-binaries-title': 'Windows Binaries (.zip)',
            'dl-win-binaries-meta': 'Standalone binaries for power users and headless scripting (razdownloadmanager.exe + CLI + MCP).',
            'dl-win-binaries-btn': 'Download Binaries (x64.zip)',
            'dl-other-title': 'macOS & Linux Platforms',
            'dl-other-desc': 'AppImage, .deb, and .rpm available for Linux, and .dmg for macOS Apple Silicon & Intel.',
            'dl-other-btn': 'View GitHub Releases',
            'dl-checksum-btn': 'View SHA-256 Checksums',

            // Browser Extensions
            'browser-compat-title': 'Seamless Integration with Your Favorite Browsers',

            // FAQ Section
            'faq-label': 'Frequently Asked Questions',
            'faq-title-1': 'Common Inquiries About',
            'faq-title-2': 'RAZ Download Manager',
            'faq-desc': 'Transparent answers about how RAZ Download Manager works, its speed, and its open-source values.',
            'faq-q1': 'Is RAZ Download Manager truly 100% free forever?',
            'faq-a1': 'Yes, completely 100% free! RAZ Download Manager is licensed under the open-source GNU General Public License v3 (GPL-3.0). There are no paid tiers, no monthly subscriptions, no 30-day trial limitations, and no advertisements whatsoever.',
            'faq-q2': 'Why is it 5.4× faster than IDM in benchmarks?',
            'faq-a2': 'RAZ Download Manager is written from scratch in native Rust, providing near-instant socket initialization and zero runtime garbage collection pauses. It connects all parallel segments at once from millisecond zero and dynamically re-splits slow streams.',
            'faq-q3': 'Is it safe from malware, spyware, and adware?',
            'faq-a3': 'Completely safe. The entire source code is public and open for review on GitHub. Releases are compiled automatically by GitHub Actions CI/CD directly from the public repository. Every binary is published with cryptographic SHA-256 checksums.',
            'faq-q4': 'Can I download Torrents without third-party software?',
            'faq-a4': 'Yes! RAZ Download Manager includes a native BitTorrent client engine powered by librqbit. Simply click a magnet link or open a .torrent file to download selective files and watch the swarm pieces live.',
            'faq-q5': 'How do I install the browser extension?',
            'faq-a5': 'When running the setup installer, ensure browser integration is checked. Extensions for Chrome, Edge, Brave, Opera, and Firefox can be downloaded directly from our official Downloads page without going through the Chrome Web Store or Mozilla Add-ons.',
            'faq-q6': 'Can I import my existing downloads from IDM?',
            'faq-a6': 'Yes. In IDM, go to Tasks → Export → To IDM export file. Then in RAZ Download Manager, select Tasks → Import → From IDM export file. Your links, queues, and progress will be imported seamlessly.',

            // Footer
            'footer-tag': 'RAZ Download Manager is an open-source, high-speed download manager engineered within the RAZ Creative Studio ecosystem.',
            'footer-quick': 'Quick Links',
            'footer-product': 'Products & Releases',
            'footer-help': 'Guides & Help',
            'footer-ecosystem': 'RAZ Ecosystem',
            'footer-copyright': 'RAZ Creative Studio & Open Source Contributors. All rights reserved.',
        }
    },

    getCurrentLang() {
        return localStorage.getItem(this.STORAGE_KEY) || this.DEFAULT_LANG;
    },

    setLang(lang) {
        if (!this.translations[lang]) return;
        localStorage.setItem(this.STORAGE_KEY, lang);
        this.applyTranslations(lang);

        // Update button text
        const langToggleBtn = document.getElementById('raz-lang-toggle');
        if (langToggleBtn) {
            langToggleBtn.textContent = lang === 'id' ? 'EN' : 'ID';
        }
    },

    applyTranslations(lang) {
        const dict = this.translations[lang];
        if (!dict) return;

        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            if (dict[key]) {
                el.innerHTML = dict[key];
            }
        });
    },

    init() {
        const currentLang = this.getCurrentLang();
        this.applyTranslations(currentLang);

        const langToggleBtn = document.getElementById('raz-lang-toggle');
        if (langToggleBtn) {
            langToggleBtn.textContent = currentLang === 'id' ? 'EN' : 'ID';
            langToggleBtn.onclick = () => {
                const newLang = this.getCurrentLang() === 'id' ? 'en' : 'id';
                this.setLang(newLang);
                if (typeof RAZModal !== 'undefined') {
                    RAZModal.toast(newLang === 'id' ? 'Bahasa diubah ke Indonesia' : 'Language switched to English', 'info', 2000);
                }
            };
        }
    }
};

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        RAZMainLang.init();
    });
}
