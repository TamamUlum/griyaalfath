# PHASE 4B PRE-IMPLEMENTATION INSPECTION REPORT — GRIYA ALFATH

**Tanggal:** 2026-12-03
**Workspace:** `E:\Alfath Plafon PVC Solo\Draft Web\Website`
**Git HEAD:** `b6f0c16` (`chore: baseline before Phase 4A Astro foundation`, dengan perubahan Phase 4A uncommitted pada working tree)
**Snapshot Backup Terverifikasi:** `E:\Alfath Plafon PVC Solo\Draft Web\Website-backup-phase4a-20261203` (`6.931` files, `270.367.944` bytes)

---

## 1. Existing Architecture Inspection

- **Dual-Stack Coexistence (Terverifikasi):**
  - Legacy SPA/MPA Vite (`vite.config.js`, `src/App.jsx`, `src/main.jsx`, `src/components/*.jsx`, `server/index.js`) tetap utuh dan membangun ke `./dist`.
  - Fondasi Astro Phase 4A (`astro.config.mjs` `output: 'static'`, `site: 'https://griyaalfath.com'`, `outDir: './dist-astro'`, `@astrojs/react` `include: ['**/*.tsx']`, `tsconfig.json` `strict: true`) berjalan terpisah tanpa mengganggu berkas `.jsx`.
  - Isolasi `vite.environments.{prerender,ssr}.resolve.noExternal: ['cookie']` di `astro.config.mjs` mengatasi benturan hoisting `cookie@0.7.2` (Express 5) vs `cookie@2.0.2` (Astro 7) secara bersih.
- **Dokumentasi & Artefak Phase 4A:** Seluruh 9 laporan (`PHASE_4A_IMPLEMENTATION_REPORT.md` s.d. `KNOWN_ISSUES.md`), `browser-verification-results.txt`, dan 9 screenshot (`viewport-320x640.png` s.d. `viewport-1920x1080.png`, 2 screenshot interaksi) ditemukan utuh di `docs/implementation/phase-4a/`.

---

## 2. Reusable Components Inventory (Phase 4A)

- **Layout:** `src/layouts/BaseLayout.astro` (mendukung slot `<slot name="head" />`, `<slot name="breadcrumb" />`, dan `<slot />`; memuat 7 file `@fontsource` Latin lokal + 5 layer CSS).
- **Navigation:** `DesktopHeader.astro` (dengan dropdown keyboard MegaMenu), `MobileNavigation.tsx` + `MobileDrawer.tsx` (React 19 Portal terhidrasi pada `max-width: 1023px`), `Footer.astro`.
- **Foundation Primitives (`src/components/foundation/`):**
  - `Container.astro`, `Section.astro`, `Stack.astro`, `Grid.astro`, `BentoCard.astro`
  - `Button.astro`, `IconButton.astro`, `Badge.astro`, `Typography.astro`, `Breadcrumb.astro`
- **Data & Types:** `src/types/foundation.ts`, `src/data/siteConfig.ts`
- **CSS Layers (`src/styles/`):** `tokens.css`, `base.css`, `bento.css`, `components.css`, `utilities.css`.

---

## 3. Available Content & Assets Inspection

- **`public/assets/manifest.json` (`132` image sets terstruktur, total `534` berkas di `public/assets/`):**
  - `hero` (`35` item), `catalog` (`45` item), `portfolio` (`45` item), `company` (`7` item), serta aset logo `public/assets/images/logo/logo-griya-alfath.webp`.
  - Setiap set memiliki varian teroptimasi WebP (`640w`, `960w`, `1280w`, `1920w`, `full`).
