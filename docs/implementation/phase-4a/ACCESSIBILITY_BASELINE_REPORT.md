# ACCESSIBILITY BASELINE REPORT — PHASE 4A (WCAG 2.2 AA)

**Target Standar:** WCAG 2.2 Level AA
**Metode Verifikasi:** Pemeriksaan token CSS, audit semantik HTML statis, serta pengujian DOM + simulasi keyboard (`Tab` / `Escape`) nyata pada Edge headless (`dist-astro/index.html`).

---

## 1. Checklist Verifikasi Aksesibilitas

| Kriteria | Hasil Teramati | Status |
| --- | --- | --- |
| Bahasa Dokumen (`<html lang="id">`) | `lang: "id"` terdeteksi konsisten pada seluruh 7 viewport | **PASS** |
| Landmark HTML Semantik | Tersedia `<header class="ga-header">`, `<nav>`, `<main id="main-content" tabindex="-1">`, `<footer class="ga-footer">` | **PASS** |
| Skip Navigation Link | `<a class="skip-link" href="#main-content">`; saat tombol `Tab` ditekan dari Edge headless: `tag: "A"`, `outlineStyle: "solid"`, `outlineWidth: "2px"`, `top: 16` | **PASS** |
| Hierarki Heading Berurutan | `headingsCount: 19`, `h1Count: 1`, `headingSkip: false` (urutan `h1` -> `h2` -> `h3` -> `h4` tanpa melompati level) | **PASS** |
| Touch Target Size (`>= 44x44 px`) | `buttonsUnder44: []` di seluruh 7 viewport (`minButtonHeight: 44`, `minButtonWidth: 44`) | **PASS** |
| Aksesibilitas MegaMenu Keyboard | `aria-expanded` & `aria-controls` diperbarui dinamis; `Escape` menutup panel dan mengembalikan fokus ke tombol trigger (`focusReturnedToTrigger: true`) | **PASS** |
| Aksesibilitas MobileDrawer Dialog | `role="dialog"`, `aria-modal="true"`, trap `Tab`/`Shift+Tab`, fokus masuk ke dialog (`activeInDrawer: true`), `Escape` menutup dan mengembalikan fokus ke hamburger (`focusReturnedToTrigger: true`) | **PASS** |
| Atribut Gambar & Pencegahan CLS | Seluruh gambar memiliki `alt` dan atribut intrinsik `width`/`height` (`logo: 591x591`, `heroVisual: 1206x1202`); `imgsAllLoaded: true` di seluruh viewport | **PASS** |
| Kontras Warna Token (Phase 3 Spec) | Body `#27313A` on `#FFFFFF` (`13.24:1`), muted `#575E64` on `#F7F6F2` (`6.09:1`), CTA `#FFFFFF` on `#8F4F2B` (`6.32:1`), WA `#FFFFFF` on `#15803D` (`5.02:1`), dark gold `#C39A66` on `#202C35` (`5.52:1`) | **PASS** |
| Dukungan `prefers-reduced-motion` | Didefinisikan di `src/styles/base.css` (mematikan animasi/transisi dan `scroll-behavior: auto`) | **PASS** |
| Pengujian Automated Axe-Core CLI | Paket `axe-core` tidak terpasang dalam Phase 4A; audit dilakukan via CDP + inspeksi token & struktur DOM | **NOT TESTED** |
| Contrast Check Halaman Sekunder Phase 4B | Halaman `/produk/`, `/layanan/`, `/artikel/`, `/kontak/` belum diimplementasikan (scope Phase 4B) | **NOT TESTED** |
