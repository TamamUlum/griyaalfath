import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import Catalog from './components/Catalog';
import Portfolio from './components/Portfolio';
import CostCalculator from './components/CostCalculator';
import CoverageAreas from './components/CoverageAreas';
import Testimonials from './components/Testimonials';
import BlogSection from './components/BlogSection';
import BlogPage from './components/BlogPage';
import SinglePostView from './components/SinglePostView';
import FAQ from './components/FAQ';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { BLOG_POSTS } from './data/blogData';

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'blog' | 'single-post'
  const [selectedPost, setSelectedPost] = useState(null);

  // Inisialisasi dan sinkronisasi URL Pathname & Hash untuk navigasi browser
  useEffect(() => {
    const syncRouteFromUrl = () => {
      const pathname = window.location.pathname;
      const hash = window.location.hash;
      const searchParams = new URLSearchParams(window.location.search);
      const querySlug = searchParams.get('slug') || searchParams.get('post');

      // 1. Cek jika ada parameter ?slug=... di URL (misal /blog-page?slug=panduan-plafon-pvc)
      if (querySlug) {
        const found = BLOG_POSTS.find((p) => p.slug === querySlug);
        if (found) {
          setSelectedPost(found);
          setCurrentView('single-post');
          window.history.replaceState({}, '', `/${found.slug}`);
          return;
        }
      }

      // 2. Cek URL Pathname lama (/blog/:slug)
      if (pathname.startsWith('/blog/')) {
        const slug = pathname.replace('/blog/', '').replace(/\/$/, '');
        const found = BLOG_POSTS.find((p) => p.slug === slug);
        if (found) {
          setSelectedPost(found);
          setCurrentView('single-post');
          window.history.replaceState({}, '', `/${found.slug}`);
          return;
        }
      }

      // 3. Cek URL Hash lama (#post/:slug)
      if (hash.startsWith('#post/')) {
        const slug = hash.replace('#post/', '');
        const found = BLOG_POSTS.find((p) => p.slug === slug);
        if (found) {
          setSelectedPost(found);
          setCurrentView('single-post');
          window.history.replaceState({}, '', `/${found.slug}`);
          return;
        }
      }

      // 4. Cek Halaman Blog Katalog (/blog-page atau /blog atau hash #blog)
      if (
        pathname === '/blog-page' ||
        pathname === '/blog-page/' ||
        pathname === '/blog' ||
        pathname === '/blog/' ||
        hash === '#blog-page' ||
        hash === '#blog'
      ) {
        setSelectedPost(null);
        setCurrentView('blog');
        return;
      }

      // 5. Cek URL Permalink Utama Artikel Langsung (/{slug}, contoh: /sample-post atau /panduan-lengkap-plafon-pvc-rumah)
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
          setSelectedPost(found);
          setCurrentView('single-post');
          return;
        }
      }

      // Default Beranda
      setSelectedPost(null);
      setCurrentView('home');
    };

    syncRouteFromUrl();
    window.addEventListener('popstate', syncRouteFromUrl);
    window.addEventListener('hashchange', syncRouteFromUrl);
    return () => {
      window.removeEventListener('popstate', syncRouteFromUrl);
      window.removeEventListener('hashchange', syncRouteFromUrl);
    };
  }, []);

  const openBlog = () => {
    setSelectedPost(null);
    setCurrentView('blog');
    window.history.pushState({}, '', '/blog-page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPost = (post) => {
    setSelectedPost(post);
    setCurrentView('single-post');
    window.history.pushState({}, '', `/${post.slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setSelectedPost(null);
    setCurrentView('home');
    window.history.pushState({}, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      <Navbar
        currentView={currentView}
        onNavigateHome={goHome}
        onNavigateBlog={openBlog}
      />

      <main>
        {currentView === 'home' && (
          <>
            <Hero />
            <Features />
            <Services />
            <Catalog />
            <Portfolio />
            <CostCalculator />
            <CoverageAreas />
            <Testimonials />
            <BlogSection
              onOpenBlog={openBlog}
              onSelectPost={openPost}
            />
            <FAQ />
            <ContactSection />
          </>
        )}

        {currentView === 'blog' && (
          <BlogPage
            onSelectPost={openPost}
            onBackToHome={goHome}
          />
        )}

        {currentView === 'single-post' && selectedPost && (
          <SinglePostView
            post={selectedPost}
            onBack={openBlog}
            onBackHome={goHome}
            onSelectPost={openPost}
          />
        )}
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
