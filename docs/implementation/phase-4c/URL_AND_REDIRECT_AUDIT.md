# URL AND REDIRECT AUDIT — PHASE 4C

**Target Canonical Origin:** `https://griyaalfath.com`
**Legacy Domain:** `https://plafonpvcsolo.com` (dipertahankan utuh pada aplikasi legacy hingga cutover)

---

## 1. Inventaris Rute Baru vs Legacy URLs

| URL Target Astro | Status Phase 4C | Benturan dengan `public/sitemap.xml` (`102` URL legacy)? | Keputusan Routing |
| --- | --- | --- | --- |
| `/` | Aktif (Phase 4B) | root domain berbeda origin (`plafonpvcsolo.com/` -> 301 terencana saat cutover) | Aman, no conflict |
| `/produk/` | **LIVE (Phase 4C)** | Tidak ada path `/produk/` di `public/sitemap.xml` | Halaman Hub Katalog Statis (`trailingSlash` bersih) |
| `/produk/plafon-pvc/` | **LIVE (Phase 4C)** | Tidak ada path `/produk/plafon-pvc/` di `public/sitemap.xml` | Halaman Kategori Pilot Statis |
| `/produk/{7-kategori-lain}/` | Planned Phase 4D+ | Tidak ada konflik slug | Belum dibuat sesuai Strict Stop Rule Phase 4C |
| `/{100-article-slugs}` & `/blog-page` | Legacy Vite utuh | Dipertahankan 1:1 di origin legacy | Tidak dimodifikasi dalam Phase 4C |

---

## 2. Catatan Trailing Slash & Kebijakan Redirect

- `astro.config.mjs` menggunakan `trailingSlash: 'ignore'` dengan pola folder output `/produk/index.html` dan `/produk/plafon-pvc/index.html`. Seluruh link kanonik (`<link rel="canonical">`), breadcrumb, JSON-LD, dan tautan internal memakai trailing slash konsisten (`/produk/`, `/produk/plafon-pvc/`).
- **Zero Production Redirect Modifications:** Aturan `.htaccess` / hosting redirect `plafonpvcsolo.com` -> `griyaalfath.com` tidak ditulis maupun diaktifkan dalam Phase 4C sesuai batasan fase.
- **Handling Link Kartu Kategori Fase Berikutnya:** Untuk menghindari internal dead-link 404 pada `/produk/`, 7 kategori yang belum dibangun menggunakan CTA langsung ke konsultasi WhatsApp kategori terkait (`rel="noopener noreferrer"`), sementara link navigasi header/footer global Phase 4A dipertahankan tetap menunjuk sitemap final.
