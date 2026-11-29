---
lang: "zh"
idea: "IDEA-003"
slug: "staking-service"
title: "质押服务如何运作：钥匙、费用和取回"
description: "谁保管提款钥匙，质押服务如何收费，服务商倒闭时会怎样。质押不是银行存款，奖励没有保证。"
updated: "2026-11-29"
minutes: 8
order: 3
faqs:
  - q: "什么是质押服务？"
    a: "质押服务是一种安排：一家公司替你运行质押或验证者，并为此收取费用。你不必自己架设设备。你确实把过程的一部分交给了别人。奖励没有保证，币被锁住时价格也可以下跌。开始之前，先读清提款钥匙在谁手里。"
  - q: "提款钥匙应当由谁保管？"
    a: "最要紧的是提款钥匙，因为它们决定你退出时币去哪里。如果你持有它们，服务在这一点上是非托管的。如果公司持有它们，你要拿回币，就得依靠公司。没有值得信任的服务会向你索要钱包的秘密恢复词。"
  - q: "托管质押和非托管质押有什么区别？"
    a: "托管质押里，公司保管你的币或钥匙。它更简单，你承担公司倒闭的风险。非托管质押里，你保留提款钥匙。两种安排都消除不了价格下跌、锁定期，或验证者违规时受罚的风险。读合同，看那笔惩罚由谁付。"
  - q: "质押服务的奖励有保证吗？"
    a: "没有。你看到的百分比是估计。它们以同一种加密货币支付，不是以克朗、欧元或美元计的固定金额。网络、验证者和费用都可以改变结果。币价下跌的幅度可以大于奖励。质押服务不是银行存款，加密货币也不享受存款保障。"
  - q: "质押服务收多少费用？"
    a: "服务通常从奖励里抽取一个百分比，或收取定期费用。要问那个数字是扣费之前还是之后，以及发生罚没或长时间停机时由谁承担。每家公司的条款必须先公布，才能当成真实的。本页不写 KF Vess Valen 的费用，因为没有公布过任何费用。"
  - q: "我能随时从质押服务里取回吗？"
    a: "不能，并不总是可以。许多网络和服务在币可以移动之前设有等待期。等待期间你通常不能卖出，即使价格正在下跌。长度取决于网络，也取决于合同。两处都要读。本页不引用天数，因为一条网络上的数字会让你对另一条网络产生误解。"
  - q: "质押服务商消失了会怎样？"
    a: "如果你持有提款钥匙，在有些网络上你可以自己启动退出。Ethereum.org 说明，在以太坊上，当你控制提款地址时存在这种可能。如果公司持有钥匙或币，你通常要依靠它的流程。协议里就没有一条自动路径，让你自己追回资金。"
  - q: "验证者被罚没时由谁承担？"
    a: "取决于网络，也取决于服务合同。有时损失由服务商承担。有时由客户承担。有的服务提到保险，它有没有用，只看那份保单怎么写。锁上币之前，先读清由谁付。不要默认广告已经回答了这个问题。"
  - q: "KF Vess Valen 已经提供质押服务了吗？"
    a: "没有。截至 2026 年 11 月 29 日，KF Vess Valen 是一家正在挪威奥斯陆附近的 Hagan 筹建的公司。它没有已上线的质押服务，没有已公布的费用，也没有 Finanstilsynet 的 CASP 许可。如果以后推出服务，条款需要写明模式、费用、取回时间和任何许可。本页不要求你登记。"
  - q: "质押服务的奖励必须交税吗？"
    a: "在许多国家，质押奖励算作收入。在挪威，Skatteetaten 一般在你收到奖励时就把它当作收入，按当天的市场价值计算，即使你没有卖出。使用服务并不会去掉这个问题。请查 Skatteetaten 或询问顾问。本页是一般信息，不是税务建议。"
sources:
  - name: "Ethereum.org：质押即服务"
    url: "https://ethereum.org/staking/saas/"
    accessed: "2026-11-29"
  - name: "StakingBoard：什么是质押服务商？"
    url: "https://stakingboard.com/guides/what-is-a-staking-provider"
    accessed: "2026-11-29"
  - name: "Kraken：加密货币质押安全吗？"
    url: "https://www.kraken.com/learn/is-crypto-staking-safe"
    accessed: "2026-11-29"
  - name: "Dagens Penger：质押"
    url: "https://www.dagenspenger.no/krypto/staking"
    accessed: "2026-11-29"
  - name: "Skatteetaten：虚拟货币税务规则"
    url: "https://www.skatteetaten.no/en/person/taxes/get-the-taxes-right/shares-and-securities/about-shares-and-securities/digital-currency/tax-regulations-virtual-currency/"
    accessed: "2026-11-29"
  - name: "ESMA：关于质押与托管的问答 2067"
    url: "https://www.esma.europa.eu/publications-data/questions-answers/2067"
    accessed: "2026-11-29"
  - name: "ESMA：MiCA 第66条"
    url: "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-66-obligation-act-honestly-fairly"
    accessed: "2026-11-29"
  - name: "Finanstilsynet：加密资产与 MiCA"
    url: "https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/"
    accessed: "2026-11-29"
  - name: "Finanstilsynet：加密资产服务提供者"
    url: "https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/kryptoeiendelstjenesteytere-casp"
    accessed: "2026-11-29"
  - name: "Finanstilsynet：名册首页"
    url: "https://www.finanstilsynet.no/"
    accessed: "2026-11-29"
