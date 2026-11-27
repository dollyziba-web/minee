import https from 'https';
import fs from 'fs';

// Let's download a set of pristine high-resolution fashion editorial photos of Caucasian models in burgundy/wine/red couture gowns
const urls = [
  // 1. Glamorous editorial model in deep burgundy/wine velvet couture gown
  { name: 'burgundy_couture_model_1.jpg', url: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1400&q=90' },
  // 2. High fashion editorial in dramatic crimson/burgundy couture evening gown
  { name: 'burgundy_couture_model_2.jpg', url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1400&q=90' },
  // 3. Luxurious burgundy velvet ballgown in opulent palace interior
  { name: 'burgundy_couture_model_3.jpg', url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1400&q=90' },
  // 4. White fashion model in burgundy wine formal evening dress
  { name: 'burgundy_couture_model_4.jpg', url: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1400&q=90' },
  // 5. Classic couture gown portrait with elegant jewelry
  { name: 'burgundy_couture_model_5.jpg', url: 'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=1400&q=90' },
  // 6. Luxury fashion campaign editorial model
  { name: 'burgundy_couture_model_6.jpg', url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=90' },
  // 7. Woman in deep wine red evening gown
  { name: 'burgundy_couture_model_7.jpg', url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=90' },
  // 8. Elegant high fashion model in wine gown
  { name: 'burgundy_couture_model_8.jpg', url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=90' }
];

async function download(url, dest) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        https.get(res.headers.location, (res2) => {
          res2.pipe(fs.createWriteStream(dest)).on('finish', () => resolve(true));
        });
      } else if (res.statusCode === 200) {
        res.pipe(fs.createWriteStream(dest)).on('finish', () => resolve(true));
      } else {
        console.warn(`Failed ${res.statusCode} for ${url}`);
        resolve(false);
      }
    }).on('error', (e) => {
      console.error(e.message);
      resolve(false);
    });
  });
}

async function run() {
  console.log('Downloading high-resolution fashion editorial candidates...');
  for (const item of urls) {
    const dest = 'public/images/hero/' + item.name;
    const ok = await download(item.url, dest);
    console.log(item.name, ok ? 'SUCCESS' : 'FAILED');
  }
}

run();
