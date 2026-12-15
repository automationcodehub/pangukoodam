# V3 design review

Compare [the prior desktop](screenshots/live-96a5009-1440.png) with [the V3 desktop](screenshots/home-1440-dark.png) and [the prior phone](screenshots/live-96a5009-390.png) with [the V3 phone](screenshots/home-390-dark.png).

The home page now leads with a Tamil wordmark, an illustrated mobile or wide hero, two direct links and eight illustrated module controls. The existing seven-image gallery remains selectable. A paged ticker shows the breadth of the synthetic sample and links to each chart. Neither the skyline candles nor the hero artwork encode prices.

## Components

- Cinematic.tsx handles responsive picture sources, module access, the proposed mark and ticker. MarketScene retains motion preferences, pause and offscreen suspension.
- cinematic.css defines the midnight and pearl palettes, semantic gains and losses, elevation, typography, interaction timing and breakpoints. The masthead uses Noto Sans Tamil and Manrope. Data uses tabular numerals.
- The eight-column rail becomes two rows at 960px. Mobile artwork switches at 650px. Module headings use light and dark compositions. Banners for products without routes are reserved assets. They do not imply those products have launched.
- VisualGuide adds 24 illustrated bilingual references within Academy, separate from the six graded lessons. The long-call graphic plots max(spot − 100, 0) − 5 per unit at expiry, excluding fees.
- Source review uses the stock-market-hub branch as the base. Production remains on the independent gh-pages history.

## Asset production and testing

The generated PNG originals stay locally under ignored design/masters. Keep a separate backup before cleaning the workspace. With all four present, run node design/prepare.mjs to rebuild the crops, compressed derivatives, icons and inventory. Production builds only require the committed derivatives. The manifest lists pixel sizes and bytes for 81 generated files. Logo, mobile art and icon sheet originals have no 8K counterpart.

After npm run build, run node design/review.mjs. The Chromium check uses the project subpath, a local Vite preview and isolated browser contexts at nine widths, with reduced motion. It checks image decoding, errors, both themes, viewport overflow, keyboard or touch ticker controls and an Academy refresh. The JSON metrics are local single-run lab observations. LCP is in milliseconds, CLS is unitless, heap is a coarse browser estimate in bytes and transfer excludes the document. CPU contention and cache state affect the results. This does not measure field INP, sustained frame rates or memory leaks. Automated axe checks in the Playwright suite do not certify WCAG 2.2 conformance.
