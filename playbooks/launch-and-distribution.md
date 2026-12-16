# Launch & Distribution Reality (`ctx/solo-zero-budget`)

## 1. Release Cadence
- **Flipped Choice:** Ship directly from `main` after passing local tests—skip maintaining a separate paid `staging` environment.

## 2. Pricing & Billing
- **Flipped Choice:** Pay-as-you-go Checkout links (Stripe Payment Links / LemonSqueezy) with zero custom billing portal code until >20 paying customers.
- **Precision:** Simple one-time or single-tier pricing to minimize tax/support edge cases.

## 3. Analytics & Feedback
- **Flipped Choice:** Zero-cookie server-side hit counter or Plausible/Umami free self-hosted tier.
- **Customer Support:** Public GitHub Issues + self-serve troubleshooting FAQ (never promise live chat as a solo builder).
