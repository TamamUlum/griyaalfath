# PHASE 4C PRE-IMPLEMENTATION INSPECTION REPORT — PRODUCT CATALOG & PILOT CATEGORY

**Tanggal:** 2026-12-03
**Workspace:** `E:\Alfath Plafon PVC Solo\Draft Web\Website`
**Git HEAD:** `b6f0c16` (dengan perubahan uncommitted Phase 4A + Phase 4B pada working tree)
**Snapshot Backup Terverifikasi:** `E:\Alfath Plafon PVC Solo\Draft Web\Website-backup-phase4a-20261203` (`6.931` files, `270.367.944` bytes)
**Target Deliverable Scope:** Hanya **2 rute pilot**: `/produk/` dan `/produk/plafon-pvc/`. Kategori lain (7 kategori tersisa) & halaman detail produk belum dibangun pada tahap ini.

---

## 1. Existing Architecture Inspection

- **Astro Static-First (Phase 4A & 4B):**
  - `astro.config.mjs`: `site: 'https://griyaalfath.com'`, `output: 'static'`, `outDir: './dist-astro'`, `trailingSlash: 'ignore'`, `@astrojs/react` (`include: ['**/*.tsx']`), serta isolasi `vite.environments.{prerender,ssr}.resolve.noExternal: ['cookie']`.
  - `src/layouts/BaseLayout.astro`: Mendukung slot `<slot name="head" />`, `<slot name="breadcrumb" />`, `title`, `description`, `canonicalPath`, `robots`, dan `ogImage`.
  - `src/components/foundation/`: Tersedia lengkap 10 komponen reusable termasuk `Breadcrumb.astro`, `Container.astro`, `Section.astro`, `Stack.astro`, `Grid.astro`, `BentoCard.astro`, `Button.astro`, `Badge.astro`, `Typography.astro`.
  - `src/components/navigation/`: `DesktopHeader.astro` (MegaMenu sudah menunjuk `/produk/` serta ke-8 URL kategori `/produk/{slug}/`), `MobileNavigation.tsx` + `MobileDrawer.tsx`, `Footer.astro` (6 kategori pertama sudah menunjuk `/produk/{slug}/`).
- **Existing Vite / Express Application:**
  - `vite.config.js`, `src/App.jsx`, `src/main.jsx`, `server/index.js`, `content/articles/` (`100` artikel), dan `public/assets/` (`534` berkas) beroperasi normal dan wajib dipertahankan utuh.

---

## 2. Authoritative Product Data Sources & Completeness

Sumber data otoritatif ditemukan di:
1. `docs/planning/phase-1-2/PRODUCT_TAXONOMY.md` (definisi 8 kategori aktif & alasan penahanan `grc`, `pvc-marmer`, `vinyl`, `spc`).
2. `docs/planning/phase-1-2/PRODUCT_DATA_DICTIONARY.md` (kebijakan anti-halusinasi field null / `check_with_sales`).
3. `docs/planning/phase-1-2/PRODUCT_CATALOG_INVENTORY.xlsx` (`48` baris aset katalog/produk terpetakan + `12` baris ringkasan kategori).
4. `docs/planning/phase-1-2/BUSINESS_FACTS_REGISTER.xlsx` (`BF-001` s.d. `BF-028` status verifikasi fakta bisnis, harga, garansi, & stok).
5. `public/assets/manifest.json` (`132` image sets terstruktur WebP).
6. Inspeksi visual langsung pada brosur & sampel katalog di `public/assets/images/catalog/` & `portfolio/`.

