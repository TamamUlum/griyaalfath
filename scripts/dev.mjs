/**
 * Script Peluncur Dev Server Terpadu — Plafon PVC Solo
 * Menjalankan server backend Express (port 5000) dan frontend Vite (port 5173) secara bersamaan
 */

import { spawn } from 'node:child_process';

console.log('────────────────────────────────────────────────────────');
console.log('  🚀 Memulai Lingkungan Pengembangan Plafon PVC Solo');
console.log('────────────────────────────────────────────────────────\n');

// 1. Jalankan Backend Express
const server = spawn('node', ['server/index.js'], {
  stdio: 'inherit',
  shell: true,
});

// 2. Jalankan Frontend Vite
const client = spawn('npx', ['vite', '--host'], {
  stdio: 'inherit',
  shell: true,
});

// Penanganan penghentian proses
function shutdown() {
  console.log('\n🛑 Menghentikan server...');
  try { server.kill('SIGINT'); } catch {}
  try { client.kill('SIGINT'); } catch {}
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
