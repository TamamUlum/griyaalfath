# Accessibility Audit Report (WCAG 2.2 AA) — Phase 4D

**Alat Uji:** `axe-core@4.14.1` melalui Microsoft Edge Headless (`tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice`)
**Viewport yang Dipindai per Rute:** Desktop (`1280×800`) dan Mobile (`390×844`) — Total **12 pemindaian penuh**.
**Data Mentah:** [browser-and-axe-results.json](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/docs/implementation/phase-4d/browser-and-axe-results.json)

---

## 1. Ringkasan Hasil Pemindaian Axe-Core 4.14.1

| Rute Kategori | Axe Desktop (1280×800) | Axe Mobile (390×844) | Target Sentuh Minimum | Focus Keyboard (`Tab`) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/produk/aksesoris-plafon/` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | `44 × 44 px` | Terarah (`A`) | **PASS** |
| `/produk/wall-panel/` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | `44 × 44 px` | Terarah (`A`) | **PASS** |
| `/produk/wall-moulding/` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | `44 × 44 px` | Terarah (`A`) | **PASS** |
| `/produk/wpc/` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | `44 × 44 px` | Terarah (`A`) | **PASS** |
| `/produk/baja-ringan/` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | `44 × 44 px` | Terarah (`A`) | **PASS** |
| `/produk/galvalum/` | `42` pass / **`0` pelanggaran** | `43` pass / **`0` pelanggaran** | `44 × 44 px` | Terarah (`A`) | **PASS** |

---

## 2. Pemeriksaan Semantik & Kontrol Interaktif

- **Landmark & Urutan Heading:** Setiap halaman memiliki satu `<main>`, navigasi `<nav aria-label="Breadcrumb">`, `<aside>` panduan dengan `aria-label`, setiap `<section>` terikat `aria-labelledby`, satu `<h1>` utama, dan `0` lompatan level heading di semua 7 viewport.
- **Akordeon FAQ Native (`<details>`/`<summary>`):** Menggunakan elemen native HTML5 sehingga berfungsi penuh melalui `Enter`/`Space` dan pembaca layar tanpa JavaScript tambahan; `min-height: 48px` memenuhi syarat target WCAG 2.2 AA (`>= 44 px`).
- **Gambar & Alternatif Teks:** Seluruh `img` pada ke-6 kategori (`5–7` gambar per halaman) memiliki `alt` deskriptif sesuai isi brosur/foto serta atribut `width`/`height` eksplisit.
- **Kontras Warna:** Komponen baru `.ga-spec-tile` menggunakan token `--color-surface` (#FFFFFF), `--color-primary` (#1E293B), `--color-text`, dan `--color-text-muted` yang terverifikasi lolos aturan kontras Axe-Core (`0` color-contrast violation).

---

## 3. Catatan Cakupan Pengujian

- Uji screen reader NVDA/JAWS manual langsung dengan pengguna tidak dilakukan dalam lingkup lab otomatis ini (`NOT TESTED`), namun struktur semantik dan ARIA telah lolos verifikasi aturan WCAG 2.2 AA Axe-Core `4.14.1`.
