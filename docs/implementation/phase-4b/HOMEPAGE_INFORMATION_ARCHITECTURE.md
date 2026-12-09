# HOMEPAGE INFORMATION ARCHITECTURE — PHASE 4B

## 1. Urutan & Hirarki Section Homepage (`/`)

| Urutan | Section ID | Komponen | Variasi Layout | Tujuan Komersial |
| --- | --- | --- | --- | --- |
| 1 | `Header` | `DesktopHeader.astro` + `MobileNavigation.tsx` | Sticky Bar (`65px` mobile / `77px` desktop) | Akses cepat brand, katalog, MegaMenu, mobile drawer, & WhatsApp |
| 2 | `hero-heading` | `HeroSection.astro` | Bento Split `7+5` desktop, `6` tablet, `1` mobile | Positioning supplier/distributor, `<h1>` utama, CTA katalog & WhatsApp, quick specs B2C/B2B, visual interior `loading="eager"` |
| 3 | `#keunggulan-layanan` | `ValueStripSection.astro` | Horizontal Hairline Strip `3`-kolom | Menonjolkan 3 fakta pengadaan: retail & proyek, 8 kategori material, serta opsi pendukung pemasangan |
| 4 | `#kategori-material` | `CategoriesSection.astro` | Asymmetric Bento `6+3+3 / 4+4+4 / 6+6` | Menyajikan 8 kategori material aktif (`Plafon PVC`, `Aksesoris Plafon`, `Wall Panel`, `Wall Moulding`, `WPC`, `Gypsum`, `Baja Ringan`, `Galvalum`) |
| 5 | `#seri-unggulan` | `SeriesHighlightSection.astro` | Product Grid `4`-kolom | Menampilkan 4 seri produk nyata berfoto katalog/sampel (`AF & IKP`, `WPC Seri J`, `JANUR Moulding`, `Bukit Truss C75`) |
| 6 | `#layanan-pemasangan` | `InstallationSupportSection.astro` | Editorial Split `5+7` (*Image-Led*) | Menjelaskan jasa pasang sebagai pelengkap pembelian material ("Material Saja" vs "Paket Terpasang") |
| 7 | `#galeri-visual` | `VisualGallerySection.astro` | Bento Photo Mosaic `6+3+3 / 6+6` | Menampilkan 5 foto bersih hasil pemasangan, interior, fasad HQ Delanggu, profil lis, dan lembar sampel motif |
| 8 | `#faq` | `FaqSection.astro` | Editorial `4+8` + Native `<details>` Linear Accordion | Menjawab 4 pertanyaan faktual non-spekulatif tentang material-only vs pemasangan, 8 kategori, konfirmasi harga/stok, & HQ Delanggu |
| 9 | `#konsultasi-whatsapp` | `ConsultationCtaSection.astro` | Dark Slate Band (`#202C35`) | Konversi akhir ke WhatsApp `0821-5724-9454` atau kembali meninjau kategori |
| 10 | `Footer` | `Footer.astro` | 4-Kolom Dark Footer | Navigasi arsitektur, HQ Delanggu, WhatsApp resmi |

---

## 2. Variasi Ritme Visual

Berbeda dengan Phase 4A yang hanya menguji grid kartu dasar, Phase 4B menggabungkan **5 pola komposisi berbeda** dalam satu alur halaman vertikal (`Bento Hero -> Editorial Rule Strip -> Asymmetric Bento Categories -> Uniform 4-Col Series Product Grid -> Split Image Showcase -> Photo Mosaic -> Native Linear Accordion -> Dark Band CTA`), sehingga struktur visual halaman terhindar dari tampilan template kartu berulang.
