import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'Berapa biaya pasang plafon PVC per meter terima jadi di Solo Raya?',
      a: 'Harga pasang plafon PVC terima jadi berkisar antara Rp 150.000 hingga Rp 250.000 per meter persegi, tergantung model (flat standar, drop ceiling 1 trap, atau drop ceiling 2 trap mewah). Biaya ini sudah mencakup material papan PVC, rangka hollow galvalum, lis dinding, baut/skrup, dan upah tenaga pasang ahli bergaransi.',
    },
    {
      q: 'Mengapa plafon PVC jauh lebih unggul dibandingkan gypsum atau triplek?',
      a: 'Plafon PVC 100% tahan terhadap air dan tidak lapuk dimakan rayap. Jika atap rumah Anda mengalami kebocoran genteng, plafon PVC tidak akan hancur atau meninggalkan noda kuning seperti gypsum. Selain itu, plafon PVC tidak perlu dicat ulang berkala dan mudah dibersihkan hanya dengan kain lap.',
    },
    {
      q: 'Berapa lama estimasi waktu pemasangan untuk satu rumah tinggal?',
      a: 'Untuk rumah ukuran standar (luas 40-70 m²), proses pengerjaan biasanya memakan waktu sekitar 2 hingga 4 hari kerja oleh tim teknisi kami yang berpengalaman, tergantung pada tingkat kerumitan desain drop ceiling dan jumlah ruangan.',
    },
    {
      q: 'Apakah plafon PVC aman dan tidak berbau menyengat?',
      a: 'Sangat aman. Papan plafon PVC Griya Alfath menggunakan formulasi kualitas ramah lingkungan tanpa bau kimia menyengat, serta memiliki karakteristik tahan api (fire retardant) yang tidak merambatkan nyala api jika terjadi korsleting listrik.',
    },
    {
      q: 'Bagaimana cara menjadwalkan survei pengukuran ke rumah saya?',
      a: 'Sangat mudah! Anda cukup menghubungi kami melalui WhatsApp atau formulir di website ini. Tim kami akan segera mengatur jadwal kedatangan langsung ke lokasi rumah Anda di wilayah Solo Raya untuk pengukuran dan konsultasi motif secara GRATIS tanpa komitmen biaya apapun.',
    },
  ];

  return (
    <section className="section" id="faq" style={{ backgroundColor: '#ffffff' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Pertanyaan Umum</span>
          <h2 className="section-title">Hal yang Sering Ditanyakan</h2>
          <p className="section-subtitle">
            Informasi lengkap seputar material, estimasi pengerjaan, dan layanan survei gratis Griya Alfath.
          </p>
        </div>

        <div className="faq-container">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div className={`faq-item ${isOpen ? 'open' : ''}`} key={idx}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp size={20} color="#d97706" /> : <ChevronDown size={20} />}
                </button>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
