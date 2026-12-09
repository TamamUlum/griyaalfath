# Architecture & Single Source of Truth (SSOT) Audit — Phase 4E-C

---

## 1. Hubungan Sumber Data Aktual & Alur Kompilasi

```text
  src/types/foundation.ts (ProductCategoryMeta, NavItem)
         │
         ▼
  src/data/siteConfig.ts
  ├── SITE_CONFIG (origin, WA 0821-5724-9454, HQ Delanggu)
  ├── PRODUCT_CATEGORIES [8] ───> isLiveRoute, navHref, slug, name, shortDesc (A)
  ├── MAIN_NAV_ITEMS ──────────> DesktopHeader.astro (MegaMenu) & MobileDrawer.tsx
  └── FOOTER_COLUMNS ──────────> Footer.astro
         │
         ├──────────────────────> src/data/homepageData.ts
         │                        └── CATEGORY_SHOWCASE (memakai shortDesc A + CTA WA langsung)
         │                            └── src/components/home/CategoriesSection.astro (/)
         │
         └──────────────────────> src/data/productCatalog.ts
                                  ├── CATALOG_CATEGORIES [8]
                                  │    ├── isLiveRoute := isCategoryLive(slug) [dari siteConfig]
                                  │    └── RE-DEFINE name, slug, href, shortDescription (B)
                                  └── PLAFON_PVC_CATALOG_RECORDS [7]
                                       └── src/pages/produk/plafon-pvc/index.astro

  src/types/catalog.ts ─────────> src/data/categoryExpansionData.ts [6 kategori]
                                  └── src/pages/produk/[category]/index.astro
                                      └── ExpandedCategoryTemplate.astro

  dist-astro/* (astro:build:done) ──> astro.config.mjs (syncDistAstroSitemap)
                                      └── dist-astro/sitemap.xml & dist-astro/robots.txt
```

---

## 2. Jawaban Audit Single Source of Truth (5 Pertanyaan Inti)

1. **Apakah `siteConfig.ts` dan `foundation.ts` merupakan sumber data terpisah?**  
   Tidak sebagai duplikat data. `src/types/foundation.ts` mendefinisikan **kontrak tipe TypeScript** (`ProductCategoryMeta`, `NavItem`, `BreadcrumbItem`), sedangkan `src/data/siteConfig.ts` menyimpan **nilai data aktual** berdasarkan kontrak tersebut.
2. **Apakah salah satunya mengonsumsi data dari yang lain?**  
   Ya: `siteConfig.ts` mengimpor tipe dari `foundation.ts`; `homepageData.ts` dan `productCatalog.ts` mengimpor `PRODUCT_CATEGORIES` dari `siteConfig.ts`.
3. **Apakah terjadi duplikasi konfigurasi di ekosistem katalog?**  
   **YA (`SSOT-01` — Architectural Weakness).** Walaupun status `isLiveRoute` telah disatukan lewat `PRODUCT_CATEGORIES`, **definisi daftar 8 kategori (`slug`, `name`, `href`, `shortDesc` vs `shortDescription`) masih tertulis ganda** antara `siteConfig.ts` (`PRODUCT_CATEGORIES`) dan `productCatalog.ts` (`CATALOG_CATEGORIES`), serta metadata 6 kategori ekspansi tertulis lagi di `src/data/categoryExpansionData.ts`.
4. **Apakah penambahan kategori harus menyentuh lebih dari satu file?**  
   **YA (`SSOT-02`).** Menambahkan atau mengaktifkan kategori baru (mis. kelak membuka `/produk/gypsum/`) memerlukan pembaruan pada **3 lokasi**:
   - `src/data/siteConfig.ts` (`isLiveRoute`, `navHref`)
   - `src/data/productCatalog.ts` (`CATALOG_CATEGORIES` entry & image/count)
   - `src/data/categoryExpansionData.ts` (`ExpandedCategoryPageData` + tipe union `slug` di baris 21–27 yang masih hardcoded 6 string literal!).
5. **Apakah ada risiko konfigurasi tidak sinkron?**  
   **YA — DAN SUDAH TERBUKTI TERJADI (`DATA-DIV-01`).** Perbandingan langsung menemukan ketidaksinkronan deskripsi kategori:
   - `siteConfig.ts#L32` (Plafon PVC — dipakai di MegaMenu dan Homepage): `"Panel plafon PVC anti air & tahan rayap untuk hunian maupun proyek komersial."` *(masih membawa klaim ketahanan umum `"anti air & tahan rayap"` tanpa atribusi seri)*,
   - sedangkan `productCatalog.ts#L42` (Plafon PVC — dipakai di `/produk/`): `"Papan plafon polimer berpenampang berongga dengan pilihan motif polos, serat kayu, marmer, dan laminate..."` *(sudah disterilkan pada Phase 4C)*.

---

## 3. Evaluasi Pemisahan Konsep: Availability vs Readiness

| Aspek | Pemisahan Saat Ini | Evaluasi Teknis |
| :--- | :--- | :--- |
| **Ketersediaan Rute Kategori (`isLiveRoute`)** | Dikelola di `PRODUCT_CATEGORIES` (`7 true`, `gypsum false`). | Sudah memungkinkan kategori hidup (`/produk/baja-ringan/`) tanpa mewajibkan tiap item punya halaman detail. |
| **Kesiapan Halaman Seri vs Detail Produk** | **BELUM TERMODELKAN DI `src/types/catalog.ts`.** `CatalogSeriesRecord` hanya punya `entityKind: 'brand-series' \| 'code-series' \| 'field-sample'`, tidak memiliki properti `readiness` (`detail` vs `series` vs `category-only` vs `blocked`) maupun `indexability`. | Pemisahan baru terdokumentasi di laporan Phase 4E, belum menjadi properti kode untuk Phase 4F. |
| **Kontradiksi Minor Label `assetCountInInventory`** | `CATALOG_CATEGORIES` di `/produk/` menjumlahkan `totalInventoryAssets = 52 Aset` (`14+6+6+7+7+2+7+3`), sedangkan UI Hero `/produk/` menulis `52 Aset`. Padahal `PRODUCT_CATALOG_INVENTORY.xlsx` menyebut `48` entitas inventaris (+ overlap `011/016/100/117` antar kategori membuat jumlah per kategori menjadi `52` jika dijumlahkan mentah). | Bukan error build, namun angka `52` adalah jumlah penjumlahan non-unik lintas kategori dan perlu penjelasan/deduplikasi pada fase refactor data. |
