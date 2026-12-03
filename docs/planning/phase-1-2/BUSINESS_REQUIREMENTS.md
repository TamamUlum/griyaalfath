# Business Requirements Document (BRD) — Griya Alfath Redesign

**Document ID:** P1-BRD-001  
**Project:** Griya Alfath Website Redesign (`E:\Alfath Plafon PVC Solo\Draft Web\Website`)  
**Prepared:** 2026-12-03  
**Status:** Phase 1 Planning Baseline (Documentation Only)

---

## 1. Executive Business Positioning (LOCKED)

- **Brand Name:** Griya Alfath (Business Identity: *Plafon PVC Solo*)
- **Primary Positioning:** **"Supplier dan Distributor Material Plafon dan Interior untuk Kebutuhan Rumah hingga Proyek."**
- **Core Business Pillar:** Penyediaan & distribusi material plafon, partisi, panel dinding, aksesoris, serta rangka baja ringan/galvalum untuk pembelian eceran (*retail*), tukang/aplikator, toko bangunan/reseller, dan pengadaan proyek (*B2B procurement*).
- **Supporting Business Pillar:** Jasa pemasangan plafon PVC, plafon gypsum/GRC, partisi dinding, wall moulding/WPC, dan rangka atap baja ringan terima jadi bergaransi di Solo Raya.
- **Approved Canonical Domain:** `https://griyaalfath.com/` (migrasi terkendali dari domain existing `https://plafonpvcsolo.com/`).
- **Primary Target Geography:** **Solo Raya** (Surakarta, Sukoharjo, Karanganyar, Klaten, Boyolali, Sragen, Wonogiri).

---

## 2. Strategic Business Objectives

| Obj ID | Business Objective | Observable Gap in Existing System (`docs/audit`) | Success Criteria (Post-Implementation) |
|---|---|---|---|
| **OBJ-01** | Menegaskan positioning **Supplier & Distributor Material** sebagai identitas utama website tanpa menghilangkan kekuatan layanan pemasangan. | Existing `Hero.jsx` & `index.html` memposisikan bisnis sebagai *"Spesialis jasa pemasangan plafon PVC #1"*. | Hero, navigasi utama, struktur kategori `/produk/`, dan copywriting beranda menempatkan pengadaan material & solusi produk di posisi utama, dengan jasa pasang sebagai pilar pendukung jelas. |
| **OBJ-02** | Mengaktifkan **Product-Led Discovery** berbasis katalog riil di repositori. | Hanya ada 8 kartu statis di `Catalog.jsx` di beranda; 45 aset katalog belum terstruktur; 0 halaman `/produk/*`. | Halaman `/produk/`, halaman kategori berbasis bukti aset, dan halaman detail spesifikasi produk dengan pencarian, filter, variasi/merek, serta CTA B2C & B2B. |
| **OBJ-03** | Memisahkan dan mengoptimalkan **Jalur Konversi B2C & B2B**. | Tidak ada alur B2B RFQ; form survei (`ContactSection.jsx`) memakai array RAM dan jatuh ke WA dummy `6281234567890` saat `!res.ok`. | Jalur B2C cepat (estimasi kalkulator, konsultasi motif, survei lokasi, WA admin) terpisah jelas dari jalur B2B (`/permintaan-penawaran/` RFQ 5 tahap untuk volume/grosir/BOQ proyek). |
| **OBJ-04** | Mempertahankan seluruh nilai SEO existing saat transisi ke **`griyaalfath.com`** & **Astro SSG**. | 100 artikel di `sitemap.xml` belum pre-rendered (CSR SPA 1,13 MB JS); domain saat ini `plafonpvcsolo.com`. | 100% URL artikel existing terpelihara di `griyaalfath.com` via HTML statis SSR/SSG (`< 200 KB` JS budget) dan rencana migrasi 301 terstruktur tanpa mass-redirect ke beranda. |
| **OBJ-05** | Membangun arsitektur **Kompatibel Shared Hosting** tanpa overengineering CMS. | Existing Express menyimpan leads di RAM; `README.md` salah menyebut Next.js/PostgreSQL; Astro + custom API belum disesuaikan dengan shared hosting. | Backend API terpisah/kompatibel shared hosting (evaluasi PHP+MySQL vs Node+MySQL vs external serverless), persistensi database untuk Inquiry & RFQ, keamanan & RBAC admin terpisah dari web publik. |

