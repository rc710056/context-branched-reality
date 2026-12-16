# Launch & Distribution Reality (`ctx/high-compliance-fintech`)

## 1. Release Cadence
- **Flipped Choice:** Scheduled release windows with signed Git tags, automated reconciliation invariant checks, and dual-signoff change tickets.

## 2. Pricing & Billing
- **Flipped Choice:** Server-authoritative integer minor-unit math (`amount_minor_units`, `currency`, `fx_rate_snapshot`)—never trust client-calculated totals.
- **Precision:** Explicit banker's rounding (`HALF_EVEN`) documented and tested across every fee calculation.

## 3. Analytics & Feedback
- **Flipped Choice:** Zero third-party session replay or ad pixels—first-party anonymized funnel events only after PII stripping.
- **Customer Support:** Role-scoped support console where agents see masked account tokens (last 4 digits only) with every view logged.
