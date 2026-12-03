# Homepage Wireframe (`https://griyaalfath.com/`)

**Document ID:** P3-WF-HOME-010  
**Positioning:** *"Supplier dan Distributor Material Plafon dan Interior untuk Kebutuhan Rumah hingga Proyek"* (B2C + B2B, Solo Raya).

---

## 1. Visual Hierarchy & Layout Rhythm (15 Sections)

```text
DESKTOP (1280px / 12-Col Bento + Editorial Flow)
┌────────────────────────────────────────────────────────────────────────────┐
│ [01] STICKY HEADER: Logo | Produk ▾ | Layanan ▾ | Proyek | Galeri |        │
│                     Tentang | Blog | Kontak | [CTA: Penawaran B2B / RFQ]  │
├────────────────────────────────────────────────────────────────────────────┤
│ [02] HERO BENTO SPLIT (7 cols + 5 cols)                                    │
│  ┌────────────────────────────────────┐ ┌────────────────────────────────┐ │
│  │ Badge: Supplier & Distributor      │ │ Clean Interior / Warehouse Photo│ │
│  │        Solo Raya                   │ │ (non-flyer 4:3, eager LCP)     │ │
│  │ H1: Solusi Material Plafon dan     │ │ [PENDING APPROVAL: Clean Photo]│ │
│  │ Interior untuk Kebutuhan Rumah     │ ├────────────────────────────────┤ │
│  │ hingga Proyek.                     │ │ Mini Bento: Hub Delanggu HQ +  │ │
│  │ Subheadline (B2C + B2B Solo Raya)  │ │ Layanan Retail & Partai Proyek │ │
│  │ [Jelajahi Produk] [Konsultasi/RFQ] │ └────────────────────────────────┘ │
│  └────────────────────────────────────┘                                    │
├────────────────────────────────────────────────────────────────────────────┤
│ [03] BUSINESS HIGHLIGHTS BENTO (4 x 3 cols = 12 cols, gapless)             │
│  [Retail & Grosir] [Merek Resmi] [Dukungan RFQ B2B] [Distribusi Solo Raya] │
├────────────────────────────────────────────────────────────────────────────┤
│ [04] PRODUCT CATEGORIES BENTO (Asymmetric 12-Col Grid, 8 Active Categories)│
│  ┌──────────────────────┐ ┌───────────────┐ ┌───────────────────────────┐  │
│  │ PLAFON PVC (Span 6)  │ │ WPC (Span 3)  │ │ WALL PANEL (Span 3)       │  │
│  └──────────────────────┘ └───────────────┘ └───────────────────────────┘  │
│  ┌──────────────┐ ┌──────────────────────┐ ┌─────────────────────────────┐ │
│  │ WALL MOULDING│ │ GYPSUM (Span 4)      │ │ BAJA RINGAN (Span 4)        │ │
│  │ (Span 4)     │ │                      │ │                             │ │
│  └──────────────┘ └──────────────────────┘ └─────────────────────────────┘ │
│  ┌────────────────────────────────┐ ┌───────────────────────────────────┐  │
│  │ GALVALUM & ATAP (Span 6)       │ │ AKSESORIS PLAFON (Span 6)         │  │
│  └────────────────────────────────┘ └───────────────────────────────────┘  │
├────────────────────────────────────────────────────────────────────────────┤
│ [05] FEATURED PRODUCTS GRID (4 Cols Clean Product Cards -> /produk/...)    │
│  [AF Series PVC] [Lamiwood] [Sakura] [JANUR WPC] [Lis JANUR] [Jayaboard]   │
│  [Kencana Baja]  [Wallboard 40cm] — Price: "Tanya Harga Ecer/Grosir"       │
├────────────────────────────────────────────────────────────────────────────┤
│ [06] WHY GRIYA ALFATH (Split 6+6: Foto Gudang 048 + Transparansi Spek)     │
├────────────────────────────────────────────────────────────────────────────┤
│ [07] DISTRIBUTION NETWORK (5-col Dark Hub Summary + 7-col Solo Raya Bento) │
│  Delanggu HQ (Verified) + [PENDING CONFIRMATION: Cabang Tlobong/Kartasura] │
├────────────────────────────────────────────────────────────────────────────┤
│ [08] B2B PROCUREMENT BANNER (Full-width Dark Slate #202C35 Bento)          │
│  Untuk Kontraktor, Developer & Toko Bangunan -> [Mulai Permintaan RFQ]     │
├────────────────────────────────────────────────────────────────────────────┤
│ [09] INSTALLATION SERVICES (Supporting Pillar Strip -> /layanan/*)         │
├────────────────────────────────────────────────────────────────────────────┤
│ [10] COST CALCULATOR & [11] PROJECT PORTFOLIO + [12] OPERATIONAL GALLERY   │
├────────────────────────────────────────────────────────────────────────────┤
│ [13] EDUCATIONAL ARTICLES (4-col Clean Cards) -> /blog/ & /{slug}          │
├────────────────────────────────────────────────────────────────────────────┤
│ [14] FAQ (Native <details> Linear Accordion) + [15] FINAL CTA & FOOTER     │
└────────────────────────────────────────────────────────────────────────────┘
```

### Tablet (`768px`) & Mobile (`320px / 360px / 390px`) Behavior
- **Tablet (`768px`):** Hero Bento menjadi `span 6` (teks penuh) di atas `span 6` (foto + highlight). Product Categories menjadi `Plafon PVC (span 6)`, kemudian 3 baris `span 3 + span 3`, lalu baris terakhir `[Aksesoris (span 3) + CTA "Semua Produk" (span 3)]`.
- **Mobile (`320px–390px`):** Semua blok stack vertikal 1 kolom penuh (`min-width: 0`). Hero CTA `[Jelajahi Produk]` dan `[Konsultasi & Penawaran]` menumpuk `width: 100%` (`min-height: 44px`). Tidak ada kartu yang meluap keluar viewport.

---

## 2. Guardrails & Content Placeholders Used on Homepage
- **Hero Visual:** `[PENDING IMAGE REPLACEMENT APPROVAL: Ganti plafon-pvc-interior-pemasangan-053 dengan foto interior/gudang bersih tanpa teks promo]`
- **Social Proof Counters / Badges:** Tidak menampilkan angka `1.000+ proyek`, `Rating 4.9/5`, atau `#1 Solo Raya` (status `Unverified/Rejected` di `BUSINESS_FACTS_REGISTER.xlsx`). Diganti fakta terverifikasi (*Pengadaan Eceran & Grosir*, *7 Wilayah Solo Raya*, *Merek Katalog Resmi*).
- **Warranty / GA Academy:** Bila disebut, ditandai `[PENDING CONFIRMATION: Ketentuan Garansi & GA Academy]` hingga disetujui owner.
- **Branch Network Tiles:** Hanya `Kantor Pusat Delanggu` yang menampilkan alamat lengkap + koordinat terverifikasi; 3 cabang lain (`Tlobong`, `Kartasura`, `Wonogiri`) bertanda `[PENDING CONFIRMATION: Alamat/Jam/Maps]`.