---

质押服务是一种安排：你提供币，或把币留在平台上，由一家公司运行验证者或做质押。公司收取费用。要紧的问题是谁持有提款钥匙，因为那些钥匙决定你离开时币去哪里。

奖励没有保证。价格下跌、币被锁住、罚没毁掉一部分质押，或平台故障，你都可能亏钱。如果服务商持有钥匙或币，你就依靠那家公司。[什么是质押](/zh/learn/staking-and-risk/)是更宽的说明。

> **风险。** 你可能损失部分或全部资金。奖励没有保证。本页只是一般信息，不构成投资、税务或法律建议。

本页面向中国大陆以外的中文读者，只提供信息。本站不向中国大陆提供或招揽挖矿、交易或质押服务。

## 质押服务是什么

[Ethereum.org 关于质押即服务的页面](https://ethereum.org/staking/saas/)更新于 2026 年 10 月 16 日，查阅于 2026 年 11 月 29 日。它描述的是一个范围。一端是你保留提款钥匙，只把操作委托出去。另一端以交易所为典型，公司保管钥匙和资金。自己运行验证者是另一项工作。从自己的钱包委托，靠近非托管这一端。质押池或流动性质押代币是另一种安排，本页不评述那些产品。

[《挖矿、质押和交易有什么区别》](/zh/learn/mining-staking-trading/)说明为什么这既不是挖矿，也不是一连串交易。[比特币不能在自己的网络上质押](/zh/learn/stake-bitcoin/)。宣传「BTC 质押」的服务，通常提供的是借贷、封装代币或其他平台产品。

## 谁持有钥匙

签名钥匙是验证者用来提议区块、并对区块作证的。提款钥匙决定质押退出时币付到哪里。一家公司可以持有签名钥匙，同时让提款钥匙指向一个你控制的地址。

如果提款钥匙指向你，运营者可以把工作做好或做坏，退出时仍然付给你。如果它们指向服务商，[Ethereum.org](https://ethereum.org/staking/saas/)把你持有的东西描述成一项承诺，而不是对质押的直接控制。正经的服务绝不会向你索要钱包的秘密恢复词。那组词可以转走钱包里的每一种币。

### 提款钥匙和签名钥匙

签名钥匙是运营者干活所需要的。提款钥匙是币离开时走的那扇门。交出第一把，不必等于交出第二把。合同应当写明公司持有哪些钥匙，以及哪个地址接收退出。含糊本身就是一种答复。

### 托管质押和非托管质押

托管质押里，公司保管币或提款钥匙。日常事务更轻；如果公司被盗、破产或阻止提现，你依靠它的流程和法律。非托管质押里，你保留提款钥匙，所以退出不应当取决于公司是否允许。你要做的更多，而且必须自己保管好钥匙。价格、锁定期、罚没和费用，两种安排里都还在。[《如何选择服务商》](/zh/learn/choose-a-provider/)把这些变成要问的问题。

## 费用，以及奖励如何分配

服务通常从奖励里抽取一个百分比，或收取定期费用。要问那个数字是扣费之前还是之后，以及停机或罚没由谁承担。如果合同提到保险，读它覆盖什么。

[StakingBoard 的说明](https://stakingboard.com/guides/what-is-a-staking-provider)查阅于 2026 年 11 月 29 日，说许多服务商按奖励的一个百分比收费，常常落在 5% 到 15% 这一档，有时更高。这一档是 StakingBoard 的观察。它不是 KF Vess Valen 的费用，不是一份要约，而且可以变化。对一家公司有约束力的，只有它已公布条款里的费用。这家公司没有公布过任何费用。

## 锁定期、解锁期和取回

在许多网络上，你不能在提出的当天把币取出。锁定期、解锁期或退出队列取决于网络和服务，而且会变。本页不编造天数。等待期间，价格下跌时你通常不能卖出。[Kraken 对质押风险的概述](https://www.kraken.com/learn/is-crypto-staking-safe)把这段等待列在原因之中：多出来的币仍可能让你手里的钱变少。

在以太坊上，如果你控制提款地址，[Ethereum.org](https://ethereum.org/staking/saas/)说明，Pectra 升级之后你可以自己启动退出。这说的是以太坊，不是每一条网络。在托管模式里，同一页写得很清楚：协议里没有路径让你自己追回资金。

## 怎样选择验证者

在线时间差，可能意味着奖励更少。在有些网络上，违反规则的验证者会让委托给它的人遭到罚没。读历史记录。不要把全部放在一个验证者上，也不要只选最高的百分比。读清罚没由谁承担。如果服务替你选择验证者，同样的问题仍然适用。

## 如果发生罚没，或服务商倒闭

验证者违反该网络的规则时，罚没会销毁一部分被锁定的币。合同应当写明由谁承担。服务商可能被盗、破产、停业、冻结提现，或停止运行验证者。加密货币不享受银行存款保障。[Dagens Penger](https://www.dagenspenger.no/krypto/staking)直接这样说。如果钥匙在公司手里，那份承诺有多可靠，只取决于公司有没有能力兑现。如果你持有提款钥匙，你仍可能遇到延迟、惩罚或停掉的验证者。退出本身不应当取决于公司的许可。

固定的每日支付、催你拉其他人、提现前索要额外费用，或任何索取秘密恢复词的要求，都是离开的理由。

[ESMA 问答 2067](https://www.esma.europa.eu/publications-data/questions-answers/2067)是欧盟委员会 2024 年 6 月 20 日的答复。它说，质押本身并未被禁止，也没有单独的 MiCA 牌照。若服务代客户质押，并且保管资产或钥匙，则附属于托管，通常需要第 75 条下的许可，包括资产隔离、归还资产的能力、对某些损失的责任，以及客户的明确同意。[第 66 条](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-66-obligation-act-honestly-fairly)要求信息公平、清楚、不误导。

在挪威，加密资产法 kryptoeiendelsloven 自 2025 年 7 月 1 日起施行，依据是 [Finanstilsynet](https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/)（查阅于 2026 年 11 月 29 日）。在欧洲经济区，托管通常需要 CASP 许可。见[服务商页面](https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/kryptoeiendelstjenesteytere-casp)。某一种非托管设计是否需要该许可，是法律问题，本页不作判断。更宽的说明是[《挪威和欧洲的加密货币规则》](/zh/learn/crypto-rules-norway/)。

## 选择服务之前要核对什么

答复含糊就停下。[《如何选择服务商》](/zh/learn/choose-a-provider/)写得更细。

- 谁持有提款钥匙，哪个地址接收退出？
- 费用是多少，广告上的数字是扣费之前还是之后？
- 罚没、停机或退出失败由谁承担？
- 在这条网络上、在这份合同里，锁定期有多长？
- 公司停止经营时会怎样？
- 有没有人向你索要秘密恢复词？如果有，拒绝。
- 如果公司在欧洲经济区保管客户的加密货币，你能否在 [Finanstilsynet 名册](https://www.finanstilsynet.no/)里找到它的 CASP 许可？

对本公司来说，质押和交易同属核心，挖矿是补充。人们通常问的是以太坊：主网自2022年9月15日起不能挖矿。[《以太坊不能挖矿》](/zh/learn/ethereum-staking/)说明它和以太坊经典的差别，以及 Kraken 在2026年11月29日公布的比率：会变，没有保证，也不是 KF Vess Valen 的费率。若将来的服务保管客户的币，须先取得 CASP 许可。今天没有这项服务。本页不向中国大陆招揽。


## 关于 KF Vess Valen

KF Vess Valen 是一家正在挪威奥斯陆附近的 Hagan 筹建的公司。它计划向客户提供质押。截至 2026 年 11 月 29 日，它没有已上线的服务，没有已公布的费用，也没有 Finanstilsynet 的 CASP 许可。请自己查[名册](https://www.finanstilsynet.no/)。在条款公布之前，本页只说明这类服务如何运作。

如果以后推出服务，条款需要写明模式、提款钥匙、费用、退出时间、罚没由谁承担，以及任何欧洲经济区许可和 Finanstilsynet 的链接。本页不会猜测那些条款。

## 服务奖励的税

在挪威，质押奖励一般在收到时就是收入，按当天的市场价值计算，依据是 [Skatteetaten](https://www.skatteetaten.no/en/person/taxes/get-the-taxes-right/shares-and-securities/about-shares-and-securities/digital-currency/tax-regulations-virtual-currency/)。服务商的费用本身回答不了税务问题。[《挪威加密货币税务》](/zh/learn/crypto-tax-norway/)涵盖申报、出售和财富税。本页不算你该交多少。

接下来读[《质押与亏损风险》](/zh/learn/staking-and-risk/)和[《如何选择服务商》](/zh/learn/choose-a-provider/)。[首页](/zh/)汇集这些指南。没有已上线的服务可以开通。
