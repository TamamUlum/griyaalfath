# PERFORMANCE REPORT — PHASE 4C

**Prinsip Pelaporan:** Metrik lab lokal melalui Edge headless via `127.0.0.1` dipisahkan tegas dari data field pengguna nyata (`CrUX` / produksi) yang berstatus `NOT TESTED`.

---

## 1. Ukuran Artefak Build Statis (`dist-astro/`)

| File / Aset | Ukuran Terukur | Keterangan |
| --- | --- | --- |
| `dist-astro/produk/index.html` | `36.206 bytes` (~`35.4 KB`) | HTML penuh `/produk/` |
| `dist-astro/produk/plafon-pvc/index.html` | `47.257 bytes` (~`46.1 KB`) | HTML penuh `/produk/plafon-pvc/` |
| `dist-astro/_astro/BaseLayout.COdjlnmY.css` | `23.385 bytes` | Token, reset, bento, navigation & footer CSS bersama |
| `dist-astro/_astro/productCatalog.DXlAVQJA.css` | `6.917 bytes` | CSS khusus katalog Phase 4C |
| External JS di Desktop (`>= 1024px`) | **`0 KB`** (`loadedScriptsOnDesktop: []`) | `0` hidrasi React ekstra di desktop maupun pada kartu/accordion katalog |
| Gambar Katalog | WebP + `srcset` + `loading="lazy"` + dimensi eksplisit | Menghindari eager fetch di bawah lipatan & mencegah CLS |

---

## 2. Pengukuran Lab Browser Lokal (`1280x800` over `127.0.0.1`)

| Rute | `domNodes` | `domInteractive` | `loadComplete` | `fcpMs` | Status Lab |
| --- | --- | --- | --- | --- | --- |
| `/produk/` | `368` | `70 ms` | `161 ms` | `124 ms` | **PASS** (Lab lokal) |
| `/produk/plafon-pvc/` | `470` | `72 ms` | `192 ms` | `148 ms` | **PASS** (Lab lokal) |

---

## 3. Production Field Core Web Vitals

| Metrik | Status Phase 4C | Keterangan |
| --- | --- | --- |
| Field LCP / INP / CLS (`CrUX`) | **NOT TESTED** | Belum ada deploy produksi pada `https://griyaalfath.com` |
