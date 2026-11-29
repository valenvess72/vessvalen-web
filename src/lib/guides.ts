import { pagePath, type Lang } from './site';

export interface CatalogItem {
  order: number;
  idea: string;
  slug: string;
  en: string;
}

export const catalog: CatalogItem[] = [
  {
    order: 1,
    idea: 'IDEA-001',
    slug: 'staking-and-risk',
    en: 'What is crypto staking? Is it safe, and can you lose money?',
  },
  {
    order: 2,
    idea: 'IDEA-002',
    slug: 'crypto-tax-norway',
    en: 'Crypto tax in Norway: staking, mining, selling and wealth tax',
  },
  {
    order: 3,
    idea: 'IDEA-003',
    slug: 'staking-service',
    en: 'How a staking service works: keys, fees and withdrawals',
  },
  {
    order: 4,
    idea: 'IDEA-004',
    slug: 'mining-in-norway',
    en: 'Crypto mining in Norway: hosting your own machine vs cloud mining',
  },
  {
    order: 5,
    idea: 'IDEA-005',
    slug: 'mining-staking-trading',
    en: 'Mining vs staking vs trading: what is the difference?',
  },
  { order: 6, idea: 'IDEA-006', slug: 'stake-bitcoin', en: 'Can you stake Bitcoin?' },
  {
    order: 7,
    idea: 'IDEA-007',
    slug: 'start-trading-crypto',
    en: 'How to start trading crypto — without promised profits',
  },
  {
    order: 8,
    idea: 'IDEA-008',
    slug: 'crypto-rules-norway',
    en: 'Is crypto legal in Norway and Europe? What is an authorized company?',
  },
  {
    order: 9,
    idea: 'IDEA-009',
    slug: 'choose-a-provider',
    en: 'How to choose a staking or mining provider: a checklist',
  },
  {
    order: 10,
    idea: 'IDEA-010',
    slug: 'mining-costs',
    en: 'What is crypto mining and what does it cost?',
  },
  {
    order: 11,
    idea: 'IDEA-011',
    slug: 'cloud-mining-scams',
    en: 'How to avoid cloud-mining and high-yield crypto “interest” scams',
  },
  {
    order: 12,
    idea: 'IDEA-013',
    slug: 'provider-failure',
    en: 'If a crypto provider fails, does Bankenes sikringsfond cover your coins?',
  },
  {
    order: 13,
    idea: 'IDEA-014',
    slug: 'clients-outside-norway',
    en: 'If I live outside Norway, can I use a Norwegian crypto provider?',
  },
];

export const related: Record<string, string[]> = {
  'staking-and-risk': ['staking-service', 'stake-bitcoin', 'cloud-mining-scams', 'provider-failure'],
  'crypto-tax-norway': ['staking-and-risk', 'mining-costs', 'crypto-rules-norway', 'cloud-mining-scams'],
  'staking-service': ['staking-and-risk', 'choose-a-provider', 'provider-failure', 'crypto-rules-norway'],
  'mining-in-norway': ['cloud-mining-scams', 'mining-costs', 'choose-a-provider', 'crypto-tax-norway'],
  'mining-staking-trading': ['staking-and-risk', 'stake-bitcoin', 'mining-costs', 'start-trading-crypto'],
  'stake-bitcoin': ['staking-and-risk', 'cloud-mining-scams', 'mining-staking-trading', 'mining-in-norway'],
  'start-trading-crypto': ['cloud-mining-scams', 'crypto-rules-norway', 'choose-a-provider', 'provider-failure'],
  'crypto-rules-norway': ['provider-failure', 'clients-outside-norway', 'choose-a-provider', 'start-trading-crypto'],
  'choose-a-provider': ['cloud-mining-scams', 'staking-service', 'mining-in-norway', 'provider-failure'],
  'mining-costs': ['mining-in-norway', 'cloud-mining-scams', 'mining-staking-trading', 'crypto-tax-norway'],
  'cloud-mining-scams': ['mining-in-norway', 'choose-a-provider', 'crypto-rules-norway', 'provider-failure'],
  'provider-failure': ['crypto-rules-norway', 'staking-service', 'choose-a-provider', 'crypto-tax-norway'],
  'clients-outside-norway': ['crypto-rules-norway', 'choose-a-provider', 'provider-failure', 'crypto-tax-norway'],
};

export interface GuideRef {
  data: { lang: string; slug: string; title: string; order: number };
}

export function resolveGuide(lang: Lang, slug: string, entries: GuideRef[]) {
  const local = entries.find((entry) => entry.data.lang === lang && entry.data.slug === slug);
  const english = entries.find((entry) => entry.data.lang === 'en' && entry.data.slug === slug);
  const fallback = catalog.find((item) => item.slug === slug);
  if (local) {
    return {
      href: pagePath(lang, `learn/${slug}`),
      title: local.data.title,
      inEnglish: false,
      order: local.data.order,
    };
  }
  return {
    href: pagePath('en', `learn/${slug}`),
    title: english?.data.title ?? fallback?.en ?? slug,
    inEnglish: true,
    order: english?.data.order ?? fallback?.order ?? 99,
  };
}

export function faqsOf(data: {
  faqs?: { q?: string; a?: string; question?: string; answer?: string }[];
  faq?: { q?: string; a?: string; question?: string; answer?: string }[];
}) {
  const raw = data.faqs ?? data.faq ?? [];
  return raw.map((item) => ({
    q: item.q ?? item.question ?? '',
    a: item.a ?? item.answer ?? '',
  }));
}

export function sourcesOf(data: { sources: { name?: string; title?: string; url: string }[] }) {
  return data.sources.map((source) => ({
    name: source.name ?? source.title ?? source.url,
    url: source.url,
  }));
}
