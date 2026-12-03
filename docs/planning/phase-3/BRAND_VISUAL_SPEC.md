# Brand Visual Specification — Griya Alfath

**Document ID:** P3-BVS-002  
**Brand Asset Source:** [logo-griya-alfath.png](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/public/assets/images/logo/logo-griya-alfath.png), [logo-griya-alfath.webp](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/public/assets/images/logo/logo-griya-alfath.webp), [griya-alfath-profil-pemasangan-048](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/public/assets/images/company/griya-alfath-profil-pemasangan-048-640w.webp).

---

## 1. Evaluasi Logo Eksisting & Integrasi Palet

Dari inspeksi visual file logo asli:
- **Bentuk Mark:** Siluet atap rumah geometris miring dengan empat jendela kecil serta tipografi miring tegas bertuliskan **GRIYA ALFATH** (*PLAFON PVC SOLO* pada varian banner).
- **Warna Logo Asli:** **Vermilion Orange-Red** (`~#E83B0A` / `#FF3B00`).
- **Tantangan Desain & Solusi:** Warna merah-oranye neon murni jika dipakai pada tombol besar, border, dan latar penuh akan terasa terlalu agresif, kurang premium-industrial, dan berisiko gagal kontras teks putih (`#E83B0A` di atas putih hanya `4.15:1`). Oleh karena itu:
  1. **Logo tetap dipertahankan utuh** tanpa mengubah bentuk/warna logo asli pada Header (`#FFFFFF` surface) dan Footer (`#202C35` surface — verifikasi keterbacaan di background gelap, atau gunakan pill/surface kontras terang bila diperlukan agar tulisan *GRIYA ALFATH* dan atap vermilion terbaca tajam!).
  2. **Palet Sistem UI** menggunakan **Industrial Slate (`#202C35`)**, **Warm Limestone (`#F7F6F2`)**, **Architectural Gold/Teak (`#C39A66`)**, dan **Burnt Terracotta (`#8F4F2B` / `#B66D42`)** yang secara harmonis menjembatani rona hangat merah-oranye logo tanpa tabrakan visual.

---

## 2. Validated Palette vs Initial Candidate Colors (WCAG 2.2 AA Audit)

Hasil perhitungan rasio kontras matematis terhadap kandidat warna Phase 1/Prompt:

| Role | Initial Candidate | Measured Contrast | Final Approved Token & Hex | Verified Contrast Result |
|---|---|---|---|---|
| **Primary Dark** | `#202C35` | `#FFFFFF` on `#202C35` = `14.26:1` | **`#202C35`** *(Exact match)* | **14.26 : 1 (AAA)** |
| **Background** | `#F7F6F2` | `#27313A` on `#F7F6F2` = `12.24:1` | **`#F7F6F2`** *(Exact match)* | **12.24 : 1 (AAA)** |
| **Surface** | `#FFFFFF` | `#27313A` on `#FFFFFF` = `13.24:1` | **`#FFFFFF`** *(Exact match)* | **13.24 : 1 (AAA)** |
| **Primary Text** | `#27313A` | On `#FFFFFF` / `#F7F6F2` | **`#27313A`** *(Exact match)* | **13.24 : 1 / 12.24 : 1 (AAA)** |
| **Border** | `#E6E3DC` | Hairline structural border | **`#E6E3DC`** *(Exact match)* | — |
| **Muted Text** | `#6C747A` | On `#F7F6F2` = **`4.40:1` (FAIL normal text!)** | **`#575E64`** *(darkened slightly for WCAG AA margin)* | **6.58 : 1 on `#FFFFFF` / 6.09 : 1 on `#F7F6F2` (AA PASS)** |
| **Accent CTA (Fill / Text)** | `#B66D42` | `#FFFFFF` on `#B66D42` = **`4.00:1` (FAIL <18.66px normal text!)** | **`#8F4F2B`** *(CTA button fill w/ white text & text links)* + **`#B66D42`** *(hanya untuk border, ikon ≥24px, & large bold display)* | `#FFFFFF` on `#8F4F2B` = **6.32 : 1 (AA PASS)**; `#8F4F2B` on `#F7F6F2` = **5.85 : 1 (AA PASS)** |
| **Secondary Teak/Gold** | `#C39A66` | On `#FFFFFF` = `2.58:1` (**FAIL**); on `#202C35` = `5.52:1` (**PASS**) | **`#C39A66`** *(hanya di atas `#202C35` dark slate atau dekoratif border)* + **`#7A5B32`** *(jika teks emas di atas terang)* | `#C39A66` on `#202C35` = **5.52 : 1 (AA PASS)**; `#7A5B32` on `#FFFFFF` = **6.23 : 1 (AA PASS)** |
| **WhatsApp Action** | `#25D366` (lama) | `#FFFFFF` on `#25D366` = `1.9:1` (**FAIL**) | **`#15803D`** *(hover `#166534`)* | **5.02 : 1 / 7.13 : 1 (AA PASS)** |

---

## 3. Logo Usage Rules in Layouts
- **Minimum Size:** Tinggi logo header minimal `36px` (mobile) – `44px` (desktop), lebar proporsional (`width="140" height="44"` atau sesuai rasio intrinsik `.webp`).
- **Clear Space:** Minimal `8px` ruang bernafas di semua sisi.
- **Footer Surface Rule:** Karena `logo-griya-alfath.webp` berteks vermilion transparan/gelap, di dalam Footer (`#202C35`) logo diletakkan pada badge/container permukaan terang (`background: #FFFFFF; padding: 6px 12px; border-radius: 8px;`) atau menggunakan varian logo yang jelas terbaca agar nama *GRIYA ALFATH* tidak tenggelam.

---

## 4. Photography, Brosur & Image Treatment Rules
1. **Clean Real Photography (Hero, Proyek, Galeri):** Dilarang menggunakan gambar ber-watermark teks promosi AI (`plafon-pvc-interior-pemasangan-053`, `plafon-pvc-solo-pemasangan-101`, `102`, `105`).
2. **Product Swatch & Manufacturer Brochures (`001–045`):**
   - Brosur vertikal (`1080×1920`, `1060×1500`) dari Lamiwood, Sakura, Alfafon, JANUR, Jayaboard, Kencana wajib memakai container berlatar netral `#FFFFFF` / `#F7F6F2` dengan `object-fit: contain` (pada detail/galeri produk) atau framing terukur agar kode seri tidak terpotong.
3. **No Text Over Busy Images:** Teks judul kartu diletakkan di bagian bawah gambar (area permukaan `#FFFFFF` solid), **bukan** overlay langsung di atas foto brosur yang sudah ramai teks! Untuk `/proyek/` (`Portfolio`), metadata lokasi & judul ditempatkan di footer tile `#FFFFFF` atau bar bawah solid `#202C35` dengan rasio kontras terjamin.

---

## 5. Iconography System
- **Library:** `lucide-react` (konsisten dengan dependensi eksisting; dapat dirender statis menjadi inline SVG oleh Astro tanpa mengirim JS library ke browser!).
- **Style:** `strokeWidth={1.75}` atau `2`, ukuran baku `16px` (inline button), `20px` (nav/input), `24px` (bento highlight icon box).
- **Accessibility:** Ikon dekoratif wajib `aria-hidden="true"`. Ikon tunggal pada tombol wajib memiliki `aria-label` pada `<button>`.
