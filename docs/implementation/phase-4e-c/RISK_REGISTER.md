# Risk Register & Detailed Findings — Phase 4E-C

Seluruh temuan diklasifikasikan menggunakan `CRITICAL | HIGH | MEDIUM | LOW | INFORMATIONAL` dengan pemisahan jenis temuan (*Actual defect*, *Architectural weakness*, *SEO opportunity*, *Business decision*, *Data verification requirement*, *Future enhancement*). Tidak ada temuan yang diperbaiki langsung selama audit ini.

---

### FINDING-01 — Working Tree Phase 4A–4E-B Belum Ter-Commit di Git
- **Severity:** **CRITICAL** *(Operational / DevOps Risk)*
- **Classification:** Future enhancement / Operational Process Gap
- **File path & Line:** Repository root (`HEAD b6f0c16`), `2` modified + `14` untracked directories (`git status --short`)
- **Current behavior:** Seluruh pekerjaan Astro Phase 4A sampai Phase 4E-B (`src/pages/`, `src/components/`, `src/data/`, `docs/implementation/`, `astro.config.mjs`, `tsconfig.json`) berada di luar commit Git sebagai file *untracked*.
- **Expected behavior:** Milestone stabil yang sudah lulus QA sebaiknya memiliki commit checkpoint terpisah pada branch/riwayat Git.
- **Evidence:** `git diff --cached --stat` kosong; `git status --short` menampilkan `M package.json`, `M package-lock.json`, dan `??` pada 14 jalur baru.
- **Impact:** Satu perintah `git clean` atau kegagalan sinkronisasi dapat menghilangkan seluruh codebase Astro modern (hanya terselamatkan sebagian oleh snapshot lama 2026-12-03 yang tidak memuat Phase 4C–4E-B).
- **Root cause:** Pembatasan ketat larangan commit otomatis di setiap fase sebelumnya tanpa diakhiri gerbang commit manual oleh pemilik.
- **Recommended remediation:** Setelah laporan Phase 4E-C direview dan disetujui, buat commit checkpoint bersih mencakup seluruh file Phase 4A–4E-C (sambil memastikan `.gitignore` tetap mengecualikan `dist/`, `dist-astro/`, `.astro/`).
- **Dependencies:** Persetujuan user & pengecekan `.env`.
- **User approval required:** **Yes** (wajib persetujuan eksplisit).

---

### FINDING-02 — `astro dev` Melayani `sitemap.xml` & `robots.txt` Domain Lama `plafonpvcsolo.com`
- **Severity:** **HIGH** *(Architectural / Environment Parity Risk)*
- **Classification:** Architectural weakness
- **File path & Line:** `astro.config.mjs#L11-L52`, `public/sitemap.xml#L1-L15`, `public/robots.txt#L1-L4`
- **Current behavior:** `public/sitemap.xml` dan `public/robots.txt` masih berisi domain lama `https://plafonpvcsolo.com`. Integrasi `syncDistAstroSitemap()` hanya berjalan saat hook `astro:build:done` untuk menulis ke `dist-astro/`. Saat menjalankan `astro dev`, Astro melayani `public/sitemap.xml` milik domain lama.
- **Expected behavior:** Baik mode pengembangan maupun mode build Astro harus konsisten merepresentasikan `https://griyaalfath.com`, atau memiliki mekanisme dev server terpisah agar tidak memicu salah diagnosis oleh tim SEO/QA.
- **Evidence:** Warning sebelumnya pada log Astro (`Skipping src/pages/sitemap.xml.ts because a file with the same name exists in the public folder`), serta inspeksi isi `public/sitemap.xml#L4` dan `astro.config.mjs#L11`.
- **Impact:** Pengujian lokal dengan `astro dev` dapat menampilkan sitemap/robots `plafonpvcsolo.com`, berisiko menimbulkan kebingungan QA jika tidak menggunakan `astro build` + `astro preview`.
- **Root cause:** Kedua proyek (`Vite legacy` dan `Astro`) berbagi direktori `public/` yang sama selama masa transisi.
- **Recommended remediation:** Ketika aplikasi Vite legacy dipensiunkan (`cutover`), pindahkan `public/sitemap.xml` legacy ke arsip migrasi atau pisahkan `publicDir` Vite vs Astro. Sementara ini, wajibkan uji SEO/sitemap hanya menggunakan `astro build` + `astro preview`.
- **Dependencies:** Keputusan jadwal cutover legacy Vite.
- **User approval required:** **Yes** (menyangkut aset `public/` / cutover).

