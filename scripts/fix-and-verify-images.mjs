import fs from 'fs';
import path from 'path';

const publicDir = path.resolve('public');
const portfolioDir = path.join(publicDir, 'assets/images/portfolio');

// Salin semua varian ukuran plafon-pvc-solo-plafon-pvc-112-* menjadi plafon-pvc-solo-pemasangan-112-*
const suffixes = ['640w.webp', '960w.webp', '1280w.webp', '1920w.webp', 'full.webp'];
for (const s of suffixes) {
  const src = path.join(portfolioDir, `plafon-pvc-solo-plafon-pvc-112-${s}`);
  const dst = path.join(portfolioDir, `plafon-pvc-solo-pemasangan-112-${s}`);
  if (fs.existsSync(src) && !fs.existsSync(dst)) {
    fs.copyFileSync(src, dst);
    console.log(`Copied: ${src} -> ${dst}`);
  }
}

// Periksa semua komponen src/components/*.jsx dan file HTML
const filesToScan = [
  path.resolve('index.html'),
  path.resolve('blog-page/index.html'),
  path.resolve('src/data/blogData.js'),
];

const compDir = path.resolve('src/components');
for (const f of fs.readdirSync(compDir)) {
  if (f.endsWith('.jsx')) filesToScan.push(path.join(compDir, f));
}

let totalChecked = 0;
let missingCount = 0;

console.log('\n--- HASIL AUDIT SETIAP REFERENSI GAMBAR ---');
for (const file of filesToScan) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/\/assets\/images\/[a-zA-Z0-9_\-\.\/]+/g) || [];
  const uniqueMatches = [...new Set(matches)];
  for (const m of uniqueMatches) {
    totalChecked++;
    const diskPath = path.join(publicDir, m.slice(1));
    const ok = fs.existsSync(diskPath);
    if (!ok) {
      missingCount++;
      console.log(`[MISSING] ${path.basename(file)} -> ${m}`);
    } else {
      console.log(`[OK] ${path.basename(file)} -> ${m}`);
    }
  }
}

console.log(`\nTotal checked: ${totalChecked}, Missing: ${missingCount}`);
