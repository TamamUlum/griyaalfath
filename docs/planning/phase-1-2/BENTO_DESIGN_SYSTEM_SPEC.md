# Bento Design System Specification — Griya Alfath

**Document ID:** P1-BENTO-007  
**Design Direction:** **Modern Premium Industrial Commerce**  
**Layout System:** Responsive Bento Box Composition System

---

## 1. Visual Identity & Design Tokens

Mengacu pada token awal Master Prompt yang diselaraskan dengan logo vermilion Griya Alfath ([logo-griya-alfath.png](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/public/assets/images/logo/logo-griya-alfath.png)) dan standar kontras **WCAG 2.2 AA (≥ 4.5:1 teks normal, ≥ 3:1 teks besar/grafis)**:

### 1.1 Color Tokens (`tokens.css` target)
| Token | Value | Role & Usage | WCAG Contrast Verification |
|---|---|---|---|
| `--color-primary` | `#202C35` | Dark Architectural Slate — Header, heading utama, permukaan dark bento block, tombol sekunder kuat | White `#FFFFFF` on `#202C35` = **14.0 : 1 (AAA)** |
| `--color-primary-hover` | `#161F26` | Hover state permukaan/tombol primary | — |
| `--color-secondary` | `#C39A66` | Warm Architectural Gold/Teak Wood — Dekoratif border, aksen ikon di permukaan gelap (`#202C35`), highlight non-teks-kecil | `#C39A66` on `#202C35` = **5.8 : 1 (AA)** *(Jangan dipakai sebagai teks kecil di atas `#FFFFFF`!)* |
| `--color-bg` | `#F7F6F2` | Warm Limestone Off-White — Background utama halaman | `#27313A` on `#F7F6F2` = **11.9 : 1 (AAA)** |
| `--color-surface` | `#FFFFFF` | Pure Surface — Bento tile background, form, detail container | `#27313A` on `#FFFFFF` = **12.9 : 1 (AAA)** |
| `--color-surface-subtle` | `#EFECE4` | Soft warm stone untuk badge netral & bento contrast block | — |
| `--color-text` | `#27313A` | Primary body & title text | ≥ 11.9 : 1 on bg/surface |
| `--color-text-muted` | `#596167` *(disesuaikan dari `#6C747A`)* | Muted metadata, captions, secondary info *(Catatan: `#6C747A` di atas `#F7F6F2` hanya ~4.35:1, sedikit di bawah 4.5:1; menggelapkan tipis ke `#596167` menghasilkan **5.8 : 1 AA**!)* | ≥ 5.8 : 1 on `#FFFFFF` & `#F7F6F2` |
| `--color-border` | `#E6E3DC` | Garis pemisah struktural grid 1px (flat industrial look) | — |
| `--color-accent-cta` | `#B66D42` | Terracotta Accent — Primary button background (`#FFFFFF` teks) & border | `#FFFFFF` on `#B66D42` = **4.15 : 1** (Large/Bold button OK; untuk normal text link di atas putih gunakan `--color-accent-text: #944F28` = **6.1 : 1 AA**!) |
| `--color-brand-mark` | `#E83B0A` | Warna turunan logo vermilion Griya Alfath (hanya untuk logo & aksen minimal terkendali agar tidak merusak harmoni palet industrial) | — |
| `--color-wa` | `#15803D` *(hover `#166534`)* | Tombol WhatsApp berlatar hijau solid berkontras tinggi dengan teks `#FFFFFF` *(menggantikan `#25d366` dengan teks putih yang hanya 1.9:1!)* | `#FFFFFF` on `#15803D` = **5.1 : 1 (AA)** |

### 1.2 Typography Tokens
- **Heading Font (`--font-display`):** `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` (bobot 600, 700, 800).
- **Body Font (`--font-sans`):** `'Inter', system-ui, -apple-system, sans-serif` (bobot 400, 500, 600).
- **Loading Strategy:** Self-hosted WOFF2 subset (atau `@fontsource`) dengan `font-display: swap` dan preload font primary untuk CLS ≈ 0.
- **Type Scale (Clamp Fluid Responsive):**
  - `h1` (`--text-hero`): `clamp(1.85rem, 3.2vw, 3rem)` / `line-height: 1.18`
  - `h2` (`--text-h2`): `clamp(1.45rem, 2.2vw, 2.15rem)` / `line-height: 1.25`
  - `h3` (`--text-h3`): `clamp(1.125rem, 1.4vw, 1.375rem)` / `line-height: 1.32`
  - `body`: `1rem` (`16px`) / `line-height: 1.65` (**rata kiri / `text-align: left`**, bukan `justify`!)
  - `small / meta`: `0.875rem` (`14px`) / `line-height: 1.5` (hindari font < 12px)

