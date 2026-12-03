# Rendering & Runtime Architecture Strategy — Griya Alfath

**Document ID:** P2-RND-011  
**Approved Stack:** Astro SSG (Default Public Rendering) + Selective React Islands + Custom API (Separated Runtime Compatible with Shared Hosting).

---

## 1. Pembagian Tanggung Jawab Rendering (Static vs Interactive vs API Runtime)

| Layer | Technology | Rendering Mode | Hosting Target | Rationale |
|---|---|---|---|---|
| **Public Pages** (`/`, `/produk/*`, `/layanan/*`, `/proyek/`, `/galeri/`, `/cabang/*`, `/blog/*`, `/{100 slugs}`, `/faq/`, `/kontak/`, legal) | **Astro (`output: 'static'`)** | **Static Site Generation (SSG)** | Shared Hosting (`public_html/` Apache/LiteSpeed) | Menghasilkan 100% HTML statis ber-SEO lengkap (`<head>`, canonical, JSON-LD, konten penuh) dengan **0 KB JS** di halaman bacaan; TTFB super cepat dari disk/CDN; aman meski API sibuk. |
| **Interactive Widgets** (`CostCalculator`, `CatalogFilterSearch`, `OperationalGallery` lightbox/filter, `RFQWizard`, `InquiryForm`, `MobileNav`, `FloatingWhatsApp`) | **React 19 Islands** (`client:load` / `client:visible` / `client:idle`) | **Selective Client Hydration** | Bundled modular per island dalam `/_astro/*.js` | Menurunkan JS awal homepage dari 1.13 MB menjadi target `< 60 KB` gzipped sambil mempertahankan komponen React interaktif. |
| **Dynamic Form Intake & Admin API** (`/api/inquiries`, `/api/rfq`, `/api/auth/*`, `/api/admin/*`) | **Custom API (Rekomendasi: PHP 8.2+ PDO + MySQL/MariaDB di Shared Hosting)** *(atau Node/Edge jika hosting terbukti mendukung)* | **Server Runtime** (terpisah dari static build) | Shared Hosting `/api/` folder + MySQL DB | Memastikan form survei & RFQ B2B persisten ke database, aman (rate limit, RBAC, prepared SQL), dan tetap berjalan di shared hosting standar. |
| **Admin Portal** (`/admin/` terpisah) | **Protected Admin Dashboard** (terisolasi dari bundle publik & diset `noindex`) | Server/SPA terproteksi | Private subdomain atau `/admin/` terisolasi (`Disallow: /admin/` di `robots.txt`) | Tidak mencemari bundle JS publik maupun indeks mesin pencari. |

---

## 2. Mengapa Tidak Memakai SSR Penuh (`output: 'server'`) di Shared Hosting?
1. Shared hosting umumnya tidak stabil menjalankan proses Astro Node SSR jangka panjang (`node dist/server/entry.mjs`).
2. Katalog produk, 100 artikel blog, informasi cabang, dan layanan bersifat *semi-static* (perubahan terjadi mingguan/bulanan, bukan real-time setiap detik).
3. Dengan Astro SSG, seluruh 150+ halaman web publik terbangun menjadi HTML statis ultra-cepat dan bebas dari *single point of failure* proses Node server; hanya form submission B2C/B2B dan portal admin yang bergantung pada runtime PHP/API + MySQL.

---

## 3. Data Flow Diagram (Build Time vs Runtime)

```text
[Build Time (Local / CI)]
  ├── Structured Catalog Data + 100 Articles + Branch/Service JSON/TS
  ├── Manifest & Verified Media (/public/assets/images/)
  └── Astro SSG Build ──► /dist/ (Static HTML, CSS, Minimal Island JS, Sitemaps)
                                │
                                ▼ (Deploy to Shared Hosting public_html/)
[Runtime Browser]
  ├── Crawlers & Users GET /, /produk/..., /{slug} ──► Instant Static HTML (200 OK)
  └── User Submits B2C Form / B2B 5-Step RFQ ──► POST /api/inquiries or /api/rfq
                                                       │
                                                       ▼
                                          [Shared Hosting API + MySQL DB]
```

---

## 4. Strategi Pengujian & Fallback
- Jika API `/api/inquiries` atau `/api/rfq` mengalami gangguan jaringan saat user submit, UI mempertahankan data form, menampilkan pesan error yang ramah, dan menyediakan tombol WhatsApp cadangan dengan ringkasan pesan ter-prefill ke nomor **resmi terverifikasi** (`6282157249454`, bukan dummy `6281234567890`).
