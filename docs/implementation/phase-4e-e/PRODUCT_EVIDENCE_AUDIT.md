# PRODUCT EVIDENCE AUDIT — PHASE 4E-E (GATE 1)

**Metode Audit:** Inspeksi visual langsung terhadap berkas gambar WebP di `public/assets/images/catalog/` & `public/assets/images/portfolio/`, verifikasi silang terhadap `src/data/categories.ts`, `src/data/productCatalog.ts`, `src/data/categoryExpansionData.ts`, serta `docs/planning/phase-1-2/BUSINESS_FACTS_REGISTER.xlsx`.  
**Prinsip Wajib:** Teks pada nama file atau narasi brosur umum **tidak dianggap** sebagai spesifikasi final apabila bertentangan antar-dokumen atau tidak disertai unit/konteks produk fisik yang jelas.

---

## 1. Bukti Visual & Sumber untuk 5 Kasus Terbuka

### Kasus 1 — WPC JANUR J-Series (`J WP160`): `22 mm` vs `21 mm`
- **Aset yang Diperiksa Langsung:**
  1. `public/assets/images/catalog/katalog-plafon-pvc-wall-panel-012-640w.webp`: Header bertuliskan **`Janur LIS PIGURA`** dan **`WALL PANEL CATALOG`**. Menampilkan kode `J WP160-01` s.d. `J WP160-16`. Di bawah setiap kode tertulis dimensi: **`16cm*2.2cm*3m`** (`2,2 cm` = **`22 mm`**). Footer berisi pil pencarian merah `griyaalfath.com`.
  2. `public/assets/images/catalog/katalog-plafon-pvc-wall-panel-015-640w.webp`: Lembar lanjutan seri yang sama untuk kode `J WP160-17` s.d. `J WP160-30` *(tanpa kode `-26` di grid)*. Di bawah setiap kode juga tertulis **`16cm*2.2cm*3m`** (`22 mm`).
  3. `public/assets/images/catalog/katalog-plafon-pvc-wall-panel-034-640w.webp`: Judul **`WPC Specification`** dengan logo Janur di kanan atas. Gambar penampang melintang (*cross-section diagram*) menuliskan lebar **`160mm`** dan tinggi profil **`21mm`**. Bagian bawah poster juga memuat data kontak tidak terverifikasi (`info@griyaalfath.com` dan `+62 821 3451 6288`).
- **Status Implementasi Saat Ini:** `categoryExpansionData.ts#L1028`, `#L1040`, `#L1111` menerbitkan **`2,2 cm`** (`22 mm`) dengan status `verified`, sementara `034` tidak dipakai di UI.
- **Kesimpulan Bukti:** Kedua materi cetak memakai logo Janur dan lebar `16 cm` (`160 mm`), tetapi memberi angka tinggi/ketebalan berbeda (`2,2 cm / 22 mm` vs `21 mm`). Spesifikasi ketebalan tidak layak dilabeli `verified` 100% sampai sampel fisik `J WP160` diukur langsung di gudang Delanggu.

---

### Kasus 2 — Wallboard `40 cm x 2,95 m`: Spesifikasi `0,9 mm`
- **Aset yang Diperiksa Langsung:**
  1. `public/assets/images/catalog/katalog-plafon-pvc-katalog-041-640w.webp`: Poster berjudul **`Wallboard`** dengan subjudul miring **`40cm x 2.95m x 0.9mm`**, logo Griya Alfath (`GriyaAlfath.com`), gambar motif marmer gelap bertuliskan **`DFX-879-8`**.
  2. `public/assets/images/catalog/katalog-plafon-pvc-katalog-045-640w.webp`: Format identik berjudul **`Wallboard 40cm x 2.95m x 0.9mm`**, gambar motif tekstur kain abu-abu bertuliskan **`X-527-A-201`**.
- **Status Implementasi Saat Ini:** `categoryExpansionData.ts#L497-L498` menulis `Lebar 40 cm × Panjang 2,95 m (0,9 mm pada penamaan lembar)` dengan status `verified`.
- **Kesimpulan Bukti:** Angka **`0.9mm`** memang tercetak eksplisit pada kedua poster, namun **secara teknis tidak jelas artinya**: apakah ketebalan dinding/lapisan kulit (*wall skin*) `0,9 mm`, lapisan laminasi, atau salah ketik dari `9 mm` (`0.9 cm`) ketebalan total panel wallboard berongga (bandingkan dengan JANUR Wallpanel Sekat Ganda yang tercatat `9 mm & 10 mm`). Mengklaim `tebal total 0,9 mm` berisiko salah informasi teknis bagi kontraktor; status atribut `0,9 mm` harus diturunkan menjadi **`partial` / `Needs Confirmation`**.

---

### Kasus 3 — Cutting Board PVC (`ACB-4801` s.d. `ACB-4830`)
- **Aset yang Diperiksa Langsung:**
  1. `public/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-001-640w.webp`: Bagian atas menampilkan 20 motif papan berkode `IF 20102C-11` .. `IFP 20173-11`. Bagian bawah berjudul **`CUTTING BOARD PVC`**, menampilkan **30 motif panel berpola kerawang/kisi potongan (*laser-cut partition/lattice*)** dengan kode **`ACB-4801`** hingga **`ACB-4830`**.
  2. Teramati watermark samar melintang di tengah grid sekitar `ACB-4816` / `ACB-4817` (identik dengan format border oranye dari sumber lembar `002/004/005`), **tanpa** logo merek/pabrikan eksplisit, **tanpa** ukuran panjang × lebar (misalnya 120×240 cm atau ukuran partisi lain), **tanpa** ketebalan, dan **tanpa** keterangan penggunaan (partisi ruangan, lis dekoratif, atau kisi plafon).
