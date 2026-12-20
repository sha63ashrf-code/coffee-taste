// يبني نسخة النشر: يتحقق أن كل صورة وخط مستخدم في الصفحة موجود، ثم ينسخ public إلى dist
// لا يغيّر أي ملف من ملفات الموقع. بدون أي مكتبات خارجية.
import { readFileSync, existsSync, rmSync, cpSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'public');
const out = join(root, 'dist');
const checkOnly = process.argv.includes('--check');

const html = readFileSync(join(src, 'index.html'), 'utf8');
const refs = new Set();
for (const m of html.matchAll(/(?:src=|href=|url\(|")((?:img|fonts)\/[\w.\/-]+\.(?:webp|jpe?g|png|svg|woff2?|mp4|webm))/g)) refs.add(m[1]);
refs.add('logo.webp'); refs.add('og-beans2.jpg'); refs.add('favicon.ico'); refs.add('apple-touch-icon.png');
const missing = [...refs].filter(r => !existsSync(join(src, r)));
if (missing.length) {
  console.error('ملفات مفقودة:\n' + missing.join('\n'));
  process.exit(1);
}
console.log(`✓ تم التحقق من ${refs.size} ملف (صور وخطوط) — لا يوجد ملف مفقود`);
if (checkOnly) process.exit(0);

rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });

// robots.txt و sitemap.xml بالرابط الحقيقي للموقع على Vercel (أو SITE_URL إن وُجد)
const host = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '');
const site = host.replace(/\/$/, '');
// وسوم المشاركة (واتساب وGoogle) تحتاج رابطاً كاملاً للصورة: نضع رابط الموقع مكان %SITE_URL%
const indexOut = join(out, 'index.html');
writeFileSync(indexOut, readFileSync(indexOut, 'utf8').replaceAll('%SITE_URL%', site));
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`);
if (site) {
  writeFileSync(join(out, 'sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>
</urlset>
`);
}
console.log(`✓ تم البناء في dist/${site ? ' — الرابط: ' + site : ''}`);
