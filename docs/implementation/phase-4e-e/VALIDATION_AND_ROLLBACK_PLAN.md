# VALIDATION & ROLLBACK PLAN — PHASE 4E-E

---

## 1. Strategi Validasi Pasca-Implementasi (Phase 4E-E Gate 2)

Setiap perubahan pada Phase 4E-E Gate 2 wajib lolos seluruh gerbang verifikasi berikut sebelum dinyatakan selesai:

| Kategori Uji | Alat / Perintah / Metode | Kriteria Lulus (PASS Gate) |
| :--- | :--- | :--- |
| **1. Static Type & Astro Check** | `npm run astro:check` | Exit code `0`; `0 errors`, `0 warnings`, `0 hints`. |
| **2. Production Builds** | `npm run astro:build` & `npm run build` | Kedua build (`dist-astro/` & `dist/`) exit code `0`; seluruh `9` halaman statis Astro tetap terbentuk, `dist/` legacy tetap utuh (`public/sitemap.xml` & `public/robots.txt` tidak berubah di `dist/`). |
| **3. Sitemap & Robots (`dist-astro/`)** | Inspeksi XML + script validasi | `dist-astro/sitemap.xml` berisi tepat **9 URL** kanonis `https://griyaalfath.com/...`, **0** URL `gypsum`, **0** halaman dengan `<meta name="robots" content="noindex">`, **0** `plafonpvcsolo.com`. `dist-astro/robots.txt` menunjuk ke `https://griyaalfath.com/sitemap.xml`. |
| **4. Uji Simulasi `noindex` Filter (`FINDING-03`)** | Unit test fungsi filter atau verifikasi logika XML hook terhadap sampel HTML mengandung `noindex` | Membuktikan fungsi `syncDistAstroSitemap()` secara deterministik mengecualikan rute mana pun yang HTML-nya mengandung `<meta name="robots" content="...noindex...">` tanpa meninggalkan sisa file uji di workspace. |
| **5. Uji Live `astro dev` (`FINDING-02`)** | Spawn sementara `npx astro dev`, fetch `GET /sitemap.xml` & `GET /robots.txt`, lalu hentikan proses | Keduanya mengembalikan **HTTP 200** dengan domain `https://griyaalfath.com` (tidak lagi melayani `plafonpvcsolo.com` dari `public/`). |
| **6. Metadata & Canonical Integrity** | Script parser DOM seluruh 9 file `dist-astro/**/index.html` | `9/9` `<title>` unik (`<= 65` char target); `9/9` `description` unik (`<= 160` char target); `canonical === og:url`; `<h1>` tepat 1 per halaman; `0` kemunculan `plafonpvcsolo.com`. |
| **7. Structured Data (JSON-LD)** | Parser JSON strict + assertion semantik per halaman | Lolos `JSON.parse`; **exact 1** node `Organization` (`#organization`) dan `WebSite` (`#website`) di seluruh 9 halaman; `CollectionPage.mainEntity` menunjuk ke `#categories`/`#items`; `ItemList` `/produk/` konsisten 7 URL aktif; `FAQPage` cocok 1:1 dengan `<details>`; **0** `Offer`, `price`, `InStock`, `AggregateRating`, `Review`. |
| **8. Product Data Conflict Integrity** | Inspeksi `categoryExpansionData.ts` & `productEvidence.ts` + render HTML `/produk/wall-panel/` & `/produk/wpc/` | Atribut `0,9 mm` (Wallboard) dan `2,2 cm` vs `21 mm` (WPC WP160) bertanda `partial` / catatan kehati-hatian; `Cutting Board PVC`, `AF/IF/IKP`, `Gypsum` terdata jujur di registry tanpa detail fiktif. |
| **9. Regression Preview, Express & A11y** | `Express /api/health` HTTP 200, HTTP 200 semua `9` URL pada `astro preview`, serta smoke check Playwright / Axe-Core bila ada perubahan markup/UI atau verifikasi nol regresi visual/console. | Exit code `0`, `0` console/page errors, `0` broken links, `0` regressions. |

---

## 2. Strategi Rollback & Pemulihan Non-Destruktif

Karena Git Checkpoint Phase 4E-D sudah diamankan di **`master @ 3f4b283`**, pemulihan berlangsung bersih dan aman tanpa menyentuh snapshot atau Vite legacy:

1. **Baseline Aman Saat Ini:**
   - Git commit `3f4b283168bbbbac6ac8f31e0f0a9fd2204072c2` (`master`) menyimpan kondisi Phase 4A–4E-D yang terverifikasi.
   - Backup penuh pra-Phase 4A tetap tersedia di `E:\Alfath Plafon PVC Solo\Draft Web\Website-backup-phase4a-20261203`.
2. **Rollback Terbatas Jika Terjadi Regresi di Phase 4E-E Gate 2:**
   - Jangan gunakan `git clean` atau `git reset --hard` secara membabi buta bila ada berkas dokumentasi baru yang perlu dipertahankan.
   - Lakukan review `git diff --name-status` terhadap daftar file di `PROPOSED_FILE_CHANGE_LIST.md`.
   - Jika satu komponen (misalnya middleware dev pada `astro.config.mjs` atau skema `BaseLayout.astro`) memicu error build/preview, kembalikan perubahan spesifik pada berkas terkait secara terkendali atau dengan persetujuan eksplisit pengguna sebelum menjalankan perintah restore Git apa pun.
3. **Strict Git Discipline:**
   - Gate 1 & Gate 2 tidak melakukan commit otomatis; seluruh perubahan Phase 4E-E baru di-commit setelah verifikasi lulus dan mendapat persetujuan checkpoint terpisah dari pengguna.
