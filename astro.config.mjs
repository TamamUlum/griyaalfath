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

        const legacyPath = path.resolve(process.cwd(), 'src/data/legacy-redirects.ts');
        let legacySet = new Set();
        if (fs.existsSync(legacyPath)) {
          const raw = fs.readFileSync(legacyPath, 'utf8');
          const m = raw.match(/=\s*(\{[\s\S]*\});\s*$/);
          if (m) {
            legacySet = new Set(Object.keys(JSON.parse(m[1])).map((s) => `/${s}/`));
          }
        }

        const urls = pages
          .map((p) => {
            const r = p.pathname ? `/${p.pathname.replace(/^\/+|\/+$/g, '')}/` : '/';
            return r === '//' ? '/' : r;
          })
          .filter((route) => !route.includes('gypsum') && !legacySet.has(route));

        const uniqueUrls = Array.from(new Set(urls));
        const mainUrls = uniqueUrls
          .filter((route) => !route.startsWith('/blog/') || route === '/blog/')
          .sort((a, b) => {
            if (a === '/') return -1;
            if (b === '/') return 1;
            if (a === '/produk/') return -1;
            if (b === '/produk/') return 1;
            return a.localeCompare(b);
          });
        const articleUrls = uniqueUrls
          .filter((route) => route.startsWith('/blog/') && route !== '/blog/')
          .sort();

        const renderXml = (routes, defaultPriority) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => {
    const loc = new URL(route, siteOrigin).toString();
    const priority = route === '/' ? '1.0' : route === '/produk/' ? '0.9' : defaultPriority;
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
Sitemap: ${siteOrigin}/sitemap-articles.xml
`;

        fs.writeFileSync(path.join(outDir, 'sitemap.xml'), renderXml(mainUrls, '0.8'), 'utf8');
        fs.writeFileSync(path.join(outDir, 'sitemap-articles.xml'), renderXml(articleUrls, '0.8'), 'utf8');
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
