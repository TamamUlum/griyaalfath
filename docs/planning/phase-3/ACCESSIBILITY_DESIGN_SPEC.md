# Accessibility Design Specification (WCAG 2.2 AA) — Griya Alfath

**Document ID:** P3-A11Y-016  
**Target Standard:** WCAG 2.2 Level AA  
**Audit Gaps Resolved:** Fixes `FE-002` (contrast failures), `FE-003` (keyboard/radio/accordion/modal gaps), and `FE-004` (`text-align: justify` & missing `prefers-reduced-motion`).

---

## 1. Landmarks, Skip Links & Heading Structure
1. **Skip Link (`#main-content`):** Tautan `"Langsung ke konten utama"` berada sebagai elemen fokus pertama sebelum Header (`position: fixed` saat `:focus-visible`, kontras 14:1).
2. **Semantic Landmarks:** Setiap halaman memakai `<header>`, `<nav aria-label="...">`, `<main id="main-content" tabIndex="-1">`, `<article>` (untuk detail artikel/produk), dan `<footer>`.
3. **Strict Heading Ladder (`H1 -> H2 -> H3 -> H4`):**
   - Hanya 1 `<h1>` per halaman.
   - Footer kolom memakai `<h2>` (diberi style `.footer-heading`), mengoreksi lompatan langsung ke `<h4>` pada codebase lama.

---

## 2. Color Contrast Matrix (Mathematically Verified)
- Seluruh teks normal (`< 18.66px` atau `< 14px bold`) wajib mencapai rasio minimal **`4.5:1`**:
  - Teks Utama `#27313A` di `#FFFFFF` (**13.24:1**) & `#F7F6F2` (**12.24:1**)
  - Muted Text `#575E64` di `#FFFFFF` (**6.58:1**) & `#F7F6F2` (**6.09:1**) *(menggantikan `#6C747A` yang 4.40:1 di `#F7F6F2` dan `#94a3b8` yang 2.56:1)*
  - Primary Accent `#8F4F2B` teks/link di `#FFFFFF` (**6.32:1**) & `#F7F6F2` (**5.85:1**), serta tombol berteks `#FFFFFF` di `#8F4F2B` (**6.32:1**) *(menggantikan `#B66D42` 4.00:1 & `#d97706` 3.19:1)*
  - WhatsApp CTA `#FFFFFF` di `#15803D` (**5.02:1**) *(menggantikan `#25D366` 1.9:1)*
  - Secondary Gold `#C39A66` hanya untuk teks di `#202C35` (**5.52:1**) atau border/dekoratif.
- **No Color-Only Status:** Badge status RFQ, stok, paket terpilih kalkulator, maupun error validasi wajib memuat teks eksplisit atau ikon (`✓`, `!`, `×`) selain warna.

---

## 3. Keyboard Navigation, Focus Management & Modals
| Pattern | Required Keyboard & ARIA Implementation |
|---|---|
| **Visible Focus Ring** | `:focus-visible { outline: 3px solid #8F4F2B; outline-offset: 2px; }` (`3px solid #C39A66` pada permukaan gelap `#202C35`). Tidak boleh `outline: none` tanpa ring pengganti. |
| **Desktop MegaMenu** | Tombol `<button aria-expanded aria-controls>` membuka menu via Enter/Space/klik; `Escape` menutup dan mengembalikan fokus ke tombol pemicu; `Tab` keluar menutup menu. |
| **MobileDrawer / GalleryLightbox / ConfirmationDialog** | `role="dialog" aria-modal="true"`, memindahkan fokus awal ke tombol Close atau heading dialog, menerapkan **Focus Trap** (`Tab` / `Shift+Tab` berputar di dalam dialog), tutup lewat `Escape` atau klik backdrop, serta **mengembalikan fokus** ke elemen pemicu saat ditutup. |
| **FloatingWhatsApp** | Toggle `<button aria-expanded aria-controls>`; popup menggunakan `role="dialog"` + `Escape` + click-outside close. |
| **FAQ Accordion** | Menggunakan elemen native HTML `<details>` + `<summary>` (`0 JS`) sehingga Enter/Space, state expanded, dan navigasi pembaca layar berjalan native di seluruh browser. |
| **CostCalculator Package Radio** | `<fieldset>` + `<legend>` membungkus opsi `<label>` native + `<input type="radio" class="sr-only">` dengan state checked visual border 2px + ikon cek + focus ring pada container `<label>`. |

---

## 4. Forms, Validation, Live Regions & Touch Targets
- **Explicit Labels:** Setiap `<input>`, `<select>`, dan `<textarea>` wajib memiliki `<label for="...">` terlihat; dilarang menggunakan `placeholder` sebagai pengganti label.
- **Accessible Error Announcements:** Field invalid mendapat `aria-invalid="true"` dan `aria-describedby="err-{fieldId}"`. Ringkasan error step RFQ atau gagal kirim API memakai `role="alert"`.
- **Dynamic Filtering (`ProductFilter` / `ProductSearch`):** Perubahan jumlah item diumumkan melalui `<div aria-live="polite" class="sr-only">Menampilkan N produk</div>`.
- **Touch Target Size (WCAG 2.2 2.5.8):** Seluruh kontrol sentuh primer (CTA button, pagination nomor halaman, tombol close modal, filter pills, accordion summary, form inputs) wajib minimal **`44 × 44 CSS px`** dengan jarak antar kontrol `≥ 8px`.
- **No Blocking Modals/Alerts:** Menghapus pemakaian `window.alert()` pada `SinglePostView` share button; ganti dengan status toast `aria-live="polite"`.
