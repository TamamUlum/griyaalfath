# Reserved Slugs & Route Collision Registry — Griya Alfath

**Document ID:** P2-RES-002  
**Audit Basis:** Pemeriksaan langsung terhadap seluruh 100 slug di `content/articles/` dan `src/data/blogData.js` vs sistem rute baru di `griyaalfath.com`.

---

## 1. Verified Collision Audit Result

- Total existing article slugs at root (`/{slug}`): **100** (100% unik).
- Total collisions against planned top-level system routes: **0 exact matches verified**.
- **Alasan:** Seluruh 100 slug artikel existing merupakan long-tail multi-kata dalam Bahasa Indonesia (seperti `/panduan-lengkap-plafon-pvc-rumah`, `/perbedaan-plafon-pvc-dan-gypsum`, `/baja-ringan-untuk-...`, `/plafon-pvc-...`), sehingga tidak satu pun memakai 1–2 kata pendek yang dipakai oleh sistem rute (`produk`, `layanan`, `cabang`, dll.).

---

## 2. Reserved Top-Level Root Segments (DILARANG Digunakan Sebagai Slug Artikel)

Demi menjaga agar arsitektur root-level `/{slug}` (yang mempertahankan 100 artikel existing) tidak pernah bertabrakan dengan halaman sistem, API, maupun aset statis di masa depan:

| Reserved Segment / Path | Owner | Purpose |
|---|---|---|
| `/api`, `/api/*` | Backend Runtime | REST endpoints (`/api/inquiries`, `/api/rfq`, `/api/health`, auth) |
| `/admin`, `/admin-*` | Admin Interface | Portal manajemen internal terpisah |
| `/assets`, `/assets/*` | Static Media | Gambar WebP, font, favicon, CSS/JS build |
| `/produk`, `/produk/*` | Product Silo | Katalog & kategori produk |
| `/layanan`, `/layanan/*` | Service Silo | Layanan pemasangan pendukung |
| `/proyek`, `/proyek/*` | Portfolio | Studi kasus & hasil instalasi lapangan |
| `/galeri`, `/galeri/*` | Gallery | Dokumentasi gudang, armada, operasional |
| `/cabang`, `/cabang/*` | Branches | Lokasi cabang fisik terverifikasi |
| `/area-layanan`, `/area-layanan/*`, `/area`, `/area/*` | Local Coverage | Halaman cakupan area Solo Raya (plus proteksi alias `/area/`) |
| `/blog`, `/blog/*`, `/blog-page` | Blog Archive & Tax | Arsip artikel, kategori blog, & redirect legacy `/blog-page` |
| `/tentang-kami` | Core Page | Profil Griya Alfath |
| `/kalkulator` | Tool | Kalkulator estimasi kebutuhan & biaya |
| `/permintaan-penawaran` | B2B Funnel | Form RFQ 5 tahap |
| `/faq` | Core Trust | Tanya jawab terpadu |
| `/kontak`, `/hubungi-kami` | Core Contact | Halaman kontak & formulir survei B2C |
| `/kebijakan-privasi`, `/syarat-ketentuan` | Legal | Kepatuhan privasi & syarat layanan |
| `/promo`, `/testimoni`, `/industri` | Reserved Future/Docs | Disiapkan dalam `PHASE-2` agar tidak terpakai oleh artikel |
| `/sample-post`, `/404`, `/500` | System / Legacy | Error pages & legacy alias |
| `/sitemap.xml`, `/sitemap-*.xml`, `/robots.txt`, `/favicon.*`, `/.well-known/*` | Crawler & Host Files | Standar web & SSL verification |

---

## 3. Aturan Validasi Slug Saat Menambah Artikel Baru (Post-Launch)

1. Setiap artikel baru yang ingin menjaga pola existing `/{slug}` atau di bawah `/blog/{slug}` (lihat `CONTENT_HIERARCHY.md`) **wajib** divalidasi oleh skrip build/CI against daftar `RESERVED_SLUGS` ini.
2. Build Astro **wajib gagal (*fail-closed*)** apabila ada slug artikel yang sama dengan salah satu reserved segment atau menduplikasi slug artikel yang sudah ada.
3. Disarankan untuk **artikel baru pasca-redesign** (artikel #101+), penempatannya dievaluasi memakai pola `/blog/[slug]/` atau tetap root `/{slug}` **hanya** jika melewati validasi collision check; sementara **artikel #1–#100 tetap di `/{slug}`** demi preservasi URL 100%.