---

## 3. Target Customer Segments & Value Proposition

### 3.1 Segmen B2C (Retail & Pemilik Properti)
- **Profil:** Pemilik rumah baru (*handover* developer), pemilik rumah renovasi (masalah plafon bocor/rayap), pemilik properti/kos/ruko skala kecil, pembeli material swakelola.
- **Kebutuhan Utama:** Visual motif nyata, kejelasan ketebalan & keawetan material, kemudahan menghitung perkiraan kebutuhan bahan/biaya, jadwal survei gratis (bila memakai jasa), respons WhatsApp cepat.
- **Aksi Utama Website:** Jelajahi Produk → Cek Spesifikasi/Motif → Simulasi Kalkulator Material/Pasang → Chat WhatsApp Admin atau Booking Survei.

### 3.2 Segmen B2B (Commercial, Kontraktor, Toko & Reseller)
- **Profil:** Kontraktor utama/subkon, developer perumahan, arsitek & desainer interior, toko material bangunan, reseller, procurement officer proyek/komersial/industri.
- **Kebutuhan Utama:** Kepastian ketersediaan suplai, daftar produk & merek terstruktur, permintaan harga grosir/partai (*volume pricing*), dukungan dokumen spesifikasi & penawaran resmi (SPH/BOQ), info lokasi gudang/cabang & pengiriman.
- **Aksi Utama Website:** Telusuri Kategori & Spesifikasi Merek → Masuk ke Jalur Pengadaan B2B (`/permintaan-penawaran/`) → Isi RFQ 5 Tahap (Perusahaan → Produk → Volume/Spek → Pengiriman → Review & Submit) → Tersimpan ke Database & Ditindaklanjuti Sales B2B.

---

## 4. Scope Boundaries & Integrity Constraints

1. **Preservasi Aset Existing:** Seluruh 100 artikel (`content/articles/`), aset media terkurasi (`public/assets/images/`), aturan eksklusi 26 file sensitif (`docs/excluded-reference-assets.json`), serta fungsionalitas kalkulator, blog 9/halaman, dan multi-admin WhatsApp dipertahankan dan ditingkatkan.
2. **Larangan Halusinasi Bisnis:** Tidak boleh mengarang harga grosir/eceran material, status stok real-time, legalitas CV/PT, alamat cabang yang belum terkonfirmasi, klaim rating (`4.9/5`), atau jumlah proyek (`1.000+`). Seluruh item yang belum terverifikasi dicatat di [BUSINESS_FACTS_REGISTER.xlsx](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/docs/planning/phase-1-2/BUSINESS_FACTS_REGISTER.xlsx) dengan status `Needs Confirmation` / `Unverified`.
3. **Pemisahan Fungsional Halaman:**
   - `/produk/` = Katalog Material (Distributor/Product Discovery)
   - `/layanan/` = Layanan Pemasangan (Supporting Service Pillar)
   - `/proyek/` = Dokumentasi Hasil Pekerjaan & Instalasi Lapangan
   - `/galeri/` = Dokumentasi Aktivitas Operasional, Gudang, Pengiriman & Media
   - `/cabang/` = Lokasi Fisik Hub/Showroom/Gudang Terverifikasi
   - `/permintaan-penawaran/` = Portal RFQ B2B & Proyek

---

## 5. Reference to Audit Evidence
- [EXISTING_PROJECT_AUDIT.md](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/docs/audit/EXISTING_PROJECT_AUDIT.md) (`EX-001`..`EX-006`)
- [ARCHITECTURE_GAP_ANALYSIS.md](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/docs/audit/ARCHITECTURE_GAP_ANALYSIS.md) (`GAP-001`..`GAP-012`)
- [PRESERVATION_CHECKLIST.md](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/docs/audit/PRESERVATION_CHECKLIST.md)
