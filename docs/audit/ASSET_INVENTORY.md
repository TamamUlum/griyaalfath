# Asset Inventory — Griya Alfath (Plafon PVC Solo)

**Audit Date:** 2026-12-03  
**Scope:** `public/assets/`, `public/assets/manifest.json`, `docs/excluded-reference-assets.json`, `scripts/images-summary.json`, `scripts/ingest-assets.mjs`, and asset usage across `src/`, `index.html`, `blog-page/`.

---

## 1. Storage & Distribution Summary (Verified on Disk)

| Folder (`public/assets/images/`) | Manifest Image IDs | Variant Files on Disk | Total Size (MB) | Contents & Assessment |
|---|---:|---:|---:|---|
| `catalog/` | 45 | 170 | 13.84 MB (14,510,888 B) | Official manufacturer brochures/swatches: PVC motif (*Marmer Kayu AF/IF*, *Lamiwood*, *Sakura*, *Alfafon*), *JANUR* Lis & Wall Panel/WPC, *Jayaboard* Gypsum, *Kencana* Baja Ringan/Atap/Baut, *Motto* Hollow/Wallboard. High commercial value! |
| `company/` | 7 | 25 | 1.33 MB (1,396,282 B) | Team/warehouse photos (`047` Family Gathering, `048` Warehouse mural `IMG_5114.PNG`, `052` `ready to work.png`) + **4 duplicate logo exports** (`046, 049, 050, 051`). |
| `hero/` | 35 | 105 | 7.46 MB (7,818,230 B) | Mix of AI-generated interiors (`Gambar AI`) and `Convert Media` posters. **Hero image `053` contains baked-in promo text.** |
| `portfolio/` | 45 | 227 | 50.42 MB (52,867,128 B) | Real installation camera photos (`IMG2025...`, `Lorog Tawangsari`, `Survei lokasi`, etc.) **mixed with** AI promo flyers (`099`, `101`, `102`, `105`) and product swatches (`100` Lis JANUR, `122` Marble codes S-025/XD-9078-2/D9001-2). |
| `logo/` | (not in manifest) | 6 | 0.26 MB (270,434 B) | Brand logos in PNG/JPEG/WEBP (duplicate filenames `Logo Griya Alfath.png` & `logo-griya-alfath.png`, `Logo Griya Alfath.webp` & `logo-griya-alfath.webp`). Bright **Vermilion Orange-Red** mark. |
| `materials/` & `products/` | 0 | 0 | 0 MB | Defined in `scripts/ingest-assets.mjs` & `README.md`, **completely empty/absent** on disk. |
| **TOTAL** | **132 (+6 logo)** | **533** | **73.30 MB** | **Only 34 distinct asset paths (~25%) are actually referenced in code!** |

---

## 2. Sensitive Asset & Privacy Verification (`Instruksi Wajib #5`)

- `docs/excluded-reference-assets.json` records **26 excluded sensitive source files** (bank transfer screenshots: BCA Rp 2.3M, SeaBank Rp 9.9M, BRI Rp 513k; handwritten cashbooks/kas pages; handwritten Palur/order notes; Kodim Run offline form).
- `manifest.json` inspection verified that **none** of those 26 filenames (`IMG20250830154040.jpg`, `IMG20251011130515.jpg`, `IMG20260305155046.jpg`, etc.) are present in `public/assets/images/`.
- **Important clarification on `120` & `122`:** `Instruksi wajib` #5 mentions excluding `120` and `122` from old pre-exclusion numbering. After re-indexing with 26 files excluded, current `plafon-pvc-solo-pemasangan-120-*` is a **safe** real installation photo (*Kantor Desa Lorog Tawangsari*) and `122-*` is a **safe** product swatch photo (`S-025 / XD-9078-2 / D9001-2`). Visual inspection confirmed both!

---

## 3. Asset Audit Findings

### AST-001
- **Area:** Visual Misuse of Promotional Graphics in Hero, Services, Portfolio, and Blog
- **Existing condition:**
  - `Hero.jsx:67` uses `plafon-pvc-interior-pemasangan-053` which has baked-in red/white promotional text (*"Pusat Plafon PVC Tersebar se-Solo Raya"*) over a generic-looking living room with a fireplace.
  - `Portfolio.jsx:13`, `Services.jsx:10`, `blog-page/index.html:16`, and 9 blog articles use `plafon-pvc-solo-pemasangan-101` (`ChatGPT Image Jul 4, 2026...`), which is a **marketing flyer poster** full of icons, phone numbers, and text boxes — **not** a project photo!
