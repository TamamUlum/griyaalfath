import fs from 'fs';
import path from 'path';

const articlesDir = path.resolve('Artikel & Panduan');
const jsonFiles = fs.readdirSync(articlesDir)
  .filter((f) => f.startsWith('article-') && f.endsWith('.json'))
  .sort((a, b) => parseInt(a.replace('article-', ''), 10) - parseInt(b.replace('article-', ''), 10));

let md = '# INDEKS LENGKAP 100 ARTIKEL SEO & PANDUAN EDUKASI\n';
md += '### Website: Plafon PVC Solo (Griya Alfath Group — plafonpvcsolo.com)\n\n';
md += '> Dokumen ini mencatat seluruh 100 artikel yang telah selesai diproduksi, divalidasi (750 - 1.500 kata), bebas halusinasi, dan siap terbit pada CMS/Website.\n\n';
md += '| No | Judul Artikel | Cluster | Keyword Utama | Intent | Kata | File Markdown |\n';
md += '|---|---|---|---|---|---|---|\n';

jsonFiles.forEach((f) => {
  const data = JSON.parse(fs.readFileSync(path.join(articlesDir, f), 'utf-8'));
  const mdFile = `${String(data.no).padStart(2, '0')}-${data.slug}.md`;
  md += `| ${data.no} | ${data.title} | ${data.category || data.cluster} | ${data.primaryKeyword} | ${data.searchIntent} | ${data.wordCount} | [${mdFile}](${mdFile}) |\n`;
});

fs.writeFileSync(path.join(articlesDir, 'INDEX_100_ARTIKEL.md'), md, 'utf-8');
console.log(`INDEX_100_ARTIKEL.md berhasil dibuat di ${articlesDir} (${jsonFiles.length} artikel terdata)!`);
