# KNOWN ISSUES & PHASE 4C STOP BOUNDARIES

1. **Tujuh Halaman Kategori Lainnya Sengaja Belum Dibangun (Strict Scope Lock):**
   - Sesuai instruksi pembatasan Phase 4C, rute `/produk/aksesoris-plafon/`, `/produk/wall-panel/`, `/produk/wall-moulding/`, `/produk/wpc/`, `/produk/gypsum/`, `/produk/baja-ringan/`, dan `/produk/galvalum/` belum dibuat halamannya pada tahap ini.
   - Kartu pada `/produk/` mengarahkan ke WhatsApp konsultasi masing-masing kategori (selain `/produk/plafon-pvc/` yang langsung menautkan halaman live), sedangkan navigasi global header tetap mencerminkan arsitektur rute target final.

2. **Kelompok Kode Seri `AF/IF`, `IKP 2015`, & `S-025 / XD-9078-2 / D9001-2` Belum Bermerek Pabrikan:**
   - Dalam `PRODUCT_CATALOG_INVENTORY.xlsx`, nama produsen untuk kode-kode tersebut berstatus `Pending Brand Confirmation` / `Unidentified`. UI Phase 4C melabelinya jujur sebagai *"Kode Seri / Sampel"* dan *tidak* mengarang merek pabrikan.

3. **Harga, Stok Real-Time, & Spesifikasi Dimensi Lanjutan Tidak Tersedia:**
   - `Lamiwood`, `Sakura SP`, dan seri kode `AF/IF` belum memiliki tabel panjang lembar/ketebalan terverifikasi per SKU maupun harga & status stok. Seluruh kartu menampilkan fallback netral *"Tanya Harga Terkini (Ecer & Proyek)"* menuju WhatsApp `0821-5724-9454`.

4. **Brosur Yang Dikecualikan (`lamiwood-007` & `janur-wall-panel-008`):**
   - Kedua aset tersebut memuat nomor telepon dan email eksternal yang belum terverifikasi di register fakta bisnis sehingga tidak ditampilkan pada UI Phase 4C (diganti `lamiwood-010` yang konsisten dengan `0821-5724-9454`).

5. **Production Field Metrics & Google Rich Results (`NOT TESTED`):**
   - Belum ada deployment ke `https://griyaalfath.com`, sehingga field Core Web Vitals (`CrUX`) dan pengujian URL live Google belum dapat dijalankan.

6. **Sandbox Telemetry CLI:**
   - Tetap memerlukan `ASTRO_TELEMETRY_DISABLED=1` saat menjalankan CLI Astro di dalam sandbox Windows.
