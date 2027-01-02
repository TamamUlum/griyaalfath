import { useState } from 'react';

interface RoomItem {
  id: number;
  name: string;
  length: string;
  width: string;
}

interface MaterialServiceOption {
  id: string;
  group: 'paket' | 'kategori';
  name: string;
  priceMin: number;
  priceMax: number;
  desc: string;
}

const MATERIAL_SERVICE_OPTIONS: MaterialServiceOption[] = [
  {
    id: 'paket-flat-minimalis',
    group: 'paket',
    name: 'Paket Flat Minimalis Biasa',
    priceMin: 185000,
    priceMax: 185000,
    desc: 'Plafon PVC standar motif pilihan + hollow galvalum + lis dinding + jasa pasang terima jadi.',
  },
  {
    id: 'paket-drop-ceiling-1-trap',
    group: 'paket',
    name: 'Paket Drop Ceiling (1 Trap)',
    priceMin: 250000,
    priceMax: 250000,
    desc: 'Model trap bertingkat 3D (1 trap) + rangka ganda + lis mewah + jalur lampu tersembunyi.',
  },
  {
    id: 'paket-luxury-drop-ceiling',
    group: 'paket',
    name: 'Paket Luxury Drop Ceiling',
    priceMin: 350000,
    priceMax: 350000,
    desc: 'Model luxury trap bertingkat + lis pigura Janur mewah + instalasi jalur lampu LED strip ambient.',
  },
  {
    id: 'pvc-standar',
    group: 'kategori',
    name: 'Plafon PVC Minimalis Modern',
    priceMin: 145000,
    priceMax: 165000,
    desc: 'Panel PVC polos, doff, atau motif simpel dengan rangka hollow galvalum tahan karat.',
  },
  {
    id: 'pvc-premium',
    group: 'kategori',
    name: 'Plafon PVC Premium Motif Kayu',
    priceMin: 175000,
    priceMax: 195000,
    desc: 'Motif serat kayu bertekstur dengan lapisan laminasi tebal untuk tampilan interior hangat.',
  },
  {
    id: 'pvc-drop-ceiling',
    group: 'kategori',
    name: 'Plafon PVC Model Drop Ceiling',
    priceMin: 195000,
    priceMax: 235000,
    desc: 'Desain trap bertingkat dengan dudukan lampu LED strip tersembunyi.',
  },
  {
    id: 'gypsum',
    group: 'kategori',
    name: 'Plafon Gypsum Board Rapi',
    priceMin: 110000,
    priceMax: 135000,
    desc: 'Papan gypsum SNI dengan sambungan kompon halus siap finishing cat.',
  },
  {
    id: 'wpc-wall',
    group: 'kategori',
    name: 'Wall Panel WPC & Kisi Dinding',
    priceMin: 210000,
    priceMax: 260000,
    desc: 'Pelapis dinding fluted modern untuk ruang keluarga, backdrop TV, maupun lobi usaha.',
  },
  {
    id: 'baja-ringan',
    group: 'kategori',
    name: 'Kanopi & Rangka Baja Ringan',
    priceMin: 170000,
    priceMax: 225000,
    desc: 'Konstruksi rangka atap dan kanopi baja ringan SNI tahan rayap dan korosi.',
  },
];

const ROOM_SUGGESTIONS = [
  'Ruang Tamu',
  'Ruang Keluarga',
  'Kamar Tidur Utama',
  'Kamar Tidur Anak',
  'Dapur',
  'Ruang Makan',
  'Teras Depan',
  'Ruang Kerja',
  'Kamar Mandi',
  'Mushola',
];

const formatRp = (val: number) => `Rp ${Math.round(val).toLocaleString('id-ID')}`;

