# Product Data Integrity Audit — Phase 4E-C

**Dasar Audit:** Data terimplementasi (`productCatalog.ts`, `categoryExpansionData.ts`, `siteConfig.ts`), aset `public/assets/images/catalog/` & `portfolio/`, dan dokumen Phase 4E (`PHASE_4E_PRODUCT_READINESS_AUDIT.md`).

---

## 1. Status Klasifikasi Phase 4E (Dipertahankan Utuh)

- **`READY FOR DETAIL PAGE` (3 Kandidat):** `Kencana Rangka Atap (Kanal C75/C80 & Reng Asimetris)`, `Kencana Atap Boltless (Ecoclip & Ecosnap)`, `Kencana Genteng Metal (Klasik, Tora Tora, Cakra)`.
- **`READY FOR SERIES PAGE ONLY` (8 Kandidat):** `Alfafon (Mini, Plafon, Plus)`, `Sakura SP Series`, `JANUR WPC J-Series`, `JANUR Wallpanel Sekat Ganda`, `JANUR Lis Pigura & Moulding`, `Kencana Genteng Rocky & Nok`, `Kencana Baut SDS & Waferhead`, `Kencana Wire Mesh SNI`.
- **`CATEGORY PAGE ONLY`:** `Lamiwood Laminate Series`, `Indeks Kode AF/IF`, `Cutting Board PVC (ACB-4801..4830)`, sampel gudang (`AF 20131`, `IKP 2015`, `S-025/XD-9078/D9001`), `LIST PVC AL01..14`, `Sakura Ornamen`, `Wallboard 40cm (DFX/X-527)`, `Seri 1-306xx`, `WPC J GS15/Plint PDD08`, `WPC PS Series`, `Bukit Truss C75×0,75`, `Kencana PEB/Roll On Site`, `Motto Hollow Kisi-Kisi`.
- **`BLOCKED BY DATA`:** `Gypsum`, `Alfafon Wallboard`, `GRC`, `PVC Marmer`, `Vinyl`, `SPC`.

---

## 2. Matriks Konflik Data Produk & Klaim yang Belum Terverifikasi

| Data Field / Item | Current Value in Repo | Source Evidence | Confidence | Conflict / Gap | Publication Eligibility | Required Verification |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **WPC J-Series Thickness (`WP160`)** | `2,2 cm` (`22 mm`) di UI live `categoryExpansionData.ts#L929`; `21 mm` di aset terbuang `034` | `wall-panel-012` & `015` (*16cm \* 2.2cm \* 3m*) vs `wall-panel-034` (*160mm × 21mm*) | **Medium** | **YA** — selisih `1 mm` antar dua brosur resmi JANUR; selain itu `034` memuat kontak `info@griyaalfath.com` + `6282134516288` | **Jangan buka halaman seri tersendiri** sampai ketebalan fisik dikonfirmasi | Ukur ketebalan fisik sampel `JANUR WP160` di gudang HQ Delanggu |
| **Wallboard `40 cm` Thickness (`DFX` / `X-527`)** | `"0,9 mm (pada penamaan lembar)"` | `katalog-plafon-pvc-katalog-041` & `045` (*Wallboard 40cm x 2.95m x 0.9mm*) | **Low–Medium** | **YA** — angka `0,9 mm` kemungkinan ketebalan kulit luar PVC atau salah cetak `9 mm` pada brosur sumber | Tetap pakai catatan hati-hati di kategori; **tidak boleh** dipakai untuk tabel kalkulasi atau detail teknis | Verifikasi fisik tebal total panel Wallboard `DFX-879-8` & `X-527-A-201` di gudang |
| **Cutting Board PVC (`ACB-4801`–`4830`)** | Tercatat kode `ACB-4801` s.d. `ACB-4830` di bagian bawah gambar `001`; **tidak** ada di `productCatalog.ts` maupun `categoryExpansionData.ts` | `katalog-plafon-pvc-plafon-pvc-001` (`4. Plafon PVC ... dan Cutting Bard PVC.jpg`) | **Low** | **YA** — identitas merek, dimensi, ketebalan, serta peruntukan pemasangan tidak tercantum | **Belum layak dipublikasikan** sebagai produk terpisah (`CATEGORY / BLOCKED`) | Konfirmasi pemilik apakah item dijual di Griya Alfath serta lengkapi ukuran/merek |
| **Seri Kode `AF / IF / IKP / S-025`** | Label: `"Merek menanti konfirmasi"` / `"Kode Seri / Sampel"` | `001, 002, 004, 005, 017` & foto `portfolio/107, 108, 122` | **Medium** (kode valid; merek pabrik null) | Belum ada nama merek pabrikan resmi, panjang batang, maupun ketebalan | Boleh tampil sebagai *Kode Seri / Sampel* di `/produk/plafon-pvc/` | Konfirmasi pemilik usaha mengenai pabrik/merek asal dan ukuran lembar (`3/4/5/6 m`) |
| **Gypsum (`Jayaboard`)** | UI `/produk/` menulis `"Data Dalam Kurasi"`; rute `/produk/gypsum/` tidak ada | `021` (foto rumah/interior + logo Jayaboard), `036` (peta se-Indonesia), `BF-026` | **Unverified** | **YA** — `0` foto produk papan fisik, `0` SKU, tebal `9/12 mm` belum dikonfirmasi | **BLOCKED BY DATA** | Dokumentasi fisik produk papan gypsum + konfirmasi merek/tebal/ukuran resmi |
| **`siteConfig.ts#L32` (`Plafon PVC shortDesc`)** | `"Panel plafon PVC anti air & tahan rayap untuk hunian maupun proyek komersial."` | Terender pada Homepage (`#kategori-material`) & MegaMenu (`Produk`), bertentangan dengan sterilisasi klaim di `productCatalog.ts#L42` | **Low** | **YA** — masih mencantumkan klaim ketahanan generik `"anti air & tahan rayap"` di `siteConfig.ts` tanpa atribusi seri/uji lab | Perlu diselaraskan saat refactor SSOT agar bebas klaim generik tak bersumber | Samakan copy `siteConfig.ts` dengan copy faktual terverifikasi di `productCatalog.ts` |
| **`siteConfig.ts#L88` (`Galvalum shortDesc`)** | *"Atap boltless Ecoclip & Ecosnap Zinium G.550 serta Genteng Metal & Rocky Kencana."* | Sudah bersih pasca 4E-B (sebelumnya *"tahan korosi"*) | **High** | Tidak ada (konsisten dengan `038, 040, 044`) | Layak publikasi | — |
