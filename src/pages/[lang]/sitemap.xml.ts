import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { urlSet } from '../../lib/sitemap';
import { isLang, locales } from '../../lib/site';

export const prerender = true;

export function getStaticPaths() {
  return locales.map((locale) => ({ params: { lang: locale.code } }));
}

export const GET: APIRoute = async ({ params }) => {
  if (!isLang(params.lang)) return new Response('Not found', { status: 404 });
  const guides = await getCollection('guides');
  return new Response(urlSet(params.lang, guides), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
