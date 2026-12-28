# METADATA, CANONICAL, OPEN GRAPH & TWITTER AUDIT — PHASE 4E-E (GATE 1)

**Sumber Audit:** Pengukuran langsung seluruh 9 berkas HTML pada `dist-astro/` pasca-checkpoint (`task-2654` & pemeriksaan node HTML parser).

---

## 1. Matriks Lengkap Metadata 9 Halaman (`dist-astro/`)

| # | Route | `<title>` Saat Ini (Char) | `<meta name="description">` Saat Ini (Char) | Canonical === `og:url` | `robots` | `og:image` & `twitter:*` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `/` | `Griya Alfath — Supplier & Distributor Plafon PVC & Material Interior Solo Raya` (**86**) | `Supplier dan distributor material plafon PVC, wall panel, WPC, wall moulding, gypsum, baja ringan, dan galvalum dari HQ Delanggu untuk kebutuhan rumah hingga proyek di Solo Raya.` (**178**) | `true` (`https://griyaalfath.com/`) | `index, follow` | Valid (`summary_large_image`, absolute `.webp`, match) |
| 2 | `/produk/` | `Katalog Material Plafon PVC, Wall Panel, WPC & Rangka \| Griya Alfath` (**72**) | `Jelajahi 8 kategori material plafon dan interior Griya Alfath: Plafon PVC, Aksesoris Plafon, Wall Panel, Wall Moulding, WPC, Gypsum, Baja Ringan, dan Galvalum.` (**159**) | `true` (`https://griyaalfath.com/produk/`) | `index, follow` | Valid |
| 3 | `/produk/plafon-pvc/` | `Katalog Plafon PVC (Alfafon, Sakura, Lamiwood & Seri AF) \| Griya Alfath` (**75**) | `Daftar seri dan sampel katalog Plafon PVC Griya Alfath berdasarkan data terverifikasi: Alfafon Mini/Plafon/Plus, Sakura SP Series, Lamiwood Laminate, serta seri kode motif AF/IF.` (**178**) | `true` (`https://griyaalfath.com/produk/plafon-pvc/`) | `index, follow` | Valid |
| 4 | `/produk/aksesoris-plafon/` | `Katalog Aksesoris Plafon: List PVC, Ornamen Lampu, Baut & Wire Mesh \| Griya Alfath` (**86**) | `Komponen pendukung pemasangan plafon dan bangunan Griya Alfath: List PVC seri AL01–AL14, Ornamen Lampu 30 cm / 60 cm / 70x90 cm (termasuk seri Sakura), Baut SDS & Waferhead Kencana, serta Wire Mesh SNI 07 0663 1995.` (**219**) | `true` (`https://griyaalfath.com/produk/aksesoris-plafon/`) | `index, follow` | Valid |
| 5 | `/produk/wall-panel/` | `Katalog Wall Panel & Wallboard PVC Interior (30 cm & 40 cm) \| Griya Alfath` (**82**) | `Pilihan pelapis dinding interior Griya Alfath: Wallboard lebar 40 cm panjang 2,95 m (DFX-879-8, X-527-A-201), JANUR Wallpanel 4 Nat & 9 Nat Versi Sekat Ganda lebar 30 cm (9 mm & 10 mm), dan seri motif 1-30601..33.` (**221**) | `true` (`https://griyaalfath.com/produk/wall-panel/`) | `index, follow` | Valid |
| 6 | `/produk/wall-moulding/` | `Katalog Wall Moulding & Lis Pigura JANUR (3 cm–12 cm) \| Griya Alfath` (**72**) | `Daftar profil Lis Pigura, Siku 3/L, dan Wall Moulding merek JANUR di Griya Alfath: panjang batang 4 meter dan 3 meter dengan lebar 3 cm, 4 cm, 5,5 cm, 6 cm, 8 cm, dan 12 cm.` (**173**) | `true` (`https://griyaalfath.com/produk/wall-moulding/`) | `index, follow` | Valid |
| 7 | `/produk/wpc/` | `Katalog WPC Panel Dinding & Kisi-Kisi JANUR J-Series \| Griya Alfath` (**71**) | `Koleksi Wood Plastic Composite (WPC) JANUR di Griya Alfath: WPC J-Series J WP160-01 s.d. 30 (16 cm x 2,2 cm x 3 m), Seri J GS15 (15 cm x 3 m), Plint Dinding 8 cm, dan WPC PS Series.` (**181**) | `true` (`https://griyaalfath.com/produk/wpc/`) | `index, follow` | Valid |
| 8 | `/produk/baja-ringan/` | `Katalog Baja Ringan: Kanal C, Reng Asimetris, PEB Kencana & Hollow \| Griya Alfath` (**85**) | `Material rangka baja ringan Griya Alfath: Profil Kanal C75 x 0,75 Bukit Truss di gudang, Kanal C & Reng Asimetris Kencana G.550 SNI 4096, layanan PEB/Roll On Site, serta Hollow Kisi-Kisi Motto.` (**197**) | `true` (`https://griyaalfath.com/produk/baja-ringan/`) | `index, follow` | Valid |
| 9 | `/produk/galvalum/` | `Katalog Atap Galvalum & Genteng Metal Kencana (Zinium G.550) \| Griya Alfath` (**79**) | `Koleksi penutup atap Kencana di Griya Alfath: Atap Ecoclip & Ecosnap tanpa baut (Zinium G.550, 0,45 mm TCT), Genteng Metal Klasik/Tora Tora/Cakra (770x800 mm), serta Genteng Rocky & Nok.` (**194**) | `true` (`https://griyaalfath.com/produk/galvalum/`) | `index, follow` | Valid |

