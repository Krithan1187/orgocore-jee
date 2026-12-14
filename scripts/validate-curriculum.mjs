import assert from 'node:assert/strict';
import { MODULES, MODULE_BY_ID, MODULE_BY_NAME } from '../data/modules.js';
import { CHEMICAL_SVGS } from '../data/svgs.js';
import { MICRO_CARDS } from '../data/microcards.js';
import { CURRICULUM_ITEMS } from '../data/curriculum.js';
import {
  recordRevealOutcome,
  commitSm2Grade,
  buildDiscriminatorDeck
} from '../js/sm2.js';

const REQUIRED_FIELDS = [
  'id',
  'phase',
  'module',
  'type',
  'isTrap',
  'prompt',
  'svgId',
  'options',
  'correctIndex',
  'hints',
  'solution',
  'ncertTag'
];

let errors = 0;
function fail(msg) {
  console.error(`❌ ${msg}`);
  errors += 1;
}

console.log('=== OrgoCore JEE Automated Curriculum & SVG Validation ===');

// 1. Overall counts
const phase1Items = CURRICULUM_ITEMS.filter((i) => i.phase === 1);
const phase2Items = CURRICULUM_ITEMS.filter((i) => i.phase === 2);

if (CURRICULUM_ITEMS.length < 60) {
  fail(`Expected >= 60 total items, found ${CURRICULUM_ITEMS.length}`);
}
if (phase1Items.length < 45) {
  fail(`Expected >= 45 Phase 1 items, found ${phase1Items.length}`);
}
if (phase2Items.length < 15) {
  fail(`Expected >= 15 Phase 2 items, found ${phase2Items.length}`);
}

// 2. Per-item schema, hints, correctIndex, module, and svgId validation
const seenIds = new Set();
const moduleCounts = new Map();

for (const [idx, item] of CURRICULUM_ITEMS.entries()) {
  const label = item?.id || `index_${idx}`;

  for (const field of REQUIRED_FIELDS) {
    if (!(field in item)) {
      fail(`[${label}] Missing required schema key "${field}"`);
    }
  }

  if (typeof item.id !== 'string' || !item.id.trim()) {
    fail(`[${label}] Invalid id`);
  } else if (seenIds.has(item.id)) {
    fail(`[${label}] Duplicate id "${item.id}"`);
  } else {
    seenIds.add(item.id);
  }

  if (item.phase !== 1 && item.phase !== 2) {
    fail(`[${label}] Invalid phase: ${item.phase}`);
  }

  const mod = MODULE_BY_NAME[item.module];
  if (!mod) {
    fail(`[${label}] Unknown module "${item.module}" (not in data/modules.js)`);
  } else if (mod.phase !== item.phase) {
    fail(`[${label}] Item phase (${item.phase}) mismatches module "${mod.name}" phase (${mod.phase})`);
  } else {
    moduleCounts.set(mod.id, (moduleCounts.get(mod.id) || 0) + 1);
  }

  if (typeof item.type !== 'string' || !item.type.trim()) {
    fail(`[${label}] Invalid type`);
  }

  if (typeof item.isTrap !== 'boolean') {
    fail(`[${label}] isTrap must be boolean`);
  }

  if (typeof item.prompt !== 'string' || item.prompt.trim().length < 10) {
    fail(`[${label}] Prompt is empty or too short`);
  }

  if (!Array.isArray(item.options) || item.options.length !== 4) {
    fail(`[${label}] options must be an array of length 4`);
  } else {
    const trimmedOpts = item.options.map((o) => (typeof o === 'string' ? o.trim() : ''));
    if (trimmedOpts.some((o) => !o)) {
      fail(`[${label}] Contains empty option string`);
    }
    if (new Set(trimmedOpts).size !== 4) {
      fail(`[${label}] Contains duplicate option strings`);
    }
  }

  if (
    !Number.isInteger(item.correctIndex) ||
    item.correctIndex < 0 ||
    item.correctIndex >= (item.options?.length || 0)
  ) {
    fail(`[${label}] Invalid correctIndex: ${item.correctIndex}`);
  }

  if (!Array.isArray(item.hints) || item.hints.length !== 2) {
    fail(`[${label}] hints must have exact length 2, got ${item.hints?.length}`);
  } else if (
    typeof item.hints[0] !== 'string' ||
    !item.hints[0].trim() ||
    typeof item.hints[1] !== 'string' ||
    !item.hints[1].trim()
  ) {
    fail(`[${label}] One or more hints are empty`);
  }

  if (typeof item.solution !== 'string' || item.solution.trim().length < 15) {
    fail(`[${label}] Solution is empty or too short`);
  }

  if (typeof item.ncertTag !== 'string' || !item.ncertTag.trim()) {
    fail(`[${label}] Missing ncertTag`);
  }

  if (typeof item.svgId !== 'string' || !(item.svgId in CHEMICAL_SVGS)) {
    fail(`[${label}] Invalid svgId reference "${item.svgId}" (not found in data/svgs.js)`);
  } else {
    const svg = CHEMICAL_SVGS[item.svgId].trim();
    if (!svg.startsWith('<svg') || !svg.endsWith('</svg>') || !svg.includes('viewBox=')) {
      fail(`[${label}] Malformed SVG markup for svgId "${item.svgId}"`);
    }
  }
}

