import React, { useState } from 'react';
import { MessageCircle, Search, Sparkles } from 'lucide-react';

export default function Catalog() {
  const [activeTab, setActiveTab] = useState('all');

  // Koleksi produk katalog dari aset terkonversi
  const catalogItems = [
    {
      id: 'cat-1',
      type: 'wood',
      name: 'Plafon PVC Serat Kayu Jati AF-20001',
      category: 'Motif Kayu',
      img: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-005-640w.webp',
      desc: 'Serat kayu natural hangat, cocok untuk ruang tamu & kamar tidur keluarga',
    },
    {
      id: 'cat-2',
      type: 'wood',
      name: 'Plafon PVC Woodgrain Oak AF-20081',
      category: 'Motif Kayu',
      img: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-004-640w.webp',
      desc: 'Gradasi kayu cokelat modern minimalis dengan finishing doff halus',
    },
    {
      id: 'cat-3',
      type: 'marble',
      name: 'Plafon PVC Marmer Putih Carrara IF-20102',
      category: 'Marmer Mewah',
      img: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-001-640w.webp',
      desc: 'Motif marmer putih berurat emas / abu-abu, memberikan kesan luas dan megah',
    },
    {
      id: 'cat-4',
      type: 'marble',
      name: 'Plafon PVC Marmer Glaze AF-20124',
      category: 'Marmer Mewah',
      img: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-002-640w.webp',
      desc: 'Kilau marmer elegan tahan noda dengan pantulan cahaya lampu yang mewah',
    },
    {
      id: 'cat-5',
      type: 'lis',
      name: 'Lis Pigura JANUR 6cm & 8cm',
      category: 'Lis Pigura',
      img: '/assets/images/catalog/katalog-plafon-pvc-lis-molding-003-640w.webp',
      desc: 'Profil pigura dinding dan tepi plafon motif klasik elegan',
    },
    {
      id: 'cat-6',
      type: 'lis',
      name: 'Lis Pigura Siku JANUR 3, 4, 5.5cm',
      category: 'Lis Pigura',
      img: '/assets/images/catalog/katalog-plafon-pvc-lis-molding-006-640w.webp',
      desc: 'Lis penutup sudut plafon dan dinding untuk hasil pertemuan yang rapi',
    },
    {
      id: 'cat-7',
      type: 'wpc',
      name: 'Wall Panel WPC J-Series 1-16',
      category: 'Wall Panel WPC',
      img: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-008-640w.webp',
      desc: 'Panel kisi-kisi komposit kayu 3D fluted untuk aksen dinding & backdrop TV',
    },
    {
      id: 'cat-8',
      type: 'wpc',
      name: 'Wall Panel WPC WP-Series 9 Nat',
      category: 'Wall Panel WPC',
      img: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-012-640w.webp',
      desc: 'Kisi dinding rapat estetik bernuansa kayu Jepang modern',
    },
  ];

  const filteredItems = activeTab === 'all'
    ? catalogItems
    : catalogItems.filter(item => item.type === activeTab);

  return (
    <section className="section" id="katalog">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Katalog Produk & Motif</span>
          <h2 className="section-title">Pilihan Motif Plafon PVC & Interior</h2>
          <p className="section-subtitle">
            Tersedia puluhan variasi motif serat kayu, marmer mewah, lis profil, hingga wall panel WPC siap pasang untuk hunian impian Anda.
          </p>
        </div>

        {/* Tab Filter Interaktif */}
        <div className="catalog-filter-bar">
          <button
            type="button"
            className={`filter-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            Semua Produk ({catalogItems.length})
          </button>
          <button
            type="button"
            className={`filter-btn ${activeTab === 'wood' ? 'active' : ''}`}
            onClick={() => setActiveTab('wood')}
          >
            Motif Serat Kayu
          </button>
          <button
            type="button"
            className={`filter-btn ${activeTab === 'marble' ? 'active' : ''}`}
            onClick={() => setActiveTab('marble')}
          >
            Motif Marmer Mewah
          </button>
          <button
            type="button"
            className={`filter-btn ${activeTab === 'wpc' ? 'active' : ''}`}
            onClick={() => setActiveTab('wpc')}
          >
            Wall Panel WPC
          </button>
          <button
            type="button"
            className={`filter-btn ${activeTab === 'lis' ? 'active' : ''}`}
            onClick={() => setActiveTab('lis')}
          >
            Lis Pigura & Molding
          </button>
        </div>

        {/* Grid Kartu Produk */}
        <div className="catalog-grid balanced-grid" data-count={filteredItems.length}>
          {filteredItems.map((item) => (
            <div className="catalog-card" key={item.id}>
              <div className="catalog-img-wrap">
                <img
                  src={item.img}
                  alt={item.name}
                  width="300"
                  height="300"
                  loading="lazy"
                />
              </div>
              <div className="catalog-body">
                <span className="catalog-category">{item.category}</span>
                <h3 className="catalog-name">{item.name}</h3>
                <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: '1.25rem' }}>
                  {item.desc}
                </p>

                <div className="catalog-actions">
                  <a
                    href={`https://wa.me/6282157249454?text=Halo%20Griya%20Alfath%2C%20saya%20tertarik%20dengan%20katalog%20${encodeURIComponent(item.name)}.%20Mohon%20info%20harga%20dan%20ketersediaan.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-wa"
                    style={{ width: '100%', padding: '0.65rem 1rem', fontSize: '0.88rem' }}
                  >
                    <MessageCircle size={16} />
                    <span>Tanya Motif Ini</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
