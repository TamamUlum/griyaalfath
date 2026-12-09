# PERFORMANCE REPORT — PHASE 4B

**Prinsip Pelaporan:** Hasil di bawah memisahkan dengan tegas **pengukuran lab lokal** pada Edge headless via HTTP `127.0.0.1` dari **performa lapangan (`CrUX` / real users)** yang belum tersedia sebelum deploy produksi.

---

## 1. Ukuran Artefak Build (`dist-astro/`)

| Aset Output | Ukuran (Bytes / KB) | Keterangan |
| --- | --- | --- |
| `dist-astro/index.html` | `48.053 B` (~`46.9 KB`) | HTML statis penuh termasuk inline mega menu script & JSON-LD |
| `dist-astro/_astro/index.B_CbsGuU.css` | `29.717 B` (~`29.0 KB`) | Gabungan seluruh token CSS, base, bento, components, homepage CSS, & `@fontsource` declarations |
| External Script JS pada Desktop (`>= 1024px`) | **`0 KB`** (`loadedScriptsOnDesktop: []`) | `MobileNavigation.tsx` memakai `client:media="(max-width: 1023px)"` |
| React Island Bundle (Mobile Only `< 1024px`) | `MobileNavigation.*.js` (`7.513 B`) + `react-dom.*.js` (`11.703 B`) + `client.*.js` (`208.541 B`) | Terpisah dan hanya diunduh di mobile/tablet |
| Font Lokal (`@fontsource` Latin) | `14` berkas `.woff2`/`.woff` | Self-hosted lokal; nol request DNS/CDN Google Fonts |
| Gambar Halaman Homepage (`13` elemen) | WebP + `srcset` (`640w`–`1920w`) | Hero image `loading="eager" fetchpriority="high"`; gambar di bawah lipatan `loading="lazy"` |

---

## 2. Pengukuran Lab Browser Lokal (`1280x800` over `127.0.0.1`)

- **DOM Nodes Total:** `485` node (ringan & jauh di bawah ambang peringatan bloat).
- **Navigation Timing (`PerformanceNavigationTiming`):**
  - `domInteractive`: `55 ms`
  - `domContentLoaded`: `55 ms`
  - `loadComplete`: `176 ms`
  - `htmlTransferBytes`: `48.352 bytes`
- **First Contentful Paint (`paint` entry):** `116 ms`
- **Resource Count awal:** `12` request jaringan pada initial viewport desktop (`0` external script JS).
- **Keterbatasan Lab Lokal:** Latensi jaringan loopback `127.0.0.1` bukan representasi RTT jaringan seluler 4G pengguna akhir.

---

## 3. Production Field Core Web Vitals (CrUX / Real-User)

| Metrik Target | Target Lapangan | Status Phase 4B |
| --- | --- | --- |
| LCP | `<= 2.5 s` | **NOT TESTED** *(belum ada deployment live / traffic produksi pada `https://griyaalfath.com`)* |
| INP | `<= 200 ms` | **NOT TESTED** *(belum ada traffic produksi)* |
| CLS | `<= 0.1` | **NOT TESTED** di lapangan *(dimensi intrinsik `width`/`height` terpasang pada `13/13` gambar untuk pencegahan CLS)* |
