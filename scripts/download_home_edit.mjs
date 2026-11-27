import https from 'https';
import fs from 'fs';

const items = [
  {
    path: 'public/images/products/home_edit_dress.jpg',
    url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=85'
  },
  {
    path: 'public/images/products/home_edit_bag.jpg',
    url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85'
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
