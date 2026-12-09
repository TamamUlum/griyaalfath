# Single Source of Truth (SSOT) Architecture Report — Phase 4E-D

**Tujuan:** Mengkonsolidasikan definisi 8 kategori Griya Alfath ke satu sumber kanonis tunggal tanpa menyalin ulang nama, slug, rute, deskripsi, gambar, atau status ketersediaan di banyak modul.

---

## 1. Struktur Alur SSOT Setelah Refactor

```text
  src/types/foundation.ts (CategoryGroup, CategoryPriority, CategoryRouteStatus, PageIndexability)
         │
         ▼
  src/types/catalog.ts (CanonicalCategoryRecord, CatalogCategoryRecord, CatalogSeriesRecord + Guard Helpers)
         │
         ▼
  src/data/categories.ts  <── SINGLE SOURCE OF TRUTH (CANONICAL_CATEGORIES + BLOCKED_PRODUCT_ENTITIES)
         │
         ├──▶ src/data/siteConfig.ts
         │     └── PRODUCT_CATEGORIES (mapped) ──▶ MAIN_NAV_ITEMS & FOOTER_COLUMNS
         │
         ├──▶ src/data/homepageData.ts
         │     └── CATEGORY_SHOWCASE (mapped) ──▶ src/components/home/CategoriesSection.astro
         │
         ├──▶ src/data/productCatalog.ts
         │     └── CATALOG_CATEGORIES (mapped, 0 duplikasi definisi kategori)
         │
         └──▶ src/data/categoryExpansionData.ts
               └── ExpandedCategoryPageData.slug : ExpandedCategorySlug (derived union dari CANONICAL_CATEGORIES)
                   & getCanonicalCategoryBySlug(slug).{name, href}
```

---

## 2. Perbandingan Sebelum vs Sesudah (`validate-phase4ed.mjs`)

| Aspek | Sebelum Phase 4E-D | Sesudah Phase 4E-D |
| :--- | :--- | :--- |
| **Definisi Kategori Ganda** | Tertulis ulang penuh di `siteConfig.ts` (`PRODUCT_CATEGORIES`) dan `productCatalog.ts` (`CATALOG_CATEGORIES`) | **Dihilangkan** (`productCatalog.ts` menyusut `+75/-220` baris karena langsung memetakan `CANONICAL_CATEGORIES`) |
| **Union Slug Manual** | Hardcoded literal 6 union string di `categoryExpansionData.ts#L19-L25` | **Diturunkan otomatis** via `ExpandedCategorySlug` dari `CANONICAL_CATEGORIES` |
| **Circular Import Check** | `categories.ts` belum ada | `categories.ts` hanya mengimpor tipe (`types/foundation.ts`, `types/catalog.ts`) — **0 circular imports** (`astro:check` 0 errors) |
| **Konsistensi Data Konsumen** | `siteConfig.ts#L32` berbeda deskripsi dengan `productCatalog.ts#L42` | Seluruh konsumen (`siteConfig`, `homepageData`, `productCatalog`, `categoryExpansionData`) membaca 1 string `shortDescription`, 1 `name`, 1 `slug`, 1 `navHref` yang identik |
