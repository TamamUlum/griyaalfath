# Bento Layout System Specification — Griya Alfath

**Document ID:** P3-BLS-005  
**Principle:** Responsive Bento Box Composition System — komposisi terstruktur, asimetris berhierarki, bebas kartu anak yatim (*orphan gaps*), dan ramah aksesibilitas.

---

## 1. Fundamental Bento Grid Matrix (Per Breakpoint Tier)

| Breakpoint Tier | Test Widths | Grid Definition | Max Width & Gutter | Span Collapse Rules |
|---|---|---|---|---|
| **Mobile XS & SM** | `320px`, `360px`, `390px` | `grid-template-columns: minmax(0, 1fr)` (1 column default) | `100%`, gutter `16px`, gap `16px` | Seluruh `.bento-span-*` otomatis collapse menjadi `grid-column: span 1 / span 1`. Hanya *micro highlight metrics* (icon + angka/label pendek ≤ 2 kata) yang boleh `2 columns` di `390px`. |
| **Tablet MD** | `768px` | `grid-template-columns: repeat(6, minmax(0, 1fr))` | `100%`, gutter `24px`, gap `20px` | • Tile utama hero/featured: `span 6` (full width)<br>• Secondary featured: `span 3` (2 per row)<br>• Minor highlights: `span 3` (2 per row)<br>• Hindari memaksakan 3 kolom sempit di `768px`! |
| **Desktop LG & XL** | `1024px`, `1280px`, `1920px` | `grid-template-columns: repeat(12, minmax(0, 1fr))` | `max-width: 1280px` centered, gutter `32px`, gap `24px` | • Hero Left: `span 7`, Hero Right: `span 5`<br>• Asymmetric Showcase: `6 + 3 + 3` atau `5 + 7`<br>• Category Bento (8 items): lihat pola presisi di Seksi 2<br>• Standard Product/Article Grid: `span 4` (3-col) atau `span 3` (4-col) |

---

## 2. Proven Bento Pattern Templates (Gapless Desktop + Tablet + Mobile Math)

### Pattern A: Hero Bento Split
- **Desktop (`1024px+`):** `[7 cols: Main Distributor Value Prop + Dual B2C/B2B CTA + Quick Search/Highlight]` + `[5 cols: Stacked 2 Tiles: Clean Hero Photo (4:3) & Quick Spec/Hub Strip]` → Total = `12 cols` (baris 1 rapi tanpa sisa).
- **Tablet (`768px`):** `[6 cols: Text Block]` di atas `[6 cols: Visual + Highlight 3+3]` → 0 celah.
- **Mobile (`320-390px`):** Stack vertikal 1 kolom: Headline → CTA Wrap → Visual → Highlight Strip.

### Pattern B: 8 Active Product Categories Bento (`CategoryBentoGrid`)
Kita memiliki tepat **8 kategori produk aktif terverifikasi** (`Plafon PVC`, `WPC`, `Wall Panel`, `Wall Moulding`, `Gypsum`, `Baja Ringan`, `Galvalum`, `Aksesoris Plafon`):
- **Desktop (`12 cols`, 2–3 baris tanpa celah kosong):**
  - **Row 1 (6 cols + 3 cols + 3 cols = 12 cols):** `Plafon PVC` *(Tile Utama `span 6`, foto lebar + ringkasan lengkap + CTA "Lihat Seri PVC")* + `WPC` (`span 3`) + `Wall Panel` (`span 3`).
  - **Row 2 (4 cols + 4 cols + 4 cols = 12 cols):** `Wall Moulding` (`span 4`) + `Gypsum` (`span 4`) + `Baja Ringan` (`span 4`).
  - **Row 3 (6 cols + 6 cols = 12 cols):** `Galvalum` (`span 6`) + `Aksesoris Plafon` (`span 6`).
  - *Hasil Desktop:* **12 + 12 + 12 = 100% simetris tanpa satu pun lubang kosong!**
- **Tablet (`6 cols`, 4 baris):** Setiap item `span 3` kecuali `Plafon PVC` `span 6` (jika item sisa ganjil) → Atau `Plafon PVC (6)` + `[6 item berpasangan 3+3]` + item ke-8 di gabung `span 6` bersama CTA *"Jelajahi Semua Katalog"*. Matematika Tablet: `Plafon PVC (span 6)` + 3 baris `(span 3 + span 3)` + Baris penutup `[Aksesoris (span 3) + Tile "Lihat Semua 48+ Produk & RFQ" (span 3)]` = **0 celah!**
- **Mobile (`1 col`):** Stack 1 kolom rapi (`8` kategori + CTA hub).

### Pattern C: 4 Business Highlights (`BusinessHighlightsBento`)
- **Desktop (`12 cols`):** `4 × span 3` (seimbang: Material Standar SNI, Grosir & Eceran, Dukungan RFQ Proyek, Jaringan Distribusi Solo Raya).
- **Tablet (`6 cols`):** `2 × (span 3 + span 3)`.
- **Mobile (`390px`):** Stack 1 kolom penuh (`min-height: auto`) atau kompak `1 kolom` agar teks Bahasa Indonesia tidak sesak.

### Pattern D: Distribution Network & Branches Bento
- **Desktop (`12 cols`):** `[5 cols: Dark Slate `#202C35` Hub Solo Raya Map Summary + Jam Operasional]` + `[7 cols: Bento Sub-grid Cabang Terverifikasi (Delanggu HQ penuh + placeholder terkendali untuk cabang pending konfirmasi)]`.

---

## 3. Where Bento MUST NOT Be Forced
Sesuai instruksi eksplisit Section 7:
1. **Navigation Bars & Mega Menus:** Gunakan flex/grid navigasi semantik horizontal/drawer, bukan kartu bento.
2. **Product Specifications & Comparison Tables:** Gunakan `<table>` semantik responsif dengan wrapper `overflow-x: auto`, bukan memotong sel tabel ke dalam kartu bento.
3. **5-Step B2B RFQ Wizard & Inquiry Forms:** Gunakan struktur `<form>` / `<fieldset>` linear bersih dengan progress stepper `<ol>`.
4. **Longform Educational Articles (`/{slug}`):** Artikel 750–1500 kata wajib mengalir sebagai dokumen editorial bersih (`max-width: 72ch`) dengan `<article>`, TOC, heading, tabel, dan blockquote.
5. **FAQ & Kebijakan Hukum:** Gunakan native `<details>/<summary>` accordion dan dokumen teks linear.
