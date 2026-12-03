# Performance Audit — Griya Alfath (Plafon PVC Solo)

**Audit Date:** 2026-12-03  
**Measurement Method:** Static bundle inspection of `dist/` build artifacts, asset byte counts, network dependency audit in HTML/CSS/JSX (reproducible local lab measurements; real-user CrUX / field CWV telemetry is **Not available**).

---

## 1. Current Measurements (Lab / Build Artifacts)

| Artifact / Budget Target | Measured Current Value | Target Budget | Status |
|---|---|---|---|
| **Initial JS Bundle** (`dist/assets/main-Dd6r0M4N.js`) | **1,128.43 KB raw / 325.28 KB gzip** | `< 200 KB` gzipped (ideally `< 80 KB` for static pages) | **FAIL** |
| **CSS Bundle** (`dist/assets/main-RnP4EY2r.css`) | **32.32 KB raw / 5.81 KB gzip** | `< 50 KB` gzipped | PASS |
| **Main HTML (`index.html`)** | **6.19 KB** (empty `<div id="root"></div>`, 100% CSR) | Pre-rendered SSR/SSG HTML | **FAIL (CSR Bottleneck)** |
| **Public Asset Payload (`dist/assets/images/`)** | **533 files / 73.30 MB** | Only needed optimized WebP/AVIF deployed | **Needs Pruning** |
| **Image Manifest (`manifest.json`)** | **194.06 KB raw / 12.22 KB gzip** (present in `dist/assets/` though unused by frontend!) | Loaded only if needed | Redundant |
| **Single `640w` Images > 100 KB** | 3 files (`001`: 114.2 KB, `066`: 103.8 KB, `126`: 131.6 KB) | `< 100 KB` thumbnails, `< 200 KB` above-the-fold | Minor |
| **Google Fonts** | `Outfit` (5 weights) + `Plus Jakarta Sans` (5 weights) via external `fonts.googleapis.com` render-blocking `<link rel="stylesheet">` | Self-hosted WOFF2 / `font-display: swap` subset | **Needs Optimization** |
| **LCP / INP / CLS (Field CrUX)** | **Not available** (no live RUM / CrUX / Lighthouse trace in offline audit) | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 | To be benchmarked in Phase 8 & 10 |

---

## 2. Finding Register

### PERF-001
- **Area:** Monolithic JavaScript Bundle (`main-Dd6r0M4N.js`: 1.13 MB raw / 325 KB gzip)
- **Existing condition:** `src/App.jsx:18` synchronously imports `BLOG_POSTS` from `src/data/blogData.js` (901 KB containing full markdown for 100 articles) and bundles `BlogPage`, `SinglePostView`, `MarkdownRenderer`, and `single-post.css` directly into the homepage entry chunk.
- **Evidence:** `dist/assets/main-Dd6r0M4N.js` = 1,128.43 KB (325.28 KB gzipped); `src/App.jsx:1-18`.
- **Impact:** Mobile 4G visitors landing on Homepage `/` must download, parse, and compile >1.1 MB of JavaScript (80% of which is unread blog post strings) before React hydrates and renders **any** visible DOM (`<div id="root"></div>` is empty until JS executes!), severely hurting FCP, LCP, TBT, and INP.
- **Severity:** Critical
- **Recommendation:** Eliminate monolithic client-side `blogData.js` import via SSG/Astro or route-level code splitting + decoupled article index/content loading so Homepage initial JS stays minimal (<50–100 KB gzip, or near-0 KB JS on static Astro sections).
- **Risk:** Low.
- **Required action:** Priority #1 performance architecture fix in Phase 4/8.

