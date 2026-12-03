import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function Services() {
  const services = [
    {
      tag: 'Layanan Utama',
      title: 'Pemasangan Plafon PVC Solo',
      desc: 'Instalasi plafon PVC model flat minimalis, drop ceiling 1-2 trap, hingga variasi indirect lighting LED strip untuk ruang tamu, kamar tidur, teras, dan masjid.',
      img: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-101-640w.webp',
      alt: 'Jasa Pemasangan Plafon PVC Solo',
      features: ['Drop Ceiling 3D', 'Lampu LED Tersembunyi', 'Garansi Kerapian'],
    },
    {
      tag: 'Dinding Estetis',
      title: 'Wall Panel WPC & Kisi-Kisi Kayu',
      desc: 'Pemasangan panel dinding kayu komposit fluted WPC untuk backdrop TV, aksen kamar tidur, lobi kantor, dan peredam estetis interior modern.',
      img: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-008-640w.webp',
      alt: 'Pemasangan Wall Panel WPC Solo',
      features: ['Tampilan Mewah 3D', 'Anti Rayap & Lembab', 'Pilihan Warna Natural'],
    },
    {
      tag: 'Ornamen & List',
      title: 'Lis Molding & Lis Pigura',
      desc: 'Pemasangan lis profil siku, lis pigura Janur Series, dan lis dinding klasik maupun modern untuk mempercantik sudut pertemuan plafon dan dinding.',
      img: '/assets/images/catalog/katalog-plafon-pvc-lis-molding-003-640w.webp',
      alt: 'Pemasangan Lis Molding Plafon Solo',
      features: ['Janur Lis Pigura', 'Sudut Presisi 45°', 'Berbagai Ukuran Profil'],
    },
    {
      tag: 'Konstruksi Kuat',
      title: 'Rangka Hollow Galvalum & Baja Ringan',
      desc: 'Pemasangan rangka plafon hollow 2x4 & 4x4 anti karat serta konstruksi rangka atap baja ringan Kencana / Bukit Truss yang teruji kokoh.',
      img: '/assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-640w.webp',
      alt: 'Rangka Hollow Galvalum Plafon Solo',
      features: ['Ketebalan Standar SNI', 'Anti Karat & Rayap', 'Jarak Rangka Rapat & Rata'],
    },
    {
      tag: 'Interior Datar',
      title: 'Plafon Gypsum & Akustik',
      desc: 'Melayani pemasangan plafon gypsum flat mulus menggunakan papan Jayaboard / Elephant untuk ruang pertemuan, kantor, dan rumah tinggal.',
      img: '/assets/images/catalog/katalog-plafon-pvc-gypsum-036-640w.webp',
      alt: 'Pemasangan Plafon Gypsum Solo',
      features: ['Kompon Rata Sempurna', 'Rangka Presisi', 'Finishing Cat Halus'],
    },
    {
      tag: 'Grosir & Retail',
      title: 'Suplai Material & Eceran Toko',
      desc: 'Melayani pembelian papan PVC grosir per dus atau meteran, lis profil, baut SDS, dan aksesoris plafon untuk kontraktor, tukang, dan pemilik rumah.',
      img: '/assets/images/company/griya-alfath-profil-pemasangan-048-640w.webp',
      alt: 'Toko Material Plafon PVC Solo Griya Alfath',
      features: ['Harga Grosir Bersaing', 'Stok Selalu Ready', 'Bisa Kirim ke Lokasi'],
    },
  ];

  return (
    <section className="section" id="layanan" style={{ backgroundColor: '#f1f5f9' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Jangkauan Layanan</span>
          <h2 className="section-title">Solusi Lengkap Interior & Plafon Rumah Anda</h2>
          <p className="section-subtitle">
            Mulai dari pengadaan material berkualitas tinggi hingga jasa pemasangan bergaransi oleh tenaga ahli berpengalaman di Solo Raya.
          </p>
        </div>

        <div className="services-grid balanced-grid" data-count={services.length}>
          {services.map((srv, idx) => (
            <div className="service-card" key={idx}>
              <div className="service-thumb">
                <img
                  src={srv.img}
                  alt={srv.alt}
                  width="400"
                  height="220"
                  loading="lazy"
                />
              </div>
              <div className="service-body">
                <span className="service-tag">{srv.tag}</span>
                <h3 className="service-title">{srv.title}</h3>
                <p className="service-desc">{srv.desc}</p>

                <div style={{ marginBottom: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {srv.features.map((f, i) => (
                    <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: '#475569' }}>
                      <Check size={14} style={{ color: '#d97706' }} />
                      {f}
                    </span>
                  ))}
                </div>

                <a
                  href={`https://wa.me/6282157249454?text=Halo%20Griya%20Alfath%2C%20saya%20tertarik%20dengan%20layanan%20${encodeURIComponent(srv.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-link"
                >
                  <span>Konsultasi Layanan Ini</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
