# Known Issues, Blocked Items & Limitations — Phase 4D

Dokumen ini mencatat secara transparan seluruh item yang ditahan, keterbatasan ruang lingkup Phase 4D, dan pengujian yang belum dapat diselesaikan di lingkungan lokal.

---

## 1. Kategori `BLOCKED BY DATA` (`NOT PASS`)

- **Rute Terblokir:** `/produk/gypsum/` (`Gypsum`)
- **Penyebab:**
  1. Hanya tersedia 2 berkas gambar pada inventaris (`katalog-plafon-pvc-gypsum-021` berupa foto rumah/ruang keluarga + logo Jayaboard, dan `036` berupa peta jaringan distribusi Indonesia). Tidak terdapat foto fisik produk papan gypsum maupun daftar SKU/varian.
  2. Ketebalan, dimensi lembar, tipe tahan lembap/api, serta merek gypsum lain selain Jayaboard masih bertanda `Needs Confirmation` (`BF-026`) pada dokumen bisnis.
  3. Dokumen `PHASE-5-SERVICE-2-GYPSUM-GRC.md` adalah draf layanan pemasangan dengan klaim umum dan ketentuan garansi belum disetujui (`BF-025`).
- **Tindakan yang Diperlukan Sebelum Implementasi:** Pengambilan foto produk fisik papan gypsum/rangka terkait di gudang atau unggah lembar brosur produk resmi yang memuat merek, tipe, ukuran (mis. lebar/panjang/tebal), dan daftar SKU terkonfirmasi.

---

## 2. Keterbatasan Cakupan Navigasi Phase 4A–4C (Dipertahankan Sesuai Scope Freeze)

- **Kartu Hub `/produk/` (`src/data/productCatalog.ts`):** Sesuai instruksi Phase 4D untuk tidak memodifikasi `src/data/productCatalog.ts` dan halaman Phase 4C `/produk/`, properti `isLiveRoute` pada `productCatalog.ts` untuk 6 kategori yang baru dirilis pada Phase 4D masih bernilai `false` (menampilkan tombol konsultasi WhatsApp pada halaman `/produk/` hingga pembaruan hub disetujui di fase/tugas sinkronisasi berikutnya).
- **Tautan Navigasi Global (`Header` MegaMenu & `Footer`):** Rute fase mendatang seperti `/brand/`, `/layanan/`, `/layanan/pasang-plafon-pvc/`, `/artikel/`, `/tentang-kami/`, dan `/kontak/` (serta `/produk/gypsum/`) masih mengembalikan `404` pada `dist-astro/` karena memang belum memasuki tahap implementasi (Phase 4E+).

---

## 3. Data Produk yang Masih Memerlukan Verifikasi Bisnis Lanjutan

- Harga eceran/proyek, tingkat stok real-time gudang Delanggu, dan dimensi batang spesifik profil tertentu (misal penampang Hollow Kisi-Kisi Motto `2×4`/`4×4`) sengaja ditampilkan sebagai **`Konfirmasi via Sales`** / **`partial`** agar tidak ada angka fiktif sebelum integrasi backend/API resmi pada fase mendatang.

---

## 4. Pengujian Lapangan (`NOT TESTED`)

- Pengukuran **Core Web Vitals Produksi** (LCP/INP/CLS pengguna riil melalui CrUX/PageSpeed Insights di shared hosting) serta **Google Rich Results Live URL Inspection** berstatus **`NOT TESTED`** hingga build dideploy ke domain produksi `https://griyaalfath.com`.
