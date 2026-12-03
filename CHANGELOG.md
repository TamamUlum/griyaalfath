# Changelog — Plafon PVC Solo Website

Semua perubahan penting pada proyek ini akan didokumentasikan di file ini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.0.0/).

## [0.12.0] — 2026-10-09

### Diperbarui (Struktur Permalink Blog Bersih `/{slug}`)
- **Perubahan Struktur Permalink**:
  - Mengubah seluruh routing artikel blog dari format query param (`/blog-page?slug=...`) menjadi struktur bersih `/{slug}` (seperti `/sample-post`, `/panduan-lengkap-plafon-pvc-rumah`).
  - Update `src/App.jsx`: `openPost` kini memanggil `window.history.pushState({}, '', \`/\${post.slug}\`)`.
  - Penambahan resolusi rute SPA untuk pathname langsung `/{slug}` pada `syncRouteFromUrl()` di `src/App.jsx`, dengan dukungan fallback/alias contoh `/sample-post`.
  - Penambahan auto-redirect URL lama (`?slug=...`, `/blog/:slug`, `#post/:slug`) ke format canonical bersih `/{slug}` via `replaceState`.
- **Optimalisasi SEO Semantic HTML Links**:
  - `src/components/BlogSection.jsx`: Kartu preview artikel beranda kini dibungkus tag semantic `<a>` dengan atribut `href="/{slug}"`.
  - `src/components/BlogPage.jsx`: Kartu arsip artikel blog katalog kini dibungkus tag semantic `<a>` dengan atribut `href="/{slug}"`.
  - `src/components/SinglePostView.jsx`: Kartu artikel terkait kini menggunakan tag semantic `<a>` dengan tautan `href="/{slug}"`.
- **Integrasi Metadata & Canonical Dinamis**:
  - Sinkronisasi dinamis tag `<link rel="canonical" href="https://plafonpvcsolo.com/{slug}">` dan OpenGraph `og:url` saat artikel dibuka di `SinglePostView.jsx`.
  - Perbaikan URL share button (`handleShare`) agar membagikan tautan bersih `https://plafonpvcsolo.com/{slug}`.
  - Penambahan tombol "Kembali ke Katalog Artikel" dan perbaikan navigasi breadcrumbs.
- **Sitemap & Robots Generator**:
  - Menambahkan generator `scripts/generate-sitemap.mjs` yang memproduksi `public/sitemap.xml` berisi 100 artikel dengan permalink baru dan `public/robots.txt`.

---

## [0.11.0] — 2026-10-08

### Ditambahkan (Phase 5 Part 4, Halaman Blog 9 Postingan, & CSS Khusus Single Page)
- **Naskah Layanan 4: Wall Moulding & Panel WPC (`docs/PHASE-5-SERVICE-4-WALL-MOULDING.md`)**:
  - Penulisan naskah komprehensif dekorasi dinding bergaya neo-klasik & modern.
  - Standar eksekusi presisi miter saw sudut 45°, perataan laser grid digital, dan sistem rekat ganda (*heavy-duty polyurethane adhesive* + micro-pin F-30).
  - Varian produk lis polymer tahan air, lis gypsum relief, kisi-kisi WPC wood fluted panel, backdrop TV, dan kombinasi cermin bevel kristal.
- **Halaman Khusus Blog dengan 9 Postingan & Paginasi Fungsional**:
  - Komponen `src/components/BlogPage.jsx`: menampilkan tepat 9 artikel per halaman lengkap dengan gambar WebP, judul, cuplikan teks (excerpt), badge kategori, tanggal, dan estimasi waktu baca.
  - Fitur paginasi interaktif (Sebelumnya, Nomor Halaman 1-2, Selanjutnya) dengan transisi mulus dan auto-scroll ke atas.
  - Fitur live search input dan pill filter kategori topik edukasi.
  - Data repository 18 artikel lengkap di `src/data/blogData.js`.
- **CSS Khusus Single Page (`src/single-post.css`) & Single Post View (`src/components/SinglePostView.jsx`)**:
  - Desain tipografi editorial premium (Outfit & Plus Jakarta Sans) dengan kontras tinggi dan kenyamanan baca maksimal.
  - Fitur lengkap: breadcrumb navigasi, author meta, featured image ber-caption, lead paragraph, interactive Table of Contents (TOC), blockquote kutipan ahli, alert callouts (Tip, Peringatan, Catatan), tabel perbandingan data, kartu WhatsApp conversion lead generation, dan author box.
- **Integrasi Routing Navigasi (`src/App.jsx` & `src/components/Navbar.jsx`)**:
  - Pengalihan tampilan mulus antara Home, Blog Archive (`#blog-page`), dan Single Article (`#post/:slug`).

