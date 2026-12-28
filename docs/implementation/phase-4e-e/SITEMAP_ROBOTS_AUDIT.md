# SITEMAP & ROBOTS AUDIT — PHASE 4E-E (GATE 1)

**Berkas Diperiksa:** `astro.config.mjs`, `dist-astro/sitemap.xml`, `dist-astro/robots.txt`, `public/sitemap.xml` (615 baris), `public/robots.txt` (4 baris), serta respons runtime `astro dev` (`http://127.0.0.1:4399`).

---

## 1. Perbandingan `astro build` (`dist-astro/`) vs `astro dev` vs Legacy `public/`

| Berkas / Endpoint | Legacy `public/` (untuk Vite `dist/`) | `astro build` (`dist-astro/`) | `astro dev` (Uji Aktual `127.0.0.1:4399`) | Status |
| :--- | :--- | :--- | :--- | :--- |
| `/sitemap.xml` | `public/sitemap.xml` — 615 baris, domain `https://plafonpvcsolo.com/` (`/`, `/blog-page`, + 100 slug artikel, `lastmod 2026-10-08`). | `dist-astro/sitemap.xml` — 48 baris, tepat **9 URL** aktif di `https://griyaalfath.com/`. | **HTTP 200** menyajikan **`public/sitemap.xml` (`plafonpvcsolo.com`)**! | **BUG DIVERGENSI (`FINDING-02`)** |
| `/robots.txt` | `public/robots.txt` — `Allow: /`, `Sitemap: https://plafonpvcsolo.com/sitemap.xml`. | `dist-astro/robots.txt` — `Allow: /`, `Sitemap: https://griyaalfath.com/sitemap.xml`. | **HTTP 200** menyajikan **`public/robots.txt` (`plafonpvcsolo.com`)**! | **BUG DIVERGENSI (`FINDING-02`)** |

**Akar Penyebab Teknis (`astro.config.mjs`):**
1. Astro menyalin seluruh isi `public/` secara apa adanya saat `astro build` dan men-serve `public/` secara langsung saat `astro dev`.
2. Fungsi `syncDistAstroSitemap()` hanya berjalan pada lifecycle hook `astro:build:done`, sehingga:
   - Pada `astro build`, file `dist-astro/sitemap.xml` dan `dist-astro/robots.txt` berhasil ditimpa untuk `griyaalfath.com`.
   - Pada `astro dev`, tidak ada hook `astro:server:setup` yang mencegat permintaan `/sitemap.xml` atau `/robots.txt`, sehingga developer atau alat inspeksi lokal yang memakai `astro dev` menerima data `plafonpvcsolo.com`!
3. **Pembatas Penting:** Kita **dilarang** mengubah/menghapus `public/sitemap.xml` dan `public/robots.txt` karena masih dipakai oleh legacy Vite build (`dist/`). Oleh karena itu, solusi paling aman dan non-destruktif adalah **Vite dev-server middleware pada hook `astro:server:setup`** di `astro.config.mjs` agar `astro dev` melayani respons `griyaalfath.com` yang identik dengan `dist-astro/`.

---

## 2. Audit Mekanisme Filter `noindex` di `syncDistAstroSitemap()` (`FINDING-03`)

Kode saat ini (`astro.config.mjs` baris 10–53):
- Mengambil daftar `pages` yang dilewatkan oleh hook `astro:build:done`.
- Hanya melakukan satu filter statis:
  ```js
  .filter((route) => !route.includes('gypsum'))
  ```
- Lalu menuliskan `<urlset>` secara alfabetis dengan prioritas (`1.0` untuk `/`, `0.9` untuk `/produk/`, `0.8` untuk rute lainnya).

**Mengapa Ini Cukup Berisiko untuk Phase 4F & Seterusnya:**
1. **Tidak Membaca `<meta name="robots">` dari HTML Output:** Jika sebuah halaman memiliki `<meta name="robots" content="noindex, follow">` atau `"noindex, nofollow"` (misalnya halaman draft, halaman konfirmasi form, `/404/`, `/admin/`, atau entitas berstatus `indexability: 'noindex'` di `src/types/catalog.ts`), halaman tersebut **tetap akan tertulis ke `dist-astro/sitemap.xml`** selama URL-nya tidak mengandung kata `"gypsum"`.
2. **Tidak Membaca Konfigurasi SSOT Non-Indexable:** Tidak ada validasi terhadap `BLOCKED_PRODUCT_ENTITIES` atau daftar pola rute non-publik (`/404`, `/api/`, `/admin/`).
3. **Risiko `priority` Generik:** Belum membedakan kedalaman rute saat Phase 4F menambahkan `/produk/{cat}/{series}/` (misal: kategori `0.8`, series/product detail `0.7` jika aktif dan `index`).

**Rancangan Remediasi Phase 4E-E Gate 2:**
- Ekstrak pembangkitan XML sitemap + `robots.txt` ke modul helper terstruktur (atau fungsi bersih di `astro.config.mjs` / `src/lib/seo/`).
- Pada `astro:build:done`, baca setiap file `index.html` di `dist-astro/` untuk rute kandidat, periksa directive `<meta name="robots" ...>` (mengecualikan bila mengandung token `noindex`), serta kecualikan rute `/404` / `gypsum` / non-indexable dari SSOT.
- Pada `astro:server:setup`, daftarkan middleware server Connect/Vite untuk `/sitemap.xml` dan `/robots.txt` yang menyajikan XML dan `robots.txt` milik `griyaalfath.com` secara dinamis dari SSOT kategori aktif (selalu sinkron saat pengembangan lokal, tanpa menyentuh `public/`).

---

## 3. Audit Isi Aktual `dist-astro/sitemap.xml` & `dist-astro/robots.txt`

- **`dist-astro/sitemap.xml` (48 baris, `9` URL):**
  - `https://griyaalfath.com/` (`1.0`)
  - `https://griyaalfath.com/produk/` (`0.9`)
  - `https://griyaalfath.com/produk/aksesoris-plafon/` (`0.8`)
  - `https://griyaalfath.com/produk/baja-ringan/` (`0.8`)
  - `https://griyaalfath.com/produk/galvalum/` (`0.8`)
  - `https://griyaalfath.com/produk/plafon-pvc/` (`0.8`)
  - `https://griyaalfath.com/produk/wall-moulding/` (`0.8`)
  - `https://griyaalfath.com/produk/wall-panel/` (`0.8`)
  - `https://griyaalfath.com/produk/wpc/` (`0.8`)
- **`dist-astro/robots.txt` (4 baris):**
  ```text
  User-agent: *
  Allow: /

  Sitemap: https://griyaalfath.com/sitemap.xml
  ```
- **Evaluasi Tambahan `robots.txt`:** Sudah bersih dan valid. Dapat dipertimbangkan penambahan `Disallow: /api/` dan `Disallow: /admin/` apabila diinginkan sesuai `TECHNICAL_SEO_SPEC.md#L26-L27` (opsional, karena belum ada `/api` atau `/admin` statis di `dist-astro/`, namun aman dan konsisten sebagai pencegahan).
