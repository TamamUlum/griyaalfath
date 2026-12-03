# Technical SEO Specification — `griyaalfath.com`

**Document ID:** P2-TSEO-008  
**Rendering Baseline:** Astro SSG (`output: 'static'`) deployed on Shared Hosting (Apache/LiteSpeed) with `.htaccess` canonical & redirect enforcement.

---

## 1. URL, Trailing Slash & Canonical Rules
1. **Production Canonical Origin:** `https://griyaalfath.com` (dipaksa HTTPS non-www via `301`).
2. **Trailing Slash Standard:**
   - Rute direktori & kategori (`/` , `/produk/`, `/produk/plafon-pvc/`, `/layanan/`, `/blog/`, `/cabang/delanggu/`, `/permintaan-penawaran/`) **wajib** memakai trailing slash `/` (`trailingSlash: 'always'` di Astro, atau pengecualian konsisten untuk root-level article URLs).
   - **Perhatian Khusus 100 Artikel Existing (`/{slug}`):** Dalam `public/sitemap.xml` existing, ke-100 slug tertulis **tanpa** trailing slash (`https://plafonpvcsolo.com/panduan-lengkap-plafon-pvc-rumah`). Untuk menjaga 100% URL exact match saat migrasi ke `griyaalfath.com`, seluruh `/{slug}` artikel dipertahankan konsisten (atau `301` single-hop jika hosting menormalisasi slash, dan `<link rel="canonical">` harus **persis sama** dengan format URL yang disajikan di `sitemap.xml`!).
3. **Self-Referencing Canonicals:** Setiap halaman indexable wajib mengeluarkan `<link rel="canonical" href="https://griyaalfath.com..." />` di SSR/SSG HTML `<head>` sebelum eksekusi JS.
4. **Pagination SEO (`/blog/` & `/produk/`):**
   - Page 1 canonical: `https://griyaalfath.com/blog/`
   - Page N (`/blog/page/2/`): self-referencing canonical `/blog/page/2/`, `<link rel="prev">` & `<link rel="next">` untuk dukungan crawler/aksesibilitas, dan tidak perlu didaftarkan di XML sitemap utama jika `/blog/` sudah menautkan semua artikel/kategori (atau terpisah rapi).
   - Halaman hasil pencarian/filter (`?q=...&kategori=...`) wajib memiliki canonical mengarah ke kategori induk atau `<meta name="robots" content="noindex, follow">` untuk mencegah crawl trap!

---

## 2. Meta Directives, Robots & Error Pages
1. **`robots.txt` (`https://griyaalfath.com/robots.txt`):**
   ```text
   User-agent: *
   Allow: /
   Disallow: /api/
   Disallow: /admin/

   Sitemap: https://griyaalfath.com/sitemap-index.xml
   ```
2. **Accidental Noindex Guardrail:** Build verification test wajib memverifikasi tidak ada halaman utama (`/`, `/produk/*`, `/layanan/*`, `/{slug}`) yang mengandung `noindex`, sementara `/404`, `/admin/*`, dan query state search filter diset `noindex`.
3. **404 Page (`404.astro`):** Status HTTP `404` asli dari Apache/LiteSpeed (`ErrorDocument 404 /404.html`), berisi navigasi jelas ke `/produk/`, `/blog/`, `/kalkulator/`, dan `/kontak/`.

---

## 3. Metadata, OpenGraph & Twitter Contracts
- **Title Template:** `{Page Title} | Griya Alfath` (panjang ideal 50–65 karakter, keyword utama di depan).
- **Meta Description:** 140–160 karakter unik per URL (tidak ada duplikasi antar halaman).
- **Absolute OG/Twitter Images:** Wajib menggunakan URL absolut `https://griyaalfath.com/assets/images/...` (memperbaiki bug existing `og:image="/assets/..."` pada `index.html:17` dan `blog-page/index.html:16`).
- **Pre-rendered `<head>` Verification:** Seluruh metadata artikel, produk, dan cabang dirender langsung saat `astro build` (bukan dimutasi lewat `document.title` di `useEffect` seperti pada `SinglePostView.jsx`!).

---

## 4. Image SEO & Core Web Vitals Technical Rules
- Every image requires explicit `width`, `height`, descriptive Bahasa Indonesia `alt`, and `srcset`/`sizes` (`640w`, `960w`, `1280w`).
- Hero LCP image: `loading="eager"`, `fetchpriority="high"`, and never lazy-loaded.
- Below-the-fold images: `loading="lazy"`, `decoding="async"`.
