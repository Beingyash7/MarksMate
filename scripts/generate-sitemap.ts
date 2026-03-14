import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { tools, categories } from '../src/data/tools.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://marksmate.com';

function generateSitemap() {
  const urls: string[] = [];

  // Static pages
  const staticPages = ['', '/tools', '/about', '/privacy', '/disclaimer', '/contact'];
  staticPages.forEach(page => {
    urls.push(`  <url>
      <loc>${BASE_URL}${page}</loc>
      <changefreq>weekly</changefreq>
      <priority>${page === '' ? '1.0' : (page === '/tools' ? '0.9' : '0.8')}</priority>
    </url>`);
  });

  // Category pages
  categories.forEach(category => {
    urls.push(`  <url>
    <loc>${BASE_URL}/category/${category.id}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`);
  });

  // Tool pages
  tools.forEach(tool => {
    urls.push(`  <url>
    <loc>${BASE_URL}/tool/${tool.slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`);
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  const publicDir = path.resolve(__dirname, '../public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
  }

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap);
  console.log('Sitemap generated successfully at public/sitemap.xml');
}

generateSitemap();
