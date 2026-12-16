# Launch & Distribution Reality

## 1. Release Cadence
- **Default Choice:** Continuous deployment to `staging`, automated end-to-end smoke suite, then promotion to `production` multiple times per week.

## 2. Pricing & Billing
- **Default Choice:** Subscription tiers via Stripe Billing + webhooks + self-serve customer portal.
- **Precision:** Standard currency formatting with Stripe-hosted tax and invoice handling.

## 3. Analytics & Feedback
- **Default Choice:** Product analytics SDK (PostHog / Amplitude) tracking funnel conversion and feature retention.
- **Customer Support:** Shared support inbox (Intercom / HelpScout) staffed during business hours.
