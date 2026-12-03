import fs from 'fs';
import path from 'path';

const raw = fs.readFileSync('content/topical-map.json', 'utf8');
const articles = JSON.parse(raw);

let md = '# TOPICAL MAP: 100 ARTIKEL SEO PLAFONPVCSOLO.COM (GRIYA ALFATH)\n\n';
md += 'Dokumen ini merupakan arsitektur konten resmi (*Source of Truth*) 100 artikel SEO untuk membangun **Topical Authority**, mematuhi **Anti-Hallucination Policy**, mencegah kanibalisasi kata kunci, dan membangun ekosistem internal linking yang kokoh.\n\n';
md += '## RINGKASAN DISTRIBUSI KLASTER\n\n';
md += '| No | Nama Klaster | Jumlah Artikel | Fokus Utama |\n';
md += '| :--- | :--- | :--- | :--- |\n';
md += '| 1 | **Cluster A — Plafon PVC Fundamental** | 20 Artikel | Definisi, sains material, kelebihan/kekurangan, komparasi dasar, dan pemilihan motif |\n';
md += '| 2 | **Cluster B — Plafon PVC Installation & Technical** | 20 Artikel | SOP pengukuran, rangka hollow galvalum, pemotongan miter, drop ceiling, dan finishing |\n';
md += '| 3 | **Cluster C — Plafon PVC Design & Application** | 15 Artikel | Ruang tamu, kamar tidur, dapur, teras, mushola, void, ruko komersial, dan kantor |\n';
md += '| 4 | **Cluster D — Plafon PVC Maintenance & Problems** | 15 Artikel | Pembersihan, noda minyak, sambungan renggang, melengkung, bocoran genteng, dan servis |\n';
md += '| 5 | **Cluster E — Plafon PVC Local / Solo Raya** | 10 Artikel | Surakarta, Klaten, Sukoharjo, Karanganyar, Boyolali, Wonogiri, Sragen, Delanggu, dan Kartasura |\n';
md += '| 6 | **Cluster F — Gypsum** | 7 Artikel | Papan moisture resistant, teknik kompon 3 lapis, fiber tape, cat sealer, dan servis |\n';
md += '| 7 | **Cluster G — Kitchen Set & Interior** | 7 Artikel | Kitchen set aluminium/ACP, elevasi plafon, ducting cooker hood, task lighting, dan wall moulding |\n';
md += '| 8 | **Cluster H — Rangka Baja Ringan** | 6 Artikel | Standar Canal C, lapisan Zincalume AZ, jarak kuda-kuda penutup genteng, dan kaitan dengan plafon |\n';
md += '| | **TOTAL KESELURUHAN** | **100 Artikel** | **Topical Authority Lengkap** |\n\n---\n\n';

let currentCluster = '';
articles.forEach((a) => {
  if (a.cluster !== currentCluster) {
    currentCluster = a.cluster;
    md += `\n## ${currentCluster.toUpperCase()}\n\n`;
  }
  md += `### Artikel #${a.no}: ${a.title}\n`;
  md += `- **Slug**: \`${a.slug}\`\n`;
  md += `- **Cluster**: ${a.cluster}\n`;
  md += `- **Kategori**: ${a.category}\n`;
  md += `- **Search Intent**: ${a.searchIntent}\n`;
  md += `- **Primary Keyword**: \`${a.primaryKeyword}\`\n`;
  md += `- **Secondary Keywords**: ${a.secondaryKeywords.map((k) => '`' + k + '`').join(', ')}\n`;
  md += `- **Peran**: **${a.role}**\n`;
  md += `- **Parent Article**: ${a.parentArticle ? '`' + a.parentArticle + '`' : '*(None - Pillar Root)*'}\n`;
  md += `- **Rencana Internal Links**: ${a.plannedInternalLinks.map((l) => '`' + l + '`').join(', ')}\n`;
  md += `- **Geotarget**: **${a.isLocal}**\n`;
  md += `- **Alasan Dimasukkan**: ${a.reason}\n`;
  md += `- **Mitigasi Risiko Kanibalisasi**: ${a.cannibalizationRisk}\n\n`;
});

const outputPath = path.resolve('docs/100-SEO-ARTICLES-TOPICAL-MAP.md');
fs.writeFileSync(outputPath, md, 'utf8');
console.log(`Berhasil membuat ${outputPath}`);
