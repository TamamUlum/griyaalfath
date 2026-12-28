# PRE-IMPLEMENTATION BASELINE — PHASE 4E-E (GATE 1)

**Tanggal Audit:** 2026-12-09  
**Workspace:** `E:\Alfath Plafon PVC Solo\Draft Web\Website`  
**Mode:** READ-ONLY / GATE 1 (tanpa perubahan source code, konfigurasi, model data, aset, URL, atau Git commit baru)  
**Domain Kanonis Produksi:** `https://griyaalfath.com`  
**Domain Legacy (khusus Vite `dist/` & sumber migrasi terpisah):** `https://plafonpvcsolo.com`

---

## 1. Git Baseline & Status Working Tree Pasca-Checkpoint Phase 4E-D

Seluruh pekerjaan Phase 4A sampai Phase 4E-D telah diamankan melalui 3 commit atomik resmi di cabang `master` sesuai otorisasi Phase 4E-D:

| Urutan | Commit Hash (Full) | Short | Jumlah File | Commit Message |
| :--- | :--- | :--- | :--- | :--- |
| Baseline awal | `b6f0c160729c56b2c16c8536493d1553cdc61516` | `b6f0c16` | — | `chore: baseline before Phase 4A Astro foundation` |
| Commit 1 | `7c1a11a765b0d151475bc4c0141ed7e6c17f9842` | `7c1a11a` | `4` (`4170+ / 490-`) | `chore(astro): add Astro 7, React integration, Fontsource, TypeScript, and sitemap build hook` |
| Commit 2 | `30a26a58185761f824f733d33b79cadcb777e75b` | `30a26a5` | `45` (`8402+`) | `feat(astro): implement foundation, homepage, SSOT category catalog, and 7 active category routes (Phase 4A-4E-D)` |
| Commit 3 (HEAD) | `3f4b283168bbbbac6ac8f31e0f0a9fd2204072c2` | `3f4b283` | `132` | `docs(audit): record Phase 4A through Phase 4E-D implementation, SEO, a11y, and verification reports` |

- **Current Branch:** `master`
- **Current HEAD:** `3f4b283168bbbbac6ac8f31e0f0a9fd2204072c2`
- **Snapshot Backup Terverifikasi:** `E:\Alfath Plafon PVC Solo\Draft Web\Website-backup-phase4a-20261203`
- **Status Working Tree Pasca-Checkpoint & Temuan Non-Scope Terbaru:**
  - Tepat setelah Commit 3 selesai dan diverifikasi melalui `task-2654` (`astro:check`, `astro:build`, `vite build` seluruhnya exit code `0`), working tree tercatat bersih dan ketiga build lulus.
  - Pada pemeriksaan akhir `git status --short` di Gate 1 (setelah probe `astro dev`), terdeteksi perubahan di luar ruang lingkup Phase 4E-E: `D blog-page/index.html` dan untracked `?? blog/` (`blog/index.html`, timestamp folder `18-Oct-26`), selain folder laporan baru `?? docs/implementation/phase-4e-e/`. Perubahan `blog-page/` -> `blog/` **tidak disentuh** (sesuai larangan menyentuh perubahan non-scope dan larangan `git checkout`/`restore`), dan dicatat sebagai risiko bagi `vite build` (`vite.config.js#L19` masih merujuk `blog-page/index.html`).

---

## 2. Verifikasi Build Pasca-Checkpoint Phase 4E-D

Verifikasi dilakukan langsung setelah Commit 3 (`task-2654`, exit code `0`):

| Pemeriksaan | Perintah | Hasil Observasi |
| :--- | :--- | :--- |
| Type checking & Astro check | `npm run astro:check` | **PASS** — `39 files`: `0 errors`, `0 warnings`, `0 hints` |
| Astro static production build | `npm run astro:build` | **PASS** — `9 page(s)` dibangun dalam `7.19s` ke `dist-astro/` |
| Legacy Vite production build | `npm run build` | **PASS** — Vite `8.4.1`, `1919 modules`, selesai `3.36s` ke `dist/` (`main-DsAJQZZq.js` `1,154.88 kB`) |

