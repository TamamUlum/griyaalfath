/**
 * Plafon PVC Solo (Unit Griya Alfath)
 * Script Pemrosesan & Optimasi Aset Gambar Web
 *
 * Fungsi utama:
 *   1. Memindai folder aset sumber secara rekursif
 *   2. Mengecualikan foto sensitif (screenshot m-banking, catatan tulisan tangan, buku kas, formulir)
 *      sesuai Instruksi Wajib #5, menyimpannya hanya sebagai referensi internal
 *   3. Menghindari duplikasi gambar identik antar-folder
 *   4. Mengkategorikan aset secara semantik: hero, portfolio, catalog, company
 *   5. Mengonversi ke format WebP terkompresi berkualitas tinggi (kualitas 75)
 *   6. Menghasilkan varian responsif: 640w, 960w, 1280w, 1920w, dan full-resolution
 *   7. Menerapkan penamaan SEO-friendly berbasis kata kunci lokal Solo Raya
 *   8. Menghasilkan manifest.json untuk konsumsi antarmuka frontend
 */

import { readdir, stat, mkdir, writeFile, readFile } from 'node:fs/promises';
import { join, extname, basename, relative, sep } from 'node:path';
import { existsSync } from 'node:fs';

// Inisialisasi sharp untuk pemrosesan gambar
let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.error('❌ Modul sharp belum terinstall. Jalankan: npm install sharp');
  process.exit(1);
}

// ─────────────────────────────────────────────────────────────
// KONFIGURASI PROYEK
// ─────────────────────────────────────────────────────────────

const SOURCE_ROOT = 'D:\\Downloads\\Alfath Plafon PVC Solo';
const PROJECT_ROOT = join(SOURCE_ROOT, 'Website');
const OUTPUT_DIR = join(PROJECT_ROOT, 'public', 'assets', 'images');
const MANIFEST_PATH = join(PROJECT_ROOT, 'public', 'assets', 'manifest.json');
const EXCLUDED_LOG_PATH = join(PROJECT_ROOT, 'docs', 'excluded-reference-assets.json');

// Breakpoint responsif (lebar dalam pixel)
const RESPONSIVE_WIDTHS = [640, 960, 1280, 1920];

// Opsi kompresi WebP (efisien & tajam)
const WEBP_OPTIONS = {
  quality: 75,
  effort: 6,
  smartSubsample: true,
  nearLossless: false,
};

// Format gambar yang didukung
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.bmp', '.tiff', '.webp']);
const WEBP_EXTENSION = '.webp';

// ─────────────────────────────────────────────────────────────
// DAFTAR PENGECUALIAN ASET SENSITIF (Instruksi Wajib #5)
// ─────────────────────────────────────────────────────────────
// File-file ini adalah catatan tulisan tangan, struk transfer m-banking,
// buku kas internal, atau formulir yang mengandung info privat.
// Hanya disimpan sebagai referensi internal dan TIDAK diunggah ke website.
const EXCLUDED_SENSITIVE_FILES = new Map([
  ['IMG20250830154040.jpg', 'Catatan tulisan tangan rincian order & bahan pelanggan'],
  ['IMG20251008162013.jpg', 'Catatan order tulisan tangan bertanda tangan & stempel Griya Alfath'],
  ['IMG20251009111129.jpg', 'Formulir pendaftaran offline Kodim Klaten Run'],
  ['IMG20251011130515.jpg', 'Tangkapan layar m-banking BCA bukti transfer Rp 2.300.000 ke Sugiarto'],
  ['IMG20251105143650.jpg', 'Catatan tulisan tangan rincian perhitungan biaya Proyek Palur'],
  ['IMG20251105143804.jpg', 'Catatan tulisan tangan rincian biaya Proyek Palur (sudut lain)'],
  ['IMG20251120155159.jpg', 'Catatan order bahan Canal & Reng Kencana berstempel Griya Alfath'],
  ['IMG20251204150629.jpg', 'Catatan tulisan tangan pemesanan Lis WL 1003-1'],
  ['IMG20251204154418.jpg', 'Catatan tulisan tangan Lis WL 1003-1 & XD 9078-2'],
  ['IMG20251216121501.jpg', 'Tangkapan layar SeaBank bukti transfer Rp 9.900.000 ke Sugiarto'],
  ['IMG20260105085354.jpg', 'Tangkapan layar m-banking BRI bukti transfer Rp 513.000 ke Sugiarto'],
  ['IMG20260213152922.jpg', 'Catatan tulisan tangan order panel XK 7039-A-189'],
  ['IMG20260305155046.jpg', 'Buku kas & catatan arus kas keuangan internal Griya Alfath (hal 1)'],
  ['IMG20260305155054.jpg', 'Buku kas rincian order pelanggan & hutang/piutang internal (hal 2)'],
  ['IMG20260305155059.jpg', 'Buku kas & saldo keuangan internal Griya Alfath (hal 3)'],
  ['IMG20260305155102.jpg', 'Buku kas & saldo keuangan internal Griya Alfath (hal 4)'],
  ['IMG20260305155107.jpg', 'Buku kas & saldo keuangan internal Griya Alfath (hal 5)'],
  ['IMG20260305155110.jpg', 'Buku kas & saldo keuangan internal Griya Alfath (hal 6)'],
  ['IMG20260305155114.jpg', 'Buku kas & saldo keuangan internal Griya Alfath (hal 7)'],
]);

