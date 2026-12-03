# Responsive QA Matrix — Griya Alfath (7 Mandatory Viewports)

**Document ID:** P3-RQA-018  
**Mandatory Test Widths:** `320px`, `360px`, `390px`, `768px`, `1024px`, `1280px`, `1920px`.

---

## 1. Cross-Viewport Layout & Integrity Verification Matrix

| Page / Component | `320px` (Small Mobile) | `360px` (Std Mobile) | `390px` (Modern Mobile) | `768px` (Tablet) | `1024px` (Small Desktop) | `1280px` (Desktop) | `1920px` (Wide Screen) |
|---|---|---|---|---|---|---|---|
| **Global Container & Overflow** | `16px` gutter; 0 horiz scroll | `16px` gutter; 0 horiz scroll | `16px` gutter; 0 horiz scroll | `24px` gutter; 0 horiz scroll | `32px` gutter; 0 horiz scroll | `1280px` max-width centered | `1280px` max-width centered; generous side canvas |
| **Header & Navigation** | Logo + CTA icon/compact + `44×44` Hamburger | Logo + `44×44` Hamburger | Logo + compact CTA + Hamburger | Logo + CTA + Hamburger | Full Single-Row Desktop Nav + MegaMenu | Full Desktop Nav + RFQ CTA | Centered within `1280px` |
| **Homepage Hero Bento** | 1-col stack; 100% button wrap | 1-col stack; 100% button wrap | 1-col stack; readable H1 (`30px`) | Full `span 6` text above visual | 12-col Split (`7 cols` + `5 cols`) | Balanced `7 + 5` bento showcase | Locked `1280px` clean grid |
| **Category Bento Grid (8 Items)** | 1-col stack (`8` tiles) | 1-col stack (`8` tiles) | 1-col stack (`8` tiles) | `span 6` (PVC) + 3×`(3+3)` + `(3+3 CTA)` | 12-col: `(6+3+3)` + `(4+4+4)` + `(6+6)` | Identical gapless 12-col bento | Identical gapless 12-col bento |
| **Product Catalog (`/produk/`)** | Collapsible Filter button + 1-col Grid; brosur `contain` | 1-col Grid; SKU wraps cleanly | 1-col Grid; pills wrap | Filter drawer/bar + 2-col Grid | Sidebar `280px` + 2–3 col Grid | Sidebar `280px` + 3-col Grid | Sidebar `280px` + 3–4 col Grid |
| **Product Detail (`/produk/.../`)** | Gallery top -> Details -> Dual 100% CTA -> scrollable `<table>` | Gallery top -> Details | Gallery top -> Details | Gallery top -> Details -> 2-col related | 2-col (`6 Gallery` + `6 Specs/CTA`) | 2-col (`6+6`) + 4-col related | Centered `1280px` |
| **B2B RFQ 5-Step Wizard** | Compact `"Langkah X/5"` bar; 1-col inputs (`44px` tall) | 1-col inputs; repeater stacks | 1-col inputs; repeater rows wrap | 2-col Step 1/2 inputs; centered `832px` | Linear `832px` 5-step header horizontal | Linear `832px` centered | Linear `832px` centered |
| **Blog Archive (`/blog/`)** | Search + wrap filter chips (`44px`) + 1-col (`9` cards) + compact pagination | 1-col (`9` cards) | 1-col (`9` cards) | 2-col (`8`+`1` centered / `2+2+2+2+1`) + clean pagination | 3-col (`3×3` = `9` cards exact!) | 3-col (`3×3` = `9` cards exact!) | 3-col (`3×3` = `9` cards) |
| **Article Detail (`/{slug}`)** | Linear column; `<details>` TOC top; `overflow-x` tables | Linear column; left-aligned prose | Linear column; readable `16px` font | Linear column (`max 760px`) | `760px` article + `320px` sticky TOC & bridge sidebar | `760px` article + `320px` sticky sidebar | Centered `1280px` |
| **Gallery & Lightbox (`/galeri/`)** | 1-col tiles; modal `calc(100vw-24px)`, `44×44` Prev/Next/Close | 1-col tiles | 1-col / 2-col visual | 2-col grid + centered modal | 3-col grid + centered modal | 3–4 col grid + centered modal | Centered `1280px` |
| **Admin Inbox (`/admin/`)** | Stacked lead cards (no cut table!) + slide detail view | Stacked lead cards | Stacked lead cards | 2-col summary + stacked/scroll table | Split `8-col Table` + `4-col Detail` | Full `1408px` Ops Workspace | Centered `1408px` |

---

## 2. Phase 10 Automated QA Acceptance Gate Criteria (Defined Now)
Saat diimplementasikan nanti di Phase 4 & diuji di Phase 10:
1. `document.documentElement.scrollWidth <= window.innerWidth` harus **TRUE** di semua 7 viewport (`320, 360, 390, 768, 1024, 1280, 1920 px`) pada setiap page template!
2. Zero clipped text, zero overlapping fixed buttons (`FloatingWhatsApp` tidak menutupi tombol submit akhir karena ada `padding-bottom` memadai di footer).
3. `axe-core` audit: **0 critical / serious accessibility violations** pada semua 18 template.
4. Initial JS transfer on `/` dan `/{slug}` tetap di bawah target `< 60 KB gzipped` (jauh di bawah budget `200 KB`).
