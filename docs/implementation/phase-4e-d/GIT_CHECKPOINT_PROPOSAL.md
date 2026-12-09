# FINAL GIT CHECKPOINT PROPOSAL — Menunggu Otorisasi Terpisah

**PERHATIAN:** Dokumen ini adalah rancangan rencana *staging* dan commit Git saja. **Belum ada** `git add` maupun `git commit` yang dijalankan. Commit tidak boleh dilakukan tanpa persetujuan eksplisit pengguna.

---

## 1. Status Repositori Saat Ini
- **Branch:** `master`
- **HEAD Saat Ini:** `b6f0c160729c56b2c16c8536493d1553cdc61516` (`chore: baseline before Phase 4A Astro foundation`)
- **Modified Tracked Files:** `package.json`, `package-lock.json`
- **Untracked Files / Folders:**
  - `astro.config.mjs`, `tsconfig.json`
  - `src/styles/`, `src/types/`, `src/layouts/`, `src/components/{foundation,home,catalog,navigation}/`
  - `src/data/{categories,siteConfig,homepageData,productCatalog,categoryExpansionData}.ts`
  - `src/pages/{index.astro,produk/index.astro,produk/plafon-pvc/index.astro,produk/[category]/index.astro}`
  - `docs/implementation/{phase-4a,phase-4b,phase-4c,phase-4d,phase-4e,phase-4e-b,phase-4e-c,phase-4e-d}/`
- **Excluded (Dijaga oleh `.gitignore` — JANGAN di-stage paksa):** `node_modules/`, `dist/`, `dist-astro/`, `.astro/`, `.env*`, file sementara di folder scratch luar workspace.

---

## 2. Urutan Commit Bertahap yang Direkomendasikan (Atomic Checkpoints)

> *Catatan: Karena file Phase 4A–4E-D saling berinteraksi erat (terutama `siteConfig.ts` & `BaseLayout.astro` yang sudah disinkronkan di 4E-B/4E-D), pengelompokan aman di bawah menjaga setiap commit tetap konsisten secara dependensi atau dapat digabung sebagai 2 commit logis bila ingin menjaga setiap commit hijau saat `astro check`:*

### Commit 1 — Dependencies & Konfigurasi Astro Foundation
- **Files to Stage:** `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`
- **Proposed Commit Message:** `chore(astro): add Astro 7, React integration, Fontsource, TypeScript, and sitemap build hook`

### Commit 2 — Frontend Foundation, SSOT Catalog Architecture, Homepage & 7 Active Categories
- **Files to Stage:** `src/types/`, `src/styles/`, `src/layouts/`, `src/data/categories.ts`, `src/data/siteConfig.ts`, `src/data/homepageData.ts`, `src/data/productCatalog.ts`, `src/data/categoryExpansionData.ts`, `src/components/foundation/`, `src/components/navigation/`, `src/components/home/`, `src/components/catalog/`, `src/pages/`
- **Proposed Commit Message:** `feat(astro): implement foundation, homepage, SSOT category catalog, and 7 active category routes (Phase 4A-4E-D)`
- *(Catatan: Pengelompokan seluruh kode `src/` baru dalam 1 commit aplikasi memastikan tidak ada broken import di commit perantara dan `astro check` + `astro build` langsung lulus di commit tersebut).*

### Commit 3 — Implementation & Audit Documentation (Phase 4A – 4E-D)
- **Files to Stage:** `docs/implementation/`
- **Proposed Commit Message:** `docs(audit): record Phase 4A through Phase 4E-D implementation, SEO, a11y, and verification reports`

---

## 3. Bukti Kesiapan Backup & Regresi Sebelum Commit
- Backup snapshot pra-Astro terverifikasi: `E:\Alfath Plafon PVC Solo\Draft Web\Website-backup-phase4a-20261203`.
- `astro check` (`39 files`: `0` error), `astro build` (`9` HTML), `vite build` (`dist/`), Express `/api/health` (`HTTP 200`), serta `18` pemindaian Axe-Core (`0` violations) seluruhnya berstatus **PASS** pada working tree saat ini.
