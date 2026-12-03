# B2B Request for Quotation (RFQ) Requirements

**Document ID:** P1-RFQ-006  
**Target Route:** `/permintaan-penawaran/`  
**Primary Users:** Kontraktor, Developer Perumahan, Arsitek, Desainer Interior, Toko Bangunan, Reseller, Procurement Proyek, Pengelola Komersial.

---

## 1. Struktur Form Multi-Step (5 Tahapan Wajib)

### Step 1 — Informasi Perusahaan & PIC (*Company Information*)
| Field | Type | Validation | Notes |
|---|---|---|---|
| `companyName` | `text` | Required (min 2, max 120 chars) | Nama PT/CV/Toko/Instansi/Nama Kontraktor |
| `businessType` | `select` | Required (`Kontraktor`, `Developer`, `Arsitek / Interior`, `Toko Bangunan / Reseller`, `Proyek Komersial / Instansi`, `Lainnya`) | Segmentasi lead untuk routing harga grosir vs proyek |
| `picName` | `text` | Required (min 2, max 100 chars) | Nama Penanggung Jawab / Purchasing |
| `phoneWhatsapp` | `tel` | Required (format HP Indonesia valid: `08xx` / `628xx`, 10–15 digit) | Kontak aktif koordinasi |
| `email` | `email` | Optional (valid email format if filled) | Untuk pengiriman SPH / BoQ PDF |

### Step 2 — Kebutuhan Produk (*Product Requirements*)
| Field | Type | Validation | Notes |
|---|---|---|---|
| `categories` | `checkbox group` | Min 1 selected | Diambil dinamis dari daftar kategori aktif di `PRODUCT_TAXONOMY.md` (Plafon PVC, Aksesoris, Wall Panel, Wall Moulding, WPC, Gypsum, Baja Ringan, Galvalum) + Opsi Jasa Pemasangan (opsional) |
| `preferredBrands` | `checkbox / text` | Optional | Lamiwood, Sakura, Alfafon, JANUR, Jayaboard, Kencana, Motto, atau "Rekomendasi Griya Alfath" |
| `procurementMode` | `radio` | Required (`Material Saja (Grosir/Partai)`, `Material + Jasa Pemasangan`, `Kemitraan Reseller/Toko`) | Membedakan suplai barang vs subkon terpasang |

### Step 3 — Kuantitas & Spesifikasi (*Quantity & Specifications*)
| Field | Type | Validation | Notes |
|---|---|---|---|
| `itemLines` | `dynamic list` (1..20 rows) | Min 1 row | Tiap baris: Nama/Jenis Item, Estimasi Volume/Qty (angka positif > 0), Satuan (`Lembar`, `Dus/Box`, `Batang`, `m²`, `Paket`), Catatan kode motif/ukuran |
| `needTechnicalDocs` | `checkbox` | Optional | Membutuhkan dokumen SPH / Brosur Spesifikasi / Sampel Fisik |
| `projectNotes` | `textarea` | Optional (max 2000 chars) | Keterangan tambahan spesifikasi teknis |
| `boqAttachment` | `file` (Opsional Phase lanjut) | Deferred / Phase 5 | **Rekomendasi Phase 1:** Hindari file upload unauthenticated pada versi awal untuk menekan risiko keamanan shared hosting; sediakan alternatif paste rincian atau kirim dokumen via WA/Email resmi setelah submit RFQ. Jika upload diaktifkan di Phase 5, wajib whitelist PDF/XLSX/JPG ≤ 5 MB + magic-byte check + non-public storage! |

### Step 4 — Informasi Pengiriman & Jadwal (*Delivery Information*)
| Field | Type | Validation | Notes |
|---|---|---|---|
| `deliveryArea` | `select` | Required | Surakarta, Sukoharjo, Karanganyar, Klaten, Boyolali, Sragen, Wonogiri, Luar Solo Raya |
| `deliveryAddress` | `textarea` | Required (min 10, max 500 chars) | Alamat proyek / gudang / toko tujuan pengiriman |
| `fulfillmentType` | `radio` | Required (`Kirim ke Lokasi Proyek/Toko`, `Ambil Sendiri di Gudang/Cabang`) | Info metode logistik |
| `targetTimeline` | `select` | Required (`Segera (1-3 hari)`, `Minggu Ini`, `Bulan Ini`, `Tahap Perencanaan / Tender`) | Prioritas respon tim sales |

### Step 5 — Tinjauan & Kirim (*Review & Submit*)
- Menampilkan ringkasan lengkap Step 1–4 dengan tombol **"Ubah"** per bagian sebelum mengirim.
- Menampilkan status persetujuan privasi singkat (*"Data hanya digunakan untuk penyusunan penawaran Griya Alfath"* + link `/kebijakan-privasi/`).
- Saat submit:
  - Tombol masuk **Loading state** (`disabled`, spinner + `aria-busy="true"`).
  - Menjalankan proteksi spam (honeypot + timestamp check + rate limit / Turnstile jika dikonfigurasi).
  - Mengirim `POST /api/rfq` ke backend API.

---

## 2. States, Error Handling & Accessibility Rules
1. **Inline Field Validation:** Setiap step memvalidasi field terkait sebelum lanjut ke step berikutnya; pesan error tertaut ke input melalui `aria-describedby` dan fokus otomatis diarahkan ke field invalid pertama.
2. **Draft Persistence (`sessionStorage`):** Menyimpan progress form di browser sementara selama sesi agar tidak hilang jika user salah klik/refresh.
3. **Success State:** Menampilkan **Nomor Referensi RFQ** (mis. `RFQ-20261203-XXXX`), estimasi tindak lanjut tim sales, tombol cetak/salin ringkasan, dan opsi tombol *"Kirim Konfirmasi Ringkasan ke WhatsApp B2B"* sebagai pelengkap (**bukan** pengganti penyimpanan database!).
4. **Error State:** Jika API gagal (`500` / timeout / offline), tampilkan pesan error yang jelas dan aman (tanpa stack trace), pertahankan seluruh input user, izinkan *Retry*, dan sediakan jalur alternatif WhatsApp terverifikasi (`6282157249454` — dilarang memakai nomor dummy).
5. **Semantic Progress Stepper:** Gunakan `<ol>` dengan `aria-current="step"` untuk 5 langkah agar pembaca layar mengetahui posisi langkah aktif.
