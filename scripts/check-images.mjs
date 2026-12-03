import fs from 'fs';
import path from 'path';

const publicDir = path.resolve('public');
const referenced = new Set();
const fileSources = {};

function scanFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  // Match both /assets/images/... and assets/images/...
  const matches = content.match(/\/?assets\/images\/[^\s"'`,>)]+/g);
  if (matches) {
    for (let m of matches) {
      // Clean up any trailing quotes, parens or query params
      m = m.replace(/[?#].*$/, '').replace(/["')]$/, '');
      if (!m.startsWith('/')) m = '/' + m;
      referenced.add(m);
      if (!fileSources[m]) fileSources[m] = [];
      fileSources[m].push(path.relative(process.cwd(), filePath));
    }
  }
}

function walkDir(dir, exts) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== 'dist' && entry.name !== '.git') {
        walkDir(full, exts);
      }
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      scanFile(full);
    }
  }
}

// Scan files
scanFile(path.resolve('index.html'));
scanFile(path.resolve('blog-page/index.html'));
walkDir(path.resolve('src'), ['.jsx', '.js', '.css']);
walkDir(path.resolve('scripts'), ['.mjs', '.js']);

console.log(`\n========================================`);
console.log(`=== AUDIT MENYELURUH GAMBAR ASSETS ===`);
console.log(`========================================`);

const allRefs = Array.from(referenced).sort();
console.log(`Total unik URL gambar direferensikan: ${allRefs.length}`);

const missing = [];
const existing = [];

for (const url of allRefs) {
  // Normalize path relative to public dir
  const cleanPath = url.startsWith('/') ? url.slice(1) : url;
  const diskPath = path.join(publicDir, cleanPath);
  const exists = fs.existsSync(diskPath);
  if (!exists) {
    missing.push({
      url,
      sources: fileSources[url] ? Array.from(new Set(fileSources[url])).join(', ') : 'unknown'
    });
  } else {
    existing.push(url);
  }
}

console.log(`Status Gambar Ditemukan: ${existing.length}`);
console.log(`Status Gambar MISSING (404): ${missing.length}`);

if (missing.length > 0) {
  console.log('\n[PERINGATAN] DAFTAR GAMBAR TIDAK DITEMUKAN PADA DISK:');
  console.table(missing);
} else {
  console.log('\n[SUKSES] SEMUA GAMBAR YANG DIREFERENSIKAN 100% ADA DI DISK!');
}
