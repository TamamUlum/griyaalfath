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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