### 1.3 Spacing, Radius, Border & Elevation Tokens
- **Spacing Scale (`4px` / `0.25rem` base):** `0.25rem`, `0.5rem`, `0.75rem`, `1rem`, `1.25rem`, `1.5rem`, `2rem`, `2.5rem`, `3rem`, `4rem`, `5rem`.
- **Container Widths:**
  - `--container-max`: `1280px` (`80rem`)
  - `--container-reading`: `780px` (khusus artikel editorial & kebijakan)
  - `--gutter-mobile`: `1rem` (`16px`), `--gutter-tablet`: `1.5rem` (`24px`), `--gutter-desktop`: `2rem` (`32px`)
- **Border Radius (Architectural Precision — hindari rounded-2xl berlebihan):**
  - `--radius-xs`: `4px` (badge/tag)
  - `--radius-sm`: `8px` (button, input)
  - `--radius-md`: `12px` (bento tile, card standar)
  - `--radius-lg`: `16px` (featured hero bento block / calculator panel)
- **Shadows (Minimal / Architectural Hairline First):**
  - Default surface mengandalkan border `1px solid var(--color-border)` dan kontras surface (`#FFFFFF` di atas `#F7F6F2`).
  - `--shadow-hover`: `0 8px 24px -6px rgba(32, 44, 53, 0.10)` (hanya pada kartu interaktif saat hover).

---

## 2. Bento Box System Architecture

Bento Box System diterapkan sebagai **sistem komposisi struktural grid asimetris & modular**, bukan sekadar seragam kartu sama rata seperti template AI:

### 2.1 Prinsip Komposisi Bento
1. **Visual Hierarchy by Span:** Item utama (contoh: *Plafon PVC*, *B2B Procurement Hub*, *Kantor Pusat Delanggu*) memperoleh span lebih besar (`col-span-2` atau `row-span-2` pada desktop) dengan konten lebih kaya, sementara modul pelengkap mengisi grid 1x1 secara seimbang tanpa celah kosong (*dense gapless grid*).
2. **Controlled Surface Variety:** Dalam satu bento section, komposisi menggabungkan:
   - **Light Bento Tile (`#FFFFFF`)**: Produk, kategori, spesifikasi.
   - **Accent/Warm Stone Tile (`#EFECE4`)**: Business highlights, metrik terverifikasi, panduan singkat.
   - **Dark Architectural Tile (`#202C35`)**: B2B Procurement banner, RFQ summary, CTA konversi utama.
   - **Visual Showcase Tile (16:9 / 4:3 / 1:1 Clean Photo)**: Foto pemasangan nyata & gudang tanpa teks brosur bertumpuk.
3. **Kapan Bento TIDAK Digunakan (Pengecualian Wajib UX & A11y):**
   - Badan artikel blog (`SinglePostView`), tabel spesifikasi/perbandingan, form input multi-step (RFQ), breadcrumb/navbar, dan teks kebijakan hukum (`Kebijakan Privasi`, `Syarat & Ketentuan`) tetap menggunakan **dokumen linear/semantik standar** demi kenyamanan baca dan aksesibilitas.

---

## 3. Anti-Pattern Guardrails (Yang Dilarang)
- **Dilarang** memakai teks di atas gambar tanpa overlay kontras terukur atau memakai poster promosi teks bertumpuk di dalam bento visual.
- **Dilarang** memakai gradien warna-warni mencolok atau *glassmorphism* buram berlebihan di seluruh kartu.
- **Dilarang** memaksa kartu memiliki tinggi teks yang terpotong canggung; gunakan `min-height: 0` dan `grid-auto-rows` proporsional agar konten mengembang alami.
- **Dilarang** membiarkan kartu anak yatim (*orphan empty gap*) di grid desktop/tablet — atur kombinasi `grid-column: span X` agar total span tiap baris habis membagi 12/6/4 kolom.
