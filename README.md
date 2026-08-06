# 🎬 DeStream

> Privacy-first decentralized video streaming on Solana and Stellar.  
> No account. No tracking. Pay once with crypto, watch forever.

[![License: MIT](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org)
[![Solana](https://img.shields.io/badge/Solana-devnet-9945FF)](https://solana.com)
[![Stellar](https://img.shields.io/badge/Stellar-Soroban-0080FB)](https://stellar.org)

---

## Overview

DeStream is a decentralized streaming platform where:

- **Viewers** pay per video using SOL or XLM — no account, no subscription, no personal data collected
- **Creators** receive 95% of every payment directly to their wallet, instantly
- **Content** is stored permanently on [Arweave](https://arweave.org), encrypted via [Lit Protocol](https://litprotocol.com)
- **Access control** is enforced on-chain — only wallets that paid can decrypt and stream

---

## Features

| Feature | Status |
|---|---|
| Landing page with film poster collage | ✅ |
| Browse catalog with curated rows (Trending, Crypto Picks, New Arrivals) | ✅ |
| Discover 28,000+ public domain films via Internet Archive API | ✅ |
| YouTube public domain film links | ✅ |
| Open Culture curated picks | ✅ |
| Genre, chain, and sort filters | ✅ |
| Notification bell with trending alerts | ✅ |
| Phantom wallet integration (Solana) | ✅ |
| Freighter wallet integration (Stellar) | ✅ |
| On-chain payment + access control (Solana devnet) | ✅ |
| Creator upload flow with Arweave + Lit Protocol stubs | ✅ |
| My Library — wallet-gated content history | ✅ |
| Soroban (Stellar) contract | 🔄 Phase 2 |
| Real Arweave uploads + Lit encryption | 🔄 Phase 2 |
| USDC SPL token payments | 🔄 Phase 2 |
| Mobile responsive polish | 🔄 Phase 3 |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, TypeScript, Tailwind CSS |
| Solana Program | Rust, Anchor Framework |
| Wallet (Solana) | Phantom via `@solana/web3.js` |
| Wallet (Stellar) | Freighter via `@stellar/stellar-sdk` |
| Contract client | `@coral-xyz/anchor` |
| Storage | Arweave (permanent, decentralized) |
| Encryption | Lit Protocol (access-controlled decryption) |
| Content API | Internet Archive Search API |

---

## Project Structure

```
decentralized-streaming/
├── app/
│   ├── page.tsx              # Landing page (entrance)
│   ├── browse/               # Redirects to /discover
│   ├── discover/             # Main catalog + 28K+ live films
│   ├── watch/[id]/           # Video player (payment-gated)
│   ├── upload/               # Creator upload flow
│   ├── library/              # Viewer's purchased content
│   └── api/films/            # Internet Archive proxy API
├── components/
│   ├── Navbar.tsx            # Nav + wallet connect + notifications
│   ├── ContentCard.tsx       # Film grid card
│   ├── ContentRow.tsx        # Horizontal scroll row (trending etc.)
│   ├── PaymentModal.tsx      # Pay with SOL or XLM
│   └── NotificationBell.tsx  # Trending/new content alerts
├── context/
│   └── WalletContext.tsx     # Global wallet state (Phantom + Freighter)
├── lib/
│   ├── solana-contract.ts    # Real Anchor program client
│   ├── mock-contract.ts      # Routes to real or mock contract
│   ├── arweave.ts            # Upload/decrypt utilities (stubs)
│   ├── idl.ts                # Anchor IDL for DeStream program
│   ├── mock-data.ts          # 93 curated public domain films
│   └── wallet.ts             # Wallet utility helpers
├── types/
│   └── index.ts              # TypeScript interfaces
└── solana-contract/
    └── lib.rs                # Anchor smart contract (Rust)
```

---

## Smart Contract

The Anchor program is deployed on **Solana devnet**:

```
Program ID: Afsaznhx6V9Zyuo8r3U2BqaQRQsx6KL3S9vvtKAT8sr4
```

### Instructions

| Instruction | Description |
|---|---|
| `register_content` | Creator registers video metadata + Arweave ID on-chain |
| `purchase_content` | Viewer pays; access record created; 95% to creator, 5% platform fee |
| `check_access` | Returns `bool` — does wallet have access to this content? |

### Account Structure

```
ContentAccount {
  content_id: String,     // max 32 chars
  title: String,          // max 100 chars
  arweave_id: String,     // max 64 chars
  price_usdc: u64,        // micro-USDC (6 decimals)
  chains: u8,             // bitmask: 1=Solana, 2=Stellar, 3=both
  creator: Pubkey,
  created_at: i64,
  total_purchases: u64,
}

AccessRecord {
  viewer: Pubkey,
  content_id: String,
  has_access: bool,
  paid_at: i64,
  amount_paid: u64,
}
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repo
git clone <your-repo-url>
cd decentralized-streaming

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

---

## Content Sources

All content on DeStream is **public domain** — legally free to use, share, and distribute.

| Source | Count | Type |
|---|---|---|
| Curated catalog (local) | 93 films | Pre-selected classics |
| Internet Archive | 28,000+ films | Live API search |
| YouTube Public Domain | 20 films | Direct links |
| Open Culture picks | 10 films | Curated external links |

Films include classics from Nosferatu (1922) to Charade (1963), spanning Horror, Sci-Fi, Western, Comedy, Thriller, Drama, Action, Romance, Documentary, War, Mystery, Crime, and Animation.

---

## Wallet Support

| Wallet | Chain | Status |
|---|---|---|
| [Phantom](https://phantom.app) | Solana | ✅ Full support |
| [Freighter](https://freighter.app) | Stellar | ✅ Integrated (mock payments) |

For development without a wallet installed, the app automatically falls back to mock wallet addresses so you can test the UI.

---

## Environment Variables

See [`.env.example`](.env.example) for all required variables.

Key variables:

```bash
NEXT_PUBLIC_SOLANA_PROGRAM_ID=   # Your deployed Anchor program ID
NEXT_PUBLIC_SOLANA_CLUSTER=      # devnet | mainnet-beta
NEXT_PUBLIC_FEE_COLLECTOR=       # Wallet receiving platform fees (5%)
NEXT_PUBLIC_ARWEAVE_GATEWAY=     # https://arweave.net
```

---

## Roadmap

### Phase 1 — Solana MVP ✅
- [x] Next.js frontend
- [x] Solana Anchor program (register, purchase, check_access)
- [x] Phantom wallet integration
- [x] Internet Archive film catalog
- [x] Arweave upload stubs + Lit Protocol stubs
- [x] Deployed to Solana devnet

### Phase 2 — Stellar/Soroban 🔄
- [ ] Soroban smart contract
- [ ] Freighter real payment flow
- [ ] Real Arweave uploads (Bundlr/Turbo)
- [ ] Lit Protocol encryption/decryption
- [ ] USDC SPL token payments

### Phase 3 — Polish 🔄
- [ ] Creator analytics dashboard
- [ ] Search and genre filtering improvements
- [ ] Mobile responsive pass
- [ ] Content reporting/moderation
- [ ] Security audit

---

## Contributing

Pull requests are welcome. For major changes please open an issue first to discuss.

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a pull request

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2026 DeStream

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Content Licensing

All films in the curated catalog are **public domain**. Content sourced from:

- [Internet Archive](https://archive.org) — Public Domain Mark 1.0
- [Open Culture](https://www.openculture.com/freemoviesonline) — Curated free films
- YouTube public domain channels — verified free-to-use uploads

---

## Acknowledgements

- [Internet Archive](https://archive.org) for their public domain film collection and open API
- [Solana Foundation](https://solana.com) for Anchor framework and devnet access
- [Stellar Development Foundation](https://stellar.org) for Soroban smart contracts
- [Arweave](https://arweave.org) for permanent decentralized storage
- [Lit Protocol](https://litprotocol.com) for access-controlled encryption
