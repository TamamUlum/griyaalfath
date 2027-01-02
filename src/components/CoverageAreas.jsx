import React from 'react';
import { MapPin, CheckCircle2 } from 'lucide-react';

export default function CoverageAreas() {
  const areas = [
    {
      city: 'Solo / Surakarta',
      districts: 'Banjarsari, Jebres, Laweyan, Pasar Kliwon, Serengan, Manahan, Solo Baru.',
      badge: 'Respon Cepat 24 Jam',
    },
    {
      city: 'Sukoharjo',
      districts: 'Kartasura, Grogol, Baki, Mojolaban, Sukoharjo Kota, Tawangsari, Nguter.',
      badge: 'Gratis Survei Lokasi',
    },
    {
      city: 'Karanganyar',
      districts: 'Colomadu, Jaten, Karanganyar Kota, Tasikmadu, Kebakkramat, Gondangrejo.',
      badge: 'Gratis Survei Lokasi',
    },
    {
      city: 'Klaten',
      districts: 'Delanggu, Klaten Utara, Klaten Tengah, Ceper, Polanharjo, Juwiring, Pedan.',
      badge: 'Dekat Workshop Utama',
    },
    {
      city: 'Boyolali',
      districts: 'Boyolali Kota, Ngemplak, Banyudono, Mojosongo, Teras, Sawit, Sambi.',
      badge: 'Gratis Survei Lokasi',
    },
    {
      city: 'Sragen',
      districts: 'Sragen Kota, Masaran, Sidoharjo, Gemolong, Kalijambe, Karangmalang.',
      badge: 'Gratis Survei Lokasi',
    },
    {
      city: 'Wonogiri',
      districts: 'Wonogiri Kota, Selogiri, Ngadirojo, Wuryantoro, Pracimantoro.',
      badge: 'Gratis Survei Lokasi',
    },
  ];

  return (
    <section className="section" id="wilayah" style={{ backgroundColor: '#ffffff' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Jangkauan Wilayah Solo Raya</span>
          <h2 className="section-title">Melayani Pemasangan Plafon PVC Se-Solo Raya</h2>
          <p className="section-subtitle">
            Tim teknisi Griya Alfath siap datang langsung ke lokasi rumah atau proyek Anda untuk pengukuran presisi dan konsultasi motif tanpa dipungut biaya.
          </p>
        </div>

        <div className="areas-grid balanced-grid" data-count={areas.length}>
          {areas.map((item, idx) => (
            <div className="area-card" key={idx}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <h3 className="area-city-name">
                  <MapPin size={20} />
                  <span>{item.city}</span>
                </h3>
              </div>
              <p className="area-districts">{item.districts}</p>
              <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', fontWeight: '700', color: '#10b981' }}>
                <CheckCircle2 size={15} />
                <span>{item.badge}</span>
              </div>
              <a
                href={`https://wa.me/6282157249454?text=${encodeURIComponent(
                  `Halo Griya Alfath, saya di area ${item.city} ingin konsultasi material & pemasangan plafon PVC.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ marginTop: '0.9rem', width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', fontSize: '0.85rem' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c.01-4.54 3.7-8.23 8.25-8.23m-2.52 3.66c-.2 0-.53.08-.8.37-.27.29-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.09 3.19 5.07 4.47.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51z" />
                </svg>
                <span>Konsultasi {item.city}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
