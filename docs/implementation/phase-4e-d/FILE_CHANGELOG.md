# File Changelog — Phase 4E-D

---

## 1. File Baru & Modifikasi Implementasi Phase 4E-D

| Status | Path File | Perubahan |
| :--- | :--- | :--- |
| **CREATED** | `src/data/categories.ts` | Single source of truth 8 kategori (`CANONICAL_CATEGORIES`), union slug turunan, lookup helpers, & registri `BLOCKED_PRODUCT_ENTITIES` |
| **MODIFIED** | `src/types/foundation.ts` | Penambahan tipe `CategoryGroup`, `CategoryPriority`, `CategoryRouteStatus`, `PageIndexability`, dan perluasan `ProductCategoryMeta` |
| **MODIFIED** | `src/types/catalog.ts` | Penambahan `CanonicalCategoryRecord`, `ProductReadinessState`, `BlockedCatalogCandidate`, serta guard helpers (`isEligibleForDetailRoute`, `isEligibleForSeriesRoute`) |
| **MODIFIED** | `src/data/siteConfig.ts` | Mengkonsumsi `CANONICAL_CATEGORIES`; menghapus array kategori ganda & klaim `"anti air & tahan rayap"` pada `Plafon PVC` |
| **MODIFIED** | `src/data/productCatalog.ts` | Menurunkan `CATALOG_CATEGORIES` langsung dari `CANONICAL_CATEGORIES` (`+75/-220` baris) & menambahkan objek `readiness` sesuai Phase 4E pada `7` record Plafon PVC |
| **MODIFIED** | `src/data/categoryExpansionData.ts` | Menggunakan `ExpandedCategorySlug` & `getCanonicalCategoryBySlug()`; menambahkan objek `readiness` sesuai Phase 4E pada ke-20 record 6 kategori ekspansi |
| **MODIFIED** | `src/data/homepageData.ts` | Menambahkan `navHref` & `isLiveRoute` di `CATEGORY_SHOWCASE` turunan `PRODUCT_CATEGORIES` (Opsi 1 disetujui) |
| **MODIFIED** | `src/components/home/CategoriesSection.astro` | Opsi 1: 7 kategori aktif menautkan CTA utama ke `/produk/{slug}/` + sekunder `Konsultasi WA`; `Gypsum` tetap CTA WhatsApp langsung |
| **MODIFIED** | `src/styles/homepage.css` | Menambahkan `.ga-cat-actions` & `.ga-cat-link--muted` dengan `--color-whatsapp-hover` (`#166534`) memenuhi kontras WCAG 2.2 AA |

## 2. File Deliberately Not Modified

- `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`
- `src/App.jsx`, `src/main.jsx`, `vite.config.js`, `server/index.js`, `public/`, `content/`, `scripts/`
- `src/pages/produk/index.astro`, `src/pages/produk/plafon-pvc/index.astro`, `src/pages/produk/[category]/index.astro`, `src/components/navigation/*`
- Laporan Phase 4A–4E-C (`docs/implementation/phase-4a` s.d. `phase-4e-c`)

## 3. Dokumentasi & Bukti Baru (`docs/implementation/phase-4e-d/`)

- `PREIMPLEMENTATION_BASELINE.md` *(Gate 1)* + 12 laporan implementasi & audit Phase 4E-D + `browser-and-axe-results.json` + 4 screenshot PNG (`screenshots/`).
