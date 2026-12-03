---
id: modular-capabilities
title: Modular Capabilities
sidebar_position: 4
---

# Modular Capabilities

Strategy vaults add features through Safe-compatible modules. The modules are composable: a vault can use one, or combine several, depending on what it needs. DAMM provides the technology; the client decides.

| Capability | Module | What it does |
|---|---|---|
| Transaction permissions | [Zodiac Roles Module](./zodiac-roles-module.md) | Operators transact for the vault, with scoped permissions for each DeFi protocol. |
| Deposits and withdrawals | [Lagoon Deposit Module](./lagoon-deposit-module.md) | Users deposit and receive shares, then redeem those shares to exit. |
| Transaction delay | Zodiac Delay Module | Optional; not enabled on the current vaults. Can add a mandatory wait before sensitive transactions run, giving signers time to review them. |

Modules let a vault add capabilities while staying flexible in design.
