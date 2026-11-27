import sharp from 'sharp';

async function inspect() {
  const image = sharp('public/images/hero/hero_model_reference.jpg');
  const metadata = await image.metadata();
  console.log('Metadata:', metadata);

  // Let's sample colors at various points
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  
  function getPixel(x, y) {
    const idx = (y * info.width + x) * info.channels;
    return [data[idx], data[idx + 1], data[idx + 2]];
  }

  console.log('Top Left (10, 10):', getPixel(10, 10));
  console.log('Mid Left (50, 300):', getPixel(50, 300));
  console.log('Center Left (300, 300):', getPixel(300, 300));
  console.log('Center (500, 300):', getPixel(500, 300));
  console.log('Model area (700, 300):', getPixel(700, 300));
  console.log('Top Right (1000, 20):', getPixel(1000, 20));
}

inspect();
