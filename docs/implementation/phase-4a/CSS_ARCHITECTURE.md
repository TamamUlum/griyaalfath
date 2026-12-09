# CSS ARCHITECTURE — PHASE 4A

## 1. Struktur Layer CSS (`src/styles/`)

Seluruh CSS dimuat terurut secara deterministik dari `src/layouts/BaseLayout.astro` dan dibundel menjadi satu stylesheet statis teroptimasi (`dist-astro/_astro/index.*.css`, `23.403 bytes`):

1. **`tokens.css`** — Deklarasi `:root` CSS Custom Properties (warna, tipografi fluid, spasi, radius, bayangan, layout breakpoints, z-index, durasi transisi).
2. **`base.css`** — Box-sizing reset, `overflow-x: clip` (mencegah scroll horizontal tanpa mematahkan `position: sticky`), tipografi dasar, aturan aksesibilitas `:focus-visible`, `.skip-link`, dan `@media (prefers-reduced-motion: reduce)`.
3. **`bento.css`** — Layout `.ga-container` (maksimal `1280px`), `.ga-section`, `.ga-stack`, grid generic `.ga-grid`, sistem `.ga-bento` (`1` / `6` / `12` kolom), serta matriks 8 kategori `.ga-bento-categories`.
4. **`components.css`** — Gaya komponen fondasi (`.ga-card`, `.ga-btn`, `.ga-cta-group`, `.ga-icon-btn`, `.ga-badge`, `.ga-breadcrumb`), `.ga-header` responsif (`320px`, `430px`, `1024px`, `1240px`), `.ga-mega-panel`, `.ga-drawer`, dan `.ga-footer`.
5. **`utilities.css`** — Kelas bantu `.sr-only`, `.ga-measure` (`68ch`), `.ga-break-code`, `.ga-eyebrow`, `.ga-flex-between`.

---

## 2. Self-Hosted Webfonts (`@fontsource`)

Daripada bergantung pada request eksternal Google Fonts, Phase 4A memuat subset Latin saja langsung dari paket NPM lokal sehingga nol request DNS/CDN eksternal terjadi saat runtime:
- `@fontsource/plus-jakarta-sans`: `latin-600.css`, `latin-700.css`, `latin-800.css`
- `@fontsource/inter`: `latin-400.css`, `latin-500.css`, `latin-600.css`, `latin-700.css`

Di folder hasil build `dist-astro/_astro/`, seluruh berkas `.woff2` (`11.9 KB`–`24.4 KB` per bobot) dan fallback `.woff` ikut disalin lokal dengan aturan `font-display: swap`.

---

## 3. Strategi Bento Grid Tanpa Celah (*Gapless Responsive Matrix*)

Untuk 8 kategori material aktif (`Plafon PVC`, `Aksesoris Plafon`, `Wall Panel`, `Wall Moulding`, `WPC`, `Gypsum`, `Baja Ringan`, `Galvalum`):
- **Mobile (`< 768px`):** `1` kolom (`repeat(1, minmax(0, 1fr))`), semua kartu menumpuk vertikal dengan lebar penuh container.
- **Tablet (`768px–1023px`):** `6` kolom — Kartu 1 (`Plafon PVC`) span `6`, Kartu 2–7 membentuk 3 baris pasangan simetris `3+3`, Kartu 8 (`Galvalum`) span `6` sehingga tidak meninggalkan celah kosong.
- **Desktop (`>= 1024px`):** `12` kolom — Baris 1 `6+3+3`, Baris 2 `4+4+4`, Baris 3 `6+6`.

Setiap child grid memiliki `min-width: 0` sehingga konten panjang atau kode SKU tidak dapat melebarkan kolom melewati viewport.
