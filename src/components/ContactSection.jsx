import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Solo',
    areaSize: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        // Fallback langsung ke WhatsApp jika server offline
        const text = encodeURIComponent(
          `Halo Griya Alfath, saya ingin pesan survei plafon:\nNama: ${formData.name}\nNo WA: ${formData.phone}\nKota: ${formData.city}\nLuas: ${formData.areaSize} m2\nCatatan: ${formData.notes}`
        );
        window.open(`https://wa.me/6281234567890?text=${text}`, '_blank');
        setSubmitted(true);
      }
    } catch {
      // Fallback langsung ke WhatsApp jika fetch gagal
      const text = encodeURIComponent(
        `Halo Griya Alfath, saya ingin pesan survei plafon:\nNama: ${formData.name}\nNo WA: ${formData.phone}\nKota: ${formData.city}\nLuas: ${formData.areaSize} m2\nCatatan: ${formData.notes}`
      );
      window.open(`https://wa.me/6282157249454?text=${text}`, '_blank');
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section section-dark" id="kontak">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Jadwalkan Survei Lokasi</span>
          <h2 className="section-title">Konsultasikan Plafon Rumah Anda Sekarang</h2>
          <p className="section-subtitle">
            Kunjungi toko workshop kami atau hubungi tim teknisi Griya Alfath untuk survei dan konsultasi gratis ke rumah Anda.
          </p>
        </div>

        <div className="calculator-grid" style={{ alignItems: 'start' }}>
          {/* Kolom Info Toko & Kontak Fisik */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div className="floating-icon-wrap" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
                <MapPin size={24} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '1.15rem', color: '#ffffff', marginBottom: '0.35rem' }}>
                  Lokasi Toko & Workshop
                </strong>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Kantor Utama Griya Alfath — Jl. Raya Delanggu Utara Jl. Mondokaki No.330, Kendon, Karang, Kec. Delanggu, Kabupaten Klaten, Jawa Tengah 57471.
                  (Melayani survei dan pengiriman ke seluruh Solo Raya).
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div className="floating-icon-wrap" style={{ background: 'rgba(37, 211, 102, 0.15)', color: '#25d366' }}>
                <MessageCircle size={24} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '1.15rem', color: '#ffffff', marginBottom: '0.35rem' }}>
                  WhatsApp & Telepon
                </strong>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
                  0821-5724-9454 (Respon Cepat Konsultasi & Jadwal Survei)
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div className="floating-icon-wrap" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
                <Clock size={24} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '1.15rem', color: '#ffffff', marginBottom: '0.35rem' }}>
                  Jam Operasional
                </strong>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
                  Senin - Sabtu: 08.00 - 17.00 WIB (Minggu tetap melayani chat konsultasi)
                </p>
              </div>
            </div>

            <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', marginTop: '0.5rem' }}>
              <img
                src="/assets/images/company/griya-alfath-profil-pemasangan-048-640w.webp"
                alt="Toko Griya Alfath Plafon PVC Solo"
                width="500"
                height="280"
                style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Form Reservasi Survei Gratis */}
          <div
            style={{
              backgroundColor: '#1e293b',
              borderRadius: '18px',
              padding: '2.5rem',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
                <CheckCircle2 size={56} style={{ color: '#10b981', margin: '0 auto 1.25rem auto' }} />
                <h3 style={{ fontSize: '1.5rem', color: '#ffffff', marginBottom: '0.75rem' }}>
                  Permohonan Terkirim!
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.98rem', marginBottom: '1.75rem' }}>
                  Terima kasih, {formData.name}. Tim teknisi Griya Alfath akan segera menghubungi nomor WhatsApp Anda untuk konfirmasi jadwal survei.
                </p>
                <button
                  type="button"
                  className="btn btn-outline-white"
                  onClick={() => setSubmitted(false)}
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '1.35rem', color: '#ffffff', marginBottom: '1.5rem' }}>
                  Formulir Permohonan Survei Gratis
                </h3>

                <div className="calc-input-group">
                  <label className="calc-label" style={{ color: '#cbd5e1' }} htmlFor="contact-name">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    className="calc-input"
                    placeholder="Contoh: Budi Santoso"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="calc-input-group">
                  <label className="calc-label" style={{ color: '#cbd5e1' }} htmlFor="contact-phone">
                    Nomor WhatsApp Aktif *
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    required
                    className="calc-input"
                    placeholder="Contoh: 081234567890"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="calc-input-row calc-input-group">
                  <div style={{ flex: 1 }}>
                    <label className="calc-label" style={{ color: '#cbd5e1' }} htmlFor="contact-city">
                      Kota / Kabupaten
                    </label>
                    <select
                      id="contact-city"
                      className="calc-input"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      style={{ cursor: 'pointer' }}
                    >
                      <option value="Solo">Solo / Surakarta</option>
                      <option value="Sukoharjo">Sukoharjo</option>
                      <option value="Karanganyar">Karanganyar</option>
                      <option value="Klaten">Klaten</option>
                      <option value="Boyolali">Boyolali</option>
                      <option value="Sragen">Sragen</option>
                      <option value="Wonogiri">Wonogiri</option>
                    </select>
                  </div>

                  <div style={{ flex: 1 }}>
                    <label className="calc-label" style={{ color: '#cbd5e1' }} htmlFor="contact-area">
                      Estimasi Luas (m²)
                    </label>
                    <input
                      type="number"
                      id="contact-area"
                      className="calc-input"
                      placeholder="Contoh: 36"
                      value={formData.areaSize}
                      onChange={(e) => setFormData({ ...formData, areaSize: e.target.value })}
                    />
                  </div>
                </div>

                <div className="calc-input-group">
                  <label className="calc-label" style={{ color: '#cbd5e1' }} htmlFor="contact-notes">
                    Catatan / Rencana Ruangan
                  </label>
                  <textarea
                    id="contact-notes"
                    rows="3"
                    className="calc-input"
                    placeholder="Contoh: Ruang tamu model drop ceiling trap 1 + pasang wall panel TV"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                  id="contact-submit-btn"
                  style={{ width: '100%', marginTop: '0.5rem' }}
                >
                  <Send size={18} />
                  <span>{loading ? 'Mengirim Data...' : 'Kirim Permohonan Survei'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
