# FILE CHANGELOG — PHASE 4B

**Git Baseline Commit:** `b6f0c16` (tidak ada auto-commit dilakukan pada Phase 4B)
**Snapshot Backup Eksternal:** `E:\Alfath Plafon PVC Solo\Draft Web\Website-backup-phase4a-20261203`

---

## 1. File Baru (Added in Phase 4B)

### Data & Gaya Homepage
- `src/data/homepageData.ts` — Sumber data homepage terstruktur & terketik strict TypeScript (`HERO_DATA`, `VALUE_PILLARS`, `CATEGORY_SHOWCASE`, `SERIES_HIGHLIGHTS`, `INSTALLATION_SUPPORT_DATA`, `GALLERY_PHOTOS`, `FAQ_ITEMS`, `FINAL_CTA_DATA`, `HOMEPAGE_META`).
- `src/styles/homepage.css` — Gaya visual komposisi homepage (Hero architectural frame, value strip, flagship category split, 4-kolom series product grid, installation editorial split, bento gallery mosaic, native `<details>` FAQ).

### Komponen Homepage (`src/components/home/*.astro`)
- `src/components/home/HeroSection.astro`
- `src/components/home/ValueStripSection.astro`
- `src/components/home/CategoriesSection.astro`
- `src/components/home/SeriesHighlightSection.astro`
- `src/components/home/InstallationSupportSection.astro`
- `src/components/home/VisualGallerySection.astro`
- `src/components/home/FaqSection.astro`
- `src/components/home/ConsultationCtaSection.astro`

### Dokumentasi & Bukti Verifikasi (`docs/implementation/phase-4b/`)
- 13 file laporan (`PHASE_4B_PREIMPLEMENTATION_REPORT.md` hingga `KNOWN_ISSUES.md`)
- `browser-and-axe-results.json`
- `screenshots/` (`viewport-320x640.png`, `360x800`, `390x844`, `768x1024`, `1024x768`, `1280x800`, `1920x1080`, `interaction-megamenu-1280x800.png`, `interaction-mobiledrawer-390x844.png`)

---

## 2. File Dimodifikasi (Modified in Phase 4B)

- `package.json` & `package-lock.json` — Menambahkan `axe-core@4.14.1` pada `devDependencies` (`--save-dev --save-exact`); tidak menyentuh `dependencies` produksi maupun script existing.
- `src/layouts/BaseLayout.astro` — Menambahkan prop opsional `ogImage`, tag `<meta property="og:image">`, dan metadata `<meta name="twitter:card">`.
- `src/components/navigation/DesktopHeader.astro` — Mengganti `aria-label` pada `.ga-brand` menjadi `<span class="sr-only"> — Beranda</span>` agar lolos WCAG 2.5.3 `label-content-name-mismatch`.
- `src/styles/components.css` — Memperbarui `.ga-badge` agar membungkus teks rapi pada layar sempit (`max-width: 100%; white-space: normal`) dan memperjelas kontras `.ga-badge--dark-gold` menjadi `#EBD1A7` untuk lolos `>= 4.5:1`.
- `src/pages/index.astro` — Mengganti halaman demonstrasi Phase 4A dengan implementasi Homepage lengkap 8 section + JSON-LD terstruktur.

---

## 3. Aset Legacy Tidak Tersentuh (Untouched)

- `src/App.jsx`, `src/main.jsx`, `src/components/*.jsx`, `src/data/blogData.js`, `src/index.css`, `vite.config.js`
- `server/index.js`
- `content/articles/` (`100` berkas)
- `public/assets/` (`534` berkas)
- `scripts/compile-all-100-articles.mjs`