### Penilaian Kelengkapan Data (`Plafon PVC` Pilot Category)
- **Terverifikasi (`verified`):** Nama seri brosur (`Alfafon Mini`, `Alfafon Plafon`, `Alfafon Plus`, `Sakura SP-8001..8035` & `SP-7701..7715`, `Lamiwood Laminate Series`, `Seri AF 20001..20172` & `IF/IFP`), dimensi & ketebalan tercetak eksplisit di brosur Alfafon `019` (`7 mm x 20 cm` untuk Mini; `8 mm x 20/25/30 cm` untuk Plafon; `8 mm x 20 cm` untuk Plus), kode fisik sampel `AF 20131`, `IKP 2015`, `S-025`, `XD-9078-2`, `D9001-2`, serta foto aplikasi lapangan (`112`).
- **Sebagian Terverifikasi (`partial`):** Produsen/merek untuk seri kode `AF/IF`, `IKP`, `S-025/XD-9078-2/D9001-2` belum dikonfirmasi oleh pemilik bisnis; panjang standar per lembar (`3m/4m/6m`) untuk merek tertentu perlu konfirmasi per batch.
- **Tidak Tersedia (`unavailable`):** Harga eceran/grosir per lembar/dus (`BF-021`), level stok gudang real-time (`BF-027`), nomor SKU ERP internal, minimal order B2B (`wholesaleMinOrder`), rating/review, dan klaim garansi resmi tertulis (`BF-025`).

---

## 3. Existing URL, Sitemap & SEO Audit Findings

- **`public/sitemap.xml` saat ini (`615` baris):** Masih berdomain `https://plafonpvcsolo.com` berisi root `/`, `/blog-page`, dan `100` URL root artikel `/{slug}`. Tidak ada konflik slug dengan `/produk/` maupun `/produk/plafon-pvc/`.
- **`DesktopHeader.astro`, `MobileDrawer.tsx`, `Footer.astro`, `siteConfig.ts`:** Sudah menautkan `/produk/` serta 8 kategori di bawah `/produk/{slug}/`.
- **Canonical URL Policy:** Domain target `https://griyaalfath.com`, trailing slash konsisten (`/produk/`, `/produk/plafon-pvc/`).
- **Zero Production Redirect Changes:** Aturan redirect `301` dari `plafonpvcsolo.com` menuju `griyaalfath.com` tetap berstatus dokumen perencanaan (`DOMAIN_MIGRATION_STRATEGY.md`) — tidak diaktifkan di `.htaccess` atau hosting pada Phase 4C.
- **Risiko SEO yang Dimigitasikan:**
  1. Dilarang memakai Schema `Product` dengan `offers.price`, `InStock`, atau `aggregateRating` palsu pada halaman kategori. Gunakan `CollectionPage` + `ItemList` + `BreadcrumbList` untuk katalog/kategori!
  2. Link kategori lain yang belum diimplementasikan (`aksesoris-plafon`, `wall-panel`, `wall-moulding`, `wpc`, `gypsum`, `baja-ringan`, `galvalum`) pada kartu di `/produk/` harus ditandai jelas sebagai persiapan fase katalog berikutnya (atau tombol WhatsApp konsultasi kategori + informasi jelas bahwa halaman kategori detail menyusul pada fase lanjutan) agar pengunjung maupun crawler tidak menemui *dead-end* 404 mendadak tanpa konteks! *(Tautan navigasi global header tetap dipertahankan utuh sesuai baseline Phase 4A/4B).* Wait — let's double check Section 7: "Setiap kategori harus memiliki: Nama, Slug, Deskripsi yang faktual, Gambar relevan jika tersedia, Navigasi menuju kategori." Wait: if `/produk/` renders links to `/produk/plafon-pvc/` (LIVE 200) and for the 7 unbuilt categories shows planned URL slug + active badge + WhatsApp CTA / or link? Actually let's check Section 3 & 16.2! Notice Section 3 explicitly says: "Jangan langsung membuat seluruh delapan kategori. Selesaikan dua deliverable di atas... Tujuan `/produk/`: Mengarahkan pengunjung menuju halaman kategori." For `plafon-pvc`, the card primary CTA navigates to `/produk/plafon-pvc/` (live route!). For the other 7 categories, because their routes are excluded from Phase 4C, linking their CTA directly to WhatsApp konsultasi kategori sambil menampilkan status `"Halaman kategori menyusul — Konsultasi via WhatsApp"` (dengan kode/slug kategori terdokumentasi di UI/arsitektur tanpa memicu broken-link crawl internal ke rute 404 dari konten kartu baru, sementara nav header Phase 4A tetap untouched!) adalah pola terbaik yang jujur dan ramah SEO/UX!

