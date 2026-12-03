# Final Target Sitemap Architecture — `griyaalfath.com`

**Document ID:** P2-MAP-003  
**Note on Status Tags:** Rute yang ditandai `[Verified Ready]` memiliki bukti konten/aset memadai. Rute bertanda `[Pending Business Confirmation]` hanya dipublikasikan setelah fakta bisnis (alamat/foto cabang, data produk GRC/PVC Marmer) diverifikasi oleh pemilik bisnis.

---

## 1. Visual Hierarchy Tree

```text
https://griyaalfath.com/
│
├── /tentang-kami/                       [Core Trust: Profil Supplier & Distributor]
│
├── /produk/                             [Product Discovery Hub — B2C & B2B]
│   ├── /produk/plafon-pvc/              [Active — 14 aset katalog]
│   ├── /produk/aksesoris-plafon/        [Active — 6 aset katalog]
│   ├── /produk/wall-panel/              [Active — 6 aset katalog]
│   ├── /produk/wall-moulding/           [Active — 7 aset katalog]
│   ├── /produk/wpc/                     [Active — 7 aset katalog]
│   ├── /produk/gypsum/                  [Active — 2 aset Jayaboard + specs]
│   ├── /produk/baja-ringan/             [Active — 7 aset Kencana/Motto/Bukit Truss]
│   ├── /produk/galvalum/                [Active — 3 aset Kencana]
│   ├── /produk/interior-dinding/        [Optional Hub / Alias ke Wall Panel & Moulding]
│   ├── /produk/[category]/[product-slug]/ [Product Detail Pages berbasis SKU/Seri Nyata]
│   └── [Deferred Categories — Jangan Publikasi Dulu: grc (butuh foto), pvc-marmer (butuh katalog), vinyl & spc (ditolak: 0 produk)]
│
├── /layanan/                            [Supporting Business Pillar: Instalasi Solo Raya]
│   ├── /layanan/pemasangan-plafon-pvc/
│   ├── /layanan/pemasangan-plafon-gypsum/
│   ├── /layanan/pemasangan-grc/
│   ├── /layanan/interior-dinding/
│   ├── /layanan/wall-moulding/
│   ├── /layanan/rangka-atap/
│   └── /layanan/kanopi/
│
├── /proyek/                             [Portfolio Hasil Instalasi & Studi Kasus Nyata]
│   └── /proyek/[slug-proyek]/           [Detail proyek lapangan terkurasi]
│
├── /galeri/                             [Dokumentasi Gudang, Stok, Pengiriman, Aktivitas (Filter + Modal + Media)]
│
├── /kalkulator/                         [Kalkulator Kebutuhan Material & Estimasi Pasang]
│
├── /permintaan-penawaran/               [B2B Procurement — 5-Step RFQ Wizard]
│
├── /cabang/                             [Jaringan Distribusi & Showroom Fisik]
│   ├── /cabang/delanggu/                [Active — HQ Verified]
│   ├── /cabang/tlobong/                 [Pending Confirmation detail alamat/jam/foto]
│   ├── /cabang/kartasura/               [Pending Confirmation detail jam/kontak/foto]
│   └── /cabang/wonogiri/                [Pending Confirmation detail alamat/jam/foto]
│
├── /area-layanan/                       [Hub Jangkauan Distribusi Solo Raya]
│   └── /area-layanan/[slug-area]/       [Maks 7 Kab/Kota Solo Raya — hanya jika konten unik berbasis cabang/proyek nyata; anti-doorway]
│
├── /blog/                               [Arsip Artikel 9/Halaman + Redirect 301 dari /blog-page]
│   ├── /blog/kategori/[category-slug]/  [8 Kategori Klaster Edukasi]
│   └── /blog/page/[num]/                [Paginasi HTML Statis Crawl-Friendly]
│
├── /{100-existing-article-slugs}        [PRESERVED 1:1 Root Article URLs dari sitemap.xml]
│
├── /faq/                                [Tanya Jawab Distributor, Pembelian Material, Pengiriman & Pemasangan]
├── /kontak/                             [Kontak Resmi, Multi-Admin WA & Form Survei/Konsultasi B2C]
├── /kebijakan-privasi/                  [Privacy & Penanganan Data Lead/RFQ]
└── /syarat-ketentuan/                   [Syarat Penawaran, Garansi & Pengiriman]
```

---

## 2. XML Sitemap Index Partitioning Strategy

Untuk skala dan kebersihan pemantauan Google Search Console pada `griyaalfath.com`, gunakan **Sitemap Index (`https://griyaalfath.com/sitemap-index.xml` atau `@astrojs/sitemap`)** yang terbagi logis:
1. `sitemap-core.xml`: `/`, `/tentang-kami/`, `/kalkulator/`, `/permintaan-penawaran/`, `/faq/`, `/kontak/`, `/proyek/`, `/galeri/`, `/kebijakan-privasi/`, `/syarat-ketentuan/`.
2. `sitemap-products.xml`: `/produk/`, kategori aktif, dan halaman detail produk terverifikasi.
3. `sitemap-services-local.xml`: `/layanan/*`, `/cabang/*` terverifikasi, `/area-layanan/*`.
4. `sitemap-articles.xml`: `/blog/`, kategori blog, dan seluruh 100 `/{slug}` artikel.

*(Catatan: Halaman paginasi `/blog/page/2/` dan halaman terima kasih/admin **tidak** perlu diprioritaskan di sitemap atau diset `noindex` jika filter query).*
