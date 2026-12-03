import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BLOG_POSTS } from '../src/data/blogData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const baseUrl = 'https://plafonpvcsolo.com';
const today = new Date().toISOString().split('T')[0];

const urls = [
  {
    loc: `${baseUrl}/`,
    lastmod: today,
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    loc: `${baseUrl}/blog-page`,
    lastmod: today,
    changefreq: 'daily',
    priority: '0.9',
  },
  ...BLOG_POSTS.map((post) => ({
    loc: `${baseUrl}/${post.slug}`,
    lastmod: today,
    changefreq: 'monthly',
    priority: '0.8',
  })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const publicSitemapPath = resolve(__dirname, '../public/sitemap.xml');
writeFileSync(publicSitemapPath, xml, 'utf8');
console.log(`[Sitemap] Berhasil membuat sitemap.xml dengan ${urls.length} URL.`);

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;

const publicRobotsPath = resolve(__dirname, '../public/robots.txt');
writeFileSync(publicRobotsPath, robotsTxt, 'utf8');
console.log('[Robots] Berhasil membuat robots.txt.');
