# Responsive Component & Container Rules — Griya Alfath

**Document ID:** P3-RCR-006  
**Target Viewports:** `320px`, `360px`, `390px`, `768px`, `1024px`, `1280px`, `1920px`.

---

## 1. Non-Negotiable Technical CSS Rules

### Rule 1 — `min-width: 0` Mandatory on All Grid & Flex Children
Semua container Bento, ProductGrid, ArticleGrid, dan panel kalkulator wajib memiliki:
```css
.bento-grid > *,
.product-grid > *,
.flex-row > * {
  min-width: 0;
  max-width: 100%;
}
```
Mencegah judul panjang, kode SKU (`AF-20081-AF-20123`), atau string URL mendorong grid melewati lebar viewport `320px`/`360px`.

### Rule 2 — Content-Driven Heights (No Fixed Card Heights)
- **Dilarang** memasang `height: 380px` atau `max-height` kaku pada blok teks kartu!
- Gunakan `display: flex; flex-direction: column; height: 100%;` pada kartu grid agar tinggi tiap kartu sejajar mengikuti kartu tertinggi di barisnya secara otomatis tanpa *text clipping*.
- Area teks deskripsi pada kartu katalog/blog boleh memakai `-webkit-line-clamp: 3` hanya untuk preview sekunder, **bukan** memotong nama produk, harga, SKU, atau CTA button.

### Rule 3 — Image Aspect Ratio & Media Container Integrity
| Media Context | Aspect Ratio | Fit Mode | Background | Notes |
|---|---|---|---|---|
| Hero Showcase | `4 / 3` (mobile), `16 / 10` (desktop bento) | `object-fit: cover` | `#EFECE4` | Foto interior bersih; `fetchpriority="high"`, `loading="eager"` |
| Catalog Card (`ProductCard`) | `4 / 3` | `object-fit: contain` (untuk brosur/swatch) atau `cover` (foto produk murni) | `#FFFFFF` dengan padding `8px` pada `contain` | Mencegah teks/kode produk pada brosur Lamiwood/JANUR/Kencana terpotong! |
| Product Detail Main Gallery | `4 / 3` atau `1 / 1` | `object-fit: contain` | `#FFFFFF` + border `#E6E3DC` | Memperlihatkan brosur utuh tanpa memotong dimensi produk |
| Project Card (`/proyek/`) | `4 / 3` | `object-fit: cover` | `#EFECE4` | Foto lapangan bersih tanpa teks overlay bertumpuk |
| Gallery Item (`/galeri/`) | `4 / 3` | `object-fit: cover` | `#EFECE4` | Klik membuka modal resolusi penuh (`1280w`/`full`) |
| Article Thumbnail | `16 / 9` | `object-fit: cover` | `#EFECE4` | Wajib `width` & `height` eksplisit |

### Rule 4 — Button Groups & Wrapping Behavior
```css
.cta-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: stretch;
}
```
- **Pada `320px–390px`:** Tombol di `.cta-group` (Hero CTA, Final CTA, RFQ Step Nav) menggunakan `flex: 1 1 100%; justify-content: center; text-align: center; white-space: normal;` sehingga teks tombol panjang seperti *"Jelajahi Katalog Produk"* tidak terpotong atau menyebabkan overflow horizontal (memperbaiki `white-space: nowrap` di CSS lama!).
- **Pada `768px+`:** Tombol sejajar horizontal (`flex: 0 1 auto`) dengan jarak `12px`.

### Rule 5 — Touch Target Minimums (WCAG 2.2 AA)
- Setiap elemen interaktif (`a.btn`, `button`, filter pill, tombol paginasi angka, close modal `×`, checkbox/radio label row, FAQ `<summary>`) wajib memiliki ukuran sentuh minimal **`44px × 44px`** (`min-height: 44px; min-width: 44px;`).
- Jarak antar target sentuh yang berdekatan minimal **`8px`** (`gap: 0.5rem`) agar jari tidak salah pencet di layar `320px–390px`.

### Rule 6 — Negative Offset & Sticky Element Restraint
- **Dilarang** memberi offset horizontal negatif (seperti `left: -1.5rem` pada `.hero-floating-card` lama) di viewport `< 1024px`.
- `FloatingWhatsApp` button diletakkan pada `bottom: 16px; right: 16px;` dengan lebar popup maksimal `min(340px, calc(100vw - 32px))` sehingga muat utuh di viewport `320px` (`288px` efektif!).

### Rule 7 — State Completeness Across Every Interactive Container
Setiap komponen yang memfilter data, mengirim form, atau memuat media wajib mendefinisikan tampilan untuk:
1. **Default / Idle**
2. **Hover & `:focus-visible`** (`3px solid #8F4F2B`, `outline-offset: 2px`)
3. **Active / Selected** (indikator border + teks/ikon cek, bukan warna semata!)
4. **Loading (`aria-busy="true"`)**
5. **Empty State** (mis. pencarian katalog/artikel 0 hasil + tombol *Reset Filter*)
6. **Error State** (`role="alert"`, pesan jelas + aksi *Coba Lagi* / kontak cadangan)
7. **Disabled State** (`opacity: 0.55; cursor: not-allowed`, kontras tetap terbaca)
8. **Reduced Motion** (`@media (prefers-reduced-motion: reduce)`)
