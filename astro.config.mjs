import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

function syncDistAstroSitemap() {
  return {
    name: 'sync-griyaalfath-sitemap',
    hooks: {
      'astro:build:done': ({ dir, pages }) => {
        const outDir = fileURLToPath(dir);
        const siteOrigin = 'https://griyaalfath.com';
        const urls = pages
          .map((p) => (p.pathname ? `/${p.pathname.replace(/^\/+/, '')}` : '/'))
          .filter((route) => !route.includes('gypsum'))
          .sort((a, b) => {
            if (a === '/') return -1;
            if (b === '/') return 1;
            if (a === '/produk/') return -1;
            if (b === '/produk/') return 1;
            return a.localeCompare(b);
          });

        const uniqueUrls = Array.from(new Set(urls));
        const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueUrls
  .map((route) => {
    const loc = new URL(route, siteOrigin).toString();
    const priority = route === '/' ? '1.0' : route === '/produk/' ? '0.9' : '0.8';
    return `  <url>
    <loc>${loc}</loc>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

        const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteOrigin}/sitemap.xml
`;

        fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf8');
        fs.writeFileSync(path.join(outDir, 'robots.txt'), robotsTxt, 'utf8');
      },
    },
  };
}

export default defineConfig({
  site: 'https://griyaalfath.com',
  output: 'static',
  outDir: './dist-astro',
  trailingSlash: 'ignore',
  integrations: [
    react({
      include: ['**/*.tsx'],
    }),
    syncDistAstroSitemap(),
  ],
  vite: {
    ssr: {
      noExternal: ['cookie'],
    },
    environments: {
      prerender: {
        resolve: {
          noExternal: ['cookie'],
        },
      },
      ssr: {
        resolve: {
          noExternal: ['cookie'],
        },
      },
    },
  },
});
