import React, { useState } from 'react';
import { Eye, MapPin } from 'lucide-react';

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 'p-1',
      type: 'living',
      title: 'Plafon PVC Drop Ceiling Ruang Tamu',
      location: 'Tawangsari, Sukoharjo',
      img: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-101-640w.webp',
      tag: 'Ruang Tamu',
    },
    {
      id: 'p-2',
      type: 'living',
      title: 'Plafon Motif Serat Kayu Drop Trap LED',
      location: 'Colomadu, Karanganyar',
      img: '/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-112-640w.webp',
      tag: 'Ruang Tamu',
    },
    {
      id: 'p-3',
      type: 'bedroom',
      title: 'Plafon PVC Flat Minimalis Kamar Utama',
      location: 'Banjarsari, Surakarta',
      img: '/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-115-640w.webp',
      tag: 'Kamar Tidur',
    },
    {
      id: 'p-4',
      type: 'public',
      title: 'Instalasi Plafon Drop Ceiling Masjid & Aula',
      location: 'Delanggu, Klaten',
      img: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-111-640w.webp',
      tag: 'Masjid & Kantor',
    },
    {
      id: 'p-5',
      type: 'bedroom',
      title: 'Plafon PVC Marmer Elegan Kamar Tidur',
      location: 'Kartasura, Sukoharjo',
      img: '/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-116-640w.webp',
      tag: 'Kamar Tidur',
    },
    {
      id: 'p-6',
      type: 'public',
      title: 'Plafon PVC Drop Ceiling Ruang Rapat Kantor',
      location: 'Boyolali Kota',
      img: '/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-117-640w.webp',
      tag: 'Masjid & Kantor',
    },
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(item => item.type === filter);

  return (
    <section className="section" id="portofolio" style={{ backgroundColor: '#ffffff' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Galeri Hasil Pemasangan</span>
          <h2 className="section-title">Portofolio Proyek Riil di Solo Raya</h2>
          <p className="section-subtitle">
            Bukti nyata hasil kerja rapi teknisi Griya Alfath pada berbagai jenis ruangan rumah tinggal, kantor, dan sarana ibadah.
          </p>
        </div>

        {/* Filter Tab Portofolio */}
        <div className="catalog-filter-bar">
          <button
            type="button"
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Semua Proyek ({projects.length})
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'living' ? 'active' : ''}`}
            onClick={() => setFilter('living')}
          >
            Ruang Tamu
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'bedroom' ? 'active' : ''}`}
            onClick={() => setFilter('bedroom')}
          >
            Kamar Tidur
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'public' ? 'active' : ''}`}
            onClick={() => setFilter('public')}
          >
            Masjid & Kantor
          </button>
        </div>

        {/* Grid Galeri */}
        <div className="portfolio-grid balanced-grid" data-count={filteredProjects.length}>
          {filteredProjects.map((item) => (
            <div className="portfolio-item" key={item.id}>
              <img
                src={item.img}
                alt={item.title}
                width="400"
                height="300"
                loading="lazy"
              />
              <div className="portfolio-overlay">
                <span className="portfolio-tag">{item.tag}</span>
                <h3 className="portfolio-title">{item.title}</h3>
                <span style={{ fontSize: '0.85rem', color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.35rem' }}>
                  <MapPin size={14} style={{ color: '#d97706' }} />
                  {item.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