// Pola kata kunci nama file yang otomatis dikecualikan
const SENSITIVE_FILENAME_REGEX = /(?:screenshot|screen-shot|rekening|bukti.*transfer|struk|nota|kwitansi|kas-masuk|buku.*kas)/i;

// ─────────────────────────────────────────────────────────────
// PEMETAAN FOLDER DAN KATEGORISASI SEMANTIK
// ─────────────────────────────────────────────────────────────

const CATEGORY_MAP = {
  'Alfath Foto':                      'portfolio',
  'Foto Griya Alfath Plafon PVC Solo': 'portfolio',
  'New folder':                       'portfolio',
  'Bahan':                            'materials',
  'Catalog':                          'catalog',
  'Alderon':                          'products',
  'Gambar AI':                        'hero',
  'Convert Media Griya Alfath':       'hero',
  'Katalog JANUR Lis Molding':        'catalog',
  'Katalog JANUR WPC':                'catalog',
  'Converted':                        'catalog',
  'Stock Video Plafon':               'skip',
  'Suno':                             'skip',
  'LP':                               'skip',
  'Griya Alfath':                     'skip',
  'Video':                            'skip',
  'Katalog PDF':                      'skip',
  'Web':                              'skip',
};

// Deteksi subkategori berdasarkan kata kunci konten
const FILENAME_CATEGORIES = [
  { pattern: /pemasangan|pasang/i,    subcategory: 'pemasangan' },
  { pattern: /plafon.*pvc/i,          subcategory: 'plafon-pvc' },
  { pattern: /kitchen|dapur/i,        subcategory: 'kitchen-set' },
  { pattern: /gypsum/i,               subcategory: 'gypsum' },
  { pattern: /baja.*ringan|truss/i,   subcategory: 'baja-ringan' },
  { pattern: /interior/i,             subcategory: 'interior' },
  { pattern: /wall.*panel|wpc/i,      subcategory: 'wall-panel' },
  { pattern: /molding|moulding|lis/i, subcategory: 'lis-molding' },
  { pattern: /katalog|catalog/i,      subcategory: 'katalog' },
  { pattern: /atap|alderon/i,         subcategory: 'atap-alderon' },
  { pattern: /hollow|kisi/i,          subcategory: 'hollow' },
  { pattern: /drop.*ceiling/i,        subcategory: 'drop-ceiling' },
];

/** Memindai seluruh berkas dalam folder secara rekursif */
async function walkDir(dir, fileList = []) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return fileList;
  }
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'Website' && entry.name !== 'node_modules' && entry.name !== '.git') {
        await walkDir(fullPath, fileList);
      }
    } else if (entry.isFile()) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

