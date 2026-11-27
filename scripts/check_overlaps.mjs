import fs from 'fs';

const home = fs.readFileSync('src/pages/Home.tsx', 'utf-8');
const products = fs.readFileSync('src/data/products.ts', 'utf-8');
const services = fs.readFileSync('src/pages/Services.tsx', 'utf-8');

const homeImgs = Array.from(home.matchAll(/\/images\/[^\s'"]+/g)).map(m => m[0]);
const prodImgs = Array.from(products.matchAll(/\/images\/[^\s'"]+/g)).map(m => m[0]);
const servImgs = Array.from(services.matchAll(/\/images\/[^\s'"]+/g)).map(m => m[0]);

console.log('--- Home static images ---');
console.log([...new Set(homeImgs)]);

console.log('--- Products images ---');
console.log('Total products:', prodImgs.length);

// Check if any category image or editorial image is also used in products
const homeStatic = homeImgs.filter(i => !i.includes('logo'));
const overlap = homeStatic.filter(i => prodImgs.includes(i));
console.log('Overlap between Home static and Products:', overlap);
