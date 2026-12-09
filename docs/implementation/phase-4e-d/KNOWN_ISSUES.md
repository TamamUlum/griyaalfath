# Known Issues & Pending Business Decisions — Phase 4E-D

---

## 1. Item Terblokir / Belum Terselesaikan di Luar Scope Phase 4E-D

1. **Kategori `Gypsum` (`/produk/gypsum/` — `BLOCKED BY DATA`):** Tetap tidak dibuatkan rute (`404`) hingga foto fisik produk, daftar SKU, serta konfirmasi `BF-026` tersedia.
2. **Konflik Data Fisik Material (Dipertahankan Tanpa Inferensi):**
   - `JANUR WPC WP160`: `2,2 cm` (`012/015`) vs `21 mm` (`034`).
   - `Wallboard 40 cm`: `0,9 mm` pada brosur `041/045` memerlukan verifikasi fisik ketebalan panel.
   - `Cutting Board PVC (ACB-4801..4830)` pada gambar `001` belum terpetakan merek & ukurannya.
   - Identitas merek resmi seri kode `AF/IF`, `IKP 2015`, `S-025`, serta panjang panel `Alfafon`/`Sakura` masih `partial` / menunggu konfirmasi pemilik.
3. **Klaim pada Kode Legacy Vite (`src/components/Hero.jsx`, `src/data/blogData.js`):** Masih memuat teks pemasaran lama (`100% Anti Air & Rayap`) — sengaja tidak disentuh agar aplikasi legacy Vite tidak berubah di luar scope Phase 4E-D.
4. **Sisa Remediasi SEO dari Phase 4E-C (Ditunda ke Phase 4E-E / Pra-4F):**
   - Filter `noindex` otomatis pada `syncDistAstroSitemap()` di `astro.config.mjs`.
   - Pemisahan `public/sitemap.xml` lama saat `astro dev` vs `astro build`.
   - Penyebaran global `Organization`/`WebSite` JSON-LD ke `BaseLayout.astro` serta optimasi panjang `<title>` & `<meta description>`.
5. **Pengujian Non-Otomatis (`NOT TESTED`):** Screen reader manual (NVDA/VoiceOver) dan Core Web Vitals lapangan (CrUX/PSI setelah deployment).
