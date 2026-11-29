import { pagePath, type Lang } from './site';

export type GuideGroup = 'core' | 'reference' | 'mining';

export interface CatalogItem {
  order: number;
  idea: string;
  slug: string;
  en: string;
  group: GuideGroup;
}

export const catalog: CatalogItem[] = [
  {
    order: 7,
    idea: 'IDEA-007',
    slug: 'start-trading-crypto',
    en: 'How to start trading crypto — without promised profits',
    group: 'core',
  },
  {
    order: 1,
    idea: 'IDEA-001',
    slug: 'staking-and-risk',
    en: 'What is crypto staking? Is it safe, and can you lose money?',
    group: 'core',
  },
  {
    order: 3,
    idea: 'IDEA-003',
    slug: 'staking-service',
    en: 'How a staking service works: keys, fees and withdrawals',
    group: 'core',
  },
  {
    order: 15,
    idea: 'IDEA-015',
    slug: 'ethereum-staking',
    en: "Ethereum can't be mined: how ETH staking works",
    group: 'core',
  },
  { order: 6, idea: 'IDEA-006', slug: 'stake-bitcoin', en: 'Can you stake Bitcoin?', group: 'core' },
  {
    order: 5,
    idea: 'IDEA-005',
    slug: 'mining-staking-trading',
    en: 'Trading, staking and mining: what is the difference?',
    group: 'core',
  },
  {
    order: 8,
    idea: 'IDEA-008',
    slug: 'crypto-rules-norway',
    en: 'Is crypto legal in Norway and Europe? What is an authorized company?',
    group: 'reference',
  },
  {
    order: 12,
    idea: 'IDEA-013',
    slug: 'provider-failure',
    en: 'If a crypto provider fails, does Bankenes sikringsfond cover your coins?',
    group: 'reference',
  },
  {
    order: 9,
    idea: 'IDEA-009',
    slug: 'choose-a-provider',
    en: 'How to choose a staking or mining provider: a checklist',
    group: 'reference',
  },
  {
    order: 2,
    idea: 'IDEA-002',
    slug: 'crypto-tax-norway',
    en: 'Crypto tax in Norway: staking, mining, selling and wealth tax',
    group: 'reference',
  },
  {
    order: 13,
    idea: 'IDEA-014',
    slug: 'clients-outside-norway',
    en: 'If I live outside Norway, can I use a Norwegian crypto provider?',
    group: 'reference',
  },
  {
    order: 10,
    idea: 'IDEA-010',
    slug: 'mining-costs',
    en: 'What is crypto mining and what does it cost?',
    group: 'mining',
  },
  {
    order: 4,
    idea: 'IDEA-004',
    slug: 'mining-in-norway',
    en: 'Crypto mining in Norway: hosting your own machine vs cloud mining',
    group: 'mining',
  },
  {
    order: 11,
    idea: 'IDEA-011',
    slug: 'cloud-mining-scams',
    en: 'How to avoid cloud-mining and high-yield crypto “interest” scams',
    group: 'mining',
  },
];

export const related: Record<string, string[]> = {
  'staking-and-risk': ['ethereum-staking', 'staking-service', 'start-trading-crypto', 'stake-bitcoin'],
  'crypto-tax-norway': ['staking-and-risk', 'mining-costs', 'crypto-rules-norway', 'cloud-mining-scams'],
  'staking-service': ['ethereum-staking', 'staking-and-risk', 'choose-a-provider', 'provider-failure'],
  'mining-in-norway': ['mining-costs', 'ethereum-staking', 'cloud-mining-scams', 'start-trading-crypto'],
  'mining-staking-trading': ['start-trading-crypto', 'staking-and-risk', 'ethereum-staking', 'mining-costs'],
  'stake-bitcoin': ['ethereum-staking', 'staking-and-risk', 'mining-staking-trading', 'start-trading-crypto'],
  'start-trading-crypto': ['staking-and-risk', 'ethereum-staking', 'crypto-rules-norway', 'mining-staking-trading'],
  'ethereum-staking': ['staking-and-risk', 'staking-service', 'stake-bitcoin', 'mining-costs'],
  'crypto-rules-norway': ['provider-failure', 'clients-outside-norway', 'choose-a-provider', 'start-trading-crypto'],
  'choose-a-provider': ['cloud-mining-scams', 'staking-service', 'mining-in-norway', 'provider-failure'],
  'mining-costs': ['mining-in-norway', 'ethereum-staking', 'mining-staking-trading', 'cloud-mining-scams'],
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
