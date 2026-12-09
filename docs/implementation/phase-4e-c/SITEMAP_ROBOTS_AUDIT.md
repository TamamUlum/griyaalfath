# Sitemap & Robots.txt Audit — Phase 4E-C

**Berkas Diperiksa:** `dist-astro/sitemap.xml`, `dist-astro/robots.txt`, `astro.config.mjs#L6-L54`, serta berkas legacy `public/sitemap.xml` & `public/robots.txt`.

---

## 1. Audit `dist-astro/sitemap.xml`

Isi teramati pada hasil build `dist-astro/sitemap.xml`:
- Jumlah entri `<url>`: **`9` URL**
  1. `https://griyaalfath.com/` (`priority: 1.0`)
  2. `https://griyaalfath.com/produk/` (`priority: 0.9`)
  3. `https://griyaalfath.com/produk/aksesoris-plafon/` (`priority: 0.8`)
  4. `https://griyaalfath.com/produk/baja-ringan/` (`priority: 0.8`)
  5. `https://griyaalfath.com/produk/galvalum/` (`priority: 0.8`)
  6. `https://griyaalfath.com/produk/plafon-pvc/` (`priority: 0.8`)
  7. `https://griyaalfath.com/produk/wall-moulding/` (`priority: 0.8`)
  8. `https://griyaalfath.com/produk/wall-panel/` (`priority: 0.8`)
  9. `https://griyaalfath.com/produk/wpc/` (`priority: 0.8`)

**Checklist Kepatuhan Sitemap:**
- Seluruh `9` URL terdaftar mengembalikan **HTTP 200** di `astro preview`.
- **0** URL `404`; `/produk/gypsum/` **tidak** tercantum.
- **0** URL duplikat dan **0** URL berdomain lama `plafonpvcsolo.com`.
- **100%** trailing-slash konsisten dengan `<link rel="canonical">`.

---

## 2. Mekanisme Pembangkitan & Temuan Risiko Sitemap/Robots

1. **Apakah Sitemap Berdasarkan Route Aktual atau Hardcoded?**  
   `syncDistAstroSitemap()` di `astro.config.mjs#L10-L53` membangkitkan XML secara dinamis dari argumen `pages` hasil `astro:build:done`, **bukan** daftar URL hardcoded. Jadi rute produk/kategori baru yang berhasil dibangun otomatis masuk sitemap.
2. **Kelemahan Filter `noindex` di `syncDistAstroSitemap()` (`HIGH Future Risk`):**  
   Hook hanya memfilter `!route.includes('gypsum')`. Apabila di Phase 4F atau fase berikutnya dibuat halaman dengan meta `<meta name="robots" content="noindex, nofollow">` (misalnya halaman konfirmasi RFQ `/terima-kasih/`, `/admin/`, atau draft katalog), halaman `noindex` tersebut **akan ikut masuk ke `sitemap.xml`** kecuali logika filter membaca properti `noindex` / *indexability allowlist*.
3. **Divergensi `astro dev` vs `astro build` (`MEDIUM Risk`):**  
   Karena `public/sitemap.xml` (domain `plafonpvcsolo.com`, 615 baris) dan `public/robots.txt` (`Sitemap: https://plafonpvcsolo.com/sitemap.xml`) dipertahankan untuk legacy Vite `dist/`, Astro hanya menimpa `dist-astro/sitemap.xml` saat `astro:build:done`. Bila pengembang menguji `astro dev` secara lokal, `http://localhost:4321/sitemap.xml` akan melayani berkas `public/sitemap.xml` milik domain lama!

---

## 3. Audit `dist-astro/robots.txt`

```text
User-agent: *
Allow: /

Sitemap: https://griyaalfath.com/sitemap.xml
```
- **User-agent & Allow:** Mengizinkan indeksasi penuh pada seluruh rute statis aktif (aman karena tidak ada halaman admin/draft/checkout sensitif di `dist-astro/`).
- **Sitemap Declaration:** Tepat menunjuk ke `https://griyaalfath.com/sitemap.xml`, konsisten dengan domain kanonis target.
