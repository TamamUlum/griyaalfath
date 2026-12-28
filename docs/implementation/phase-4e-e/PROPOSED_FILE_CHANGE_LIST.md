# PROPOSED FILE MODIFICATION LIST — PHASE 4E-E (GATE 2 PLAN)

**Status:** USULAN UNTUK PERSETUJUAN GATE 2 — **Belum ada satu pun file di bawah ini yang diubah pada Gate 1.**  
Pemisahan file disusun ketat sesuai kategori tugas dan tetap menjaga pemisahan arsitektur Astro vs legacy Vite/Express.

---

## 1. SEO Configuration & Shared Types

| Berkas | Aksi | Alasan Perubahan |
| :--- | :--- | :--- |
| `src/data/seoConfig.ts` *(Baru)* atau perluasan terstruktur di `src/data/siteConfig.ts` + `src/data/categories.ts` | **Create / Update** | Menyimpan SSOT konstanta SEO kanonis (`griyaalfath.com`), daftar pola rute non-indexable (`BLOCKED_ROUTE_PREFIXES`, seperti `/produk/gypsum`, `/404`, `/api/`, `/admin/`), serta helper pembuatan URL kanonis trailing-slash yang konsisten bagi `BaseLayout.astro` maupun komponen schema. |

## 2. Layout & Metadata Components

| Berkas | Aksi | Alasan Perubahan |
| :--- | :--- | :--- |
| `src/layouts/BaseLayout.astro` | **Update** | 1) Emit global `Organization` (`#organization`, termasuk `alternateName: "Plafon PVC Solo"` & `areaServed: "Solo Raya"`) dan `WebSite` (`#website`) secara default bila halaman berstatus indexable (dapat di-override/nonaktifkan untuk halaman `noindex` seperti `404`); 2) Pastikan relasi `canonical`, `og:url`, `robots` directive tetap ketat. |
| `src/data/homepageData.ts` | **Update** | Mengoptimalkan panjang `<title>` (`86` -> `56` char) dan `<meta name="description">` (`178` -> `<=160` char) agar sesuai pedoman SERP tanpa mengubah positioning Supplier & Distributor. |
| `src/data/productCatalog.ts` | **Update (Metadata & Evidence)** | Optimasi `<title>` & `<meta description>` untuk `CATALOG_HUB_META` dan `PLAFON_PVC_META` (`<= 65` & `<= 160` char) sekaligus menjaga integritas kata kunci utama. |
| `src/data/categoryExpansionData.ts` | **Update (Metadata & Conflict Status)** | Optimasi `<title>` & `<meta description>` seluruh 6 kategori Phase 4D ke `<= 65` char & `<= 160` char. |

## 3. JSON-LD / Schema Components

| Berkas | Aksi | Alasan Perubahan |
| :--- | :--- | :--- |
| `src/components/seo/StructuredData.astro` *(Baru, opsional/ringkas)* atau langsung di `src/layouts/BaseLayout.astro` + halaman terkait | **Create / Update** | Menyediakan pembangun `@graph` yang konsisten dan teruji tipe TypeScript untuk `Organization`, `WebSite`, `CollectionPage` (`isPartOf`, `about`, `mainEntity`), `ItemList`, `BreadcrumbList`, dan `FAQPage`. |
| `src/pages/index.astro` | **Update** | Menghapus emisi ganda `Organization` & `WebSite` (kini di-emit global oleh `BaseLayout.astro`) sehingga `index.astro` hanya meneruskan node spesifik homepage (`FAQPage`) dan tidak ada dua `@id: ...#organization` di DOM `/`. |
| `src/pages/produk/index.astro` | **Update** | Menautkan `CollectionPage.mainEntity` -> `#categories` & `isPartOf` -> `#website`; memfilter `ItemList` JSON-LD agar hanya berisi `7` kategori `ACTIVE_CATEGORIES` ber-URL valid (menghilangkan entri `Gypsum` tanpa `url` di schema, sementara kartu `Gypsum` tetap tampil aman di DOM). |
| `src/pages/produk/plafon-pvc/index.astro` | **Update** | Menautkan `CollectionPage.mainEntity` -> `#items` dan `isPartOf` -> `#website`. |
| `src/components/catalog/ExpandedCategoryTemplate.astro` | **Update** | Menautkan `CollectionPage.mainEntity` -> `#items` dan `isPartOf` -> `#website` untuk seluruh 6 halaman kategori Phase 4D. |

