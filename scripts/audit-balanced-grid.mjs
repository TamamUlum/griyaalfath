import fs from 'fs';

const css = fs.readFileSync('src/index.css', 'utf8');

const targetCounts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
console.log('=== AUDITING BALANCED GRID CSS RULES (1 to 15) ===');
let allCountsFound = true;
for (const count of targetCounts) {
  const match = css.includes(`data-count="${count}"`);
  console.log(`- Count ${count.toString().padStart(2, ' ')}: ${match ? '✅ FOUND' : '❌ MISSING'}`);
  if (!match) allCountsFound = false;
}

console.log('\n=== AUDITING MEDIA QUERIES (TABLET & MOBILE) ===');
console.log('- Tablet  (<= 1024px):', css.includes('@media (max-width: 1024px)') ? '✅ FOUND' : '❌ MISSING');
console.log('- Mobile  (<= 768px): ', css.includes('@media (max-width: 768px)') ? '✅ FOUND' : '❌ MISSING');

console.log('\n=== AUDITING COMPONENT BALANCED GRID IMPLEMENTATIONS ===');
const components = [
  'Features.jsx',
  'Services.jsx',
  'Catalog.jsx',
  'Portfolio.jsx',
  'CoverageAreas.jsx',
  'Testimonials.jsx',
  'BlogSection.jsx',
  'BlogPage.jsx',
  'SinglePostView.jsx'
];

let allComponentsValid = true;
for (const comp of components) {
  const content = fs.readFileSync('src/components/' + comp, 'utf8');
  const hasBalancedGrid = content.includes('balanced-grid');
  const hasDataCount = content.includes('data-count=');
  console.log(`- ${comp.padEnd(20, ' ')}: balanced-grid=${hasBalancedGrid ? '✅' : '❌'}, data-count=${hasDataCount ? '✅' : '❌'}`);
  if (!hasBalancedGrid || !hasDataCount) allComponentsValid = false;
}

console.log('\nAUDIT RESULT:', (allCountsFound && allComponentsValid) ? '🚀 ALL REQUIREMENTS 100% SATISFIED' : '⚠️ ISSUES DETECTED');