---

### FINDING-03 — Hook Sitemap Tidak Memfilter Halaman `noindex` di Masa Depan
- **Severity:** **HIGH** *(SEO Architecture Risk untuk Phase 4F+)*
- **Classification:** Architectural weakness
- **File path & Line:** `astro.config.mjs#L14-L16`
- **Current behavior:** `syncDistAstroSitemap()` hanya menyaring `!route.includes('gypsum')`. Semua halaman statis lain dari build `pages` otomatis dimasukkan ke `dist-astro/sitemap.xml`.
- **Expected behavior:** Sitemap hanya boleh memuat URL berstatus `index, follow` dan wajib mengecualikan rute `noindex` (seperti halaman konfirmasi RFQ `/terima-kasih/`, halaman admin, atau pratinjau katalog draft).
- **Evidence:** `astro.config.mjs#L15`: `.filter((route) => !route.includes('gypsum'))`.
- **Impact:** Di Phase 4F+, rute utilitas atau halaman draft `noindex` bisa bocor masuk ke `sitemap.xml` dan memicu error *Submitted URL marked 'noindex'* di Google Search Console.
- **Root cause:** Filter cepat khusus Phase 4E-B tanpa metadata *indexability registry*.
- **Recommended remediation:** Pada Phase 4F, ganti filter hardcoded `'gypsum'` dengan pembacaan `NOT_INDEXABLE_ROUTES` atau daftar rute terindeks resmi (mis. membaca HTML meta `robots` di `outDir` saat `astro:build:done` untuk mengecualikan file yang mengandung `noindex`).
- **Dependencies:** Pembaruan build hook `astro.config.mjs`.
- **User approval required:** **Yes**.

---

### FINDING-04 — Konflik Spesifikasi Ketebalan WPC (`2,2 cm` vs `21 mm`) & Wallboard (`0,9 mm`)
- **Severity:** **HIGH** *(Data Integrity & B2B Procurement Risk)*
- **Classification:** Data verification requirement
- **File path & Line:** `src/data/categoryExpansionData.ts#L392-L444` (`0,9 mm`), `src/data/categoryExpansionData.ts#L929` (`2,2 cm`), `public/assets/images/catalog/katalog-plafon-pvc-wall-panel-034` (`21mm`)
- **Current behavior:** Brosur `012`/`015` mencetak `16cm * 2.2cm * 3m` sementara aset `034` mencetak `160mm × 21mm`. Brosur `041`/`045` mencetak `0,9 mm` untuk Wallboard 40 cm.
- **Expected behavior:** Halaman seri Phase 4F harus menyajikan satu ketebalan fisik yang terukur akurat di gudang.
- **Evidence:** Pembacaan visual langsung `034-640w.webp`, `041-640w.webp`, dan manifest `012/015`.
- **Impact:** Kontraktor B2B bisa salah menghitung kelonggaran (*clearance*) profil lis/siku samping.
- **Root cause:** Inkonsistensi cetakan brosur pemasok.
- **Recommended remediation:** Tahan promosi `JANUR WPC J-Series` dan `Wallboard 40cm` ke halaman seri/detail sampai tim gudang HQ Delanggu mengukur sampel fisik secara langsung.
- **Dependencies:** Verifikasi fisik pemilik bisnis.
- **User approval required:** **Yes** (konfirmasi data bisnis).

---

