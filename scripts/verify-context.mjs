#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const manifestPath = path.join(root, 'context.manifest.json');

function fail(msg) {
  console.error(`❌ CONTEXT CONTRACT FAILED: ${msg}`);
  process.exit(1);
}

if (!fs.existsSync(manifestPath)) {
  fail('Missing context.manifest.json at repository root.');
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

if (!manifest.branch || !manifest.title) {
  fail('context.manifest.json must define "branch" and "title".');
}

const c = manifest.constraints || {};
for (const req of ['team_size', 'monthly_infra_budget_usd', 'network_assumption', 'compliance_tier']) {
  if (c[req] === undefined || c[req] === '') {
    fail(`Missing required constraint "${req}" in context.manifest.json.`);
  }
}

const requiredPlaybooks = [
  'playbooks/architecture-and-infra.md',
  'playbooks/launch-and-distribution.md',
  'playbooks/security-and-ops.md',
];

for (const pb of requiredPlaybooks) {
  const full = path.join(root, pb);
  if (!fs.existsSync(full)) fail(`Missing required playbook: ${pb}`);
  const content = fs.readFileSync(full, 'utf8').trim();
  if (content.length < 150) fail(`Playbook ${pb} is too short to be actionable.`);
}

if (manifest.branch !== 'main') {
  if (!Array.isArray(manifest.flipped_rules) || manifest.flipped_rules.length < 3) {
    fail(`Non-main branch "${manifest.branch}" must document at least 3 concrete flipped_rules.`);
  }
  for (const [idx, rule] of manifest.flipped_rules.entries()) {
    if (!rule.baseline_rule || !rule.flipped_rule || !rule.why_context_forces_flip) {
      fail(`flipped_rules[${idx}] is missing baseline_rule, flipped_rule, or why_context_forces_flip.`);
    }
  }
}

console.log(`✅ Context branch "${manifest.branch}" (${manifest.title}) verified cleanly.`);
console.log(`   Constraints: ${c.team_size} | $${c.monthly_infra_budget_usd}/mo | ${c.network_assumption}`);
console.log(`   Flipped Rules Documented: ${(manifest.flipped_rules || []).length}`);
