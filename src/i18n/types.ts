export interface Pillar {
  title: string;
  status: string;
  body: string;
  slug: string;
}

export interface ServiceBlock {
  title: string;
  status: string;
  paragraphs: string[];
  slugs: { slug: string; label: string }[];
  extra?: { path: string; label: string }[];
}

export interface Section {
  h2: string;
  paragraphs: string[];
  links?: { href: string; label: string }[];
}

export interface Copy {
  nav: {
    home: string;
    services: string;
    learn: string;
    about: string;
    contact: string;
    legal: string;
    menu: string;
    language: string;
    skip: string;
  };
  footer: {
    risk: string;
    formation: string;
    china?: string;
  };
  riskBox: { title: string; body: string };
  chinaBanner?: string;
  home: {
    title: string;
    description: string;
    heroAlt: string;
    eyebrow: string;
    h1: string;
    lede: string;
    ctaGuides: string;
    ctaContact: string;
    facts: { label: string; value: string }[];
    pillarsTitle: string;
    pillarsIntro: string;
    pillars: Pillar[];
    comingTitle: string;
    coming: string[];
    guidesTitle: string;
    guidesIntro: string;
    featured: string[];
  };
  services: {
    title: string;
    description: string;
    h1: string;
    lede: string;
    blocks: ServiceBlock[];
    honestTitle: string;
    honest: string[];
  };
  about: {
    title: string;
    description: string;
    h1: string;
    paragraphs: string[];
  };
  contact: {
    title: string;
    description: string;
    h1: string;
    lede: string;
    emailCta: string;
    points: string[];
    seed: string;
  };
  legal: {
    title: string;
    description: string;
    h1: string;
    lede: string;
    sections: Section[];
  };
  research: {
    short: string;
    title: string;
    description: string;
    h1: string;
    lede: string;
    whatTitle: string;
    what: string[];
    rolesTitle: string;
    roles: string[];
    whyTitle: string;
    why: string[];
    notTitle: string;
    not: string[];
    processTitle: string;
    process: string[];
    rulesTitle: string;
    rules: string[];
    faqTitle: string;
    faqs: { q: string; a: string }[];
  };
  learn: {
    title: string;
    description: string;
    h1: string;
    lede: string;
    untranslated: string;
    readEnglish: string;
    faq: string;
    sources: string;
    related: string;
    updated: string;
    minutes: string;
    groups: {
      core: string;
      reference: string;
      mining: string;
    };
  };
  notFound: { title: string; lede: string };
}
