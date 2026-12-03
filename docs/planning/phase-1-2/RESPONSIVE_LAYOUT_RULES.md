# Responsive Layout Rules — Griya Alfath

**Document ID:** P1-RLR-008  
**Mandatory Viewports:** `320px`, `360px`, `390px`, `768px`, `1024px`, `1280px`, `1920px`.  
**Zero Horizontal Overflow Rule:** `scrollWidth <= innerWidth` wajib terpenuhi di ketujuh viewport tersebut.

---

## 1. Breakpoints & Grid Column System

| Breakpoint Tier | Viewport Range | Target Test Widths | Base Grid Columns | Container Gutter | Bento Span Strategy |
|---|---|---|---|---|---|
| **XS Mobile** | `< 375px` | **320px, 360px** | 1 kolom penuh (`1fr`) | `16px` | Semua `span-*` direset menjadi `span 1` (single stack vertikal bersih). |
| **SM Mobile** | `375px – 639px` | **390px** | 1 kolom (`1fr`), opsional 2 kolom hanya untuk micro-metric chips | `16px` | Hero bento, category bento, dan product cards stack vertikal 1 kolom; tidak ada card berjejer sempit < 160px. |
| **MD Tablet** | `640px – 1023px` | **768px** | **6 kolom grid** (`repeat(6, minmax(0, 1fr))`) atau `2 kolom` | `24px` | Tile utama `span 6` (full) atau `span 4` + `span 2`; kartu katalog `2 kolom` (`span 3`); footer `2 kolom`. |
| **LG Desktop** | `1024px – 1279px` | **1024px** | **12 kolom grid** (`repeat(12, minmax(0, 1fr))`) | `28px` | Bento penuh 12 kolom aktif: hero split `7 + 5`, kategori asimetris (`6+3+3` / `4+4+4`), katalog `3 kolom` (`span 4`). |
| **XL Wide** | `≥ 1280px` | **1280px, 1920px** | **12 kolom grid** dalam `max-width: 1280px` centered | `32px` | Layout terkunci rapi di `1280px` pada layar `1920px` agar panjang baris tetap ergonomis dan bento grid tidak melar berlebihan. |

---

## 2. Structural Overflow, Wrapping & Content Rules

### 2.1 Grid & Flex Overflow Prevention
- Wajib menetapkan `min-width: 0` pada seluruh grid items (`.bento-item`, `.product-card`, `.article-card`) serta `.container` agar teks panjang, kode SKU, tabel, atau blok `<pre>` tidak pernah memaksa lebar kolom melampaui `100%` di `320px` atau `360px`.
- Tabel spesifikasi produk & tabel di artikel blog wajib dibungkus container `overflow-x: auto; max-width: 100%;` dengan visual scroll cue.
- `html, body` wajib bebas elemen berposisi `fixed`/`absolute` yang keluar dari tepi kanan/kiri (`hero-floating-card` dengan `left: -1.5rem` pada existing CSS berpotensi overflow/clip di mobile — pada redesign, hilangkan negative horizontal offset di `< 1024px`!).

### 2.2 Aspect Ratios & Media Rules
- **Hero Showcase Visual:** `aspect-ratio: 16 / 10` (desktop) / `4 / 3` (mobile) dengan `object-fit: cover`.
- **Product Card / Catalog Swatch Thumbnail:** `aspect-ratio: 4 / 3` atau `1 / 1` dengan `object-fit: cover` (untuk brosur vertikal panjang seperti JANUR `1080x1920`, berikan varian `contain` berlatar `#FFFFFF` / `padding` atau thumbnail terkurasi agar teks kode motif pada brosur tidak terpotong oleh `object-fit: cover`!).
- **Project Portfolio & Gallery Photo:** `aspect-ratio: 4 / 3` dengan `object-fit: cover`.
- **Article Thumbnail:** `aspect-ratio: 16 / 9`.
- **Explicit Dimensions:** Setiap `<img>` wajib mendeklarasikan `width` dan `height` untuk mencegah CLS (`≤ 0.1`).

### 2.3 Text Wrapping & Card Sizing
- **Content-Driven Height:** Hindari `height` kaku pada kartu Bento teks; gunakan `height: auto; min-height: 100%; display: flex; flex-direction: column;` agar kartu satu baris sejajar tingginya tanpa memotong teks Bahasa Indonesia yang panjang.
- **Word Wrapping:** Terapkan `overflow-wrap: break-word;` untuk judul/kode produk panjang (`AF-20001-AF-20080`) di viewport `320px`.
- **No Justify:** Semua paragraf menggunakan `text-align: left` untuk mencegah celah antar-kata besar pada layar sempit.

### 2.4 Button Groups, Touch Targets & Interaction
- **Button Group Wrapping:** Semua `.btn-group` / hero CTA / filter pills / pagination wajib memakai `display: flex; flex-wrap: wrap; gap: 0.75rem;`. Pada `< 480px` (`320px–390px`), primary/secondary CTA group penuh menjadi `width: 100%` atau stack vertikal agar tidak terpotong atau memicu scroll horizontal.
- **Minimum Touch Target (WCAG 2.2 AA 2.5.8 & Mobile Ergonomics):** Setiap `<button>`, `<a>` navigasi/filter/pagination/accordion, `<input>`, dan close button modal minimal berukuran **`44px × 44px`** area sentuh (khusus tombol pagination angka & icon close di mobile wajib ≥ `44px × 44px`, memperbaiki ukuran `36px`/`40px` pada `BlogPage.jsx` existing!).

### 2.5 Keyboard Focus & Reduced Motion
- **Focus Visible:** Wajib memiliki `:focus-visible { outline: 3px solid var(--color-accent-cta); outline-offset: 2px; }` di seluruh link, tombol, card clickable, tab filter, dan input form. Jangan pernah gunakan `outline: none` tanpa focus ring pengganti (`CostCalculator.jsx` & `.calc-input` existing wajib mematuhi ini).
- **Reduced Motion:**
  ```css
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
  ```
- **Hover-to-Touch Parity:** Tidak boleh ada informasi penting yang hanya muncul saat `:hover` (perbaiki overlay/caption tersembunyi agar tetap terbaca pada layar sentuh).
