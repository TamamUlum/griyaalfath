# Content Hierarchy & Taxonomy Architecture — Griya Alfath

**Document ID:** P2-CH-005  
**Purpose:** Memastikan setiap tipe konten memiliki struktur halaman, tanggung jawab informasi, serta pembedaan tegas antar-entitas (*Products vs Services vs Projects vs Gallery vs Branches vs Articles*).

---

## 1. Perbedaan Tegas 6 Pilar Konten (Anti-Overlap Rule)

| Entitas | Path Induk | Fokus Utama | Apa yang BOLEH & TIDAK BOLEH Ada |
|---|---|---|---|
| **Products (Material)** | `/produk/` | Spesifikasi material fisik, seri/kode motif, dimensi, merek, varian, pembelian eceran & grosir | **Boleh:** Brosur swatch, kode motif, satuan jual, jembatan ke layanan pasang & RFQ.<br>**Dilarang:** Tutorial pasang panjang lebar atau klaim stok/harga fiktif. |
| **Services (Jasa Pasang)** | `/layanan/` | SOP pemasangan, standar rangka/teknisi, lingkup pengerjaan terima beres, survei gratis | **Boleh:** Detail metode kerja (miter 45°, laser level, kompon 3 lapis), jembatan ke material terkait.<br>**Dilarang:** Menyamarkan jasa pasang sebagai profil perusahaan utama. |
| **Projects (Portofolio)** | `/proyek/` | Dokumentasi **hasil jadi instalasi** di rumah/masjid/kantor/ruko Solo Raya | **Boleh:** Foto proyek lapangan asli, lokasi kecamatan/kabupaten, jenis ruang, material terpasang.<br>**Dilarang:** Memasukkan poster promo AI (`101`, `102`) atau foto gudang mentah di sini. |
| **Gallery (Operasional)** | `/galeri/` | Dokumentasi **aktivitas bisnis distributor**: gudang stok, loading armada, pengiriman, showroom, tim | **Boleh:** Foto gudang mural (`048`), foto tim (`047`, `052`), aktivitas logistik, video operasional jika tersedia; pertahankan **filter & modal lightbox**.<br>**Dilarang:** Mengganti peran `/proyek/` atau memuat dokumen kas sensitif. |
| **Branches (Cabang)** | `/cabang/` | Informasi faktual titik fisik showroom/gudang untuk kunjungan pelanggan & tukang | **Boleh:** Alamat terverifikasi, koordinat Google Maps, jam buka, area layanan hub, foto lokasi.<br>**Dilarang:** Klaim cabang yang belum terverifikasi atau jam fiktif. |
| **Articles (Blog)** | `/blog/` & `/{slug}` | Edukasi mendalam (*Informational / How-to / Comparison / Problem-solving*) | **Boleh:** Artikel 750–1500 kata, tabel teknis, TOC, tautan internal ke `/produk/` & `/layanan/`.<br>**Dilarang:** Keyword stuffing atau thin content < 300 kata. |

---

## 2. Arsitektur 15 Seksi Homepage (`/`) & Variasi Layout

Menyeimbangkan **Editorial Readability**, **Product-Led Discovery**, dan **Bento Box Composition** tanpa memaksa semua seksi terlihat seragam:

| Order | Section Name | Layout Pattern | Core Content |
|---:|---|---|---|
| 01 | Header & Navigation | Single-row sticky bar | Logo, Produk dropdown, Layanan, Proyek, Galeri, Tentang, Blog, Kontak, CTA RFQ |
| 02 | Hero Section | **Bento Split 7:5** | H1: *"Solusi Material Plafon dan Interior untuk Kebutuhan Rumah hingga Proyek."*, subheadline distributor Solo Raya, CTA *Jelajahi Produk* & *Konsultasi & Penawaran*, foto interior bersih (non-flyer) |
| 03 | Business Highlights | **Bento 4-Tile Strip** (Warm Stone `#EFECE4` & White) | 4 sorotan faktual bisnis: Pengadaan Retail & Grosir, Pilihan Merek Resmi, Dukungan Proyek B2B, Jaringan Distribusi Solo Raya *(tanpa klaim "#1" atau angka palsu)* |
| 04 | Product Categories | **Asymmetric Bento Grid (12-col)** | Plafon PVC (tile utama 2x) + WPC, Wall Panel, Wall Moulding, Gypsum, Baja Ringan, Galvalum, Aksesoris |
| 05 | Featured Products | **Clean Product Grid (4-col)** | 8 seri produk terkurasi dari katalog nyata (`AF/IF`, `Lamiwood`, `Sakura`, `JANUR WPC`, `JANUR Lis`, `Jayaboard`, `Kencana`, `Motto`) -> detail & WA/RFQ |
| 06 | Why Choose Griya Alfath | **Split Editorial + Checklist** | Penjelasan kualitas material standar pabrikan, transparansi spesifikasi, layanan satu pintu bahan + aplikasi |
| 07 | Distribution Network | **Bento Map/Hub Showcase** | Kantor Pusat Delanggu + ringkasan jangkauan 7 wilayah Solo Raya & cabang terkonfirmasi menuju `/cabang/*` |
| 08 | B2B Procurement Banner | **Full-Width Dark Architectural Bento (`#202C35`)** | Khusus Kontraktor, Developer, Toko Bangunan, Reseller -> highlight harga grosir, dukungan BOQ/SPH, tombol langsung ke `/permintaan-penawaran/` (RFQ 5 Langkah) |
| 09 | Installation Services | **Supporting Service Strip / Cards** | 6–7 layanan pemasangan pendukung (Plafon PVC, Gypsum, GRC, Partisi/WPC, Moulding, Rangka Atap) menuju `/layanan/*` |
| 10 | Cost Calculator Teaser | **Interactive Preview Split** | Cuplikan `/kalkulator/` langsung atau card interaktif untuk estimasi bahan & pasang |
| 11 | Project Portfolio | **Clean Photo Grid (`4:3`)** | 4–6 foto proyek lapangan asli (tanpa flyer) -> `/proyek/` |
| 12 | Operational Gallery | **Asymmetric Media Bento** | Cuplikan aktivitas gudang & tim (`048`, `047`, `052`) -> `/galeri/` |
| 13 | Educational Articles | **3–4 Column Editorial Grid** | 4 artikel pillar terbaik -> `/blog/` & `/{slug}` |
| 14 | FAQ | **Linear Native `<details>` Accordion** | 5–6 FAQ terpadu (pembelian bahan grosir/eceran, pengiriman, survei & pemasangan) |
| 15 | Final CTA & Footer | **Split Dual-Path CTA + 4-Col Footer** | Jalur B2C (WhatsApp / Konsultasi) + Jalur B2B (`/permintaan-penawaran/`) |
