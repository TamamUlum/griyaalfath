# PHASE 4E — PRODUCT DETAIL ARCHITECTURE & DATA READINESS AUDIT
**Project:** Griya Alfath (`https://griyaalfath.com`) — Supplier & Distributor Material Plafon dan Interior  
**Workspace:** `E:\Alfath Plafon PVC Solo\Draft Web\Website`  
**Audit Date:** 2026-12-09  
**Audit Mode:** READ-ONLY / AUDIT ONLY (`0` perubahan source code, `0` perubahan routing, `0` perubahan model data, `0` deployment)

---

## 1. Executive Summary

Audit ini mengevaluasi kesiapan data aktual, struktur URL, model data TypeScript, serta arsitektur SEO & structured data sebelum pengembangan halaman detail produk (Phase 4E) pada website statis Astro Griya Alfath.

**Temuan Utama:**
1. **Baseline Repositori Bersih & Utuh:** Git `HEAD` berada pada `b6f0c160729c56b2c16c8536493d1553cdc61516` (`b6f0c16`), snapshot backup `Website-backup-phase4a-20261203` terkonfirmasi ada (`True`), serta seluruh artefak Phase 4A–4D (`9` rute HTML statis pada `dist-astro/` + aplikasi legacy Vite/Express) utuh.
2. **Katalog Actual Berbasis Seri & Lembar Brosur, Bukan SKU E-commerce Tunggal:** Dari `51` aset produk (`45` gambar `public/assets/images/catalog/` dan `6` aset produk di `public/assets/images/portfolio/`) yang dipetakan menjadi `27` entitas aktif (`7` di `/produk/plafon-pvc/` + `20` di 6 kategori Phase 4D) ditambah beberapa item belum terpetakan seperti `Cutting Board PVC (ACB-4801..4830)`, **mayoritas data bersifat tingkat seri (*series-level*) atau grup kode motif** (`SP-8001..8035`, `AF 20001..20172`, `J WP160-01..30`, `AL01..14`). Data harga, stok numerik real-time, berat kemasan, serta panjang beberapa panel PVC belum tersedia.
3. **Risiko Fatal Jika Memaksakan Per-SKU PDP:** Membuat halaman detail terpisah untuk setiap kode motif (`150+` kode seperti `AF 20001`, `SP-8001`, `J WP160-01`, `ACB-4801`) akan menghasilkan *thin content* dan *near-duplicate doorway pages* tanpa konten pembeda selain satu thumbnail motif.
4. **Rekomendasi Arsitektur Hibrid Selektif (Series-First & Selective Spec Detail):**
   - **`3` kandidat siap sebagai Detail Spesifikasi Produk (`READY FOR DETAIL PAGE`)** pada kategori struktural/atap Kencana (`Kanal C & Reng`, `Ecoclip & Ecosnap`, `Genteng Metal`) karena memiliki data teknik lengkap (mutu `G.550`, standar `SNI BJLAS 4096`, ketebalan, bobot, lebar efektif, jarak reng).
   - **`8` kandidat siap sebagai Halaman Seri (`READY FOR SERIES PAGE ONLY`)** yang menaungi variasi motif/ukuran dalam satu URL kanonis (mis. `Alfafon Mini/Plafon/Plus`, `Sakura SP Series`, `JANUR WPC J-Series`, `JANUR Wallpanel 4 & 9 Nat Sekat Ganda`, `JANUR Lis Pigura & Moulding`, `Kencana Genteng Rocky`, `Kencana Baut SDS & Waferhead`, `Kencana Wire Mesh`).
   - **`10` entitas tetap di Halaman Kategori (`CATEGORY PAGE ONLY`)** — mencakup sampel gudang satuan (`AF 20131`, `IKP 2015`, `S-025`, `Bukit Truss C75×0,75`), seri tanpa dimensi (`Lamiwood`, `Motto Hollow`, `1-306xx`), dan seri tanpa merek (`AF/IF`, `LIST PVC AL`, `Cutting Board PVC`).
   - **`Gypsum` serta `GRC`, `PVC Marmer`, `Vinyl`, `SPC`, `Alfafon Wallboard` tetap berstatus `BLOCKED BY DATA`**.

---

## 2. Actual Project Architecture & Baseline Check

