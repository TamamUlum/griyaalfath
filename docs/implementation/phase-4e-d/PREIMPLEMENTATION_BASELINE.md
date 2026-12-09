# GATE 1 — Pre-Implementation Baseline & Remediation Plan (Phase 4E-D)

**Tanggal Inspeksi:** 2026-12-09  
**Workspace Aktual:** `E:\Alfath Plafon PVC Solo\Draft Web\Website`  
**Status Fase:** **GATE 1 (Menunggu Persetujuan Eksplisit Pengguna Sebelum Implementasi)**  
**Kebijakan:** `0` perubahan kode sumber, konfigurasi, model data, aset, maupun Git staging/commit.

---

## 1. Actual Git Baseline

| Pemeriksaan | Hasil Observasi Aktual |
| :--- | :--- |
| **Branch Aktif (`git branch --show-current`)** | `master` |
| **HEAD Commit (`git rev-parse HEAD`)** | `b6f0c160729c56b2c16c8536493d1553cdc61516` (`chore: baseline before Phase 4A Astro foundation`) |
| **Jumlah File Ter-Track (`git ls-files`)** | `967` file (termasuk aplikasi legacy Vite, Express `server/index.js`, `content/`, `public/`, `scripts/`) |
| **Staged Changes (`git diff --cached --stat`)** | Kosong (`0` file staged) |
| **Modified Tracked Files (`git diff --name-status`)** | `2` file: `M package.json`, `M package-lock.json` |
| **Direktori Backup Terverifikasi** | `E:\Alfath Plafon PVC Solo\Draft Web\Website-backup-phase4a-20261203` (eksisting di `E:\Alfath Plafon PVC Solo\Draft Web\`) |
| **Direktori `docs/implementation/phase-4e-d/` Sebelum Sesi Ini** | `False` (baru dibuat khusus untuk laporan Phase 4E-D) |

---

## 2. Existing Changes (Tracked Diffs)

- **`package.json`:** Penambahan script Astro (`astro:dev`, `astro:build`, `astro:preview`, `astro:check`, `typecheck`), runtime dependencies (`astro@7.4.14`, `@astrojs/react@7.1.9`, `@fontsource/inter@5.3.0`, `@fontsource/plus-jakarta-sans@5.3.0`), dan devDependencies (`@astrojs/check@0.9.12`, `@types/react@19.3.0`, `@types/react-dom@19.3.0`, `axe-core@4.14.1`, `typescript@5.9.3`). Script Vite/Express lama (`dev`, `build`, `preview`, `dev:server`) tetap utuh.
- **`package-lock.json`:** Sinkronisasi lockfile dependensi di atas.

---

## 3. Files Affected by Phase 4A–4E-C (Untracked `??`)

- Konfigurasi Astro/TS: `astro.config.mjs`, `tsconfig.json`
- Layout & Stylesheet: `src/layouts/BaseLayout.astro`, `src/styles/{base,bento,catalog,components,homepage,tokens,utilities}.css`
- Kontrak Tipe: `src/types/{catalog,foundation}.ts`
- Data Astro: `src/data/{siteConfig,homepageData,productCatalog,categoryExpansionData}.ts`
- Komponen UI: `src/components/{foundation,home,catalog,navigation}/*`
- Rute Halaman: `src/pages/index.astro`, `src/pages/produk/index.astro`, `src/pages/produk/plafon-pvc/index.astro`, `src/pages/produk/[category]/index.astro`
- Dokumentasi Audit & Uji: `docs/implementation/{phase-4a,phase-4b,phase-4c,phase-4d,phase-4e,phase-4e-b,phase-4e-c}/`
- **Penilaian Pemulihan:** Pekerjaan Phase 4A–4E-C bersifat utuh dan dapat dipulihkan lewat checkpoint Git bertahap; tidak ada modifikasi liar di luar lingkup proyek Astro/dokumen audit.

---

## 4. Dependencies Between Relevant Files (Actual Source Graph)

- `src/types/foundation.ts` → diimpor oleh `src/data/siteConfig.ts` dan komponen `src/components/foundation/*.astro`.
- `src/data/siteConfig.ts` (`SITE_CONFIG`, `PRODUCT_CATEGORIES`, `MAIN_NAV_ITEMS`, `FOOTER_COLUMNS`) → diimpor oleh:
  - `src/layouts/BaseLayout.astro`
  - `src/components/navigation/{DesktopHeader.astro, Footer.astro, MobileNavigation.tsx, MobileDrawer.tsx}`
  - `src/components/catalog/{ExpandedCategoryTemplate.astro, ProductInquiryBanner.astro}`
  - `src/pages/{index.astro, produk/index.astro, produk/plafon-pvc/index.astro}`
  - `src/data/{homepageData.ts, productCatalog.ts, categoryExpansionData.ts}`
- `src/data/homepageData.ts` (`CATEGORY_SHOWCASE` memetakan `PRODUCT_CATEGORIES`) → diimpor oleh `src/components/home/*.astro` dan `src/pages/index.astro`.
- `src/data/productCatalog.ts` (`CATALOG_CATEGORIES` menurunkan `isLiveRoute` dari `PRODUCT_CATEGORIES`, plus `PLAFON_PVC_CATALOG_RECORDS`) → diimpor oleh `src/pages/produk/index.astro` dan `src/pages/produk/plafon-pvc/index.astro`.
- `src/data/categoryExpansionData.ts` (`EXPANDED_CATEGORIES` untuk 6 kategori Phase 4D) → diimpor oleh `src/components/catalog/ExpandedCategoryTemplate.astro` dan `src/pages/produk/[category]/index.astro`.
- `src/types/catalog.ts` → diimpor oleh `productCatalog.ts`, `categoryExpansionData.ts`, `CategoryCard.astro`, `ProductSeriesCard.astro`.

---

## 5. Proposed SSOT Architecture (Phase B)

1. **Tambahkan `src/data/categories.ts` sebagai Single Source of Truth (SSOT) Kategori:**
   - Mendefinisikan `CANONICAL_CATEGORIES` (`as const satisfies readonly CanonicalCategoryRecord[]`) berisi satu kali definisi:
     - `id`, `slug`, `name`, `group`, `groupLabel`, `priority`, `shortDescription` *(satu nama field konsisten)*, `verifiedBrandsNote`, `assetCountInInventory`, `image`, `sourceReferences`
     - Status eksplisit: `routeStatus` (`'active' | 'blocked_by_data'`), `indexability` (`'index' | 'noindex'`)
     - Derived / computed properties atau helper: `href`, `navHref`, `isLiveRoute`, serta literal union type `CategorySlug` & `ExpandedCategorySlug` yang diturunkan otomatis dari `CANONICAL_CATEGORIES` (tanpa menulis ulang union string literal di `categoryExpansionData.ts`).
2. **Konsolidasi Konsumen (Backward Compatible):**
   - `siteConfig.ts` mengimpor `CANONICAL_CATEGORIES` untuk membangun `PRODUCT_CATEGORIES` (tetap diekspor demi kompatibilitas), `MAIN_NAV_ITEMS`, dan `FOOTER_COLUMNS`.
   - `productCatalog.ts` menurunkan `CATALOG_CATEGORIES` langsung dari `CANONICAL_CATEGORIES` + `makeProductWaLink()`, menghilangkan duplikasi `name`, `slug`, `href`, `shortDescription`, maupun `assetCountInInventory`.
   - `categoryExpansionData.ts` menggunakan tipe `ActiveExpandedCategorySlug` turunan dari `CANONICAL_CATEGORIES` serta helper lookup type-safe untuk memvalidasi kecocokan slug.
   - `homepageData.ts` tetap mengonsumsi data kategori tunggal melalui `PRODUCT_CATEGORIES` / `CANONICAL_CATEGORIES`.

---

## 6. Proposed TypeScript Model Changes (Phase C & B)

Penambahan tipe minimal di `src/types/catalog.ts` (dan penyelarasan `ProductCategoryMeta` di `src/types/foundation.ts`) tanpa memecah komponen existing:

```ts
export type CategoryRouteStatus = 'active' | 'blocked_by_data';
export type SeriesPageReadiness = 'ready' | 'not_ready';
export type ProductDetailReadiness = 'ready' | 'not_ready';
export type PageIndexability = 'index' | 'noindex';

export type EntityReadinessTier =
  | 'ready_for_detail'
  | 'ready_for_series'
  | 'category_page_only'
  | 'blocked_by_data';

export interface ProductReadinessState {
  tier: EntityReadinessTier;
  seriesPageReadiness: SeriesPageReadiness;
  productDetailReadiness: ProductDetailReadiness;
  indexability: PageIndexability;
}
```

- `CanonicalCategoryRecord` membawa `routeStatus` (`'active' | 'blocked_by_data'`) dan `indexability` (`'index' | 'noindex'`).
- `CatalogSeriesRecord` mendapat field `readiness: ProductReadinessState` (yang memetakan tepat seluruh klasifikasi Phase 4E: `3` `ready_for_detail`, `8` `ready_for_series`, `category_page_only` untuk sampel/kode belum lengkap, serta registri eksplisit `BLOCKED_PRODUCT_ENTITIES` untuk `gypsum`, `alfafon-wallboard`, `grc`, `pvc-marmer`, `vinyl`, `spc`).
- Disediakan pure helper guard (`isEligibleForDetailRoute()`, `isEligibleForSeriesRoute()`, `assertUniqueCategorySlugs()`) agar `isLiveRoute` kategori tidak pernah dianggap sama dengan kesiapan halaman detail/seri produk.

---

## 7. Potential Backward-Compatibility Risks & Content Trace (Phase D & E)

1. **Trace Klaim `"anti air & tahan rayap"` (`siteConfig.ts#L32`):**
   - Ditemukan di `Hero.jsx#L20,50`, `blogData.js#L143`, serta ikon brosur dua merek saja (`Alfafon 009` dan `Lamiwood 010`).
   - **Belum terverifikasi** secara merata untuk seluruh produk/seri Plafon PVC lain (termasuk kode tak bermerek `AF/IF`, `IKP`, `S-025`) dan tidak ada sertifikasi uji laboratorium yang tercatat.
   - **Tindakan yang diusulkan:** Ganti deskripsi Plafon PVC pada sumber SSOT tunggal menjadi deskripsi faktual netral yang sudah tervalidasi di `productCatalog.ts`: *"Papan plafon polimer berpenampang berongga dengan pilihan motif polos, serat kayu, marmer, dan laminate untuk hunian maupun bangunan komersial."*
2. **Kompatibilitas Ekspor Lama:** Menjaga ekspor `PRODUCT_CATEGORIES`, `CATALOG_CATEGORIES`, `PLAFON_PVC_CATALOG_RECORDS`, `EXPANDED_CATEGORIES`, serta seluruh prop komponen Astro/TSX (`BaseLayout`, `DesktopHeader`, `MobileDrawer`, `Footer`, `CategoryCard`, `ProductSeriesCard`, `ExpandedCategoryTemplate`) tetap utuh agar `0` regresi.
3. **Keputusan Scope Opsional pada Homepage Category CTA (`CategoriesSection.astro`):**
   - Saat ini `CATEGORY_SHOWCASE` di Homepage menautkan tombol ke WhatsApp saja meskipun 7 kategori sudah punya rute aktif `/produk/{slug}/`.
   - **Opsi 1 (Direkomendasikan jika disetujui di Gate 1):** Arahkan tautan utama 7 kategori aktif di `CategoriesSection.astro` ke `/produk/{slug}/` (`Lihat Katalog [Nama] ->`) sambil mempertahankan tautan WhatsApp untuk `Gypsum` dan tombol WhatsApp pada Hero/Banner.
   - **Opsi 2 (Strict Minimal Scope):** Tunda perubahan CTA Homepage ke Phase 4E-E dan biarkan `CategoriesSection.astro` tetap seperti Phase 4B.
   - *Mohon pengguna memilih Opsi 1 atau Opsi 2 saat memberi persetujuan Gate 1.*

---

## 8. Proposed File Modification List

- **Baru:** `src/data/categories.ts` (Canonical SSOT 8 kategori + blocked registry)
- **Modifikasi:**
  - `src/types/foundation.ts` (re-export / sinkron `CategoryRouteStatus` & `ProductCategoryMeta`)
  - `src/types/catalog.ts` (tambah `CanonicalCategoryRecord`, `ProductReadinessState`, guard helpers)
  - `src/data/siteConfig.ts` (konsumsi `CANONICAL_CATEGORIES`, hapus duplikasi teks + hapus `"anti air & tahan rayap"` di `siteConfig.ts#L32`)
  - `src/data/productCatalog.ts` (turunkan `CATALOG_CATEGORIES` dari `CANONICAL_CATEGORIES`, tambahkan `readiness` sesuai klasifikasi Phase 4E pada `PLAFON_PVC_CATALOG_RECORDS`)
  - `src/data/categoryExpansionData.ts` (turunkan union slug dari `CANONICAL_CATEGORIES`, tambahkan `readiness` sesuai klasifikasi Phase 4E pada ke-20 record)
  - *(Opsional hanya jika Opsi 1 disetujui pada Gate 1)*: `src/data/homepageData.ts` & `src/components/home/CategoriesSection.astro`
- **Laporan Baru (Phase G):** `docs/implementation/phase-4e-d/*.md` (13 dokumen)
- **Tidak Dimodifikasi:** `vite.config.js`, `src/App.jsx`, `src/main.jsx`, `server/index.js`, `public/`, `content/`, `astro.config.mjs` (*kecuali ada kebutuhan type check*), URL rute existing, `package.json`, `package-lock.json`.

---

## 9. Proposed Validation Strategy (Phase F)

1. Baseline build sebelum modifikasi (sudah terkonfirmasi lulus di Phase 4E-C: `astro check`, `astro build`, `vite build`, Express `/api/health`).
2. Implementasi perubahan SSOT, TypeScript readiness separation, dan content integrity.
3. Validasi pasca-perubahan:
   - `npm run astro:check` (`0` errors)
   - `npm run astro:build` (`9` rute terbangun, `/produk/gypsum/` tidak ada, `0` detail/series route baru)
   - `npm run build` (`vite build` legacy tetap exit `0`)
   - Script verifikasi SSOT (`0` duplikasi definisi kategori, `0` `"anti air & tahan rayap"` di katalog Astro, `readiness` 100% sesuai Phase 4E, guard blocking teruji)
   - Express `/api/health` (`HTTP 200`, `132` gambar manifest)
   - Uji headless Edge di `npm run astro:preview`: `7` viewport (`320`–`1920 px`), navigasi desktop & mobile, fokus keyboard, `0` error konsol, serta Axe-Core `4.14.1` (`0` pelanggaran).

---

## 10. Rollback and Recovery Strategy

1. Karena perubahan Phase 4A–4E-C belum masuk Git commit, sebelum modifikasi Gate 2 dijalankan kita akan memverifikasi kembali snapshot `Website-backup-phase4a-20261203` serta tidak pernah menjalankan perintah Git destruktif (`reset`, `checkout`, `clean`, `restore`, `stash`).
2. Setiap berkas TypeScript yang diubah (`categories.ts`, `siteConfig.ts`, `productCatalog.ts`, `categoryExpansionData.ts`) mudah dikembalikan secara selektif tanpa menyentuh Vite/Express/assets.
3. Setelah seluruh uji Phase 4E-D lulus, disiapkan **Git Checkpoint Proposal** bertahap (tanpa menjalankan `git add` atau `git commit` sebelum otorisasi terpisah).
