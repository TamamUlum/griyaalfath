# TECHNICAL SEO FINDINGS REPORT — PHASE 4E-E (GATE 1)

**Lingkup Audit:** 14 butir Technical SEO + re-verifikasi temuan Phase 4E-C pada source aktual (`src/`, `astro.config.mjs`, `public/`) dan output `dist-astro/` serta `astro dev`.

---

## 1. Ringkasan Eksekutif Temuan Technical SEO

Dari 14 area Technical SEO yang diaudit ulang, fondasi teknis migrasi domain (`griyaalfath.com`, `<h1>` tunggal, nol `Offer`/`Rating` palsu, konsistensi `canonical === og:url`) **sudah baik**. Namun terdapat **6 temuan prioritas** yang perlu diremediasi di Phase 4E-E Gate 2 sebelum membangun rute series/detail baru di Phase 4F:

| ID Temuan | Prioritas | Kategori | Ringkasan Temuan Terverifikasi |
| :--- | :--- | :--- | :--- |
| **SEO-01 (`FINDING-02`)** | **HIGH** | Sitemap & Robots (`astro dev` vs `astro build`) | Uji langsung pada `astro dev` (`http://127.0.0.1:4399`) mengembalikan HTTP 200 dengan isi `public/sitemap.xml` (domain lama `https://plafonpvcsolo.com/`, 615 baris) dan `public/robots.txt` (`Sitemap: https://plafonpvcsolo.com/sitemap.xml`), berbeda total dengan `dist-astro/`. |
| **SEO-02 (`FINDING-03`)** | **HIGH** | Sitemap Filtering & `noindex` Guard | `syncDistAstroSitemap()` di `astro.config.mjs` hanya memfilter `!route.includes('gypsum')`. Halaman yang memiliki `<meta name="robots" content="noindex...">` atau slug di luar daftar indexable tidak otomatis disaring. |
| **SEO-03** | **MEDIUM** | Global `Organization` & `WebSite` JSON-LD + Entity Graph | Entitas `Organization` (`#organization`) dan `WebSite` (`#website`) hanya dirender di `/`, belum ada pada `/produk/` dan 7 halaman kategori. Selain itu `CollectionPage` tidak menautkan `mainEntity` ke `ItemList` maupun `isPartOf` ke `#website`. |
| **SEO-04** | **MEDIUM** | `ItemList` `/produk/` Item #6 (`Gypsum`) | `ItemList` pada `/produk/` mendeklarasikan `numberOfItems: 8`, tetapi item ke-6 (`Gypsum`) diterbitkan tanpa properti `url` sementara 7 item lainnya memiliki `url`. Ini berisiko warning validator Google Rich Results / campuran tipe entitas pada daftar koleksi rute aktif. |
| **SEO-05** | **MEDIUM** | Panjang `<title>` dan `<meta name="description">` | **9/9** halaman memiliki `<title>` `71–86` karakter (di atas ~60–65 karakter) dan **8/9** halaman memiliki `<meta name="description">` `173–221` karakter (di atas 160 karakter). |
| **SEO-06** | **LOW** | `trailingSlash` Policy Consistency | `astro.config.mjs` memakai `trailingSlash: 'ignore'`, sedangkan seluruh `canonicalPath` memakai trailing slash (`/.../`). Risiko rendah selama HTML statis berada di folder `/index.html`, tetapi `trailingSlash: 'always'` lebih konsisten dengan kontrak `TECHNICAL_SEO_SPEC.md#L11`. |

---

## 2. Evaluasi Lengkap 14 Butir Audit Technical SEO

