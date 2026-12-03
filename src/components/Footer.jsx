import React from 'react';
import { Phone, MapPin, Mail, MessageCircle, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
              <img
                src="/assets/images/logo/logo-griya-alfath.webp"
                alt="Logo Griya Alfath Plafon PVC Solo"
                height="46"
                style={{ height: '46px', width: 'auto', objectFit: 'contain' }}
              />
            </div>
            <p>
              Unit Griya Alfath — Toko material & jasa spesialis pemasangan plafon PVC, wall panel WPC, lis profil molding, dan konstruksi rangka hollow baja ringan terpercaya di seluruh Solo Raya.
            </p>
            <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', fontSize: '0.88rem', fontWeight: '600' }}>
              <ShieldCheck size={18} />
              <span>Garansi Kerapian & Material Anti Rayap</span>
            </div>
          </div>

          {/* Navigasi Cepat */}
          <div>
            <h4 className="footer-title">Navigasi Halaman</h4>
            <ul className="footer-links">
              <li><a href="#beranda">Beranda</a></li>
              <li><a href="#keunggulan">Keunggulan Plafon PVC</a></li>
              <li><a href="#layanan">Layanan Pemasangan</a></li>
              <li><a href="#katalog">Katalog Motif & Produk</a></li>
              <li><a href="#portofolio">Portofolio Hasil Kerja</a></li>
              <li><a href="#kalkulator">Kalkulator Estimasi Biaya</a></li>
              <li><a href="#blog">Artikel & Edukasi</a></li>
              <li><a href="#faq">Tanya Jawab (FAQ)</a></li>
            </ul>
          </div>

          {/* Layanan Kami */}
          <div>
            <h4 className="footer-title">Layanan Unggulan</h4>
            <ul className="footer-links">
              <li><a href="#layanan">Plafon PVC Drop Ceiling</a></li>
              <li><a href="#layanan">Plafon Flat Minimalis</a></li>
              <li><a href="#layanan">Wall Panel WPC Fluted</a></li>
              <li><a href="#layanan">Lis Pigura Janur Series</a></li>
              <li><a href="#layanan">Rangka Hollow Galvalum</a></li>
              <li><a href="#layanan">Pemasangan Plafon Masjid</a></li>
              <li><a href="#layanan">Grosir & Retail Material</a></li>
            </ul>
          </div>

          {/* Wilayah Layanan */}
          <div>
            <h4 className="footer-title">Jangkauan Solo Raya</h4>
            <p style={{ fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '1rem' }}>
              Melayani survei pengukuran gratis ke seluruh kecamatan di:
            </p>
            <ul className="footer-links" style={{ fontSize: '0.86rem' }}>
              <li>Kota Solo / Surakarta</li>
              <li>Kabupaten Sukoharjo & Solo Baru</li>
              <li>Kabupaten Karanganyar & Colomadu</li>
              <li>Kabupaten Klaten & Delanggu</li>
              <li>Kabupaten Boyolali</li>
              <li>Kabupaten Sragen</li>
              <li>Kabupaten Wonogiri</li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Plafon PVC Solo — Griya Alfath. Hak Cipta Dilindungi Undang-Undang.</p>
          <p style={{ color: '#64748b' }}>
            Solusi Plafon Modern Mewah, Tahan Air & Bebas Rayap Seumur Hidup.
          </p>
        </div>
      </div>
    </footer>
  );
}
