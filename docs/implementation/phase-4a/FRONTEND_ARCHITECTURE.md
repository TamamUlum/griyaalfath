# FRONTEND ARCHITECTURE — PHASE 4A

## 1. Strategi Koeksistensi Vite + Astro (Zero-Disruption Transition)

Selama masa transisi menuju Phase 4B/cutover penuh:
- **Legacy SPA/MPA Vite:** `vite.config.js` + `src/App.jsx` + `src/main.jsx` tetap beroperasi menggunakan script `npm run dev`, `npm run build` -> output ke `./dist`.
- **Pondasi Astro Baru:** `astro.config.mjs` (`output: 'static'`) membaca halaman di `src/pages/` dan komponen `.astro` / `.tsx` -> output terpisah ke `./dist-astro`.
- **Integrasi React Selektif:** `@astrojs/react` dikonfigurasi dengan `include: ['**/*.tsx']`, memastikan compiler Astro tidak pernah memproses komponen `.jsx` legacy milik Vite.
- **TypeScript Strict Boundary:** `tsconfig.json` menggunakan preset `astro/tsconfigs/strict` dengan `include` pada `.ts`, `.tsx`, dan `.astro` saja.

---

## 2. Arsitektur Komponen & Boundary Hidrasi

| Layer | File | Runtime Client JS | Keterangan |
| --- | --- | --- | --- |
| Document Shell | `src/layouts/BaseLayout.astro` | 0 KB | Meta, canonical URL, Fontsource, skip link, landmarks |
| Foundation UI | `src/components/foundation/*.astro` | 0 KB | Pure HTML/CSS semantic primitives (`Container`, `Section`, `Grid`, `BentoCard`, `Button`, `IconButton`, `Badge`, `Typography`, `Breadcrumb`, `Stack`) |
| Desktop Header & Footer | `DesktopHeader.astro`, `Footer.astro` | ~1 KB inline script | Dropdown MegaMenu desktop ditangani script DOM ringan (`aria-expanded`, `Escape`, outside-click) |
| Mobile Drawer Island | `MobileNavigation.tsx` + `MobileDrawer.tsx` | Terhidrasi bersyarat | Menggunakan `client:media="(max-width: 1023px)"`; desktop (`>= 1024px`) tidak memuat/mengeksekusi runtime React |

---

## 3. Arsitektur Portal MobileDrawer (`createPortal`)

Dalam pengujian visual pertama pada viewport `390x844`, komponen drawer sempat terpotong setinggi `65px` saat `header.ga-header` memiliki stacking/containing context. Pemindahan render `MobileDrawer` melalui `createPortal(..., document.body)` serta penghapusan `backdrop-filter` pada `.ga-header` memastikan:
1. Backdrop & panel modal selalu merender langsung di bawah `<body>` dengan koordinat `position: fixed; inset: 0;` penuh viewport.
2. Focus trap (`Tab` / `Shift+Tab`), penutupan `Escape`, lock scroll `body.style.overflow = 'hidden'`, dan pengembalian fokus ke tombol hamburger bekerja konsisten.

---

## 4. Sumber Fakta & Guardrail Integritas Data

`src/data/siteConfig.ts` berperan sebagai *single source of truth* untuk Phase 4A:
- Canonical origin: `https://griyaalfath.com`
- HQ terverifikasi: `HQ Delanggu (Solo Raya)`
- WhatsApp resmi: `0821-5724-9454` (`https://wa.me/6282157249454...`)
- 8 kategori material utama sesuai `PRODUCT_TAXONOMY.md`

Tidak ada endpoint API, database, autentikasi, atau konten katalog fiktif (harga, stok, SKU, rating) yang disuntikkan ke kode Phase 4A.
