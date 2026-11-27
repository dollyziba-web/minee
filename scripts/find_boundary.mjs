import sharp from 'sharp';

async function findModelBoundary() {
  const image = sharp('public/images/hero/hero_model_reference.jpg');
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });

  // At y = 250 (chest/shoulder level), scan x from 400 to 700
  console.log('Scanning y=250:');
  for (let x = 450; x < 650; x += 20) {
    const idx = (250 * info.width + x) * info.channels;
    console.log(`x=${x}: [${data[idx]}, ${data[idx+1]}, ${data[idx+2]}]`);
  }
}

findModelBoundary();
