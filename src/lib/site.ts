export const SITE = 'https://vessvalen.com';
export const EMAIL = 'contacto@vessvalen.com';
export const CONTENT_DATE = '2026-11-29';

export const locales = [
  { code: 'en', hreflang: 'en', htmlLang: 'en', og: 'en_US', label: 'English', short: 'EN' },
  { code: 'es', hreflang: 'es', htmlLang: 'es', og: 'es_ES', label: 'Español', short: 'ES' },
  { code: 'no', hreflang: 'nb', htmlLang: 'nb', og: 'nb_NO', label: 'Norsk', short: 'NO' },
  { code: 'zh', hreflang: 'zh-Hans', htmlLang: 'zh-Hans', og: 'zh_CN', label: '中文', short: 'ZH' },
  { code: 'vi', hreflang: 'vi', htmlLang: 'vi', og: 'vi_VN', label: 'Tiếng Việt', short: 'VI' },
  { code: 'ru', hreflang: 'ru', htmlLang: 'ru', og: 'ru_RU', label: 'Русский', short: 'RU' },
] as const;

export type Lang = (typeof locales)[number]['code'];
export type Locale = (typeof locales)[number];

/**
 * Bulgarian is reserved. To publish it:
 * 1. Append a locale object above (code `bg`, hreflang `bg`, htmlLang `bg`).
 * 2. Add `src/i18n/copy/bg.ts` and register it in `src/i18n/index.ts`.
 * 3. Add guides under `src/content/guides/bg/` when translations exist.
 * Until then, do not add empty `/bg/` pages.
 */
export const plannedLocales = ['bg'] as const;

export function isLang(value: string | undefined): value is Lang {
  return locales.some((locale) => locale.code === value);
}

export function localeOf(code: Lang): Locale {
  return locales.find((locale) => locale.code === code)!;
}

/** `path` is '' for home, or 'services', 'learn/slug' without slashes at the ends. */
export function pagePath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}

export function absolute(path: string): string {
  return new URL(path, SITE).href;
}

export function metaDescription(text: string, max = 168): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if ([...clean].length <= max) return clean;
  const cut = [...clean].slice(0, max - 1).join('').trimEnd();
  return `${cut}…`;
}

export function formatDate(iso: string, htmlLang: string): string {
  const date = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(htmlLang, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'KF Vess Valen',
    url: SITE,
    email: EMAIL,
    slogan: 'Kryptogruvedrift, trading og staking',
    founder: {
      '@type': 'Person',
      name: 'Vess Valen',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hagan',
      addressRegion: 'Oslo',
      addressCountry: 'NO',
    },
    description:
      'Early-stage company in formation in Hagan, near Oslo, Norway. It publishes information about crypto trading and staking, with mining as a complement. It does not yet hold a CASP authorisation from Finanstilsynet.',
  };
}