---

## [0.10.0] — 2026-10-08

### Ditambahkan (Konten Layanan Phase 5 Part 2 & Part 3)
- **Naskah Layanan 2: Plafon Gypsum & GRC (`docs/PHASE-5-SERVICE-2-GYPSUM-GRC.md`)**:
  - Penulisan naskah lengkap spesifik bidang datar tanpa nat (*seamless flat surface*), teknik pengomponan 3 lapis dengan *perforated textile tape*, pengujian lampu sorot kontrol sudut rendah (*grazing light*), dan zonasi GRC board tahan air untuk teras/kamar mandi.
- **Naskah Layanan 3: Partisi Dinding Gypsum & GRC (`docs/PHASE-5-SERVICE-3-PARTISI-DINDING.md`)**:
  - Penulisan naskah lengkap penyekat ruangan *drywall* bergaransi 1 tahun.
  - Arsitektur teknis rangka baja ringan Metal Stud C-75/C-50 dan U-Track 0.45–0.50 mm (bukan hollow plafon tipis).
  - Sistem perkuatan ganda pada tiang kusen pintu (*door jamb reinforcement*) tahan bantingan pintu.
  - Solusi insulasi akustik Rockwool 60–80 kg/m³ untuk peredaman bising hingga 45–48 dB.
  - Zero-duplication copywriting yang lolos algoritma Google Helpful Content & E-E-A-T.

---

## [0.9.0] — 2026-10-08

### Diperbarui (Konfirmasi Harga Resmi Bahan Standar)
- **Sinkronisasi Harga Paket Terpasang**:
  - *Paket Flat Minimalis Biasa (Standar)*: **Rp 185.000 / m²**
  - *Paket Drop Ceiling (1 Trap)*: **Rp 250.000 / m²**
  - *Paket Luxury Drop Ceiling*: **Rp 350.000 / m²**
  - Klausul resmi: *"Harga bahan standar, dapat berubah mengikuti perkembangan fluktuasi harga bahan material."*