## 4. Sitemap & Robots Generation

| Berkas | Aksi | Alasan Perubahan |
| :--- | :--- | :--- |
| `src/lib/seoSitemap.ts` *(Baru, pure ESM helper)* atau di dalam `astro.config.mjs` *(Catatan: `astro.config.mjs` berjalan via Node ESM langsung sehingga modul helper `.mjs` lebih aman tanpa transpiler TS tambahan)* | **Create / Update** | Jika dipisah, gunakan `.mjs` (mis. `scripts/seo-sitemap-helper.mjs` atau inline bersih di `astro.config.mjs`) agar `astro.config.mjs` tidak gagal import TS. |
| `astro.config.mjs` | **Update** | 1) Evaluasi & set `trailingSlash: 'always'` (uji sinkron dengan seluruh link internal); 2) Perbarui `syncDistAstroSitemap()` (`FINDING-03`) untuk memindai file HTML hasil build di `outDir` dan mengecualikan setiap rute yang memuat `<meta name="robots" content="...noindex...">` atau masuk daftar blokir (`gypsum`, `404`); 3) Tambahkan hook `astro:server:setup` (`FINDING-02`) dengan Vite/Connect dev middleware yang melayani `/sitemap.xml` (dari `ACTIVE_CATEGORIES` + `/` + `/produk/`) dan `/robots.txt` (`https://griyaalfath.com/sitemap.xml`) saat `astro dev`, sehingga dev server tidak melayani `public/sitemap.xml` berdomain `plafonpvcsolo.com`. |

## 5. Product Data & Evidence Registry

| Berkas | Aksi | Alasan Perubahan |
| :--- | :--- | :--- |
| `src/types/catalog.ts` | **Update (Minimal)** | Tambah kontrak tipe ringan `ProductEvidenceEntry` / `EvidenceConfidence` bila diperlukan oleh Evidence Registry tanpa mengubah kontrak eksisting yang dipakai template halaman kategori. |
| `src/data/productEvidence.ts` *(Baru)* | **Create** | Registry terstruktur berdasar data faktual untuk 5 kasus terbuka (`CONF-01` s.d. `CONF-05`: `WPC WP160 22 vs 21 mm`, `Wallboard 0,9 mm`, `Cutting Board PVC ACB-4801..4830`, `AF/IF/IKP/S-025`, `Gypsum`) beserta status kepercayaan, provenance aset, dan blocker menuju Phase 4F. |
| `src/data/categoryExpansionData.ts` | **Update (Data Integrity)** | Turunkan status atribut yang masih berkonflik dari `'verified'` ke `'partial'`: 1) Tebal `Wallboard 40cm` (`0,9 mm` -> `'partial'` + catatan label poster belum tentu tebal total panel); 2) Tebal `WPC J-Series` (`2,2 cm` vs `21 mm` di aset `034` -> `'partial'` + catatan selisih antar brosur menunggu ukur fisik gudang). Tidak mengubah nama produk maupun mengarang angka baru. |

## 6. Dokumentasi Gate 2 *(Setelah Eksekusi & Verifikasi)*

| Berkas | Aksi | Alasan |
| :--- | :--- | :--- |
| `docs/implementation/phase-4e-e/PHASE_4E_E_FINAL_REPORT.md` & log pengujian | **Create** | Laporan lengkap hasil implementasi SEO, verifikasi metadata/sitemap/robots/JSON-LD, build & regression checks. |

---

## Berkas yang DILARANG Keras Disentuh

- `public/sitemap.xml` dan `public/robots.txt` *(tetap utuh untuk legacy Vite build `dist/`)*
- `src/App.jsx`, `src/main.jsx`, `server/index.js`, `content/`, `public/assets/`, `scripts/compile-all-100-articles.mjs`
- Tidak ada rute baru `/produk/gypsum/`, `/brand/`, maupun rute series/detail Phase 4F.
- Tidak ada modifikasi `package.json`, `package-lock.json`, atau Git commit otomatis tanpa otorisasi terpisah.
