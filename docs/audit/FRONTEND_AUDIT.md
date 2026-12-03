# Frontend Audit — Griya Alfath (Plafon PVC Solo)

**Audit Date:** 2026-12-03  
**Scope:** `index.html`, `blog-page/index.html`, `src/main.jsx`, `src/App.jsx`, `src/index.css`, `src/single-post.css`, all 17 components in `src/components/`.

---

## 1. Component & Layout Inventory

| Component | Lines | Role | Key Issues Observed |
|---|---|---|---|
| `src/App.jsx` | 183 | Client-side router (`home`, `blog`, `single-post`) + section composer | Statically imports 901 KB `BLOG_POSTS`; only supports 3 view states; broken Footer hash links on non-home views. |
| `src/components/Navbar.jsx` | 146 | Sticky header & mobile drawer | Missing `Kontak`, `Tentang Kami`, `Produk` categories, `Proyek`/`Galeri`, `RFQ B2B`; mobile toggle lacks `aria-expanded`/`aria-controls`; drawer lacks Escape/focus management; active link `#d97706` contrast is low (3.19:1). |
| `src/components/Hero.jsx` | 97 | Homepage hero section | Positioned strictly as installation contractor; uses `#1 Solo Raya` superlative; hero image `053` contains baked-in promotional text over an apartment photo; unverified `1.000+ proyek` & `4.9/5` badge. |
| `src/components/Features.jsx` | 61 | 6 PVC material benefits | Clean grid, copy focused solely on installation homeowners, not B2B/material supply. |
| `src/components/Services.jsx` | 109 | 6 service cards | Hardcoded arrays; Card #1 uses promotional flyer image (`101`) instead of real work photo; Card #4 (`baja-ringan-092`) visually duplicates unshown `093`; CTAs only link to WhatsApp (no service detail pages). |
| `src/components/Catalog.jsx` | 168 | 8 product cards with 5 tab filters | Only 8 items out of 45+ catalog assets; lacks SKU details, specs, dimensions, brand grouping, search, pagination, product detail view, or B2B wholesale CTA; unused imports `Search`, `Sparkles`. |
| `src/components/Portfolio.jsx` | 130 | 6 portfolio cards with 4 filters | Card #1 uses promotional graphic (`101`), Cards #5 & #6 (`116`, `117`) and Card #3 (`115`) have duplicate `115`/`116` file hashes; hover overlay obscures poster text; no lightbox/modal; unused import `Eye`. |
| `src/components/CostCalculator.jsx` | 190 | Room dimension & package cost simulator | Client-only formula duplicates `server/index.js` (`/api/calculator` never called!); clickable `<div>` radio cards fail keyboard a11y; label lacks `htmlFor`/fieldset; uses hardcoded prices & `0.8m²/panel` formula without clarifying PVC width/length variation (3m/4m/6m). |
| `src/components/CoverageAreas.jsx` | 74 | 7 Solo Raya area cards | Static cards with no links to area/branch details or physical workshop addresses. |
| `src/components/Testimonials.jsx` | 64 | 4 customer reviews | Hardcoded array; unused `Quote` import; no verification source (e.g., Google Maps profile link), violates guideline against unverified ratings if not backed by real data. |
| `src/components/FAQ.jsx` | 66 | 5 accordion items | Price mismatch (`Rp 150.000 - Rp 250.000` vs calculator `185k - 350k`); accordion buttons lack `aria-expanded` & `aria-controls`. |
| `src/components/BlogSection.jsx` | 156 | Homepage 4-article preview | Relies on inline `style` + JS `onMouseEnter`/`onMouseLeave`; amber link `#d97706` on white fails WCAG AA contrast (3.19:1); `#94a3b8` metadata fails contrast (2.56:1). |
| `src/components/BlogPage.jsx` | 471 | Searchable, filterable 9/page archive | Pagination state is React-only (not synced to URL query `?page=`); search/category filter relies on inline styles; only 12 unique images cycled across 100 posts. |
| `src/components/SinglePostView.jsx` | 442 | Single article reader + TOC + related | Dynamically mutates `document.title` and `<meta>` only after JS hydration; `alert()` used on clipboard copy fallback; `#b45309` / `#d97706` / `#94a3b8` / `#f97316` contrast issues; uses same `640w` image as `860x460` hero without `srcset`. |
| `src/components/MarkdownRenderer.jsx` | 354 | Custom Markdown parser | Good zero-dependency parser, supports `h2-h4, p, ul, ol, table, blockquote, hr, links`; inline links use `#d97706` (low contrast) and lack `onClick` SPA interception for internal article links (causes full page reload / 404 on static server!). |
| `src/components/ContactSection.jsx` | 247 | Office info + Survey inquiry form | Shows only 1 location (Delanggu), omits 3 other branches; `res.ok === false` branch opens placeholder `wa.me/6281234567890`; omits email/map link/B2B RFQ option. |
| `src/components/Footer.jsx` | 85 | 4-column footer | Anchor links (`#layanan`, `#katalog`, etc.) break on `/blog-page` and `/{slug}` views; heading skips from page headings directly to `<h4>`; `<img>` missing `width` attribute. |
| `src/components/FloatingWhatsApp.jsx` | 227 | Multi-admin WhatsApp selector popup | All 3 admins point to identical phone `6282157249454` (even though `README.md` lists Mbak Evita `0821-3451-6288`); button lacks `aria-expanded`; modal lacks `role="dialog"`, Escape handler, and outside-click close. |
| `src/components/BalancedGrid.jsx` | 57 | Layout wrapper component | Component itself is never imported anywhere; instead raw `.balanced-grid` CSS classes are manually applied! |

