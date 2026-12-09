# PRODUCT DATA VALIDATION REPORT — PHASE 4C

**Sumber Audit:**
- `docs/planning/phase-1-2/PRODUCT_CATALOG_INVENTORY.xlsx` (`48` baris aset produk/katalog + `12` ringkasan kategori)
- `docs/planning/phase-1-2/PRODUCT_TAXONOMY.md`
- `docs/planning/phase-1-2/BUSINESS_FACTS_REGISTER.xlsx` (`BF-001`–`BF-028`)
- `public/assets/manifest.json` (`132` image sets)
- Inspeksi visual langsung berkas WebP kategori `plafon-pvc` & sampel fisik `portfolio/`.

---

## 1. Statistik Record Katalog (`PRODUCT_CATALOG_INVENTORY.xlsx`)

| Metrik | Jumlah | Keterangan |
| --- | --- | --- |
| Total Baris Inventaris Produk/Katalog | `48` | `45` aset folder `catalog/` + `3` aset produk di `portfolio/` (`092`, `100`, `122`) |
| Kategori Target Tervalidasi Aktif | `8` | `Plafon PVC`, `Aksesoris Plafon`, `Wall Panel`, `Wall Moulding`, `WPC`, `Gypsum`, `Baja Ringan`, `Galvalum` |
| Kategori Ditahan (*Deferred / Rejected*) | `4` | `GRC` (`0` foto), `PVC Marmer` (`0` brosur spesifik), `Vinyl` (`0` bukti), `SPC` (`0` bukti) |
| Aset Khusus Pilot Category `Plafon PVC` | `14` | `001, 002, 004, 005, 007, 009, 010, 011*, 014, 017*, 018, 019, 025` + `portfolio/122` (+ sampel fisik `107`, `108`) |
| Aset Excluded dari UI Publik Karena Data Konflik / Non-Produk | `3` | `katalog-plafon-pvc-plafon-pvc-007` (info kontak `info@griyaalfath.com` & `+62 821 3451 6288` belum terverifikasi), `katalog-plafon-pvc-wall-panel-008` (idem), `katalog-plafon-pvc-katalog-035` (halaman kontak brosur Kencana non-produk) |
| Aset Duplikat Terdeteksi di Manifest | `2` pasang | `portfolio/093` == `092`, `portfolio/116` == `115`, `hero/060` == `portfolio/094` |

*\*Catatan: `011` (`List PVC`) lebih tepat ke `Aksesoris Plafon`, sementara `001` memuat seri panel `IF 20102C-11..IFP 20173-11` dan `Cutting Board PVC`, dan `017` memuat `Series Laminate` (`AF/IF`) serta `Series Wallboard`.*

---

## 2. Verifikasi Field per Record di `/produk/plafon-pvc/`

