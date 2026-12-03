# Typography Specification — Griya Alfath

**Document ID:** P3-TYP-004  
**Goal:** Keterbacaan optimal untuk bahasa Indonesia (katalog spesifikasi teknis, tabel produk, dan 100 artikel panduan 750–1500 kata) tanpa CLS font swap.

---

## 1. Font Pairing & Asset Loading

| Token | Font Stack | Weights Required | Usage |
|---|---|---|---|
| `--font-display` | `'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif` | `600` (SemiBold), `700` (Bold), `800` (ExtraBold) | `h1`–`h4`, judul kartu bento utama, angka kalkulator |
| `--font-sans` | `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif` | `400` (Regular), `500` (Medium), `600` (SemiBold), `700` (Bold) | Body copy, deskripsi produk, tabel spesifikasi, label form, navigasi, artikel |
| `--font-mono` | `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` | `400, 600` (system fallback ok) | Kode SKU/motif (`AF-20001`, `DFX-879-8`), ID referensi RFQ/Inquiry |

### Loading Strategy (Performa & Anti-CLS)
- **Self-Hosted WOFF2** via `@fontsource/plus-jakarta-sans` & `@fontsource/inter` (atau subset Latin lokal di `/fonts/`). Tidak bergantung pada request eksternal `fonts.googleapis.com` yang rentan delay DNS/render-blocking!
- Seluruh `@font-face` memakai `font-display: swap;` disertai `size-adjust` fallback metrik mendekati `system-ui` untuk menjaga **CLS ≤ 0.1**.
- Hanya preload font WOFF2 Latin Regular/Bold yang muncul di *above-the-fold* Hero (`< 100 KB total` font budget).

---

## 2. Fluid Type Scale & Line Heights

| Role | Token | Mobile (`320-390px`) | Desktop (`1280px+`) | Line Height | Letter Spacing | Weight |
|---|---|---|---|---|---|---|
| **Hero H1** | `--text-display` | `1.875rem` (`30px`) | `3rem` (`48px`) | `1.15` | `-0.025em` | `800` |
| **Page H1 (Inner Pages)** | `--text-h1` | `1.625rem` (`26px`) | `2.375rem` (`38px`) | `1.20` | `-0.02em` | `800` |
| **Section H2** | `--text-h2` | `1.375rem` (`22px`) | `1.875rem` (`30px`) | `1.25` | `-0.015em` | `700` |
| **Bento / Card H3** | `--text-h3` | `1.125rem` (`18px`) | `1.25rem` (`20px`) | `1.32` | `-0.01em` | `700` |
| **Card Subhead H4** | `--text-h4` | `1rem` (`16px`) | `1.0625rem` (`17px`) | `1.40` | `0` | `600` |
| **Lead Paragraph** | `--text-lead` | `1.0625rem` (`17px`) | `1.1875rem` (`19px`) | `1.65` | `0` | `400` |
| **Body Default** | `--text-body` | `1rem` (`16px`) | `1rem` (`16px`) | `1.65` | `0` | `400` |
| **Article Body (Longform)** | `--text-article` | `1rem` (`16px`) | `1.0625rem` (`17px`) | `1.75` | `0` | `400` |
| **UI Label / Button** | `--text-ui` | `0.9375rem` (`15px`) | `0.9375rem` (`15px`) | `1.35` | `0` | `600` |
| **Meta / Caption / Badge** | `--text-sm` | `0.8125rem` (`13px`) | `0.875rem` (`14px`) | `1.45` | `+0.01em` | `500–600` |

---

## 3. Indonesian Readability & Heading Hygiene Rules
1. **Strict Left Alignment (`text-align: left`):** Menghapus `p { text-align: justify }` dari stylesheet lama. Bahasa Indonesia memiliki banyak kata majemuk panjang (*pengaplikasian, berkesinambungan, dipertanggungjawabkan*) yang memicu celah putih lebar (*text rivers*) bila dipaksa rata kanan-kiri di layar `320px–390px`.
2. **Optimal Measure (`ch`):** Konten artikel, penjelasan produk, dan FAQ dibatasi maksimal `65ch–72ch` agar mata tidak lelah membaca.
3. **Strict Heading Hierarchy:** Satu `<h1>` per halaman. Tidak pernah melompati level (`h1 -> h3` atau `h2 -> h4` seperti pada `Footer.jsx` lama). Gunakan class CSS (`.text-h3`) bila perlu tampilan visual tertentu tanpa merusak urutan semantik `<h2..h4>`.
4. **Long Token Safety:** Kode SKU/seri atau slug teknis memakai `overflow-wrap: anywhere; word-break: normal;` agar tidak merusak grid mobile `320px`.
