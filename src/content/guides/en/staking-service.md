---
lang: "en"
idea: "IDEA-003"
slug: "staking-service"
description: "Who holds the withdrawal keys, how staking-service fees work, and what happens if a provider fails: staking is not a bank deposit, and rewards are not guaranteed."
title: "How a staking service works: keys, fees and withdrawals"
updated: "2026-11-29"
minutes: 8
order: 3
faqs:
  - q: "What is a staking service?"
    a: "A staking service is an arrangement in which a company runs the staking, or the validator, for you, in exchange for a fee. You do not have to set up the equipment. You do hand part of the process to someone else. Rewards are not guaranteed, and the coin price can fall while the coins are locked. Read who holds the withdrawal keys before you start."
  - q: "Who should hold the withdrawal keys?"
    a: "The keys that matter most are the withdrawal keys, because they control where the coins go when you exit. If you hold them, the service is non-custodial in that respect. If the company holds them, you depend on the company to get the coins back. No trustworthy service will ask for the secret recovery phrase of your wallet."
  - q: "What is the difference between custodial and non-custodial staking?"
    a: "In custodial staking the company holds your coins or your keys. It is simpler, and you take the risk that the company fails. In non-custodial staking you keep the withdrawal keys. Neither setup removes the risk of a falling price, a lock-up, or a penalty if the validator breaks the rules. Read the contract for who pays that penalty."
  - q: "Are staking-service rewards guaranteed?"
    a: "No. The percentages you see are estimates. They are paid in the same cryptocurrency, not as a fixed sum in kroner, euros or dollars. The network, the validator and the fee can all change the result. A fall in the coin price can be larger than the reward. A staking service is not a bank deposit, and crypto is not covered by a deposit guarantee."
  - q: "How much does a staking service charge?"
    a: "A service usually takes a percentage of the rewards or a periodic fee. Ask whether the figure is before or after that fee, and who pays if there is slashing or a long outage. Each company's terms have to be published before you can treat them as real. This page does not state a fee for KF Vess Valen, because no fee has been published."
  - q: "Can I withdraw from a staking service whenever I want?"
    a: "No, not always. Many networks and services impose a waiting period before coins can move. During that wait you usually cannot sell, even if the price is falling. The length depends on the network and on the contract. Read both. This page does not quote a number of days, because a figure from one network would mislead you about another."
  - q: "What happens if the staking provider disappears?"
    a: "If you hold the withdrawal keys, on some networks you can start the exit yourself. Ethereum.org describes that possibility for Ethereum when you control the withdrawal address. If the company holds the keys or the coins, you normally depend on its processes. There is then no automatic path in the protocol to recover the funds on your own."
  - q: "Who pays if a validator is slashed?"
    a: "It depends on the network and on the service contract. Sometimes the provider bears the loss. Sometimes the client does. A few services mention insurance, which is only as useful as the wording of that policy. Read who pays before you lock coins. Do not assume the advertisement has answered the question."
  - q: "Does KF Vess Valen already offer a staking service?"
    a: "No. As of 29 November 2026, KF Vess Valen is a company in formation in Hagan, near Oslo. It has no live staking service, no published fees and no Finanstilsynet CASP authorisation. If a service is launched, the terms will need to state the model, the fees, the withdrawal times and any authorisation. This page does not ask you to sign up."
  - q: "Do I have to pay tax on rewards from a staking service?"
    a: "In many countries, staking rewards count as income. In Norway, Skatteetaten generally treats the reward as income when you receive it, at that day's market value, even if you do not sell. Using a service does not remove that question. Check Skatteetaten or an adviser. This page is general information, not tax advice."
sources:
  - name: "Ethereum.org — Staking as a service"
    url: "https://ethereum.org/staking/saas/"
  - name: "StakingBoard — What is a staking provider?"
    url: "https://stakingboard.com/guides/what-is-a-staking-provider"
  - name: "Kraken — Is crypto staking safe?"
    url: "https://www.kraken.com/learn/is-crypto-staking-safe"
  - name: "Dagens Penger — Staking"
    url: "https://www.dagenspenger.no/krypto/staking"
  - name: "Skatteetaten — Tax rules for virtual currency"
    url: "https://www.skatteetaten.no/en/person/taxes/get-the-taxes-right/shares-and-securities/about-shares-and-securities/digital-currency/tax-regulations-virtual-currency/"
  - name: "ESMA — Q&A 2067 on staking and custody"
    url: "https://www.esma.europa.eu/publications-data/questions-answers/2067"
  - name: "ESMA — MiCA Article 66"
    url: "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-66-obligation-act-honestly-fairly"
  - name: "Finanstilsynet — Crypto-assets and MiCA"
    url: "https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/"
  - name: "Finanstilsynet — Crypto-asset service providers"
    url: "https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/kryptoeiendelstjenesteytere-casp"
  - name: "Finanstilsynet — Registry home"
    url: "https://www.finanstilsynet.no/"
