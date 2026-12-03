import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Bpk. H. Sukamto',
      location: 'Colomadu, Karanganyar',
      role: 'Pemilik Rumah Tinggal',
      review: 'Pemasangan plafon drop ceiling ruang tamu sangat rapi dan presisi. Dulu sering pusing plafon gypsum lama jebol kena bocor air hujan, sekarang pakai PVC dari Griya Alfath rumah kelihatan seperti hotel mewah dan bebas bocor.',
    },
    {
      name: 'Ibu Ratna Dewi',
      location: 'Solo Baru, Sukoharjo',
      role: 'Renovasi Rumah Minimalis',
      review: 'Pelayanannya cepat sekali, minta survei hari ini besok langsung datang tukangnya ukur ruangan. Motif kayunya kelihatan alami banget dan harganya sangat masuk akal dibanding toko lain. Mantap!',
    },
    {
      name: 'Bpk. Budi Santoso',
      location: 'Delanggu, Klaten',
      role: 'Pengurus Masjid',
      review: 'Alhamdulillah pemasangan plafon untuk masjid desa kami selesai tepat waktu sebelum bulan Ramadhan. Hasilnya kencang, lampu LED tersembunyi terpasang rapi, dan jamaah sangat nyaman.',
    },
    {
      name: 'Bpk. Hendra Kurniawan',
      location: 'Boyolali Kota',
      role: 'Pemilik Ruko & Kantor',
      review: 'Wall panel WPC di backdrop meja resepsionis dan plafon kantor hasilnya luar biasa elegan. Tukangnya profesional, bersih, dan komunikatif saat proses pengerjaan. Sangat direkomendasikan.',
    },
  ];

  return (
    <section className="section" style={{ backgroundColor: '#f1f5f9' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Kepuasan Pelanggan</span>
          <h2 className="section-title">Apa Kata Konsumen Griya Alfath?</h2>
          <p className="section-subtitle">
            Kepercayaan ratusan pemilik rumah, kantor, dan instansi di Solo Raya atas kualitas material dan dedikasi kerapian teknisi kami.
          </p>
        </div>

        <div className="testimonials-grid balanced-grid" data-count={reviews.length}>
          {reviews.map((r, idx) => (
            <div className="feature-card" key={idx} style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', gap: '0.25rem', color: '#f59e0b', marginBottom: '1rem' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} style={{ fill: 'currentColor' }} />
                ))}
              </div>
              <p style={{ fontStyle: 'italic', color: '#475569', fontSize: '0.94rem', marginBottom: '1.5rem', lineHeight: '1.65' }}>
                "{r.review}"
              </p>
              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
                <strong style={{ display: 'block', fontSize: '1rem', color: '#0f172a' }}>{r.name}</strong>
                <span style={{ fontSize: '0.82rem', color: '#64748b' }}>{r.role} • {r.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
