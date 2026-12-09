# KNOWN ISSUES & PHASE 4B BOUNDARIES

1. **Rute Sekunder Navigasi Menunggu Phase 4C+ (Expected `404`):**
   - Link di `DesktopHeader`, `MobileDrawer`, dan `Footer` mengarah ke `/produk/`, `/produk/*`, `/brand/`, `/layanan/`, `/artikel/`, `/tentang-kami/`, dan `/kontak/` sesuai sitemap final. Halaman sekunder tersebut sengaja belum diimplementasikan dalam scope Phase 4B.
   - Seluruh tombol aksi utama di konten homepage Phase 4B mengarah ke anchor section internal (`#kategori-material`) atau WhatsApp resmi `https://wa.me/6282157249454`.

2. **Field Core Web Vitals & Live Google Rich Results (`NOT TESTED`):**
   - Pengukuran real-user field (`LCP`, `INP`, `CLS` di CrUX) serta validator URL live Google belum dapat dijalankan karena website belum di-deploy ke hosting produksi `https://griyaalfath.com`.

3. **Data Bisnis Masih Menunggu Konfirmasi Pemilik Usaha (`Unverified Fields Held`):**
   - Alamat jalan lengkap HQ Delanggu, koordinat peta publik, daftar cabang tambahan (`Tlobong`, `Kartasura`, `Wonogiri`), alamat email resmi, akun media sosial, entitas hukum (PT/CV), jam operasional tetap, harga pasti per unit/m², status ready stock spesifik, sertifikasi, dan ketentuan garansi belum dipublikasikan karena belum berstatus verified.

4. **Catatan Lingkungan Sandbox CLI (`ASTRO_TELEMETRY_DISABLED=1`):**
   - Diperlukan saat menjalankan CLI Astro (`astro check` / `astro build`) di dalam sandbox Windows agar `@astrojs/telemetry` tidak menulis ke `%APPDATA%\astro\Config`.

5. **Status Permintaan Abort Pada Skrip Navigasi Otomatis (`net::ERR_ABORTED` di CDP Log):**
   - Selama otomatisasi `verify-phase4b.mjs` mengganti ukuran viewport di antara loop halaman, browser membatalkan prefetch/request in-flight sisa saat berpindah halaman (`2` kejadian `net::ERR_ABORTED` di log CDP); seluruh `13/13` gambar terkonfirmasi selesai dimuat (`brokenImgs: []`) pada akhir cek tiap viewport.
