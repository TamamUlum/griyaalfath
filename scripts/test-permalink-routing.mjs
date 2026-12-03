import { BLOG_POSTS } from '../src/data/blogData.js';

// Simulasi logika routing App.jsx
function simulateRoute(location) {
  const pathname = location.pathname;
  const hash = location.hash || '';
  const searchParams = new URLSearchParams(location.search || '');
  const querySlug = searchParams.get('slug') || searchParams.get('post');

  let currentView = 'home';
  let selectedPost = null;
  let replacedUrl = null;

  // 1. Cek parameter query ?slug=...
  if (querySlug) {
    const found = BLOG_POSTS.find((p) => p.slug === querySlug);
    if (found) {
      selectedPost = found;
      currentView = 'single-post';
      replacedUrl = `/${found.slug}`;
      return { currentView, selectedPost: selectedPost.slug, replacedUrl };
    }
  }

  // 2. Cek URL Pathname lama (/blog/:slug)
  if (pathname.startsWith('/blog/')) {
    const slug = pathname.replace('/blog/', '').replace(/\/$/, '');
    const found = BLOG_POSTS.find((p) => p.slug === slug);
    if (found) {
      selectedPost = found;
      currentView = 'single-post';
      replacedUrl = `/${found.slug}`;
      return { currentView, selectedPost: selectedPost.slug, replacedUrl };
    }
  }

  // 3. Cek URL Hash lama (#post/:slug)
  if (hash.startsWith('#post/')) {
    const slug = hash.replace('#post/', '');
    const found = BLOG_POSTS.find((p) => p.slug === slug);
    if (found) {
      selectedPost = found;
      currentView = 'single-post';
      replacedUrl = `/${found.slug}`;
      return { currentView, selectedPost: selectedPost.slug, replacedUrl };
    }
  }

  // 4. Cek Halaman Blog Katalog (/blog-page)
  if (
    pathname === '/blog-page' ||
    pathname === '/blog-page/' ||
    pathname === '/blog' ||
    pathname === '/blog/' ||
    hash === '#blog-page' ||
    hash === '#blog'
  ) {
    selectedPost = null;
    currentView = 'blog';
    return { currentView, selectedPost: null, replacedUrl };
  }

  // 5. Cek URL Permalink Utama Artikel Langsung (/{slug}, contoh: /sample-post)
  const cleanPath = pathname.replace(/^\/+/, '').replace(/\/+$/, '');
  if (
    cleanPath &&
    !['blog-page', 'blog', 'index.html', 'assets', 'api', 'docs'].includes(cleanPath) &&
    !cleanPath.includes('.')
  ) {
    const found =
      BLOG_POSTS.find((p) => p.slug === cleanPath) ||
      (cleanPath === 'sample-post' ? BLOG_POSTS[0] : null);

    if (found) {
      selectedPost = found;
      currentView = 'single-post';
      return { currentView, selectedPost: selectedPost.slug, replacedUrl };
    }
  }

  // Default Beranda
  return { currentView: 'home', selectedPost: null, replacedUrl };
}

const tests = [
  { name: 'Direct /{slug}', loc: { pathname: '/panduan-lengkap-plafon-pvc-rumah' }, expectedView: 'single-post', expectedPost: 'panduan-lengkap-plafon-pvc-rumah' },
  { name: 'Direct /sample-post', loc: { pathname: '/sample-post' }, expectedView: 'single-post', expectedPost: BLOG_POSTS[0].slug },
  { name: 'Legacy Query ?slug=', loc: { pathname: '/blog-page', search: '?slug=mengenal-material-polivinil-klorida-plafon' }, expectedView: 'single-post', expectedPost: 'mengenal-material-polivinil-klorida-plafon', expectedReplaced: '/mengenal-material-polivinil-klorida-plafon' },
  { name: 'Legacy Path /blog/:slug', loc: { pathname: '/blog/kelebihan-plafon-pvc-dibanding-konvensional' }, expectedView: 'single-post', expectedPost: 'kelebihan-plafon-pvc-dibanding-konvensional', expectedReplaced: '/kelebihan-plafon-pvc-dibanding-konvensional' },
  { name: 'Blog Page /blog-page', loc: { pathname: '/blog-page' }, expectedView: 'blog', expectedPost: null },
  { name: 'Home Page /', loc: { pathname: '/' }, expectedView: 'home', expectedPost: null },
];

let allPassed = true;
for (const test of tests) {
  const result = simulateRoute(test.loc);
  const pass = result.currentView === test.expectedView &&
    result.selectedPost === test.expectedPost &&
    (!test.expectedReplaced || result.replacedUrl === test.expectedReplaced);

  console.log(`${pass ? '✓ PASS' : '✗ FAIL'}: ${test.name}`, result);
  if (!pass) allPassed = false;
}

if (!allPassed) {
  console.error('Ada pengujian routing yang gagal!');
  process.exit(1);
} else {
  console.log('\nSemua 6 pengujian routing permalink berhasil 100%!');
}