- **Audit Kualitas & Integritas Foto (Hasil Inspeksi Visual Langsung):**
  - **Foto Bersih Layak Publikasi:**
    - `hero/plafon-pvc-interior-pemasangan-056` (`1920x1080`): Ruang keluarga modern berlampu indirect LED — bebas overlay teks promo.
    - `company/griya-alfath-profil-pemasangan-048` (`1206x1202`): Foto fasilitas/mural operasional Griya Alfath.
    - `portfolio/plafon-pvc-solo-plafon-pvc-112` (`3024x4032`): Hasil pemasangan drop ceiling marmer PVC + chandelier.
    - `portfolio/plafon-pvc-solo-pemasangan-120` (`3120x4160`): Hasil pemasangan panel WPC fluted & plafon PVC woodgrain (Desa Lorog, Tawangsari).
    - `portfolio/plafon-pvc-solo-plafon-pvc-117` (`...`): Ruang tamu dengan aksen WPC kisi kayu & panel putih minimalis.
    - `portfolio/plafon-pvc-solo-baja-ringan-092` (`4080x2296`): Stok profil baja ringan `BUKIT TRUSS C75 X 0.75` di gudang.
    - `portfolio/plafon-pvc-solo-lis-molding-100` (`3840x2160`): Sampel profil fisik `JANUR 055 - W` & lis profil kayu/emas.
    - `portfolio/plafon-pvc-solo-pemasangan-094` (`3840x2160`): Sampel profil lis ornamen klasik emas & perak.
    - `portfolio/plafon-pvc-solo-pemasangan-107` & `108`: Sampel panel PVC fisik `ikp 2015` (motif floral putih) dan `AF 20131` (serat kayu putih) berlatar stok karton gudang.
  - **Foto Yang Dihindari di Homepage:** Flyer promo bertumpuk (`hero-053` dengan teks daftar kota/promo, `catalog/wall-panel-008` yang memuat nomor telepon tambahan +6282134516288 dan email `info@griyaalfath.com` yang belum terverifikasi, serta `hero-060`/`portfolio-116`/`093` yang merupakan duplikat gambar lain).
- **Existing Articles:** `100` berkas artikel tersedia di `content/articles/` (tetap tidak disentuh pada Phase 4B).

---

## 4. Business Information Audit

### Verified & Approved for Display
- **Brand:** Griya Alfath
- **Positioning Utama:** Supplier & Distributor Material Plafon dan Interior (layanan pemasangan sebagai pilar pendukung).
- **Domain Kanonik:** `https://griyaalfath.com`
- **HQ:** Delanggu (wilayah Solo Raya)
- **WhatsApp Resmi:** `0821-5724-9454` (`https://wa.me/6282157249454`)
- **8 Kategori Katalog Resmi (`PRODUCT_TAXONOMY.md`):** `Plafon PVC`, `Aksesoris Plafon`, `Wall Panel`, `Wall Moulding`, `WPC`, `Gypsum`, `Baja Ringan`, `Galvalum`.
- **Merek/Seri Katalog Terverifikasi pada Aset Fisik Repo:** Seri papan PVC `AF Series` (`AF 20001`–`AF 20080`, `AF 20131`), lis & WPC `JANUR` (`JANUR Lis Pigura 055-W`, `Wall Panel J-Series`), plafon `Lamiwood` & `Sakura`, gypsum `Jayaboard`, rangka `Bukit Truss C75 x 0.75` & `Kencana`.

### Missing / Unverified Information (Wajib Dihilangkan / Tidak Dikarang)
- Alamat jalan lengkap HQ Delanggu & koordinat GPS halaman publik, cabang selain Delanggu (`Tlobong`, `Kartasura`, `Wonogiri`), jam buka pasti, alamat email resmi, tautan media sosial aktif, entitas hukum, estimasi durasi kerja spesifik, tarif harga per meter/lembar, klaim garansi resmi, klaim "distributor resmi tunggal", status ready stock spesifik, serta angka proyek/rating (`#1`, `1.000+`, `4.9/5` dari `Hero.jsx` lama DILARANG digunakan).

---

## 5. Technical Constraints & Potential Regressions

1. **Axe-Core Belum Terpasang:** `node_modules/axe-core` belum ada (`False`). Evaluasi NPM menunjukkan `axe-core@4.14.1` tersedia sebagai `devDependency` murni untuk scan aksesibilitas otomatis tanpa memodifikasi `dependencies` produksi.
2. **Telemetry Sandbox Issue:** Perintah Astro di sandbox terminal Windows memerlukan `ASTRO_TELEMETRY_DISABLED=1` untuk menghindari `EPERM` penulisan ke `%APPDATA%\astro\Config`.
3. **Risiko Regresi:** Mengedit komponen existing `.jsx` atau `src/index.css` akan merusak aplikasi Vite legacy; karenanya seluruh CSS khusus homepage harus terisolasi di `src/styles/homepage.css` dan komponen baru diletakkan di `src/components/home/` + `src/data/homepageData.ts`.
4. **Rute Sekunder 4B Scope Lock:** Link navigasi header/kategori ke `/produk/*`, `/brand/`, `/layanan/`, `/artikel/`, `/tentang-kami/`, `/kontak/` tetap sesuai IA final dan dicatat sebagai scope fase lanjutan; tombol aksi langsung di homepage diarahkan ke section internal atau WhatsApp `0821-5724-9454` agar pengalaman pengunjung tetap fungsional.

---

## 6. Proposed Homepage Structure (`src/pages/index.astro`)

