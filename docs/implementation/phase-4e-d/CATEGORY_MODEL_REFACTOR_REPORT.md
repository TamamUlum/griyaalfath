# Category Model Refactor Report — Phase 4E-D

**Berkas Diubah/Ditambahkan:** `src/types/foundation.ts`, `src/types/catalog.ts`, `src/data/categories.ts`, `src/data/siteConfig.ts`, `src/data/productCatalog.ts`, `src/data/categoryExpansionData.ts`.

---

## 1. Model Tipe & Utilitas Baru

1. **`src/types/foundation.ts#L30-L50`:**
   - Menambahkan union ketat `CategoryGroup`, `CategoryPriority`, `CategoryRouteStatus` (`'active' | 'blocked_by_data'`), dan `PageIndexability` (`'index' | 'noindex'`).
   - Memperluas `ProductCategoryMeta` dengan `routeStatus` dan `indexability` sementara mempertahankan `href`, `navHref`, dan `isLiveRoute` demi backward compatibility penuh.
2. **`src/types/catalog.ts#L40-L152`:**
   - Menambahkan `CanonicalCategoryRecord` (`as const satisfies readonly CanonicalCategoryRecord[]` di `src/data/categories.ts`).
   - Menambahkan `BlockedCatalogCandidate` dan tiga guard helpers (`isCategoryRouteActive`, `isEligibleForDetailRoute`, `isEligibleForSeriesRoute`).
3. **`src/data/categories.ts#L225-L246`:**
   - Mengekspor `CanonicalCategorySlug`, `ActiveCategorySlug`, `ExpandedCategorySlug` yang diturunkan dari `CANONICAL_CATEGORIES`, plus `getCanonicalCategoryBySlug()`, `ACTIVE_CATEGORIES`, dan `assertUniqueCategorySlugs()`.

---

## 2. Pemeliharaan Kontrak Ekspor Existing

Seluruh kontrak ekspor lama yang dipakai oleh halaman dan komponen tetap tidak pecah:
- `PRODUCT_CATEGORIES`, `MAIN_NAV_ITEMS`, `FOOTER_COLUMNS`, `SITE_CONFIG` (`siteConfig.ts`)
- `CATALOG_CATEGORIES`, `PLAFON_PVC_CATALOG_RECORDS`, `VERIFIED_SERIES_OVERVIEW`, `PLAFON_PVC_FAQ` (`productCatalog.ts`)
- `EXPANDED_CATEGORIES`, `EXPANDED_CATEGORY_BY_SLUG` (`categoryExpansionData.ts`)
- `CATEGORY_SHOWCASE` (`homepageData.ts`)
