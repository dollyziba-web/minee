import sharp from 'sharp';
import fs from 'fs';

const files = fs.readdirSync('public/images/hero').filter(f => f.startsWith('model_'));

for (const f of files) {
  const meta = await sharp('public/images/hero/' + f).metadata();
  console.log(f, `${meta.width}x${meta.height}`);
}