Komposisi *Modern Premium Industrial Commerce* dengan variasi ritme editorial (menghindari seluruh section berbentuk card seragam):
1. **Header & Navigation** — Reuse `DesktopHeader.astro` + `MobileNavigation.tsx` / `MobileDrawer.tsx` (Phase 4A).
2. **Hero Bento + Editorial Split** — Pesan positioning supplier/distributor material, satu `<h1>`, CTA primer (`Lihat Kategori Material` -> `#kategori-material`) & CTA WhatsApp (`Konsultasi via WhatsApp`), visual bersih `hero/plafon-pvc-interior-pemasangan-056` (`loading="eager"`, `fetchpriority="high"`), serta kartu HQ Delanggu.
3. **Value Proposition Strip (`#keunggulan-layanan`)** — 3 pilar bernilai nyata & terverifikasi: Penjualan Ecer & Partai Proyek, Ragam Merek & Seri Material Katalog, serta Dukungan Pemasangan Terintegrasi.
4. **Product Categories Asymmetric Bento (`#kategori-material`)** — 8 kategori aktual (`Plafon PVC`, `Aksesoris Plafon`, `Wall Panel`, `Wall Moulding`, `WPC`, `Gypsum`, `Baja Ringan`, `Galvalum`) dipadukan dengan sampel visual nyata & deskripsi komersial netral.
5. **Product & Series Highlight Grid (`#seri-unggulan`)** — 4 sorotan seri katalog berbasis aset fisik repo (`Seri Motif Plafon PVC AF`, `Wall Panel WPC & Plafon Interior`, `Lis Pigura & Moulding JANUR`, `Rangka Baja Ringan & Galvalum`) dengan keterangan spesifikasi visual yang dapat diverifikasi & tanpa klaim harga/terlaris palsu.
6. **Supporting Installation Services (`#layanan-pemasangan`)** — Layout *Editorial Image-Led Split* (foto lapangan + ringkasan cakupan jasa pasang plafon PVC, WPC, lis moulding, dan rangka hollow sebagai pendukung penjualan material).
7. **Material & Installation Gallery (`#galeri-visual`)** — Galeri asimetris 5 foto bersih terkurasi (detail profil, gudang baja ringan, sampel papan, hasil pemasangan interior).
8. **Linear Transparent FAQ (`#faq`)** — Native HTML `<details>` / `<summary>` (0 JS tambahan) khusus pertanyaan non-spekulatif berbasis karakteristik material, pengadaan ecer/grosir, dan alur konsultasi HQ Delanggu / WhatsApp (bebas angka harga/garansi/estimasi hari yang tidak terverifikasi).
9. **Final Consultation & Procurement CTA (`#konsultasi-whatsapp`)** — Dark slate industrial band (`#202C35`) dengan prefilled WhatsApp CTA (`https://wa.me/6282157249454`).
10. **Footer** — Reuse `Footer.astro` (Phase 4A).
11. **SEO & JSON-LD** — Meta title/description unik, canonical `https://griyaalfath.com/`, Open Graph + Twitter card, serta JSON-LD `Organization` + `WebSite` + `FAQPage` yang 100% sinkron dengan konten terlihat dan bebas field fiktif.

---

## 7. Planned Files & Dependency Changes

- **Dependency Change:** Memasang `axe-core@4.14.1` pada `devDependencies` (`npm install --save-dev --save-exact axe-core@4.14.1`) untuk automated accessibility scan. Tidak ada perubahan pada `dependencies` produksi.
- **Files Planned for Creation:**
  - `src/data/homepageData.ts`
  - `src/styles/homepage.css`
  - `src/components/home/HeroSection.astro`
  - `src/components/home/ValueStripSection.astro`
  - `src/components/home/CategoriesSection.astro`
  - `src/components/home/SeriesHighlightSection.astro`
  - `src/components/home/InstallationSupportSection.astro`
  - `src/components/home/VisualGallerySection.astro`
  - `src/components/home/FaqSection.astro`
  - `src/components/home/ConsultationCtaSection.astro`
  - `docs/implementation/phase-4b/*.md` & `screenshots/`
- **Files Planned for Modification:**
  - `package.json`, `package-lock.json` (`axe-core` devDependency)
  - `src/layouts/BaseLayout.astro` (menambahkan metadata Twitter/X card & slot/prop opsional `ogImage` + JSON-LD cleanly, tanpa mengubah struktur layout Phase 4A)
  - `src/pages/index.astro` (mengganti halaman demo foundation menjadi Homepage lengkap Phase 4B)

**Kesimpulan Gate Pra-Implementasi:** Tidak ditemukan konflik teknis maupun pelanggaran scope. Lanjut ke instalasi `axe-core@4.14.1` (`devDependencies`) dan implementasi Phase 4B.
