import sharp from 'sharp';

async function createCleanBlushBg() {
  const width = 1024;
  const height = 576;

  // The background colors in the reference:
  // Top left: #FFEADF / rgb(255, 234, 223)
  // Mid left: #FAF0EB / rgb(250, 240, 235)
  // Far left: #F8DACF / rgb(248, 218, 207)
  // Center left (x=500): #F9E6D8 / rgb(249, 230, 216)
  
  // Create an SVG overlay that smoothly covers the left text and top nav
  const svgOverlay = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <!-- Left area gradient matching the exact warm blush ivory wall tone -->
        <linearGradient id="blushLeft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#faece5" stop-opacity="1" />
          <stop offset="35%" stop-color="#faece5" stop-opacity="0.99" />
          <stop offset="65%" stop-color="#f8e7df" stop-opacity="0.98" />
          <stop offset="82%" stop-color="#f6e4db" stop-opacity="0.85" />
          <stop offset="92%" stop-color="#f6e4db" stop-opacity="0.4" />
          <stop offset="100%" stop-color="#f6e4db" stop-opacity="0" />
        </linearGradient>

        <!-- Top bar gradient to cover baked-in navigation text and top-right icons -->
        <linearGradient id="blushTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbf0eb" stop-opacity="1" />
          <stop offset="45%" stop-color="#f9ece6" stop-opacity="0.95" />
          <stop offset="80%" stop-color="#f8e9e2" stop-opacity="0.6" />
          <stop offset="100%" stop-color="#f7e8e1" stop-opacity="0" />
        </linearGradient>

        <!-- Top right mask specifically for search & bag icons around x=900-1015, y=10-50 -->
        <linearGradient id="blushTopRight" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f6e3da" stop-opacity="0" />
          <stop offset="30%" stop-color="#f6e3da" stop-opacity="0.85" />
          <stop offset="100%" stop-color="#fbe4db" stop-opacity="0.98" />
        </linearGradient>
      </defs>

      <!-- Mask left text area up to x=550 (before model begins at x=670) -->
      <rect x="0" y="0" width="550" height="${height}" fill="url(#blushLeft)" />

      <!-- Mask top nav bar area (y=0 to 65) across left and center -->
      <rect x="0" y="0" width="670" height="65" fill="url(#blushTop)" />

      <!-- Mask top right icons area (x=880 to 1024, y=0 to 65) -->
      <rect x="880" y="0" width="144" height="65" fill="url(#blushTopRight)" />
    </svg>
  `;

  await sharp('public/images/hero/hero_blush_reference.jpg')
    .composite([
      {
        input: Buffer.from(svgOverlay),
        top: 0,
        left: 0,
      }
    ])
    .jpeg({ quality: 96 })
    .toFile('public/images/hero/hero_blush_clean.jpg');

  console.log('Created public/images/hero/hero_blush_clean.jpg successfully!');
}

createCleanBlushBg();
