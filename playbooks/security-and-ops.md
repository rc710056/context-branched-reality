# Security & Operations Reality

## 1. Access Control & Approvals
- **Default Choice:** 1 peer PR approval required before merging to `main`; branch protection enabled.
- **Secrets Management:** Cloud secret manager injected at runtime; `.env` never committed.

## 2. Data & Audit Trail
- **Default Choice:** Standard application logs retained 30–90 days; soft-delete flags on user records.

## 3. Incident Response
- **Default Choice:** Automated PagerDuty/Slack alerts on 5xx spikes >1% and database CPU >85%.
- **Testing:** Unit + integration tests against a shared ephemeral Postgres container in CI.
