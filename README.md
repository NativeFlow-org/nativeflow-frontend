# NativeFlow Web

> **Decentralized Subscription Protocol — Frontend Interface**

NativeFlow Web is the front-end application, SDK integration layer, and onboarding portal for the **NativeFlow** decentralized recurring-payments protocol on the [Stellar](https://stellar.org) network. It enables subscribers to set up on-chain recurring payments and provides merchants with a dashboard to manage subscription revenue.

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Environment Configuration](#environment-configuration)
- [Local Development](#local-development)
- [Production Build](#production-build)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [License](#license)

---

## Overview

This repository houses:

1. **Subscriber Interface** — A form-based UI where end-users connect their [Freighter](https://freighter.app) wallet and create on-chain subscriptions via a chained-transaction handshake (token approval → protocol subscription).
2. **Merchant Portal** — A dashboard template displaying active subscriptions, revenue analytics, checkout-link generation, SDK integration snippets, and webhook configuration.
3. **Stellar SDK Layer** — A TypeScript service module (`src/utils/stellar.ts`) encapsulating all Soroban smart-contract interactions, Freighter wallet management, and transaction orchestration.

---

## Architecture

### Protocol Flow

```
┌─────────────┐      ┌──────────────┐      ┌─────────────────────┐
│  Subscriber  │─────▶│  Freighter    │─────▶│  Soroban Testnet RPC │
│  (Browser)   │◀─────│  Wallet Ext.  │◀─────│  (stellar.org)       │
└─────────────┘      └──────────────┘      └─────────────────────┘
       │                                            │
       │  1. approve(token, spender, amount)        │
       │──────────────────────────────────────────▶│
       │                                            │
       │  2. subscribe(merchant, token, amt, ...)   │
       │──────────────────────────────────────────▶│
       │                                            │
```

### Configuration Constants

The application is configured through compile-time constants in [`src/utils/constants.ts`](src/utils/constants.ts):

| Constant | Value | Description |
|---|---|---|
| `SOROBAN_RPC_URL` | `https://soroban-testnet.stellar.org` | Soroban Testnet JSON-RPC endpoint |
| `HORIZON_URL` | `https://horizon-testnet.stellar.org` | Stellar Horizon API (Testnet) |
| `NETWORK_PASSPHRASE` | `Test SDF Network ; September 2015` | Stellar Testnet network passphrase |
| `NATIVEFLOW_CONTRACT_ID` | `CAX3DPOZCQCDEMDJNHDZ5ZRG4NJVLNOUKIBLDRXUSQQJ4MEEFKQGM3RS` | Deployed NativeFlow protocol contract on Testnet |
| `TESTNET_TOKENS.USDC` | `CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA` | Testnet USDC Soroban token contract |
| `TESTNET_TOKENS.XLM` | `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2EZ6YYJ2` | Testnet XLM Soroban Asset Contract (SAC) |

---

## Environment Configuration

No `.env` files are required for basic operation — all network configuration is hardcoded for the Stellar **Testnet**. If you need to override settings for a different environment, create a `.env.local` file:

```env
# Optional overrides (not required for Testnet)
NEXT_PUBLIC_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_NATIVEFLOW_CONTRACT_ID=CAX3DPOZCQCDEMDJNHDZ5ZRG4NJVLNOUKIBLDRXUSQQJ4MEEFKQGM3RS
```

### Prerequisites

- **Node.js** ≥ 18.17
- **npm** ≥ 9
- **Freighter Wallet** browser extension ([install](https://freighter.app)) — connected to Stellar Testnet

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/NativeFlow-org/nativeflow-frontend.git
cd nativeflow-frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:3000**.

### Using the Application

1. Install the [Freighter wallet extension](https://freighter.app) and switch to **Testnet**.
2. Open `http://localhost:3000` and click **Connect Wallet**.
3. Navigate to the **Subscribe** tab to create a subscription, or the **Merchant Portal** tab to view the merchant dashboard.

---

## Production Build

```bash
# Generate an optimized production build
npm run build

# Start the production server
npm start
```

The production build will be output to the `.next/` directory.

---

## Project Structure

```
nativeflow-frontend/
├── public/                     # Static assets
├── src/
│   ├── app/
│   │   ├── globals.css         # Global styles, design tokens, animations
│   │   ├── layout.tsx          # Root layout with metadata & fonts
│   │   └── page.tsx            # Main application page
│   ├── components/
│   │   ├── Header.tsx          # Navigation bar with wallet connect button
│   │   ├── SubscribeForm.tsx   # Subscription creation form with tx handshake
│   │   └── MerchantDashboard.tsx # Merchant portal with mock analytics
│   ├── context/
│   │   └── WalletContext.tsx   # React context for Freighter wallet state
│   └── utils/
│       ├── constants.ts        # Protocol constants & contract addresses
│       └── stellar.ts          # Stellar SDK service layer (wallet, txns)
├── next.config.ts              # Next.js + Webpack configuration
├── tailwind.config.ts          # Tailwind CSS configuration (v4)
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies & scripts
├── .gitignore                  # Git exclusions
└── README.md                   # This file
```

---

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js](https://nextjs.org) 16 (App Router) |
| Language | TypeScript 5 |
| Styling | [Tailwind CSS](https://tailwindcss.com) v4 |
| Blockchain SDK | [@stellar/stellar-sdk](https://www.npmjs.com/package/@stellar/stellar-sdk) |
| Wallet | [@stellar/freighter-api](https://www.npmjs.com/package/@stellar/freighter-api) |
| Smart Contracts | Soroban (Stellar's smart contract platform) |
| Network | Stellar Testnet |

---

## License

This project is part of the NativeFlow ecosystem. See the repository root for license details.
