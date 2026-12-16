# Security & Operations Reality (`ctx/high-compliance-fintech`)

## 1. Access Control & Approvals
- **Flipped Choice:** Mandatory 2-person PR approval + SSH/GPG signed commits + zero direct production DB write access for engineers.
- **Secrets Management:** Hardware-backed KMS / HSM key rotation with short-lived IAM roles (zero static API keys).

## 2. Data & Audit Trail
- **Flipped Choice:** Cryptographically chained audit log entries + 7-year immutable retention; never hard-delete regulated records.

## 3. Incident Response
- **Flipped Choice:** Automated circuit breakers that halt payouts immediately if daily ledger reconciliation differs by even `1 minor unit`.
- **Testing:** Deterministic replay suite testing idempotency, partial settlement failures, and concurrency locks on every PR.