- **Pembaruan Menyeluruh Seluruh Titik Data**:
  - Frontend Calculator (`src/components/CostCalculator.jsx`)
  - Backend API Express (`server/index.js`)
  - Schema.org LocalBusiness `priceRange` (`index.html`) menjadi `Rp 185.000 - Rp 350.000 / m2`
  - Dokumen Strategi & Naskah: [`docs/PHASE-5-SERVICE-1-PLAFON-PVC.md`](file:///D:/Downloads/Alfath%20Plafon%20PVC%20Solo/Website/docs/PHASE-5-SERVICE-1-PLAFON-PVC.md), [`docs/PHASE-4-CORE-PAGES-CONTENT.md`](file:///D:/Downloads/Alfath%20Plafon%20PVC%20Solo/Website/docs/PHASE-4-CORE-PAGES-CONTENT.md), dan [`docs/PHASE-3-CONTENT-BLUEPRINTS.md`](file:///D:/Downloads/Alfath%20Plafon%20PVC%20Solo/Website/docs/PHASE-3-CONTENT-BLUEPRINTS.md).

---

## [0.8.0] — 2026-10-08

### Ditambahkan
- **Dokumentasi Konten Service 1: Plafon PVC (Phase 5 Part 1)** (`docs/PHASE-5-SERVICE-1-PLAFON-PVC.md`):
  - Penulisan naskah lengkap layanan unggulan `/layanan/pasang-plafon-pvc/` memuat 11 elemen wajib: Hero, Problem, Solution, Service Detail (Flat, Drop Ceiling 1 Trap, Drop Ceiling 2 Trap + Indirect LED, Panel Kayu & Lis Janur), Material SNI (PVC 8mm, hollow galvalum 0.3mm), Process (SOP 5 langkah), Package transparan, Portfolio riil Solo Raya, Guarantee 1 tahun, 5 FAQ mendalam, dan Contextual WhatsApp CTA.
  - Penegasan formula anti-spek-banci dan perlindungan garansi sertifikat resmi.

---

## [0.7.0] — 2026-10-08

### Ditambahkan
- **Dokumentasi Konten Lengkap Core Pages (Phase 4)** (`docs/PHASE-4-CORE-PAGES-CONTENT.md`):
  - Penulisan naskah komprehensif untuk 7 halaman inti (*Core Pages*): Homepage (`/`), Tentang Kami (`/tentang-kami/`), Portofolio (`/portofolio/`), Promo (`/promo/`), Testimoni (`/testimoni/`), Hubungi Kami (`/hubungi-kami/`), dan Blog Index (`/blog/`).
  - Setiap halaman memiliki H1, SEO Title, Meta Description, Hero dengan value prop tegas, narasi Section 1–5 terperinci, minimal 5 FAQ menjawab keraguan riil konsumen, dan CTA WhatsApp kontekstual dengan parameter pesan otomatis (*pre-filled*).
  - Integrasi identitas riil kantor pusat Delanggu Klaten (`-7.6276, 110.6954`) serta 3 cabang operasional fisik (Delanggu 88, Kartasura, Wonogiri).

---

## [0.6.0] — 2026-10-08

### Ditambahkan
- **Dokumentasi Master Content Blueprints (Phase 3)** (`docs/PHASE-3-CONTENT-BLUEPRINTS.md`):
  - Cetak biru arsitektur konten terpadu untuk 6 kategori halaman (Core Pages, Service Silo, Product Silo, Local SEO Silo, Industrial Silo, dan Blog Informational).
  - Format baku setiap halaman memuat: URL, Page Type, Search Intent, Target Audience, Funnel Stage, H1, SEO Title, Meta Description, Hero, Section 1–5, FAQ (minimal 5 pertanyaan spesifik), CTA WhatsApp kontekstual, dan jaring internal links (Parent, Children, Related Service, Related Product, Related Area, Related Blog).
  - Proteksi anti-halusinasi dengan penandaan eksplisit `[DATA HARGA DIBUTUHKAN]` dan `[KONFIRMASI BISNIS]`.

---

## [0.5.0] — 2026-10-08

### Diperbaiki & Ditambahkan (Instruksi Wajib #6, #7, #8)
- **Navbar Bersih & Berorientasi Logo (Instruksi #6)**:
  - Mengganti teks bertumpuk ("PLAFON PVC SOLO", "Griya Alfath") dengan logo resmi tunggal format WebP (`/assets/images/logo/logo-griya-alfath.webp`).
  - Menghapus tombol CTA di desktop Navbar agar tata letak menu ramping, leluasa, dan tidak berjejal.
- **CTA Floating Button Multi-Admin (Instruksi #6)**:
  - Meningkatkan tombol mengambang di kanan bawah menjadi modul selektor multi-admin interaktif:
    - *Admin 1*: Konsultasi & Estimasi Biaya (CS Utama)
    - *Admin 2*: Jadwal Survei & Lapangan (Tim Proyek)
    - *Admin 3*: Penjualan Material & Mitra Tukang (Divisi Logistik)
- **Audit & Pemulihan Gambar 100% Eksis (Instruksi #7)**:
  - Mengaudit 31 referensi gambar pada seluruh komponen JSX; memperbaiki 17 ketidaksesuaian nama file fisik di `Hero.jsx`, `Catalog.jsx`, `Portfolio.jsx`, `Services.jsx`, `ContactSection.jsx`, dan `Footer.jsx`.
  - Memastikan nol gambar 404/rusak dan secara ketat mengecualikan file sensitif 120 dan 122 dari aset publik.
- **Penambahan Menu & Seksi Blog/Artikel (Instruksi #8)**:
  - Menambahkan menu `Artikel & Tips` pada navigasi utama desktop dan mobile.
  - Membangun komponen `BlogSection.jsx` di beranda dengan 4 artikel edukasi pilar (estimasi biaya m², komparasi PVC vs Gypsum, cara hitung kebutuhan, variasi minimalis drop ceiling).

---

## [0.4.0] — 2026-10-08

### Ditambahkan
- **Dokumentasi Phase 2 Keyword & Search Intent Map** (`docs/PHASE-2-KEYWORD-AND-SEARCH-INTENT-MAP.md`):
  - Pemetaan kata kunci 75 URL terpadu dengan atribut: URL, Primary Keyword, Secondary Keyword, Intent, Funnel Stage, dan Priority level (P0, P1, P2, P3).
  - Klasifikasi 6 kelompok: Core Pages (7 URL), Service Silo (7 URL), Product Silo (18 URL), Local SEO Silo (25 URL), Industrial Silo (6 URL), dan Blog Pillar Cluster (12 URL).
  - Penyelarasan Search Intent murni untuk mitigasi kanibalisasi kata kunci antara jasa pasang dan katalog produk.
- **Pembaruan Data Bisnis Riil**:
  - Sinkronisasi Schema.org `index.html` dengan alamat kantor pusat Delanggu Klaten (`-7.6276, 110.6954`) dan WhatsApp resmi `+6282157249454`.

---

## [0.3.0] — 2026-10-08

### Ditambahkan
- **Dokumentasi Phase 1 Global Content Strategy** (`docs/PHASE-1-GLOBAL-CONTENT-STRATEGY.md`):
  - Brand voice guidelines: Profesional, Terpercaya, Praktis, Ramah, No Hyperbole, Human/Anti-AI, Authoritative.
  - Target audience segmentation komprehensif: Residential (Pemilik rumah baru, renovator, keluarga), Commercial (Ruko, kantor, villa, kos-kosan), Industrial (Pabrik, gudang, procurement, kontraktor utama), dan Product Buyer (Tukang, reseller, pemilik proyek swakelola).
  - 6-Stage Content Funnel: Awareness → Education → Consideration → Commercial → Conversion → WhatsApp.
  - Sembilan Prinsip Konten (Content Principles) mencakup Search Intent Primacy, Entity Richness, Unique Value, EEAT, Internal Linking Bridge, Contextual WhatsApp CTA, Anti-Halusinasi, Anti-Duplikasi & Doorway Prevention, serta Realistic Copywriting Formula.

---

## [0.2.0] — 2026-10-08

### Ditambahkan
- **Frontend Vite + React dengan Vanilla CSS**:
  - Arsitektur desain modern dengan token warna Navy Slate & Amber Gold.
  - Komponen antarmuka lengkap: `Navbar` (glassmorphism), `Hero` (sub-second LCP dengan responsive WebP), `Features` (6 keunggulan plafon PVC), `Services` (6 layanan unggulan), `Catalog` (filter motif kayu, marmer, WPC, lis pigura), `Portfolio` (galeri foto pemasangan riil Solo Raya), `CostCalculator` (simulasi biaya transparan terintegrasi WhatsApp), `CoverageAreas` (7 area Solo Raya untuk SEO lokal), `Testimonials`, `FAQ` accordion, `ContactSection` (form reservasi survei gratis), `Footer`, dan `FloatingWhatsApp` CTA.
- **Backend REST API Express** (`server/index.js`):
  - Endpoint `GET /api/catalog` & `GET /api/portfolio` membaca dari manifest gambar.
  - Endpoint `POST /api/calculator` untuk simulasi biaya dan rincian material fisik.
  - Endpoint `POST /api/inquiry` untuk menangani formulir survei gratis.
  - Endpoint `GET /api/health` untuk pemantauan status layanan.
- **Pengaturan SEO & Metatags Komprehensif** (`index.html`):
  - Heading hierarchy tunggal `<h1>` dengan kata kunci utama Solo Raya.
  - OpenGraph & Twitter Cards.
  - Schema.org JSON-LD ganda: `HomeAndConstructionBusiness` dan `FAQPage`.
- **Runner Terpadu** (`scripts/dev.mjs`):
  - Memulai frontend Vite (port 5173) dan backend Express (port 5000) sekaligus secara aman tanpa dependensi eksternal rentan.

---

## [0.1.0] — 2026-10-08

### Ditambahkan
- **Script konversi & optimasi aset** (`scripts/ingest-assets.mjs`):
  - Konversi otomatis semua gambar ke WebP multi-varian (640w, 960w, 1280w, 1920w, full).
  - Skema penamaan SEO-friendly berbasis kata kunci penelusuran lokal Solo Raya (`plafon-pvc-solo-pemasangan-*`, `katalog-plafon-pvc-*`, `plafon-pvc-interior-*`, `griya-alfath-profil-*`).
  - Filter proteksi privasi & data sensitif (Instruksi Wajib #5): mengecualikan foto screenshot m-banking, buku kas, catatan tulisan tangan, formulir, dan struk transfer dari web publik.
  - Dokumentasi referensi internal berkas sensitif yang dikecualikan di `docs/excluded-reference-assets.json`.
  - Deduplikasi berkas identik antar-subfolder.
- **File `README.md`**: Dokumentasi alur kerja per-fase dan panduan pemeliharaan website.
- **File `CHANGELOG.md`**: Catatan riwayat perubahan format Keep a Changelog.
- **File `Instruksi wajib`**: Penegasan 5 instruksi wajib pembangunan proyek.

### Keamanan & Privasi
- Dikecualikannya 26 berkas privat internal (termasuk transfer bank BRI/BCA/SeaBank dan buku kas harian) agar tidak dapat diakses secara publik.
- Pembersihan total seluruh atribut buatan AI, nama protokol, serta komentar sintetis dari seluruh kode sumber.


### Sumber Data
- Folder asset lokal: `D:\Downloads\Alfath Plafon PVC Solo`
- Total gambar sumber: ~1.627 file (JPG, JPEG, PNG, WebP)
- Kategori folder: Alfath Foto, Catalog, Bahan, Alderon, New folder, Foto Griya Alfath, dll.

### Catatan Teknis
- Gambar yang sudah WebP tetap di-re-encode untuk konsistensi kompresi
- Gambar tidak di-upscale (hanya downscale sesuai breakpoint)
- File video, audio, PDF, dan dokumen tidak diproses di phase ini
