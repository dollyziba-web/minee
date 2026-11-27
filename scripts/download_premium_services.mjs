import https from 'https';
import fs from 'fs';

const items = [
  // 1. Ultra-premium designer luxury heels
  {
    path: 'public/images/services/service_shoes_premium.jpg',
    url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=90'
  },
  // 2. Ultra-premium luxury jewelry, gold and silk accessories
  {
    path: 'public/images/services/service_accessories_premium.jpg',
    url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=90'
  }
];

async function download(url, dest) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        https.get(res.headers.location, (r2) => {
          r2.pipe(fs.createWriteStream(dest)).on('finish', () => resolve(true));
        });
      } else if (res.statusCode === 200) {
        res.pipe(fs.createWriteStream(dest)).on('finish', () => resolve(true));
      } else {
        resolve(false);
      }
    }).on('error', () => resolve(false));
  });
}

for (const it of items) {
  const ok = await download(it.url, it.path);
  console.log(it.path, ok ? 'SUCCESS' : 'FAILED');
}
