# Branch, Area, Blog & Article Wireframes

**Document ID:** P3-WF-BA-013  
**Covers:** Branch Listing (`/cabang/`), Branch Detail (`/cabang/[slug]/`), Blog Archive (`/blog/` & `/blog/page/[n]/`), Article Detail (`/{100-existing-slugs}`).

---

## Template 10 — Branch Listing (`/cabang/`)
- **Layout:** Bento Grid jaringan distribusi Griya Alfath di Solo Raya (`Delanggu HQ` sebagai *Featured Span 6 Tile* + cabang terkonfirmasi lainnya).
- **Status Integrity Gate (Strict!):**
  - `Kantor Pusat Delanggu` (`/cabang/delanggu/`) menampilkan alamat lengkap terverifikasi (`Jl. Raya Delanggu Utara Jl. Mondokaki No.330, Kendon...`), jam operasional (`Senin–Sabtu 08.00–17.00 WIB`), koordinat, dan foto gudang `048`.
  - Cabang `Tlobong (Delanggu 88)`, `Kartasura`, dan `Wonogiri` ditampilkan pada wireframe dengan slot `[PENDING CONFIRMATION: Alamat Lengkap, Jam Buka, Link Google Maps, Nomor Cabang, Foto Lokasi]` dan **tidak boleh dipublikasikan sebagai halaman aktif** sebelum dikonfirmasi pemilik bisnis di `DEC-02`.
- **Mobile (`320–390px`):** Kartu cabang stack 1 kolom penuh dengan tombol `"Buka Google Maps"` & `"Chat Cabang"` minimal `44px` tinggi.

---

## Template 11 — Branch Detail (`/cabang/[slug]/`)
- **Desktop Split (7 cols Info + 5 cols Photo & Map Summary):**
  - `Breadcrumb` (`/cabang/delanggu/`) + `H1` Nama Cabang.
  - Alamat Lengkap, Jam Operasional, Kontak WhatsApp Terverifikasi, Tautan *"Buka Rute di Google Maps"* (`rel="noopener noreferrer"`).
  - Foto Lokasi Nyata (`griya-alfath-profil-pemasangan-048-1280w.webp` untuk Delanggu HQ).
  - Daftar Layanan & Pengambilan Material di Lokasi (*Pembelian Material Ecer/Grosir*, *Cek Sampel Fisik*, *Penjadwalan Survei Area Terdekat*). *(Jangan membuat klaim ketersediaan stok per cabang tanpa data ERP!)*
  - Area Layanan Terkait + CTA menuju `/produk/` dan `/permintaan-penawaran/`.

---

## Template 12 — Blog Archive (`/blog/`, `9 posts/page`)
- **Technical Continuity:** Mempertahankan paginasi **9 artikel per halaman** (`BlogPage.jsx`) dengan upgrade **HTML statis pre-rendered** (`/blog/`, `/blog/page/2/`, ..., `/blog/page/12/`) serta URL filter kategori `/blog/kategori/[slug]/`.
- **Layout Structure:**
  1. `Breadcrumb` + `H1`: *"Pusat Panduan & Artikel Material Plafon Interior"*.
  2. **Toolbar Pencarian & Filter Kategori:** Search bar + pill filter 8 kategori edukasi (`Fundamental`, `Installation`, `Design`, `Maintenance`, `Local Intent`, `Gypsum`, `Kitchen Set & Interior`, `Rangka Baja Ringan`) — semua chip ≥ `44px` tinggi, wrap rapi di `320px`.
  3. **Grid Artikel (Bukan Bento Asimetris!):** `3 cols` desktop (`span 4` × 3 baris = 9 kartu seimbang), `2 cols` tablet, `1 col` mobile. Kartu memakai `ArticleCard` bersih (gambar `16:9` bersih tanpa flyer, badge kategori `#FFFFFF` on `#202C35` atau `#EFECE4`, `<time>`, durasi baca, `<h2>` judul, excerpt left-aligned).
  4. **Static URL Pagination:** `<a href="/blog/page/2/">` dst. dengan target `44×44px` dan `aria-current="page"`.

---

## Template 13 — Article Detail (`/{slug}` — Preserved 100 Root URLs)
- **Reading-First Linear Editorial Layout (TIDAK Dipaksa Bento Card!):**
```text
DESKTOP (1280px)
[Breadcrumb: Beranda / Blog / Kategori / Judul Artikel]
┌────────────────────────────────────────────────────────┬──────────────────┐
│ MAIN EDITORIAL COLUMN (max 760px, left-aligned)        │ STICKY SIDEBAR   │
│ [Category Badge] [H1: Judul Artikel Lengkap]           │ (320px Desktop)  │
│ Author: Tim Teknis Griya Alfath • Waktu Baca • Share   │                  │
│ ┌────────────────────────────────────────────────────┐ │ [Daftar Isi TOC] │
│ │ Featured Image (16:9 Clean Photo, 960w/1280w)      │ │  1. ...          │
│ └────────────────────────────────────────────────────┘ │  2. ...          │
│ [Lead Paragraph]                                       │ ──────────────── │
│ [Article Body Markdown -> Static HTML: H2, H3, P,      │ [Product Bridge] │
│  Overflow-Safe Tables, Callouts, Blockquotes]          │ Material Terkait │
│                                                        │ -> /produk/.../  │
│ [Conversion CTA Box (#202C35 Dark Surface)]            │ -> /permintaan-  │
│  B2C: Kalkulator / WA  |  B2B: Ajukan Penawaran RFQ    │    penawaran/    │
│ [Author Bio Box — Fakta Solo Raya Terverifikasi]       │                  │
│ [Related Articles (3 Cards Grid)]                      │                  │
└────────────────────────────────────────────────────────┴──────────────────┘
```
- **Mobile (`320px–768px`):** Sidebar ditarik: `[ArticleTOC]` ditempatkan sebagai `<details>` lipat di atas paragraf isi, sementara `[Product & Service Bridge]` muncul setelah isi artikel. Semua tabel artikel dibungkus `<div class="table-scroll">` (`overflow-x: auto`).
- **Toast Share (No `alert()`):** Tombol Bagikan menyalin `https://griyaalfath.com/{slug}` dan menampilkan status non-blocking `aria-live="polite"` *"Tautan disalin"*.
