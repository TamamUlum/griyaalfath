# Service, Project & Gallery Wireframes

**Document ID:** P3-WF-SPG-012  
**Covers:** Service Listing (`/layanan/`), Service Detail (`/layanan/[slug]/`), Project Listing (`/proyek/`), Project Detail (`/proyek/[slug]/`), Operational Gallery (`/galeri/`).

---

## Template 5 — Service Listing (`/layanan/`)
- **Positioning Header:** Menjelaskan peran layanan pemasangan sebagai **Pilar Pendukung One-Stop Solution** bagi pembeli material Griya Alfath di Solo Raya.
- **Bento Service Grid (7 Layanan Terencana):**
  - Row 1 (`span 6 + span 6` desktop): `Pemasangan Plafon PVC` + `Pemasangan Plafon Gypsum`
  - Row 2 (`span 4 + span 4 + span 4` desktop): `Pemasangan GRC` + `Interior Dinding & WPC/Partisi` + `Wall Moulding`
  - Row 3 (`span 6 + span 6` desktop): `Rangka Atap Baja Ringan` + `Kanopi & Atap Galvalum`
- **Isi Kartu Layanan:** Foto pekerjaan nyata bersih (`4:3`), judul layanan, 3 poin lingkup kerja, dan link ke `/layanan/[slug]/` + tautan material terkait di `/produk/`.
- **Process Bento Strip:** 5 Langkah SOP standar (Konsultasi → Survei Pengukuran → Penawaran/SPK → Instalasi → Serah Terima).

---

## Template 6 — Service Detail (`/layanan/[slug]/`)
- **Layout:**
  1. **Hero Split (7+5):** `H1` layanan lokal Solo Raya, subheadline, foto proyek bersih, CTA *Jadwalkan Konsultasi/Survei* & *Hitung Estimasi* (`/kalkulator/`).
  2. **Masalah & Standar Teknis Kerja:** Konten terstruktur dari `docs/PHASE-5-SERVICE-1..4` (tanpa klaim `#1` atau kata hiperbolis).
  3. **Material Digunakan (*Service-to-Product Bridge*):** Kartu tautan langsung ke produk material terkait (`/produk/.../`) + tombol *Beli Material Saja (Grosir/Ecer)*.
  4. **Estimasi Paket Biaya:** Tabel transparan (**Hanya** menampilkan angka bila sudah `Approved for Publication`; saat ini diberi penanda `[PENDING CONFIRMATION: Verifikasi Daftar Harga Layanan Final]` atau *"Minta Estimasi Sesuai Ukuran Ruangan"*).
  5. **Klaim Garansi / Sertifikasi:** `[PENDING CONFIRMATION: Syarat Tertulis Garansi 1 Tahun / GA Academy]` sampai dikonfirmasi pemilik.
  6. **Proyek Terkait (`/proyek/`) + Native `<details>` FAQ + Contextual CTA.**

---

## Template 7 — Project Listing (`/proyek/`)
- **Fungsi Khusus:** Dokumentasi **hasil pemasangan nyata** di Solo Raya (terpisah total dari `/produk/` dan `/galeri/`).
- **Toolbar Filter (React Island ringan atau link kategori):** `Semua` | `Plafon PVC` | `Drop Ceiling & LED` | `Wall Panel WPC` | `Gypsum & Partisi` | `Baja Ringan`.
- **Clean `ProjectCard` Grid (`3 cols` desktop, `2 cols` tablet, `1 col` mobile):**
  - Bagian Atas: Foto lapangan bersih `4:3` (memperbaiki duplikasi `115`/`116` & melarang flyer `101`!).
  - Bagian Bawah (Surface `#FFFFFF`, tidak menutupi foto!): Tag Kategori + Judul Proyek + Lokasi Kecamatan/Kabupaten + Material Dipakai (link `/produk/...`) + link *"Lihat Detail Proyek →"*.

---

## Template 8 — Project Detail (`/proyek/[slug]/`)
- **Struktur:**
  - `Breadcrumb` (`/proyek/[slug]/`) + `H1` Judul Proyek + Badge Lokasi & Jenis Bangunan.
  - **Main Photo Showcase** + galeri sudut foto lapangan (bila >1 foto).
  - **Bento Ringkasan Spesifikasi Proyek (2 cols / 4+8):** Lokasi, Kategori Pekerjaan, Material Terpasang (link ke halaman `/produk/`), Layanan Terkait (`/layanan/`), Catatan Kondisi Ruangan *(hanya data faktual yang tersedia, jangan mengarang luas/tanggal proyek yang tidak tercatat!)*.
  - **CTA Konversi:** *"Ingin model atau material serupa untuk proyek Anda?"* → B2C (`/kontak/` / `/kalkulator/`) & B2B (`/permintaan-penawaran/`).

---

## Template 9 — Operational Gallery (`/galeri/`)
- **Fungsi Khusus:** Dokumentasi **aktivitas operasional distributor** (Gudang & Stok, Showroom, Tim & Lapangan, Material Swatch, Video Operasional bila tersedia).
- **Fitur Wajib Dipertahankan:**
  1. **Interactive Filter Bar** (`Semua`, `Gudang & Armada`, `Aktivitas Pemasangan`, `Sampel Material`, `Tim Workshop`; tombol ≥ `44px` wrapping rapi di `320px`).
  2. **Clean Bento Masonry/Grid Gallery (`4:3` tiles):** Menampung foto (`griya-alfath-profil-pemasangan-048`, `047`, `052`, foto instalasi bersih) serta badge penanda bila item berupa video (saat aset video ditambahkan kelak).
  3. **Accessible `GalleryLightbox` Modal:** Membuka gambar `1280w`/`full` atau pemutar video dengan `role="dialog"`, focus trap, caption deskriptif, tombol `Prev` / `Next` (`44×44px`), dan penutupan tombol `Escape`.
- **Anti-Leak Check:** Tetap mematuhi daftar pengecualian 26 file sensitif (`docs/excluded-reference-assets.json`).
