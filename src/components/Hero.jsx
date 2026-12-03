import React from 'react';
import { Calculator, MessageCircle, ShieldCheck, Droplets, CheckCircle, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero" id="beranda">
      <div className="container">
        <div className="hero-grid">
          {/* Kolom Teks & Value Proposition */}
          <div className="hero-content">
            <div className="hero-badge-wrap">
              <span className="section-badge">
                <Star size={14} style={{ fill: 'currentColor' }} />
                Spesialis Plafon & Interior #1 Solo Raya
              </span>
            </div>

            <h1 className="hero-title">
              Plafon PVC Solo Mewah,{' '}
              <span className="hero-title-accent">100% Anti Air & Rayap</span>
            </h1>

            <p className="hero-desc">
              Transformasi langit-langit rumah, kantor, dan masjid Anda menjadi lebih megah dan berkelas.
              Dikerjakan oleh teknisi ahli berpengalaman dengan garansi pemasangan presisi di seluruh wilayah Solo Raya.
            </p>

            <div className="hero-buttons">
              <a href="#kalkulator" className="btn btn-primary" id="hero-calc-cta">
                <Calculator size={20} />
                <span>Hitung Estimasi Biaya</span>
              </a>

              <a
                href="https://wa.me/6282157249454?text=Halo%20Griya%20Alfath%2C%20saya%20ingin%20jadwalkan%20survei%20gratis%20pemasangan%20plafon%20PVC"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
                id="hero-wa-cta"
              >
                <MessageCircle size={20} />
                <span>Gratis Survei Lokasi</span>
              </a>
            </div>

            {/* 3 Trust Badges */}
            <div className="trust-badges">
              <div className="trust-badge-item">
                <Droplets size={22} />
                <span>Anti Air & Bocor</span>
              </div>
              <div className="trust-badge-item">
                <ShieldCheck size={22} />
                <span>Anti Rayap Permanen</span>
              </div>
              <div className="trust-badge-item">
                <CheckCircle size={22} />
                <span>Garansi Kerapian</span>
              </div>
            </div>
          </div>

          {/* Kolom Visual Interior Showcase */}
          <div className="hero-showcase">
            <div className="hero-img-card">
              <img
                src="/assets/images/hero/plafon-pvc-interior-pemasangan-053-1280w.webp"
                srcSet="/assets/images/hero/plafon-pvc-interior-pemasangan-053-640w.webp 640w, /assets/images/hero/plafon-pvc-interior-pemasangan-053-960w.webp 960w, /assets/images/hero/plafon-pvc-interior-pemasangan-053-1280w.webp 1280w"
                sizes="(max-width: 768px) 100vw, 550px"
                alt="Contoh Pemasangan Plafon PVC Drop Ceiling Mewah Solo"
                width="640"
                height="480"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            {/* Floating Trust Card */}
            <div className="hero-floating-card">
              <div className="floating-icon-wrap">
                <Star size={26} style={{ fill: 'currentColor' }} />
              </div>
              <div>
                <strong style={{ fontSize: '1.1rem', color: '#0f172a', display: 'block' }}>
                  1.000+ Proyek Terpasang
                </strong>
                <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
                  Rating 4.9/5 di Seluruh Solo Raya
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
