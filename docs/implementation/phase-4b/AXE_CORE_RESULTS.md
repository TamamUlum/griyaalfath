# AXE-CORE AUTOMATED ACCESSIBILITY RESULTS — PHASE 4B

**Versi Scanner:** `axe-core@4.14.1` (terpasang di `devDependencies` saja)
**Tag Aturan:** `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice`
**Data Mentah JSON:** [browser-and-axe-results.json](./browser-and-axe-results.json)

---

## 1. Scan Awal (*Baseline Before Remediation*)

Pada eksekusi scan perdana terhadap hasil build Phase 4B (`dist-astro/index.html`), Axe-Core mengidentifikasi **2 violation `serious`** di Desktop dan **1 violation `serious`** di Mobile:

| Rule ID | Impact | Target Selector | Detail Kegagalan Terdeteksi | Resolusi Diterapkan |
| --- | --- | --- | --- | --- |
| `color-contrast` | `serious` | `.ga-badge--dark-gold` | Kontras teks `#C39A66` di atas background `#373B3C` (`12px`) bernilai `4.38:1` (< minimum `4.5:1`). | Warna teks badge gelap diperjelas menjadi `#EBD1A7` (`src/styles/components.css`) dengan kontras > `8:1`. |
| `label-content-name-mismatch` | `serious` | `.ga-brand` (`<header>`) | Teks visual terlihat (`Griya Alfath Material Plafon & Interior`) tidak tercantum dalam `aria-label="Griya Alfath — Halaman Beranda"`. | Menghapus override `aria-label` dan menambahkan `<span class="sr-only"> — Beranda</span>` di `src/components/navigation/DesktopHeader.astro`. |

---

## 2. Scan Ulang Final (*Post-Fix Verification*)

| Skenario Uji | Violations | Passes | Incomplete | Violation IDs | Status |
| --- | --- | --- | --- | --- | --- |
| Desktop (`1280x800`) | **0** | **42** | **0** | `[]` | **PASS** |
| Mobile (`390x844`) | **0** | **43** | **0** | `[]` | **PASS** |

Seluruh violation `critical` dan `serious` telah teratasi hingga tersisa `0` violation dan `0` incomplete check pada scan akhir.