- **Status Implementasi Saat Ini:** Tidak dicantumkan sebagai entitas tersendiri di `productCatalog.ts` maupun `categoryExpansionData.ts`.
- **Kesimpulan Bukti:** Bukti visual kode `ACB-4801..4830` nyata adanya pada aset `001`, tetapi informasi komersial (apakah aktif dijual Griya Alfath), kategori aplikasi, merek, serta dimensi/tebal sama sekali **tidak tersedia**. Tetap berada di status **`Needs Confirmation` / `CATEGORY PAGE ONLY` atau `BLOCKED` sampai konfirmasi pemilik**.

---

### Kasus 4 — Identitas Merek & Spesifikasi Seri Kode `AF / AFP / IF / IFP / IKP / S-025`
- **Aset yang Diperiksa Langsung:**
  1. `katalog-plafon-pvc-plafon-pvc-005-640w.webp`: Lembar grid 35 swatch berkode `AF 20001 GLOSY`, `AF 20002 DOFF`, `AF 20003` .. `AF 20080`. Border oranye bermotif bunga putih-oranye. **Tidak ada nama pabrik/merek**, **tidak ada tebal/panjang/lebar**.
  2. `katalog-plafon-pvc-plafon-pvc-004-640w.webp`: Lembar grid 35 swatch berkode `AF 20081` .. `AF 20123` + `AFP 20118`. Border oranye identik. **Tidak ada merek atau ukuran**.
  3. `katalog-plafon-pvc-plafon-pvc-002-640w.webp`: Lembar grid 35 swatch berisi `AF 20124` .. `AF 20172` (termasuk `AFP 20142..20145`) **dan pada baris paling bawah memuat 5 swatch berkode `IF 20001-12`, `IF 20036-12`, `IFP 20049-12`, `IF 20068-12`, `IFP/IF 20099C-11`**.
  4. `katalog-plafon-pvc-plafon-pvc-001-640w.webp`: Memuat 20 swatch berkode `IF 20102C-11` .. `IFP 20173-11` yang **berpasangan angka motifnya dengan seri `AF`** (misalnya `IF 20102C-11` ↔ `AF 20102C`, `IFP 20118-12` ↔ `AFP 20118`, `IF 20131-12` ↔ `AF 20131`, `IF 20172-11` ↔ `AF 20172`). Border oranye identik dengan `002/004/005`.
  5. `portfolio/plafon-pvc-solo-pemasangan-108-640w.webp`: Foto sampel papan fisik di gudang berstiker teks **`AF 20131`** (serat kayu putih).
  6. `portfolio/plafon-pvc-solo-pemasangan-107-640w.webp`: Foto sampel papan fisik di gudang berstiker teks **`ikp 2015`** (floral putih tepi garis). Di latar belakang terlihat kardus bertuliskan sebagian `KODE : IKP-...` dan `PJG : ... Mtr` dengan logo kuda/singa pada kotak merah-putih.
  7. `portfolio/plafon-pvc-solo-pemasangan-122-640w.webp`: Foto 3 bilah sampel motif marmer berlabel **`S-025`**, **`XD-9078-2`**, **`D9001-2`**.
- **Kesimpulan Bukti:** Kode motif visual dan foto sampel fisiknya **terverifikasi nyata**, namun **merek pabrikan resmi** (apakah dari pabrikan Alfafon, Indo Plafon / IKP, atau distributor lain — dilarang menebak dari inisial `AF`/`IF`/`IKP`) serta **ketebalan (mm), lebar (cm), dan panjang batang (`3/4/5/6 m`)** **belum terverifikasi** untuk seluruh seri kode ini. Status di `productCatalog.ts` harus tetap `brandVerification: 'partial'` (`CATEGORY PAGE ONLY`, `noindex` untuk rute detail terpisah).

---

### Kasus 5 — Gypsum (`Jayaboard` / `GNET`)
- **Aset & Sumber yang Diperiksa Langsung:**
  1. `public/assets/images/catalog/katalog-plafon-pvc-gypsum-021-640w.webp`: Halaman cover/grafis promo bertuliskan logo **`jayaboard Kini dan seterusnya`** dan logo **`GriyaAlfath.com`**, hanya berisi 4 foto eksterior rumah & interior ruang tamu. Tidak ada foto papan gypsum, tidak ada nama varian produk (mis. standar vs tahan lembap), tidak ada tebal/dimensi.
  2. `public/assets/images/catalog/katalog-plafon-pvc-gypsum-036-640w.webp`: Grafik **`GNET Solusi Bahan Bangunan`**, peta Indonesia ("Lebih Dari 40 Titik Distribusi"), deretan logo merek (`jayaboard`, `Penguin`, `ROCKWOOL`, `INDOBOARD`, `JETRI`), serta teks footer: *"Katalog ini disebarkan ulang oleh Griya Alfath sebagai distributor produk dengan merk JAYABOARD. Pemesanan dan cek stock bisa langsung menghubungi : 0821 5724 9454"*.
  3. `docs/planning/phase-1-2/BUSINESS_FACTS_REGISTER.xlsx` (`BF-026`): Spesifikasi standar material (`BF-026`) masih berstatus **`Needs Confirmation` / `Pending Confirmation`**.
- **Kesimpulan Bukti:** Terdapat konflik konteks (header `GNET` namun catatan footer menyebut distributor `JAYABOARD`), `0` foto produk papan fisik, `0` SKU, dan `0` dimensi/ketebalan resmi (`9 mm` / `12 mm` / `120 x 240 cm` belum terdokumentasi di aset/konfirmasi pemilik). Sesuai keputusan bisnis, status **`BLOCKED BY DATA`** (`routeStatus: 'blocked_by_data'`, `indexability: 'noindex'`) **wajib dipertahankan**.