### 2.1 Status Git, Backup & Runtime Stack
- **Git HEAD:** `b6f0c160729c56b2c16c8536493d1553cdc61516` (`chore: baseline before Phase 4A Astro foundation`)
- **Snapshot Backup:** `E:\Alfath Plafon PVC Solo\Draft Web\Website-backup-phase4a-20261203` (`Test-Path = True`)
- **Working Tree:** Modifikasi terbatas pada deliverable Phase 4A–4D (`package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `src/layouts/`, `src/styles/`, `src/types/`, `src/components/`, `src/data/`, `src/pages/`, `docs/implementation/`). Tidak ada perubahan selama audit Phase 4E.
- **Stack Aktif:** Astro `7.4.14` (`output: 'static'` -> `dist-astro/`), TypeScript `5.9.3` (strict), React `19.3.0` (hanya `MobileNavigation.tsx` & `MobileDrawer.tsx`), Vite `8.3.3` + Express `5.2.1` legacy dipertahankan terpisah.

### 2.2 Inventaris Rute & Komponen Produk Saat Ini

| Komponen / Berkas | Fungsi Aktual | Batasan / Gap Saat Ini |
| :--- | :--- | :--- |
| `src/pages/produk/index.astro` | Hub 8 kategori katalog | Menggunakan `CATALOG_CATEGORIES` dari `productCatalog.ts` |
| `src/pages/produk/plafon-pvc/index.astro` | Kategori pilot Phase 4C | Menampilkan `7` entitas `CatalogSeriesRecord` dalam satu halaman kategori |
| `src/pages/produk/[category]/index.astro` | Generator rute statis Phase 4D | Membangkitkan tepat `6` kategori tervalidasi (`aksesoris-plafon`, `wall-panel`, `wall-moulding`, `wpc`, `baja-ringan`, `galvalum`); mengecualikan `gypsum` |
| `src/data/productCatalog.ts` | Sumber data hub + `Plafon PVC` | `isLiveRoute` masih `false` untuk 6 kategori Phase 4D (akibat *scope freeze* Phase 4D) |
| `src/data/categoryExpansionData.ts` | Sumber data 6 kategori Phase 4D | Menyimpan `20` `CatalogSeriesRecord` + `specHighlights` + `faqEntries` |
| `src/types/catalog.ts` | Kontrak tipe TypeScript | Menggabungkan seri, sampel, dan atribut; belum memisahkan entitas `Product`, `Series`, `Brand`, `Variation`, maupun metadata SEO per detail page |
| `src/components/navigation/DesktopHeader.astro` & `Footer.astro` | Navigasi global | Masih memuat tautan ke rute belum dibangun (`/brand/`, `/produk/gypsum/`, `/layanan/`, `/artikel/`, `/tentang-kami/`, `/kontak/`) |

---

## 3. Product Data Inventory (All Sources Consolidated)

Tabel inventaris lengkap berikut menggabungkan seluruh item dari `src/data/productCatalog.ts`, `src/data/categoryExpansionData.ts`, `public/assets/manifest.json` (`45` aset `catalog/` + `6` produk `portfolio/`), `docs/implementation/phase-4c/PRODUCT_DATA_VALIDATION.md`, `docs/implementation/phase-4d/CATEGORY_DATA_VALIDATION.md`, dan `docs/planning/phase-1-2/BUSINESS_FACTS_REGISTER.xlsx`.

| Category | Brand | Series | SKU / Code | Image (`public/assets/images/...`) | Dimensions | Thickness | Material | Source | Verification Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Plafon PVC** | Alfafon | Alfafon Mini | *(Motif dipilih terpisah)* | `catalog/...pemasangan-019`, `...interior-009` | Lebar `20 cm`; Panjang `UNAVAILABLE` | `7 mm` | PVC | `019`, `productCatalog.ts#L303-L309` | **PARTIAL** |
| **Plafon PVC** | Alfafon | Alfafon Plafon | *(Motif + opsi Laminate)* | `catalog/...pemasangan-019`, `...interior-009` | Lebar `20 / 25 / 30 cm`; Panjang `UNAVAILABLE` | `8 mm` | PVC | `019`, `productCatalog.ts#L310-L315` | **PARTIAL** |
| **Plafon PVC** | Alfafon | Alfafon Plus (Super Glossy) | *(Motif dipilih terpisah)* | `catalog/...pemasangan-019`, `...interior-009` | Lebar `20 cm`; Panjang `UNAVAILABLE` | `8 mm` | PVC | `019`, `productCatalog.ts#L316-L320` | **PARTIAL** |
| **Plafon PVC** | Sakura | Sakura SP Series | `SP-8001`–`SP-8035`, `SP-7701`–`SP-7715` | `catalog/...plafon-pvc-014`, `...018`, `...katalog-025` | `UNAVAILABLE` | `UNAVAILABLE` | PVC | `014`, `018`, `productCatalog.ts#L337-L400` | **PARTIAL** |
| **Plafon PVC** | Lamiwood | Motif Laminate Series | `LWS-01` s.d. `LWS-16` *(tercetak pada `010`)* | `catalog/...plafon-pvc-010` *(aset `007` dieksklusi)* | `UNAVAILABLE` | `UNAVAILABLE` | PVC | `010`, `productCatalog.ts#L402-L444` | **PARTIAL** |
| **Plafon PVC** | `NEEDS CONFIRMATION` | Seri Indeks Kode AF / IF / IFP | `AF 20001`–`20172`, `AFP 20142`–`20145`, `IF 20001-12`–`IFP 20173-11` | `catalog/...plafon-pvc-005`, `004`, `002`, `001` | `UNAVAILABLE` | `UNAVAILABLE` | PVC | `005`, `004`, `002`, `001`, `productCatalog.ts#L446-L503` | **PARTIAL** |
| **Plafon PVC** | `NEEDS CONFIRMATION` | Sampel Fisik Gudang | `AF 20131` | `portfolio/...pemasangan-108` | `UNAVAILABLE` | `UNAVAILABLE` | PVC | `portfolio/108`, `productCatalog.ts#L505-L547` | **PARTIAL** |
| **Plafon PVC** | `NEEDS CONFIRMATION` | Sampel Fisik Gudang | `IKP 2015` | `portfolio/...pemasangan-107` | `UNAVAILABLE` | `UNAVAILABLE` | PVC | `portfolio/107`, `productCatalog.ts#L549-L591` | **PARTIAL** |
| **Plafon PVC** | `NEEDS CONFIRMATION` | Sampel Motif Urat Marmer | `S-025`, `XD-9078-2`, `D9001-2` | `portfolio/...pemasangan-122` | `UNAVAILABLE` | `UNAVAILABLE` | PVC | `portfolio/122`, `productCatalog.ts#L593-L635` | **PARTIAL** |
| **Plafon PVC / Partisi** *(Belum terpetakan di katalog TS)* | `NEEDS CONFIRMATION` | Cutting Board PVC | `ACB-4801` s.d. `ACB-4830` | `catalog/...plafon-pvc-001` *(bagian bawah)* | `UNAVAILABLE` | `UNAVAILABLE` | PVC | `001` (`4. Plafon PVC ... dan Cutting Bard PVC.jpg`) | **NEEDS CONFIRMATION** |
| **Aksesoris Plafon** | `NEEDS CONFIRMATION` | List PVC & Ornamen Titik Lampu | `AL01-00`–`AL14-00C`, Fitting `30-B01..D05`, Ornamen `60-C01..D04`, `70-C01/D01` | `catalog/...plafon-pvc-011` | Fitting `Ø 30 cm`, Ornamen `Ø 60 cm` & `70×90 cm` | `UNAVAILABLE` | PVC / Ornamen Polimer | `011`, `categoryExpansionData.ts#L106-L157` | **PARTIAL** |
| **Aksesoris Plafon** | Sakura | Ornamen Plafon Sakura | Ornamen Bulat `60cm` & Persegi Panjang `70x90cm` | `catalog/...katalog-020` | `60 cm` & `70 × 90 cm` | `UNAVAILABLE` | PVC / Polimer | `020`, `categoryExpansionData.ts#L158-L202` | **VERIFIED** *(ukuran katalog; harga/berat `UNAVAILABLE`)* |
| **Aksesoris Plafon** | Sakura | List PVC Sakura | `SPL01` s.d. `SPL08` | `catalog/...plafon-pvc-018` *(bagian bawah)* | `UNAVAILABLE` | `UNAVAILABLE` | PVC | `018`, `productCatalog.ts#L387` | **PARTIAL** |
| **Aksesoris Plafon** | Lamiwood | Lis PVC Lamiwood *(pada brosur 010)* | `BW-01`..`LS-11` *(terlihat kecil pada `010`)* | `catalog/...plafon-pvc-010` *(sudut kiri bawah)* | `UNAVAILABLE` | `UNAVAILABLE` | PVC | `010` | **PARTIAL** |
| **Aksesoris Plafon** | Kencana | Baut SDS & Baut Waferhead | `SDS 8x13, 12x20, 12x45, 12x50`; `Waferhead 10x16, 10x22, 10x30` | `catalog/...katalog-032` | Panjang/dia `#8x13` s.d. `#12x50` & `#10x16..30` | n/a | Baja sekrup *(dilapisi sesuai brosur Kencana)* | `032`, `categoryExpansionData.ts#L203-L246` | **VERIFIED** *(spesifikasi ukuran utama; isi per dus `UNAVAILABLE`)* |
| **Aksesoris Plafon** | Kencana | Wire Mesh / Jaring Kawat Baja | Standar `SNI 07 0663 1995` | `catalog/...katalog-033`, `...039` | Diameter kawat `4 mm – 12 mm`; lembar `NEEDS CONFIRMATION` | Ø `4–12 mm` | Kawat baja las | `033`, `039`, `categoryExpansionData.ts#L247-L298` | **PARTIAL** |
| **Wall Panel** | Alfafon | Alfafon Wallboard *(teks naratif saja)* | `UNAVAILABLE` | *(Tidak ada gambar produk terpisah pada `019`)* | `UNAVAILABLE` | `UNAVAILABLE` | PVC | `019` (`Wallboard Produk inovasi baru untuk dinding`) | **NEEDS CONFIRMATION** |
| **Wall Panel** | `NEEDS CONFIRMATION` | Wallboard 40 cm × 2,95 m | `DFX-879-8`, `X-527-A-201` | `catalog/...katalog-041`, `...045` | `40 cm × 2,95 m` | `0,9 mm` *(tercetak pada judul brosur; perlu konfirmasi lapangan `0,9 mm` vs ketebalan panel penuh)* | PVC / Wallboard | `041`, `045`, `categoryExpansionData.ts#L392-L444` | **PARTIAL** |
| **Wall Panel** | JANUR | Wallpanel 4 Nat & 9 Nat Versi Sekat Ganda | `WP4-001..003`, `WP9-001..003` | `catalog/...wall-panel-030`, `027`, `022` | Lebar `30 cm`; Panjang `UNAVAILABLE` | `9 mm` & `10 mm` | PVC / Polimer Sekat Ganda | `030`, `027`, `022`, `categoryExpansionData.ts#L445-L508` | **PARTIAL** |
| **Wall Panel** | `NEEDS CONFIRMATION` | Series Wallboard & Laminate | `1-30601`, `1-30603`, `1-30613`–`1-30633`, `Series Laminate` | `catalog/...plafon-pvc-017` | `UNAVAILABLE` | `UNAVAILABLE` | PVC / Wallboard | `017`, `categoryExpansionData.ts#L509-L553` | **PARTIAL** |
| **Wall Moulding** | JANUR | Siku 3 & Siku L Series | `V-A`–`VP-WG`, `L-W`, `L-305`, `L-A1..A3` | `catalog/...lis-molding-013` | Lebar `3 cm × Panjang 4 m` | `UNAVAILABLE` | Polimer / PS Moulding | `013`, `categoryExpansionData.ts#L646-L691` | **VERIFIED** *(profil, panjang, lebar; ketebalan & material inti `NEEDS CONFIRMATION`)* |
| **Wall Moulding** | JANUR | Lis Pigura 3, 4 & 5,5 cm Series (+ Sampel Fisik) | `JANUR 03-A..A2`, `04-A..P-WG`, `055-A..C1`, fisik `JANUR 055-W` | `portfolio/...lis-molding-100`, `catalog/...006`, `...024` | Lebar `3 / 4 / 5,5 cm × Panjang 4 m` | `UNAVAILABLE` | Polimer / PS Moulding | `portfolio/100`, `006`, `024`, `categoryExpansionData.ts#L692-L746` | **VERIFIED** *(ukuran katalog & sampel fisik)* |
| **Wall Moulding** | JANUR | Lis Pigura 6, 8, 12 cm & Wall Moulding J-Series | `060`, `080`, `120` series; `J-YTY`, `J-YTB` | `catalog/...lis-molding-003`, `...016` | Pigura `6/8/12 cm × 4 m`; Moulding `3/4/5,5/6 cm × 3 m` | `UNAVAILABLE` | Polimer / PS Moulding | `003`, `016`, `categoryExpansionData.ts#L747-L802` | **VERIFIED** *(ukuran katalog; aset `026` PS Premium dieksklusi)* |
| **WPC** | JANUR | Wall Panel WPC J-Series | `J WP160-01` s.d. `J WP160-30` | `catalog/...wall-panel-012`, `...015`, cover `...029` *(aset `034` dieksklusi)* | Lebar `16 cm × Panjang 3 m` | `2,2 cm` (`22 mm`) di `012/015`; **konflik `21 mm`** di `034` -> `NEEDS CONFIRMATION` | WPC (*Wood Plastic Composite*) | `012`, `015`, `034`, `categoryExpansionData.ts#L896-L952` | **PARTIAL** *(ada selisih tebal `22 mm` vs `21 mm`)* |
| **WPC** | JANUR | WPC Series J GS15 & Plint Dinding | `J GS15-1..10`; Plint `J PDD08-1..2` | `catalog/...wall-panel-042` | `GS15`: `15 cm × 3 m`; `PDD08`: `8 cm × 3 m` | `UNAVAILABLE` | WPC (*Wood Plastic Composite*) | `042`, `categoryExpansionData.ts#L953-L999` | **VERIFIED** *(lebar & panjang)* |
| **WPC** | JANUR | WPC PS Series & Foto Aplikasi | `J WPC12-1`, `J WPC12-2`, `J WPC16-1` | `portfolio/...plafon-pvc-117`, `catalog/...lis-molding-016` | Lebar `12 cm` & `16 cm × Panjang 3 m` | `UNAVAILABLE` | PS / WPC Composite | `portfolio/117`, `016`, `categoryExpansionData.ts#L1000-L1057` | **VERIFIED** *(lebar & panjang)* |
| **Gypsum** | Jayaboard *(terlihat di cover)* | `UNAVAILABLE` | `UNAVAILABLE` | `catalog/...gypsum-021` (rumah), `...036` (peta distribusi) | `NEEDS CONFIRMATION` (`BF-026`) | `NEEDS CONFIRMATION` (`BF-026`) | Gypsum Board | `021`, `036`, `BUSINESS_FACTS_REGISTER.xlsx#BF-026` | **UNAVAILABLE** (**BLOCKED BY DATA**) |
| **Baja Ringan** | Bukit Truss | Kanal C75 × 0,75 *(stok gudang)* | Cap marking `75 x 0.75` | `portfolio/...baja-ringan-092` *(duplikat `093`)* | Tinggi profil `75 mm`; Panjang `UNAVAILABLE` | `0,75 mm` | Baja ringan | `portfolio/092`, `categoryExpansionData.ts#L1151-L1197` | **PARTIAL** |
| **Baja Ringan** | Kencana | Rangka Atap Kanal C & Reng Asimetris | `Kanal C80 (1.0/0.75)`, `C75 (1.0/0.75/0.65)`, `Reng TH 25 / 30 / 45` | `catalog/...baja-ringan-037`, `...043` | Panjang standar `6 m`; Reng `TH 25/30/45` | `0,65 / 0,75 / 1,00 mm` | Baja canai dingin `G.550`, `SNI BJLAS 4096: 2007/2019`, `AZ/AS 100` | `037`, `categoryExpansionData.ts#L1198-L1244` | **VERIFIED** |
| **Baja Ringan** | Kencana | Pre-Engineered Building (PEB) & Roll On Site | Sistem PEB Proyek | `catalog/...katalog-023`, `...028` | Custom sesuai gambar struktur proyek | Custom | Baja Struktural Yield `450/550 Mpa`, Galvanis `Z220/Z275` | `023`, `028`, `categoryExpansionData.ts#L1245-L1297` | **VERIFIED** *(layanan & spesifikasi mutu B2B)* |
| **Baja Ringan** | Motto | Hollow Kisi-Kisi Motto | `UNAVAILABLE` | `catalog/...katalog-031` | `UNAVAILABLE` *(mis. 2×4 / 4×4 `NEEDS CONFIRMATION`)* | `UNAVAILABLE` | Hollow metal/galvanis | `031`, `categoryExpansionData.ts#L1298-L1342` | **PARTIAL** |
| **Galvalum** | Kencana | Atap Boltless Ecoclip & Ecosnap | `Ecoclip`, `Ecosnap` | `catalog/...katalog-044` | Ecoclip lebar efektif `690 / 1000 mm` (gel. `37 mm`); Ecosnap `445 mm` (gel. `40 mm`) | `0,45 mm TCT` | Zinium `G.550` | `044`, `categoryExpansionData.ts#L1436-L1482` | **VERIFIED** |
| **Galvalum** | Kencana | Genteng Metal Kencana | `Klasik`, `Tora Tora`, `Cakra` | `catalog/...katalog-040`, `...043` | Efektif `770 × 800 mm`; Jarak reng `385 mm`; Bobot `±1,5 kg`; Sudut `5°–90°` | *(perlu konfirmasi opsi TCT 0,25–0,40 bila bervariasi)* | Baja lapis metal | `040`, `043`, `categoryExpansionData.ts#L1483-L1535` | **VERIFIED** |
| **Galvalum** | Kencana | Genteng Rocky & Aksesoris Nok | `Genteng Rocky` (`6 warna`), `Nok Segitiga`, `Nok Bulat` | `catalog/...katalog-038` | Lebar efektif `800 mm` | `UNAVAILABLE` | Baja lapis bertekstur | `038`, `categoryExpansionData.ts#L1536-L1580` | **VERIFIED** *(lebar efektif & aksesoris)* |

---

## 4. Data Provenance & Audit Konflik Teknis

1. **Aset Katalog Ditolak Karena Konflik Data Kontak:**
   - `katalog-plafon-pvc-plafon-pvc-007` (Lamiwood hlm. 2), `wall-panel-008`, `lis-molding-026` (JANUR PS Premium), dan `wall-panel-034` (WPC Specification) memuat email `info@griyaalfath.com` dan nomor `+62 821-3451-6288` yang **belum terverifikasi** terhadap kontrak bisnis terverifikasi (`0821-5724-9454`, HQ Delanggu).
   - `katalog-plafon-pvc-katalog-035` adalah halaman kontak pabrikan Kencana (bukan produk).
2. **Konflik Dimensi Ditemukan Saat Audit:**
   - **WPC J-Series Tebal `2,2 cm` vs `21 mm`:** Lembar `wall-panel-012` & `015` mencetak ukuran `16cm * 2.2cm * 3m`, sedangkan diagram penampang di `wall-panel-034` mencetak `160mm × 21mm`. Perlu konfirmasi fisik ketebalan aktual sebelum mempublikasikan spesifikasi tunggal pada halaman seri WPC.
   - **Wallboard `0,9 mm` (`041`/`045`):** Nama file/judul mencetak `40cm x 2.95m x 0.9mm`, sedangkan umumnya wallboard berongga memiliki ketebalan total `8–9 mm` (`0.9 mm` kemungkinan ketebalan dinding PVC atau salah ketik `9 mm` pada brosur sumber). **Harus dikonfirmasi fisik di gudang** dan jangan diubah sebelum ada bukti.
3. **Duplikat Aset Manifest (`public/assets/manifest.json`):**
   - `portfolio/093` identik dengan `portfolio/092` (Bukit Truss), `portfolio/116` identik dengan `115`, `hero/060` identik dengan `portfolio/094`.

---

## 5. Detail Page Readiness Matrix

Klasifikasi ketat berbasis 7 kriteria (*identitas unik, bukti visual nyata, spesifikasi teknis terverifikasi, kejelasan penggunaan, hubungan kategori, ketersediaan sumber, dan pencegahan thin content*):

| Klasifikasi | Kandidat Produk / Seri | Kategori | Jumlah Kode / Varian Tercakup | Justifikasi Engineering & SEO |
| :--- | :--- | :--- | :--- | :--- |
| **`READY FOR DETAIL PAGE`** *(3 Kandidat)* | 1. **Kencana Rangka Atap (Kanal C75/C80 & Reng Asimetris)** | Baja Ringan | `5` ukuran Kanal + `3` tipe Reng | Memiliki mutu `G.550`, `SNI BJLAS 4096: 2007/2019`, `AZ/AS 100`, ketebalan & panjang `6 m`; melayani kebutuhan teknis kontraktor/B2B yang terdefinisi jelas. |
| | 2. **Kencana Atap Boltless Ecoclip & Ecosnap** | Galvalum | `2` profil atap kunci | Memiliki data gelombang (`37/40 mm`), lebar efektif (`690/1000` & `445 mm`), `Zinium G.550`, dan ketebalan `0,45 mm TCT`. |
| | 3. **Kencana Genteng Metal (Klasik, Tora Tora, Cakra)** | Galvalum | `3` profil genteng | Spesifikasi instalasi lengkap (`770 × 800 mm`, `±1,5 kg`, jarak reng `385 mm`, sudut `5°–90°`), kaya konten teknis tanpa fabrikasi. |
| **`READY FOR SERIES PAGE ONLY`** *(8 Kandidat)* | 4. **Alfafon Plafon PVC (Mini, Plafon & Plus)** | Plafon PVC | `3` varian tingkat ketebalan | Merupakan lini seri dengan `3` pilihan ketebalan/lebar (`7 mm` & `8 mm`), bukan 1 SKU tunggal; menunggu konfirmasi panjang batang (`3m/4m/6m`) untuk lengkap sempurna. |
| | 5. **Sakura Plafon PVC (SP Series)** | Plafon PVC | `50` kode (`SP-8001..35`, `7701..15`) + `SPL01..08` | Memecah menjadi 50 halaman SKU akan menciptakan 50 halaman *thin content*; jauh lebih kuat sebagai 1 Series Hub interaktif motif + filter kategori corak (setelah tebal/panjang dikonfirmasi). |
| | 6. **JANUR WPC J-Series (J WP160)** | WPC | `30` kode (`J WP160-01..30`) | Ke-30 kode berbagi 1 ukuran standar (`16 cm × 3 m`); selisih tebal `2,2 cm vs 21 mm` wajib dikonfirmasi sebelum aktivasi URL seri. |
| | 7. **JANUR Wallpanel 4 Nat & 9 Nat (Sekat Ganda)** | Wall Panel | `6` kode (`WP4/WP9-001..003`) | Varian 30 cm (`9 mm` & `10 mm`) lebih efektif dikonsolidasikan pada 1 halaman seri agar tabel perbandingan `4 Nat` vs `9 Nat` utuh. |
| | 8. **JANUR Lis Pigura & Wall Moulding** | Wall Moulding | `Siku 3/L`, `3/4/5.5/6/8/12 cm`, `J-YTY/YTB` | Profil Siku `4m`, Pigura `4m` (termasuk fisik `055-W`), dan Moulding `3m` paling berguna sebagai panduan perbandingan lebar dalam 1 halaman seri JANUR Moulding (atau 2 sub-seri `4m` vs `3m`). |
| | 9. **Kencana Genteng Rocky & Aksesoris Nok** | Galvalum | `6` warna + `Nok Segitiga & Bulat` | Layak sebagai 1 Series Page Genteng Rocky karena seluruh warna dan noknya satu kesatuan brosur (`038`). |
| | 10. **Kencana Baut SDS & Waferhead** | Aksesoris Plafon | `7` ukuran sekrup | Terlalu tipis jika 1 URL per ukuran baut (`8x13`, `12x20`, dst.); ideal sebagai 1 halaman seri fastener Kencana. |
| | 11. **Kencana Wire Mesh SNI 07 0663 1995** | Aksesoris Plafon / B2B | Diameter `4–12 mm` | Memiliki standar SNI resmi; cocok sebagai 1 halaman seri pengadaan B2B setelah dimensi lembar standar (`2,1×5,4 m` dll.) terkonfirmasi. |
| **`CATEGORY PAGE ONLY`** *(10 Entitas)* | - `Lamiwood Laminate Series` & `Lis Lamiwood`<br>- `Indeks Kode AF / IF` & `Cutting Board PVC (ACB)`<br>- Sampel gudang `AF 20131`, `IKP 2015`, `S-025/XD-9078/D9001`<br>- `LIST PVC AL01..14 / Fitting 30cm / Ornamen 60/70x90`<br>- `Sakura Ornamen 60/70x90cm`<br>- `Wallboard 40cm (DFX/X-527)` & `Seri 1-306xx`<br>- `WPC J GS15 & Plint PDD08` & `WPC PS Series`<br>- `Bukit Truss C75×0,75`, `Kencana PEB/Roll On Site`, `Motto Hollow Kisi-Kisi` | Berbagai Kategori | Seluruh sampel satuan, seri tanpa dimensi, dan layanan prarakit | Menjadikannya halaman detail/seri terpisah sekarang akan menghasilkan halaman tipis (`< 150` kata fakta unik) atau menyamai konten halaman kategori induk. Pertahankan di `/produk/[category]/` hingga spesifikasi penuh, panjang, dan merek pabrikan dikonfirmasi. |
| **`BLOCKED BY DATA`** | - **Kategori & Produk `Gypsum` (`Jayaboard`)**<br>- **`Alfafon Wallboard`** (baru teks naratif 1 paragraf)<br>- **`GRC`, `PVC Marmer`, `Vinyl`, `SPC`** | Gypsum & Deferred | `0` SKU, `0` foto produk nyata | Dilarang dibuatkan halaman kategori ataupun halaman produk sebelum bukti foto produk dan spesifikasi terkonfirmasi tersedia. |

---

## 6. Recommended URL Architecture & Approach Comparison

### 6.1 Evaluasi 4 Pendekatan Arsitektur Halaman

| Pendekatan | Kesesuaian dengan Data Aktual Griya Alfath | Search Intent Target | Risiko SEO (*Thin/Duplicate*) | Keputusan Rekomendasi |
| :--- | :--- | :--- | :--- | :--- |
| **1. Individual Product / SKU Detail Page** (`/produk/wpc/j-wp160-01/`, `/produk/plafon-pvc/sp-8001/`) | **BURUK** (hanya ada kode & swatch tanpa harga/berat/deskripsi unik per SKU) | Pencarian kode sangat spesifik | **SANGAT TINGGI** — memicu 150+ URL tipis & kanibalisasi internal | **TOLAK** untuk kode motif/warna satuan. Gunakan hanya untuk produk teknis utuh Kencana (**3 kandidat Ready for Detail**). |
| **2. Product Series Page** (`/produk/plafon-pvc/alfafon/`, `/produk/wpc/janur-j-series/`) | **SANGAT BAIK** (selaras struktur brosur distributor Indonesia: Merek + Seri + Tabel Ukuran/Motif) | Pencarian komersial bermerek (*"plafon pvc alfafon"*, *"wpc janur j series"*, *"plafon sakura"*) | **RENDAH** — setiap halaman menyatukan seluruh kode motif, ukuran varian, dan panduan pasang | **REKOMENDASI UTAMA** untuk lini bermerek dengan ≥ 10 kode/varian (`8 kandidat Ready for Series`). |
| **3. Category Landing Page** (`/produk/[category]/`) — *Baseline Saat Ini* | **OPTIMAL SAAT INI** (Phase 4C–4D sudah hidup untuk 7 kategori) | Pencarian kategori umum (*"jual plafon pvc solo"*, *"harga wpc dinding"*, *"baja ringan kencana"*) | **TERKENDALI** — seluruh sampel gudang & seri berdata minim terangkum kaya | **PERTAHANKAN SEBAGAI FONDASI** bagi kategori dan item berstatus `CATEGORY PAGE ONLY`. |
| **4. Catalog-Only Listing** (PDF/gambar brosur tanpa halaman kategori HTML) | **TIDAK MEMADAI** | Tidak terindeks per topik | Merugikan UX mobile & SEO B2B/B2C | Tidak dipakai (Phase 4C–4D sudah menggantinya dengan HTML statis). |

### 6.2 Struktur URL yang Direkomendasikan (Backward-Compatible)

Mempertahankan **100%** rute existing Phase 4C–4D dan memetakan Tier 2 secara selektif hanya pada halaman yang lolos syarat kedalaman konten:

```text
https://griyaalfath.com/produk/                                    [Live Hub — Phase 4C]
├── /produk/plafon-pvc/                                            [Live Category — Phase 4C]
│   ├── /produk/plafon-pvc/alfafon/                                [Phase 4E Target — Series Page: Mini/Plafon/Plus]
│   └── /produk/plafon-pvc/sakura-sp-series/                       [Phase 4E Target — Series Page: SP-8001..8035 & 7701..15]
├── /produk/aksesoris-plafon/                                      [Live Category — Phase 4D]
│   ├── /produk/aksesoris-plafon/kencana-baut-sds-waferhead/       [Phase 4E Batch 2 — Series Page]
│   └── /produk/aksesoris-plafon/kencana-wire-mesh-sni/            [Phase 4E Batch 2 — Series Page (setelah dim. lembar)]
├── /produk/wall-panel/                                            [Live Category — Phase 4D]
│   └── /produk/wall-panel/janur-sekat-ganda/                      [Phase 4E Batch 2 — Series Page: 4 Nat & 9 Nat]
├── /produk/wall-moulding/                                         [Live Category — Phase 4D]
│   └── /produk/wall-moulding/janur-lis-pigura/                    [Phase 4E Batch 2 — Series Page: 3..12cm & J-YTY/YTB]
├── /produk/wpc/                                                   [Live Category — Phase 4D]
│   └── /produk/wpc/janur-j-series/                                [Phase 4E Target — Series Page: setelah konfirmasi 21 vs 22mm]
├── /produk/baja-ringan/                                           [Live Category — Phase 4D]
│   └── /produk/baja-ringan/kencana-kanal-c-reng/                  [Phase 4E Target — Technical Detail Page]
├── /produk/galvalum/                                              [Live Category — Phase 4D]
│   ├── /produk/galvalum/kencana-ecoclip-ecosnap/                  [Phase 4E Target — Technical Detail Page]
│   ├── /produk/galvalum/kencana-genteng-metal/                    [Phase 4E Target — Technical Detail Page]
│   └── /produk/galvalum/kencana-genteng-rocky/                    [Phase 4E Batch 2 — Series Page]
└── /produk/gypsum/                                                [BLOCKED BY DATA — Jangan dibuat sampai data siap]
```

**Catatan URL:**
- Tidak menggunakan `/produk/{category}/{slug}` di level root `/{slug}` agar tidak bertabrakan dengan 100 artikel root existing.
- Konsisten dengan URL konvensi Phase 4A–4D (huruf kecil, kebab-case, *trailing slash*).

---

## 7. Data Model Assessment & Target Schema Design (Documentation Only)

### 7.1 Evaluasi Kritis Model Data Existing (`src/types/catalog.ts`, `productCatalog.ts`, `categoryExpansionData.ts`)

| Aspek Audit | Kondisi Saat Ini | Temuan Gap |
| :--- | :--- | :--- |
| **Separation of Concerns** | Metadata 8 kategori berada di `productCatalog.ts`, data `Plafon PVC` di `productCatalog.ts`, dan data 6 kategori lain di `categoryExpansionData.ts`. | **Terbelah dua:** `productCatalog.ts` masih menandai `isLiveRoute: false` untuk 6 kategori Phase 4D karena pembatasan scope 4D. Memerlukan konsolidasi single-source-of-truth sebelum Phase 4E. |
| **Type Safety** | Ketat tanpa `any`, memanfaatkan `VerificationStatus`. | Sudah baik, namun `attributes` masih berupa `label/value` string bebas sehingga filter/perbandingan dimensi terstruktur (lebar, tebal, panjang) tidak bisa dikueri secara programatik. |
| **Data Provenance** | `sourceReferences` dan `attribute.source` tercatat rapi. | Sudah memenuhi standar anti-halusinasi. Perlu tambahan `lastVerifiedDate` per record untuk siklus review stok/katalog. |
| **Missing-Value Handling** | Memakai fallback string (`"Konfirmasi via Sales"`). | Lebih aman jika dimodelkan terpisah antara `price: PriceInfo | null` dan `availability: 'check_with_sales' | 'by_order' | 'verified_stock'` agar lapisan UI & JSON-LD *Schema Generator* tidak mungkin keliru memancarkan `Offer` palsu. |
| **Relasi Kategori–Seri–SKU** | Tidak ada entitas `variants[]` maupun `relatedProductSlugs[]`. | Pada Phase 4E, Seri seperti `Alfafon` (`Mini 7mm`, `Plafon 8mm`, `Plus 8mm`) atau `Sakura` (`SP-8001..8035`) membutuhkan array `variants[]` bertipe eksplisit agar dirender sebagai tabel varian/swatch, bukan HTML hardcode. |
| **Dukungan SEO** | `seo` terpisah pada konstanta file halaman. | Wajib masuk menjadi properti terstruktur di dalam model `CatalogPageEntity` (`seo: { title, description, canonicalPath, ogImage, schemaKind }`). |

### 7.2 Rancangan Kontrak Model Target (Dokumentasi Saja — Jangan Diimplementasikan di Fase Audit Ini)

```ts
// Rancangan Dokumentasi Phase 4E — JANGAN ditulis ke src/types/ sebelum Phase 4E disetujui
export type ReadinessLevel = 'detail' | 'series' | 'category-only' | 'blocked';

export type StructuredAvailability = 'check_with_sales' | 'by_order' | 'verified_stock';

export interface VerifiedDimensionSpec {
  widthCm?: number | string;
  lengthM?: number | string;
  thicknessMm?: number | string;
  effectiveWidthMm?: number | string;
  unit: 'lembar' | 'batang' | 'dus' | 'roll' | 'unit' | 'paket';
  verification: VerificationStatus;
  source: string;
}

export interface ProductVariantEntry {
  variantCode: string; // e.g., 'SP-8001', 'C75-0.75', 'WP4-001'
  label: string;
  dimensionOverride?: Partial<VerifiedDimensionSpec>;
  finishNote?: string;
}

export interface ProductEntitySeo {
  title: string;
  description: string;
  canonicalPath: string; // e.g., '/produk/galvalum/kencana-genteng-metal/'
  schemaKind: 'Product' | 'ProductCollection';
  indexable: boolean; // false jika masih draft/blocked
}

export interface CatalogDetailOrSeriesRecord extends CatalogSeriesRecord {
  readiness: ReadinessLevel;
  brandId?: string | null;
  material?: string;
  materialVerification: VerificationStatus;
  dimensions?: VerifiedDimensionSpec;
  variants?: ProductVariantEntry[];
  price: { amount: number; currency: 'IDR'; unitLabel: string } | null; // wajib null sebelum harga terverifikasi
  availability: StructuredAvailability; // default 'check_with_sales'
  relatedCategorySlugs: string[];
  relatedSeriesSlugs: string[];
  serviceBridgeSlug?: string | null;
  seo?: ProductEntitySeo;
}
```

---

## 8. SEO & Structured Data Assessment

1. **Aturan Canonical & Non-Kanibalisasi:**
   - Setiap merek/seri yang menyentuh lintas kategori (mis. `JANUR` muncul di `Wall Panel`, `Wall Moulding`, dan `WPC`; `Sakura` di `Plafon PVC` dan `Aksesoris Ornamen`) **wajib ditetapkan pada tepat 1 kategori kanonis**:
     - `Sakura SP Series` -> `/produk/plafon-pvc/sakura-sp-series/` (bukan duplikat di Aksesoris).
     - `JANUR WPC J-Series` -> `/produk/wpc/janur-j-series/`.
     - `JANUR Sekat Ganda 4/9 Nat` -> `/produk/wall-panel/janur-sekat-ganda/`.
     - `JANUR Lis Pigura & Moulding` -> `/produk/wall-moulding/janur-lis-pigura/`.
2. **Breadcrumb Hierarchy:**
   - Level 1: `Beranda` (`/`)
   - Level 2: `Produk` (`/produk/`)
   - Level 3: `[Nama Kategori]` (`/produk/[category]/`)
   - Level 4: `[Nama Seri / Produk]` (tanpa link aktif, posisi terminal `BreadcrumbList`)
3. **Structured Data (Schema.org):**
   - **Halaman Kategori (`/produk/[category]/`):** Pertahankan `CollectionPage` + `ItemList` + `BreadcrumbList` (+ `FAQPage` bila ada akordeon terlihat). Pada implementasi Phase 4E nanti, entri `ItemList` menautkan URL halaman seri/detail hidup (bukan sekadar `#anchor`), sedangkan item `CATEGORY PAGE ONLY` tetap menggunakan `#anchor`.
   - **Halaman Detail Teknis (`READY FOR DETAIL PAGE` — 3 produk Kencana):** Gunakan `Product` (`name`, `image`, `description`, `brand`, `material`, `additionalProperty` dari spesifikasi terverifikasi SNI/dimensi) + `BreadcrumbList`. **DILARANG keras menyertakan `offers.price`, `priceCurrency`, `availability: InStock`, `aggregateRating`, atau `review`** selama `price === null` (mencegah pelanggaran *Product Snippets policy* Google).
   - **Halaman Seri (`READY FOR SERIES PAGE ONLY`):** Gunakan `CollectionPage` + `ItemList` varian atau `Product` tanpa `Offer`/`AggregateRating` (atau `ProductGroup` bila setiap varian dimodelkan bersih); jangan memalsukan 1 SKU tunggal.
4. **Metadata & Anti-Thin-Content Checklist per Halaman Baru:**
   - Wajib memiliki minimal `300+` kata konten substantif terverifikasi (aplikasi penggunaan nyata, tabel spesifikasi terverifikasi, perbandingan antar-varian/profil, panduan pemasangan atau kesesuaian aksesori berpasangan, serta FAQ berbasis bukti). Jika fakta tidak mencapai standar tersebut, pertahankan entitas di level Category Page (`CATEGORY PAGE ONLY`).

---

## 9. Risks and Constraints

| ID Risiko | Deskripsi Risiko | Dampak | Mitigasi Wajib |
| :--- | :--- | :--- | :--- |
| **RSK-01** | Konflik ketebalan `WPC WP160` (`2,2 cm` pada brosur `012/015` vs `21 mm` pada `034`) & `Wallboard 0,9 mm` (`041/045`) | Kesalahan spesifikasi dimensi bagi kontraktor / estimasi volume B2B | Minta konfirmasi pengukuran fisik dari tim gudang Delanggu sebelum membuka halaman seri `/produk/wpc/janur-j-series/`. |
| **RSK-02** | Hub `/produk/` (`productCatalog.ts`) masih menandai 6 kategori 4D sebagai `isLiveRoute: false` & Header/Footer memuat link `/brand/`, `/produk/gypsum/` yang 404 | Mengurangi aliran *internal link equity* ke 6 halaman kategori yang sudah hidup | Jadwalkan sinkronisasi hub `productCatalog.ts` + pembersihan link navigasi sebagai langkah prasyarat sebelum membuka rute Tier 2. |
| **RSK-03** | Pemilik bisnis belum mengonfirmasi merek resmi untuk kode `AF/IF`, `IKP`, `S-025`, `AL01–14`, `DFX/X-527`, `Cutting Board PVC (ACB)` | Tidak dapat membangun `Product.brand` schema yang valid atau halaman seri bermerek | Tahan seluruh entitas tersebut di kategori induk (`CATEGORY PAGE ONLY`) dengan badge *Kode Seri / Sampel* sampai dikonfirmasi. |
| **RSK-04** | Pembuatan halaman untuk setiap kode motif (`150+` SKU tanpa harga) | Penalti indeksasi *Crawled - currently not indexed* / *thin content* pada domain baru `griyaalfath.com` | Terapkan aturan tegas: **1 URL per Seri/Lini Teknis**, kode motif ditampilkan sebagai katalog visual & tabel pilihan di dalam halaman seri. |
| **RSK-05** | Tidak adanya harga & stok real-time (`DEC-05` & `DEC-01` belum aktif) | Potensi ketidakcocokan skema Google Rich Results jika `Offer` dipaksakan | Tetap tampilkan UI netral *Konfirmasi via Sales / WhatsApp* dan tahan properti `Offer` dari JSON-LD. |

---

## 10. Recommended Implementation Sequence (Post-Approval Roadmap)

Sebelum menulis kode route Phase 4E apa pun, ikuti urutan bertahap berikut:

1. **Gerbang Pra-Implementasi (Konfirmasi Data Pemilik Bisnis):**
   - Verifikasi fisik tebal aktual `JANUR WPC WP160` (`21 mm` vs `22 mm`) dan panjang batang `Alfafon` (`3m/4m/6m`) serta `Sakura SP`.
   - Verifikasi fisik `Wallboard 40cm` (`0,9 mm` vs ketebalan panel penuh) dan dimensi panjang `JANUR Wallpanel 4/9 Nat`.
   - Minta foto fisik dan spesifikasi tebal/ukuran papan `Gypsum` jika ingin membuka blokade `/produk/gypsum/`.
2. **Langkah 1 — Sinkronisasi Hub & Fondasi Model Data (`0` route baru):**
   - Sinkronkan `isLiveRoute: true` pada `productCatalog.ts` untuk 6 kategori Phase 4D yang sudah hidup, rapikan navigasi `DesktopHeader`/`Footer` agar tidak memicu tautan `404` ke `/brand/` atau `/produk/gypsum/` sebelum siap.
   - Tingkatkan `src/types/catalog.ts` menggunakan rancangan `CatalogDetailOrSeriesRecord` dengan `readiness`, `price: null`, dan `seo`.
3. **Langkah 2 — Pilot Implementasi Phase 4E Batch 1 (`3` Detail Teknis + `2–3` Seri Flagship):**
   - `/produk/baja-ringan/kencana-kanal-c-reng/` (`Detail`)
   - `/produk/galvalum/kencana-ecoclip-ecosnap/` (`Detail`)
   - `/produk/galvalum/kencana-genteng-metal/` (`Detail`)
   - `/produk/plafon-pvc/alfafon/` (`Series` — jika panjang batang dikonfirmasi, atau catat keterbatasan panjang)
   - `/produk/plafon-pvc/sakura-sp-series/` (`Series`)
   - `/produk/wpc/janur-j-series/` (`Series` — setelah `21 mm vs 22 mm` dikonfirmasi)
4. **Langkah 3 — Ekspansi Batch 2 (`Series` Pendukung):**
   - `JANUR Wallpanel Sekat Ganda`, `JANUR Lis Pigura & Wall Moulding`, `Kencana Genteng Rocky`, `Kencana Baut SDS & Waferhead`, `Kencana Wire Mesh SNI`.

---

## 11. Explicitly Blocked Items (DO NOT BUILD WITHOUT EVIDENCE)

1. **`/produk/gypsum/` & seluruh sub-rute produk Gypsum (`Jayaboard`):** **BLOCKED BY DATA** (`0` foto papan fisik, `0` SKU, `BF-026 Needs Confirmation`).
2. **Halaman detail per kode motif / per ukuran satuan (`150+` kandidat):** **REJECTED (Anti-Thin-Content)** — contoh: `AF 20001..20172`, `SP-8001..8035`, `J WP160-01..30`, `AL01-00..AL14-00C`, `ACB-4801..4830`, `JANUR 03-A..120`, `AF 20131`, `IKP 2015`, `S-025`.
3. **Kategori Ditahan (`PRODUCT_TAXONOMY.md`):** `/produk/grc/`, `/produk/pvc-marmer/`, `/produk/vinyl/`, `/produk/spc/` (tidak memiliki bukti katalog produk memadai).
4. **Produk yang baru berupa kalimat brosur tanpa aset/SKU:** `Alfafon Wallboard` pada `019`.
5. **Skema JSON-LD Terlarang Sebelum Data Bisnis Disahkan:** `Offer.price`, `InStock`, `AggregateRating`, `Review`.
