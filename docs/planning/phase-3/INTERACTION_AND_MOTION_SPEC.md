# Interaction & Motion Specification — Griya Alfath

**Document ID:** P3-MOT-017  
**Philosophy:** *Functional Industrial Precision* — gerakan ringan berbasis GPU (`transform`, `opacity`, `border-color`) tanpa library animasi berat, tanpa *scroll-hijacking*, dan tanpa *parallax* berlebihan.

---

## 1. Approved Motion Patterns

| Interaction | Property & Timing | Reduced Motion Behavior (`prefers-reduced-motion: reduce`) |
|---|---|---|
| **Interactive Card / Bento Tile Hover** | `border-color`, `box-shadow`, `transform: translateY(-2px)` (`150ms–220ms cubic-bezier(0.2,0,0,1)`) | Hilangkan `translateY`; pertahankan perubahan `border-color` yang instan (`0.01ms`) |
| **Product / Project Image Zoom on Hover** | `transform: scale(1.03)` (`250ms ease`) di dalam container `overflow: hidden` *(dibatasi hanya 3% agar brosur tidak terpotong berlebihan)* | Nonaktifkan `scale` (`transform: none`) |
| **Button Press & Hover Feedback** | `background-color` + `box-shadow` (`150ms`) + active `scale(0.99)` | Transisi warna instan tanpa `scale` |
| **MegaMenu & FloatingWhatsApp Popover** | `opacity: 0 -> 1` & `translateY(6px -> 0)` (`150ms`) | Muncul seketika (`opacity: 1; transform: none`) |
| **MobileDrawer Slide** | `transform: translateX(100% -> 0)` (`220ms cubic-bezier(0.2,0,0,1)`) | Muncul tanpa slide animasi |
| **GalleryLightbox Modal** | `opacity: 0 -> 1` (`180ms`) | Muncul seketika |
| **FAQ `<details>` Icon Chevron** | `transform: rotate(180deg)` (`180ms`) | Rotasi instan tanpa animasi |
| **Smooth Scrolling** | `scroll-behavior: smooth` pada halaman anchor internal | `html { scroll-behavior: auto; }` saat reduced-motion aktif |

---

## 2. Strictly Prohibited Animations
- **NO** scroll-triggered fade-in yang menyembunyikan elemen di `opacity: 0` sebelum JS berjalan (menghambat LCP & pembaca layar bila JS lambat!).
- **NO** library animasi berat (GSAP, Framer Motion, AOS) — total JS animasi harus `0 KB`.
- **NO** continuous infinite pulse/bounce pada elemen teks atau gambar utama (`pulse-indicator` pada FloatingWA wajib berhenti total pada `prefers-reduced-motion: reduce`).
- **NO** auto-playing carousel/slider dengan perpindahan paksa tanpa tombol kontrol pause/prev/next.
