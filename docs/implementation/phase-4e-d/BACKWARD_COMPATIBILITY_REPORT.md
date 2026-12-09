# Backward Compatibility & Homepage CTA Report — Phase 4E-D

---

## 1. Keputusan Gate 1 yang Disetujui: Opsi 1 (Homepage Category CTA)

Berdasarkan persetujuan eksplisit pengguna (`Opsi 1`), kartu kategori pada Homepage (`src/components/home/CategoriesSection.astro` + `src/data/homepageData.ts` + `src/styles/homepage.css`) diperbarui secara terukur:
- **7 Kategori Aktif (`isLiveRoute === true`):**
  - Tautan utama: `Lihat Katalog [Nama] →` menuju `/produk/{slug}/` (`class="ga-cat-link"`, tinggi target sentuh `>= 44 px`).
  - Tautan sekunder: `Konsultasi WA` menuju `https://wa.me/6282157249454` (`class="ga-cat-link ga-cat-link--muted"` memakai token `--color-whatsapp-hover: #166534` agar lolos kontras WCAG 2.2 AA `>= 4,5:1` bahkan di atas latar highlight kartu Plafon PVC).
- **Kategori Terblokir `Gypsum` (`isLiveRoute === false`):**
  - Tetap satu tautan aman: `Tanyakan Gypsum via WhatsApp →` (`0` link ke `/produk/gypsum/`).

---

## 2. Preservasi Bagian Lain Homepage, Katalog & Aplikasi Legacy

- Hero, Value Strip, Series Highlights, Installation Support, Visual Gallery, FAQ, Final CTA Banner, `/produk/`, `/produk/plafon-pvc/`, keenam halaman kategori Phase 4D, DesktopHeader, MobileDrawer, Footer, Breadcrumbs: **berfungsi utuh tanpa regresi**.
- Aplikasi Vite + React (`npm run build` -> `./dist`), Express server (`server/index.js` -> `/api/health` HTTP `200`), aset `public/`, manifest `132` gambar, serta `content/`: **tidak tersentuh dan lolos uji regresi**.