### FINDING-05 — Duplikasi Definisi Kategori & Divergensi Klaim di `siteConfig.ts` vs `productCatalog.ts`
- **Severity:** **MEDIUM** *(Architectural & Content Integrity Weakness)*
- **Classification:** Actual defect (Content discrepancy) + Architectural weakness
- **File path & Line:** `src/data/siteConfig.ts#L28-L93` (`L32`), `src/data/productCatalog.ts#L32-L241` (`L42`), `src/data/categoryExpansionData.ts#L21-L27`
- **Current behavior:** `name`, `slug`, `href`, dan deskripsi singkat 8 kategori ditulis ulang di `productCatalog.ts` dan `siteConfig.ts`. Secara spesifik, `siteConfig.ts#L32` menulis *"anti air & tahan rayap"* pada `Plafon PVC`, sedangkan `productCatalog.ts#L42` menulis deskripsi material netral tanpa klaim tersebut.
- **Expected behavior:** Seluruh teks deskripsi kategori, slug, dan ketersediaan rute bersumber dari 1 objek SSOT kategori sehingga konsisten di Homepage, MegaMenu, dan Hub `/produk/`.
- **Evidence:** Hasil `audit-ssot-4ec.mjs` memperlihatkan 2 teks deskripsi berbeda pada `Plafon PVC`, `Aksesoris Plafon`, `Wall Panel`, `Wall Moulding`, `WPC`, `Baja Ringan`, dan `Galvalum`.
- **Impact:** Pesan produk di MegaMenu & Homepage dapat berbeda dari `/produk/`, serta memperbesar beban pemeliharaan saat Phase 4F.
- **Root cause:** `siteConfig.ts` dibangun pada Phase 4A lebih awal daripada `productCatalog.ts` (Phase 4C) dan `categoryExpansionData.ts` (Phase 4D).
- **Recommended remediation:** Konsolidasikan metadata inti 8 kategori ke satu modul `src/data/categories.ts` sebelum Phase 4F dan bersihkan klaim *"anti air & tahan rayap"* yang belum terikat per seri dari ringkasan global.
- **Dependencies:** Refactor ringan SSOT pra-4F.
- **User approval required:** **Yes**.

---

### FINDING-06 — Kartu Kategori di Homepage (`CategoriesSection.astro`) Belum Menautkan ke 7 Halaman Kategori Aktif
- **Severity:** **MEDIUM** *(UX / User Intent & Internal Linking Gap)*
- **Classification:** SEO opportunity & Architectural weakness
- **File path & Line:** `src/components/home/CategoriesSection.astro#L52-L61`, `src/data/homepageData.ts#L145-L153`
- **Current behavior:** Seluruh 8 kartu kategori di Homepage `#kategori-material` hanya menyediakan link eksternal WhatsApp (`Tanyakan [Kategori] via WhatsApp ->`) dan tidak menautkan ke halaman `/produk/{slug}/` yang sudah aktif (`7` kategori).
- **Expected behavior:** Pengunjung Homepage yang mengeklik sebuah kategori aktif idealnya dapat menjelajahi katalog kategori (`/produk/{slug}/`), dilengkapi opsi konsultasi WhatsApp.
- **Evidence:** Inspeksi langsung `CategoriesSection.astro#L53-L60` dan `homepageData.ts#L151`.
- **Impact:** Mengurangi aliran otoritas PageRank dari Homepage ke `7` halaman kategori serta memutus jalur eksplorasi produk sebelum pengguna siap menghubungi WhatsApp.
- **Root cause:** Phase 4B Homepage dibuat sebelum rute `/produk/*` hadir di Phase 4C–4D, dan tetap dikunci tidak diubah pada Phase 4E-B.
- **Recommended remediation:** Pada pembaruan berikutnya, arahkan CTA utama 7 kategori aktif di Homepage ke `category.navHref` (`/produk/{slug}/`) dan sisakan CTA WhatsApp sebagai aksi sekunder atau khusus kategori `Gypsum`.
- **Dependencies:** Pembaruan `CategoriesSection.astro` / `homepageData.ts`.
- **User approval required:** **Yes**.

