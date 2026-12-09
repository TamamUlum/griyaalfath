# Performance Report (Static Output & Local Lab) — Phase 4D

**Sumber Pengukuran:** Build output `dist-astro/` (`validate-data-4d.mjs`) dan runtime `PerformanceObserver` / `performance.getEntriesByType` pada server statis lokal melalui Microsoft Edge Headless (`1280×800`).

---

## 1. Jejak JavaScript, HTML & Aset per Rute Baru

| Kategori | Ukuran HTML (`dist-astro`) | Script Klien Terunduh di Desktop (`loadedScriptsOnDesktop`) | Bundle JS Baru Phase 4D | Jumlah Simpul DOM (`domNodes`) | FCP Lab Lokal (ms) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/produk/aksesoris-plafon/` | `40,32 KB` | **0** (`0 KB`) | `0 KB` | `417` | `108 ms` |
| `/produk/wall-panel/` | `38,31 KB` | **0** (`0 KB`) | `0 KB` | `395` | `116 ms` |
| `/produk/wall-moulding/` | `38,05 KB` | **0** (`0 KB`) | `0 KB` | `393` | `152 ms` |
| `/produk/wpc/` | `37,69 KB` | **0** (`0 KB`) | `0 KB` | `393` | `168 ms` |
| `/produk/baja-ringan/` | `40,82 KB` | **0** (`0 KB`) | `0 KB` | `417` | `108 ms` |
| `/produk/galvalum/` | `37,93 KB` | **0** (`0 KB`) | `0 KB` | `390` | `124 ms` |

> **Catatan Arsitektur JS:** Satu-satunya berkas JS di `dist-astro/_astro/` tetap hanya 3 bundel milik island navigasi mobile Phase 4A (`client.CCbQiJka.js`, `MobileNavigation.CGVip-n1.js`, `react-dom.BnFAXzmi.js`) yang terhidrasi kondisional lewat `client:media="(max-width: 1023px)"`. Di desktop (`>= 1024px`), ke-6 halaman kategori berjalan dengan **0 KB JavaScript**.

---

## 2. Optimasi Gambar & Stabilitas Tata Letak (Anti-CLS)

- Seluruh gambar katalog menggunakan format **WebP teroptimasi** dengan atribut `srcset` (`640w`, `960w`, `1280w`, `1920w` sesuai berkas aktual di `public/assets/images/`) serta `sizes` responsif.
- Setiap elemen `<img>` memiliki dimensi `width` dan `height` eksplisit sesuai dimensi nyata berkas varian `640w` (diverifikasi terhadap manifest & header VP8/VP8X), plus `loading="lazy"` dan `decoding="async"` pada kartu daftar produk untuk menjaga muat awal tetap ringan.

---

## 3. Batasan Pengukuran (`NOT TESTED`)

- Metrik **Core Web Vitals Produksi** (`LCP`, `INP`, `CLS` lapangan melalui CrUX / PageSpeed Insights pada jaringan seluler nyata di shared hosting) berstatus **`NOT TESTED`** hingga website diunggah ke server produksi `https://griyaalfath.com`.