---

A staking service is an arrangement in which you supply the coins, or leave them on a platform, and a company runs the validator or does the staking. The company takes a fee. The question that matters is who holds the withdrawal keys, because those keys control where the coins go when you leave.

Rewards are not guaranteed. You can lose money if the price falls, if the coins are locked, if slashing destroys part of the stake, or if the platform fails. If the provider holds the keys or the coins, you depend on that company. [What staking is](/en/learn/staking-and-risk/) is the wider guide.

> **Risk.** You can lose some or all of your money. Rewards are not guaranteed. This page is general information, not investment, tax or legal advice.

## What a staking service is

[Ethereum.org's page on staking as a service](https://ethereum.org/staking/saas/), updated on 16 October 2026 and consulted on 29 November 2026, describes a range. At one end you keep the withdrawal keys and only delegate the operation. At the other, typical of an exchange, the company holds the keys and the funds. Running the validator yourself is a different job. Delegating from your own wallet sits near the non-custodial end. A pool or a liquid-staking token is another arrangement, and this page does not review those products.

[Mining, staking and trading](/en/learn/mining-staking-trading/) explains why this is neither mining nor a series of trades. [Bitcoin is not staked on its own network](/en/learn/stake-bitcoin/). A service advertising "BTC staking" is usually offering a loan, a wrapped token or another platform product.

## Who holds the keys

Signing keys are what the validator uses to propose and attest to blocks. Withdrawal keys decide where the coins are paid when the stake exits. A company can hold the signing keys and still leave the withdrawal keys pointing at an address you control.

If the withdrawal keys point to you, the operator can do the job well or badly, and the exit still pays you. If they point to the provider, [Ethereum.org](https://ethereum.org/staking/saas/) describes what you hold as a promise, not direct control of the stake. A serious service never asks for the secret recovery phrase of your wallet. That phrase can move every coin the wallet holds.

### Withdrawal keys and signing keys

The signing key is what the operator needs in order to do the work. The withdrawal key is the door the coins leave by. Handing over the first does not have to mean handing over the second. The contract should name which keys the company holds, and which address receives an exit. Vagueness is an answer in itself.

### Custodial and non-custodial staking

In custodial staking the company holds the coins or the withdrawal keys. Day-to-day work is lighter, and if the company is hacked, goes bankrupt or blocks withdrawals, you depend on its process and on the law. In non-custodial staking you keep the withdrawal keys, so the exit should not depend on the company allowing it. You have more to do, and you must keep your own keys safe. Price, lock-up, slashing and fees remain in both. [Choosing a provider](/en/learn/choose-a-provider/) turns that into questions.

## Fees and how the reward is shared

Services usually take a percentage of the rewards or a periodic fee. Ask whether the figure is before or after that fee, and who pays for downtime or slashing. If a contract mentions insurance, read what it covers.

[StakingBoard's guide](https://stakingboard.com/guides/what-is-a-staking-provider), consulted 29 November 2026, says many providers charge a percentage of rewards, often in a band of 5 to 15 percent, sometimes more. That band is StakingBoard's observation. It is not a fee of KF Vess Valen, it is not an offer, and it can change. The only fee that binds a company is the fee in its published terms. This company has published none.

## Lock-ups, unbonding and withdrawals

On many networks you cannot take the coins out on the day you ask. A lock-up, an unbonding period or an exit queue depends on the network and the service, and it changes. This page does not invent a number of days. While you wait, you usually cannot sell if the price falls. [Kraken's overview of staking risks](https://www.kraken.com/learn/is-crypto-staking-safe) lists that wait among the reasons extra coins can still leave you with less money.

On Ethereum, if you control the withdrawal address, [Ethereum.org](https://ethereum.org/staking/saas/) explains that after the Pectra upgrade you can start the exit yourself. That is about Ethereum, not every network. In a custodial model the same page is clear: there is no path in the protocol to recover the funds on your own.

## Choosing a validator

Poor uptime can mean a smaller reward. On some networks a validator that breaks the rules can cause slashing for people who delegated to it. Read the history. Do not place everything with one validator, and do not choose only the highest percentage. Read who pays for slashing. The same questions apply if the service chooses the validator for you.

## If there is slashing, or the provider fails

Slashing destroys part of the locked coins when a validator breaks that network's rules. The contract should say who bears it. A provider can be hacked, go bankrupt, shut down, freeze withdrawals or stop running the validator. Crypto is not covered by a bank deposit guarantee. [Dagens Penger](https://www.dagenspenger.no/krypto/staking) says so directly. If the company holds the keys, that promise is only as good as the company's ability to keep it. If you hold the withdrawal keys, you can still face a delay, a penalty or a stopped validator. The exit itself should not depend on permission from the company.

A fixed daily payout, pressure to recruit other people, a demand for an extra fee before you can withdraw, or any request for your secret recovery phrase, is a reason to walk away.

[ESMA Q&A 2067](https://www.esma.europa.eu/publications-data/questions-answers/2067), a Commission answer of 20 June 2024, says staking itself is not prohibited and has no separate MiCA licence. A service that stakes the client's crypto and holds the assets or the keys is ancillary to custody, and generally needs authorisation under Article 75, including segregation, the ability to return the assets, liability for certain losses, and the client's explicit consent. [Article 66](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-66-obligation-act-honestly-fairly) requires the information to be fair, clear and not misleading.

In Norway the Crypto-Asset Act, kryptoeiendelsloven, has been in force since 1 July 2025, according to [Finanstilsynet](https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/), consulted 29 November 2026. Custody in the EEA generally needs a CASP authorisation. See the [provider page](https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/kryptoeiendelstjenesteytere-casp). Whether one non-custodial design needs that licence is a legal question this page does not decide. [Crypto rules in Norway and Europe](/en/learn/crypto-rules-norway/) is the wider guide.

## What to check before you choose a service

Stop if the answers are vague. [Choosing a provider](/en/learn/choose-a-provider/) goes further.

- Who holds the withdrawal keys, and which address receives an exit?
- What is the fee, and is the advertised figure before it or after it?
- Who pays for slashing, downtime or a failed exit?
- How long is the lock-up on this network and in this contract?
- What happens if the company stops operating?
- Does anyone ask for your secret recovery phrase? If they do, refuse.
- If the firm holds client crypto in the EEA, can you find its CASP authorisation in the [Finanstilsynet registry](https://www.finanstilsynet.no/)?

## Ethereum is the case people ask about

For this company, staking sits with trading as a core activity. Mining is a complement. The coin people mean, when they ask about staking rather than mining, is usually ether. Ethereum's main network cannot be mined: it moved to proof of stake on 15 September 2022. [Ethereum can't be mined: how ETH staking works](/en/learn/ethereum-staking/) sets out the difference from Ethereum Classic and the rates Kraken published on 29 November 2026. Those rates are variable, not guaranteed, and they are not a fee of KF Vess Valen.

If a future service of this company holds client crypto, that step comes after a CASP authorisation. There is no such service today.

## About KF Vess Valen

KF Vess Valen is a company in formation in Hagan, near Oslo, Norway. It plans to offer staking to clients. As of 29 November 2026 it has no live service, no published fees and no CASP authorisation from Finanstilsynet. Check the [registry](https://www.finanstilsynet.no/) yourself. Until terms are published, this page explains how services of this kind work.

If a service is launched, the terms will need the model, the withdrawal keys, the fees, the exit times, who bears slashing, and any EEA authorisation with a Finanstilsynet link. This page will not guess those terms.

## Tax on service rewards

In Norway, staking rewards are generally income when you receive them, at that day's market value, according to [Skatteetaten](https://www.skatteetaten.no/en/person/taxes/get-the-taxes-right/shares-and-securities/about-shares-and-securities/digital-currency/tax-regulations-virtual-currency/). A provider's fee does not, by itself, answer the tax question. [Crypto tax in Norway](/en/learn/crypto-tax-norway/) covers reporting, sales and wealth tax. This page does not calculate what you owe.

Read [staking and the risk of loss](/en/learn/staking-and-risk/) and [choosing a provider](/en/learn/choose-a-provider/) next. The [home page](/en/) collects these guides. There is no live service to open.