---

## 2. Detailed Frontend & Accessibility Findings

### FE-001
- **Area:** Dead / Unused Imports & Unimported Components
- **Existing condition:** Multiple unused Lucide icons (`Search`, `Sparkles` in `Catalog.jsx:2`; `Eye` in `Portfolio.jsx:2`; `Quote` in `Testimonials.jsx:2`; `Phone`, `Mail`, `MessageCircle` in `Footer.jsx:2`) and unimported wrapper `src/components/BalancedGrid.jsx`.
- **Evidence:** `Catalog.jsx:2`, `Portfolio.jsx:2`, `Testimonials.jsx:2`, `Footer.jsx:2`, `src/App.jsx` (zero imports of `BalancedGrid`).
- **Impact:** Code clutter, developer confusion about canonical layout primitives.
- **Severity:** Low
- **Recommendation:** Clean up unused imports and enforce ESLint `no-unused-vars`; either use shared layout primitives or delete unused wrappers.
- **Risk:** None.
- **Required action:** Clean during Phase 4 refactoring.

### FE-002
- **Area:** WCAG 2.2 AA Color Contrast Failures (`src/index.css`, `BlogPage.jsx`, `BlogSection.jsx`, `SinglePostView.jsx`)
- **Existing condition:** Normal body-sized text (`0.75rem–0.95rem`) uses `#d97706` (~3.19:1 on `#ffffff`), `#f59e0b` (~2.15:1 on `#ffffff`), and `#94a3b8` (~2.56:1 on `#ffffff`).
- **Evidence:** `.catalog-category` (`src/index.css:655`), `BlogSection.jsx:80,106`, `BlogPage.jsx:293,347`, `MarkdownRenderer.jsx:31`, `SinglePostView.jsx:137` (`.single-post-author-role` `#94a3b8`), `Footer.jsx:78` (`#64748b` on `#020617` dark footer = ~3.7:1).
- **Impact:** Fails WCAG 2.2 AA minimum 4.5:1 contrast for normal text, reducing legibility on mobile screens and sunlight.
- **Severity:** High
- **Recommendation:** Adopt high-contrast design tokens (`#202C35` primary, `#B66D42` / darkened terracotta `#8F4F2B` for small text on white, `#596268`+ for muted text on light, `#CBD5E1`+ on dark surfaces).
- **Risk:** Minor visual palette adjustment (required for redesign).
- **Required action:** Enforce contrast validation in Phase 3 design tokens and Phase 7 QA.

### FE-003
- **Area:** Interactive Accessibility & Keyboard Navigation (`Navbar`, `CostCalculator`, `FAQ`, `FloatingWhatsApp`)
- **Existing condition:**
  - `CostCalculator.jsx:100-119`: Package options rely on `<div onClick>` around `<input type="radio">` with no `<label>` wrapper or `role="radiogroup"`.
  - `FAQ.jsx:46-53`: `<button className="faq-question">` missing `aria-expanded` and `aria-controls`.
  - `Navbar.jsx:109-118`: Mobile toggle missing `aria-expanded`/`aria-controls`; no `Escape` close or focus return.
  - `FloatingWhatsApp.jsx:40-224`: Popup lacks `role="dialog"`, `aria-expanded`, `Escape` dismissal, or click-outside close.
  - Missing Skip-to-content link and `<main id="main">` focus target.
