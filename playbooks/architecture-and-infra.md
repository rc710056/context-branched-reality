# Architecture & Infrastructure Reality

## 1. Primary Database & Storage
- **Default Choice:** Managed PostgreSQL (e.g., RDS / Neon / Supabase Pro) with automated daily snapshots and read replicas when needed.
- **Why here:** With 4–8 devs and a `$1,200/mo` infra budget, paying for managed failover saves engineering hours.
- **Schema Migrations:** Run zero-downtime forward-only SQL migrations in CI before deploying app containers.

## 2. Compute & Hosting
- **Default Choice:** Containerized API service (Cloud Run / Fly.io / ECS) + CDN edge caching for static assets.
- **Background Jobs:** Dedicated Redis + worker queue (BullMQ / Sidekiq) for emails, webhooks, and async retries.

## 3. Client & Bundle Strategy
- **Default Choice:** Modern SPA or SSR framework (Next.js / React) fetching live JSON from REST/GraphQL endpoints.
- **Session State:** Short-lived JWTs + server-backed refresh tokens assuming reliable connectivity.

## 4. Observability
- **Default Choice:** Hosted error tracking (Sentry) + centralized log/trace aggregation (Datadog / Grafana Cloud).