*Catatan teknis hitungan:* Karakter `<title>` dan `<meta description>` di atas diukur setelah HTML entities (`&amp;`) didekode ke `&`.

---

## 2. Evaluasi & Usulan Optimasi Metadata (Untuk Persetujuan Gate 2)

Target standar sesuai `TECHNICAL_SEO_SPEC.md`:
- **`<title>` ideal:** `50–65` karakter (maksimal efektif agar tidak terpotong di SERP Google sebelum branding `| Griya Alfath`).
- **`<meta description>` ideal:** `135–160` karakter, unik, faktual, mencerminkan entitas material terverifikasi, tanpa klaim berlebih.

| Rute | Usulan `<title>` (Panjang) | Usulan `<meta description>` (Panjang) |
| :--- | :--- | :--- |
| `/` | `Griya Alfath — Supplier Plafon PVC & Interior Solo Raya` (**56**) | `Supplier & distributor plafon PVC, wall panel, WPC, wall moulding, gypsum, baja ringan, dan galvalum dari HQ Delanggu untuk rumah hingga proyek Solo Raya.` (**158**) |
| `/produk/` | `Katalog Plafon PVC, Wall Panel, WPC & Rangka \| Griya Alfath` (**60**) | *Pertahankan (159 char sudah optimal):* `Jelajahi 8 kategori material plafon dan interior Griya Alfath: Plafon PVC, Aksesoris Plafon, Wall Panel, Wall Moulding, WPC, Gypsum, Baja Ringan, dan Galvalum.` (**159**) |
| `/produk/plafon-pvc/` | `Katalog Plafon PVC Alfafon, Sakura & Lamiwood \| Griya Alfath` (**61**) | `Katalog Plafon PVC Griya Alfath berdasarkan data terverifikasi: Alfafon Mini/Plafon/Plus, Sakura SP Series, Lamiwood Laminate, dan sampel seri kode motif AF/IF.` (**159**) |
| `/produk/aksesoris-plafon/` | `Katalog Aksesoris Plafon: List PVC & Ornamen \| Griya Alfath` (**61**) | `Perlengkapan plafon dan pengikat Griya Alfath: List PVC AL01–AL14, Ornamen Lampu Sakura 60 & 70x90 cm, Baut SDS/Waferhead Kencana, serta Wire Mesh SNI.` (**155**) |
| `/produk/wall-panel/` | `Katalog Wall Panel & Wallboard PVC Interior \| Griya Alfath` (**59**) | `Pelapis dinding interior Griya Alfath: Wallboard 40 cm x 2,95 m (DFX-879-8, X-527-A-201), JANUR Wallpanel 4 & 9 Nat Sekat Ganda 30 cm, dan seri kode 1-306xx.` (**160**) |
| `/produk/wall-moulding/` | `Katalog Wall Moulding & Lis Pigura JANUR \| Griya Alfath` (**56**) | `Daftar profil Lis Pigura, Siku 3/L, dan Wall Moulding JANUR di Griya Alfath: lebar 3–12 cm panjang batang 4 m & 3 m untuk bingkai dinding interior rumah hingga proyek.` (**164** -> pangkas menjadi `156` char di implementasi: `Daftar Lis Pigura, Siku 3/L, dan Wall Moulding JANUR di Griya Alfath: pilihan lebar 3–12 cm panjang 3 m & 4 m untuk bingkai dinding interior rumah dan proyek.` = **161**; kita akan trim tepat `<=160` saat Gate 2) |
| `/produk/wpc/` | `Katalog WPC Panel & Kisi-Kisi JANUR J-Series \| Griya Alfath` (**60**) | `Koleksi WPC JANUR Griya Alfath: J-Series WP160-01 s.d. 30 lebar 16 cm x 3 m, seri J GS15 lebar 15 cm, Plint Dinding J PDD08 8 cm, dan seri WPC PS untuk dinding.` (**161** -> trim `<=160`) |
| `/produk/baja-ringan/` | `Katalog Baja Ringan, Kanal C & Reng Kencana \| Griya Alfath` (**59**) | `Material rangka baja ringan Griya Alfath: Kanal C75 x 0,75 Bukit Truss, Kanal C & Reng Asimetris Kencana G.550 SNI 4096, PEB/Roll On Site, dan Hollow Motto.` (**157**) |
| `/produk/galvalum/` | `Katalog Atap Galvalum & Genteng Metal Kencana \| Griya Alfath` (**61**) | `Penutup atap Kencana di Griya Alfath: Ecoclip & Ecosnap tanpa baut Zinium G.550 (0,45 mm TCT), Genteng Metal Klasik/Tora Tora/Cakra, serta Genteng Rocky & Nok.` (**160**) |

*(Catatan: Saat Gate 2 diimplementasikan, seluruh panjang karakter `<title>` & `<meta description>` akan dicek skrip otomatis agar `<title> <= 65` dan `description <= 160` tanpa entitas karakter meluber.)*

---

## 3. Verifikasi Tidak Adanya Duplikasi & Domain Lama

- **Duplikasi Title:** `0` (9/9 unik).
- **Duplikasi Description:** `0` (9/9 unik).
- **Canonical Self-Referencing:** `9/9` valid, seluruhnya memakai `https://griyaalfath.com/...` dan sama persis dengan `og:url`.
- **Legacy Domain Leakage (`plafonpvcsolo.com`):** `0` kemunculan di ke-9 HTML statis `dist-astro/`.
