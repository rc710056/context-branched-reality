# Launch & Distribution Reality (`ctx/offline-first-low-bandwidth`)

## 1. Release Cadence
- **Flipped Choice:** Staged PWA/Service Worker rollouts with explicit "Update Ready — Reload When Convenient" prompts (never force-reload mid-offline work).

## 2. Pricing & Billing
- **Flipped Choice:** Support local payment rails + grace periods when offline devices cannot verify subscription renewal for 7 days.
- **Precision:** Cache entitlement state locally with signed expiry timestamps.

## 3. Analytics & Feedback
- **Flipped Choice:** Strip heavy third-party analytics SDKs completely—batch minimal privacy-safe usage counters only on Wi-Fi/good signal.
- **Customer Support:** Built-in "Export Diagnostic Bundle" file users can share over WhatsApp/SMS when stuck.
