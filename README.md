# eBay Live Assistant

eBay Live Assistant is a live-stream shopping and auction companion for [eBay Live](https://www.ebay.com/live). This repository contains the Chrome Manifest V3 extension and the mobile auto-share userscript. In Chrome, the extension is named **eBay Live Assistant** (or **eBay Assistant**).

It runs on an eBay Live stream you already have open in your browser. API keys remain securely on your device in browser extension storage. Nothing in this repository places autonomous bids, purchases items, stores eBay passwords, or invents certification numbers.

---

## Capabilities

Open the side panel or on-page drawer on any active eBay Live show (`ebay.com/live/*`, `ebay.com/livestream/*`, or international eBay portals).

| Module | What it does |
| --- | --- |
| **Live** | Real-time stream telemetry: host handle, active lot, viewers, cumulative stream sales, order count, and top buyers from eBay Live's commerce feed. Tracks soft-close dynamic timer extensions (anti-sniping). Classifies stream type (Cards, Coins, Luxury, Comics, Electronics, Tools, Estate, General) to tune valuation heuristics. |
| **Appraisal** | Instant fair-market valuation for the item on screen using Chrome on-device AI (`ai.languageModel`) first, falling back to Google Gemini, OpenAI, Anthropic, or local Ollama. Pairs AI identification with verified historical eBay sold comps, PSA Auction Prices Realized (APR), PCGS Coinfacts, Greysheet CDN dealer bids, TCGplayer market prices, and live precious metal melt floors. |
| **Shop & Deals** | Live store and Buy-It-Now (BIN) catalog scanner. Compares store prices against recent 60-day eBay sold medians to flag **Steals** (>30% discount), **Deals** (15-30% discount), and net flip profit margins after eBay fees and shipping. Click "Find in Shop" to scroll and highlight the item on eBay Live. |
| **Bid Guard** | Protects against overbidding, fat-finger errors, and impulse purchases. Enforces per-lot ceilings, stream budgets, and daily/monthly spending caps. Calculates all-in landed cost (bid + shipping + sales tax). Validates eBay's standard bid increment steps and requires a safety hold if a bid exceeds the appraised comp ceiling. **Never places bids or buys items.** |
| **Quick Actions** | Rapid question snippets ("Can we see corners?", "What is the cert number?", "Do you combine shipping?") populated directly into eBay Live's chat box (you press Enter). Quick bid presets (+1 increment, +2 increments, 80% comp ceiling) inserted into eBay's custom bid box (you click Place Bid). |
| **Alerts** | Audio and desktop visual alerts for outbids, countdown timers closing (<5s), wishlist item matches, chat mentions, and store steal detections. |
| **Buys & Ledger** | Session purchase ledger tracking won lots, winning bids, shipping, sales tax, landed cost, and instant equity against appraised market value. Exports directly to CSV, JSON, or Google Sheets format. |
| **Bulk Actions** | One-click host follow and event bookmarking for upcoming eBay Live streams. Includes a safe Preview (dry-run) mode and human-like randomized execution jitter. |
| **Share** | Automated stream link sharing (Copy link, X/Twitter, Facebook) on randomized intervals to boost stream engagement safely. |
| **Show Monitors** | Multi-stream monitoring in background tabs (up to 4 streams) with CPU/bandwidth throttling and consolidated steal/deal alert cards. |
| **Table Scan** | Captures a high-definition video frame (`Alt+Shift+T`) to scan table mats, display showcases, or slab binders with OCR, surfacing top table items and comp values. |
| **Diagnostics** | Live DOM selector inspection and visual colored bounding box highlighter to debug eBay frontend layout and class changes. Dynamic selector overrides can be configured in Settings or fetched via remote JSON without waiting for extension updates. |

---

## Appraisal Hierarchy & Integrity

1. **Anti-Hallucination**: The extension strictly forbids inventing certification numbers (PSA, BGS, CGC, SGC, PCGS, NGC), guessing jewelry gram weights, or synthesizing fictional comps.
2. **Valuation Precedence**:
   - Official certified price guides (PCGS Coinfacts, Greysheet Bid, PSA APR, TCGplayer).
   - Verified eBay completed & sold listings median (minimum two matching sales within 90 days).
   - Midpoint of bounded AI sold comp estimates (clearly badged as **Estimate**).
   - Intrinsic precious metal scrap melt floor (Gold, Silver, Platinum spot from `gold-api.com`).
3. **Suggested Max Bid**: Configurable percentage of market value (default 80%), strictly bounded by the metal melt floor.

---

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Alt+Shift+A` | Show or hide the on-page assistant drawer |
| `Alt+Shift+S` | Start or stop Auto Share on the current stream |
| `Alt+Shift+T` | Scan video player / table mat for high-value items |
| `Alt+Shift+V` | Appraise the active lot or item on screen |

---

## Installation

### Chrome Extension (Manifest V3)

1. Clone or download this repository.
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** (toggle in upper right corner).
4. Click **Load unpacked** and select the `dist` directory.
5. Pin **eBay Live Assistant** to your browser toolbar and open any stream on `https://www.ebay.com/live`.

### Mobile Userscript (Safari iOS / Android)

The standalone userscript `dist-userscript/ebay-auto-share.user.js` provides touch-friendly auto-share loops on mobile devices.
- **iOS**: Install the **Userscripts** extension for Safari from the App Store, copy `dist-userscript/ebay-auto-share.user.js` into your userscript directory, and grant access to `ebay.com`.
- **Android**: Load via Kiwi Browser or Firefox Nightly with Violentmonkey / Tampermonkey.

---

## Security & Privacy

All API keys and preferences are stored exclusively in Chrome's local extension storage (`chrome.storage.local`) on your local machine profile under the `el2_` namespace:
- **No Passwords**: The extension does not store eBay account credentials or auth tokens.
- **No Cloud Tracking**: All scraping, parsing, and calculations execute client-side in your browser.
- **BYOK (Bring Your Own Key)**: Add your own Gemini API key, PSA token, PCGS token, Greysheet dealer key, or point to a local Ollama server running on `http://127.0.0.1:11434`.

---

## Development

Requires **Node.js 22** or newer.

```bash
# Install dependencies
npm install

# Run Vite dev server with Hot Module Replacement
npm run dev

# Run automated tests
npm test

# Build production Chrome extension and mobile userscript
npm run build
```
