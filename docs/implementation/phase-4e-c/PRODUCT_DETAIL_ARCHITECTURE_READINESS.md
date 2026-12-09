# Product Detail Architecture Readiness (Phase 4F) — Phase 4E-C

**Tujuan Evaluasi:** Menilai apakah codebase dan struktur data saat ini siap dikembangkan ke halaman Series dan Product Detail pada Phase 4F secara *scalable*, tanpa *thin content* atau duplikasi kategori.

---

## 1. Penilaian Kesiapan Arsitektur Saat Ini untuk Phase 4F

| Kriteria Kesiapan Phase 4F | Status Saat Ini | Penjelasan Teknis |
| :--- | :--- | :--- |
| **Apakah mendukung *series* tanpa memaksa detail per SKU?** | **SEBAGIAN SIAP** | `ProductSeriesCard.astro` sudah menampilkan entitas tingkat seri di halaman kategori, namun **belum** ada komponen tabel varian/swatch khusus dan belum ada template halaman dedicated `/produk/[category]/[series]/`. |
| **Apakah mendukung *product detail* dengan beberapa varian?** | **BELUM SIAP** | `CatalogSeriesRecord` di `src/types/catalog.ts` tidak mempunyai array `variants[]` bertipe eksplisit maupun objek dimensi terstruktur (`lengthM`, `widthCm`, `thicknessMm`) untuk merender tabel perbandingan varian. |
| **Apakah mencegah *thin content* dan 150+ URL motif tipis?** | **BELUM TERKUNCI DI KODE** | Saat ini pembatasan hanya berupa aturan dokumentasi. Model data belum mewajibkan flag `readiness: 'detail' \| 'series' \| 'category-only' \| 'blocked'` sebagai *build-time guard* pada `getStaticPaths()`. |
| **Apakah memungkinkan penambahan produk tanpa duplikasi kategori?** | **BELUM OPTIMAL** | Definisi kategori saat ini tersebar di 3 file (`siteConfig.ts`, `productCatalog.ts`, `categoryExpansionData.ts`). Sebelum Phase 4F menambah 11+ halaman anak, data layer perlu dikonsolidasikan agar `Category` hanya didefinisikan satu kali. |

---

## 2. Kebutuhan Model Data Minimal & Scalable untuk Phase 4F (Rekomendasi Konseptual)

1. **Tier Category (`categories.ts` / `siteConfig.ts` terpadu):**
   - `id`, `slug`, `name`, `groupLabel`, `shortDescription`, `heroImage`, `routeStatus: 'active' | 'blocked_by_data'`, `seo`.
2. **Tier Series / Product (`CatalogEntityRecord`):**
   - `id`, `slug`, `categorySlug` *(tepat 1 kategori kanonis)*, `seriesSlug?`, `brandName | null`, `brandVerification`, `readiness: 'detail' | 'series' | 'category-only' | 'blocked'`, `indexable: boolean`.
   - `technicalSpecs`: objek terstruktur (`material`, `standardRef`, `dimensions`, `unit`) + `verification` & `source` per field.
   - `variants[]`: daftar varian/kode (`code`, `label`, `thicknessMm?`, `widthCm?`, `lengthM?`, `swatchNote?`) — dirender sebagai tabel/grid di dalam halaman Series/Product agar **0 URL terpisah per motif**.
   - `price: null` (default eksplisit hingga harga terverifikasi tersedia) & `availability: 'check_with_sales' | 'by_order' | 'verified_stock'`.
   - `seo`: `{ title, description, canonicalPath, schemaType }`.
3. **Rule `getStaticPaths()` Phase 4F:**
   - Rute `src/pages/produk/[category]/[slug]/index.astro` hanya menerima entitas dengan `readiness === 'detail' || readiness === 'series'` DAN `indexable === true`.
   - Secara otomatis menolak entitas `category-only` maupun kategori `blocked_by_data` pada saat kompilasi Astro (`build-time invariant`), tanpa *overengineering* CMS atau database berat.
