# Local release candidate

The existing deployment at https://automationcodehub.github.io/pangukoodam/ uses the root of gh-pages in https://github.com/automationcodehub/pangukoodam. Its only observed branch contains built assets. Preserve 00f1c7dad8006d6564f9962665b0321df37a75bd for rollback. The initial local source checkpoint is 8465e33. These histories are independent. Never merge the source tree into the public static branch.

Before publishing, get explicit authorization to establish a source branch from the local checkpoint and open a feature PR against it. Verify review requirements, configure a protected github-pages environment and switch Pages to Actions only with approval. After merge the manual workflow accepts publish on main only. If rollback is required, restore the old Pages source at the unchanged artifact commit. Smoke-test the root, charts, hash routes and relative assets after any change.

## Phase notes

1. Finance and math contain the broker links, pricing snapshot and calculation definitions. Brokerage is an approximation based on https://zerodha.com/charges/ and the comparison also references https://groww.in/pricing. No historical effective date is asserted. Verify with contract notes and official calculators before production. Academy contains six bilingual samples shared with dictionary and local search.
2. Lab and ledger keep independent browser histories. Practice has no order routing. Stored records are unencrypted. Never enter personal details. Use each delete control or clear site data. Manual holdings use weighted average basis and the latest entered mark.
3. Provider defines an async snapshot and adjusted close boundary. Only the demo is available. Use a future authenticated Node service for /status, /indices, /search, /quotes, /movers, /breadth and /history. Check entitlements before caching in Redis or streaming updates. Reject stale quotes and unadjusted corporate actions. Keep tariff versions, approved partner URLs, verified conversion events and payout records in PostgreSQL with authenticated audit logs. No credentials belong in Vite settings. Require exchange agreements and a fresh regulatory review before enabling any feeds or promotions.
4. Run the checks in verify.yml. Base is relative and routes use URL fragments. CI publication is dormant until the repository has a source branch and Pages configuration. Review visual baselines under screenshots before release.

## Sources for review

SEBI's May 2026 circular specifies a 30-day delay for educational price data and addresses provider agreements and auditing. Confirm applicability and any subsequent changes before enabling external data. A free embed alone does not establish redistribution rights.

- https://www.sebi.gov.in/sebi_data/attachdocs/may-2026/1778242522289.pdf

- https://www.sebi.gov.in/sebi_data/attachdocs/jun-2025/1750678372996.pdf#page=153
- https://nsearchives.nseindia.com/s3fs-public/inline-files/NSE_Data_Sharing_and_Usage_Policy_0.pdf
- https://investor.sebi.gov.in/