/** Tentukan kategori gambar dengan prioritas spesifik */
function categorizeFile(filePath) {
  const fileName = basename(filePath);
  const relPath = relative(SOURCE_ROOT, filePath);
  const parts = relPath.split(sep);

  // Cek apakah berkas merupakan foto sensitif
  if (EXCLUDED_SENSITIVE_FILES.has(fileName) || SENSITIVE_FILENAME_REGEX.test(fileName)) {
    return 'sensitive-excluded';
  }

  // Cek file logo / branding / profil perusahaan
  if (/logo/i.test(fileName)) return 'company';
  if (/family gathering|ready to work|img_5114/i.test(fileName)) return 'company';

  // Sampel swatch lis & wall panel (WL Series & PM Series)
  if (/^(?:wl\s*\d+|pm\s*\d+|4 cm series|6 cm series)/i.test(fileName)) {
    return 'catalog';
  }

  // Telusuri segmen path dari yang terdalam ke luar
  let result = 'portfolio';
  for (const part of parts) {
    const mapped = CATEGORY_MAP[part];
    if (mapped === 'skip') return null;
    if (mapped) result = mapped;
  }

  return result;
}

/** Deteksi subkategori untuk penamaan SEO */
function detectSubcategory(filename) {
  for (const { pattern, subcategory } of FILENAME_CATEGORIES) {
    if (pattern.test(filename)) return subcategory;
  }
  return 'pemasangan';
}

/**
 * Buat nama file ramah SEO sesuai kaidah penelusuran lokal Solo Raya
 * Contoh: "plafon-pvc-solo-pemasangan-001.webp"
 */
function generateSeoFilename(category, subcategory, index) {
  const SEO_PREFIXES = {
    'portfolio': 'plafon-pvc-solo',
    'catalog':   'katalog-plafon-pvc',
    'hero':      'plafon-pvc-interior',
    'company':   'griya-alfath-profil',
    'materials': 'material-plafon-pvc',
    'products':  'produk-plafon-pvc',
  };

  const prefix = SEO_PREFIXES[category] || 'plafon-pvc-solo';
  const sub = subcategory && subcategory !== prefix ? `-${subcategory}` : '';
  const idx = String(index).padStart(3, '0');

  return `${prefix}${sub}-${idx}`;
}

/** Pastikan direktori tujuan tersedia */
async function ensureDirectory(dir) {
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
}

/** Mengambil dimensi gambar asli */
async function readDimensions(filePath) {
  try {
    const meta = await sharp(filePath).metadata();
    return { width: meta.width, height: meta.height };
  } catch {
    return { width: 0, height: 0 };
  }
}

