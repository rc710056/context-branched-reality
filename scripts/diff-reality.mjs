#!/usr/bin/env node
import { execFileSync } from 'node:child_process';

const base = process.argv[2] || 'main';
const target = process.argv[3];

if (!target) {
  console.error('Usage: node scripts/diff-reality.mjs <base-branch> <target-branch>');
  console.error('Example: node scripts/diff-reality.mjs main ctx/solo-zero-budget');
  process.exit(1);
}

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

const baseManifest = JSON.parse(git(['show', `${base}:context.manifest.json`]));
const targetManifest = JSON.parse(git(['show', `${target}:context.manifest.json`]));

console.log(`\n🌿 REALITY DIFF: ${base}  ──▶  ${target}`);
console.log(`   ${baseManifest.title}  ──▶  ${targetManifest.title}`);
console.log(`   Budget: $${baseManifest.constraints.monthly_infra_budget_usd}/mo → $${targetManifest.constraints.monthly_infra_budget_usd}/mo`);
console.log(`   Team:   ${baseManifest.constraints.team_size} → ${targetManifest.constraints.team_size}\n`);

console.log('📌 STRUCTURAL RULE FLIPS:');
for (const r of targetManifest.flipped_rules || []) {
  console.log(`  • [${r.area || 'Rule'}]`);
  console.log(`    - Baseline: ${r.baseline_rule}`);
  console.log(`    + Flipped:  ${r.flipped_rule}`);
  console.log(`    ? Why:      ${r.why_context_forces_flip}\n`);
}

console.log('📄 EXACT PLAYBOOK GIT DIFF:');
const diffOut = git(['diff', '--unified=1', `${base}..${target}`, '--', 'playbooks/']);
console.log(diffOut || '(No playbook differences)');