---

## 3. Inventaris Rute Statis Astro Aktual (`dist-astro/`)

Saat Gate 1 dimulai, terdapat tepat **9 halaman HTML** di `dist-astro/`:

1. `/` (`dist-astro/index.html`) — Homepage
2. `/produk/` (`dist-astro/produk/index.html`) — Catalog Hub (8 kategori dalam grid; Gypsum tampil sebagai konsultasi WA tanpa tautan rute)
3. `/produk/plafon-pvc/` (`dist-astro/produk/plafon-pvc/index.html`) — Pilot Category Phase 4C
4. `/produk/aksesoris-plafon/` (`dist-astro/produk/aksesoris-plafon/index.html`) — Phase 4D
5. `/produk/wall-panel/` (`dist-astro/produk/wall-panel/index.html`) — Phase 4D
6. `/produk/wall-moulding/` (`dist-astro/produk/wall-moulding/index.html`) — Phase 4D
7. `/produk/wpc/` (`dist-astro/produk/wpc/index.html`) — Phase 4D
8. `/produk/baja-ringan/` (`dist-astro/produk/baja-ringan/index.html`) — Phase 4D
9. `/produk/galvalum/` (`dist-astro/produk/galvalum/index.html`) — Phase 4D

**Rute yang Sengaja Tidak Dibangun / Diblokir:**
- `/produk/gypsum/` — tetap `blocked_by_data` (`indexability: 'noindex'`, `routeStatus: 'blocked_by_data'`)
- `/brand/` — tidak dibuat; navigasi mengarah ke `/produk/#seri-terdata`
- Halaman *Series Detail* (8 kandidat) dan *Product Detail* (3 kandidat) — bukan ruang lingkup Phase 4E-E (dipersiapkan ke Phase 4F setelah bukti & fondasi SEO bersih)

---

## 4. Arsitektur SEO & Data Aktual Sebelum Perubahan

| Lapisan | Berkas Utama | Kondisi Saat Ini |
| :--- | :--- | :--- |
| Konfigurasi Astro & Sitemap Hook | `astro.config.mjs` | `site: 'https://griyaalfath.com'`, `trailingSlash: 'ignore'`, hook `astro:build:done` hanya mengecualikan `!route.includes('gypsum')`, tidak memfilter `noindex` dari HTML, dan tidak men-serve sitemap/robots dinamis saat `astro dev`. |
| Layout Global & Metadata | `src/layouts/BaseLayout.astro` | Mengeluarkan `<title>`, `description`, `robots`, `canonical`, Open Graph, dan Twitter Card. Belum memancarkan `Organization` & `WebSite` JSON-LD global. |
| Single Source of Truth Kategori | `src/data/categories.ts`, `src/types/catalog.ts`, `src/data/siteConfig.ts` | Memisahkan `routeStatus`, `indexability` (`PageIndexability`), `isLiveRoute`, `navigationVisible`. Digunakan bersama oleh `siteConfig.ts` dan `productCatalog.ts`. |
| Schema Halaman | `src/pages/index.astro`, `src/pages/produk/index.astro`, `src/pages/produk/plafon-pvc/index.astro`, `src/components/catalog/ExpandedCategoryTemplate.astro` | JSON-LD valid secara sintaksis (`0` harga/stok/rating palsu). `Organization`/`WebSite` hanya ada di `/`; `CollectionPage` belum menautkan `mainEntity` ke `ItemList`; `/produk/` menyertakan `Gypsum` tanpa `url` di `ItemList`. |
| Legacy Vite Static Public Files | `public/sitemap.xml` (615 baris), `public/robots.txt` (4 baris) | Dipertahankan untuk aplikasi Vite `dist/` di `plafonpvcsolo.com`, namun ikut tersaji saat `astro dev`. |
