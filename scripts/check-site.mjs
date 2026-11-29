import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const failures = [];

function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function fail(message) {
  failures.push(message);
}

if (!fs.existsSync(dist)) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const files = walk(dist);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const hrefRe = /href="([^"]+)"/g;

function localPath(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  if (clean.endsWith('/')) return path.join(dist, clean, 'index.html');
  return path.join(dist, clean);
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(dist, file);
  if (rel === 'index.html') continue;
  if (!html.includes('lang=')) fail(`${rel} missing lang`);
  if (!html.includes('rel="canonical"')) fail(`${rel} missing canonical`);
  if (html.includes('canonical') && !html.includes('https://vessvalen.com')) {
    fail(`${rel} canonical is not on vessvalen.com`);
  }
  for (const match of html.matchAll(hrefRe)) {
    const href = match[1];
    if (href.startsWith('mailto:') || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) {
      continue;
    }
    if (!href.startsWith('/')) {
      fail(`${rel} has a relative link: ${href}`);
      continue;
    }
    const target = localPath(href);
    if (!fs.existsSync(target)) fail(`${rel} broken link ${href}`);
  }
}

const banned = [
  { re: /guaranteed returns?/gi, ok: /no |not |without /i },
  { re: /guaranteed profit/gi, ok: /no |not |without /i },
  { re: /guaranteed interest/gi, ok: /no |not |without /i },
  { re: /risk-free/gi, ok: /no |not a |not /i },
  { re: /passive income/gi, ok: /no |not /i },
  { re: /start earning/gi, ok: null },
  { re: /ganancias garantizadas/gi, ok: /sin /i },
  { re: /inter[eé]s garantizado/gi, ok: /sin |no /i },
  { re: /ingresos pasivos/gi, ok: /sin |no /i },
  { re: /empieza a ganar/gi, ok: null },
  { re: /garantert avkastning/gi, ok: /ingen |ikke /i },
  { re: /begynn å tjene/gi, ok: null },
  { re: /稳赚/g, ok: null },
  { re: /无风险/g, ok: null },
  { re: /立即注册/g, ok: null },
  { re: /lợi nhuận đảm bảo/gi, ok: /không cam kết /i },
  { re: /гарантированная прибыль/gi, ok: /без обещания |не гарантир/i },
  { re: /начни зарабатывать/gi, ok: null },
];

function promiseHit(html, rule) {
  for (const match of html.matchAll(rule.re)) {
    const before = html.slice(Math.max(0, match.index - 24), match.index);
    if (rule.ok && rule.ok.test(before)) continue;
    return match[0];
  }
  return null;
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(dist, file);
  for (const rule of banned) {
    const hit = promiseHit(html, rule);
    if (hit) fail(`${rel} contains a profit promise (“${hit}”)`);
  }
}

for (const lang of ['en', 'es', 'no', 'zh', 'vi', 'ru']) {
  for (const page of ['index.html', 'services/index.html', 'about/index.html', 'contact/index.html', 'legal/index.html', 'learn/index.html']) {
    const file = path.join(dist, lang, page);
    if (!fs.existsSync(file)) fail(`missing /${lang}/${page}`);
  }
  const home = fs.readFileSync(path.join(dist, lang, 'index.html'), 'utf8');
  if (!home.includes('Organization')) fail(`/${lang}/ missing Organization JSON-LD`);
  if (!home.includes('hreflang')) fail(`/${lang}/ missing hreflang`);
  if (!home.includes('contacto@vessvalen.com')) fail(`/${lang}/ missing email`);
}

const zhHome = fs.readFileSync(path.join(dist, 'zh', 'index.html'), 'utf8');
if (!zhHome.includes('中国大陆')) fail('Chinese home missing mainland China notice');
if (/立即注册|开通服务|联系我们开通/.test(zhHome)) fail('Chinese home solicits a service');

const guide = fs.readFileSync(path.join(dist, 'en', 'learn', 'staking-and-risk', 'index.html'), 'utf8');
if (!guide.includes('FAQPage')) fail('English staking guide missing FAQPage JSON-LD');

if (!fs.existsSync(path.join(dist, 'robots.txt'))) fail('missing robots.txt');
if (!fs.existsSync(path.join(dist, 'sitemap.xml'))) fail('missing sitemap.xml');
for (const lang of ['en', 'es', 'no', 'zh', 'vi', 'ru']) {
  const file = path.join(dist, lang, 'sitemap.xml');
  if (!fs.existsSync(file)) fail(`missing /${lang}/sitemap.xml`);
  const xml = fs.readFileSync(file, 'utf8');
  if (!xml.includes(`https://vessvalen.com/${lang}/`)) fail(`sitemap ${lang} missing home url`);
  if (!xml.includes(`/learn/staking-and-risk/`)) fail(`sitemap ${lang} missing staking guide`);
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} HTML files. No broken links or compliance flags.`);
