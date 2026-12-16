# Architecture & Infrastructure Reality (`ctx/solo-zero-budget`)

## 1. Primary Database & Storage
- **Flipped Choice:** Embedded SQLite in WAL mode on local disk + continuous Litestream replication to free-tier object storage (Cloudflare R2 10GB free tier).
- **Why here:** Zero `$0/mo` database bill, sub-millisecond local reads, and zero connection-pool headaches for 1 developer.
- **Schema Migrations:** Run simple idempotent SQL migrations automatically on app boot.

## 2. Compute & Hosting
- **Flipped Choice:** Single modular monolith (one process) + static frontend on Cloudflare Pages / GitHub Pages (`$0/mo`).
- **Background Jobs:** Skip Redis completely—use a lightweight `jobs` table inside SQLite polled every 5 seconds.

## 3. Client & Bundle Strategy
- **Default Choice:** Lightweight SPA/HTML with zero paid API dependencies where possible.
- **Session State:** Stateless signed HTTP-only cookies (zero session store needed).

## 4. Observability
- **Flipped Choice:** Structured JSON logs to stdout + free external healthcheck ping (UptimeRobot / BetterStack free tier).