| ID Entitas | Nama Tampil | Tipe Entitas | Status Merek | Status Spesifikasi Dimensi / Kode | Harga & Stok | Sumber Visual Terpakai |
| --- | --- | --- | --- | --- | --- | --- |
| `pvc-alfafon-line` | Plafon PVC Alfafon (Mini, Plafon, Plus) | Seri Merek (`Alfafon`) | **verified** | **verified** (Ketebalan `7 mm` lebar `20 cm` untuk Mini; `8 mm` lebar `20 / 25 / 30 cm` untuk Plafon; `8 mm` lebar `20 cm` untuk Plus — tercetak di brosur `019`) | **unavailable** (Neutral fallback) | `katalog-plafon-pvc-pemasangan-019` |
| `pvc-sakura-sp` | Plafon PVC Sakura (Seri SP-8001–8035 & SP-7701–7715) | Seri Merek (`Sakura`) | **verified** | **partial** (Kode motif & kategori visual marmer/kayu/floral terverifikasi di brosur `014` & `018`; dimensi tebal/panjang lembar per seri belum tercetak di brosur) | **unavailable** | `katalog-plafon-pvc-plafon-pvc-014` & `018` |
| `pvc-lamiwood-laminate` | Plafon PVC Lamiwood (Motif Laminate Series) | Seri Merek (`Lamiwood`) | **verified** | **partial** (Lembar motif laminate `LM` terlihat di brosur `010`; spesifikasi tebal/panjang eksplisit belum terverifikasi) | **unavailable** | `katalog-plafon-pvc-plafon-pvc-010` *(brosur `007` dikecualikan karena kontak belum terverifikasi)* |
| `pvc-series-af-if` | Katalog Motif Plafon PVC Seri AF & IF (`20001–20172`) | Kelompok Kode Seri *(Belum Bermerek Resmi)* | **partial** *(Pending konfirmasi pemilik)* | **partial** (Indeks kode seri motif `AF 20001–20172` & `IF/IFP 20001–20173` terlihat di `001, 002, 004, 005, 017`; tebal & panjang menunggu konfirmasi) | **unavailable** | `katalog-plafon-pvc-plafon-pvc-005` & `002` |
| `pvc-sample-af20131` | Sampel Papan PVC Fisik — AF 20131 (Serat Kayu Putih) | Sampel Fisik Terkurasi | **partial** | **partial** (Kode fisik `AF 20131` & motif urat kayu terang terlihat langsung di foto gudang `portfolio/108`) | **unavailable** | `plafon-pvc-solo-pemasangan-108` |
| `pvc-sample-ikp2015` | Sampel Papan PVC Fisik — IKP 2015 (Floral Putih Silver) | Sampel Fisik Terkurasi | **partial** | **partial** (Kode fisik `IKP 2015` & pola floral-list silver terlihat di foto gudang `portfolio/107`) | **unavailable** | `plafon-pvc-solo-pemasangan-107` |
| `pvc-sample-marmer-codes` | Sampel Papan Motif Marmer — S-025, XD-9078-2, D9001-2 | Sampel Fisik Terkurasi | **partial** | **partial** (Kode motif marmer `S-025`, `XD-9078-2`, `D9001-2` terlihat di `portfolio/122`) | **unavailable** | `plafon-pvc-solo-pemasangan-122` |

---

## 3. Aturan Pemisahan Kategori Lain (Bukti Siap untuk `/produk/`)

Untuk ke-7 kategori lain yang tampil sebagai ringkasan kategori di `/produk/`:
- **`Aksesoris Plafon`:** `katalog-plafon-pvc-katalog-020` (Sakura Ornamen), `032` (Kencana Baut SDS), `033`/`039` (Wire Mesh), `portfolio/100`.
- **`Wall Panel`:** `katalog-plafon-pvc-katalog-041` (Wallboard `DFX-879-8` `40cm x 295cm`), `045` (`X-527-A-201`), `030` (Sekat Ganda).
- **`Wall Moulding`:** `katalog-plafon-pvc-lis-molding-003` (JANUR `6 & 8 cm`), `006` (Siku `3, 4, 5.5 cm`), `016` (`12 cm`), `portfolio/100` (`JANUR 055-W`).
- **`WPC`:** `katalog-plafon-pvc-wall-panel-012` (`JANUR Wall Panel J-Series 1–16`), `015` (`17–30`), `034` (`WPC Spec`), `042`.
- **`Gypsum`:** `katalog-plafon-pvc-gypsum-021` & `036` (`Jayaboard Gypsum E-Catalog`).
- **`Baja Ringan`:** `katalog-plafon-pvc-baja-ringan-037` (`Kencana Rangka Atap`), `031` (`Motto Hollow`), `portfolio/092` (`Bukit Truss C75 x 0.75`).
- **`Galvalum`:** `katalog-plafon-pvc-katalog-038` (`Kencana Genteng Rocky`), `040` (`Genteng Metal`), `044` (`Atap Kencana`).

*(Pemetaan detail tiap item di 7 kategori tersebut ditangguhkan implementasi halamannya ke fase berikutnya sesuai pembatasan strict stop condition Phase 4C).*
