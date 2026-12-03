# Component Specifications (45 Components) — Griya Alfath

**Document ID:** P3-CSP-008  
**Standard Coverage:** Purpose, Content, Props/Data, Variants, Responsive, Interaction, Accessibility (WCAG 2.2 AA), Empty/Error States, dan Runtime (`Astro Static` vs `React Island`).

---

## A. FOUNDATION (11 Components)

### 1. `Container` (`Astro Static`)
- **Purpose:** Pembungkus lebar maksimal halaman agar konten rata tengah dan ter-gutter aman.
- **Content / Props:** `size?: 'max' (1280px) | 'narrow' (832px) | 'admin' (1408px)`, `as?: 'div' | 'section'`, `className?: string`.
- **Variants:** `max`, `narrow`, `admin`.
- **Responsive:** Gutter `16px` (`320–390px`), `24px` (`768px`), `32px` (`1024px+`).
- **Interaction / A11y / States:** Non-interactive wrapper; `width: 100%; min-width: 0; margin-inline: auto;`.

### 2. `Section` (`Astro Static`)
- **Purpose:** Pembungkus vertikal antar-blok halaman dengan ritme jarak & permukaan konsisten.
- **Content / Props:** `surface?: 'bg' (#F7F6F2) | 'surface' (#FFFFFF) | 'subtle' (#EFECE4) | 'dark' (#202C35)`, `spacing?: 'compact' | 'default' | 'spacious'`, `id?: string`, `labelledBy?: string`.
- **Variants:** 4 surface tones, 3 spacing scales.
- **Responsive:** `padding-block` `48px` mobile → `64–80px` desktop.
- **A11y / States:** Memakai `<section aria-labelledby={labelledBy}>`; di `dark` otomatis mewarisi warna teks `#F7F6F2` berkontras 14:1.

### 3. `Stack` (`Astro Static`)
- **Purpose:** Pengatur jarak vertikal/horizontal antar-elemen (heading + paragraph, CTA buttons).
- **Props:** `direction?: 'vertical' | 'horizontal'`, `gap?: 'xs' | 'sm' | 'md' | 'lg'`, `wrap?: boolean`.
- **Responsive:** `wrap: true` memastikan button group/chips otomatis turun baris di `320px`.
- **A11y / States:** Semantik netral; tidak mengubah tab order DOM.

### 4. `Grid` (`Astro Static`)
- **Purpose:** Grid dasar 12/6/1-kolom atau N-kolom simetris untuk koleksi kartu produk/proyek/artikel.
- **Props:** `cols?: 1 | 2 | 3 | 4`, `variant?: 'bento' | 'catalog' | 'editorial'`, `gap?: 'sm' | 'md' | 'lg'`.
- **Responsive:** `1 col` (`320–390px`), `2 cols` (`768px`), `3–4 cols` atau `12-col bento` (`1024px+`).
- **A11y / States:** Semua anak grid menerapkan `min-width: 0`.

### 5. `BentoCard` (`Astro Static` / `React Presentational`)
- **Purpose:** Unit komposisi modular Bento Box dengan hierarki permukaan dan span terkontrol.
- **Props:** `surface?: 'white' | 'subtle' | 'dark' | 'accent-outline'`, `colSpan?: { md?: number; lg?: number }`, `rowSpan?: { lg?: number }`, `padding?: 'sm' | 'md' | 'lg'`, `interactiveHref?: string`.
- **Variants:** Light tile, Warm Stone tile, Dark Architectural tile (`#202C35`).
- **Responsive:** Seluruh span reset ke `1 col` pada `< 768px`; tinggi mengikuti konten (*content-driven*).
- **Interaction & A11y:** Jika `interactiveHref` ada, link menempel pada judul utama + *stretched pseudo-element* atau kartu pembungkus semantik agar tidak membungkus tombol bertumpuk (*no nested `<a>` inside `<a>`!*).