export default function GriyaAlfathCalculator() {
  const [selectedOptionId, setSelectedOptionId] = useState('paket-flat-minimalis');
  const [rooms, setRooms] = useState<RoomItem[]>([
    { id: 1, name: 'Ruang Tamu', length: '4', width: '3' },
  ]);
  const [addLis, setAddLis] = useState(true);
  const [downlightCount, setDownlightCount] = useState(4);
  const [addBongkar, setAddBongkar] = useState(false);

  const activeOption =
    MATERIAL_SERVICE_OPTIONS.find((item) => item.id === selectedOptionId) ||
    MATERIAL_SERVICE_OPTIONS[0];

  const paketOptions = MATERIAL_SERVICE_OPTIONS.filter((o) => o.group === 'paket');
  const kategoriOptions = MATERIAL_SERVICE_OPTIONS.filter((o) => o.group === 'kategori');

  const addRoom = () => {
    setRooms((prev) => [
      ...prev,
      { id: Date.now(), name: `Ruangan ${prev.length + 1}`, length: '3', width: '3' },
    ]);
  };

  const removeRoom = (id: number) => {
    if (rooms.length <= 1) return;
    setRooms((prev) => prev.filter((r) => r.id !== id));
  };

  const updateRoom = (id: number, field: keyof RoomItem, value: string) => {
    setRooms((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const totals = rooms.reduce(
    (acc, r) => {
      const p = Math.max(0.5, parseFloat(r.length) || 0);
      const l = Math.max(0.5, parseFloat(r.width) || 0);
      return {
        area: acc.area + p * l,
        perimeter: acc.perimeter + 2 * (p + l),
      };
    },
    { area: 0, perimeter: 0 }
  );

  const areaM2 = Math.round(totals.area * 100) / 100;
  const perimeterM = Math.round(totals.perimeter * 100) / 100;
  const panelCount = Math.ceil((areaM2 / 0.8) * 1.1);
  const hollowCount = Math.ceil(areaM2 * 0.85);
  const lisBatang = Math.ceil(perimeterM / 4);

  const lisCost = addLis ? perimeterM * 25000 : 0;
  const downlightCost = downlightCount * 65000;
  const bongkarCost = addBongkar ? areaM2 * 25000 : 0;
  const addonTotal = lisCost + downlightCost + bongkarCost;

  const isFixedPrice = activeOption.priceMin === activeOption.priceMax;
  const totalMin = areaM2 * activeOption.priceMin + addonTotal;
  const totalMax = areaM2 * activeOption.priceMax + addonTotal;

  const roomSummary = rooms
    .map((r) => `${r.name || 'Ruangan'} (${r.length || 0}m x ${r.width || 0}m)`)
    .join(', ');

  const priceSummaryText = isFixedPrice
    ? `${activeOption.name} (${formatRp(totalMin)})`
    : `${activeOption.name} (${formatRp(totalMin)} - ${formatRp(totalMax)})`;

  const waMessage = encodeURIComponent(
    `Halo Mas Otello (Griya Alfath),\nSaya sudah membuat simulasi RAB di griyaalfath.com/kalkulator/:\n\n` +
      `• Material & Layanan: ${priceSummaryText}\n` +
      `• Daftar Ruangan: ${roomSummary}\n` +
      `• Total Luas: ${areaM2} m² (Keliling ${perimeterM} m)\n` +
      `• Tambahan: Lis Profil (${addLis ? 'Ya' : 'Tidak'}), Downlight (${downlightCount} titik), Bongkar Lama (${addBongkar ? 'Ya' : 'Tidak'})\n\n` +
      `Mohon konfirmasi rincian material dan jadwal survei lokasi. Terima kasih!`
  );

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        {/* Left Column: Step 1-3 Inputs */}
        <div className="calc-inputs-col">
          {/* Step 1: Material & Layanan */}
          <div className="calc-card-block">
            <div className="step-header">
              <span className="step-badge">1</span>
              <div>
                <h2 className="step-title">Mau Pakai Material &amp; Layanan Apa?</h2>
                <p className="step-desc">
                  Pilih paket pemasangan terima jadi atau kategori material sesuai kebutuhan ruang Anda.
                </p>
              </div>
            </div>

            <select
              aria-label="Mau Pakai Material dan Layanan Apa"
              className="calc-dropdown"
              value={selectedOptionId}
              onChange={(e) => setSelectedOptionId(e.target.value)}
            >
              <optgroup label="Paket Pemasangan Plafon PVC (Terima Jadi)">
                {paketOptions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {formatRp(item.priceMin)} /m²
                  </option>
                ))}
              </optgroup>
              <optgroup label="Kategori Material &amp; Konstruksi">
                {kategoriOptions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {formatRp(item.priceMin)} s/d {formatRp(item.priceMax)} /m²
                  </option>
                ))}
              </optgroup>
            </select>
            <p className="calc-selected-desc">{activeOption.desc}</p>
          </div>

          {/* Step 2: Multi-Room Dimensions */}
          <div className="calc-card-block">
            <div className="step-header">
              <span className="step-badge">2</span>
              <div>
                <h2 className="step-title">Daftar Ruangan Proyek</h2>
                <p className="step-desc">
                  Tambahkan satu atau beberapa ruangan sekaligus untuk menghitung total luas otomatis.
                </p>
              </div>
            </div>

            <datalist id="gaRoomSuggestions">
              {ROOM_SUGGESTIONS.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>

            <div className="rooms-list-container">
              {rooms.map((room, index) => {
                const p = Math.max(0.5, parseFloat(room.length) || 0);
                const l = Math.max(0.5, parseFloat(room.width) || 0);
                const rArea = Math.round(p * l * 100) / 100;
                const rPerim = Math.round(2 * (p + l) * 100) / 100;
                return (
                  <div key={room.id} className="room-item-card">
                    <div className="room-card-top">
                      <div className="room-name-wrapper">
                        <span className="room-index-pill">Ruang {index + 1}</span>
                        <input
                          type="text"
                          list="gaRoomSuggestions"
                          aria-label={`Nama ruangan ${index + 1}`}
                          value={room.name}
                          onChange={(e) => updateRoom(room.id, 'name', e.target.value)}
                          className="room-name-input"
                          placeholder="Nama ruangan"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeRoom(room.id)}
                        disabled={rooms.length <= 1}
                        className="room-delete-btn"
                        aria-label={`Hapus ${room.name}`}
                      >
                        Hapus
                      </button>
                    </div>

                    <div className="room-dims-row">
                      <label className="dim-input-col">
                        <span className="dim-input-label">Panjang</span>
                        <div className="dim-input-box">
                          <input
                            type="number"
                            min="0.5"
                            step="0.5"
                            value={room.length}
                            onChange={(e) => updateRoom(room.id, 'length', e.target.value)}
                            className="room-dim-field"
                          />
                          <span className="unit-tag">m</span>
                        </div>
                      </label>
                      <label className="dim-input-col">
                        <span className="dim-input-label">Lebar</span>
                        <div className="dim-input-box">
                          <input
                            type="number"
                            min="0.5"
                            step="0.5"
                            value={room.width}
                            onChange={(e) => updateRoom(room.id, 'width', e.target.value)}
                            className="room-dim-field"
                          />
                          <span className="unit-tag">m</span>
                        </div>
                      </label>
                    </div>

                    <div className="room-live-pill">
                      <span>Luas: <strong>{rArea} m²</strong></span>
                      <span>Keliling: <strong>{rPerim} m</strong></span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="add-room-action-wrap">
              <button type="button" onClick={addRoom} className="btn-add-room">
                <span>+ Tambah Ruangan</span>
              </button>
              <span className="add-room-hint">Dapat menambahkan beberapa ruangan sekaligus.</span>
            </div>
          </div>

          {/* Step 3: Addons */}
          <div className="calc-card-block">
            <div className="step-header">
              <span className="step-badge">3</span>
              <div>
                <h2 className="step-title">Opsi Tambahan &amp; Aksesoris</h2>
                <p className="step-desc">
                  Sesuaikan kebutuhan lis profil tepi, titik lampu downlight, atau pembongkaran plafon lama.
                </p>
              </div>
            </div>

            <div className="addons-list">
              <label className="addon-item">
                <input
                  type="checkbox"
                  checked={addLis}
                  onChange={(e) => setAddLis(e.target.checked)}
                />
                <div className="addon-text">
                  <strong>Lis Profil Tepi Dinding</strong>
                  <span>Material lis profil keliling ruangan (Rp 25.000 / m&apos;)</span>
                </div>
              </label>

              <div className="addon-item-counter">
                <div className="addon-text">
                  <strong>Titik Lampu Downlight LED</strong>
                  <span>Lampu LED dan instalasi jalur kabel (Rp 65.000 / titik)</span>
                </div>
                <div className="counter-control">
                  <button
                    type="button"
                    className="counter-btn"
                    onClick={() => setDownlightCount((c) => Math.max(0, c - 1))}
                    aria-label="Kurangi titik lampu"
                  >
                    −
                  </button>
                  <span className="counter-num">{downlightCount}</span>
                  <button
                    type="button"
                    className="counter-btn"
                    onClick={() => setDownlightCount((c) => c + 1)}
                    aria-label="Tambah titik lampu"
                  >
                    +
                  </button>
                </div>
              </div>

              <label className="addon-item">
                <input
                  type="checkbox"
                  checked={addBongkar}
                  onChange={(e) => setAddBongkar(e.target.checked)}
                />
                <div className="addon-text">
                  <strong>Bongkar Plafon Lama</strong>
                  <span>Pembongkaran dan perapian rangka plafon lama (Rp 25.000 / m²)</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Dark Summary Card */}
        <aside className="calc-results-col">
          <div className="results-card">
            <span className="results-kicker">Simulasi Anggaran Griya Alfath</span>
            <h2 className="results-headline">Perkiraan Total Biaya</h2>
            <div className="results-selected-pkg">{activeOption.name}</div>

            <div className="results-price-box">
              <div className="results-price-value">
                {isFixedPrice ? formatRp(totalMin) : `${formatRp(totalMin)} – ${formatRp(totalMax)}`}
              </div>
              <div className="results-area-meta">
                Total Luas {areaM2} m² &bull; Keliling {perimeterM} m ({rooms.length} ruangan)
              </div>
            </div>

            <ul className="results-breakdown">
              <li>
                <span>Estimasi Papan Plafon (4m)</span>
                <strong>&plusmn; {panelCount} lembar</strong>
              </li>
              <li>
                <span>Rangka Hollow Galvalum</span>
                <strong>&plusmn; {hollowCount} batang</strong>
              </li>
              <li>
                <span>Lis Profil (Batang 4m)</span>
                <strong>&plusmn; {lisBatang} batang</strong>
              </li>
              {addLis && (
                <li>
                  <span>Tambahan Lis Terpasang</span>
                  <strong>{formatRp(lisCost)}</strong>
                </li>
              )}
              {downlightCount > 0 && (
                <li>
                  <span>Downlight LED ({downlightCount} titik)</span>
                  <strong>{formatRp(downlightCost)}</strong>
                </li>
              )}
              {addBongkar && (
                <li>
                  <span>Bongkar Plafon Lama</span>
                  <strong>{formatRp(bongkarCost)}</strong>
                </li>
              )}
            </ul>

            <p className="results-disclaimer">
              *Perhitungan bersifat estimasi awal. Harga final menyesuaikan pilihan motif dan hasil pengukuran survei di lokasi.
            </p>

            <a
              href={`https://wa.me/6282157249454?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ga-btn ga-btn--whatsapp ga-btn--full"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c.01-4.54 3.7-8.23 8.25-8.23m-2.52 3.66c-.2 0-.53.08-.8.37-.27.29-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.09 3.19 5.07 4.47.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51z" />
              </svg>
              <span>Kirim Estimasi</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
