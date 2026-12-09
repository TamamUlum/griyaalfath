# FILE CHANGELOG — PHASE 4A

**Baseline Git Commit:** `b6f0c16` (`chore: baseline before Phase 4A Astro foundation`)
**Snapshot Backup Eksternal:** `E:\Alfath Plafon PVC Solo\Draft Web\Website-backup-phase4a-20261203`

---

## 1. File Baru (Added)

### Konfigurasi Root & TypeScript
- `.gitignore` — Mengecualikan `node_modules/`, `dist/`, `dist-astro/`, `.astro/`, `.env*`, file kunci/sertifikat (`*.pem`, `*.key`, `*.p12`), dan log sistem.
- `astro.config.mjs` — Konfigurasi Astro `output: 'static'`, `site: 'https://griyaalfath.com'`, `outDir: './dist-astro'`, `@astrojs/react` (`include: ['**/*.tsx']`), serta isolasi `noExternal: ['cookie']` untuk environment `prerender`/`ssr`.
- `tsconfig.json` — Konfigurasi TypeScript `strict: true` berbasis `astro/tsconfigs/strict`, mengecualikan berkas legacy Vite `.jsx`/`blogData.js` dan folder build.

### Arsitektur CSS (`src/styles/`)
- `src/styles/tokens.css` — Token warna terkalibrasi WCAG 2.2 AA, tipografi fluid `clamp()`, skala spasi, radius, bayangan, container, Bento gap, z-index, dan durasi transisi.
- `src/styles/base.css` — Reset modern (`border-box`, `overflow-x: clip`), hirarki heading dasar, `:focus-visible`, `.skip-link`, dan aturan `prefers-reduced-motion`.
- `src/styles/bento.css` — Sistem grid 12/6/1 kolom (`.ga-bento`, `.ga-bento-categories`), aturan `min-width: 0`, dan container/section responsif.
- `src/styles/components.css` — Gaya komponen fondasi (`.ga-card`, `.ga-btn`, `.ga-cta-group`, `.ga-icon-btn`, `.ga-badge`, `.ga-breadcrumb`), `DesktopHeader` + MegaMenu, React `MobileDrawer` portal, serta `Footer`.
- `src/styles/utilities.css` — Kelas bantu aksesibilitas (`.sr-only`) dan tipografi/layout utilitas (`.ga-measure`, `.ga-eyebrow`, `.ga-break-code`, `.ga-flex-between`).

### Tipe, Data & Layout
- `src/types/foundation.ts` — Kontrak TypeScript (`BentoSpan`, `SurfaceVariant`, `ButtonVariant`, `NavItem`, `ProductCategoryMeta`, `BreadcrumbItem`).
- `src/data/siteConfig.ts` — Data terverifikasi (`griyaalfath.com`, `HQ Delanggu`, `0821-5724-9454`), 8 kategori resmi dari `PRODUCT_TAXONOMY.md`, dan struktur menu/footer.
- `src/layouts/BaseLayout.astro` — Shell dokumen `<html lang="id">`, self-hosted Fontsource Latin weights, SEO/canonical metadata, skip-link, header, main slot, dan footer.

### Komponen Fondasi (`src/components/foundation/`)
- `Container.astro`
- `Section.astro`
- `Stack.astro`
- `Grid.astro`
- `BentoCard.astro`
- `Button.astro`
- `IconButton.astro`
- `Badge.astro`
- `Typography.astro`
- `Breadcrumb.astro`

### Komponen Navigasi (`src/components/navigation/`)
- `DesktopHeader.astro` — Header desktop sticky dengan MegaMenu interaktif aksesibel keyboard/Escape.
- `MobileNavigation.tsx` — Trigger CTA WhatsApp + tombol drawer mobile yang hanya terhidrasi pada `max-width: 1023px`.
- `MobileDrawer.tsx` — React 19 Portal modal drawer (`document.body`) dengan focus trap `Tab`, tombol `Escape`, pengembalian fokus, dan kunci scroll body.
- `Footer.astro` — Footer 4 kolom dengan positioning material-first dan data terverifikasi.

### Halaman Fondasi
- `src/pages/index.astro` — Halaman verifikasi fondasi (Hero Bento 7+5, Trust Strip 4+4+4, 8-Category Bento Matrix, dan banner CTA layanan pendukung).

### Laporan & Bukti Verifikasi (`docs/implementation/phase-4a/`)
- 9 dokumen laporan Phase 4A (`*.md`)
- `browser-verification-results.txt`
- 9 berkas PNG di `docs/implementation/phase-4a/screenshots/`

---

## 2. File Dimodifikasi (Modified)

- `package.json`:
  - Ditambahkan `dependencies`: `astro@7.4.14`, `@astrojs/react@7.1.9`, `@fontsource/inter@5.3.0`, `@fontsource/plus-jakarta-sans@5.3.0`.
  - Ditambahkan `devDependencies`: `@astrojs/check@0.9.12`, `@types/react@19.3.0`, `@types/react-dom@19.3.0`, `typescript@5.9.3`.
  - Ditambahkan script terpisah (`astro:dev`, `astro:build`, `astro:preview`, `astro:check`, `typecheck`) tanpa mengubah script Vite/Express existing.
- `package-lock.json` — Diperbarui oleh `npm install` (lockfile sinkron).

---

## 3. Aset Legacy Dipertahankan Utuh (Untouched)

- `src/App.jsx`, `src/main.jsx`, `src/components/*.jsx`, `src/data/blogData.js`
- `vite.config.js`, `index.html`, `blog-page/index.html`
- `server/index.js`
- `content/articles/` (`100` berkas artikel terverifikasi utuh)
- `public/assets/` (`534` berkas gambar & manifest terverifikasi utuh)
- `scripts/compile-all-100-articles.mjs`
