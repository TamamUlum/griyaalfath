# Product Page Wireframes (`/produk/`, `/produk/[category]/`, `/produk/[category]/[slug]/`)

**Document ID:** P3-WF-PROD-011  
**Active Categories Constraint:** Hanya **8 kategori terverifikasi** (`plafon-pvc`, `aksesoris-plafon`, `wall-panel`, `wall-moulding`, `wpc`, `gypsum`, `baja-ringan`, `galvalum`). Kategori `grc`, `pvc-marmer`, `vinyl`, dan `spc` **tidak** ditampilkan sampai ada bukti katalog & persetujuan bisnis.

---

## Template 2 — Product Listing Hub (`/produk/`)

### Desktop (`1024px–1920px`)
```text
[Breadcrumb: Beranda / Katalog Produk]
[H1: Katalog Material Plafon, Dinding & Rangka Konstruksi]
[Subtitle: Pilihan material untuk kebutuhan renovasi rumah (retail/eceran) hingga suplai grosir proyek di Solo Raya]

[Category Quick-Jump Bento Pills: Semua (48) | Plafon PVC | WPC | Wall Panel | Wall Moulding | Gypsum | Baja Ringan | Galvalum | Aksesoris]

┌──────────────────────────┬──────────────────────────────────────────────────┐
│ SIDEBAR FILTER (280px)   │ TOP BAR: [Search Box: Cari kode/merk/produk...]  │
│ (React Island)           │          [Sort: Rekomendasi | Nama A-Z]          │
│                          │ Result count aria-live: "Menampilkan 48 produk"  │
│ [x] Semua Kategori       ├──────────────────────────────────────────────────┤
│ [ ] Plafon PVC (14)      │ PRODUCT GRID (3 Cols Desktop)                    │
│ [ ] WPC (7)              │ ┌────────────┐ ┌────────────┐ ┌────────────┐    │
│ [ ] Wall Moulding (7)    │ │ [Contain   │ │ [Contain   │ │ [Contain   │    │
│ [ ] Baja Ringan (7)      │ │  4:3 Img]  │ │  4:3 Img]  │ │  4:3 Img]  │    │
│ ...                      │ │ Brand Badge│ │ Brand Badge│ │ Brand Badge│    │
│                          │ │ H2 Title   │ │ H2 Title   │ │ H2 Title   │    │
│ MEREK TERVERIFIKASI:     │ │ Unit/Seri  │ │ Unit/Seri  │ │ Unit/Seri  │    │
│ [ ] Lamiwood             │ │ Harga:     │ │ Harga:     │ │ Harga:     │    │
│ [ ] Sakura / Alfafon     │ │ Tanya CS   │ │ Tanya CS   │ │ Tanya CS   │    │
│ [ ] JANUR / Jayaboard    │ │ [Detail]   │ │ [Detail]   │ │ [Detail]   │    │
│ [ ] Kencana / Motto      │ └────────────┘ └────────────┘ └────────────┘    │
│                          │ [Pagination (< 44x44px buttons >)]              │
│ SEGMENTS: [B2C] [B2B]    │ [B2B CTA Strip: Butuh daftar harga grosir? RFQ]  │
└──────────────────────────┴──────────────────────────────────────────────────┘
```

### Mobile (`320px–390px`) & Tablet (`768px`)
- **Mobile:** Sidebar filter disembunyikan di balik tombol **"Filter & Merek (0 aktif)"** (`min-height: 44px`) yang membuka accordion/drawer filter agar *Product Search* dan *Product Grid* (1 kolom, tablet 2 kolom) langsung terlihat di atas.
- **No Price Sort:** Sortir harga dihilangkan karena `priceDisplay` masih `null` (*Tanya Harga Ecer/Grosir*).
- **Empty State:** Menampilkan pesan *"Tidak ada produk cocok untuk filter Anda"* + tombol `[Reset Filter]` + CTA WhatsApp cek stok manual.

---

## Template 3 — Product Category Page (`/produk/[category]/`)

Struktur halaman kategori (mis. `/produk/plafon-pvc/`):
1. **Header Kategori Bento:** `Breadcrumb` (`/produk/plafon-pvc/`) + `H1` Kategori + ringkasan aplikasi ruangan & keunggulan material + dual CTA (*Konsultasi Retail WA* & *Permintaan Grosir B2B*).
2. **Filter Merek & Pencarian Dalam Kategori:** Filter otomatis terkunci pada kategori aktif, menampilkan filter Merek/Seri yang tersedia di kategori tersebut.
3. **Grid Produk Kategori (`ProductGrid`):** Menampilkan produk terverifikasi dalam kategori tersebut (`ProductCard` dengan framing `contain`).
4. **Panduan Spesifikasi Kategori & Silo Bridge:**
   - Tabel spesifikasi ringkas yang terverifikasi (mis. standar dimensi papan PVC *bila dikonfirmasi*) + `[PENDING CONFIRMATION]` untuk bidang belum terkonfirmasi.
   - **Service Bridge Card:** *"Perlu tim aplikator sekaligus? Lihat layanan [Pemasangan Plafon PVC](/layanan/pemasangan-plafon-pvc/)"*.
   - **Related Categories & Articles:** Tautan ke kategori pelengkap (mis. *Aksesoris Plafon*, *Baja Ringan Hollow*) dan artikel panduan terkait.

---

## Template 4 — Product Detail Page (`/produk/[category]/[slug]/`)

### Desktop (`1024px+` — 2-Column Gallery Left + Details Right)
```text
[Breadcrumb: Beranda / Produk / Plafon PVC / Plafon PVC Seri AF-20001..20080]
┌─────────────────────────────┬───────────────────────────────────────────┐
│ LEFT: ProductGallery (6col) │ RIGHT: Product Details & CTAs (6 cols)    │
│                             │ [Brand Badge: e.g. Lamiwood / PENDING]    │
│ ┌─────────────────────────┐ │ [H1: Nama Produk Lengkap]                 │
│ │  Main Image (1:1 / 4:3) │ │ [Kode Seri / SKU: IF Verified else Hide] │
│ │  object-fit: contain    │ │ [Harga: Hubungi untuk Harga Ecer/Grosir]  │
│ │  + [Zoom Button 44x44]  │ │ [Ketersediaan: Konfirmasi Ketersediaan]   │
│ └─────────────────────────┘ │ [VariantSelector: Seri/Ukuran (if any)]   │
│ [Thumb1] [Thumb2] [Thumb3]  │                                           │
│                             │ CTA BOX:                                  │
│                             │ [WA: Tanya Harga & Stok Varian Ini]       │
│                             │ [B2B: Tambah ke Permintaan RFQ Proyek]    │
│                             │                                           │
│                             │ [Semantic Spec Table: Merek, Unit, Dim]   │
└─────────────────────────────┴───────────────────────────────────────────┘
[Description & Aplikasi Ruangan (Editorial Text max 70ch)]
[Related Products Grid (4 cols)] + [Service Bridge Banner]
```

### Mobile (`320px–390px`) & Tablet (`768px`)
- **Stacking Order:** Breadcrumb → **ProductGallery** di paling atas → Brand + `H1` + Price/Stock inquiry label → Variant Selector (`flex-wrap: wrap`, min `44px` height chips) → Dual Conversion CTA (100% width stack) → Semantic `<table>` spesifikasi (`overflow-x: auto`) → Deskripsi → Produk Terkait.
- **Anti-Hallucination Check:** Jika `sku === null`, `priceDisplay === null`, atau `dimensions === null`, tidak menampilkan angka palsu; hanya merender atribut terverifikasi.
