import React, { useState } from 'react';
import { Calculator, MessageCircle, Check, Info } from 'lucide-react';

export default function CostCalculator() {
  const [length, setLength] = useState(4);
  const [width, setWidth] = useState(3);
  const [packageType, setPackageType] = useState('standard');

  const packages = {
    standard: {
      name: 'Paket Flat Minimalis Biasa',
      price: 185000,
      desc: 'Plafon PVC standar motif pilihan + hollow galvalum + lis dinding + jasa pasang terima jadi.',
    },
    'drop-ceiling': {
      name: 'Paket Drop Ceiling (1 Trap)',
      price: 250000,
      desc: 'Model trap bertingkat 3D (1 trap) + rangka ganda + lis mewah + jalur lampu tersembunyi.',
    },
    'luxury-led': {
      name: 'Paket Luxury Drop Ceiling',
      price: 350000,
      desc: 'Model luxury trap bertingkat + lis pigura Janur mewah + instalasi jalur lampu LED strip ambient.',
    },
  };

  const p = Math.max(1, parseFloat(length) || 0);
  const l = Math.max(1, parseFloat(width) || 0);

  const areaM2 = Math.round(p * l * 100) / 100;
  const perimeterM = Math.round(2 * (p + l) * 100) / 100;

  const currentPkg = packages[packageType] || packages.standard;
  const estimatedCost = Math.round(areaM2 * currentPkg.price);

  // Estimasi kebutuhan fisik bahan
  const panelCount = Math.ceil((areaM2 / 0.8) * 1.1);
  const hollowCount = Math.ceil(areaM2 * 0.85);
  const lisCount = Math.ceil(perimeterM / 4);

  const waMessage = encodeURIComponent(
    `Halo Griya Alfath Plafon PVC Solo,\nSaya sudah menghitung estimasi biaya di website:\n\n` +
    `• Ukuran Ruangan: ${p}m x ${l}m (${areaM2} m²)\n` +
    `• Pilihan Paket: ${currentPkg.name}\n` +
    `• Total Estimasi: Rp ${estimatedCost.toLocaleString('id-ID')}\n\n` +
    `Apakah bisa jadwalkan survei lokasi gratis ke rumah saya? Terima kasih!`
  );

  return (
    <section className="section" id="kalkulator" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Simulasi Biaya Transparan</span>
          <h2 className="section-title">Kalkulator Estimasi Biaya Plafon PVC</h2>
          <p className="section-subtitle">
            Hitung perkiraan biaya pemasangan terima jadi untuk ruangan Anda dalam hitungan detik. Tanpa biaya tersembunyi.
          </p>
        </div>

        <div className="calculator-card">
          <div className="calculator-grid">
            {/* Form Input Dimensi & Paket */}
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calculator size={22} style={{ color: '#d97706' }} />
                1. Masukkan Ukuran Ruangan
              </h3>

              <div className="calc-input-row calc-input-group">
                <div style={{ flex: 1 }}>
                  <label className="calc-label" htmlFor="calc-length">Panjang (Meter)</label>
                  <input
                    type="number"
                    id="calc-length"
                    className="calc-input"
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    min="1"
                    step="0.5"
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label className="calc-label" htmlFor="calc-width">Lebar (Meter)</label>
                  <input
                    type="number"
                    id="calc-width"
                    className="calc-input"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    min="1"
                    step="0.5"
                  />
                </div>
              </div>

              <div className="calc-input-group" style={{ marginTop: '2rem' }}>
                <label className="calc-label">2. Pilih Model & Paket Pemasangan</label>
                <div className="package-selector">
                  {Object.entries(packages).map(([key, item]) => (
                    <div
                      key={key}
                      className={`package-option ${packageType === key ? 'selected' : ''}`}
                      onClick={() => setPackageType(key)}
                    >
                      <input
                        type="radio"
                        name="packageRadio"
                        className="package-radio"
                        checked={packageType === key}
                        onChange={() => setPackageType(key)}
                      />
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                          <span className="package-title">{item.name}</span>
                          <span className="package-price">Rp {item.price.toLocaleString('id-ID')} /m²</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Hasil Perhitungan Panel */}
            <div className="calc-result-panel">
              <div>
                <div className="calc-result-header">
                  <span className="result-area-badge">
                    Luas Ruangan: {areaM2} m² • Keliling: {perimeterM} m
                  </span>
                  <div style={{ fontSize: '0.9rem', color: '#cbd5e1', marginBottom: '0.35rem' }}>
                    Total Estimasi Biaya (Terima Jadi):
                  </div>
                  <div className="result-total-price">
                    Rp {estimatedCost.toLocaleString('id-ID')}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '0.35rem' }}>
                    *Sudah termasuk bahan papan PVC, rangka hollow galvalum, lis, & upah tukang.
                  </div>
                </div>

                <div style={{ marginBottom: '1.25rem' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#f59e0b', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
                    Perkiraan Kebutuhan Material:
                  </div>
                  <ul className="result-breakdown-list">
                    <li className="result-breakdown-item">
                      <span>Papan Plafon PVC (p x 4m)</span>
                      <strong>± {panelCount} lembar</strong>
                    </li>
                    <li className="result-breakdown-item">
                      <span>Rangka Hollow Galvalum (4m)</span>
                      <strong>± {hollowCount} batang</strong>
                    </li>
                    <li className="result-breakdown-item">
                      <span>Lis Dinding / Profil (4m)</span>
                      <strong>± {lisCount} batang</strong>
                    </li>
                    <li className="result-breakdown-item">
                      <span>Layanan Survei & Konsultasi</span>
                      <strong style={{ color: '#10b981' }}>GRATIS 100%</strong>
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <a
                  href={`https://wa.me/6282157249454?text=${waMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa"
                  id="calc-send-wa-btn"
                  style={{ width: '100%', padding: '0.95rem 1.25rem' }}
                >
                  <MessageCircle size={20} />
                  <span>Kirim Hitungan Ini ke WhatsApp</span>
                </a>
                <p style={{ textAlign: 'center', fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.75rem' }}>
                  Tim kami akan memeriksa dan mengatur jadwal survei pengukuran langsung ke rumah Anda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
