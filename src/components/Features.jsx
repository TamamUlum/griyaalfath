import React from 'react';
import { Droplet, BugOff, FlameKindling, Sparkles, Palette, Wrench } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Droplet size={28} />,
      title: '100% Tahan Air & Lembab',
      desc: 'Bebas khawatir saat atap genteng bocor. Plafon tidak akan lapuk, berjamur, atau meninggalkan noda kuning kecokelatan seperti material gypsum tradisional.',
    },
    {
      icon: <BugOff size={28} />,
      title: 'Anti Rayap Permanen',
      desc: 'Terbuat dari formulasi polivinil klorida sintetis murni bermutu tinggi yang sama sekali tidak dapat dimakan oleh rayap maupun serangga pengerat.',
    },
    {
      icon: <FlameKindling size={28} />,
      title: 'Tidak Merambat Api (Fire Retardant)',
      desc: 'Material memiliki sifat padam mandiri jika terkena api sehingga tidak menyebarkan kobaran ke seluruh ruangan hunian Anda.',
    },
    {
      icon: <Sparkles size={28} />,
      title: 'Perawatan Mudah & Hemat Biaya',
      desc: 'Tidak memerlukan pengecatan ulang berkala. Cukup dibersihkan dengan kain lap basah atau kemoceng, kilau estetika bertahan hingga belasan tahun.',
    },
    {
      icon: <Palette size={28} />,
      title: 'Ratusan Pilihan Motif Mewah',
      desc: 'Koleksi motif serat kayu natural, marmer gloss Italia, putih minimalis, hingga aksen hologram 3D yang siap dipadukan dengan konsep interior modern.',
    },
    {
      icon: <Wrench size={28} />,
      title: 'Teknisi Ahli & Rangka Kokoh',
      desc: 'Didukung rangka hollow galvalum berkualitas dan tim spesialis dengan standar presisi tinggi, memastikan pemasangan rata, kencang, dan bergaransi.',
    },
  ];

  return (
    <section className="section" id="keunggulan">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Solusi Interior Terbaik</span>
          <h2 className="section-title">Mengapa Memilih Plafon PVC Griya Alfath?</h2>
          <p className="section-subtitle">
            Kombinasi sempurna antara estetika kemewahan hunian modern dan ketahanan material jangka panjang tanpa repot perbaikan berkala.
          </p>
        </div>

        <div className="features-grid balanced-grid" data-count={features.length}>
          {features.map((item, idx) => (
            <div className="feature-card" key={idx}>
              <div className="feature-icon-box">{item.icon}</div>
              <h3 className="feature-title">{item.title}</h3>
              <p className="feature-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
