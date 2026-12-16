# Security & Operations Reality (`ctx/solo-zero-budget`)

## 1. Access Control & Approvals
- **Flipped Choice:** Automated CI (`verify` + tests) acts as your required reviewer; never skip CI even when working solo.
- **Secrets Management:** Platform environment variables (zero paid vault services).

## 2. Data & Audit Trail
- **Flipped Choice:** Daily automated SQLite snapshot + 7-day retention; avoid storing sensitive PII you don't strictly need.

## 3. Incident Response
- **Flipped Choice:** No 3 AM PagerDuty—configure auto-restart on crash + static fallback maintenance page.
- **Testing:** Fast local SQLite/unit tests running in <2 seconds before every push.