### 6. `Button` (`Astro Static` + `React UI`)
- **Purpose:** Aksi navigasi (`<a>`) maupun aksi form/UI (`<button>`).
- **Props:** `variant: 'primary' (#8F4F2B) | 'secondary' (#202C35) | 'outline' | 'whatsapp' (#15803D) | 'ghost'`, `size: 'sm' | 'md' | 'lg'`, `href?: string`, `type?: 'button' | 'submit'`, `fullWidthMobile?: boolean`, `isLoading?: boolean`, `disabled?: boolean`.
- **Responsive:** `min-height: 44px`; `white-space: normal; text-align: center;` agar aman membungkus di `320px`; `width: 100%` di mobile jika `fullWidthMobile`.
- **Interaction & A11y:** `:focus-visible` ring 3px `#8F4F2B`; `aria-disabled` / `aria-busy` saat loading; teks kontras `≥ 5.0:1`.

### 7. `IconButton` (`Astro Static` + `React UI`)
- **Purpose:** Tombol ikon tunggal (tutup modal, prev/next galeri, toggle hamburger).
- **Props:** `ariaLabel: string` (**wajib**), `icon: Component`, `variant: 'ghost' | 'surface' | 'dark'`.
- **Responsive & A11y:** Wajib minimal `44px × 44px` hit area meskipun ikon `20px`. `aria-hidden="true"` pada SVG.

### 8. `Badge` (`Astro Static` + `React UI`)
- **Purpose:** Label kategori, penanda segmen (`B2C`, `B2B`, `Material SNI`), status admin (`NEW`, `QUOTED`).
- **Props:** `tone: 'neutral' | 'accent' | 'dark' | 'success' | 'warning' | 'danger' | 'info'`, `label: string`.
- **A11y:** Tidak pernah mengandalkan warna saja untuk status — wajib menyertakan teks/ikon eksplisit. Kontras minimal `4.5:1`.

### 9. `Typography` (`Astro Static`)
- **Purpose:** Konsistensi ukuran, measure (`65ch`), dan hirarki semantik teks.
- **Props:** `as: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'`, `variant: 'display' | 'h1' | 'h2' | 'h3' | 'lead' | 'body' | 'muted' | 'caption'`.
- **Responsive & A11y:** Fluid clamp scale, strict `text-align: left`, `overflow-wrap: anywhere` untuk SKU panjang.

### 10. `Breadcrumb` (`Astro Static`)
- **Purpose:** Menunjukkan hirarki halaman + menyisipkan JSON-LD `BreadcrumbList`.
- **Props:** `items: Array<{ label: string; href?: string }>`.
- **Responsive:** Flex wrap rapi; item terakhir (`aria-current="page"`) memotong elegan jika sangat panjang di `320px`.
- **A11y:** `<nav aria-label="Breadcrumb"><ol>...`.

### 11. `Pagination` (`Astro Static` / `React UI` di `/produk/`)
- **Purpose:** Navigasi antar-halaman daftar blog (`/blog/page/N/`) dan katalog produk.
- **Props:** `currentPage: number`, `totalPages: number`, `baseUrl: string`, `onPageChange?: (p) => void`.
- **Responsive:** Menampilkan max 5 nomor + elipsis di mobile agar tidak meluap di `320px`; seluruh link/tombol **`44×44px`**.
- **A11y:** `<nav aria-label="Paginasi">`, `aria-current="page"`, tombol Sebelumnya/Selanjutnya `aria-disabled="true"` di batas.
- **Empty/Hidden State:** Disembunyikan bila `totalPages <= 1`.

---

## B. NAVIGATION (6 Components)

### 12. `DesktopHeader` (`Astro Static` — dengan light inline trigger JS atau `MegaMenu` island)
- **Purpose:** Header sticky satu baris untuk navigasi distributor (Produk, Layanan, Proyek, Galeri, Tentang Kami, Blog, Kontak, CTA RFQ).
- **Props:** `currentPath: string`, `ctaHref: '/permintaan-penawaran/'`.
- **Responsive:** Tampil penuh di `≥ 1024px`; di `< 1024px` link tengah diganti `MobileNavigation` + CTA ringkas.
- **A11y:** Logo tautan `<a href="/">`, focus ring kontras, skip link sebelum header.

