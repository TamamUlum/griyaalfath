import fs from 'fs';
import path from 'path';

console.log('=== MEMULAI KOMPILASI 100 ARTIKEL KE src/data/blogData.js ===');

const articlesDir = path.resolve('content/articles');
const files = fs.readdirSync(articlesDir)
  .filter((f) => f.startsWith('article-') && f.endsWith('.json'))
  .sort((a, b) => {
    const numA = parseInt(a.replace('article-', '').replace('.json', ''), 10);
    const numB = parseInt(b.replace('article-', '').replace('.json', ''), 10);
    return numA - numB;
  });

console.log(`Ditemukan ${files.length} artikel di content/articles/`);

// Portfolio images to cycle through
const portfolioImages = [
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-101-640w.webp',
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-102-640w.webp',
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-103-640w.webp',
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-104-640w.webp',
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-105-640w.webp',
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-106-640w.webp',
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-107-640w.webp',
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-108-640w.webp',
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-109-640w.webp',
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-110-640w.webp',
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-111-640w.webp',
  '/assets/images/portfolio/plafon-pvc-solo-pemasangan-112-640w.webp',
];

const compiledArticles = files.map((file, index) => {
  const filePath = path.join(articlesDir, file);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  // Calculate read time
  const readMinutes = Math.max(4, Math.ceil((data.wordCount || 800) / 180));

  // Extract lead paragraph from content
  const cleanContent = data.content ? data.content.trim() : '';
  const paragraphs = cleanContent.split('\n\n').filter((p) => p.trim() && !p.startsWith('#') && !p.startsWith('---'));
  const lead = paragraphs.length > 0 ? paragraphs[0].replace(/[*_]/g, '').trim() : data.metaDescription;

  // Extract TOC headings
  const toc = [];
  if (cleanContent) {
    const headingMatches = [...cleanContent.matchAll(/##\s+([^\n]+)/g)];
    headingMatches.forEach((m, hIdx) => {
      const headingText = m[1].replace(/[*_]/g, '').trim();
      const id = `heading-${hIdx + 1}`;
      toc.push({ id, label: headingText });
    });
  }

  return {
    id: data.id || `article-${String(data.no).padStart(3, '0')}`,
    no: data.no,
    slug: data.slug,
    title: data.title,
    seoTitle: data.seoTitle || data.title,
    metaDescription: data.metaDescription,
    category: data.category || 'Plafon PVC',
    cluster: data.cluster || 'Cluster A',
    searchIntent: data.searchIntent || 'Informational',
    primaryKeyword: data.primaryKeyword,
    secondaryKeywords: data.secondaryKeywords || [],
    role: data.role || 'Supporting',
    date: '08 Oktober 2026',
    readTime: `${readMinutes} menit baca`,
    author: 'Tim Konstruksi Griya Alfath',
    img: portfolioImages[index % portfolioImages.length],
    excerpt: data.metaDescription || (lead.slice(0, 160) + '...'),
    lead: lead,
    toc: toc,
    content: cleanContent,
    relatedArticles: data.relatedArticles || [],
    wordCount: data.wordCount || 0
  };
});

const outputCode = `/**
 * Database Resmi 100 Artikel & Panduan Edukasi — Griya Alfath Group
 * Digenerate secara otomatis dari Content Architecture 100 SEO Articles
 * Mematuhi strict word count (750 - 1500 kata), anti-halusinasi, dan anti-kanibalisasi
 */

export const BLOG_POSTS = ${JSON.stringify(compiledArticles, null, 2)};
`;

const outputPath = path.resolve('src/data/blogData.js');
fs.writeFileSync(outputPath, outputCode, 'utf-8');

console.log(`BERHASIL! ${compiledArticles.length} artikel tersimpan di src/data/blogData.js`);
