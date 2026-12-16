<div align="center">

# 🌿 Context-Branched Reality

### *Replacing One-Size-Fits-All Engineering Advice With Real Git Branches & Verifiable Constraint Diffs*

[![Git-Native](https://img.shields.io/badge/Architecture-Pure%20Git%20Branches-10b981?style=for-the-badge)](#-how-it-works)
[![CI Verified](https://img.shields.io/badge/CI-Branch%20Contract%20Verified-38bdf8?style=for-the-badge)](./ci/verify-context.yml)
[![Zero Deps](https://img.shields.io/badge/Runtime-Zero--Dep%20Node.js-f59e0b?style=for-the-badge)](#-cli-commands)

**Most engineering advice fails because it averages opposite worlds into one generic blog post.**  
**Here, `main` is just one baseline reality—every `ctx/*` branch mutates the exact lines that flip under real-world constraints.**

[Switch Branches](#-active-context-branches) · [Compare With `git diff`](#-cli-commands) · [Read Baseline Playbooks](./playbooks) · [Branch Contract](./context.manifest.json)

</div>

---

## ⚡ Why Git Branches Beat Static Docs

A static article cannot tell you how **database choice, auth, caching, deployment, and ops** change when your budget drops from `$1,500/mo` to `$0/mo`, or when your users are on `2G/offline` connections instead of office fiber.

In **Context-Branched Reality**:
* **`main`** represents a standard funded small-team baseline (4–8 devs, reliable cloud, `$500–$2,000/mo` infra budget).
* **Every `ctx/*` branch** is a real Git branch modifying the **exact same playbook files** and `context.manifest.json`—so **`git diff main..ctx/<branch>`** shows you *only* the architectural decisions that actually invert under that constraint.
* **CI (`verify-context.mjs`)** enforces that no branch can pass without explicit constraint thresholds and concrete `why_context_forces_flip` reasoning.

---

## 🌳 Active Context Branches

Switch branches directly on GitHub (top-left branch dropdown) or locally with `git checkout`:

| Branch | Team / Budget | Connectivity / Compliance | Key Reality Flips vs. `main` |
| :--- | :--- | :--- | :--- |
| **`main`** *(Baseline)* | 4–8 devs · `$1,200/mo` | Reliable broadband · Standard SaaS | Managed Postgres, Redis queues, Sentry/Datadog, full CI/CD staging |
| **`ctx/solo-zero-budget`** | 1 dev · `$0/mo` | Standard web · Solo nights/weekends | Drops K8s/RDS/Datadog → **SQLite + Litestream**, single monolith, free static edge, zero 24/7 on-call |
| **`ctx/offline-first-low-bandwidth`** | 2–5 devs · `$200/mo` | Intermittent 2G/3G · Offline-required | Drops live SSR/WebSockets → **Local-First IndexedDB/SQLite sync**, `<50KB` bundle, idempotent retry queue |
| **`ctx/high-compliance-fintech`** | 6–15 devs · `$4,000/mo` | Regulated Ledger · Strict Audit | Drops fast-push/floats → **Integer minor-unit ledgers**, append-only immutable audit logs, dual-PR lock, zero 3rd-party trackers |

---

## 🛠️ CLI Commands (Zero Dependencies)

```bash
# 1. Verify the active branch's constraint manifest & playbooks
node scripts/verify-context.mjs

# 2. Compare baseline reality vs. any constraint branch in your terminal
node scripts/diff-reality.mjs main ctx/solo-zero-budget
node scripts/diff-reality.mjs main ctx/offline-first-low-bandwidth
node scripts/diff-reality.mjs main ctx/high-compliance-fintech

# 3. Inspect raw line-by-line architectural flips directly with Git
git diff main..ctx/solo-zero-budget -- playbooks/
```

---

## 🤝 Propose a New Context Branch

Want to add `ctx/real-time-multiplayer-gaming` or `ctx/airgapped-government`?
1. Branch off `main`: `git checkout -b ctx/your-constraint`
2. Update `context.manifest.json` with exact constraint numbers and `flipped_rules`.
3. Edit only the lines in `playbooks/*.md` that genuinely flip under your constraints.
4. Run `node scripts/verify-context.mjs` and open a Pull Request—GitHub Actions will verify your branch contract automatically.