| # | Area Audit | Kondisi Terobservasi | Status Saat Ini | Rekomendasi Phase 4E-E Gate 2 |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Sitemap generation & filtering | `syncDistAstroSitemap()` membaca array `pages` di `astro:build:done` -> 9 URL `https://griyaalfath.com/...`. Saat `astro dev`, `public/sitemap.xml` (`plafonpvcsolo.com`) justru disajikan. | **NEEDS REMEDIATION** | Tambahkan middleware dev pada hook `astro:server:setup` + filter berbasis `<meta name="robots">` HTML ter-build + `noindex` registry. |
| 2 | Perlakuan halaman `noindex` | `BaseLayout.astro` mendukung `robots` prop (`'index, follow'` default), namun sitemap hook tidak membaca `<meta name="robots">` dari HTML hasil build. | **NEEDS REMEDIATION** | Parsing HTML di `outDir` saat `astro:build:done` dan kecualikan halaman yang mengandung `noindex`. |
| 3 | Konsistensi sitemap dengan rute aktif | `dist-astro/sitemap.xml` berisi tepat 9 rute aktif (`/`, `/produk/`, dan 7 kategori aktif). `/produk/gypsum/` tidak masuk. | **PASS** *(perlu dijaga oleh guard `SEO-02`)* | Pertahankan eksklusi rute blocked/noindex secara generik. |
| 4 | Canonical URL & trailing slash | Seluruh 9 HTML memancarkan `<link rel="canonical" href="https://griyaalfath.com/...">` berakhiran `/` (kecuali `/` root). `trailingSlash` di `astro.config.mjs` masih `'ignore'`. | **PASS WITH MINOR GAP** | Evaluasi `trailingSlash: 'always'` (uji agar tidak merusak `syncDistAstroSitemap` atau internal anchor `#...`). |
| 5 | `robots.txt` & sitemap reference | `dist-astro/robots.txt`: `User-agent: *`, `Allow: /`, `Sitemap: https://griyaalfath.com/sitemap.xml`. Namun `astro dev` menyajikan `public/robots.txt` lama. | **NEEDS REMEDIATION (DEV)** | Sinkronkan `/robots.txt` saat `astro dev` via middleware dev tanpa menyentuh `public/robots.txt` milik Vite. |
| 6 | `Organization` JSON-LD | Hanya ada di `src/pages/index.astro` (`@id: ...#organization`, `name`, `description`, `url`, `logo`, `telephone`). Tidak tersedia di `/produk/*` dan belum mencantumkan `alternateName` / `areaServed` terverifikasi. | **NEEDS REMEDIATION** | Pindahkan entitas global ke komponen schema bersama di `BaseLayout.astro` (atau modul SEO terstruktur) dan pastikan tidak duplikat di `/`. |
| 7 | `WebSite` JSON-LD | Hanya ada di `src/pages/index.astro` (`@id: ...#website`, `publisher: #organization`). Belum ada di `/produk/*`. Tanpa `SearchAction` (benar, karena tidak ada fitur search `/produk/?q=`). | **NEEDS REMEDIATION** | Emit `WebSite` secara global bersama `Organization` di seluruh halaman `index` publik. |
| 8 | `CollectionPage` & `ItemList` | Ada di `/produk/` (`#collection`, `#categories`) dan 7 kategori (`#collection`, `#items`). Belum ada `mainEntity: { '@id': '...#items' }`, `isPartOf: { '@id': '...#website' }`, dan `/produk/` menyertakan Gypsum tanpa `url`. | **NEEDS REMEDIATION** | Tambahkan relasi `mainEntity` & `isPartOf`, serta rapikan `ItemList` `/produk/` agar seluruh `ListItem` konsisten ber-URL aktif (`7` rute) sambil tetap menampilkan kartu `Gypsum` di UI DOM. |
| 9 | `BreadcrumbList` | Ada di 8 halaman `/produk*` dan cocok 1:1 dengan UI `<nav aria-label="Breadcrumb">`. Homepage (`/`) tidak memakai breadcrumb (sesuai praktik standar). | **PASS** | Pertahankan; opsional kaitkan `@id` breadcrumb pada `WebPage`/`CollectionPage`. |
| 10 | `FAQPage` & kesesuaian DOM | `/` (`4/4` `<details>`), `/produk/plafon-pvc/` (`4/4`), dan 6 kategori 4D (`3/3`) cocok 100% teks pertanyaan & jawabannya dengan elemen `<details>`/`<summary>` terlihat. | **PASS** | Pertahankan sinkronisasi 1:1 dengan konten UI. |
| 11 | `<title>` & `<meta description>` | Unik di 9/9 halaman, `<h1>` 1 per halaman, nol duplikasi, tetapi terlalu panjang (`title`: `71–86`, `desc`: `173–221`). | **NEEDS OPTIMIZATION** | Ringkas `<title>` ke kisaran `50–62` karakter dan `description` ke `130–158` karakter tanpa kehilangan akurasi/keyword utama. |
| 12 | Open Graph & Twitter metadata | Semua 9 halaman punya `og:title`, `og:description`, `og:url`, `og:type="website"`, `og:image` (`https://griyaalfath.com/...webp`), `twitter:card="summary_large_image"`, `twitter:title`, `twitter:description`, `twitter:image`. `og:title === title`, `og:description === desc`. | **PASS** *(catatan panjang ikut turun saat `SEO-05` dirapikan)* | Otomatis selaras saat `title` dan `description` dioptimalkan. |
| 13 | Duplikasi metadata antarrute | 9/9 `<title>` unik, 9/9 `description` unik, 9/9 `canonical` unik. Tidak ada `plafonpvcsolo.com` di 9 HTML `dist-astro/`. | **PASS** | Pertahankan unit check keunikan saat build. |
| 14 | Validitas JSON-LD & anti-halusinasi | Seluruh JSON-LD lolos `JSON.parse`. **0** `Offer`, **0** `price`, **0** `InStock`, **0** `AggregateRating`, **0** `Review`. | **PASS** | Pertahankan guardrail anti-halusinasi di validasi pasca-build. |

---

## 3. Catatan Penting Lainnya (Di Luar Scope Modifikasi 4E-E Jika Tidak Disetujui)

- **Internal Linking Homepage (`CategoriesSection.astro`):** Pada audit 4E-C tercatat kartu kategori di homepage (`/`) masih menautkan ke `wa.me` alih-alih `/produk/{slug}/`. Sesuai keputusan pengguna saat Gate 1 Phase 4E-D ("Opsi 1"), CTA kategori homepage dipertahankan apa adanya kecuali pengguna secara eksplisit meminta perubahan tambahan.
- **OG Image `.webp` vs `.jpg`:** Seluruh `og:image` kini memakai aset `.webp` lokal yang valid dan eksis. Tidak perlu mengubah format gambar saat ini agar tidak melanggar aturan pembekuan aset (`public/assets/`).