---

### FINDING-07 — Penggantian Menu `/artikel/` & `/tentang-kami/` ke Anchor Homepage (`FAQ` & `Profil`)
- **Severity:** **MEDIUM** *(Navigation Intent & Content Discovery Trade-off)*
- **Classification:** Business decision
- **File path & Line:** `src/data/siteConfig.ts#L127-L138` (`FAQ`, `Profil`)
- **Current behavior:** Menu `Artikel & Panduan` dan `Tentang Kami` (yang sebelumnya `404`) diubah menjadi `FAQ` -> `/#faq` dan `Profil` -> `/#keunggulan-layanan` agar tidak menghasilkan link rusak `404`.
- **Expected behavior:** Label `Profil` bisa terasa kurang dalam bagi pencari halaman perusahaan lengkap (sejarah, legalitas, alamat cabang), sedangkan `100` artikel JSON (`/blog-page`) sementara tidak tertaut dari navigasi Astro.
- **Evidence:** `siteConfig.ts#L127-L138` & `NAVIGATION_USER_INTENT_AUDIT.md`.
- **Impact:** Aman secara teknis (`0` error `404`), namun pencari artikel edukasi dan profil lengkap harus menunggu fase migrasi blog & halaman profil.
- **Root cause:** Halaman `/artikel/` dan `/tentang-kami/` belum termasuk lingkup Phase 4A–4E-B.
- **Recommended remediation:** Pertahankan sementara untuk fase ini (sudah bebas `404`) sambil memprioritaskan pembuatan halaman `/tentang-kami/` (setelah `DEC-02/03/04` terkonfirmasi) dan migrasi cluster `/artikel/` atau `/blog/`.
- **Dependencies:** Keputusan bisnis & jadwal Phase 5+.
- **User approval required:** **Yes**.

---

### FINDING-08 — `CollectionPage` JSON-LD Belum Terhubung dengan `Organization` / `WebSite` & `mainEntity`
- **Severity:** **LOW** *(Structured Data Enhancement)*
- **Classification:** SEO opportunity
- **File path & Line:** `src/pages/produk/index.astro#L35-L78`, `src/pages/produk/plafon-pvc/index.astro#L32-L91`, `src/components/catalog/ExpandedCategoryTemplate.astro#L36-L95`
- **Current behavior:** Node `Organization` & `WebSite` hanya disisipkan pada `index.astro`, bukan global di `BaseLayout.astro`. Di `/produk/`, `ItemList` mencakup `Gypsum` tanpa `url` (`7` dengan `url` dari `8` item).
- **Expected behavior:** Seluruh halaman publik terhubung ke `@id` `#organization` & `#website`, serta `CollectionPage` mereferensikan `mainEntity: { '@id': '...#items' }`.
- **Evidence:** `audit-4ec.mjs` (`ldTypes` pada `/produk/*` tidak memuat `Organization`/`WebSite`; `/produk/` `itemListWithUrlCount: 7/8`).
- **Impact:** Tidak menimbulkan error sintaksis maupun penalti, tetapi melemahkan graf relasi entitas lintas halaman.
- **Root cause:** Implementasi JSON-LD dilakukan per halaman tanpa blok global `BaseLayout`.
- **Recommended remediation:** Pindahkan skema dasar `Organization` & `WebSite` ke `BaseLayout.astro` dan tambahkan referensi `@id` pada `CollectionPage.mainEntity` saat refactor Phase 4F.
- **Dependencies:** Persetujuan refactoring `BaseLayout`.
- **User approval required:** **Yes**.

---

