# Domain Migration Strategy: `plafonpvcsolo.com` → `griyaalfath.com`

**Document ID:** P2-DOM-001  
**Source Domain (Legacy):** `https://plafonpvcsolo.com`  
**Target Canonical Domain (Approved):** `https://griyaalfath.com`  
**Status:** Planning Specification Only (Do NOT execute live DNS/redirect changes until Phase 6/11 deployment approval).

---

## 1. Existing Domain Footprint (Verified Audit Evidence)
Berdasarkan audit kode sumber saat ini (`docs/audit/SEO_AUDIT.md`):
- Seluruh `<link rel="canonical">`, `og:url`, Schema.org `@id`/`url`/`logo`/`image` pada [index.html](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/index.html) dan [blog-page/index.html](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/blog-page/index.html) menunjuk `https://plafonpvcsolo.com`.
- [robots.txt](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/public/robots.txt) dan 102 URL di [sitemap.xml](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/public/sitemap.xml) menunjuk `https://plafonpvcsolo.com`.
- `SinglePostView.jsx:24` mengeset canonical & URL share ke `https://plafonpvcsolo.com/{slug}`.
- Artikel #100 di `blogData.js:5903` menyebut teks `plafonpvcsolo.com` secara editorial.

---

## 2. Controlled Domain Migration Architecture (Zero-Loss 1:1 Mapping)

### 2.1 Canonical & Host Normalization Policy
- **Primary Canonical Host:** `https://griyaalfath.com` (non-www, HTTPS, trailing slash konsisten: `/` untuk direktori hub/kategori, tanpa ekstensi `.html`).
- **Host Redirect Rules (Diterapkan di Web Server / `.htaccess` Shared Hosting saat Cutover):**
  1. `http://griyaalfath.com/*` → `301` → `https://griyaalfath.com/$1`
  2. `http(s)://www.griyaalfath.com/*` → `301` → `https://griyaalfath.com/$1`
  3. `http(s)://(www.)?plafonpvcsolo.com/*` → **Single-Hop `301` Redirect** langsung ke `https://griyaalfath.com/...` (hindari redirect hop berantai!).

### 2.2 Path-Specific Preservation & Redirect Rules
| Source Path (`plafonpvcsolo.com`) | Destination Path (`griyaalfath.com`) | HTTP Code | Justification |
|---|---|---|---|
| `/` | `/` | `301` | Root equity langsung diteruskan ke beranda distributor baru. |
| `/{100-existing-slugs}` | `/{exact-same-slug}` | `301` | Seluruh 100 slug artikel di `sitemap.xml` dipertahankan 1:1 di root domain baru untuk meminimalkan volatilitas migrasi. |
| `/blog-page` dan `/blog-page/` | `/blog/` | `301` | Konsolidasi arsip artikel ke URL semantik `/blog/` tanpa memutus tautan lama ke `/blog-page`. |
| `/blog/{slug}` | `/{slug}` | `301` | Konsisten dengan aturan permalink existing (`CHANGELOG [0.12.0]`). |
| `/?slug={slug}` / `/blog-page?slug={slug}` | `/{slug}` | `301` | Penyelarasan query legacy ke canonical bersih. |
| `/sample-post` | Review: `/panduan-lengkap-plafon-pvc-rumah` atau `410` | Decision Gate | Placeholder dev di `App.jsx:90`; cek Google Search Console sebelum memutuskan `301` vs `410`. |
| Unmatched / Unknown legacy paths | **404 Not Found** (`noindex`) | `404` | **Strict Rule:** Dilarang melakukan mass/wildcard redirect URL yang tidak relevan ke homepage `/` (mencegah soft-404 Google). |

---

## 3. Operational Cutover & Search Console Protocol (Pre-Launch → Post-Launch)

1. **Pre-Cutover (Staging & Verification):**
   - Konfigurasi `SITE_URL` melalui environment variable (`.env`) di Astro build sehingga tidak pernah ada URL hardcode di JSX/HTML.
   - Uji validitas SSL Let's Encrypt pada `plafonpvcsolo.com` **dan** `griyaalfath.com` sebelum cutover (penting: `https://plafonpvcsolo.com` **harus** tetap punya sertifikat SSL valid agar `301` HTTPS tidak memicu error sertifikat di browser/crawler!).
   - Crawl staging (`griyaalfath.com`) dengan test script: verifikasi 0 broken links, seluruh canonical menunjuk `https://griyaalfath.com/...`, dan `sitemap.xml` hanya berisi URL `200 OK` di `griyaalfath.com`.
2. **Cutover Window:**
   - Pertahankan sitemap lama `plafonpvcsolo.com/sitemap.xml` tetap dapat diakses (atau redirect terkendali sesuai panduan Google Search Console Change of Address selama masa transisi awal) — *verifikasi di GSC*.
   - Terbitkan `https://griyaalfath.com/sitemap.xml` dan `https://griyaalfath.com/robots.txt`.
   - Aktifkan aturan `301` 1:1 pada `plafonpvcsolo.com` di server shared hosting.
   - Jalankan tool **Change of Address** di Google Search Console dari properti `plafonpvcsolo.com` ke `griyaalfath.com`.
3. **Post-Cutover Monitoring (Hari 1–90):**
   - Pantau Coverage / Indexing errors, soft-404, canonical selection, dan impressions pada kedua properti GSC.
   - Pertahankan domain `plafonpvcsolo.com` aktif melayani `301` minimal **12 bulan+** (idealnya permanen).

---

## 4. Risk Mitigation Table
| Risk | Impact | Mitigation |
|---|---|---|
| `plafonpvcsolo.com` tidak diparkir/SSL mati saat cutover | Semua backlink & traffic HTTPS lama gagal redirect | Wajib pastikan domain alias aktif + SSL valid sebelum ubah DNS/htaccess |
| Redirect chain (`http -> https -> www -> non-www -> new domain -> trailing slash`) | Kehilangan crawl budget & sinyal link | Gunakan rule server tunggal langsung ke `https://griyaalfath.com/{target}` |
| Konten masih menyebut `plafonpvcsolo.com` sebagai alamat web aktif | Bingung entitas brand di SERP/AI | Audit & perbarui referensi URL sistem saat Phase 6 implementasi (sambil menjaga sejarah/brand identity *Plafon PVC Solo*) |