/** Memproses satu berkas gambar ke WebP multi-responsif */
async function convertImage(filePath, category, index) {
  const name = basename(filePath, extname(filePath));
  const subcategory = detectSubcategory(name);
  const baseName = generateSeoFilename(category, subcategory, index);

  const targetCategoryDir = join(OUTPUT_DIR, category);
  await ensureDirectory(targetCategoryDir);

  const { width: origWidth, height: origHeight } = await readDimensions(filePath);
  if (!origWidth || !origHeight) {
    return null;
  }

  const aspectRatio = origHeight / origWidth;
  const variants = [];

  // Varian responsif
  for (const w of RESPONSIVE_WIDTHS) {
    if (w > origWidth * 1.15) continue; // Jangan upscale

    const h = Math.round(w * aspectRatio);
    const variantName = `${baseName}-${w}w.webp`;
    const variantPath = join(targetCategoryDir, variantName);
    const publicPath = `/assets/images/${category}/${variantName}`;

    try {
      await sharp(filePath)
        .resize(w, h, { fit: 'inside', withoutEnlargement: true })
        .webp(WEBP_OPTIONS)
        .toFile(variantPath);

      const s = await stat(variantPath);
      variants.push({
        width: w,
        height: h,
        path: publicPath,
        sizeKB: Math.round((s.size / 1024) * 10) / 10,
      });
    } catch (err) {
      console.warn(`  ⚠️  Gagal membuat varian ${w}w untuk ${basename(filePath)}:`, err.message);
    }
  }

  // Varian resolusi penuh
  const fullName = `${baseName}-full.webp`;
  const fullPath = join(targetCategoryDir, fullName);
  const fullPublicPath = `/assets/images/${category}/${fullName}`;

  try {
    await sharp(filePath)
      .webp(WEBP_OPTIONS)
      .toFile(fullPath);

    const s = await stat(fullPath);
    variants.push({
      width: origWidth,
      height: origHeight,
      path: fullPublicPath,
      sizeKB: Math.round((s.size / 1024) * 10) / 10,
      isFull: true,
    });
  } catch (err) {
    console.warn(`  ⚠️  Gagal membuat full-res untuk ${basename(filePath)}:`, err.message);
  }

  if (variants.length === 0) return null;

  const srcset = variants
    .filter((v) => !v.isFull)
    .map((v) => `${v.path} ${v.width}w`)
    .join(', ');

  return {
    id: baseName,
    originalName: basename(filePath),
    category,
    subcategory,
    originalWidth: origWidth,
    originalHeight: origHeight,
    aspectRatio: Math.round((origWidth / origHeight) * 100) / 100,
    variants,
    srcset,
    defaultSrc: variants.find((v) => v.isFull)?.path || variants[variants.length - 1]?.path,
    thumbnail: variants[0]?.path || fullPublicPath,
  };
}

// ─────────────────────────────────────────────────────────────
// PROSES UTAMA
// ─────────────────────────────────────────────────────────────

