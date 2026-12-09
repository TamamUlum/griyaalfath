# Regression Test Report — Phase 4E-B

---

## 1. Verifikasi Rute Astro Existing (`astro preview`)

| Route | HTTP Status | Axe Violations (Desktop/Mobile) | Regresi Visual / Overflow | Status |
| :--- | :--- | :--- | :--- | :--- |
| `/` (Homepage Phase 4B) | `200` | `0` (`42` pass D / `43` pass M) | `0` overflow, `0` broken images | **PASS** |
| `/produk/` (Catalog Hub) | `200` | `0` (`39` pass D / `40` pass M) | `0` overflow, `0` broken images | **PASS** |
| `/produk/plafon-pvc/` | `200` | `0` (`42` pass D / `43` pass M) | Struktur utuh | **PASS** |
| `/produk/aksesoris-plafon/` | `200` | `0` (`42` pass D / `43` pass M) | Struktur utuh | **PASS** |
| `/produk/wall-panel/` | `200` | `0` (`42` pass D / `43` pass M) | Struktur utuh | **PASS** |
| `/produk/wall-moulding/` | `200` | `0` (`42` pass D / `43` pass M) | Struktur utuh | **PASS** |
| `/produk/wpc/` | `200` | `0` (`42` pass D / `43` pass M) | Struktur utuh | **PASS** |
| `/produk/baja-ringan/` | `200` | `0` (`42` pass D / `43` pass M) | Struktur utuh | **PASS** |
| `/produk/galvalum/` | `200` | `0` (`42` pass D / `43` pass M) | Struktur utuh | **PASS** |
| `/produk/gypsum/` | `404` *(Blocked)* | — | Tidak dibangun sesuai keputusan bisnis | **EXPECTED (BLOCKED)** |

---

## 2. Regresi Legacy Sistem (`Vite`, `Express`, `public/`)

- **`public/sitemap.xml` & `public/robots.txt`:** Tidak diubah; build Vite `npm run build` (`./dist`) tetap lulus tanpa error.
- **Express 5 (`server/index.js`):** Endpoint `/api/health` tetap merespons `HTTP 200` dengan `totalImages: 132`.
- **Console & Runtime JS:** `0` console warning/error dan `0` JS exception pada seluruh rangkaian pengujian `astro preview`.
