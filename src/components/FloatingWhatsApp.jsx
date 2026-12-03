import React, { useState } from 'react';
import { MessageCircle, X, Calculator, MapPin, Package, ShieldCheck, ChevronRight } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  const admins = [
    {
      id: 'admin-1',
      title: 'Admin 1 — Konsultasi & Estimasi Biaya',
      desc: 'Tanya motif, bahan & perkiraan hitungan biaya per m²',
      tag: 'CS Utama (Online)',
      phone: '6282157249454',
      message: 'Halo Admin 1 Griya Alfath, saya ingin konsultasi pilihan motif dan estimasi biaya pemasangan plafon PVC.',
      icon: <Calculator size={18} />,
    },
    {
      id: 'admin-2',
      title: 'Admin 2 — Jadwal Survei & Lapangan',
      desc: 'Booking jadwal pengukuran ruangan & survei lokasi gratis',
      tag: 'Tim Proyek (Online)',
      phone: '6282157249454',
      message: 'Halo Admin 2 Griya Alfath, saya ingin jadwalkan survei pengukuran gratis ke lokasi rumah saya.',
      icon: <MapPin size={18} />,
    },
    {
      id: 'admin-3',
      title: 'Admin 3 — Penjualan Material & Tukang',
      desc: 'Harga grosir per dus/lembar, lis profil & baja ringan',
      tag: 'Divisi Logistik (Online)',
      phone: '6282157249454',
      message: 'Halo Admin 3 Griya Alfath, saya ingin tanya ketersediaan stok material dan harga grosir untuk tukang/toko.',
      icon: <Package size={18} />,
    },
  ];

  return (
    <div style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 1200 }}>
      {/* Modal Popup Multi Admin */}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            bottom: '70px',
            right: 0,
            width: '340px',
            maxWidth: 'calc(100vw - 2rem)',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            boxShadow: '0 20px 40px rgba(15, 23, 42, 0.25)',
            border: '1px solid #e2e8f0',
            overflow: 'hidden',
            animation: 'fadeInUp 0.2s ease-out',
          }}
        >
          {/* Header Popup */}
          <div
            style={{
              background: 'linear-gradient(135deg, #0f172a, #1e293b)',
              color: '#ffffff',
              padding: '1.1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  position: 'relative',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: '#25d366',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                }}
              >
                <MessageCircle size={20} />
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    border: '2px solid #0f172a',
                  }}
                />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700, color: '#ffffff' }}>
                  Customer Support
                </h4>
                <p style={{ margin: 0, fontSize: '0.78rem', color: '#94a3b8' }}>
                  Griya Alfath Group — Respon Cepat
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
              }}
              aria-label="Tutup jendela admin"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body: Pilihan Nomor Admin */}
          <div style={{ padding: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '0.25rem 0.5rem' }}>
              Pilih admin WhatsApp sesuai kebutuhan Anda:
            </p>

            {admins.map((adm) => (
              <a
                key={adm.id}
                href={`https://wa.me/${adm.phone}?text=${encodeURIComponent(adm.message)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 0.95rem',
                  borderRadius: '12px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  textDecoration: 'none',
                  color: '#1e293b',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f0fdf4';
                  e.currentTarget.style.borderColor = '#86efac';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#f8fafc';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: '#e0f2fe',
                      color: '#0284c7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {adm.icon}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                      <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>
                        {adm.title}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.76rem', color: '#64748b', display: 'block', lineHeight: 1.4 }}>
                      {adm.desc}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: '#16a34a', fontWeight: 600, marginTop: '0.25rem', display: 'inline-block' }}>
                      ● {adm.tag}
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} style={{ color: '#94a3b8', flexShrink: 0, marginLeft: '0.5rem' }} />
              </a>
            ))}
          </div>

          {/* Footer Info */}
          <div
            style={{
              padding: '0.65rem 1rem',
              backgroundColor: '#f1f5f9',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.72rem',
              color: '#475569',
            }}
          >
            <ShieldCheck size={14} style={{ color: '#10b981' }} />
            <span>Garansi resmi sertifikat 1 tahun & survei gratis</span>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="floating-wa-btn"
        id="floating-whatsapp-multi-cta"
        aria-label="Buka menu kontak WhatsApp multi admin"
        style={{ border: 'none', cursor: 'pointer' }}
      >
        <div className="pulse-indicator" />
        <MessageCircle size={22} />
        <span>{isOpen ? 'Tutup Pilihan' : 'Chat WhatsApp Admin'}</span>
      </button>
    </div>
  );
}
