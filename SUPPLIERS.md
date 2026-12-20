# Supplier sourcing cheat-sheet (internal - not linked on the site)

Prices on the store already include ~15-20% margin over typical reseller sourcing
costs. When an order comes in, buy from the supplier and forward the key/account
to the customer on WhatsApp/email within minutes.

## By category

| Store category | Primary supplier | Backup | Notes |
|---|---|---|---|
| Streaming & OTT | **AccountBot** (accountbot.store) | P-AI.world, CNM Academy (cnmacademy.com) | Credit-based panels, instant delivery. Netflix/Prime/Zee5/SonyLIV/Hotstar are the highest-volume items. |
| Music & Audio | **AccountBot** | P-AI.world | Spotify/Apple Music family-slot accounts. |
| Games & Learning | **P-AI.world** | AccountBot | Game Pass/PS Plus accounts. Coursera/MasterClass via education invite accounts. |
| AI Tools | **AccountBot** / **P-AI.world** | CNM Academy | ChatGPT Plus ₹499/mo, Perplexity ₹1,500/yr, Midjourney - check live panel prices before quoting. |
| Office & OS / Windows keys | **Prolicenses.cloud** | CNM Academy, Direct.top | Apply for partner access (B2B review ~24h, needs business registration). Sell-first-settle-later API means zero upfront stock cost. Verify key activation on first orders before scaling. Adobe/JetBrains stay removed - Prolicenses is Microsoft-only. |
| VPN & Security | **CNM Academy** | P-AI.world | NordVPN ₹600/3mo, Kaspersky/Quick Heal keys on panel sites. |
| Developer & Server | **P-AI.world** / AccountBot | - | GitHub Copilot accounts. JetBrains/Visual Studio removed from catalog. |
| Utilities & Tools | **CNM Academy** | Direct.top | IDM, CCleaner, WinRAR keys are cheap and always in stock. |
| Video & Photo / Design & Docs | **AccountBot** | CNM Academy | Canva Pro ₹99 at CNM - very high margin vs our listed price. Filmora 15 Pro ₹399. |
| Gift Cards | **Amazon/Flipkart official gift cards** (buy direct) | Woohoo, Gyftr, Zingoy | Buy at face value (sometimes 2-5% off in bulk) and resell - margin is the listing fee. Google Play/Steam codes via Gyftr/Zingoy. |
| PDF & Productivity / Storage | **AccountBot** | P-AI.world | Adobe Acrobat, cloud storage upgrades. |

## Fulfilment workflow

1. Order arrives -> check WhatsApp + email on the order.
2. Buy the key/account from the supplier panel above (keep wallets pre-funded).
3. Send the customer: key/login + activation steps + warranty note.
4. Mark delivered. If the key fails, replace from supplier (all panels have replacement warranty).

## Pricing note

Store prices were uniformly marked up once with `scripts/apply-margin.mjs`
(cost x 1.15, rounded up to Rs x9). Do NOT re-run that script - it is not
idempotent. New products should be priced manually with margin included.
