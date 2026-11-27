import https from 'https';
import fs from 'fs';

const query = encodeURIComponent('woman burgundy evening gown luxury fashion model');
const options = {
  hostname: 'unsplash.com',
  path: `/napi/search/photos?query=${query}&per_page=15`,
  method: 'GET',
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  }
};

https.get(options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    try {
      const data = JSON.parse(body);
      console.log('Results count:', data.results?.length);
      data.results?.slice(0, 10).forEach((r, idx) => {
        console.log(`[${idx + 1}] ${r.alt_description} | ID: ${r.id}`);
        console.log(`URL: ${r.urls.regular}`);
      });
    } catch (e) {
      console.error('Error parsing:', e.message);
    }
  });
}).on('error', (e) => console.error(e.message));
