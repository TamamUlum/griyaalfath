# Shared Hosting Compatibility Assessment — Griya Alfath

**Document ID:** P1-HOST-011  
**Audit Basis:** Approved hosting target = **Shared Hosting** (spesifikasi paket hosting aktual belum dikonfirmasi, mis. cPanel / DirectAdmin / CyberPanel, dukungan PHP/MySQL vs CloudLinux Node.js vs Cloudflare Workers).

---

## 1. Realita & Keterbatasan Shared Hosting (Fakta Teknis)

Pada layanan *shared hosting* standar di Indonesia (cPanel / DirectAdmin):
1. **Static HTML/CSS/JS + `.htaccess`:** Selalu didukung 100% dan berkinerja sangat cepat lewat Apache/LiteSpeed. **Astro SSG (`output: 'static'`)** sangat cocok karena menghasilkan file statis penuh (`dist/`) yang tidak membebani CPU/RAM shared hosting!
2. **PostgreSQL & Strapi:** Mayoritas paket *shared hosting* ekonomi **tidak** menyediakan PostgreSQL (umumnya hanya MySQL/MariaDB), dan tidak sanggup menjalankan Strapi CMS secara stabil karena batas RAM proses (512 MB–1 GB CloudLinux LVE) serta build headless CMS yang berat.
3. **Node.js Long-Running Server (Express 5):** Hanya didukung pada paket tertentu (via CloudLinux *Setup Node.js App* / Phusion Passenger). Pada banyak paket shared hosting murah, Node.js tidak tersedia, tidak memiliki port tetap, atau prosesnya mudah dimatikan (*killed*) saat melebihi batas entry processes / memory!

---

## 2. Evaluasi Alternatif Arsitektur Backend & Database

| Kriteria Evaluasi | Opsi A: **PHP 8.x + MySQL / MariaDB** *(Di Shared Hosting yang Sama)* | Opsi B: **Node.js (Express/Fastify) + MySQL** *(CloudLinux Node Selector)* | Opsi C: **External Serverless API** *(Cloudflare Workers + D1 / Turso)* |
|---|---|---|---|
| **Ketersediaan di Shared Hosting** | **~99% Pasti Tersedia** di semua cPanel/LiteSpeed/DirectAdmin | Sedang (hanya jika paket mendukung *CloudLinux Node.js App*) | Independen dari shared hosting (DNS Cloudflare / subdomain API) |
| **Database Engine** | **MySQL / MariaDB** (bawaan cPanel, gratis, backup mudah) | MySQL / MariaDB (jika Node tersedia) | SQLite Edge (Cloudflare D1) atau managed DB eksternal |
| **Kompleksitas Deploy & Ops** | **Paling Rendah:** Cukup upload folder `/api/` (PHP) + `/dist/` (Astro SSG) via Git/FTP/cPanel; `mod_rewrite` native Apache/LiteSpeed | **Menengah:** Perlu setup Passenger, `.htaccess` proxy, restart manual app saat update | **Menengah:** Perlu akun Cloudflare/Vercel terpisah + CORS cross-origin config |
| **Performa & Stabilitas** | Sangat stabil per-request (tidak ada RAM leak proses Node idle yang di-kill LVE) | Rawan di-throttle jika memori `node` melewati LVE limit | Sangat cepat di edge, zero server maintenance |
| **Keamanan & Validasi** | Tinggi jika pakai PHP 8.2+ `PDO` prepared statements, `password_hash(PASSWORD_ARGON2ID)`, CSRF & rate limit DB | Tinggi dengan Zod + Helmet + `mysql2` | Tinggi dengan Zod + Turnstile + D1 prepared statements |
| **Kesesuaian dengan Admin Panel Terpisah** | Bisa langsung melayani JSON API untuk admin SPA (`/admin-portal/` terproteksi) atau dashboard PHP ringan terisolasi | Sama, butuh proses Node hidup terus | Admin terpisah memanggil API edge |

---

## 3. Rekomendasi Arsitektur Paling Efisien (*Least-Complex Compliant Architecture*)

### Rekomendasi Utama: **Astro SSG (Static Output) + PHP 8.2+ Lightweight REST API + MySQL/MariaDB**
*(Dengan Opsi Cadangan B: Node.js + MySQL apabila paket shared hosting terbukti memiliki Node.js App Selector yang stabil, atau Opsi C: Cloudflare Workers + D1 apabila DNS dikelola lewat Cloudflare)*

**Alasan Teknis:**
1. **Mengapa Astro SSG (`output: 'static'`) untuk Frontend Publik?**
   - Mengatasi masalah terbesar audit (**PERF-001** 1,13 MB JS & **SEO-001** HTML statis untuk 100+ halaman) tanpa memerlukan server Node.js SSR di shared hosting!
   - Apache/LiteSpeed di shared hosting menyajikan HTML statis Astro dalam hitungan milidetik dengan caching `Expires`/`Cache-Control` dan kompresi Brotli/Gzip bawaan.
   - Seluruh pengalihan URL (`301 Redirect` dari `plafonpvcsolo.com` ke `griyaalfath.com` & canonical trailing-slash) dapat ditangani langsung pada level web server (`.htaccess`) dengan latensi nol.
2. **Mengapa PHP 8.2+ + MySQL/MariaDB untuk Custom API (`/api/inquiries`, `/api/rfq`, Admin Auth)?**
   - Merupakan opsi **paling rendah kompleksitasnya dan 100% kompatibel** pada hampir semua shared hosting Indonesia tanpa ketergantungan port, PM2, Docker, atau PostgreSQL.
   - Menggunakan domain & origin yang sama (`https://griyaalfath.com/api/...`), sehingga menghindari kerumitan CORS lintas-domain dan masalah cookie `SameSite` lintas-origin untuk sesi admin!
   - Dapat memanfaatkan tabel MySQL ringan (`inquiries`, `rfq_requests`, `rfq_items`, `users`, `rate_limits`, `audit_logs`).
3. **Jika Hosting Mendukung Node.js App / Pilih Opsi C:**
   - Karena kontrak REST API (`/api/inquiries`, `/api/rfq`, `/api/health`) didefinisikan secara bersih di `BACKEND_REQUIREMENTS.md`, frontend Astro & React Islands **tidak terikat** pada bahasa backend — frontend cukup memanggil JSON endpoint `/api/...`. Backend dapat diimplementasikan dalam PHP 8.2+ PDO atau Node.js Express+MySQL sesuai hasil verifikasi cPanel aktual milik user sebelum Phase 5 dimulai!

---

## 4. Checklist Verifikasi Hosting Sebelum Implementasi Phase 5
- [ ] Jenis control panel hosting (cPanel / DirectAdmin / lainnya) dan web server (LiteSpeed / Apache / Nginx)?
- [ ] Versi **PHP** dan **MySQL/MariaDB** yang tersedia di paket?
- [ ] Apakah fitur **Node.js Selector / PostgreSQL** tersedia di paket hosting aktual?
- [ ] Apakah fitur **Add-on Domain / Alias / Parked Domain** mendukung penunjukan `plafonpvcsolo.com` + SSL Let's Encrypt ke server yang sama untuk eksekusi `301 Redirect` menuju `griyaalfath.com`?
- [ ] Apakah tersedia akses SSH / Git deployment atau FTP/File Manager?
