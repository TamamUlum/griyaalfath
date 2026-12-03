import React, { useEffect, useMemo } from 'react';
import { ArrowLeft, Clock, Share2, MessageCircle, CheckCircle, BookOpen, ArrowRight } from 'lucide-react';
import MarkdownRenderer from './MarkdownRenderer';
import { BLOG_POSTS } from '../data/blogData';
import '../single-post.css';

export default function SinglePostView({ post, onBack, onBackHome, onSelectPost }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (post) {
      const originalTitle = document.title;
      document.title = `${post.seoTitle || post.title} | Griya Alfath Plafon PVC Solo`;

      const metaDescEl = document.querySelector('meta[name="description"]');
      const originalDesc = metaDescEl ? metaDescEl.getAttribute('content') : '';
      if (metaDescEl && post.metaDescription) {
        metaDescEl.setAttribute('content', post.metaDescription);
      }

      // Sinkronisasi Canonical Tag & OpenGraph URL ke /{slug}
      const canonicalEl = document.querySelector('link[rel="canonical"]');
      const originalCanonical = canonicalEl ? canonicalEl.getAttribute('href') : '';
      const postUrl = `https://plafonpvcsolo.com/${post.slug}`;
      if (canonicalEl) {
        canonicalEl.setAttribute('href', postUrl);
      }

      const ogUrlEl = document.querySelector('meta[property="og:url"]');
      const originalOgUrl = ogUrlEl ? ogUrlEl.getAttribute('content') : '';
      if (ogUrlEl) {
        ogUrlEl.setAttribute('content', postUrl);
      }

      const ogTitleEl = document.querySelector('meta[property="og:title"]');
      const originalOgTitle = ogTitleEl ? ogTitleEl.getAttribute('content') : '';
      if (ogTitleEl) {
        ogTitleEl.setAttribute('content', `${post.seoTitle || post.title} | Griya Alfath`);
      }

      return () => {
        document.title = originalTitle || 'Plafon PVC Solo | Griya Alfath';
        if (metaDescEl && originalDesc) {
          metaDescEl.setAttribute('content', originalDesc);
        }
        if (canonicalEl && originalCanonical) {
          canonicalEl.setAttribute('href', originalCanonical);
        }
        if (ogUrlEl && originalOgUrl) {
          ogUrlEl.setAttribute('content', originalOgUrl);
        }
        if (ogTitleEl && originalOgTitle) {
          ogTitleEl.setAttribute('content', originalOgTitle);
        }
      };
    }
  }, [post]);

  // Cari artikel terkait berdasarkan post.relatedArticles atau cluster yang sama
  const relatedPosts = useMemo(() => {
    if (!post) return [];

    let matched = [];
    if (post.relatedArticles && Array.isArray(post.relatedArticles)) {
      matched = post.relatedArticles
        .map((slug) => BLOG_POSTS.find((p) => p.slug === slug))
        .filter(Boolean);
    }

    // Jika kurang dari 3, ambil artikel lain dari cluster atau kategori yang sama
    if (matched.length < 3) {
      const extra = BLOG_POSTS.filter(
        (p) =>
          p.id !== post.id &&
          !matched.some((m) => m.id === p.id) &&
          (p.cluster === post.cluster || p.category === post.category)
      );
      matched = [...matched, ...extra];
    }

    return matched.slice(0, 3);
  }, [post]);

  if (!post) return null;

  const handleShare = () => {
    const postUrl = `${window.location.origin}/${post.slug}`;
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: postUrl,
      }).catch(() => { });
    } else {
      navigator.clipboard.writeText(postUrl);
      alert('Tautan artikel berhasil disalin ke clipboard!');
    }
  };

  const waUrl = `https://wa.me/6282157249454?text=${encodeURIComponent(
    `Halo Griya Alfath, saya baru membaca artikel "${post.title}". Saya ingin konsultasi lebih lanjut mengenai estimasi biaya dan survei gratis di rumah saya.`
  )}`;

  return (
    <div className="single-post-wrapper">
      <div className="single-post-container">
        {/* Tombol Kembali Cepat */}
        <div style={{ marginBottom: '1.25rem' }}>
          <button
            type="button"
            onClick={onBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              padding: '0.55rem 1.15rem',
              borderRadius: '10px',
              fontSize: '0.86rem',
              fontWeight: 600,
              color: '#0f172a',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f1f5f9';
              e.currentTarget.style.color = '#d97706';
              e.currentTarget.style.borderColor = '#cbd5e1';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.color = '#0f172a';
              e.currentTarget.style.borderColor = '#e2e8f0';
            }}
            id="btn-single-post-back"
          >
            <ArrowLeft size={16} />
            <span>Kembali</span>
          </button>
        </div>

        {/* Breadcrumb Navigasi */}
        <nav className="single-post-breadcrumb" aria-label="Breadcrumb">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              if (onBackHome) onBackHome();
              else if (onBack) onBack();
            }}
          >
            Beranda
          </a>
          <span className="separator">/</span>
          <a
            href="/blog-page"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
          >
            Artikel & Panduan
          </a>
          <span className="separator">/</span>
          <span className="current">{post.title}</span>
        </nav>

        {/* Header Artikel */}
        <header className="single-post-header">
          <h1 className="single-post-title">{post.title}</h1>

          <div className="single-post-meta">
            <div className="single-post-author">
              <img
                src="/assets/images/logo/logo-griya-alfath.webp"
                alt="Logo Penulis Griya Alfath"
                width="42"
                height="42"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  objectFit: 'contain',
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  padding: '3px',
                  boxShadow: '0 2px 4px rgba(15, 23, 42, 0.05)',
                }}
              />
              <div className="single-post-author-info">
                <span className="single-post-author-name">{post.author || 'Tim Konstruksi Griya Alfath'}</span>
                <span className="single-post-author-role">Spesialis Interior & Plafon Solo Raya</span>
              </div>
            </div>

            <div className="single-post-details">
              <span>
                <Clock size={15} />
                {post.readTime}
              </span>
              <button
                type="button"
                onClick={handleShare}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#64748b',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.85rem',
                }}
                title="Bagikan Artikel"
              >
                <Share2 size={15} />
                <span>Bagikan</span>
              </button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <figure className="single-post-featured-image">
          <img
            src={post.img}
            alt={post.title}
            width="860"
            height="460"
            loading="eager"
          />
          <figcaption className="single-post-image-caption">
            Dokumentasi pengerjaan interior & plafon riil oleh teknisi Griya Alfath Group di area Solo Raya.
          </figcaption>
        </figure>

        {/* Badan Artikel (Typography Body) */}
        <article className="single-post-content">
          {/* Lead Paragraph */}
          <p className="single-post-lead">
            {post.lead || post.excerpt}
          </p>

          {/* Table of Contents */}
          {post.toc && post.toc.length > 0 && (
            <div className="single-post-toc">
              <div className="single-post-toc-title">
                <CheckCircle size={18} color="#d97706" />
                <span>Daftar Isi Artikel</span>
              </div>
              <ol>
                {post.toc.map((item, idx) => (
                  <li key={idx}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Render Konten: Menggunakan MarkdownRenderer untuk artikel utuh */}
          {post.content ? (
            <MarkdownRenderer content={post.content} toc={post.toc || []} />
          ) : post.sections ? (
            post.sections.map((sec, sIdx) => (
              <section key={sIdx} id={sec.id} style={{ marginBottom: '2.5rem' }}>
                <h2>{sec.heading}</h2>
                {sec.paragraphs && sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {sec.callout && (
                  <div className={`single-post-callout single-post-callout-${sec.callout.type || 'tip'}`}>
                    <div className="single-post-callout-icon">
                      <CheckCircle size={20} />
                    </div>
                    <div className="single-post-callout-text">
                      <strong>{sec.callout.title}</strong>
                      <span>{sec.callout.text}</span>
                    </div>
                  </div>
                )}
                {sec.table && (
                  <div className="single-post-table-container">
                    <table className="single-post-table">
                      <thead>
                        <tr>
                          {sec.table.headers.map((th, thIdx) => (
                            <th key={thIdx}>{th}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {sec.quote && (
                  <blockquote className="single-post-quote">
                    "{sec.quote.text}"
                    <span className="single-post-quote-author">— {sec.quote.author}</span>
                  </blockquote>
                )}
              </section>
            ))
          ) : null}

          {/* Inline WhatsApp Conversion Banner */}
          <div className="single-post-cta-box" style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <span
              className="single-post-cta-badge"
              style={{ display: 'block', width: 'fit-content', margin: '0 auto' }}
            >
              Konsultasi Bebas Biaya
            </span>

            <h3 className="single-post-cta-title" style={{ color: '#f97316' }}>
              Punya Pertanyaan Mengenai Proyek Plafon & Interior Rumah Anda?
            </h3>

            <p className="single-post-cta-desc">
              Tim teknisi lapangan Griya Alfath siap membantu menghitung estimasi kebutuhan bahan secara transparan dan menjadwalkan survei pengukuran gratis langsung ke lokasi rumah Anda di wilayah Solo Raya (Klaten, Sukoharjo, Solo, Karanganyar, Boyolali, Wonogiri, Sragen).
            </p>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="single-post-cta-button"
              id="btn-single-post-wa"
              style={{ display: 'inline-flex', width: 'fit-content', margin: '0 auto' }}
            >
              <MessageCircle size={18} />
              <span>Tanya Tim Teknis via WhatsApp (0821-5724-9454)</span>
            </a>
          </div>

          {/* Author Bio Box */}
          <div className="single-post-author-box">
            <img
              src="/assets/images/logo/logo-griya-alfath.webp"
              alt="Logo Penulis Griya Alfath"
              width="64"
              height="64"
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                objectFit: 'contain',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                padding: '6px',
                flexShrink: 0,
                boxShadow: '0 2px 6px rgba(15, 23, 42, 0.08)',
              }}
            />
            <div className="single-post-author-box-text">
              <h4>Griya Alfath Group — Pusat Solusi Plafon & Interior Solo Raya</h4>
              <p>
                Kontraktor interior spesialis plafon PVC, gipsum, GRC, partisi dinding, dan rangka baja ringan dengan 4 workshop & kantor fisik di Delanggu Klaten, Kartasura Sukoharjo, Bulusulur Wonogiri, dan Bekasi Barat. Melayani pengerjaan rapi, transparan tanpa spek banci, dan bergaransi resmi 1 tahun.
              </p>
            </div>
          </div>

          {/* Bagian Rekomendasi Artikel Terkait (Silo & Internal Linking) */}
          {relatedPosts.length > 0 && (
            <div className="single-post-related" style={{ marginTop: '3.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                <BookOpen size={22} color="#d97706" />
                <h3 className="single-post-related-title" style={{ margin: 0, fontSize: '1.35rem' }}>
                  Artikel Terkait & Rekomendasi Bacaan
                </h3>
              </div>

              <div className="single-post-related-grid balanced-grid" data-count={relatedPosts.length}>
                {relatedPosts.map((relPost) => (
                  <a
                    key={relPost.id}
                    href={`/${relPost.slug}`}
                    className="single-post-related-card"
                    style={{
                      cursor: 'pointer',
                      textDecoration: 'none',
                      color: 'inherit',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      if (onSelectPost) onSelectPost(relPost);
                    }}
                  >
                    <img
                      src={relPost.img}
                      alt={relPost.title}
                      className="single-post-related-img"
                      loading="lazy"
                    />
                    <div className="single-post-related-body">
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          color: '#b45309',
                          textTransform: 'uppercase',
                          marginBottom: '0.35rem',
                        }}
                      >
                        {relPost.category}
                      </span>
                      <h4
                        style={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {relPost.title}
                      </h4>
                      <div className="single-post-related-date">
                        {relPost.readTime}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}