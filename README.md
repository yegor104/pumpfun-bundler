# Pump.fun Bundler

A multi-wallet launch and trading tool for Pump.fun tokens. It creates a token on the bonding curve, executes the creator buy in the same instruction, and lands additional buys from multiple wallets in a single atomic Jito bundle, with automatic migration to PumpSwap at graduation.

![demo](./assets/demo.svg)

> For research, testing and use on your own projects. Follow the rules of the platforms you use.

## Features

- **Atomic launch sequencing** — token creation, bonding-curve setup and the creator buy are combined via `createV2AndBuy` (a single indivisible instruction), then bundled together with up to 8 additional wallet buys so the whole launch lands in one block or not at all.
- **Multi-wallet execution** — distribute buys across many wallets, each with a configurable (and optionally randomized) buy size.
- **HD / imported wallets** — each cycle can use a freshly derived HD wallet or imported keypairs; activity is distributed across many unique addresses.
- **Jito bundling** — atomic, ordered execution via Jito bundles routed directly to block builders, so create + creator buy + additional buys are grouped deterministically.
- **PumpSwap auto-migration** — watches the bonding curve and migrates liquidity to PumpSwap automatically once the curve fills, with no manual LP step.
- **Multi-venue** — the same tooling covers Pump.fun, Raydium and BNB.
- **Hand-built bonding-curve buy instruction** — direct instruction assembly for precise control over the curve buy.
- **Configurable presets** — save token metadata (name, symbol, image, description, optional vanity `…pump` mint), buy sizes and wallet counts to repeat a launch configuration.
- **RPC resilience** — retry and error handling around RPC calls for more reliable submission.
- **Web control panel** — a Next.js UI for building tokens and configuring launches point-and-click.

## How it works

You configure the token metadata, the creator buy size and the set of additional wallet buys. The tool assembles `createV2AndBuy` (token creation plus creator buy in one instruction) together with the additional wallet buys into a single Jito bundle, which is routed privately to block builders so the operations execute atomically and in order. After launch it watches the bonding curve and migrates liquidity to PumpSwap when the curve graduates.

## Tech

TypeScript · `@solana/web3.js` · Pump.fun `createV2AndBuy` · Jito bundles · PumpSwap · Next.js web panel.

## Usage

```bash
git clone https://github.com/yegor104/pumpfun-bundler.git
cd pumpfun-bundler
npm install
cp .env.copy .env      # RPC_URL, FUND_PRIVATE_KEY, TOKEN_*, DEV_BUY_SOL, BUY_*
npm start
```

> Public build runs in demo mode. Full version available on request.

## Contact

Questions or full version — Telegram: [@crypto_coruption](https://t.me/crypto_coruption)

---

<sub>Provided as-is, no warranty. The operator assumes full responsibility for use and for compliance with the rules and laws of their jurisdiction.</sub>
