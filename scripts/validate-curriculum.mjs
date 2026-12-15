import assert from 'node:assert/strict';
import { MODULES, MODULE_BY_ID, MODULE_BY_NAME } from '../data/modules.js';
import { CHEMICAL_SVGS } from '../data/svgs.js';
import { GLOSSARY_TERMS, GLOSSARY_BY_ID, renderTextWithGlossary } from '../data/glossary.js';
import { LESSONS, LESSONS_BY_MODULE } from '../data/lessons.js';
import { FADED_EXAMPLES, FADED_BY_MODULE } from '../data/faded.js';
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
let warnings = 0;
function fail(msg) {
  console.error(`❌ ${msg}`);
  errors += 1;
}
function warn(msg) {
  console.warn(`⚠️  ${msg}`);
  warnings += 1;
}

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

console.log('=== OrgoCore JEE Automated 4-Stage Curriculum, Glossary & SVG Validation ===');

// ============================================================================
// 1. Validate Stage A: Tap-to-Decode Chemistry Glossary
// ============================================================================
if (GLOSSARY_TERMS.length < 40) {
  fail(`Expected >= 40 glossary terms, found ${GLOSSARY_TERMS.length}`);
}

const seenGlossIds = new Set();
for (const entry of GLOSSARY_TERMS) {
  if (!entry.id || typeof entry.id !== 'string') {
    fail(`[Glossary] Missing id on entry "${entry?.term}"`);
  } else if (seenGlossIds.has(entry.id)) {
    fail(`[Glossary] Duplicate id "${entry.id}"`);
  } else {
    seenGlossIds.add(entry.id);
  }

  for (const key of ['term', 'category', 'definition', 'example']) {
    if (typeof entry[key] !== 'string' || entry[key].trim().length < 5) {
      fail(`[Glossary ${entry.id}] Invalid or empty "${key}"`);
    }
  }

  if (!Array.isArray(entry.aliases) || entry.aliases.length === 0) {
    fail(`[Glossary ${entry.id}] Must provide at least 1 alias`);
  }
}

const sampleHighlighted = renderTextWithGlossary(
  'Check sp³ vs sp² hybridization, α-hydrogen hyperconjugation, |ΔH_hydrog|, SIR, and Hückel 4n+2 aromaticity.',
  escapeHTML,
  10
);
if (/[\uE000-\uE002]/.test(sampleHighlighted)) {
  fail('[Glossary] Sentinel leak detected in renderTextWithGlossary output');
}
if (/<button/i.test(sampleHighlighted)) {
  fail('[Glossary] renderTextWithGlossary must not emit <button> tags (invalid inside option buttons)');
}
const termIdMatches = [...sampleHighlighted.matchAll(/data-term-id="([^"]+)"/g)].map((m) => m[1]);
if (termIdMatches.length < 5) {
  fail(`[Glossary] Expected >= 5 term highlights on sample sentence, got ${termIdMatches.length}`);
}
for (const tid of termIdMatches) {
  if (!GLOSSARY_BY_ID[tid]) {
    fail(`[Glossary] Highlighted unknown data-term-id "${tid}"`);
  }
}

