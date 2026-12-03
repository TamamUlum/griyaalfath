import React from 'react';
import { BookOpen, Calendar, Clock, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';

export default function BlogSection({ onOpenBlog, onSelectPost }) {
  // Ambil 4 artikel teratas untuk preview di beranda
  const featuredArticles = BLOG_POSTS.slice(0, 4);

  return (
    <section className="section" id="blog" style={{ backgroundColor: '#ffffff' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Pusat Edukasi & Informasi</span>
          <h2 className="section-title">Artikel, Panduan & Tips Interior Terkini</h2>
          <p className="section-subtitle">
            Pelajari panduan praktis memilih material, estimasi anggaran renovasi, dan tips perawatan rumah langsung dari teknisi lapangan Griya Alfath.
          </p>
        </div>

        <div className="blog-section-grid balanced-grid" data-count={featuredArticles.length}>
          {featuredArticles.map((item) => (
            <a
              key={item.id}
              href={`/${item.slug}`}
              className="blog-section-card"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.25s ease',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                cursor: 'pointer',
                textDecoration: 'none',
                color: 'inherit',
              }}
              onClick={(e) => {
                e.preventDefault();
                if (onSelectPost) onSelectPost(item);
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 20px -3px rgba(15, 23, 42, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '190px', overflow: 'hidden' }}>
                <img
                  src={item.img}
                  alt={item.title}
                  width="400"
                  height="190"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    backgroundColor: 'rgba(15, 23, 42, 0.85)',
                    color: '#f59e0b',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '0.3rem 0.65rem',
                    borderRadius: '6px',
                    backdropFilter: 'blur(4px)',
                  }}
                >
                  {item.category}
                </span>
              </div>

              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#94a3b8', fontSize: '0.78rem', marginBottom: '0.65rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Calendar size={13} />
                    {item.date}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Clock size={13} />
                    {item.readTime}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.45, color: '#0f172a', marginBottom: '0.65rem' }}>
                  {item.title}
                </h3>

                <p style={{ fontSize: '0.86rem', color: '#64748b', lineHeight: 1.6, marginBottom: '1.25rem', flexGrow: 1, textAlign: 'justify' }}>
                  {item.excerpt}
                </p>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: '#d97706',
                    marginTop: 'auto',
                  }}
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight size={15} />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Tombol Menuju Halaman Khusus Blog */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button
            type="button"
            onClick={onOpenBlog}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              padding: '0.9rem 2rem',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '1rem',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.15)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#d97706';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#0f172a';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            id="btn-open-blog-archive"
          >
            <BookOpen size={18} />
            <span>Lihat Semua Artikel & Panduan Lengkap (100 Artikel Edukasi)</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
