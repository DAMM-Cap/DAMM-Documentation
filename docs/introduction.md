---
id: introduction
title: Introduction
sidebar_position: 2
---

# Introduction

DAMM Capital is a quantitative DeFi technology provider for institutions adopting DeFi. We work in two verticals that share one engine: **strategy vault software** and **DeFi as a Service (DaaS)**.

We don't predict markets. We engineer systems that adapt to them. Strategies are modelled, simulated and back-tested before they touch capital. They then run through audited onchain infrastructure that we build in house.

## 1. Strategy vault software

Algorithmic strategy software, self-custodial. The client sets parameters and keeps control. We build the software in house on the **DAMM Toolkit**. Three strategy vaults are live:

| Strategy | Denomination | What the software does |
|---|---|---|
| [DAMMstable](./strategies/dammstable-arbitrum.mdx) | USD | Market-neutral software for USD stablecoins. The client sets parameters and keeps control. |
| [DAMMeth](./strategies/dammeth.mdx) | ETH | Market-neutral software that accounts in ETH. The client sets parameters and keeps control. |
| [DAMMbtc](./strategies/dammbtc.mdx) | BTC | Rule-based software that accounts in BTC. Live, with new deposits capped. |

BTC is not native to Ethereum. Any BTC strategy on Ethereum and its L2s holds wrapped BTC, which adds risk compared with ETH or USD strategies.

Access is private. Email [team@dammcap.finance](mailto:team@dammcap.finance) before you use the software. Details are in [Strategies](./strategies/index.mdx) and [How to deposit](./deposit/index.mdx).

## 2. DeFi as a Service (DaaS)

DAMM also provides execution technology for institutions and clients that want DeFi in their operations. The infrastructure is self-custodial. This is technology for clients who keep self-custody. DAMM does not manage their assets.

We offer four services:

- **Liquidity tooling.** Market making on DEXs or CEXs. Always non-custodial, driven by mathematical models.
- **Curation.** Money-market creation for institutions, with proven models and infrastructure.
- **DeFi execution.** We integrate and build onchain products at lower cost. That can mean plugging in native onchain yield, or adapting TradFi strategies to DeFi.
- **Research.** Quantitative research on markets and yields, built for real-world use.

We deliver these with the components described in [Strategy vault software](./strategy-vault-software/index.mdx). Clients keep full self-custody. DAMM provides the technology; the client decides.

Typical examples:

- Banks and fintechs using DeFi products with their end users.
- Protocols (for example Pendle or Euler) that want tailored DeFi integrations.
- Crypto-native companies that want better liquidity for their token on DEXs, using DAMM's liquidity models.

Partners don't have to use DAMM's risk framework. They can bring their own risk profile, and we provide the tooling, support and execution to implement it. To start, write to [team@dammcap.finance](mailto:team@dammcap.finance) with what you want to build.
