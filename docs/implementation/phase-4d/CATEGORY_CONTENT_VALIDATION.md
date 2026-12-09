# Category Content Validation Report — Phase 4D

**Prinsip Validasi:** Zero fabrication (tanpa karangan harga, stok numerik, klaim garansi, rating, maupun merek untuk seri tanpa identitas pabrikan).

---

## 1. Hasil Audit Integritas Konten Otomatis (`validate-data-4d.mjs`)

- **Total jalur aset gambar `.webp` terverifikasi:** `90` varian file pada `src/data/categoryExpansionData.ts` -> **Seluruh 90 file eksis di `public/` (`missingAssets: []`)**.
- **Pemindaian teks terlarang pada HTML hasil build (`dist-astro/`):**
  - Email belum terverifikasi `info@griyaalfath.com`: **0 temuan**
  - Nomor kontak sekunder tidak terverifikasi `6282134516288` / `082134516288`: **0 temuan**
  - Harga rekayasa (`Rp <angka>`): **0 temuan**
  - Klaim garansi tanpa bukti (`garansi`): **0 temuan**

---

## 2. Daftar Aset Dieksklusi & Alasan Penolakan

| Asset ID | Kategori Asal | Alasan Eksklusi |
| :--- | :--- | :--- |
| `katalog-plafon-pvc-lis-molding-026` | Wall Moulding | Brosur menampilkan kontak tidak terverifikasi (`+62 821-3451-6288` / `info@griyaalfath.com`) |
| `katalog-plafon-pvc-katalog-034` | WPC | Memuat kontak/sumber sekunder tidak terverifikasi |
| `katalog-plafon-pvc-wall-panel-008` | WPC | Memuat kontak sekunder tidak terverifikasi |
| `katalog-plafon-pvc-gypsum-021` & `036` | Gypsum | Tidak menampilkan produk papan gypsum/SKU/spesifikasi dimensi; kategori berstatus `BLOCKED BY DATA` |

---

## 3. Kesesuaian Klaim per Kategori terhadap Bukti Visual

1. **Aksesoris Plafon:**
   - Kode `AL01-00`–`AL14-00C`, Fitting `30-B01`–`30-D05`, Ornamen `60-C01..D04`, `70-C01/D01` dibaca langsung dari `011`.
   - `Sakura Ornamen 60cm` & `70x90cm` dibaca dari `020`.
   - `Kencana Baut SDS (8x13, 12x20, 12x45, 12x50)` & `Waferhead (10x16, 10x22, 10x30)` dari `032`.
   - `Kencana Wire Mesh SNI 07 0663 1995` (diameter `4 mm – 12 mm`) dari `033` dan `039`.
2. **Wall Panel:**
   - `Wallboard 40cm x 2,95m` seri `DFX-879-8` & `X-527-A-201` (`041`, `045`); label merek diisi `Wallboard DFX / X-527` dengan status `partial` (tidak mengarang nama pabrik).
   - `JANUR Wallpanel 4 Nat & 9 Nat Versi Sekat Ganda` lebar `30 cm`, tebal `9 mm & 10 mm`, kode `WP4-001..003` & `WP9-001..003` dari `030`, `027`, `022`.
   - Seri `1-30601` s.d. `1-30633` & `Series Laminate` dari `017`.
3. **Wall Moulding:**
   - `JANUR Siku 3` & `Siku L` lebar `3 cm`, panjang `4 meter`, kode `V-A..VP-WG` & `L-W..L-A3` dari `013`.
   - `JANUR Lis Pigura 3, 4 & 5,5 cm` panjang `4 meter` (`006`) + sampel gudang `JANUR 055-W` (`portfolio/100`).
   - `JANUR 6, 8, 12 cm` (`4 meter`, `003`) & `Wall Moulding J-YTY / J-YTB` (`3 meter`, lebar `3/4/5.5/6 cm`, `016`).
4. **WPC:**
   - `JANUR Wall Panel WPC J-Series` kode `J WP160-01` s.d. `J WP160-30`, ukuran `16 cm x 2,2 cm x 3 m` (`012`, `015`).
   - `J GS15-1..10` (`3m x 15cm`) & `Plint Dinding J PDD08-1..2` (`3m x 8cm`) dari `042`.
   - `WPC PS Series J WPC12-1, 12-2, 16-1` (`3m`, `016`) + foto aplikasi terpasang (`portfolio/117`).
5. **Baja Ringan:**
   - Foto gudang `Bukit Truss 75 x 0.75` (`portfolio/092`).
   - `Kencana Kanal C80/C75` & `Reng Asimetris TH 25/30/45`, mutu `G.550`, `SNI BJLAS 4096: 2007/2019`, `AZ/AS 100` (`037`).
   - `Kencana PEB Yield 450/550 Mpa, Z220/Z275` (`023`) & `Roll On Site` (`028`).
   - `Hollow Kisi-Kisi Motto` (`031`).
6. **Galvalum:**
   - `Kencana Ecoclip` (gelombang `37 mm`, efektif `690/1000 mm`) & `Ecosnap` (gelombang `40 mm`, efektif `445 mm`), `Zinium G.550 0,45 mm TCT Boltless` (`044`).
   - `Kencana Genteng Metal Klasik/Tora Tora/Cakra` (`770 x 800 mm`, `±1,5 kg`, jarak reng `385 mm`, `5°–90°`, `040` + `043`).
   - `Kencana Genteng Rocky` (`800 mm`, 6 pilihan warna) + `Nok Segitiga` & `Nok Bulat` (`038`).