- **Evidence:** Source inspections of `Navbar.jsx`, `CostCalculator.jsx`, `FAQ.jsx`, `FloatingWhatsApp.jsx`.
- **Impact:** Screen reader and keyboard-only users cannot reliably operate accordion state, mobile drawer, WA popup, or calculator package radio semantics.
- **Severity:** High
- **Recommendation:** Refactor interactive widgets to native semantic HTML (`<fieldset>`, `<legend>`, `<label>`, `aria-expanded`, `aria-controls`, `<dialog>` or proper modal focus/Escape handling) and add Skip Link.
- **Risk:** Low.
- **Required action:** Implement in Phase 4 & verify in Phase 7.

### FE-004
- **Area:** Global `text-align: justify` Typography & `prefers-reduced-motion` Missing
- **Existing condition:** `src/index.css:99-101` sets `p { text-align: justify; }` globally, affecting subtitles, card descriptions, and narrow mobile columns; `src/single-post.css:206,234` and `MarkdownRenderer.jsx:341` also force `justify`. Zero `@media (prefers-reduced-motion: reduce)` rules exist.
- **Evidence:** `src/index.css:99-101`, `BlogPage.jsx:329`, `BlogSection.jsx:95`.
- **Impact:** Creates awkward word spacing ("rivers") on mobile screens (`360px-430px`), hurts readability for dyslexic users, and ignores OS reduced-motion preferences.
- **Severity:** Medium
- **Recommendation:** Default body copy to left-aligned (`text-align: left`) for clean editorial scanning and add global `@media (prefers-reduced-motion: reduce)` reset.
- **Risk:** None.
- **Required action:** Update base typography rules in Phase 3/4.

### FE-005
- **Area:** Styling Architecture Sprawl (Inline Styles + JS Hover Handlers vs Design System)
- **Existing condition:** `BlogSection.jsx`, `BlogPage.jsx`, `SinglePostView.jsx`, `ContactSection.jsx`, `FloatingWhatsApp.jsx`, and `MarkdownRenderer.jsx` mix heavy inline `style={{...}}` objects and DOM-mutating `onMouseEnter`/`onMouseLeave` JS handlers instead of CSS classes/tokens.
- **Evidence:** `FloatingWhatsApp.jsx:147-156`, `BlogPage.jsx:234-260`, `BlogSection.jsx:26-50,138-145`.
- **Impact:** Breaks CSS token consistency, prevents responsive media-query overrides, hurts touch device UX (`onMouseEnter` sticks), and increases maintenance overhead.
- **Severity:** Medium
- **Recommendation:** Move all component styling into structured CSS tokens and scoped classes/modules.
- **Risk:** Low.
- **Required action:** Consolidate in Phase 3 & Phase 4.

### FE-006
- **Area:** Broken Footer Navigation on Non-Home Routes & Dead Client API Integration
- **Existing condition:**
  1. `Footer.jsx:32-54` uses hash links (`#beranda`, `#layanan`, `#katalog`, etc.) without checking `currentView`; clicking any footer link from `/blog-page` or `/{slug}` does nothing because Home sections are unmounted.
  2. Internal Markdown links in articles (`MarkdownRenderer.jsx:25`) render normal `<a>` without SPA navigation handler, causing full reload to unserved paths or 404s on static hosts.
  3. `CostCalculator.jsx` calculates everything locally and never uses `POST /api/calculator`, nor `GET /api/catalog` or `GET /api/portfolio` (frontend data is hardcoded).
- **Evidence:** `App.jsx:143-180`, `Footer.jsx:31-55`, `MarkdownRenderer.jsx:25-35`, `CostCalculator.jsx:27-47`.
- **Impact:** Broken user journeys when navigating from articles back to products/services, and redundant/disconnected backend APIs.
- **Severity:** High
- **Recommendation:** Replace SPA-only hash state with genuine multi-page routes (or Astro/SSR static routes) and unified routing helpers; align frontend data sources with clean SSOT/CMS integration.
- **Risk:** Medium — must preserve URL paths when upgrading routing.
- **Required action:** Resolve in Phase 2 IA & Phase 4/5 integration.
