import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ currentView = 'home', onNavigateHome, onNavigateBlog }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (anchor) => {
    setIsOpen(false);
    if (anchor === '#blog') {
      if (onNavigateBlog) {
        onNavigateBlog();
      }
      return;
    }

    if (currentView !== 'home' && onNavigateHome) {
      onNavigateHome();
      setTimeout(() => {
        const el = document.querySelector(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.querySelector(anchor);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        {/* Logo Brand Resmi */}
        <a
          href="#beranda"
          className="brand-logo"
          id="brand-logo"
          aria-label="Griya Alfath Plafon PVC Solo"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#beranda');
          }}
        >
          <img
            src="/assets/images/logo/logo-griya-alfath.webp"
            alt="Logo Griya Alfath Plafon PVC Solo"
            width="160"
            height="46"
            style={{ height: '44px', width: 'auto', objectFit: 'contain', display: 'block' }}
          />
        </a>

        {/* Navigasi Desktop (Tanpa CTA tombol agar ramping dan tidak bertumpuk) */}
        <nav>
          <ul className="nav-links">
            <li>
              <a href="#beranda" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#beranda'); }}>
                Beranda
              </a>
            </li>
            <li>
              <a href="#layanan" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#layanan'); }}>
                Layanan
              </a>
            </li>
            <li>
              <a href="#keunggulan" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#keunggulan'); }}>
                Keunggulan
              </a>
            </li>
            <li>
              <a href="#katalog" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#katalog'); }}>
                Katalog
              </a>
            </li>
            <li>
              <a href="#portofolio" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#portofolio'); }}>
                Portofolio
              </a>
            </li>
            <li>
              <a href="#kalkulator" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#kalkulator'); }}>
                Kalkulator
              </a>
            </li>
            <li>
              <a href="#wilayah" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#wilayah'); }}>
                Wilayah
              </a>
            </li>
            <li>
              <a
                href="/blog-page"
                className={`nav-link ${currentView === 'blog' || currentView === 'single-post' ? 'active' : ''}`}
                style={currentView === 'blog' || currentView === 'single-post' ? { color: '#d97706', fontWeight: 700 } : {}}
                onClick={(e) => { e.preventDefault(); handleNavClick('#blog'); }}
              >
                Artikel & Tips
              </a>
            </li>
            <li>
              <a href="#faq" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#faq'); }}>
                FAQ
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile Toggle Button */}
        <div className="nav-actions">
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu navigasi"
            id="nav-mobile-toggle"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Menu Navigasi Mobile Drawer */}
      {isOpen && (
        <div
          style={{
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            padding: '1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <a href="#beranda" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#beranda'); }}>Beranda</a>
          <a href="#layanan" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#layanan'); }}>Layanan</a>
          <a href="#keunggulan" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#keunggulan'); }}>Keunggulan</a>
          <a href="#katalog" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#katalog'); }}>Katalog Motif</a>
          <a href="#portofolio" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#portofolio'); }}>Portofolio Proyek</a>
          <a href="#kalkulator" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#kalkulator'); }}>Kalkulator Biaya</a>
          <a href="#wilayah" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#wilayah'); }}>Wilayah Solo Raya</a>
          <a href="/blog-page" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#blog'); }}>Artikel & Tips Edukasi</a>
          <a href="#faq" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('#faq'); }}>Tanya Jawab (FAQ)</a>
        </div>
      )}
    </header>
  );
}