### PERF-002
- **Area:** Pure Client-Side Rendering Delaying LCP (`<div id="root"></div>`)
- **Existing condition:** Both `index.html:119` and `blog-page/index.html:27` render empty `<div id="root"></div>`, requiring browser to download HTML → CSS + Fonts → 1.13 MB JS → parse/execute React → render Hero `<img>`.
- **Evidence:** `dist/index.html:115-120`.
- **Impact:** Guarantees network waterfall delay on LCP image discovery unless preloaded or SSR/SSG rendered.
- **Severity:** High
- **Recommendation:** Pre-render HTML at build time (SSG / Astro) or SSR so hero headline and hero `<img fetchpriority="high">` are immediately discoverable in the initial HTML document without waiting for React hydration. Also add `decoding="async"` on below-the-fold images and `fetchpriority="high"` + optional `<link rel="preload">` on hero LCP image.
- **Risk:** Low/Medium (depends on chosen architecture).
- **Required action:** Address in Phase 4 & Phase 8.

### PERF-003
- **Area:** Render-Blocking External Google Fonts & Excessive Font Weights
- **Existing condition:** `index.html:33` and `blog-page/index.html:24` load external Google Fonts CSS synchronously (`Outfit` 400–800 and `Plus Jakarta Sans` 300–700 = 10 weight permutations) from `fonts.googleapis.com`.
- **Evidence:** `index.html:31-33`, `blog-page/index.html:22-24`.
- **Impact:** Adds third-party DNS/TLS round-trip in the critical rendering path and downloads unused weights (e.g. light 300).
- **Severity:** Medium
- **Recommendation:** Self-host trimmed WOFF2 subsets (`400, 500, 600, 700` for `Plus Jakarta Sans` + `Inter` or `Plus Jakarta Sans` variable font) via `@fontsource` or `/public/fonts/` with `font-display: swap` and `<link rel="preload">` for primary Latin subset.
- **Risk:** Low.
- **Required action:** Implement in Phase 8.

### PERF-004
- **Area:** Unoptimized CSS Layout Selectors & Missing `width`/`height` Attributes
- **Existing condition:**
  - `src/index.css:1058-1453` forces `.balanced-grid` to recalculate flex widths (`calc(...) !important`) and switches at 1024px/768px with heavy `!important` overrides across 10 selector groups.
  - `Footer.jsx:12` and `SinglePostView.jsx:401` omit explicit `width` and `height` HTML attributes on `<img>`, risking CLS.
  - `SinglePostView.jsx:228` uses `-640w.webp` at `860x460` without `srcset` (`960w` / `1280w` available on disk).
- **Evidence:** `src/index.css:1058-1453`, `Footer.jsx:12-17`, `SinglePostView.jsx:228,401`.
- **Impact:** Minor CLS risks and suboptimal visual sharpness on desktop article banners.
- **Severity:** Medium
- **Recommendation:** Replace brittle `!important` flex calculations with clean native CSS Grid (`grid-template-columns: repeat(auto-fit, ...)` or clean breakpoint columns), enforce explicit `width`/`height` + `aspect-ratio` on all images, and wire `srcset`/`sizes` systematically.
- **Risk:** Low.
- **Required action:** Refactor in Phase 3/4/8.

### PERF-005
- **Area:** Build / Output Bloat (`manifest.json` 194 KB & Unreferenced `-full.webp` Assets)
- **Existing condition:** `vite build` copies everything inside `public/` into `dist/`, including 194 KB `manifest.json` (which no frontend component fetches) and 50+ MB of full-res/duplicate images.
- **Evidence:** `dist/assets/manifest.json` (194.06 KB), `dist/assets/images/` (~73 MB).
- **Impact:** Slows CI/CD uploads, wastes CDN storage/deployment quotas (Cloudflare Pages 25 MB/file limit is safe per-file, but 533+ files add upload latency), and leaves unused files exposed.
- **Severity:** Low
- **Recommendation:** Move build-only JSON manifests outside `public/` (e.g., `src/data/` or server-only), and remove genuinely duplicate logo/unlisted artifacts after verification.
- **Risk:** Low (ensure public-referenced URLs remain preserved).
- **Required action:** Clean in Phase 8/11.