// 3. Verify exact required reference item goc-acid-004
const refItem = CURRICULUM_ITEMS.find((i) => i.id === 'goc-acid-004');
if (!refItem || refItem.correctIndex !== 0 || refItem.svgId !== 'nitrobenzoic_isomers') {
  fail('Required reference item goc-acid-004 is missing or altered');
}

// 4. Verify every Phase 1 module has >= 5 questions for 5-Q Mastery Checks
for (const mod of MODULES) {
  const count = moduleCounts.get(mod.id) || 0;
  if (mod.phase === 1 && count < 5) {
    fail(`Phase 1 module "${mod.name}" has only ${count} questions (needs >= 5 for Mastery Check)`);
  }
  if (mod.phase === 2 && count < 2) {
    fail(`Phase 2 module "${mod.name}" has only ${count} questions`);
  }
}

// 5. Verify Micro-Cards and their svgIds
for (const mc of MICRO_CARDS) {
  if (!MODULE_BY_ID[mc.moduleId]) {
    fail(`[MicroCard ${mc.id}] Invalid moduleId "${mc.moduleId}"`);
  }
  if (!mc.coreRule || typeof mc.coreRule !== 'string') {
    fail(`[MicroCard ${mc.id}] Missing coreRule`);
  }
  if (!(mc.svgId in CHEMICAL_SVGS)) {
    fail(`[MicroCard ${mc.id}] Missing svgId "${mc.svgId}" in data/svgs.js`);
  }
  if (!Array.isArray(mc.traps) || mc.traps.length < 1 || mc.traps.length > 2) {
    fail(`[MicroCard ${mc.id}] Expected 1–2 traps`);
  }
}

// 6. Unit test Confidence-Weighted SM-2 & Hypercorrection logic
const mockState = {
  sm2: {},
  trapVault: {},
  stats: { totalAnswered: 0, confidentWrongsTriggered: 0 }
};
const wrongIdx = (refItem.correctIndex + 1) % 4;
const cwOutcome = recordRevealOutcome(mockState, refItem, {
  selectedIndex: wrongIdx,
  confidence: 'Certain',
  hintsUsed: 0
});
assert.equal(cwOutcome.isCorrect, false);
assert.equal(cwOutcome.isConfidentWrong, true);
assert.equal(Boolean(mockState.trapVault[refItem.id]?.isHighPriority), true);
assert.equal(mockState.sm2[refItem.id]?.intervalDays, 1);

commitSm2Grade(mockState, refItem.id, 'Easy', cwOutcome.sm2Options, {
  isCorrect: false,
  confidence: 'Certain'
});
assert.equal(
  mockState.sm2[refItem.id].intervalDays,
  1,
  'Confident Wrong must stay capped at 1-day review'
);

const discDeck = buildDiscriminatorDeck(CURRICULUM_ITEMS, mockState, 10);
assert.equal(discDeck.length, 10, 'Discriminator deck must build 10 interleaved trap cards');

if (errors > 0) {
  console.error(`\nFAILED with ${errors} validation error(s).`);
  process.exit(1);
}

console.log(`✅ Total verified items: ${CURRICULUM_ITEMS.length} (Phase 1: ${phase1Items.length}, Phase 2: ${phase2Items.length})`);
console.log(`✅ Micro-Cards verified: ${MICRO_CARDS.length} across ${MODULES.length} modules`);
console.log(`✅ Unique inline SVGs verified: ${Object.keys(CHEMICAL_SVGS).length}`);
console.log(`✅ SM-2 + Confident-Wrong Hypercorrection & 10-card Discriminator assertions passed!`);
