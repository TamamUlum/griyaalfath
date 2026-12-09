# DESIGN TOKEN IMPLEMENTATION — PHASE 4A

**Sumber Spesifikasi:** `docs/planning/phase-3/DESIGN_TOKENS.md`, `TYPOGRAPHY_SPEC.md`
**Implementasi:** `E:\Alfath Plafon PVC Solo\Draft Web\Website\src\styles\tokens.css`

---

## 1. Token Warna (Calibrated WCAG 2.2 AA)

| Token CSS | Nilai Hex | Peran Penggunaan | Catatan Aksesibilitas (Phase 3 Spec) |
| --- | --- | --- | --- |
| `--color-primary` | `#202C35` | Brand slate navy, dark surface, footer | Rasio `14.26:1` pada putih |
| `--color-primary-hover` | `#172128` | Hover state tombol dark | — |
| `--color-secondary` | `#C39A66` | Warm brass pada permukaan gelap / border dekoratif | `5.52:1` pada `#202C35` (dilarang untuk body text pada background terang) |
| `--color-bg` | `#F7F6F2` | Latar halaman warm limestone | — |
| `--color-surface` | `#FFFFFF` | Permukaan kartu utama & header | — |
| `--color-surface-subtle` | `#EFECE4` | Permukaan section sekunder / hover netral | — |
| `--color-text` | `#27313A` | Teks body utama | `13.24:1` pada `#FFFFFF`, `12.24:1` pada `#F7F6F2` |
| `--color-text-muted` | `#575E64` | Teks deskripsi / metadata sekunder | `6.58:1` pada `#FFFFFF`, `6.09:1` pada `#F7F6F2` |
| `--color-text-on-dark` | `#F8FAFC` | Teks utama di atas `--color-primary` | Kontras tinggi pada slate gelap |
| `--color-text-on-dark-muted` | `#CBD5E1` | Teks sekunder di atas `--color-primary` | `9.60:1` pada `#202C35` |
| `--color-accent` | `#8F4F2B` | CTA primer & link teks industrial terracotta | `6.32:1` dengan `#FFFFFF`, `5.85:1` pada `#F7F6F2` |
| `--color-accent-warm` | `#B66D42` | Border dekoratif / highlight kartu | Khusus dekorasi & garis tepi |
| `--color-whatsapp` | `#15803D` | Channel konversi utama WhatsApp | `5.02:1` dengan `#FFFFFF` (`hover: #166534` = `7.13:1`) |
| `--color-border` | `#E6E3DC` | Border struktural Bento | — |

---

## 2. Skala Tipografi Fluid & Spasi

- **Font Families:** `--font-heading` (`'Plus Jakarta Sans'`) untuk heading/navigasi/tombol, `--font-body` (`'Inter'`) untuk teks bacaan dengan lebar baris maksimal `--measure-prose: 68ch`.
- **Fluid Display Scale:**
  - `--text-display`: `clamp(1.875rem, 1.4rem + 2.2vw, 3rem)`
  - `--text-3xl`: `clamp(1.625rem, 1.35rem + 1.4vw, 2.25rem)`
  - `--text-2xl`: `clamp(1.375rem, 1.2rem + 0.9vw, 1.75rem)`
  - `--text-xl`: `clamp(1.1875rem, 1.1rem + 0.45vw, 1.375rem)`
  - `--text-lg`: `clamp(1.0625rem, 1.02rem + 0.25vw, 1.1875rem)`
- **Bento Gap & Container Responsive Progression:**
  - `< 768px`: `--container-pad: 1rem`, `--bento-gap: 0.75rem`, `--header-height: 64px`
  - `>= 768px`: `--container-pad: 1.5rem`, `--bento-gap: 1rem`
  - `>= 1024px`: `--container-pad: 2rem`, `--bento-gap: 1.5rem`, `--header-height: 76px`
