# Service Catalog Architecture — Griya Alfath (Supporting Business Pillar)

**Document ID:** P1-SRV-004  
**Positioning Rule:** Layanan pemasangan diposisikan sebagai **Pilar Pendukung Terintegrasi (*One-Stop Solution*)** yang memperkuat posisi utama **Supplier & Distributor Material Plafon dan Interior**, memberikan nilai tambah bagi pelanggan B2C maupun kontraktor/komersial yang membutuhkan eksekusi terpasang bergaransi.

---

## 1. Struktur Layanan & Pemetaan ke Target Sitemap

| Service ID | Target URL | Nama Layanan | Status Konten Eksisting | Sumber Gambar Utama (Bersih) | Kebutuhan Harga & Verifikasi |
|---|---|---|---|---|---|
| **SRV-01** | `/layanan/pemasangan-plafon-pvc/` | Pemasangan Plafon PVC (Flat, Drop Ceiling 1–2 Trap, Indirect LED) | Konten lengkap di `docs/PHASE-5-SERVICE-1-PLAFON-PVC.md` (180 baris) | Foto lapangan PVC (bukan poster flyer `101`!) mis. `plafon-pvc-solo-plafon-pvc-112`, `115`, `120` | Paket `185k / 250k / 350k / m²` (`CHANGELOG [0.9.0]`) — **Needs Confirmation** sinkronisasi harga terbaru & klausul |
| **SRV-02** | `/layanan/pemasangan-plafon-gypsum/` | Pemasangan Plafon Gypsum (*Seamless 3-Coat Compounding*, Drop Ceiling, Curved) | Konten lengkap di `docs/PHASE-5-SERVICE-2-GYPSUM-GRC.md` | Perlu kurasi foto proyek gypsum nyata dari `portfolio/` | Draft doc menyebut `110k–200k / m²` — **Needs Confirmation** sebelum publikasi |
| **SRV-03** | `/layanan/pemasangan-grc/` | Pemasangan Plafon & Partisi GRC Board (Teras, Overstek, Area Lembap) | Digabung di `PHASE-5-2` & `PHASE-5-3`; perlu dipisah fokus outdoor/wet-zone + interior partisi GRC sesuai IA target | Perlu foto lapangan aplikasi teras/GRC | Draft doc menyebut `120k–150k / m²` (plafon) & `190k–245k` (partisi GRC) — **Needs Confirmation** |
| **SRV-04** | `/layanan/interior-dinding/` | Pekerjaan Interior Dinding, Panel WPC & Partisi Sekat Ruangan | Gabungan `PHASE-5-3` (Partisi Metal Stud/Rockwool) & `PHASE-5-4` (WPC Fluted/Backdrop TV) | Foto Lorog `120` (memuat WPC + marble backdrop!) + katalog `008, 012, 034` | Draft doc `95k–290k / m²` (partisi) & `280k–390k / m²` (WPC) — **Needs Confirmation** |
| **SRV-05** | `/layanan/wall-moulding/` | Pemasangan Wall Moulding (Lis Polymer PS & Lis Gypsum Miter 45°) | Konten lengkap di `PHASE-5-SERVICE-4-WALL-MOULDING.md` | Kurasi foto moulding/lis `portfolio/100` & foto interior | Draft doc `55k–115k / m¹` — **Needs Confirmation** |
| **SRV-06** | `/layanan/rangka-atap/` | Konstruksi Rangka Atap Baja Ringan (Canal C & Reng Galvalum) | Belum ada naskah khusus `PHASE-5` (ada artikel klaster H #95–100 & katalog Kencana `037` + Bukit Truss `092`) | `plafon-pvc-solo-baja-ringan-092` & `katalog-plafon-pvc-baja-ringan-037` | **Unverified** — belum ada paket harga terverifikasi; gunakan CTA Konsultasi & Survei/RFQ |
| **SRV-07** | `/layanan/kanopi/` | Pemasangan Kanopi & Atap Galvalum / UPVC | Belum ada naskah khusus `PHASE-5`; katalog Kencana Genteng/Atap (`038, 040, 044`) tersedia; Alderon aset pending | Aset Atap Kencana (`038, 040, 044`) atau proyek kanopi terverifikasi | **Unverified** — tidak ada paket harga; perlu konfirmasi ruang lingkup layanan kanopi dari owner |

*(Catatan URL Kompatibilitas: Apabila Phase 5 sebelumnya menyebut `/layanan/pasang-plafon-pvc/`, `/layanan/pasang-plafon-gypsum-grc/`, `/layanan/pasang-partisi-dinding/`, karena rute-rute tersebut **belum pernah terbit** di `sitemap.xml` atau aplikasi live saat ini, kita dapat memakai struktur bersih target di atas dan menautkan internal link baru secara konsisten.)*

---

## 2. Keterkaitan Service-to-Product & B2C/B2B Bridge

Setiap halaman `/layanan/[slug]/` wajib memiliki 2 jalur jelas:
1. **Material Supply Track:** Menampilkan material yang digunakan beserta link ke kategori `/produk/.../` (*"Ingin beli materialnya saja untuk tukang sendiri? Lihat Katalog Material"*).
2. **All-In Installation Track:** Menampilkan SOP 5 langkah, standar teknis rangka (`0.30 mm` SNI / `L/360` / `Metal Stud 0.45-0.50 mm` / `Miter 45°`), jangkauan survei Solo Raya, dan CTA Survei/Kalkulator (B2C) atau Permintaan Penawaran/BoQ (B2B).

---

## 3. Aturan Integritas Klaim Layanan
- **Dilarang keras** menampilkan klaim *"Gratis Garansi 1 Tahun"* atau harga per m² kecuali sudah ditandai `Approved for Publication` di `BUSINESS_FACTS_REGISTER.xlsx`. Saat ini klaim *Garansi 1 Tahun*, *GA Academy*, serta harga di `PHASE-5-2..4` berstatus **Needs Confirmation**.
- Foto ilustrasi layanan **wajib** memakai foto proyek atau produk relevan — dilarang memakai poster promosi berisi teks bertumpuk (`101`, `102`, `053`).
