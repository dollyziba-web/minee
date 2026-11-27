import sharp from 'sharp';

async function createCleanBg() {
  const width = 1024;
  const height = 576;

  // Let's create an SVG gradient overlay that seamlessly covers the left text and top nav
  // Left side: solid/smooth chocolate brown matching [75, 46, 23] / #4c2d16 to [95, 59, 32] / #5f3b20
  // and fades out around x=480 - 520 before the champagne pillar and model
  const svgOverlay = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <!-- Horizontal gradient to mask left text while blending into columns -->
        <linearGradient id="leftMask" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#4a2c16" stop-opacity="1" />
          <stop offset="40%" stop-color="#432814" stop-opacity="0.98" />
          <stop offset="65%" stop-color="#4e3018" stop-opacity="0.92" />
          <stop offset="82%" stop-color="#5a381d" stop-opacity="0.6" />
          <stop offset="100%" stop-color="#674122" stop-opacity="0" />
        </linearGradient>

        <!-- Top gradient to mask baked-in navbar while preserving the scene -->
        <linearGradient id="topMask" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#361f0e" stop-opacity="0.95" />
          <stop offset="8%" stop-color="#3d2311" stop-opacity="0.8" />
          <stop offset="16%" stop-color="#4a2c16" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Left text masking rectangle -->
      <rect x="0" y="0" width="530" height="${height}" fill="url(#leftMask)" />

      <!-- Top bar masking rectangle -->
      <rect x="0" y="0" width="${width}" height="100" fill="url(#topMask)" />
    </svg>
  `;

  await sharp('public/images/hero/hero_model_reference.jpg')
    .composite([
      {
        input: Buffer.from(svgOverlay),
        top: 0,
        left: 0,
      }
    ])
    .jpeg({ quality: 95 })
    .toFile('public/images/hero/hero_clean_bg.jpg');

  console.log('Created public/images/hero/hero_clean_bg.jpg successfully!');
}

createCleanBg();
