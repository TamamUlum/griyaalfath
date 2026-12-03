/**
 * Server Backend Express — Plafon PVC Solo (Griya Alfath)
 * Menyediakan REST API untuk data katalog, portofolio, kalkulator biaya, dan konsultasi
 */

import express from 'express';
import cors from 'cors';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Muat data manifest gambar yang telah dioptimasi
const manifestPath = join(__dirname, '..', 'public', 'assets', 'manifest.json');
let manifestData = { categories: {}, images: [] };

try {
  if (existsSync(manifestPath)) {
    manifestData = JSON.parse(readFileSync(manifestPath, 'utf8'));
    console.log(`[API Server] Memuat ${manifestData.totalImages || 0} gambar dari manifest.`);
  }
} catch (err) {
  console.warn('[API Server] Gagal memuat manifest.json:', err.message);
}

// ─────────────────────────────────────────────────────────────
// ENDPOINT REST API
// ─────────────────────────────────────────────────────────────

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Plafon PVC Solo API',
    timestamp: new Date().toISOString(),
    totalImages: manifestData.totalImages || 0,
  });
});

// Ambil data Hero Images
app.get('/api/hero', (req, res) => {
  const heroImages = manifestData.images.filter((img) => img.category === 'hero');
  res.json({
    count: heroImages.length,
    items: heroImages,
  });
});

// Ambil data Katalog Produk
app.get('/api/catalog', (req, res) => {
  const { subcategory } = req.query;
  let items = manifestData.images.filter((img) => img.category === 'catalog');

  if (subcategory) {
    items = items.filter((img) => img.subcategory === subcategory);
  }

  res.json({
    count: items.length,
    items,
  });
});

// Ambil data Portofolio Pemasangan
app.get('/api/portfolio', (req, res) => {
  const { filter } = req.query;
  let items = manifestData.images.filter((img) => img.category === 'portfolio');

  if (filter && filter !== 'all') {
    items = items.filter(
      (img) => img.subcategory === filter || img.id.toLowerCase().includes(filter.toLowerCase())
    );
  }

  res.json({
    count: items.length,
    items,
  });
});

// Kalkulator Estimasi Biaya Plafon PVC
app.post('/api/calculator', (req, res) => {
  const { length, width, packageType = 'standard' } = req.body;

  const p = parseFloat(length);
  const l = parseFloat(width);

  if (isNaN(p) || isNaN(l) || p <= 0 || l <= 0) {
    return res.status(400).json({ error: 'Panjang dan lebar ruangan harus berupa angka positif.' });
  }

  const areaM2 = Math.round(p * l * 100) / 100;
  const perimeterM = Math.round(2 * (p + l) * 100) / 100;

  // Paket Harga (Per Meter Persegi Terima Jadi)
  const PACKAGES = {
    standard: {
      name: 'Paket Flat Minimalis Biasa',
      pricePerM2: 185000,
      description: 'Plafon PVC Standar Motif Pilihan + Rangka Hollow Galvalum + Lis Dinding + Jasa Pasang Terima Beres',
    },
    'drop-ceiling': {
      name: 'Paket Drop Ceiling (1 Trap)',
      pricePerM2: 250000,
      description: 'Plafon PVC Trap Mewah 1 Trap + Hollow Galvalum Ekstra Kuat + Lis Dinding Mewah + Jalur Lampu Tersembunyi',
    },
    'luxury-led': {
      name: 'Paket Luxury Drop Ceiling',
      pricePerM2: 350000,
      description: 'Plafon PVC Bertingkat Luxury Trap + Rangka Tebal + Lis Pigura Janur Mewah + Instalasi Jalur Lampu LED Strip Ambient',
    },
  };

  const selectedPkg = PACKAGES[packageType] || PACKAGES.standard;
  const estimatedCost = Math.round(areaM2 * selectedPkg.pricePerM2);

  // Estimasi Kebutuhan Bahan Fisik
  const panelCount = Math.ceil((areaM2 / (0.2 * 4)) * 1.1); // Asumsi papan lebar 20cm x pjg 4m (+10% waste)
  const hollowCount = Math.ceil(areaM2 * 0.85); // Hollow 2x4 & 4x4
  const lisCount = Math.ceil(perimeterM / 4); // Batang lis panjang 4m

  // Format pesan WhatsApp
  const waText = encodeURIComponent(
    `Halo Griya Alfath Plafon PVC Solo,\nSaya ingin konsultasi estimasi pemasangan plafon:\n\n` +
      `• Ukuran Ruangan: ${p}m x ${l}m (${areaM2} m²)\n` +
      `• Pilihan Paket: ${selectedPkg.name}\n` +
      `• Estimasi Biaya: Rp ${estimatedCost.toLocaleString('id-ID')}\n\n` +
      `Mohon info ketersediaan jadwal survei lokasi gratis ke rumah saya. Terima kasih!`
  );

  res.json({
    dimensions: { length: p, width: l, areaM2, perimeterM },
    package: selectedPkg,
    estimatedCost,
    materialEstimates: {
      papanPvcBatang: panelCount,
      hollowGalvalumBatang: hollowCount,
      lisDindingBatang: lisCount,
    },
    waLink: `https://wa.me/6281234567890?text=${waText}`,
  });
});

// Form Konsultasi & Permohonan Survei
const inquiries = [];
app.post('/api/inquiry', (req, res) => {
  const { name, phone, city, notes, areaSize } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ error: 'Nama dan nomor telepon/WhatsApp wajib diisi.' });
  }

  const inquiry = {
    id: `INQ-${Date.now()}`,
    name,
    phone,
    city: city || 'Solo',
    areaSize: areaSize || '-',
    notes: notes || '-',
    createdAt: new Date().toISOString(),
  };

  inquiries.push(inquiry);
  console.log('[Inquiry Masuk]:', inquiry);

  res.status(201).json({
    success: true,
    message: 'Permohonan survei dan konsultasi Anda berhasil dikirim! Tim kami akan segera menghubungi Anda.',
    data: inquiry,
  });
});

app.listen(PORT, () => {
  console.log(`🚀 [Server] Backend Plafon PVC Solo berjalan di http://localhost:${PORT}`);
});