// ============================================================================
// 2. Validate Stage B: Visual Contrasting-Case Lessons
// ============================================================================
const seenLessonIds = new Set();
for (const les of LESSONS) {
  if (!les.id || seenLessonIds.has(les.id)) {
    fail(`[Lesson ${les?.id}] Missing or duplicate lesson id`);
  }
  seenLessonIds.add(les.id);

  const mod = MODULE_BY_ID[les.moduleId];
  if (!mod) {
    fail(`[Lesson ${les.id}] Unknown moduleId "${les.moduleId}"`);
  } else if (mod.phase !== les.phase) {
    fail(`[Lesson ${les.id}] Phase (${les.phase}) mismatches module "${mod.id}" (${mod.phase})`);
  }

  for (const key of ['title', 'contrastLabel', 'beginnerText', 'firstPrinciplesRule', 'revisionText']) {
    if (typeof les[key] !== 'string' || les[key].trim().length < 10) {
      fail(`[Lesson ${les.id}] Missing or short "${key}"`);
    }
  }

  if (!(les.svgId in CHEMICAL_SVGS)) {
    fail(`[Lesson ${les.id}] Invalid svgId "${les.svgId}"`);
  }

  if (!Array.isArray(les.traps) || les.traps.length < 1) {
    fail(`[Lesson ${les.id}] Expected >= 1 exam trap`);
  }

  const sc = les.selfCheck;
  if (!sc || typeof sc !== 'object') {
    fail(`[Lesson ${les.id}] Missing selfCheck object`);
  } else {
    if (typeof sc.question !== 'string' || sc.question.trim().length < 10) {
      fail(`[Lesson ${les.id}] Invalid selfCheck.question`);
    }
    if (!Array.isArray(sc.options) || sc.options.length < 2) {
      fail(`[Lesson ${les.id}] selfCheck.options must have >= 2 choices`);
    }
    if (!Number.isInteger(sc.correctIndex) || sc.correctIndex < 0 || sc.correctIndex >= (sc.options?.length || 0)) {
      fail(`[Lesson ${les.id}] Invalid selfCheck.correctIndex ${sc.correctIndex}`);
    }
    if (typeof sc.explanation !== 'string' || sc.explanation.trim().length < 10) {
      fail(`[Lesson ${les.id}] Invalid selfCheck.explanation`);
    }
  }
}

for (const mod of MODULES) {
  const modLessons = LESSONS_BY_MODULE[mod.id] || [];
  if (modLessons.length < 1) {
    fail(`[Module ${mod.id}] Missing Contrasting-Case Lessons`);
  }
}
if ((LESSONS_BY_MODULE['p1-goc-zero'] || []).length !== 8) {
  fail(`Expected 8 lessons in GOC 0 (p1-goc-zero), found ${(LESSONS_BY_MODULE['p1-goc-zero'] || []).length}`);
}
if ((LESSONS_BY_MODULE['p1-goc-elec'] || []).length !== 8) {
  fail(`Expected 8 lessons in GOC 1 (p1-goc-elec), found ${(LESSONS_BY_MODULE['p1-goc-elec'] || []).length}`);
}

// ============================================================================
// 3. Validate Stage C: Backward-Faded Worked Examples & Spot-the-Flaw
// ============================================================================
const seenFadedIds = new Set();
for (const fad of FADED_EXAMPLES) {
  if (!fad.id || seenFadedIds.has(fad.id)) {
    fail(`[Faded ${fad?.id}] Missing or duplicate id`);
  }
  seenFadedIds.add(fad.id);

  if (!MODULE_BY_ID[fad.moduleId]) {
    fail(`[Faded ${fad.id}] Unknown moduleId "${fad.moduleId}"`);
  }

  if (![1, 2, 3].includes(fad.level)) {
    fail(`[Faded ${fad.id}] level must be 1, 2, or 3`);
  }

  if (!(fad.svgId in CHEMICAL_SVGS)) {
    fail(`[Faded ${fad.id}] Invalid svgId "${fad.svgId}"`);
  }

  if (!Array.isArray(fad.steps) || fad.steps.length !== 3) {
    fail(`[Faded ${fad.id}] Must have exact 3 reasoning steps`);
  } else {
    fad.steps.forEach((st, i) => {
      if (st.num !== i + 1 || !st.title || !st.text) {
        fail(`[Faded ${fad.id}] Malformed step ${i + 1}`);
      }
    });
    if (fad.level === 2 && !fad.steps[2].isFaded) {
      fail(`[Faded ${fad.id}] Level 2 must mark Step 3 with isFaded: true`);
    }
  }

  if (fad.level === 3 && ![1, 2, 3].includes(fad.flawedStepNum)) {
    fail(`[Faded ${fad.id}] Level 3 must specify flawedStepNum in [1, 2, 3]`);
  }
  if (fad.level !== 3 && fad.flawedStepNum !== null) {
    fail(`[Faded ${fad.id}] Level ${fad.level} must have flawedStepNum: null`);
  }

  if (!Array.isArray(fad.options) || fad.options.length < 3) {
    fail(`[Faded ${fad.id}] Expected >= 3 options`);
  }
  if (!Number.isInteger(fad.correctIndex) || fad.correctIndex < 0 || fad.correctIndex >= (fad.options?.length || 0)) {
    fail(`[Faded ${fad.id}] Invalid correctIndex ${fad.correctIndex}`);
  }
  if (typeof fad.explanation !== 'string' || fad.explanation.trim().length < 10) {
    fail(`[Faded ${fad.id}] Missing explanation`);
  }
}

