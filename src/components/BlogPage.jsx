import React, { useState, useMemo, useEffect } from 'react';
import { Calendar, Clock, ArrowRight, ArrowLeft, Search, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';

export default function BlogPage({ onSelectPost, onBackToHome }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const POSTS_PER_PAGE = 9;

  // Ekstrak daftar kategori unik
  const categories = useMemo(() => {
    const cats = ['Semua'];
    BLOG_POSTS.forEach((p) => {
      if (!cats.includes(p.category)) {
        cats.push(p.category);
      }
    });
    return cats;
  }, []);

  // Filter postingan berdasarkan pencarian & kategori
  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchCategory = selectedCategory === 'Semua' || post.category === selectedCategory;
      const matchQuery =
        searchQuery === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchQuery;
    });
  }, [searchQuery, selectedCategory]);

  // Reset ke halaman 1 jika filter berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory]);

  // Hitung total halaman (cukup 9 postingan per halaman)
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE) || 1;

  // Dapatkan tepat 9 postingan untuk halaman saat ini
  const displayedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  // Nomor halaman cerdas dengan ellipsis untuk navigasi bersih
  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, '...', totalPages];
    }
    if (currentPage >= totalPages - 3) {
      return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  }, [totalPages, currentPage]);

  useEffect(() => {
    document.title = 'Katalog Artikel & Panduan Plafon PVC Solo (100 Artikel) | Griya Alfath';
    const metaDescEl = document.querySelector('meta[name="description"]');
    if (metaDescEl) {
      metaDescEl.setAttribute(
        'content',
        'Koleksi lengkap 100 artikel edukasi, tips memilih material plafon PVC, perbandingan gypsum, estimasi biaya per meter, dan panduan interior rumah terpercaya dari teknisi Griya Alfath Solo Raya.'
      );
    }
  }, []);

  const handlePageChange = (pageNum) => {
    setCurrentPage(pageNum);
    const element = document.getElementById('blog-top-anchor');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="section" style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      <div className="container" id="blog-top-anchor">
        {/* Tombol Kembali ke Beranda */}
        <div style={{ marginBottom: '1.5rem' }}>
          <button
            type="button"
            onClick={onBackToHome}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#ffffff',
              border: '1px solid #cbd5e1',
              color: '#0f172a',
              padding: '0.6rem 1.2rem',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.88rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0f172a';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.color = '#0f172a';
            }}
            id="btn-blog-back-home"
          >
            <ArrowLeft size={16} />
            <span>Kembali ke Beranda Griya Alfath</span>
          </button>
        </div>

        {/* Header Halaman Khusus Blog */}
        <div className="section-header" style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <span className="section-badge">Arsip Edukasi & Panduan Resmi</span>
          <h1 className="section-title" style={{ fontSize: '2.4rem', marginTop: '0.5rem' }}>
            Katalog Artikel, Tips & Panduan Plafon Interior
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '720px', margin: '0.75rem auto 0' }}>
            Kumpulan panduan teknis, tips penghematan anggaran, dan komparasi material dari teknisi lapangan Griya Alfath Group Solo Raya.
          </p>
        </div>

        {/* Toolbar: Pencarian & Filter Kategori */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            padding: '1.5rem',
            marginBottom: '2.5rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.04)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}
        >
          {/* Kolom Pencarian */}
          <div style={{ position: 'relative', width: '100%' }}>
            <Search
              size={18}
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}
            />
            <input
              type="text"
              placeholder="Cari artikel (contoh: biaya per meter, drop ceiling, pvc vs gypsum, wall moulding)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.85rem 1rem 0.85rem 2.75rem',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                fontSize: '0.95rem',
                outline: 'none',
                fontFamily: 'inherit',
                transition: 'border-color 0.2s ease',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#d97706')}
              onBlur={(e) => (e.target.style.borderColor = '#cbd5e1')}
              id="blog-search-input"
            />
          </div>

          {/* Filter Pills Kategori */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.45rem 1rem',
                  borderRadius: '9999px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: selectedCategory === cat ? '1px solid #d97706' : '1px solid #e2e8f0',
                  backgroundColor: selectedCategory === cat ? '#d97706' : '#ffffff',
                  color: selectedCategory === cat ? '#ffffff' : '#475569',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
            Menampilkan <strong>{displayedPosts.length}</strong> dari total <strong>{filteredPosts.length}</strong> artikel (9 postingan per halaman)
          </div>
        </div>

        {/* Grid Postingan (Cukup 9 Postingan per Halaman) */}
        {displayedPosts.length === 0 ? (
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              padding: '3rem 1.5rem',
              textAlign: 'center',
              color: '#64748b',
            }}
          >
            <BookOpen size={48} color="#cbd5e1" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.25rem', color: '#0f172a', marginBottom: '0.5rem' }}>
              Tidak ada artikel yang cocok dengan pencarian
            </h3>
            <p>Coba gunakan kata kunci lain atau pilih kategori "Semua".</p>
          </div>
        ) : (
          <div
            id="blog-content-grid"
            className="blog-content-grid balanced-grid"
            data-count={displayedPosts.length}
            style={{
              marginBottom: '3.5rem',
            }}
          >
            {displayedPosts.map((post) => (
              <a
                key={post.id}
                href={`/${post.slug}`}
                className="blog-card"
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
                  onSelectPost(post);
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 15px 25px -4px rgba(15, 23, 42, 0.12)';
                  e.currentTarget.style.borderColor = '#cbd5e1';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                }}
              >
                {/* Gambar Postingan */}
                <div style={{ position: 'relative', width: '100%', height: '210px', overflow: 'hidden', backgroundColor: '#e2e8f0' }}>
                  <img
                    src={post.img}
                    alt={post.title}
                    width="400"
                    height="210"
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      backgroundColor: 'rgba(15, 23, 42, 0.88)',
                      color: '#f59e0b',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      padding: '0.35rem 0.75rem',
                      borderRadius: '6px',
                      backdropFilter: 'blur(4px)',
                    }}
                  >
                    {post.category}
                  </span>
                </div>

                {/* Konten & Cuplikan Teks */}
                <div style={{ padding: '1.4rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  {/* Meta Tanggal & Durasi Baca */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#94a3b8', fontSize: '0.78rem', marginBottom: '0.75rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Calendar size={13} />
                      {post.date}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Clock size={13} />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Judul Postingan */}
                  <h2
                    style={{
                      fontSize: '1.12rem',
                      fontWeight: 700,
                      lineHeight: 1.45,
                      color: '#0f172a',
                      marginBottom: '0.75rem',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {post.title}
                  </h2>

                  {/* Cuplikan Teks (Excerpt) */}
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: '#64748b',
                      lineHeight: 1.6,
                      marginBottom: '1.25rem',
                      flexGrow: 1,
                      textAlign: 'justify',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {post.excerpt}
                  </p>

                  {/* Link Aksi Baca Selengkapnya */}
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      color: '#d97706',
                      marginTop: 'auto',
                    }}
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Komponen Paginasi (Navigasi Antar Halaman) */}
        {totalPages > 1 && (
          <nav
            aria-label="Navigasi Halaman Blog"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              flexWrap: 'wrap',
              marginTop: '2rem',
            }}
          >
            {/* Tombol Sebelumnya */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.65rem 1rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: currentPage === 1 ? '#cbd5e1' : '#0f172a',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                fontWeight: 600,
                fontSize: '0.88rem',
                transition: 'all 0.2s ease',
              }}
            >
              <ChevronLeft size={16} />
              <span>Sebelumnya</span>
            </button>

            {/* Nomor Halaman dengan Ellipsis */}
            {pageNumbers.map((p, idx) => {
              if (p === '...') {
                return (
                  <span
                    key={`ellipsis-${idx}`}
                    style={{
                      width: '36px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#94a3b8',
                      fontWeight: 700,
                    }}
                  >
                    ...
                  </span>
                );
              }
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => handlePageChange(p)}
                  style={{
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    border: currentPage === p ? '1px solid #d97706' : '1px solid #cbd5e1',
                    backgroundColor: currentPage === p ? '#d97706' : '#ffffff',
                    color: currentPage === p ? '#ffffff' : '#0f172a',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {p}
                </button>
              );
            })}

            {/* Tombol Selanjutnya */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.65rem 1rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: currentPage === totalPages ? '#cbd5e1' : '#0f172a',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                fontWeight: 600,
                fontSize: '0.88rem',
                transition: 'all 0.2s ease',
              }}
            >
              <span>Selanjutnya</span>
              <ChevronRight size={16} />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
