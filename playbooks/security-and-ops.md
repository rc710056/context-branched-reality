# Security & Operations Reality (`ctx/offline-first-low-bandwidth`)

## 1. Access Control & Approvals
- **Flipped Choice:** Device-level encryption at rest + server re-verification of permissions upon sync reconnect.
- **Secrets Management:** Never embed static API secrets in offline client bundles; use scoped per-device sync tokens.

## 2. Data & Audit Trail
- **Flipped Choice:** Every offline mutation carries a client UUID, logical clock timestamp, and idempotency key to prevent duplicate charges or lost edits.

## 3. Incident Response
- **Flipped Choice:** Automated conflict-resolution tests simulating dropped packets, out-of-order syncs, and stale clients.
- **Testing:** Mandatory Chrome/Playwright throttling tests (`Slow 3G` + `Offline toggle`) in CI before release.
