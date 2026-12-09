# BUILD & COOKIE DEPENDENCY VERIFICATION REPORT — PHASE 4A

**Runtime Lingkungan:** Node.js `v24.20.0`, npm `11.19.0`, Windows x64
**Baseline Git Commit:** `b6f0c16` (`chore: baseline before Phase 4A Astro foundation`)
**Snapshot Backup:** `E:\Alfath Plafon PVC Solo\Draft Web\Website-backup-phase4a-20261203` (`6.931` files, `270.367.944` bytes)

---

## 1. Versi Dependensi Terpasang (`package.json`)

### Dependencies
- `astro`: `7.4.14`
- `@astrojs/react`: `7.1.9`
- `@fontsource/inter`: `5.3.0`
- `@fontsource/plus-jakarta-sans`: `5.3.0`
- Existing Vite/Express dependencies dipertahankan: `vite: ^8.3.3` (ter-resolve `8.4.1`), `@vitejs/plugin-react: ^6.1.2`, `react: ^19.3.0`, `react-dom: ^19.3.0`, `express: ^5.2.1`, `lucide-react: ^1.53.0`, `sharp: ^0.35.5`, `cors: ^2.8.6`, `dotenv: ^18.0.6`.

### DevDependencies Baru
- `typescript`: `5.9.3` (dipilih secara eksplisit untuk memenuhi peer dependency `@astrojs/check@0.9.12` yaitu `^5.0.0 || ^6.0.0`, menghindari konflik terhadap `typescript@7.x`)
- `@astrojs/check`: `0.9.12`
- `@types/react`: `19.3.0`
- `@types/react-dom`: `19.3.0`

---

## 2. Hasil Eksekusi Build & Runtime (Setelah Edit Terakhir)

| Pemeriksaan | Perintah | Exit Code | Output Kunci | Status |
| --- | --- | --- | --- | --- |
| TypeScript & Astro Check | `$env:ASTRO_TELEMETRY_DISABLED="1"; npm run astro:check` | `0` | `Result (19 files): 0 errors, 0 warnings, 0 hints` | **PASS** |
| Astro Static Production Build | `$env:ASTRO_TELEMETRY_DISABLED="1"; npm run astro:build` | `0` | `output: "static"`, `directory: dist-astro/`, `/index.html` (`26.695 bytes`), total CSS `23.403 bytes`, mobile island JS `MobileNavigation.*.js` (`7.513 bytes`), `react-dom.*.js` (`11.703 bytes`), `client.*.js` (`208.541 bytes`), `14` berkas Latin Fontsource `.woff`/`.woff2`, selesai `10.23s` | **PASS** |
| Legacy Vite Build | `npm run build` | `0` | `vite v8.4.1`, `1919 modules transformed`, output tetap ke `dist/` (`dist/index.html 6.34 kB`, `dist/blog-page/index.html 1.78 kB`, `dist/assets/main-*.css 33.09 kB`, `dist/assets/main-*.js 1,154.88 kB`), selesai `5.25s` | **PASS** |
| Legacy Express API Health | `PORT=5099 node server/index.js` + `GET /api/health` | `0` | HTTP `200`, `{"status":"ok","service":"Plafon PVC Solo API","totalImages":132}` | **PASS** |
| Separasi Output Build | Inspeksi folder | `0` | Vite menulis ke `dist/`, Astro menulis ke `dist-astro/`; tidak saling menimpa | **PASS** |

---

## 3. Investigasi Mendalam Konflik Dependensi `cookie` (`cookie@0.7.2` vs `cookie@2.0.2`)

### A. Akar Masalah (*Root Cause*)
1. Pada saat baseline, `express@5.2.1` sudah terpasang dan membawa dependensi `cookie@^0.7.1`, sehingga npm me-hoist `cookie@0.7.2` (CommonJS, `"main": "index.js"`, tanpa named export `parseCookie`) ke root `node_modules/cookie`.
2. Saat `astro@7.4.14` dipasang tanpa `--force`, Astro membawa dependensi `cookie@^2.0.2` (ESM `"type": "module"`, `"exports": "./dist/index.js"`, mengekspor `parseCookie` dan `stringifySetCookie`) yang di-nest oleh npm di `node_modules/astro/node_modules/cookie`.
3. Ketika `astro build` dijalankan pertama kali, bundler Vite 8 pada environment `prerender` secara bawaan membiarkan specifier pihak ketiga (`"cookie"`) tetap *external* di dalam bundel sementara `dist-astro/.prerender/prerender-entry.*.mjs`:
   ```js
   import { parseCookie, stringifySetCookie } from "cookie";
   ```
4. Ketika `node_modules/astro/dist/core/build/default-prerenderer.js` mengimpor `prerender-entry.*.mjs` secara dinamis di Node ESM, Node mencari modul `"cookie"` naik dari `dist-astro/.prerender/` dan menemukan root `node_modules/cookie@0.7.2` (bukan `astro/node_modules/cookie@2.0.2`), sehingga gagal dengan:
   `SyntaxError: Named export 'parseCookie' not found. The requested module 'cookie' is a CommonJS module...`

### B. Dependency Tree Aktual (`npm ls express astro cookie --all`)
```
plafon-pvc-solo@0.1.0 E:\Alfath Plafon PVC Solo\Draft Web\Website
+-- astro@7.4.14
| `-- cookie@2.0.2
`-- express@5.2.1
  `-- cookie@0.7.2
```

### C. Solusi & Alasan Teknis (Tanpa Override / Tanpa Global Alias)
Alih-alih memaksa `overrides` pada `package.json` (yang berisiko mematahkan `express@5.2.1`) atau menyembunyikan konflik lewat `resolve.alias` global, `astro.config.mjs` dikonfigurasi secara eksplisit hanya pada boundary Vite SSR/prerender:
```js
vite: {
  ssr: {
    noExternal: ['cookie'],
  },
  environments: {
    prerender: {
      resolve: {
        noExternal: ['cookie'],
      },
    },
    ssr: {
      resolve: {
        noExternal: ['cookie'],
      },
    },
  },
}
```
- **Mengapa berhasil:** Dengan menandai `'cookie'` sebagai `noExternal` di environment `prerender` (dan `ssr`), Vite/Rolldown membundel impor `cookie` secara statis saat kompilasi mengikuti lokasi issuer Astro (`node_modules/astro`), sehingga secara otomatis ter-resolve ke `node_modules/astro/node_modules/cookie@2.0.2` ESM.

### D. Dampak terhadap Astro & Express
- **Dampak terhadap Astro:** Static prerendering berjalan bersih (`EXIT_ASTRO_BUILD=0`), bundel sementara `.prerender/` bersih setelah build, dan `dist-astro/` tidak menyertakan ketergantungan CJS yang rusak.
- **Dampak terhadap Express & Vite:** **Nol perubahan.** `server/index.js` tetap berjalan di Node menggunakan `express@5.2.1` dan root `cookie@0.7.2` (`GET /api/health` sukses HTTP `200`). `vite.config.js` dan output `dist/` tetap utuh.