async function main() {
  console.log('════════════════════════════════════════════════════════════════');
  console.log('  Plafon PVC Solo — Pemrosesan & Optimasi Aset Gambar');
  console.log('  (Mematuhi 5 Instruksi Wajib Pengguna)');
  console.log('════════════════════════════════════════════════════════════════\n');

  await ensureDirectory(OUTPUT_DIR);
  await ensureDirectory(join(PROJECT_ROOT, 'docs'));

  console.log('📂 Memindai berkas sumber...');
  const allFiles = await walkDir(SOURCE_ROOT);
  console.log(`   Ditemukan ${allFiles.length} berkas total di folder sumber.\n`);

  const imageCandidates = [];
  const excludedSensitive = [];
  const seenFilenames = new Set();

  for (const f of allFiles) {
    const ext = extname(f).toLowerCase();
    if (!IMAGE_EXTENSIONS.has(ext)) continue;

    const fileName = basename(f);

    // Cek apakah berkas masuk dalam daftar eksklusi sensitif
    const category = categorizeFile(f);

    if (category === 'sensitive-excluded') {
      const reason = EXCLUDED_SENSITIVE_FILES.get(fileName) || 'Tangkapan layar / berkas sensitif';
      excludedSensitive.push({
        fileName,
        path: relative(SOURCE_ROOT, f),
        reason,
        status: 'dikecualikan_sebagai_referensi_internal',
      });
      continue;
    }

    if (!category) continue; // Skip folders (video, audio, PDF)

    // Deduplikasi berkas identik berdasarkan nama berkas
    if (seenFilenames.has(fileName)) continue;
    seenFilenames.add(fileName);

    imageCandidates.push({ filePath: f, category, fileName });
  }

  // Simpan catatan berkas sensitif yang dikecualikan (Instruksi Wajib #5)
  await writeFile(
    EXCLUDED_LOG_PATH,
    JSON.stringify(
      {
        keterangan: 'Daftar berkas sensitif yang dikecualikan dari publikasi website sesuai Instruksi Wajib #5.',
        kebijakan: 'Hanya boleh digunakan sebagai referensi internal dan TIDAK boleh diunggah ke website publik.',
        waktuPembaruan: new Date().toISOString(),
        totalDikecualikan: excludedSensitive.length,
        daftarBerkas: excludedSensitive,
      },
      null,
      2
    ),
    'utf-8'
  );

  console.log(`🛡️  ${excludedSensitive.length} berkas sensitif berhasil dikecualikan.`);
  console.log(`   Tercatat di: ${EXCLUDED_LOG_PATH}\n`);

  // Kelompokkan kandidat gambar berdasarkan kategori
  const grouped = {};
  for (const item of imageCandidates) {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item.filePath);
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    sourceDir: SOURCE_ROOT,
    webpQuality: WEBP_OPTIONS.quality,
    responsiveWidths: RESPONSIVE_WIDTHS,
    totalImages: 0,
    totalVariants: 0,
    categories: {},
    images: [],
  };

  let globalIndex = 0;
  let totalOriginalKB = 0;
  let totalOutputKB = 0;

  // Batas kuota per kategori agar efisien & representatif
  const LIMITS = {
    hero: 35,
    portfolio: 45,
    catalog: 45,
    company: 15,
    materials: 20,
    products: 20,
  };

  for (const [cat, files] of Object.entries(grouped).sort()) {
    console.log(`\n── KATEGORI: ${cat.toUpperCase()} (${files.length} kandidat) ──`);
    manifest.categories[cat] = { count: 0, images: [] };

    let selectedFiles = files;
    const maxLimit = LIMITS[cat] || 35;

    if (files.length > maxLimit) {
      // Prioritaskan gambar dengan resolusi & ukuran yang representatif
      const filesWithStat = await Promise.all(
        files.map(async (f) => {
          try {
            const s = await stat(f);
            return { filePath: f, size: s.size };
          } catch {
            return { filePath: f, size: 0 };
          }
        })
      );

      // Urutkan dari ukuran terbesar yang wajar
      filesWithStat.sort((a, b) => b.size - a.size);
      selectedFiles = filesWithStat.slice(0, maxLimit).map((i) => i.filePath);
      console.log(`   📌 Memilih ${selectedFiles.length} foto terbaik.`);
    }

    for (const filePath of selectedFiles) {
      globalIndex++;
      try {
        const s = await stat(filePath);
        totalOriginalKB += s.size / 1024;
      } catch {}

      process.stdout.write(`   [${String(globalIndex).padStart(3, '0')}] ${basename(filePath).substring(0, 45).padEnd(48)} `);

      const entry = await convertImage(filePath, cat, globalIndex);
      if (entry) {
        manifest.images.push(entry);
        manifest.categories[cat].count++;
        manifest.categories[cat].images.push(entry.id);
        manifest.totalImages++;

        const variantKB = entry.variants.reduce((sum, v) => sum + v.sizeKB, 0);
        totalOutputKB += variantKB;
        manifest.totalVariants += entry.variants.length;

        console.log(`✅ ${entry.variants.length} varian (${Math.round(variantKB)} KB)`);
      } else {
        console.log('⏭️ dilewati');
      }
    }
  }

  // Tulis file manifest.json
  await writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf-8');

  console.log('\n════════════════════════════════════════════════════════════════');
  console.log('  ✅ Pemrosesan Aset Gambar Selesai');
  console.log('════════════════════════════════════════════════════════════════');
  console.log(`  📸 Total Gambar Terproses : ${manifest.totalImages}`);
  console.log(`  🔄 Total Varian WebP      : ${manifest.totalVariants}`);
  console.log(`  🛡️  Berkas Sensitif Dicegah: ${excludedSensitive.length}`);
  console.log(`  📊 Ukuran Asli            : ${Math.round(totalOriginalKB / 1024)} MB`);
  console.log(`  📊 Ukuran Optimasi        : ${Math.round(totalOutputKB / 1024)} MB`);
  console.log(`  💾 Penghematan Bandwidth  : ${Math.round((1 - totalOutputKB / totalOriginalKB) * 100)}%`);
  console.log(`  📋 File Manifest          : ${MANIFEST_PATH}`);
  console.log('════════════════════════════════════════════════════════════════\n');
}

main().catch((err) => {
  console.error('❌ Terjadi kesalahan fatal:', err);
  process.exit(1);
});
