import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const iconsDir = path.resolve('public/icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate luxury SVG icon
function createSvgIcon(size, isMaskable = false) {
  const padding = isMaskable ? size * 0.15 : size * 0.06;
  const innerSize = size - padding * 2;
  const cx = size / 2;
  const cy = size / 2;
  const radius = isMaskable ? 0 : size * 0.18;

  return `
  <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#8E1B31" />
        <stop offset="50%" stop-color="#7B1528" />
        <stop offset="100%" stop-color="#550D1B" />
      </linearGradient>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#E5C799" />
        <stop offset="40%" stop-color="#C58D50" />
        <stop offset="70%" stop-color="#EED5AE" />
        <stop offset="100%" stop-color="#9E6D38" />
      </linearGradient>
      <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="${size * 0.015}" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    <!-- Background -->
    <rect width="${size}" height="${size}" rx="${radius}" fill="url(#bgGrad)" />

    <!-- Outer Gold Filigree Border -->
    <rect 
      x="${padding + size * 0.03}" 
      y="${padding + size * 0.03}" 
      width="${innerSize - size * 0.06}" 
      height="${innerSize - size * 0.06}" 
      rx="${size * 0.04}" 
      fill="none" 
      stroke="url(#goldGrad)" 
      stroke-width="${Math.max(2, size * 0.015)}" 
      opacity="0.85" 
    />

    <!-- Inner Subtle Accent Border -->
    <rect 
      x="${padding + size * 0.055}" 
      y="${padding + size * 0.055}" 
      width="${innerSize - size * 0.11}" 
      height="${innerSize - size * 0.11}" 
      rx="${size * 0.025}" 
      fill="none" 
      stroke="url(#goldGrad)" 
      stroke-width="${Math.max(1, size * 0.006)}" 
      stroke-dasharray="${size * 0.04} ${size * 0.02}" 
      opacity="0.45" 
    />

    <!-- Diamond Accent Top -->
    <polygon 
      points="${cx},${padding + size * 0.12} ${cx + size * 0.03},${padding + size * 0.15} ${cx},${padding + size * 0.18} ${cx - size * 0.03},${padding + size * 0.15}" 
      fill="url(#goldGrad)" 
    />

    <!-- Luxury ZL Monogram -->
    <text 
      x="${cx}" 
      y="${cy + size * 0.06}" 
      font-family="'Playfair Display', 'Cormorant Garamond', serif" 
      font-size="${size * 0.38}" 
      font-weight="700" 
      letter-spacing="${size * 0.02}" 
      fill="url(#goldGrad)" 
      text-anchor="middle" 
      filter="url(#goldGlow)"
    >ZL</text>

    <!-- Subtitle: ZINAT LUXE -->
    <text 
      x="${cx}" 
      y="${cy + size * 0.25}" 
      font-family="'Manrope', 'Inter', sans-serif" 
      font-size="${size * 0.075}" 
      font-weight="600" 
      letter-spacing="${size * 0.035}" 
      fill="#F8EDE6" 
      text-anchor="middle" 
      opacity="0.95"
    >ZINAT LUXE</text>

    <!-- Star / Sparkle Accent Bottom -->
    <circle cx="${cx}" cy="${padding + innerSize - size * 0.1}" r="${Math.max(1.5, size * 0.012)}" fill="url(#goldGrad)" />
  </svg>
  `;
}

async function generateAll() {
  console.log('Generating PWA and Native App Icons...');

  const targets = [
    { name: 'icon-192x192.png', size: 192, maskable: false },
    { name: 'icon-512x512.png', size: 512, maskable: false },
    { name: 'icon-maskable-512x512.png', size: 512, maskable: true },
    { name: 'apple-touch-icon.png', size: 180, maskable: false },
    { name: 'favicon-32x32.png', size: 32, maskable: false }
  ];

  for (const t of targets) {
    const svg = createSvgIcon(t.size, t.maskable);
    const dest = path.join(iconsDir, t.name);
    await sharp(Buffer.from(svg))
      .png()
      .toFile(dest);
    console.log(`Generated: ${dest} (${t.size}x${t.size})`);
  }

  // Also copy apple-touch-icon to public root for immediate iOS detection
  fs.copyFileSync(path.join(iconsDir, 'apple-touch-icon.png'), path.resolve('public/apple-touch-icon.png'));
  console.log('Copied apple-touch-icon.png to public root.');
}

generateAll().catch(err => {
  console.error('Icon generation failed:', err);
  process.exit(1);
});