### 13. `MegaMenu` (`Astro Static` + progressive JS hover/click/Escape / tiny React trigger)
- **Purpose:** Dropdown panel Bento 2-kolom saat user membuka **Produk** (8 kategori aktif + link RFQ grosir) atau **Layanan**.
- **Interaction & A11y:** Buka melalui klik tombol `aria-expanded` & `Enter`/`Space` (tidak boleh bergantung `:hover` saja!), tutup via `Escape` atau klik di luar.

### 14. `MobileNavigation` (`React Island — client:idle`)
- **Purpose:** Tombol hamburger `44×44px` di header `< 1024px` yang memicu `MobileDrawer`.
- **Props:** `currentPath: string`, `categories: CategorySummary[]`.
- **A11y:** `aria-expanded`, `aria-controls="mobile-nav-drawer"`, `aria-label="Buka menu navigasi"`.

### 15. `MobileDrawer` (`React Island` — dimuat bersama `MobileNavigation`)
- **Purpose:** Panel navigasi layar penuh/drawer mobile berisi accordion Produk/Layanan, rute halaman utama, kalkulator, cabang, dan dual CTA (RFQ B2B + WhatsApp).
- **Responsive:** `width: min(360px, 100vw)`; scroll internal aman; padding aman bawah.
- **A11y:** `role="dialog" aria-modal="true"`, **focus trap**, `Escape` menutup drawer dan mengembalikan fokus ke tombol hamburger.

### 16. `Footer` (`Astro Static`)
- **Purpose:** Brand info (logo berlatar kontras aman), 4 kolom tautan URL asli (Produk, Layanan & Alat Bantu, Jaringan & Tentang, Legal/Kontak).
- **Responsive:** `1 col` (`320–390px`), `2 cols` (`768px`), `4 cols` (`1024px+`).
- **A11y:** Heading `<h2>` yang rapi (memperbaiki lompatan ke `<h4>` di codebase lama!), semua link minimal `padding-block: 6px`.

### 17. `FloatingWhatsApp` (`React Island — client:idle`)
- **Purpose:** Widget selector multi-admin kontekstual (Retail/Estimasi, Survei, B2B/Grosir) — seluruh nomor harus dari config terverifikasi (`6282157249454`, nol dummy!).
- **Responsive:** Di `320px`, modal selebar `calc(100vw - 32px)` tetap di dalam viewport; tombol toggle kompak berikon + teks di desktop, ikon + label ringkas/accessible di mobile (`≥ 48×48px`).
- **A11y:** `role="dialog"`, `aria-expanded`, `Escape` + click-outside close, tidak memakai `onMouseEnter` inline style JS.

---

## C. PRODUCT (10 Components)

### 18. `ProductCategoryCard` (`Astro Static`)
- **Purpose:** Tile Bento kategori aktif (dari 8 kategori di `PRODUCT_TAXONOMY.md`) menampilkan visual bersih, nama kategori, jumlah seri/merek, dan link ke `/produk/[category]/`.
- **Variants:** `featured-large` (`span 6` di desktop untuk Plafon PVC), `standard` (`span 3`/`span 4`).
- **Responsive & A11y:** Gambar terpisah dari area teks; fokus link jelas.

### 19. `ProductCard` (`Astro Static` + `React` di halaman filter dinamis)
- **Purpose:** Kartu produk katalog (*Product-Led Discovery*) menampilkan gambar brosur/produk dengan framing `contain`, badge merek (jika terverifikasi), nama seri, ringkasan ukuran/satuan, dan dual aksi (*Lihat Spesifikasi* & *Tanya Harga*).
- **Props:** `product: Product` (wajib mematuhi `sku | null`, `priceDisplay | null`, `availabilityStatus`).
- **Empty/Null Handling:** Jika `priceDisplay === null` → tampilkan *"Hubungi untuk Harga Ecer/Grosir"*, jangan tampilkan Rp 0 atau strip `-`.

### 20. `ProductGrid` (`Astro Static` / `React` wrapper)
- **Purpose:** Grid responsif kartu produk (`1 col` mobile, `2 cols` tablet, `3 cols` desktop bila ada sidebar filter atau `4 cols` full width).
- **Empty State:** Memanggil `EmptyState` jika filter/pencarian mengembalikan 0 produk.