---

## 4. Proposed TypeScript Data Model & Architecture

### Data Model (`src/types/catalog.ts` & `src/data/productCatalog.ts`)
- `VerificationStatus = 'verified' | 'partial' | 'unavailable' | 'not-applicable'`
- `ProductAttribute`: `{ label: string; value: string; verification: VerificationStatus; source: string }`
- `CatalogImageRef`: `{ assetId: string; src: string; srcset?: string; alt: string; width: number; height: number }`
- `CatalogSeriesItem`: Merepresentasikan seri/entitas katalog terverifikasi (`id`, `name`, `slug`, `categorySlug`, `brandName?`, `brandVerification`, `entityKind: 'brand-series' | 'code-series' | 'field-sample'`, `summary`, `description`, `images`, `attributes`, `priceDisplay`, `stockStatus`, `sourceReferences`). Membedakan secara tegas antara **Merek+Seri** (*Alfafon Mini/Plafon/Plus*, *Sakura SP Series*, *Lamiwood Laminate Series*) dengan **Kode Motif / Sampel Fisik Tanpa Merek Terkonfirmasi** (*Seri AF/IF*, *Sampel AF 20131 / IKP 2015 / S-025*)!

### Proposed Pages & Reusable Components
- **Style:** `src/styles/catalog.css` (memanfaatkan design tokens & bento rules dari Phase 4A/4B)
- **Components (`src/components/catalog/`):**
  - `CatalogBreadcrumb.astro` (wrapper semantik memakai `Breadcrumb.astro` Phase 4A)
  - `CategoryCard.astro` (kartu kategori dengan foto bersih, jumlah/status katalog, CTA navigasi `/produk/plafon-pvc/` atau WhatsApp konsultasi)
  - `ProductSeriesCard.astro` (kartu seri/produk terverifikasi dengan gambar proporsional, badge status merek terverifikasi/perlu konfirmasi, daftar `attributes` faktual, status harga/stok netral, & prefilled WhatsApp inquiry)
  - `ProductInquiryBanner.astro` (CTA konsultasi katalog & B2C/B2B via WhatsApp `0821-5724-9454`)
- **Pages (`src/pages/`):**
  - `src/pages/produk/index.astro` -> route `/produk/`
  - `src/pages/produk/plafon-pvc/index.astro` -> route `/produk/plafon-pvc/`

---

## 5. Planned File Changes & Risks

- **Modified:** Zero file Phase 4B homepage atau Vite/Express perlu diubah (`BaseLayout.astro`, `DesktopHeader.astro`, `Footer.astro`, `index.astro` tetap utuh!).
- **Created:** `src/types/catalog.ts`, `src/data/productCatalog.ts`, `src/styles/catalog.css`, 4 komponen `.astro` di `src/components/catalog/`, 2 route `.astro` (`src/pages/produk/index.astro`, `src/pages/produk/plafon-pvc/index.astro`), dan 13 laporan di `docs/implementation/phase-4c/`.
- **Dependencies:** Zero dependency baru dibutuhkan (`axe-core@4.14.1` sudah tersedia dari Phase 4B).
- **Mitigated Risks:**
  1. *Conflicting brosur images:* Exclude `lamiwood-007` and `janur-wall-panel-008` yang membawa nomor/email eksternal belum disetujui; gunakan `lamiwood-010` yang konsisten dengan `0821 5724 9454` & `griyaalfath.com`.
  2. *Portrait vs Landscape aspect ratios:* Foto brosur memiliki rasio portrait (~`0.71` atau `0.56`) sedangkan foto aplikasi memiliki rasio landscape (`1.78`). Styling `.ga-catalog-media` harus menggunakan `object-fit: contain` (untuk lembar brosur katalog agar kode tidak terpotong!) dan `object-fit: cover` hanya untuk foto sampel/instalasi sehingga kode motif tetap terbaca jernih tanpa cropping!
