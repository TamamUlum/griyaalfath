# Build & Runtime Verification Report — Phase 4E-C

**Tanggal Uji:** 2026-12-09  
**Lingkungan:** Windows, Node.js `v24.20.0`, Astro `7.4.14`, Vite `8.4.1`, Express `5.2.1`.  
**Catatan Non-Interference:** Tidak ada server pengguna yang berjalan sebelum pengujian (`Get-NetTCPConnection` port `4321, 4322, 4323, 5000, 5173` kosong); preview dijalankan sementara di port `4323` lalu dimatikan kembali setelah pengambilan status.

---

## 1. Ringkasan Eksekusi Pengujian Aktual

| Pengujian | Perintah / Target | Exit Code | Bukti Observasi Aktual |
| :--- | :--- | :--- | :--- |
| **`astro check`** | `$env:ASTRO_TELEMETRY_DISABLED="1"; npm run astro:check` | `0` | `Result (38 files): 0 errors, 0 warnings, 0 hints` |
| **`astro build`** | `$env:ASTRO_TELEMETRY_DISABLED="1"; npm run astro:build` | `0` | `output: "static"` ke `dist-astro\`, `9 page(s) built in 5.21s` |
| **`vite build` (Legacy)** | `npm run build` | `0` | `dist/blog-page/index.html` (`1.78 kB`), `dist/index.html` (`6.34 kB`), `main.js` (`1,154.88 kB`) dalam `2.88s` |
| **Manifest Gambar** | `public/assets/manifest.json` | `0` | `MANIFEST_IMAGES: 132`, `TOTAL_FIELD: 132` (utuh `100%`) |
| **Express API Health** | `node server/index.js` -> `GET http://127.0.0.1:5000/api/health` | `0` | `EXPRESS_STATUS:200`, `{"status":"ok","service":"Plafon PVC Solo API","totalImages":132}` |
| **`astro preview` Live Probe** | `astro preview --port 4323 --host 127.0.0.1` | `0` | Seluruh `9` rute HTML + `/sitemap.xml` + `/robots.txt` mengembalikan **HTTP `200`**; `/produk/gypsum/` mengembalikan **HTTP `404`** |
| **HTML/SEO/JSON-LD Static Audit** | `node scratch/audit-4ec.mjs` terhadap `dist-astro/` | `0` | `uniqueTitlesCount: 9/9`, `0` JSON parse error, `0` forbidden Schema.org keys, `0` kemunculan `plafonpvcsolo.com` di HTML Astro |

---

## 2. Pengujian yang Tidak Dijalankan Ulang di Phase 4E-C (`NOT TESTED` di Sesi Ini)

- **Headless Edge Axe-Core & 7-Viewport Screenshot Run Baru:** Tidak dijalankan ulang pada sesi audit read-only ini karena tidak ada perubahan source code sejak sesi Phase 4E-B (hasil verifikasi terakhir dari sesi 4E-B mencatat `0` pelanggaran Axe-Core pada `18` scan dan `0` overflow pada `/` & `/produk/`).
- **Live `astro dev` Sitemap Request (`localhost:4321/sitemap.xml`):** Tidak dijalankan sebagai proses server dev terpisah; konflik dengan `public/sitemap.xml` didokumentasikan dari inspeksi kode `astro.config.mjs`.
- **Production Core Web Vitals (CrUX / PSI) & Live Rich Results Test:** `NOT TESTED` (belum diunggah ke hosting produksi).
