# Architecture & Infrastructure Reality (`ctx/high-compliance-fintech`)

## 1. Primary Database & Storage
- **Flipped Choice:** Isolated PostgreSQL inside private VPC with strict **append-only double-entry ledger tables** (database triggers block `UPDATE` and `DELETE` on posted transactions).
- **Why here:** Every cent must reconcile to zero across debits and credits; auditors require tamper-evident lineage.
- **Schema Migrations:** Two-person reviewed SQL migrations with automated rollback rehearsal in an isolated staging VPC.

## 2. Compute & Hosting
- **Flipped Choice:** Private-subnet services behind mTLS/API Gateway + strictly allowlisted outbound settlement webhooks.
- **Background Jobs:** Transactional Outbox pattern inside the same DB transaction as ledger writes (never fire-and-forget Redis jobs for money movement).

## 3. Client & Bundle Strategy
- **Flipped Choice:** Strict Content-Security-Policy (CSP), Subresource Integrity (SRI), and zero third-party marketing/analytics scripts on authenticated pages.
- **Session State:** Short-lived tokens + device binding + mandatory step-up MFA before transfers or bank changes.

## 4. Observability
- **Flipped Choice:** PII-redacted structured logs shipped to immutable WORM audit storage (7-year retention) separate from app servers.
