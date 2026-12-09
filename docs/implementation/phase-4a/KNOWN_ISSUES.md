# KNOWN ISSUES & TRANSITION CONSTRAINTS — PHASE 4A

1. **Rute Sekunder Navigasi Belum Tersedia (Scope Phase 4B — Expected `404`):**
   - Menu desktop & mobile drawer mengarah ke struktur URL final sesuai IA Phase 2 (`/produk/`, `/produk/*`, `/brand/`, `/layanan/`, `/artikel/`, `/tentang-kami/`, `/kontak/`).
   - Pada Phase 4A baru dibangun fondasi dan halaman verifikasi `/` (`src/pages/index.astro`). Halaman konten & katalog tersebut sengaja belum dibuat agar tidak melampaui batasan scope Phase 4A.

2. **Izin Direktori Config Telemetry Astro di Sandbox (`ASTRO_TELEMETRY_DISABLED=1`):**
   - Menjalankan `astro check` atau `astro build` tanpa variabel `ASTRO_TELEMETRY_DISABLED=1` di dalam sandbox terminal Windows memicu error `EPERM: operation not permitted, mkdir 'C:\Users\...\AppData\Roaming\astro\Config'` dari `@astrojs/telemetry`.
   - *Mitigasi:* Menjalankan CLI Astro dengan `ASTRO_TELEMETRY_DISABLED=1` menghilangkan penulisan direktori config global tersebut sepenuhnya.

3. **Koeksistensi `cookie@0.7.2` (Express 5) vs `cookie@2.0.2` (Astro 7):**
   - Didokumentasikan tuntas di [BUILD_VERIFICATION_REPORT.md](./BUILD_VERIFICATION_REPORT.md). Diselesaikan bersih tanpa `overrides` dan tanpa global `resolve.alias` melalui `vite.environments.prerender.resolve.noExternal: ['cookie']`.
   - Saat transisi penuh di fase akhir nanti (jika backend Express tidak lagi menggunakan tree dependency yang sama), konflik hoisting ini otomatis hilang.

4. **Peringatan Non-Fatal Cleanup npm di Windows (`EPERM` pada `.binding-win32-x64-msvc-*`):**
   - Pada saat instalasi paket awal, npm melaporkan `npm warn cleanup Failed to remove some directories` pada folder temporer `@rolldown/.binding-win32-x64-msvc-*`. Exit code tetap `0` dan tidak memengaruhi build Vite maupun Astro.

5. **Data Bisnis Belum Terkonfirmasi Ditahan (Non-Fabrication Compliance):**
   - Alamat jalan lengkap HQ Delanggu, alamat cabang lain, alamat email resmi, tautan media sosial aktif, entitas legal (PT/CV), sertifikasi, harga/stok/SKU katalog terstruktur, dan informasi garansi/GA Academy belum dimasukkan karena menunggu data terverifikasi dari pemilik bisnis sebelum Phase 4B.
