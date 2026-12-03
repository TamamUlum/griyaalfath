# RFQ, Contact/Inquiry & FAQ Wireframes

**Document ID:** P3-WF-CNV-014  
**Covers:** 5-Stage B2B RFQ Wizard (`/permintaan-penawaran/`), Contact & B2C Inquiry (`/kontak/`), FAQ Page (`/faq/`).

---

## Template 14 — B2B 5-Stage RFQ Wizard (`/permintaan-penawaran/`)

### Architecture & Layout (`max-width: 832px` Linear Guided Form + Summary Box)
- **Header Area:** `Breadcrumb` + `H1`: *"Permintaan Penawaran Material Proyek & Grosir (B2B RFQ)"* + Subheadline untuk kontraktor, developer, toko bangunan, reseller, dan procurement.
- **5-Step Progress Indicator (`RFQProgress` `<ol>`):**
  - Desktop (`≥ 768px`): `1. Perusahaan` → `2. Produk` → `3. Kuantitas & Spek` → `4. Pengiriman` → `5. Tinjau & Kirim` (`aria-current="step"`).
  - Mobile (`320–390px`): Ringkasan aktif *"Langkah X dari 5 — [Nama Step]"* + 5 bar segmen agar tidak berjejalan.

```text
STEP 1: Informasi Perusahaan & PIC
  - Nama Perusahaan / Toko / Kontraktor * [text]
  - Tipe Bisnis * [select: Kontraktor | Developer | Arsitek/Interior | Toko/Reseller | Komersial/Instansi | Lainnya]
  - Nama PIC / Purchasing * [text]
  - Nomor WhatsApp Aktif * [tel]  |  Email Perusahaan (opsional) [email]
  [Next: Pilih Kebutuhan Produk →]

STEP 2: Kebutuhan Produk (Hanya 8 Kategori Aktif Terverifikasi)
  - Jenis Material Dibutuhkan * [checkboxes 2-col desktop, 1-col mobile, 44px touch rows]
  - Merek / Seri Preferensi (opsional) [Lamiwood, Sakura, Alfafon, JANUR, Jayaboard, Kencana, Motto]
  - Skema Pengadaan * [radio: Material Saja Grosir | Material + Pemasangan | Kemitraan Toko/Reseller]
  [← Sebelumnya]  [Selanjutnya: Kuantitas & Spesifikasi →]

STEP 3: Kuantitas & Spesifikasi
  - Baris Item Kebutuhan (Dynamic repeater 1..20 baris, minimal 1):
    [Nama Item / Seri] | [Qty] | [Satuan: Lembar / Dus / Batang / m² / Unit] | [Catatan Kode/Ukuran] | [Hapus]
    [+ Tambah Baris Item]
  - [ ] Membutuhkan Dokumen Penawaran Resmi (SPH) / Brosur / Sampel Fisik
  - Catatan Teknis Tambahan [textarea]
  [← Sebelumnya]  [Selanjutnya: Informasi Pengiriman →]

STEP 4: Informasi Pengiriman & Jadwal
  - Wilayah Tujuan * [select Solo Raya / Luar Solo Raya]
  - Alamat Proyek / Toko / Gudang * [textarea]
  - Metode Pengambilan * [radio: Kirim ke Lokasi | Ambil Sendiri di Gudang/Cabang]
  - Perkiraan Kebutuhan / Timeline * [select: Segera | Minggu Ini | Bulan Ini | Tender/Perencanaan]
  [← Sebelumnya]  [Selanjutnya: Tinjau & Kirim →]

STEP 5: Tinjau & Kirim (`RFQSummary`)
  - Kartu ringkasan Step 1–4 masing-masing disertai tombol [Ubah Step]
  - [x] Persetujuan kebijakan privasi (/kebijakan-privasi/)
  - [SUBMIT: Kirim Permintaan Penawaran B2B] (Loading spinner aria-busy + honeypot hidden)
```

### Confirmation & Failure States
- **Success:** Menampilkan nomor tiket `RFQ-YYYYMMDD-XXXX`, ringkasan produk, info tindak lanjut tim B2B, tombol *"Cetak / Simpan Ringkasan"*, serta tombol opsional *"Kirim Konfirmasi ke WhatsApp B2B"*.
- **Validation / Error:** Validasi per step sebelum lanjut; pesan error tertaut `aria-describedby` + `role="alert"`; jika API down, input **tetap tersimpan** di `sessionStorage`, muncul opsi *Coba Lagi* dan WA resmi (`6282157249454`).

---

## Template 15 — Contact & B2C Inquiry Page (`/kontak/`)
- **Desktop Split Bento (5 cols Info + 7 cols Inquiry Form):**
  - **Kolom Kiri:** Kartu Kontak Resmi (WhatsApp Konsultasi/Survei/Material dari `siteConfig`, `[PENDING CONFIRMATION: Email & Admin Kedua]`), Jam Operasional (`Senin–Sabtu 08.00–17.00`), Kartu HQ Delanggu (Verified) + link `/cabang/` + tautan jalur B2B (`/permintaan-penawaran/`).
  - **Kolom Kanan (`InquiryForm`):** Nama Lengkap*, No. WhatsApp*, Kota/Kabupaten (Solo Raya), Kebutuhan (`Beli Material`, `Konsultasi & Survei Pasang`, `Lainnya`), Estimasi Luas/Kebutuhan, Catatan.
- **Mobile (`320–390px`):** Form tampil pertama (atau CTA WA cepat di atas + Form lalu info alamat) dengan semua input `min-height: 44px` dan stack 1 kolom.

---

## Template 16 — FAQ Page (`/faq/`)
- **Layout:** `Breadcrumb` + `H1` + Category Filter Tabs (`Semua`, `Pembelian Material & Grosir`, `Pengiriman & Cabang`, `Spesifikasi Produk`, `Jasa Pemasangan & Survei`).
- **Accordion Engine:** Elemen HTML native **`<details>` + `<summary>`** (0 KB JS!), padding summary ≥ `14px 16px` (`min-height: 48px`), fokus jelas, ikon panah `aria-hidden="true"` yang berputar halus (dihormati `prefers-reduced-motion`).
- **Price Integrity:** FAQ tidak boleh mencantumkan angka lama `Rp 150.000 - Rp 250.000`; menggunakan fakta harga terverifikasi atau penanda `[PENDING CONFIRMATION: Verifikasi Tarif Layanan]`.
- **Bottom Conversion Bento:** Dual box — *Belum menemukan jawaban? Chat Tim Kami* (B2C) vs *Ajukan RFQ Proyek* (B2B).
