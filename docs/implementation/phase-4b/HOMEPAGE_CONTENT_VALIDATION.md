# HOMEPAGE CONTENT & ASSET VALIDATION — PHASE 4B

Dokumen ini mencatat sumber penelusuran setiap fakta bisnis, klaim produk, dan aset visual yang ditampilkan pada `src/pages/index.astro` melalui `src/data/homepageData.ts`.

---

## 1. Validasi Klaim Bisnis & Fakta Terpublikasi

| Elemen Konten | Nilai Terpublikasi di Homepage | Sumber Verifikasi |
| --- | --- | --- |
| Brand & Positioning | `Griya Alfath — Supplier & Distributor Material Plafon dan Interior` | Phase 4A/4B Approved Business Facts + `BUSINESS_REQUIREMENTS.md` |
| Domain Kanonik | `https://griyaalfath.com/` | Approved Decision |
| Pusat Operasional | `HQ Delanggu (Solo Raya)` | Approved Business Facts |
| WhatsApp Resmi | `0821-5724-9454` (`https://wa.me/6282157249454`) | Approved Business Facts |
| 8 Kategori Material | `Plafon PVC`, `Aksesoris Plafon`, `Wall Panel`, `Wall Moulding`, `WPC`, `Gypsum`, `Baja Ringan`, `Galvalum` | `PRODUCT_TAXONOMY.md` |
| Nama Seri pada Sorotan | `Panel Plafon PVC Seri AF & IKP`, `Wall Panel Kisi WPC Seri J`, `Lis Pigura & Moulding Profil JANUR`, `Rangka Baja Ringan & Hollow Galvalum` (`Bukit Truss C75`) | Diverifikasi langsung pada visual foto katalog `manifest.json` (`AF 20001-20080`, `AF 20131`, `IKP 2015`, `JANUR 055-W`, `J WP160`, `BUKIT TRUSS C75 X 0.75`) |
| Penentuan Harga & Stok | Teks netral `"Konfirmasi harga ecer / volume via WhatsApp"` / langsung via WhatsApp | Kebijakan Non-Fabrication (tidak mengarang harga/diskon/ready stock) |

---

## 2. Klaim Legacy yang Ditolak & Dihilangkan dari Homepage

Dari inspeksi `src/components/Hero.jsx`, `Features.jsx`, `Services.jsx`, dan `FAQ.jsx` (Vite legacy), klaim berikut **dihilangkan** dari homepage Astro karena tidak memiliki verifikasi fakta di `BUSINESS_FACTS_REGISTER`:
- `"Spesialis Plafon & Interior #1 Solo Raya"` -> **Dihilangkan**
- `"1.000+ Proyek Terpasang"` & `"Rating 4.9/5"` -> **Dihilangkan**
- `"Garansi Kerapian"` / `"Gratis Survei Lokasi"` -> **Dihilangkan**
- `"Rp 150.000 - Rp 250.000 / m²"` & `"2 hingga 4 hari kerja"` -> **Dihilangkan**
- `"Terbaik" / "Termurah" / "Tahan api SNI teruji lab"` -> **Dihilangkan**

---

## 3. Audit Aset Gambar yang Dipakai (`13` Image Elements)

Seluruh `13` elemen gambar (`1` logo header + `12` visual homepage) terverifikasi ada di `public/assets/` (`manifest.json`), menggunakan format WebP dengan `srcset` dan dimensi `width`/`height` eksplisit:

1. `/assets/images/logo/logo-griya-alfath.webp` (`591x591`)
2. Hero: `/assets/images/hero/plafon-pvc-interior-pemasangan-056-1280w.webp` (`loading="eager"`, `fetchpriority="high"`)
3. Kategori Plafon PVC: `/assets/images/portfolio/plafon-pvc-solo-pemasangan-108-640w.webp` (`AF 20131`)
4. Seri AF & IKP: `/assets/images/portfolio/plafon-pvc-solo-pemasangan-107-640w.webp` (`IKP 2015`)
5. Seri WPC J: `/assets/images/catalog/katalog-plafon-pvc-wall-panel-012-640w.webp` (`JANUR J WP160`)
6. Seri Moulding JANUR: `/assets/images/portfolio/plafon-pvc-solo-lis-molding-100-640w.webp` (`JANUR 055-W`)
7. Seri Baja Ringan: `/assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-640w.webp` (`Bukit Truss C75 x 0.75`)
8. Instalasi Pendukung: `/assets/images/portfolio/plafon-pvc-solo-pemasangan-120-960w.webp` (Kantor Desa Lorog)
9. Galeri 1: `/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-112-960w.webp`
10. Galeri 2: `/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-117-640w.webp`
11. Galeri 3: `/assets/images/company/griya-alfath-profil-pemasangan-048-640w.webp`
12. Galeri 4: `/assets/images/portfolio/plafon-pvc-solo-pemasangan-094-960w.webp`
13. Galeri 5: `/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-005-640w.webp`

**Aset Katalog Ditolak:** `catalog/wall-panel-008` (mengandung nomor telepon dan email eksternal yang belum disetujui) dan poster `hero-053` / duplikat `portfolio-093`/`116` tidak digunakan.
