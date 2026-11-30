import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const iconSrc = path.resolve('public/icons/icon-512x512.png');
const resDir = path.resolve('android/app/src/main/res');

const mipmaps = [
  { dir: 'mipmap-mdpi', size: 48 },
  { dir: 'mipmap-hdpi', size: 72 },
  { dir: 'mipmap-xhdpi', size: 96 },
  { dir: 'mipmap-xxhdpi', size: 144 },
  { dir: 'mipmap-xxxhdpi', size: 192 }
];

async function updateNativeIcons() {
  console.log('Syncing luxury ZINAT LUXE icons into Android native mipmaps...');
  if (!fs.existsSync(resDir)) {
    console.warn('Android res directory does not exist yet.');
    return;
  }

  for (const m of mipmaps) {
    const targetDir = path.join(resDir, m.dir);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // Replace launcher icons
    await sharp(iconSrc)
      .resize(m.size, m.size)
      .png()
      .toFile(path.join(targetDir, 'ic_launcher.png'));

    await sharp(iconSrc)
      .resize(m.size, m.size)
      .png()
      .toFile(path.join(targetDir, 'ic_launcher_round.png'));

    await sharp(iconSrc)
      .resize(m.size, m.size)
      .png()
      .toFile(path.join(targetDir, 'ic_launcher_foreground.png'));

    console.log(`Updated Android ${m.dir} (${m.size}x${m.size})`);
  }

  console.log('Native icons successfully synced!');
}

updateNativeIcons().catch(err => {
  console.error('Failed to sync native icons:', err);
});
