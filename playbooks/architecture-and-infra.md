# Architecture & Infrastructure Reality (`ctx/offline-first-low-bandwidth`)

## 1. Primary Database & Storage
- **Flipped Choice:** Local-first storage on user device (IndexedDB / OPFS SQLite) as the primary read/write layer, syncing compressed deltas to PostgreSQL when online.
- **Why here:** Zero-latency UX even during 48-hour offline stretches in rural or transit zones.
- **Schema Migrations:** Versioned local schema upgrades + backward-compatible sync payloads for older app versions.

## 2. Compute & Hosting
- **Flipped Choice:** Lightweight sync API with idempotency-key deduplication + compressed gzip/brotli delta endpoints.
- **Background Jobs:** Client-side Service Worker outbox queue retrying automatically on `navigator.onLine` recovery.

## 3. Client & Bundle Strategy
- **Flipped Choice:** Hard `<50KB` initial payload budget, system UI fonts (zero external font blocking), and full Service Worker app-shell caching.
- **Session State:** Long-lived offline cryptographic session tokens unlocked locally with device PIN/biometric.

## 4. Observability
- **Flipped Choice:** Queue sync failures locally and batch-upload diagnostic breadcrumbs only once connectivity stabilizes.