### FINDING-09 — Meta Title (> 60 Karakter) & Meta Description (> 160 Karakter) pada Sebagian Halaman
- **Severity:** **LOW** *(On-Page SERP CTR Optimization)*
- **Classification:** SEO opportunity
- **File path & Line:** `src/data/homepageData.ts#L64-L66`, `src/data/productCatalog.ts#L24-L26`, `src/data/categoryExpansionData.ts` (semua 6 kategori)
- **Current behavior:** `9 / 9` judul halaman panjangnya `71–86` karakter; `8 / 9` meta description panjangnya `173–221` karakter (`wall-panel` `221` char, `aksesoris-plafon` `219` char).
- **Expected behavior:** Judul optimal `50–60` karakter dan deskripsi meta `135–160` karakter agar utuh tanpa elipsis di hasil pencarian Google.
- **Evidence:** Hasil `audit-4ec.mjs` pada seluruh berkas HTML `dist-astro/`.
- **Impact:** Potensi pemotongan cuplikan teks SERP, tanpa dampak kegagalan indeksasi.
- **Root cause:** Deskripsi meta merangkum terlalu banyak seri kode produk sekaligus dalam satu string meta.
- **Recommended remediation:** Rampingkan meta title dan description pada saat pembaruan metadata Phase 4F.
- **Dependencies:** Review copywriting SEO.
- **User approval required:** **Yes**.

---

### FINDING-10 — `CatalogSeriesRecord` Belum Memiliki Flag `readiness`, `variants[]`, & `price: null` untuk Phase 4F
- **Severity:** **MEDIUM** *(Phase 4F Prerequisite)*
- **Classification:** Future enhancement / Architectural weakness
- **File path & Line:** `src/types/catalog.ts#L21-L37`
- **Current behavior:** Model data saat ini hanya mendefinisikan `CatalogSeriesRecord` untuk daftar kartu kategori, tanpa kolom terstruktur untuk memisahkan kandidat `detail`, `series`, `category-only`, dan `blocked`, maupun array `variants[]`.
- **Expected behavior:** Kontrak tipe harus mengunci kelayakan pembangkitan URL di `getStaticPaths()` agar entitas tanpa data memadai tidak pernah bocor menjadi halaman detail tipis.
- **Evidence:** `src/types/catalog.ts#L21-L37`.
- **Impact:** Menghambat pengembangan Phase 4F yang aman dan bersih bila tidak disiapkan terlebih dahulu.
- **Root cause:** Dirancang spesifik untuk kebutuhan Phase 4C/4D (tampilan tingkat kategori).
- **Recommended remediation:** Terapkan rancangan `CatalogDetailOrSeriesRecord` pada langkah awal Phase 4F setelah disetujui.
- **Dependencies:** Persetujuan arsitektur Phase 4F.
- **User approval required:** **Yes**.

---

### FINDING-11 — `trailingSlash: 'ignore'` Memerlukan Aturan Normalisasi Server Saat Deployment
- **Severity:** **LOW** *(Deployment / Shared Hosting Hygiene)*
- **Classification:** Informational / Deployment Requirement
- **File path & Line:** `astro.config.mjs#L56` (`trailingSlash: 'ignore'`)
- **Current behavior:** Astro membangun folder `/produk/wpc/index.html`, sementara konfigurasi `trailingSlash: 'ignore'` tidak memaksa redirect trailing slash di dev/preview.
- **Expected behavior:** Pada server produksi shared hosting (`https://griyaalfath.com`), akses tanpa trailing slash (`/produk/wpc`) harus me-redirect `301` ke `/produk/wpc/` sesuai `<link rel="canonical">`.
- **Evidence:** `astro.config.mjs#L56`.
- **Impact:** Risiko minor *duplicate URL variants* di server produksi jika `.htaccess`/Nginx tidak menambahkan trailing-slash rule.
- **Root cause:** Pengaturan default `trailingSlash: 'ignore'`.
- **Recommended remediation:** Sertakan aturan `.htaccess` / server canonical trailing-slash pada tahap deployment (`Phase Launch`).
- **Dependencies:** Konfirmasi lingkungan shared hosting (`DEC-01`).
- **User approval required:** **Yes** (pada tahap deployment).
