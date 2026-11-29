import type { Copy } from '../types';

const china =
  '本中文页面面向中国大陆以外的读者，只提供信息。本站不向中国大陆提供、宣传或招揽挖矿、交易或质押服务。';

export const zh: Copy = {
  nav: {
    home: '首页',
    services: '主题说明',
    learn: '指南',
    about: '关于',
    contact: '联系',
    legal: '法律声明',
    menu: '菜单',
    language: '语言',
    skip: '跳到正文',
  },
  footer: {
    risk: '加密资产价格波动很大。你可能损失部分或全部资金。奖励没有保证。本站只提供一般信息，不构成投资、税务或法律建议。',
    formation: 'KF Vess Valen 正在设立之中，尚未获得挪威金融监管局 Finanstilsynet 的 MiCA CASP 许可。',
    china,
  },
  riskBox: {
    title: '风险',
    body: '你可能损失部分或全部资金。质押奖励、挖矿所得和交易结果都没有保证。加密资产不像银行存款那样受存款保险保护。本页只是信息，不是买入、卖出、质押或挖矿的建议。',
  },
  chinaBanner: china,
  home: {
    title: 'KF Vess Valen — 加密货币交易、质押与挖矿说明',
    description:
      '交易和质押是核心，挖矿是补充。KF Vess Valen 位于挪威奥斯陆附近的 Hagan。公司正在设立，尚未获许可。不承诺收益。中文页只供了解。',
    heroAlt: '玻璃方块里一枚发光的电路比特币。',
    eyebrow: '挪威 · 奥斯陆附近的 Hagan',
    h1: '先把风险说清楚：交易和质押是核心，挖矿是补充。',
    lede: 'KF Vess Valen 是 Vess Valen 在挪威设立中的公司。准备中的核心是交易和质押，挖矿是次要补充。这个中文站只做说明，面向中国大陆以外的读者。它不邀请任何人在中国大陆交易、质押或挖矿，也不接受客户资产。',
    ctaGuides: '阅读指南',
    ctaContact: '联系',
    facts: [
      { label: '状态', value: '正在设立' },
      { label: '许可', value: '尚无 CASP' },
      { label: '页面性质', value: '仅供了解' },
    ],
    pillarsTitle: '三件事，都不是银行存款。',
    pillarsIntro: '这三个词经常被说成同一种产品。它们不是。没有一种会支付固定利息，也没有一种能去掉亏钱的可能。',
    pillars: [
      {
        title: '交易',
        status: '核心 · 未开放',
        body: '买入和卖出都可能亏钱，使用杠杆时会更快。这里只说明如何谨慎理解这件事。本站没有交易平台，也不接受客户资产。',
        slug: 'start-trading-crypto',
      },
      {
        title: '质押',
        status: '核心 · 未开放',
        body: '在权益证明网络上，你锁定或委托币，有可能再收到同一种币。以太坊是主要例子：主网不能再挖矿。币价可以下跌，平台也可能出问题。交易所公布的比率会变，没有保证。',
        slug: 'ethereum-staking',
      },
      {
        title: '挖矿',
        status: '补充 · 未开放',
        body: '次要补充，不是公司要带头做的服务。工作量证明不只是比特币。2026年11月29日奥斯陆电价区（NO1）的说明里，三个例子只算电费就已经亏损。',
        slug: 'mining-costs',
      },
    ],
    comingTitle: '现在没有的东西',
    coming: [
      '没有费率表，也没有可接受的币种清单。',
      '不托管客户的加密资产，也没有云挖矿产品。',
      '不声称已获许可、受监管或享受存款保险。',
      '不会向你索要钱包恢复词。',
    ],
    guidesTitle: '从问题开始',
    guidesIntro: '指南先回答交易和质押的问题，挖矿作为补充放在后面，并指向公开来源。这些文字不是购买建议，也不向中国大陆招揽服务。',
    featured: ['start-trading-crypto', 'staking-and-risk', 'ethereum-staking'],
  },
  services: {
    title: '交易、质押与挖矿是什么 — KF Vess Valen',
    description: '交易和质押是核心，挖矿是补充。面向中国大陆以外的读者。不提供、不招揽这些服务。没有收益承诺。',
    h1: '这些活动是什么',
    lede: '这一页先解释交易和质押，挖矿作为补充放在后面，方便中国大陆以外的读者理解差别和风险。KF Vess Valen 不通过本页向中国大陆提供或招揽服务。公司在挪威仍在设立之中，目前也不向任何地方接受客户资产。',
    blocks: [
      {
        title: '交易',
        status: '核心 · 只作说明',
        paragraphs: [
          '交易是买入、卖出，或把一种加密资产换成另一种。你可能亏钱。杠杆会让亏损来得更快。每次成交通常都有手续费和价差。',
          '在挪威和欧洲经济区，为客户保管加密资产或代客户买卖，通常需要 CASP 许可。许可不是价格上涨的保证，也不是银行存款保险。',
          'KF Vess Valen 不运营交易场所，也不在本站开通交易账户。中文内容不邀请在中国大陆开户或交易。',
        ],
        slugs: [
          { slug: 'start-trading-crypto', label: '如何谨慎理解交易' },
          { slug: 'crypto-rules-norway', label: '挪威和欧洲的许可是什么' },
        ],
        extra: [{ path: 'research/simulated-trading', label: '模拟交易研究' }],
      },
      {
        title: '质押',
        status: '核心 · 只作说明',
        paragraphs: [
          '质押服务通常是一家公司负责技术操作，你提供币，对方收取费用。最先要问的是：提现密钥在谁手里。人们常问的是以太坊：主网不能再挖矿。',
          '如果公司保管币或密钥，你能不能拿回，取决于这家公司。奖励是同一种币的估计，不是银行存款利息。交易所公布的比率会变，没有保证。',
          'KF Vess Valen 目前不提供质押服务。若将来的服务要保管客户的币，须先取得 CASP 许可。本页不邀请读者把币转给公司，也不向中国大陆招揽。',
        ],
        slugs: [
          { slug: 'ethereum-staking', label: '以太坊不能挖矿：ETH 质押如何运作' },
          { slug: 'staking-and-risk', label: '质押是什么，为什么可能亏钱' },
          { slug: 'staking-service', label: '质押服务如何运作' },
        ],
      },
      {
        title: '挖矿',
        status: '补充 · 只作说明',
        paragraphs: [
          '挖矿是补充，不是核心。它用设备和电力在工作量证明网络上工作。比特币是其中一种。莱特币与狗狗币合并挖矿、Kaspa 和以太坊经典是另外几种。以太坊本身不能挖。',
          '认真的托管意味着你拥有一台能核对型号和序列号的机器。本站不会出售固定的每日收入。2026年11月29日奥斯陆电价区（NO1）的企业电费说明里，上述三个例子只算电费就已经亏损。那不是本公司的电价。',
          '本站不招揽在中国大陆安装机器、购买托管或购买云挖矿。',
        ],
        slugs: [
          { slug: 'mining-costs', label: '挖矿要花哪些成本' },
          { slug: 'mining-in-norway', label: '挪威的托管和云挖矿' },
        ],
      },
    ],
    honestTitle: '比较任何一家公司时，值得写下来的问题',
    honest: [
      '公司的法定名称和所在国家。',
      '是否保管客户资产，提现密钥由谁控制。',
      '费用包含什么，会不会改变。',
      '资金会锁多久，对方不回复时你如何退出。',
      '罚没或机器停机的损失由谁承担。',
      '如果服务面向欧洲经济区且法律要求许可，对方应给出 CASP 许可和公共登记链接。KF Vess Valen 目前没有这项许可，因此不称自己已获授权。',
    ],
  },
  about: {
    title: '关于 KF Vess Valen',
    description: 'KF Vess Valen 由 Vess Valen 在挪威奥斯陆附近的 Hagan 设立。公司尚未获得 Finanstilsynet 的许可。中文页面仅供了解。',
    h1: '关于 KF Vess Valen',
    paragraphs: [
      'KF Vess Valen 是 Vess Valen 在挪威奥斯陆附近的 Hagan 正在设立的公司。名称下的挪威语 “Kryptogruvedrift, trading og staking” 留在标志上。它的意思是加密货币挖矿、交易和质押。',
      '正在准备的核心是交易和质押。挖矿是次要补充，不是公司用来打头的业务。本国市场是挪威。目前公司正在设立：不托管客户的加密资产，没有公开费率，也没有挪威金融监管局 Finanstilsynet 的 MiCA CASP 许可。中文页只供了解，不向中国大陆招揽服务。',
      '这个网站先把说明公开。指南讲风险、挪威和欧洲的规则，以及向服务商该问的问题。它们不是推销，也不是针对你个人的建议。',
      china,
      '如果写信给公司，请用联系页。KF Vess Valen 不会向你索要钱包恢复词。',
    ],
  },
  contact: {
    title: '联系 KF Vess Valen',
    description: '邮箱 contacto@vessvalen.com。没有表单，也没有账户。不要发送钱包恢复词。本页不招揽中国大陆的客户。',
    h1: '联系',
    lede: '一般问题可以发邮件。本站没有表单，因为后面没有服务器。发信不会开立账户，也不会保留一项服务。本页不面向中国大陆招揽挖矿、交易或质押。',
    emailCta: '发邮件至 contacto@vessvalen.com',
    points: [
      '公司位于挪威奥斯陆附近的 Hagan。',
      '请写明问题：一篇指南、将来的服务，或一处需要更正的事实。',
      '不要把币转到你在别处看到的地址，并以为那是这家公司。本站不公布任何充值地址。',
      '回复可能需要时间。邮件不是紧急渠道。',
    ],
    seed: '不要发送钱包恢复词、私钥或它们的截图。正经的服务不需要这些，这家公司也不会索要。',
  },
  legal: {
    title: '法律声明 — KF Vess Valen',
    description: 'KF Vess Valen 正在设立，尚无 Finanstilsynet 的 CASP 许可。网站内容是信息，不是财务建议。中文页面不向中国大陆招揽服务。',
    h1: '法律声明',
    lede: '在依赖本站其他内容之前，请先阅读本页。文本写于 2026 年 11 月 29 日。法律、登记和税率都会变。行动前请核对官方页面，或咨询合格的顾问。',
    sections: [
      {
        h2: '谁发布本站',
        paragraphs: [
          '本站由正在设立的 KF Vess Valen 发布。负责人为 Vess Valen，位于挪威奥斯陆附近的 Hagan。联系邮箱是 contacto@vessvalen.com。',
          '网站计划发布在 https://vessvalen.com。这是一个静态网站。它不接受订单，也不保管客户资产。',
        ],
      },
      {
        h2: '尚未获得 CASP 许可',
        paragraphs: [
          '挪威加密资产法（kryptoeiendelsloven）自 2025 年 7 月 1 日起施行，并把欧洲 MiCA 条例纳入挪威法律。在欧洲经济区提供托管、兑换或运营交易平台等服务，通常需要 Finanstilsynet 的 CASP 许可，以及在欧洲经济区的实际存在。',
          'KF Vess Valen 没有这项许可，也未作为获授权的加密资产服务商列入登记。不得把公司说成已受监管、已获牌照或受监督。若将来获得许可，本页和服务说明会链接到公共登记。在此之前，不提供需要许可的服务。',
          '某种未来的业务模式是否需要许可，要由律师根据真实合同判断。本页不作这个判断。',
        ],
        links: [
          { href: 'https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/', label: 'Finanstilsynet — 加密资产与 MiCA' },
          {
            href: 'https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/kryptoeiendelstjenesteytere-casp',
            label: 'Finanstilsynet — CASP 服务商',
          },
        ],
      },
      {
        h2: '这是信息，不是建议',
        paragraphs: [
          '文章、清单和活动说明都是一般信息。它们不是投资建议、税务建议、法律建议，也不是针对你个人的推荐。',
          'MiCA 第 66 条要求有关加密资产的信息公平、清晰、不误导，并警告风险。尽管公司还不是获授权的服务商，本站仍按这个标准写作。',
        ],
        links: [
          {
            href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-66-obligation-act-honestly-fairly',
            label: 'ESMA — MiCA 第 66 条',
          },
        ],
      },
      {
        h2: '风险，以及没有保证的结果',
        paragraphs: [
          '加密资产价格可以大幅下跌，也可以跌到零。你可能损失部分或全部资金。质押奖励、挖矿所得和交易结果都没有保证。你在别处看到的百分比不是 KF Vess Valen 的报价。',
          '加密资产不在挪威银行存款保险的覆盖范围内。别的公司持有许可，也不表示你不会亏钱。',
        ],
      },
      {
        h2: '中国大陆',
        paragraphs: [
          '2021 年中国大陆的官方通知，将虚拟货币挖矿和虚拟货币交易炒作相关活动作为予以整治或取缔的对象。本站简体中文页面面向中国大陆以外的读者，只提供信息，不向中国大陆提供、宣传或招揽挖矿、交易或质押服务。',
        ],
        links: [
          {
            href: 'https://www.gov.cn/zhengce/zhengceku/2021-09/25/content_5639225.htm',
            label: '关于整治虚拟货币挖矿活动的通知（中国政府网，2021）',
          },
          {
            href: 'https://www.gov.cn/zhengce/zhengceku/2021-10/08/content_5641404.htm',
            label: '关于进一步防范和处置虚拟货币交易炒作风险的通知（中国政府网，2021）',
          },
        ],
      },
      {
        h2: '税务和其他规则',
        paragraphs: [
          '在挪威，加密资产通常要纳税。奖励和挖矿所得往往在收到时算收入，出售或兑换可能产生盈亏。年末持有的资产可能计入财富税。指南会链到 Skatteetaten。它们不算你个人该交多少。',
          '挪威以外的规则不同。本站不提供其他国家的税率。',
        ],
        links: [
          {
            href: 'https://www.skatteetaten.no/en/person/taxes/get-the-taxes-right/shares-and-securities/about-shares-and-securities/digital-currency/tax-regulations-virtual-currency/',
            label: 'Skatteetaten — 虚拟货币税务',
          },
        ],
      },
      {
        h2: '隐私',
        paragraphs: [
          '这是一个静态网站。没有账户，也没有联系表单。不设置分析类 cookie，也不出售个人数据，因为网站本身不收集这些数据。',
          '如果你写信到 contacto@vessvalen.com，邮件由你的邮件服务商和公司的收件箱处理。不要附上钱包恢复词、私钥或身份证件复印件。',
          '网站以静态站点托管。托管方可能按其自身条款处理技术日志（例如 IP 地址）。KF Vess Valen 不用这些日志做营销画像。',
        ],
      },
      {
        h2: '外部链接和变更',
        paragraphs: [
          '指向 Finanstilsynet、Skatteetaten、ethereum.org、bitcoin.org 和其他网站的链接会离开本站。这些机构并不背书 KF Vess Valen。指南里提到其他公司时，那是注明日期的事实，不是推荐。',
          '规则或公司事实变化时，页面会更新。指南上的日期是该文本的日期。',
        ],
      },
    ],
  },
  learn: {
    title: '指南 — KF Vess Valen',
    description: '先是交易和质押，挖矿作为补充。另有挪威规则说明。不承诺收益。中文内容只供了解，不向中国大陆招揽服务。',
    h1: '指南',
    lede: '十四篇指南。交易和质押在前，挖矿作为补充放在后面。中文内容只供了解，不向中国大陆招揽服务。',
    untranslated: '尚无中文版。完整指南为英文。',
    readEnglish: '阅读英文',
    faq: '问题与回答',
    sources: '来源',
    related: '相关指南',
    updated: '更新日期',
    minutes: '阅读约 {n} 分钟',
    groups: {
      core: '交易和质押',
      reference: '规则、税务和如何选择',
      mining: '挖矿，作为补充',
    },
  },
  research: {
    short: '模拟交易',
    title: '模拟交易研究 — KF Vess Valen',
    description: '我们只用模拟资金测试加密货币以及美国股票和 ETF 的自动策略。没有客户资金，不提供信号，也不出售机器人。本页只供了解。',
    h1: '自动交易研究，只在模拟环境中进行',
    lede: 'KF Vess Valen 测试并评估加密货币以及美国股票和 ETF 的自动交易策略。工作只用模拟资金。不使用真实资金，也不涉及客户的钱。每一个结果都是模拟的。本页面向中国大陆以外的读者，只提供信息，不向中国大陆招揽交易或任何服务。',
    whatTitle: '我们做什么',
    what: [
      '一小支人工智能助手团队做这些工作。他们在模拟环境里测试想法，也可以叫纸上交易。那个环境里没有真实订单，也没有任何东西发给客户。',
    ],
    rolesTitle: '谁在做这些工作',
    roles: [
      '协调者，负责把工作排清楚。',
      '市场侦察，查看公开的市场信息。',
      '分析员，阅读侦察带回来的材料。',
      '策略师，写下要测试的假设。',
      '风险控制，在纸上测试开始前核对限制。',
      '只做模拟的操作员，只下达模拟订单，不做别的。',
    ],
    whyTitle: '为什么做这件事',
    why: [
      '目的是学习、衡量风险，并在提供任何真实服务之前建立纪律。模拟只说明一条写下来的规则如何表现。它不是真实资金会发生什么的预测。',
    ],
    notTitle: '我们不做什么',
    not: [
      '我们不为客户交易。',
      '我们不管理资金。',
      '我们不提供交易信号，也不提供投资建议。',
      '我们不出售交易机器人。',
      '模拟结果不能预测真实结果。',
    ],
    processTitle: '我们的过程',
    process: [
      '写下假设：策略打算做什么，以及什么情况说明它失败了。',
      '只用模拟资金做纸上测试。',
      '做风险复核：什么可能出错，测试没有覆盖什么。',
      '把结果写下来。记录的是这次测试。它不是业绩说明，本页也不给出任何数字。',
    ],
    rulesTitle: '许可',
    rules: [
      'KF Vess Valen 正在设立之中。它没有挪威金融监管局 Finanstilsynet 的 MiCA CASP 许可。这项研究不是交易服务。',
      '将来如果有一项为客户交易或保管其资产的服务，必须先取得法律要求的许可。今天没有这项许可，本页也不提供这项服务。中文内容只供了解，不向中国大陆招揽。',
    ],
    faqTitle: '问题与回答',
    faqs: [
      {
        q: '我能使用你们的交易机器人吗？',
        a: '不能。不能当作一项服务。助手只在模拟环境里工作。没有可以交给你的机器人，本页也不是邀请你汇款或开户。',
      },
      {
        q: '你们用客户的钱交易吗？',
        a: '不用。测试只用模拟资金。不使用真实资金，也不涉及客户的钱。KF Vess Valen 不接受交易账户。',
      },
      {
        q: '模拟结果能说明真实资金会怎样吗？',
        a: '不能。纸上测试没有计入真实下单时才会出现的费用、延迟和差错。模拟结果不能预测真实结果。本页不给出任何业绩数字。',
      },
      {
        q: '你们有提供交易的许可吗？',
        a: '没有。KF Vess Valen 正在设立，没有 Finanstilsynet 的 MiCA CASP 许可。将来任何真实服务都需要法律要求的许可。本页只是信息，不是投资建议。',
      },
    ],
  },
  notFound: {
    title: '找不到页面',
    lede: '这个地址不在本站。请选择一种语言回到首页。',
  },
};