for (const mod of MODULES) {
  const modFaded = FADED_BY_MODULE[mod.id] || [];
  const levels = new Set(modFaded.map((f) => f.level));
  if (!levels.has(1) || !levels.has(2) || !levels.has(3)) {
    fail(`[Module ${mod.id}] Must include complete Level 1, Level 2, and Level 3 faded triad`);
  }
}
if ((FADED_BY_MODULE['p1-goc-zero'] || []).length !== 6) {
  fail(`Expected 6 faded items in GOC 0 (p1-goc-zero), found ${(FADED_BY_MODULE['p1-goc-zero'] || []).length}`);
}
if ((FADED_BY_MODULE['p1-goc-elec'] || []).length !== 6) {
  fail(`Expected 6 faded items in GOC 1 (p1-goc-elec), found ${(FADED_BY_MODULE['p1-goc-elec'] || []).length}`);
}

// ============================================================================
// 4. Validate Stage D: Curriculum Items & Graded GOC 0 / GOC 1 Coverage
// ============================================================================
const phase1Items = CURRICULUM_ITEMS.filter((i) => i.phase === 1);
const phase2Items = CURRICULUM_ITEMS.filter((i) => i.phase === 2);

if (CURRICULUM_ITEMS.length < 85) {
  fail(`Expected >= 85 total items after deep build-out, found ${CURRICULUM_ITEMS.length}`);
}
if (phase1Items.length < 70) {
  fail(`Expected >= 70 Phase 1 items, found ${phase1Items.length}`);
}
if (phase2Items.length < 15) {
  fail(`Expected >= 15 Phase 2 items, found ${phase2Items.length}`);
}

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

  if ('difficulty' in item && !['easy', 'medium', 'trap'].includes(item.difficulty)) {
    fail(`[${label}] Invalid difficulty "${item.difficulty}"`);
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
  }
}

// Verify exact required reference item goc-acid-004
const refItem = CURRICULUM_ITEMS.find((i) => i.id === 'goc-acid-004');
if (!refItem || refItem.correctIndex !== 0 || refItem.svgId !== 'nitrobenzoic_isomers') {
  fail('Required reference item goc-acid-004 is missing or altered');
}

// Verify GOC 0 (15 items: 5 easy, 5 medium, 5 trap) & GOC 1 (20 items: 6 easy, 7 medium, 7 trap)
const goc0Items = CURRICULUM_ITEMS.filter((i) => i.module === MODULE_BY_ID['p1-goc-zero'].name);
if (goc0Items.length !== 15) {
  fail(`Expected 15 questions in GOC 0, found ${goc0Items.length}`);
} else {
  const e0 = goc0Items.filter((i) => i.difficulty === 'easy').length;
  const m0 = goc0Items.filter((i) => i.difficulty === 'medium').length;
  const t0 = goc0Items.filter((i) => i.difficulty === 'trap').length;
  if (e0 !== 5 || m0 !== 5 || t0 !== 5) {
    fail(`Expected GOC 0 difficulty split 5/5/5, found ${e0}/${m0}/${t0}`);
  }
}

const goc1Items = CURRICULUM_ITEMS.filter((i) => i.module === MODULE_BY_ID['p1-goc-elec'].name);
if (goc1Items.length !== 20) {
  fail(`Expected 20 questions in GOC 1, found ${goc1Items.length}`);
} else {
  const e1 = goc1Items.filter((i) => i.difficulty === 'easy').length;
  const m1 = goc1Items.filter((i) => i.difficulty === 'medium').length;
  const t1 = goc1Items.filter((i) => i.difficulty === 'trap').length;
  if (e1 !== 6 || m1 !== 7 || t1 !== 7) {
    fail(`Expected GOC 1 difficulty split 6/7/7, found ${e1}/${m1}/${t1}`);
  }
}