### 21. `ProductFilter` (`React Island` bersama `ProductSearch` & `ProductSort` pada `/produk/` & `/produk/[category]/`)
- **Purpose:** Filter kategori aktif (8 kategori), merek terverifikasi (`Lamiwood`, `Sakura`, `Alfafon`, `JANUR`, `Jayaboard`, `Kencana`, `Motto`), dan segmen (`Semua`, `Retail/B2C`, `Proyek/B2B`).
- **Responsive:** Desktop: sidebar kiri sticky `280px` atau top filter bar terstruktur; Tablet/Mobile (`320–768px`): tombol **"Filter Produk (N)"** yang membuka panel `<details>` atau drawer filter agar produk langsung terlihat di atas lipatan!
- **A11y:** `<fieldset>` + `<legend>` + checkbox/radio native; sinkronisasi URL query (`?kategori=...&merk=...`).

### 22. `ProductSearch` (`React Island`)
- **Purpose:** Pencarian kata kunci instan (nama seri, kode motif seperti `AF-20001`, merek, jenis) dengan tombol *Clear* `44×44px`.
- **A11y:** `<label for="product-search">` eksplisit (bukan placeholder saja!), `aria-live="polite"` mengumumkan jumlah hasil ditemukan.

### 23. `ProductSort` (`React Island`)
- **Purpose:** Mengurutkan produk secara relevan (`Rekomendasi Utama`, `Nama A–Z`, `Kategori/Seri`, `Terbaru`) — **dilarang** ada opsi *Harga Termurah/Termahal* karena harga material masih `null`/non-transaksional!
- **A11y:** Native `<label>` + `<select>` (`min-height: 44px`).

### 24. `ProductGallery` (`React Island — client:visible`)
- **Purpose:** Area visual kiri pada halaman detail produk: gambar utama resolusi tinggi (`1280w`/`960w`, `object-fit: contain`), strip thumbnail varian/galeri, dan tombol zoom modal aksesibel.
- **Responsive:** Di atas detail pada `< 1024px`, di kiri (`5–6 cols`) pada desktop.
- **Empty/Fallback:** Minimal 1 gambar terverifikasi dari `manifest.json`; tombol zoom mendukung `Escape`.

### 25. `ProductSpecification` (`Astro Static`)
- **Purpose:** Tabel spesifikasi teknis (`<table>` semantik — *bukan* card bento!) menampilkan Merek, Kategori, Satuan, Kode Seri, Ketebalan/Ukuran (hanya field terverifikasi), dan aplikasi ruangan.
- **A11y & Responsive:** `<th scope="row">`, dibungkus container `overflow-x: auto`; menyembunyikan baris dengan nilai `null`.

### 26. `ProductVariantSelector` (`React Island` atau `Astro Static` pills jika hanya info)
- **Purpose:** Menampilkan kode motif/variasi ukuran (mis. *3 cm / 4 cm / 5.5 cm*, *4m / 6m*, *Kode Seri*) yang terhubung dengan update label/query saat klik *Tanya Stok/Penawaran*.
- **A11y:** `role="radiogroup"` atau daftar tombol `aria-pressed`; tidak membedakan aktif hanya lewat warna (pakai border 2px + ikon cek).

### 27. `ProductInquiryCTA` (`Astro Static` / `React` sinkron varian)
- **Purpose:** Blok konversi ganda (*Dual B2C & B2B CTA*) pada halaman detail produk:
  1. **B2C:** *"Tanya Harga & Stok Motif Ini via WhatsApp"* (`6282157249454`, pre-filled nama & varian).
  2. **B2B:** *"Masukkan ke Permintaan Penawaran Proyek (RFQ)"* (`/permintaan-penawaran/?produk={slug}`).
  3. **Service Bridge:** Link ke jasa pasang relevan (`/layanan/.../`).

---

## D. CONVERSION (6 Components)

