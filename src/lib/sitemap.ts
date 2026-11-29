import { CONTENT_DATE, SITE, locales, pagePath, type Lang } from './site';

interface GuideDate {
  data: { lang: string; slug: string; updated: string };
}

const staticPaths = ['', 'services', 'about', 'contact', 'legal', 'learn', 'research/simulated-trading'];

export function urlsFor(lang: Lang, guides: GuideDate[]) {
  const urls = staticPaths.map((path) => ({
    loc: new URL(pagePath(lang, path), SITE).href,
    lastmod: CONTENT_DATE,
  }));
  for (const guide of guides) {
    if (guide.data.lang !== lang) continue;
    urls.push({
      loc: new URL(pagePath(lang, `learn/${guide.data.slug}`), SITE).href,
      lastmod: guide.data.updated.slice(0, 10),
    });
  }
  return urls;
}

export function sitemapIndex() {
  const body = locales
    .map((locale) => `  <sitemap><loc>${SITE}/${locale.code}/sitemap.xml</loc></sitemap>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}

export function urlSet(lang: Lang, guides: GuideDate[]) {
  const body = urlsFor(lang, guides)
    .map((url) => `  <url><loc>${url.loc}</loc><lastmod>${url.lastmod}</lastmod></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}
