import fs from 'fs';
import path from 'path';
import https from 'https';

const imageMap = {
  // Hero
  'hero/zinat_hero_burgundy_gown.jpg': 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1200&q=85',
  
  // Editorial & About
  'editorial/brand_statement.jpg': 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85',
  'editorial/about_hero.jpg': 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=85',
  'editorial/about_craft.jpg': 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=85',
  'editorial/about_atelier.jpg': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85',
  
  // Services
  'services/service_fashion.jpg': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
  'services/service_bags.jpg': 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85',
  'services/service_shoes.jpg': 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85',
  'services/service_accessories.jpg': 'https://images.unsplash.com/photo-1611591475850-5389650f0036?auto=format&fit=crop&w=900&q=85',
  'services/service_styling.jpg': 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85',
  'services/service_concierge.jpg': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
  'services/service_delivery.jpg': 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85',

  // Categories
  'categories/cat_clothing.jpg': 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85',
  'categories/cat_handbags.jpg': 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85',
  'categories/cat_shoes.jpg': 'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=85',
  'categories/cat_accessories.jpg': 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',

  // Products - Distinct, high-definition items matching their exact names
  // Dresses
  'products/dress_velvet_burgundy.jpg': 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=85',
  'products/dress_blush_chiffon.jpg': 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=85',
  'products/dress_noir_slit.jpg': 'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=800&q=85',
  'products/dress_ivory_slip.jpg': 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=800&q=85',
  
  // Tops
  'products/top_silk_draped.jpg': 'https://images.unsplash.com/photo-1608234808654-2a8875faa7fd?auto=format&fit=crop&w=800&q=85',
  'products/top_corset_gold.jpg': 'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=800&q=85',
  'products/top_organza_bow.jpg': 'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?auto=format&fit=crop&w=800&q=85',

  // Two-Piece Sets
  'products/twopiece_burgundy_suit.jpg': 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85',
  'products/twopiece_ivory_vest.jpg': 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85',
  'products/twopiece_tweed_coord.jpg': 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=800&q=85',

  // Corporate Wear
  'products/corp_camel_wool.jpg': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85',
  'products/corp_navy_suit.jpg': 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=85',
  'products/corp_charcoal_blazer.jpg': 'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?auto=format&fit=crop&w=800&q=85',

  // Handbags
  'products/bag_burgundy_quilted.jpg': 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=85',
  'products/bag_cream_top_handle.jpg': 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85',
  'products/bag_cognac_leather.jpg': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=800&q=85',
  'products/bag_gold_clutch.jpg': 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85',

  // Shoes
  'products/shoe_burgundy_pumps.jpg': 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=85',
  'products/shoe_crystal_stilettos.jpg': 'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=800&q=85',
  'products/shoe_black_slingback.jpg': 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=85',
  'products/shoe_blush_mules.jpg': 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=800&q=85',

  // Accessories
  'products/acc_silk_scarf.jpg': 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=85',
  'products/acc_gold_earrings.jpg': 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=85',
  'products/acc_cateye_sunglasses.jpg': 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85',
  'products/acc_pearl_choker.jpg': 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85'
};

const baseDir = path.resolve('public/images');

async function download(relPath, url) {
  const fullPath = path.join(baseDir, relPath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        // handle redirect
        https.get(response.headers.location, (res2) => {
          const fileStream = fs.createWriteStream(fullPath);
          res2.pipe(fileStream);
          fileStream.on('finish', () => {
            fileStream.close();
            console.log(`Saved: ${relPath}`);
            resolve(true);
          });
        }).on('error', reject);
      } else if (response.statusCode === 200) {
        const fileStream = fs.createWriteStream(fullPath);
        response.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`Saved: ${relPath}`);
          resolve(true);
        });
      } else {
        console.warn(`Failed ${response.statusCode} for ${relPath}`);
        resolve(false);
      }
    }).on('error', (err) => {
      console.error(`Error downloading ${relPath}:`, err.message);
      resolve(false);
    });
  });
}

async function run() {
  console.log('Downloading luxury photography assets...');
  for (const [relPath, url] of Object.entries(imageMap)) {
    await download(relPath, url);
  }
  console.log('Finished downloading all assets!');
}

run();
