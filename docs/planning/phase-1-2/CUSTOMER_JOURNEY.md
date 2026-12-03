# Customer Journey & Conversion Architecture (B2C & B2B)

**Document ID:** P1-CJ-005  
**Segments:** B2C (Retail / Pemilik Rumah / Swakelola) & B2B (Kontraktor / Developer / Arsitek / Desainer Interior / Toko Bangunan / Reseller / Procurement).

---

## 1. Perbedaan Kebutuhan & Jalur Konversi

| Dimensi | B2C (Retail & Rumah Tinggal) | B2B (Proyek, Kontraktor, Toko & Reseller) |
|---|---|---|
| **Tujuan Pengunjung** | Cari motif plafon/panel untuk rumah, pahami keunggulan bahan, hitung perkiraan anggaran ruangan, beli material eceran atau pesan jasa terima jadi. | Pengadaan volume besar/kontinu, cek ketersediaan merek/kode produk, minta harga grosir/partai, kirim spesifikasi BOQ, minta SPH/faktur resmi, atur pengiriman ke site/toko. |
| **Entry Point Utama** | Homepage (`/`), Halaman Produk (`/produk/*`), Kalkulator (`/kalkulator/`), Artikel Edukasi (`/{slug}`), Proyek (`/proyek/`). | Homepage Section B2B Procurement, Header/Nav CTA ("Penawaran B2B / RFQ"), Halaman Produk & Kategori (tab/button Grosir & Proyek), `/permintaan-penawaran/`. |
| **Alat Bantu Keputusan** | Kalkulator Estimasi Kebutuhan Material & Pasang, Galeri Proyek Riil, Tabel Komparasi PVC vs Gypsum vs GRC, Lokasi Cabang Terdekat. | Tabel Spesifikasi Teknis & Variasi Ukuran, Daftar Merek Resmi, Profil Jaringan Distribusi & Gudang, Form RFQ 5 Tahap. |
| **Konversi Utama** | 1. **WhatsApp Konsultasi / Order Material** (pre-filled dengan nama produk/hitungan kalkulator)<br>2. **Form Jadwal Survei / Konsultasi Singkat** (tersimpan di DB). | **Form Request for Quotation (RFQ) 5 Tahap** (`/permintaan-penawaran/`) tersimpan di DB + Referensi ID RFQ + Opsi follow-up WhatsApp B2B/Email. |

---

## 2. Alur B2C Journey (End-to-End)

```text
[1. Discovery]        User masuk via Google (artikel /{slug} atau /produk/plafon-pvc/) atau Homepage /
        │
        ▼
[2. Exploration]      Bandingkan kategori material (Plafon PVC, WPC, Gypsum, Lis) & cek kode motif/spesifikasi
        │
        ├──► Jalur Swakelola / Beli Material:
        │    [3a. Estimasi Bahan] Hitung kebutuhan lembar/batang/lis di /kalkulator/ -> Klik "Cek Harga Material via WA"
        │
        └──► Jalur Renovasi / Pasang Terima Jadi:
             [3b. Bukti & Layanan] Lihat /proyek/ (hasil pasang) & /layanan/ -> Hitung estimasi di /kalkulator/
                     │
                     ▼
             [4. Conversion] Kirim Form Survei/Konsultasi (POST /api/inquiry -> DB) ATAU WA Multi-Admin terarah
                     │
                     ▼
             [5. Fulfillment] Konfirmasi admin -> Survei/pengambilan barang di cabang terdekat Solo Raya
```

---

## 3. Alur B2B Procurement Journey (End-to-End)

```text
[1. Qualification]    Kontraktor / Toko / Procurement melihat positioning Distributor & Jaringan Gudang di / atau /produk/
        │
        ▼
[2. Spec Check]       Telusuri kategori produk (/produk/plafon-pvc/, /produk/baja-ringan/, dll.), merek & ukuran
        │
        ▼
[3. Initiate RFQ]     Klik CTA "Minta Penawaran Proyek / Grosir (RFQ)" dari Homepage, Navbar, atau Halaman Produk (membawa pre-selected product/category query param jika ada)
        │
        ▼
[4. 5-Step RFQ Flow]  Step 1: Info Perusahaan/PIC -> Step 2: Kebutuhan Produk -> Step 3: Kuantitas & Spek -> Step 4: Info Pengiriman -> Step 5: Review & Submit
        │
        ▼
[5. Backend Handling] Validasi -> Rate limit & Anti-spam -> Simpan ke DB (status: NEW_RFQ) -> Tampilkan Nomor Referensi RFQ & Ringkasan + Notifikasi ke Tim B2B
```

---

## 4. Aturan UX Pendukung Kedua Journey
- **Non-Dead-End Pages:** Tidak boleh ada halaman artikel (`/{slug}`), proyek (`/proyek/`), atau galeri (`/galeri/`) yang berakhir buntu. Setiap template memiliki jembatan kontekstual menuju `/produk/`, `/kalkulator/`, atau `/permintaan-penawaran/`.
- **Graceful Degradation (Progressive Enhancement):** Jika JavaScript gagal atau lambat di mobile, form inquiry tetap dapat disubmit standar/menampilkan kontak terverifikasi, dan link WhatsApp tetap menggunakan `<a href="https://wa.me/...">` dengan nomor terverifikasi (bukan `6281234567890`).
- **Dual-Context Calculator Enhancement:** Kalkulator (`/kalkulator/`) perlu mode atau tampilan jelas antara **Estimasi Kebutuhan Material Fisik (Lembar, Batang Hollow, Batang Lis)** untuk pembeli bahan/tukang dan **Estimasi Paket Terpasang** (hanya untuk paket yang harganya sudah terkonfirmasi).