### 28. `InquiryForm` (`React Island — client:visible`)
- **Purpose:** Formulir konsultasi material / jadwal survei B2C di `/kontak/` dan blok kontak, mengirim `POST /api/inquiries`.
- **Props:** `defaultInterest?: string`, `branches: BranchSummary[]`.
- **States:** Validasi inline + `aria-describedby`, honeypot hidden, loading (`aria-busy`), success card dengan Reference ID `INQ-...`, error banner + retry + fallback WhatsApp **resmi** (`6282157249454`, memperbaiki bug dummy `6281234567890`).

### 29. `RFQWizard` (`React Island — client:load` pada `/permintaan-penawaran/`)
- **Purpose:** Formulir 5 langkah pengadaan B2B (`Perusahaan` → `Produk` → `Kuantitas & Spek` → `Pengiriman` → `Review & Submit`) mengirim `POST /api/rfq`.
- **Features:** Auto-save draft di `sessionStorage`, validasi per step, fokus berpindah ke heading step / error pertama saat pindah step.

### 30. `RFQProgress` (`React presentational` dalam `RFQWizard`)
- **Purpose:** Indikator 5 tahap langkah RFQ.
- **Responsive:** Desktop: 5 label horizontal; Mobile (`320–390px`): indikator kompak *"Langkah 2 dari 5: Kebutuhan Produk"* + progress bar horizontal agar teks 5 langkah tidak menumpuk.
- **A11y:** `<ol>` + `aria-current="step"`.

### 31. `RFQSummary` (`React presentational` dalam `RFQWizard`)
- **Purpose:** Ringkasan Step 5 sebelum submit final dengan tombol *"Ubah"* ke step masing-masing + checklist persetujuan `/kebijakan-privasi/`.

### 32. `CostCalculator` (`React Island — client:visible`)
- **Purpose:** Upgrade kalkulator existing (`/kalkulator/` & preview `/`):
  - **Tab Mode A:** *Hitung Kebutuhan Bahan Fisik* (jumlah lembar papan PVC, batang hollow galvalum, batang lis — sangat berguna untuk pembeli material eceran/tukang!).
  - **Tab Mode B:** *Simulasi Paket Terpasang PVC* (hanya menampilkan paket terkonfirmasi + disclaimer harga material standar berfluktuasi).
- **A11y Fix:** Mengganti `<div onClick>` radio pada kode lama dengan `<fieldset><legend>...</legend>` dan `<label>` asli (`44px+` touch area), fokus jelas, tombol CTA ke `/permintaan-penawaran/` & WhatsApp.

### 33. `WhatsAppCTA` (`Astro Static` + `React`)
- **Purpose:** Komponen tombol/tautan WhatsApp tunggal berbasis URL encoder terpusat (menjamin tidak pernah ada nomor dummy di komponen mana pun).

---

## E. CONTENT (9 Components)

### 34. `ArticleCard` (`Astro Static`)
- **Purpose:** Kartu artikel edukasi standar (thumbnail `16:9`, badge kategori kontras AA, estimasi baca, judul `2-3 lines`, excerpt singkat, link "Baca Panduan") — **bukan** paksaan tile bento aneh.
- **A11y:** Whole-card link pattern tanpa redundant link text; tanggal menggunakan `<time>` semantik; author/date kontras `#575E64`.

### 35. `ArticleHeader` (`Astro Static`)
- **Purpose:** Header artikel detail (`/{slug}`): Breadcrumb, Badge kategori, `<h1>` judul, Author (*Tim Teknis Griya Alfath*), estimasi baca, tombol Share (clipboard toast non-blocking, **tanpa `alert()`**), dan Featured Image `srcset` (`960w`/`1280w`) + `figcaption`.

### 36. `ArticleTOC` (`Astro Static` + native `<details>` mobile toggle)
- **Purpose:** Daftar isi interaktif berdasarkan heading `H2` artikel. Di desktop (`≥ 1024px`) tampil sticky di sidebar atau box teratas; di mobile (`< 1024px`) dapat dilipat rapi via `<details>`.

### 37. `RelatedArticles` (`Astro Static`)
- **Purpose:** Menampilkan 3 artikel terkait dari klaster/silo yang sama di akhir artikel, dipadukan dengan *Contextual Product & Service Bridge* sesuai `INTERNAL_LINKING_PLAN.md`.

