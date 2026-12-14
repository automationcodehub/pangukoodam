# Pangukoodam · பங்குக்கூடம்

Stock Market Hub  
Analyze • Trade • Invest • Grow

A client-side demonstration of an Indian equities dashboard. All data is synthetic. No accounts, broker connection, licensed prices, AI inference or external credentials are required.

## Local development

Use Node 26 and npm 11 (tested versions). Run `npm ci`, then `npm run dev`. Open http://127.0.0.1:5173 when started with `npm run dev -- --host 127.0.0.1`.

Run `npm run format`, `npm run lint`, `npm run typecheck` and `npm run build`. Production assets go to dist. Install Chromium with `npx playwright install chromium` and run `npm test`. Playwright starts or reuses the local Vite server and saves full-page images in screenshots.

## Simulation

The reference date is 11 December 2026. Both exchanges use the same eight example tickers. BSE prices include a synthetic 0.2% offset. The exchange in search applies to the watchlist and movers. The history tool has its own exchange selector. Historical samples use a sinusoidal variation and linear time adjustment, including weekends. Chart candles and sparklines are independent illustrations. Charges use 0.1% of purchase plus sale turnover. Net return divides net gain by initial share cost. No taxes, dividends or corporate actions are modeled.

Watchlist and theme persist locally. The risk preview classifies absolute sample moves at 1% and 2%. It provides no trading guidance.

Lightweight Charts™ by TradingView, Inc. See [TradingView](https://www.tradingview.com/) and the package's Apache 2.0 license.