for (const mod of MODULES) {
  const count = moduleCounts.get(mod.id) || 0;
  if (mod.phase === 1 && count < 5) {
    fail(`Phase 1 module "${mod.name}" has only ${count} questions (needs >= 5 for Mastery Check)`);
  }
  if (mod.phase === 2 && count < 2) {
    fail(`Phase 2 module "${mod.name}" has only ${count} questions`);
  }
}

// Legacy Micro-Cards backward check
for (const mc of MICRO_CARDS) {
  if (!MODULE_BY_ID[mc.moduleId]) {
    fail(`[MicroCard ${mc.id}] Invalid moduleId "${mc.moduleId}"`);
  }
  if (!(mc.svgId in CHEMICAL_SVGS)) {
    fail(`[MicroCard ${mc.id}] Missing svgId "${mc.svgId}" in data/svgs.js`);
  }
}

// ============================================================================
// 5. Audit All Inline SVGs for Syntax & Text ViewBox Overflow
// ============================================================================
for (const [svgId, rawSvg] of Object.entries(CHEMICAL_SVGS)) {
  const svg = String(rawSvg).trim();
  if (!svg.startsWith('<svg') || !svg.endsWith('</svg>')) {
    fail(`[SVG ${svgId}] Does not start with <svg and end with </svg>`);
    continue;
  }
  const vbMatch = svg.match(/viewBox="([\d.\-]+)\s+([\d.\-]+)\s+([\d.]+)\s+([\d.]+)"/);
  if (!vbMatch) {
    fail(`[SVG ${svgId}] Missing valid viewBox`);
    continue;
  }
  const vbX = Number(vbMatch[1]);
  const vbY = Number(vbMatch[2]);
  const vbW = Number(vbMatch[3]);
  const vbH = Number(vbMatch[4]);

  const textRegex = /<text\b([^>]*)>([\s\S]*?)<\/text>/g;
  let m;
  while ((m = textRegex.exec(svg)) !== null) {
    const attrs = m[1];
    const inner = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z]+;/gi, 'X').trim();
    if (!inner) continue;

    const xMatch = attrs.match(/\bx="([\d.\-]+)"/);
    const yMatch = attrs.match(/\by="([\d.\-]+)"/);
    if (!xMatch || !yMatch) continue;
    const x = Number(xMatch[1]);
    const y = Number(yMatch[1]);
    const fsMatch = attrs.match(/font-size="([\d.]+)"/);
    const fs = fsMatch ? Number(fsMatch[1]) : 11;
    const anchorMatch = attrs.match(/text-anchor="(start|middle|end)"/);
    const anchor = anchorMatch ? anchorMatch[1] : 'start';

    const estW = inner.length * fs * 0.54;
    const left = anchor === 'middle' ? x - estW / 2 : anchor === 'end' ? x - estW : x;
    const right = anchor === 'middle' ? x + estW / 2 : anchor === 'end' ? x : x + estW;

    if (left < vbX - 8 || right > vbX + vbW + 8 || y < vbY || y > vbY + vbH + 4) {
      warn(
        `[SVG ${svgId}] Text "${inner}" (fs=${fs}, x=${x}, anchor=${anchor}) est [${left.toFixed(1)}, ${right.toFixed(1)}] approaches viewBox [0, ${vbW}]`
      );
    }
  }
}

// ============================================================================
// 6. Unit Test Confidence-Weighted SM-2 & Hypercorrection Logic
// ============================================================================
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

console.log(`✅ Glossary verified: ${GLOSSARY_TERMS.length} tap-to-decode chemistry terms`);
console.log(`✅ Contrasting-Case Lessons verified: ${LESSONS.length} (GOC 0: 8, GOC 1: 8) across ${MODULES.length} modules`);
console.log(`✅ Faded Worked Examples verified: ${FADED_EXAMPLES.length} (GOC 0: 6, GOC 1: 6) across ${MODULES.length} modules`);
console.log(`✅ Curriculum Questions verified: ${CURRICULUM_ITEMS.length} (Phase 1: ${phase1Items.length}, Phase 2: ${phase2Items.length}; GOC 0: 15, GOC 1: 20)`);
console.log(`✅ Unique inline SVGs verified: ${Object.keys(CHEMICAL_SVGS).length} (${warnings} boundary warning(s))`);
console.log(`✅ SM-2 + Confident-Wrong Hypercorrection & 10-card Discriminator assertions passed!`);
