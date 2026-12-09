# File Changelog — Phase 4E-B

Seluruh modifikasi berfokus khusus pada sinkronisasi hub katalog, status rute kategori, navigasi global, dan sitemap build Astro:

---

## 1. Berkas Sumber yang Dimodifikasi

| Status | Path File | Ringkasan Perubahan |
| :--- | :--- | :--- |
| **MODIFIED** | `src/types/foundation.ts` | Menambahkan field `navHref: string` dan `isLiveRoute: boolean` pada `ProductCategoryMeta` |
| **MODIFIED** | `src/data/siteConfig.ts` | Menjadikan `PRODUCT_CATEGORIES` single source of truth `isLiveRoute` & `navHref` (7 rute aktif + `/produk/#cat-gypsum`), memperbarui `MAIN_NAV_ITEMS` & `FOOTER_COLUMNS` agar tidak ada link ke route 404 |
| **MODIFIED** | `src/data/productCatalog.ts` | Menghubungkan `isLiveRoute` ke `PRODUCT_CATEGORIES` melalui `isCategoryLive(slug)` sehingga ke-6 kategori Phase 4D aktif otomatis; merapikan teks faktual kartu `Gypsum` |
| **MODIFIED** | `src/components/catalog/CategoryCard.astro` | Menambahkan `id={category.id}` pada `<article>` untuk target jangkar `/produk/#cat-gypsum` dan mengubah label fallback menjadi `Data Dalam Kurasi` |
| **MODIFIED** | `src/pages/produk/index.astro` | Menampilkan hitungan dinamis `{liveCategoriesCount} / {CATALOG_CATEGORIES.length} Kategori` & badge `{liveCategoriesCount} Kategori Aktif · 1 Dalam Kurasi` |
| **MODIFIED** | `src/components/navigation/DesktopHeader.astro` | Memperbaiki deteksi link aktif (`!item.href.includes('#')`) dan mengarahkan CTA `Minta Penawaran` ke `/#konsultasi-whatsapp` |
| **MODIFIED** | `src/components/navigation/MobileDrawer.tsx` | Memperbaiki deteksi link aktif, memakai `category.navHref` pada 8 sublink kategori drawer, dan mengarahkan CTA footer ke `/#konsultasi-whatsapp` |
| **MODIFIED** | `astro.config.mjs` | Menambahkan integrasi `syncDistAstroSitemap()` pada hook `astro:build:done` untuk menghasilkan `dist-astro/sitemap.xml` & `dist-astro/robots.txt` domain `https://griyaalfath.com` tanpa menyentuh `public/` legacy |

---

## 2. Dokumentasi & Bukti Pengujian (`docs/implementation/phase-4e-b/`)

- `PREIMPLEMENTATION_INSPECTION.md`, `CATEGORY_ROUTE_SYNCHRONIZATION.md`, `CATALOG_HUB_IMPLEMENTATION.md`, `NAVIGATION_AUDIT.md`, `SEO_INTERNAL_LINKING_REPORT.md`, `ACCESSIBILITY_REPORT.md`, `RESPONSIVE_VERIFICATION_REPORT.md`, `BUILD_VERIFICATION_REPORT.md`, `REGRESSION_TEST_REPORT.md`, `FILE_CHANGELOG.md`, `KNOWN_ISSUES.md`, `PHASE_4E_B_FINAL_REPORT.md`
- `browser-and-axe-results.json`
- `screenshots/` (`catalog-hub-1280x800.png`, `catalog-hub-390x844.png`, `home-1280x800.png`, `home-390x844.png`)