### 38. `ProjectCard` (`Astro Static`)
- **Purpose:** Kartu proyek instalasi untuk `/proyek/` — menampilkan foto lapangan asli (`4:3` bersih), lokasi (Kecamatan/Kabupaten Solo Raya), jenis ruangan/bangunan, material yang dipakai (link ke `/produk/...`), tanpa teks overlay menutup foto!

### 39. `GalleryGrid` (`Astro Static` / `React Island` filter di `/galeri/`)
- **Purpose:** Grid media aktivitas operasional (Gudang & Stok, Armada & Pengiriman, Aktivitas Lapangan, Showroom & Tim) dengan filter kategori dan dukungan item foto/video (saat tersedia).

### 40. `GalleryLightbox` (`React Island` dalam `/galeri/` & `ProductGallery`)
- **Purpose:** Modal pratinjau resolusi penuh (`1280w`/`full`) saat foto/video di `/galeri/` diklik.
- **A11y:** `role="dialog" aria-modal="true"`, **focus trap**, tombol Tutup/Prev/Next minimal `44×44px`, navigasi panah kiri/kanan keyboard, tombol `Escape`, serta caption deskriptif terlihat.

### 41. `BranchCard` (`Astro Static`)
- **Purpose:** Kartu Bento ringkas cabang di halaman `/cabang/` dan beranda (Nama Cabang, Status Terverifikasi, Alamat, Jam Operasional, Tombol Detail & Google Maps).
- **Integrity Rule:** Hanya merender data cabang terverifikasi (`Delanggu HQ`); cabang berstatus pending menampilkan `[PENDING CONFIRMATION]` pada wireframe/tidak dipublikasikan sembarangan sebelum dikonfirmasi.

### 42. `BranchInformation` (`Astro Static`)
- **Purpose:** Detail lengkap pada `/cabang/[slug]/`: alamat lengkap, koordinat/link Google Maps, nomor kontak cabang, jam buka, layanan tersedia (*Ambil Material di Gudang*, *Showroom Sampel*, *Konsultasi Proyek*), area cakupan terdekat, dan foto lokasi.

---

## F. SYSTEM & ADMIN (5 Components)

### 43. `LoadingState` (`React UI`)
- **Purpose:** Skeleton card shimmer (mematuhi `prefers-reduced-motion` → jadi blok solid tenang tanpa animasi kedip) dan spinner inline tombol (`role="status" aria-busy="true"`).

### 44. `EmptyState` (`Astro` / `React UI`)
- **Purpose:** Tampilan ramah ketika pencarian produk, filter galeri, filter blog, atau tabel admin tidak menemukan data — dilengkapi ikon netral, penjelasan singkat, dan tombol aksi pemulihan (*Reset Semua Filter* / *Hubungi Admin untuk Cek Katalog*).

### 45. `ErrorState` (`React UI`)
- **Purpose:** Penanganan kegagalan fetch API pada form Inquiry, RFQ, atau Dashboard (`role="alert"`), menjelaskan kegagalan dalam bahasa Indonesia sopan tanpa stack trace, mempertahankan input pengguna, serta menyediakan tombol *Coba Lagi* dan fallback kontak resmi.

### 46. `NotFoundState` (`Astro Static` — `404.astro`)
- **Purpose:** Halaman HTTP `404` ramah pengguna dengan tautan cepat ke `/produk/`, `/layanan/`, `/blog/`, `/kalkulator/`, dan `/permintaan-penawaran/`.

### 47. `ConfirmationDialog` (`React UI` — untuk Admin & Discard Draft)
- **Purpose:** Dialog konfirmasi untuk tindakan penting (mis. ubah status lead menjadi `SPAM`, logout, atau reset draft RFQ).
- **A11y:** `<dialog>` native / `role="alertdialog" aria-modal="true"`, focus trap, `Escape` = batal, tombol aksi kontras jelas.

*(Total: **47 spesifikasi komponen** — mencakup seluruh 45 komponen yang diminta plus kelengkapan sub-sistem)*
