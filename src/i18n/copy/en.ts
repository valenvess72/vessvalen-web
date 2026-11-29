import type { Copy } from '../types';

export const en: Copy = {
  nav: {
    home: 'Home',
    services: 'Services',
    learn: 'Learn',
    about: 'About',
    contact: 'Contact',
    legal: 'Legal',
    menu: 'Menu',
    language: 'Language',
    skip: 'Skip to content',
  },
  footer: {
    risk: 'Crypto assets are volatile. You can lose some or all of your money. Rewards are not guaranteed. This website is general information, not investment, tax or legal advice.',
    formation:
      'KF Vess Valen is in formation and does not yet hold a MiCA CASP authorisation from Finanstilsynet.',
  },
  riskBox: {
    title: 'Risk',
    body: 'You can lose some or all of the money you use. Staking rewards, mining output and trading results are not guaranteed. Crypto is not protected like a bank deposit. This page is information, not a recommendation to buy, sell, stake or mine.',
  },
  home: {
    title: 'KF Vess Valen — crypto trading, staking and mining',
    description:
      'Trading and staking are the core. Mining is a complement. KF Vess Valen, near Oslo, is in formation and not yet authorised. No promised returns.',
    heroAlt: 'A glass cube holding a glowing circuit-board Bitcoin.',
    eyebrow: 'Hagan, near Oslo · Norway',
    h1: 'Trading and staking first. Mining is a complement.',
    lede: 'KF Vess Valen plans to work with clients on crypto trading and staking. Mining is a secondary line, not the lead service. The company is early-stage: there is no trading desk and no custody yet. This site explains how the three activities differ, what can go wrong, and what a serious provider should put in writing before anyone sends coins.',
    ctaGuides: 'Read the guides',
    ctaContact: 'Contact',
    facts: [
      { label: 'Status', value: 'In formation' },
      { label: 'Authorisation', value: 'No CASP yet' },
      { label: 'Home market', value: 'Norway' },
    ],
    pillarsTitle: 'Three activities. None of them is a savings account.',
    pillarsIntro:
      'The words are often sold as if they were the same product. They are not. None of them pays a fixed interest rate, and none of them removes the chance of losing money.',
    pillars: [
      {
        title: 'Trading',
        status: 'Core · not open',
        body: 'Buying and selling can lose money, faster if leverage is involved. The pages here are about starting carefully. There is no trading desk and no client account on this website.',
        slug: 'start-trading-crypto',
      },
      {
        title: 'Staking',
        status: 'Core · not open',
        body: 'On proof-of-stake networks you lock or delegate coins and may receive more of the same coin. Ethereum is the main example: it cannot be mined. The price can fall, funds can stay locked, and a platform can fail. A published rate is variable, not guaranteed.',
        slug: 'ethereum-staking',
      },
      {
        title: 'Mining',
        status: 'Complement · not open',
        body: 'A secondary line, not the service this company leads with. Machines and power on proof-of-work networks — Bitcoin is one, not the only one. An Oslo-zone illustration dated 29 November 2026 was loss-making on electricity alone.',
        slug: 'mining-costs',
      },
    ],
    comingTitle: 'What is not open',
    coming: [
      'No published fee schedule and no list of accepted coins.',
      'No custody of client crypto, and no cloud-mining product.',
      'No claim to be authorised, regulated or covered by a deposit guarantee.',
      'No request, ever, for a wallet recovery phrase.',
    ],
    guidesTitle: 'Start with a question',
    guidesIntro:
      'The guides answer questions people actually ask, and they point to official sources. They are information, not a suggestion to buy, stake or mine.',
    featured: ['start-trading-crypto', 'staking-and-risk', 'ethereum-staking'],
  },
  services: {
    title: 'Planned services — KF Vess Valen',
    description:
      'Trading and staking are the core services planned. Mining is a complement. Nothing here is open, priced or guaranteed.',
    h1: 'Services we plan to offer',
    lede: 'Trading and staking are the core. Mining is a complement. None of them is open today. Nothing on this page is a price, a product or an invitation to send coins. Norway is the home market.',
    blocks: [
      {
        title: 'Trading',
        status: 'Core · not open',
        paragraphs: [
          'Trading means buying and selling, or swapping one crypto asset for another. You can lose money. Leverage can make that faster. Fees and the spread come out of every trade.',
          'In Norway and the EEA, a company that holds client crypto or buys and sells it for clients generally needs a CASP authorisation. An authorisation is not a promise that the price will rise, and it is not the same as a bank deposit guarantee.',
          'KF Vess Valen does not operate a trading venue and does not take trading accounts. The guide is about precautions, not a method for making money.',
        ],
        slugs: [
          { slug: 'start-trading-crypto', label: 'How to start carefully' },
          { slug: 'mining-staking-trading', label: 'How trading, staking and mining differ' },
          { slug: 'crypto-rules-norway', label: 'What an authorised company is' },
        ],
        extra: [{ path: 'research/simulated-trading', label: 'Simulated trading research' }],
      },
      {
        title: 'Staking',
        status: 'Core · not open',
        paragraphs: [
          'A staking service is an arrangement where a company runs the technical work and you provide the coins, in return for a fee. The question that matters first is who holds the withdrawal keys. Ethereum is the case people usually mean: its main network cannot be mined.',
          'If the company holds the coins or the keys, you depend on that company to get them back. Rewards are estimates in the same coin, not a bank interest rate. Lock-ups, slashing and platform failure are real risks. A rate published by an exchange is variable, not guaranteed.',
          'KF Vess Valen does not yet offer this. If a future service holds client crypto, it comes after a CASP authorisation. The page would then say whether it is custodial, who holds the keys, the fee, the exit time, who pays a slashing penalty, and the register link.',
        ],
        slugs: [
          { slug: 'ethereum-staking', label: 'Ethereum can’t be mined: how ETH staking works' },
          { slug: 'staking-and-risk', label: 'What staking is, and how you can lose money' },
          { slug: 'staking-service', label: 'How a staking service works' },
        ],
      },
      {
        title: 'Mining and hosting',
        status: 'Complement · not open',
        paragraphs: [
          'Mining is a complement, not the core. It uses machines and electricity on proof-of-work networks. Bitcoin is one of those networks. Litecoin with Dogecoin, Kaspa and Ethereum Classic are others. Ethereum itself is not mined.',
          'A serious hosting arrangement means you own an identifiable machine and pay for space and power. KF Vess Valen will not sell a fixed daily payout. An illustration for business power in the Oslo zone (NO1), dated 29 November 2026, showed those three examples losing money on electricity alone. It is not a tariff from this company.',
          'There is no hosting site and no power price from this company yet. Norway has its own rules on electricity tax, data-centre registration, noise and planning. Those rules can change.',
        ],
        slugs: [
          { slug: 'mining-costs', label: 'What mining costs' },
          { slug: 'mining-in-norway', label: 'Hosting your own machine, or cloud mining, in Norway' },
        ],
      },
    ],
    honestTitle: 'What must be in writing before any service opens',
    honest: [
      'The legal name of the company and the country it operates from.',
      'Whether client assets are held, and who controls the withdrawal keys.',
      'Fees, what they include, and whether they can change.',
      'How long funds can be locked, and how you exit if the operator stops answering.',
      'Who bears a slashing penalty or a machine that sits idle.',
      'If the service is offered in the EEA and the law requires it, the CASP authorisation and a link to the public register. Until that entry exists, this company will not describe itself as authorised.',
    ],
  },
  about: {
    title: 'About KF Vess Valen',
    description:
      'KF Vess Valen is an early-stage company in Hagan, near Oslo, founded by Vess Valen. It is not yet authorised by Finanstilsynet.',
    h1: 'About KF Vess Valen',
    paragraphs: [
      'KF Vess Valen is the company Vess Valen is building in Hagan, in the Oslo area, Norway. The Norwegian line under the name — Kryptogruvedrift, trading og staking — stays on the logo. It names crypto mining, trading and staking.',
      'The services being prepared as the core are trading and staking. Mining is a secondary complement, not the line the company leads with. Norway is the home market. The company is in formation. It does not yet hold client crypto, it does not publish fees, and it does not hold a MiCA CASP authorisation from Finanstilsynet.',
      'This website exists so that the explanations are public before any service is. The guides describe risks, Norwegian and European rules, and the questions worth asking a provider. They are not a pitch, and they are not personal advice.',
      'The site is written in English, Spanish, Norwegian Bokmål, Simplified Chinese, Vietnamese and Russian. The Chinese pages are information for readers outside mainland China. They do not offer or advertise mining, trading or staking services there. Bulgarian can be added later, when a full translation exists.',
      'If you write to the company, use the contact page. Nobody at KF Vess Valen will ask for the recovery phrase of a wallet.',
    ],
  },
  contact: {
    title: 'Contact KF Vess Valen',
    description:
      'Email contacto@vessvalen.com. There is no form and no account. Do not send a wallet recovery phrase.',
    h1: 'Contact',
    lede: 'For a general question, write by email. There is no contact form, because this site has no server behind it. Writing does not open an account, and it does not reserve a service.',
    emailCta: 'Email contacto@vessvalen.com',
    points: [
      'The company is based in Hagan, near Oslo, Norway.',
      'Say what the question is about: a guide, a future service, or a correction.',
      'Do not send crypto to any address you see elsewhere and assume it belongs to this company. This site publishes no deposit address.',
      'A reply may take time. Email is not a channel for emergencies.',
    ],
    seed: 'Never send your wallet recovery phrase, private keys or screenshots of them. A real service does not need them, and this company will not ask.',
  },
  legal: {
    title: 'Legal notice and disclaimer — KF Vess Valen',
    description:
      'KF Vess Valen is in formation and has no Finanstilsynet CASP authorisation. The site is information, not financial advice.',
    h1: 'Legal notice',
    lede: 'Read this before you rely on anything else on the site. It was written on 29 November 2026. Laws, registers and tax rates change. Check the official pages, or speak to a qualified adviser, before you act.',
    sections: [
      {
        h2: 'Who publishes this site',
        paragraphs: [
          'This website is published by KF Vess Valen, an early-stage company in formation. The person responsible is Vess Valen, based in Hagan, near Oslo, Norway. The contact address is contacto@vessvalen.com.',
          'The site is intended to be available at https://vessvalen.com. It is a static website. It does not take orders and it does not hold client assets.',
        ],
      },
      {
        h2: 'No CASP authorisation yet',
        paragraphs: [
          'Norway’s crypto-asset act (kryptoeiendelsloven) has applied since 1 July 2025 and brings the European MiCA regulation into Norwegian law. Companies that provide services such as custody, exchange or running a trading platform in the EEA generally need a CASP authorisation from Finanstilsynet, and a physical presence in the EEA.',
          'KF Vess Valen does not hold that authorisation. It is not listed as an authorised crypto-asset service provider. It must not be described as regulated, licensed or supervised. If an authorisation is granted later, the legal page and the service pages will link to the public register entry. Until then, no service that requires authorisation is offered.',
          'Whether a particular future model needs that authorisation is a question for a lawyer, based on the real contract. This page does not decide it.',
        ],
        links: [
          { href: 'https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/', label: 'Finanstilsynet — crypto assets and MiCA' },
          {
            href: 'https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/kryptoeiendelstjenesteytere-casp',
            label: 'Finanstilsynet — CASP providers',
          },
        ],
      },
      {
        h2: 'Information, not advice',
        paragraphs: [
          'Articles, checklists and service descriptions are general information. They are not investment advice, tax advice, legal advice or a personal recommendation. They do not take account of your situation, your country of residence beyond the Norwegian rules they describe, or your ability to bear a loss.',
          'MiCA article 66 requires information about crypto-assets to be fair, clear and not misleading, and it requires a warning about risk. This site follows that standard even though the company is not yet an authorised provider.',
        ],
        links: [
          {
            href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-66-obligation-act-honestly-fairly',
            label: 'ESMA — MiCA article 66',
          },
        ],
      },
      {
        h2: 'Risk, and no guaranteed result',
        paragraphs: [
          'Crypto-asset prices can fall a long way, including to zero. You can lose some or all of the money you use. Staking rewards, mining output and trading results are not guaranteed. A percentage you see elsewhere is not an offer from KF Vess Valen.',
          'Crypto is not covered by the Norwegian bank deposit guarantee. An authorisation, if one exists for some other company, does not mean you cannot lose money.',
        ],
      },
      {
        h2: 'Mainland China',
        paragraphs: [
          'Official notices from 2021 in mainland China treat virtual-currency mining and virtual-currency trading services as activities to be restricted or eliminated. The Simplified Chinese pages on this site are information for readers outside mainland China. They do not offer, advertise or invite mining, trading or staking services directed at mainland China.',
        ],
        links: [
          {
            href: 'https://www.gov.cn/zhengce/zhengceku/2021-09/25/content_5639225.htm',
            label: 'Notice on virtual-currency mining (gov.cn, 2021)',
          },
          {
            href: 'https://www.gov.cn/zhengce/zhengceku/2021-10/08/content_5641404.htm',
            label: 'Notice on virtual-currency trading risks (gov.cn, 2021)',
          },
        ],
      },
      {
        h2: 'Tax and other rules',
        paragraphs: [
          'In Norway, crypto is generally taxed. Rewards and mined coins are often income when you receive them, and selling or swapping can create a gain or a loss. Wealth tax may apply to what you hold. The guides link to Skatteetaten. They are not a calculation of what you owe, and they are not a reason to skip the official pages.',
          'Rules outside Norway are different. This site does not give a tax figure for other countries.',
        ],
        links: [
          {
            href: 'https://www.skatteetaten.no/en/person/taxes/get-the-taxes-right/shares-and-securities/about-shares-and-securities/digital-currency/tax-regulations-virtual-currency/',
            label: 'Skatteetaten — tax on virtual currency',
          },
        ],
      },
      {
        h2: 'Privacy',
        paragraphs: [
          'This is a static site. It has no account system and no contact form. It does not set analytics cookies and it does not sell personal data, because the site itself does not collect it.',
          'If you send an email to contacto@vessvalen.com, that message is handled by your email provider and by the inbox of the company. Do not include a wallet recovery phrase, private keys, or copies of identity documents unless the company has asked for a specific document through a channel you have checked.',
          'The site is hosted as a static site. The host may process technical logs, such as IP addresses, under its own terms. Those logs are not used by KF Vess Valen to build marketing profiles.',
        ],
      },
      {
        h2: 'External links and changes',
        paragraphs: [
          'Links to Finanstilsynet, Skatteetaten, ethereum.org, bitcoin.org and other sites leave this website. Those organisations do not endorse KF Vess Valen. Examples of other companies, where a guide mentions one, are dated facts, not recommendations.',
          'Pages can be updated when a rule or a company fact changes. The date on a guide is the date of that text. If a service ever opens, the service page will replace the “not open” wording with terms that can be checked. This notice will be updated at the same time.',
        ],
      },
    ],
  },
  learn: {
    title: 'Guides — KF Vess Valen',
    description:
      'Guides on trading and staking first, then rules and tax. Mining is a complement. No promised returns.',
    h1: 'Guides',
    lede: 'Fourteen guides. Trading and staking come first. Mining is grouped after them, as a complement. Start with the question you actually have.',
    untranslated: 'Not translated yet. The full guide is in English.',
    readEnglish: 'Read in English',
    faq: 'Questions and answers',
    sources: 'Sources',
    related: 'Related guides',
    updated: 'Updated',
    minutes: '{n} min read',
    groups: {
      core: 'Trading and staking',
      reference: 'Rules, tax and choosing a firm',
      mining: 'Mining, as a complement',
    },
  },
  research: {
    short: 'Simulated trading',
    title: 'Simulated trading research — KF Vess Valen',
    description:
      'We test automated crypto and US stock and ETF strategies with simulated money only. No client funds, no signals, and no bots for sale.',
    h1: 'Automated trading research, in simulation only',
    lede: 'KF Vess Valen tests and evaluates automated trading strategies for crypto and for US stocks and ETFs. The work uses simulated money only. No real funds are used, and no client money is involved. Every result is simulated.',
    whatTitle: 'What we do',
    what: [
      'A small team of AI assistants does the work. They test ideas in a simulated environment, also called paper trading. Nothing in that environment is a live order, and nothing is sent to a client.',
    ],
    rolesTitle: 'Who does the work',
    roles: [
      'A coordinator, who keeps the work in order.',
      'A market scout, who looks at public market information.',
      'An analyst, who reads what the scout brings back.',
      'A strategist, who writes the hypothesis to test.',
      'A risk controller, who checks the limits before a paper test runs.',
      'A paper-only operator, who places simulated orders and nothing else.',
    ],
    whyTitle: 'Why we do this',
    why: [
      'The aim is to learn, to measure risk, and to build discipline before any real service is offered. A simulation shows how a written rule behaves. It is not a forecast of what would happen with real money.',
    ],
    notTitle: 'What we do not do',
    not: [
      'We do not trade for clients.',
      'We do not manage money.',
      'We do not give trading signals or investment advice.',
      'We do not sell trading bots.',
      'Simulated results do not predict real results.',
    ],
    processTitle: 'Our process',
    process: [
      'Write a hypothesis: what the strategy is meant to do, and what would show that it failed.',
      'Run a paper test with simulated money only.',
      'Review the risk: what could go wrong, and what the test did not cover.',
      'Write down the result. The note records the test. It is not a performance claim, and this page states no figures.',
    ],
    rulesTitle: 'Authorisation',
    rules: [
      'KF Vess Valen is a company in formation. It does not hold a MiCA CASP authorisation from Finanstilsynet. This research is not a trading service.',
      'Any future service that traded for clients, or held their assets, would need the authorisation the law requires. That authorisation does not exist today, and this page does not offer the service.',
    ],
    faqTitle: 'Questions and answers',
    faqs: [
      {
        q: 'Can I use your trading bots?',
        a: 'No. Not as a service. The assistants work inside a simulation. There is no bot to hand over, and nothing on this page is an invitation to send money or to open an account.',
      },
      {
        q: 'Do you trade with client money?',
        a: 'No. The tests use simulated money only. No real funds are used, and no client money is involved. KF Vess Valen does not take trading accounts.',
      },
      {
        q: 'Do simulated results tell me what would happen with real money?',
        a: 'No. A paper test leaves out costs, delays, and mistakes that show up when real orders are sent. Simulated results do not predict real results. This page states no performance figures.',
      },
      {
        q: 'Are you authorised to offer trading?',
        a: 'No. KF Vess Valen is in formation and does not hold a MiCA CASP authorisation from Finanstilsynet. Any future real service would need the required authorisation. This page is information, not investment advice.',
      },
    ],
  },
  notFound: {
    title: 'Page not found',
    lede: 'That address is not on this site. Choose a language to go to the home page.',
  },
};
