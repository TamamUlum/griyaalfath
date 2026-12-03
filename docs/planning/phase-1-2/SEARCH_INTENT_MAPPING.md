# Search Intent Mapping & Anti-Cannibalization Rules

**Document ID:** P2-SIM-006  
**Objective:** Memastikan **1 Search Intent = 1 Primary URL** agar halaman produk (`/produk/*`), layanan (`/layanan/*`), B2B RFQ (`/permintaan-penawaran/`), cabang (`/cabang/*`), dan 100 artikel blog (`/{slug}`) saling menguatkan tanpa saling memakan peringkat (*keyword cannibalization*).

---

## 1. Pemetaan Intent Lintas Silo

| Intent Class | User Mindset (Query Contoh) | Assigned Template / URL Silo | Prohibited From Targeting |
|---|---|---|---|
| **Navigational / Brand + Primary Distributor** | `griya alfath`, `plafon pvc solo`, `supplier plafon pvc solo`, `distributor plafon pvc solo` | Homepage `/` | Tidak boleh direbut oleh halaman blog atau cabang |
| **Commercial Investigation — Material & Catalog** | `jual plafon pvc solo`, `katalog plafon pvc lamiwood`, `jual wpc wall panel solo`, `distributor gypsum jayaboard solo`, `supplier baja ringan kencana solo` | Product Silo `/produk/` & `/produk/[category]/` | Artikel blog tidak boleh mengoptimasi kata kunci transaksi "jual / harga toko grosir" secara agresif |
| **Transactional — Service Installation** | `jasa pasang plafon pvc solo`, `tukang pasang wall moulding solo`, `pasang plafon gypsum seamless klaten` | Service Silo `/layanan/[service]/` | Halaman `/produk/` tidak boleh menargetkan intent utama "tukang / jasa borongan" |
| **B2B Procurement Transactional** | `harga grosir plafon pvc proyek`, `supplier plafon kontraktor solo`, `pengadaan material plafon rfq` | `/permintaan-penawaran/` | Dipisahkan dari form survei rumah tinggal B2C (`/kontak/`) |
| **Local Entity & Showroom Visit** | `toko plafon pvc delanggu`, `gudang griya alfath klaten`, `cabang griya alfath kartasura` | `/cabang/[branch]/` | Artikel lokal (`Cluster E`) fokus pada *pertimbangan iklim/teknis bangunan daerah*, bukan alamat showroom |
| **Evaluation / Social Proof** | `portofolio pasang plafon pvc solo`, `hasil pasang drop ceiling`, `foto gudang griya alfath` | `/proyek/` (hasil kerja) & `/galeri/` (operasional) | Tidak diduplikasi dengan halaman area palsu |
| **Informational / How-to / Comparison / Problem** | `apa itu plafon pvc`, `cara menghitung kebutuhan hollow`, `plafon pvc vs gypsum`, `kenapa plafon gypsum melengkung` | 100 Artikel Blog `/{slug}` + `/blog/` | Tetap murni edukatif dengan jembatan kontekstual ke `/produk/` dan `/layanan/` |

---

## 2. Pencegahan Kanibalisasi pada Area & Cabang (Anti-Doorway Rule)

1. **`/cabang/[branch]/` (Maks 4 lokasi terverifikasi):** Halaman entitas fisik nyata dengan alamat, jam operasional, layanan gudang/showroom, dan koordinat unik.
2. **`/area-layanan/[slug-area]/` (Solo Raya saja: maks 7 Kab/Kota):** Hanya boleh dipublikasikan apabila memiliki konten unik substantif (jarak pengiriman dari hub terdekat, proyek lapangan nyata di kota tersebut, dan konteks kondisi bangunan lokal yang sudah diaudit di [CANNIBALIZATION-AUDIT-REPORT.md](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/docs/CANNIBALIZATION-AUDIT-REPORT.md)).
3. **25+ kota luar Pulau Jawa di `docs/PHASE-2` (Jakarta, Surabaya, Bandung, Jember, dll.):** **TIDAK DIBUAT** pada Redesign ini karena positioning yang dikunci adalah **Solo Raya** dan belum ada bukti cabang/proyek lokal di kota-kota tersebut. Pembuatan 25 halaman kota tanpa bukti fisik akan melanggar pedoman *doorway page* Google & aturan integritas bisnis.

---

## 3. Resolusi Potensi Benturan Artikel Blog vs Halaman Komersial

- **Artikel Klaster E (#71–#80, Local Solo Raya):** Sudah diaudit bebas boilerplate; dalam implementasi baru, pastikan artikel `#71–#80` berfokus pada *pertimbangan teknis pemilihan material* (kelembapan Klaten, angin Boyolali, suhu Wonogiri, ruko Sragen) dan menautkan ke `/cabang/[terdekat]/` atau `/area-layanan/[kota]/` yang melayani intent transaksional.
- **Artikel Biaya (#19, dll.):** Fokus pada *faktor penentu biaya & perhitungan mandiri* (Informational) dengan tautan internal menuju kalkulator (`/kalkulator/`) dan penawaran resmi (`/permintaan-penawaran/`).
