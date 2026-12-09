# Regression Test Report (Astro Preview, 7 Viewport & Axe-Core) — Phase 4E-D

**Alat Uji:** `npm run astro:preview` (port sementara `4324`), Microsoft Edge Headless (`320`–`1920 px`), dan `axe-core@4.14.1`.  
**Data Mentah:** [browser-and-axe-results.json](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/docs/implementation/phase-4e-d/browser-and-axe-results.json)

---

## 1. Status HTTP & Responsif per Rute

| Route | HTTP (`astro preview`) | Axe Desktop (`1280×800`) | Axe Mobile (`390×844`) | Status |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `200` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | **PASS** |
| `/produk/` | `200` | `39` pass / **`0` pelanggaran** | `40` pass / **`0` pelanggaran** | **PASS** |
| `/produk/plafon-pvc/` | `200` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | **PASS** |
| `/produk/aksesoris-plafon/` | `200` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | **PASS** |
| `/produk/wall-panel/` | `200` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | **PASS** |
| `/produk/wall-moulding/` | `200` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | **PASS** |
| `/produk/wpc/` | `200` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | **PASS** |
| `/produk/baja-ringan/` | `200` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | **PASS** |
| `/produk/galvalum/` | `200` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | **PASS** |
| `/produk/gypsum/` | `404` *(Blocked)* | — | — | **EXPECTED (BLOCKED)** |

---

## 2. Catatan Temuan & Perbaikan Kontras Selama QA

- Pada run Axe awal setelah Opsi 1 diterapkan, `.ga-cat-link--muted` (`var(--color-whatsapp)` = `#15803D`) pada kartu highlight beige Plafon PVC di `/` melaporkan 1 pelanggaran `color-contrast` di Desktop dan Mobile.
- Nilai diubah ke token WCAG AA existing `--color-whatsapp-hover` (`#166534`) di `src/styles/homepage.css`, lalu diuji ulang: **`axeViolationsTotal: 0`** di seluruh **18** pemindaian!
- Pada `/` dan `/produk/` di semua **7 viewport (`320`, `360`, `390`, `768`, `1024`, `1280`, `1920 px`)**: `0` horizontal overflow, `0` gambar rusak, tinggi minimum tombol/tautan `44 px`, `0` console errors, `0` JS exceptions, serta keyboard Tab (`skip-link`), MegaMenu, dan MobileDrawer (`Escape` close) berfungsi normal.