- **Evidence:** Direct visual inspection via `read_file` of `plafon-pvc-interior-pemasangan-053-640w.webp` and `plafon-pvc-solo-pemasangan-101-640w.webp`.
- **Impact:** Undermines "100% Foto Proyek Nyata Tanpa Render/Poster" credibility, clashes visually with HTML text overlays in `Portfolio.jsx` (unreadable double-text!), and gives a low-trust template feel.
- **Severity:** High
- **Recommendation:** Audit and re-tag/separate clean installation photography, clean interior showcases, warehouse/operational photos, and product swatch/brochure assets; never use text-heavy AI flyers inside clean UI photo cards or Portfolio cards.
- **Risk:** Low (asset selection adjustment; zero deletion required).
- **Required action:** Re-curate hero, service, portfolio, and blog thumbnails in Phase 1/3 using genuine photography from the 132 existing assets.

### AST-002
- **Area:** Asset Categorization Drift & Unlisted/Duplicate Files
- **Existing condition:**
  1. `manifest.json` omits `materials/` & `products/` entirely; `122` (`S-025` PVC swatch) and `100` (`Lis Pigura JANUR`) sit in `portfolio/` instead of `catalog/`.
  2. Three pairs of exact visual duplicates exist across IDs (`053`/`102`, `092`/`093`, `115`/`116`). Notice `Portfolio.jsx` even renders BOTH `115` (Card 3) and `116` (Card 5) — two cards showing the **identical photo** (both 43.5 KB / 609.3 KB)!
  3. `logo/` contains duplicate files (`Logo Griya Alfath.png` == `logo-griya-alfath.png`), and `company/` re-ingested logos as `046, 049, 050, 051`.
  4. `plafon-pvc-solo-pemasangan-112-*` exists in `public/assets/images/portfolio/` as a manual duplicate copy created by `scripts/fix-and-verify-images.mjs`, unlisted in `manifest.json`.
- **Evidence:** `manifest.json` signature check + `Portfolio.jsx:29,45`.
- **Impact:** Duplicate portfolio visuals on homepage (`115` and `116` are identical!), wasted build/deploy artifact size, and noisy asset metadata for catalog pages.
- **Severity:** Medium
- **Recommendation:** Deduplicate asset references in UI components, re-index assets cleanly into `catalog`, `projects` (`portfolio`), `gallery` (`company`/operations), and `hero` without deleting needed public URLs unless approved.
- **Risk:** Medium if files are deleted while external URLs/HTML still reference them (use deprecation/audit check first).
- **Required action:** Curate structured asset mapping in Phase 1/4.

### AST-003
- **Area:** Missing Responsive `srcset`/`sizes` on Secondary Images & Large Full-Resolution Payloads
- **Existing condition:** Only `Hero.jsx` implements `srcset` and `sizes`. `Services.jsx`, `Catalog.jsx`, `Portfolio.jsx`, `BlogSection.jsx`, `BlogPage.jsx`, and `SinglePostView.jsx` hardcode `-640w.webp` even inside `860x460` featured article banners (`SinglePostView.jsx:228`). Meanwhile, `portfolio/*-full.webp` and `1920w.webp` account for >40 MB in `dist/` even though 90%+ are unreferenced. Additionally, `Footer.jsx:12-17` and `SinglePostView.jsx:401-406` omit `width`/`height` attributes.
- **Evidence:** Component JSX checks + `public/assets/images/` size check (533 files = 73.30 MB).
- **Impact:** Slightly blurry upscaled featured images in `SinglePostView` (640px in 860px container), CLS risk on `<img>` lacking explicit dimensions, and bloated deployment artifact size (~73 MB static images).
- **Severity:** Medium
- **Recommendation:** Enforce `srcset`/`sizes` using existing `640w`/`960w`/`1280w` variants and explicit `width`/`height` on every `<img>`; prune/archive unreferenced giant `-full.webp` variants from web `public/` deploy bundle (only after retention check & approval).
- **Risk:** Low.
- **Required action:** Apply responsive `<img>` component in Phase 4 & optimize asset footprint in Phase 8 (with retention approval).

### AST-004
- **Area:** Missing Video, Warehouse & Operational Gallery Assets in Code
- **Existing condition:** Master Prompt highlights maintaining distinct `/proyek/` (installation results) and `/galeri/` (warehouse, delivery, operational activities, video/photos), while `scripts/ingest-assets.mjs:102-108` skipped `Video`, `Stock Video Plafon`, `Katalog PDF`, `Bahan`, `Alderon`. On disk in `Website/`, **0 videos, 0 PDFs, and 0 Alderon/Bahan images** are present.
- **Evidence:** `scripts/ingest-assets.mjs:102-108`, root directory scan of `Website/`.
- **Impact:** Existing `Website/` lacks video files and downloadable PDF brochures needed for rich Gallery & Product Spec pages unless imported from parent asset folders (note: outside-folder files require user confirmation/ingestion later).
- **Severity:** Informational
- **Recommendation:** Document missing video/PDF/material assets clearly so owner can decide which clean warehouse/product photos, videos, or PDFs to include in Phase 1/3 redesign.
- **Risk:** Low.
- **Required action:** Confirm available media scope at Phase 0 gate.
