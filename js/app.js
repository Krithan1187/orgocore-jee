import { MODULES, MODULE_BY_ID } from '../data/modules.js';
import { CHEMICAL_SVGS } from '../data/svgs.js';
import { GLOSSARY_BY_ID } from '../data/glossary.js';
import { LESSONS_BY_MODULE } from '../data/lessons.js';
import { FADED_BY_MODULE } from '../data/faded.js';
import { CURRICULUM_ITEMS } from '../data/curriculum.js';
import {
  loadState,
  saveState,
  downloadBackupFile,
  serializeBackup,
  importBackupFromJson,
  resetAllProgress
} from './storage.js';
import { getDueItems, buildDailyReviewDeck, buildDiscriminatorDeck } from './sm2.js';
import { SprintController, formatChemHTML, formatRichChemHTML } from './sprint.js';

let appState = loadState();
let activeView = 'tree'; // 'tree' | 'microcards' | 'faded' | 'sprint' | 'complete' | 'vault'
let vaultFilter = 'mine'; // 'mine' | 'all'
let activeLessonDeck = { moduleId: null, lessons: [], index: 0 };
let activeFadedDeck = { moduleId: null, items: [], index: 0, suspectedStepNum: null };
let activeGlossaryAnchor = null;
let lastCompletedSprint = null;
let resetConfirmArmed = false;
let toastTimer = null;

const LETTERS = ['A', 'B', 'C', 'D'];

// ============================================================================
// DOM References
// ============================================================================
const dom = {
  btnBrandHome: document.getElementById('btn-brand-home'),
  btnPhase1: document.getElementById('btn-phase-1'),
  btnPhase2: document.getElementById('btn-phase-2'),
  btnThemeToggle: document.getElementById('btn-theme-toggle'),
  themeIconLabel: document.getElementById('theme-icon-label'),
  metaThemeColor: document.getElementById('meta-theme-color'),
  btnOpenSettings: document.getElementById('btn-open-settings'),

  navTree: document.getElementById('btn-nav-tree'),
  navReview: document.getElementById('btn-daily-review'),
  navDiscriminator: document.getElementById('btn-discriminator'),
  navVault: document.getElementById('btn-trap-vault'),
  navLab: document.getElementById('btn-electron-lab'),
  badgeDueCount: document.getElementById('badge-due-count'),
  badgeVaultCount: document.getElementById('badge-vault-count'),

  viewTree: document.getElementById('view-tree'),
  viewMicrocards: document.getElementById('view-microcards'),
  viewFaded: document.getElementById('view-faded'),
  viewSprint: document.getElementById('view-sprint'),
  viewComplete: document.getElementById('view-complete'),
  viewVault: document.getElementById('view-vault'),
  viewLab: document.getElementById('view-lab'),

  // Tree view
  phaseEyebrow: document.getElementById('phase-eyebrow'),
  phaseHeading: document.getElementById('phase-heading'),
  gocSpinePill: document.getElementById('goc-spine-pill'),
  phaseDescription: document.getElementById('phase-description'),
  quickDueLabel: document.getElementById('quick-due-label'),
  btnQuickReview: document.getElementById('btn-quick-review'),
  btnQuickDiscriminator: document.getElementById('btn-quick-discriminator'),
  dependencyTree: document.getElementById('dependency-tree'),

  // Stage B: Contrasting-Case Lessons view
  btnMcBack: document.getElementById('btn-mc-back'),
  mcCounter: document.getElementById('mc-counter'),
  mcPhaseLabel: document.getElementById('mc-phase-label'),
  mcModuleTitle: document.getElementById('mc-module-title'),
  btnModeBeginner: document.getElementById('btn-mode-beginner'),
  btnModeRevision: document.getElementById('btn-mode-revision'),
  lessonContrastLabel: document.getElementById('lesson-contrast-label'),
  mcCardTitle: document.getElementById('mc-card-title'),
  mcSvgStage: document.getElementById('mc-svg-stage'),
  lessonBeginnerBlock: document.getElementById('lesson-beginner-block'),
  lessonBeginnerText: document.getElementById('lesson-beginner-text'),
  lessonRevisionBlock: document.getElementById('lesson-revision-block'),
  lessonRevisionText: document.getElementById('lesson-revision-text'),
  mcCoreRule: document.getElementById('mc-core-rule'),
  mcTrapList: document.getElementById('mc-trap-list'),
  lessonSelfcheckBox: document.getElementById('lesson-selfcheck-box'),
  lessonScStatus: document.getElementById('lesson-sc-status'),
  lessonScQuestion: document.getElementById('lesson-sc-question'),
  lessonScOptions: document.getElementById('lesson-sc-options'),
  lessonScFeedback: document.getElementById('lesson-sc-feedback'),
  btnMcPrev: document.getElementById('btn-mc-prev'),
  btnMcNext: document.getElementById('btn-mc-next'),
  btnLessonToFaded: document.getElementById('btn-lesson-to-faded'),
  btnMcStartMastery: document.getElementById('btn-mc-start-mastery'),

  // Stage C: Backward-Faded Worked Examples view
  btnFadedBack: document.getElementById('btn-faded-back'),
  fadedCounter: document.getElementById('faded-counter'),
  fadedPhaseLabel: document.getElementById('faded-phase-label'),
  fadedModuleTitle: document.getElementById('faded-module-title'),
  fadedPillL1: document.getElementById('faded-pill-l1'),
  fadedPillL2: document.getElementById('faded-pill-l2'),
  fadedPillL3: document.getElementById('faded-pill-l3'),
  fadedLevelBadge: document.getElementById('faded-level-badge'),
  fadedSkillTitle: document.getElementById('faded-skill-title'),
  fadedProblem: document.getElementById('faded-problem'),
  fadedSvgStage: document.getElementById('faded-svg-stage'),
  fadedStepsList: document.getElementById('faded-steps-list'),
  fadedCheckTag: document.getElementById('faded-check-tag'),
  fadedCheckPrompt: document.getElementById('faded-check-prompt'),
  fadedCheckOptions: document.getElementById('faded-check-options'),
  fadedFeedback: document.getElementById('faded-feedback'),
  btnFadedPrev: document.getElementById('btn-faded-prev'),
  btnFadedNext: document.getElementById('btn-faded-next'),
  btnFadedStartMastery: document.getElementById('btn-faded-start-mastery'),

  // Complete view
  completeEyebrow: document.getElementById('complete-eyebrow'),
  completeHeadline: document.getElementById('complete-headline'),
  completeDirective: document.getElementById('complete-directive'),
  statAccuracy: document.getElementById('stat-accuracy'),
  statGateResult: document.getElementById('stat-gate-result'),
  statTrapsCaught: document.getElementById('stat-traps-caught'),
  completeUnlockBanner: document.getElementById('complete-unlock-banner'),
  completeTrapsWrap: document.getElementById('complete-traps-wrap'),
  completeTrapsList: document.getElementById('complete-traps-list'),
  btnCompleteTree: document.getElementById('btn-complete-tree'),
  btnCompleteVault: document.getElementById('btn-complete-vault'),
  btnCompleteRetry: document.getElementById('btn-complete-retry'),

  // Vault view
  btnDrillVault: document.getElementById('btn-drill-vault'),
  vaultTabMine: document.getElementById('vault-tab-mine'),
  vaultTabAll: document.getElementById('vault-tab-all'),
  vaultMineCount: document.getElementById('vault-mine-count'),
  vaultAllCount: document.getElementById('vault-all-count'),
  vaultList: document.getElementById('vault-list'),

  // Settings modal
  modalSettings: document.getElementById('modal-settings'),
  btnCloseSettings: document.getElementById('btn-close-settings'),
  settingThemeBtn: document.getElementById('setting-theme-btn'),
  settingOverrideLock: document.getElementById('setting-override-lock'),
  btnExportJson: document.getElementById('btn-export-json'),
  inputImportJson: document.getElementById('input-import-json'),
  btnToggleRawJson: document.getElementById('btn-toggle-raw-json'),
  rawJsonDrawer: document.getElementById('raw-json-drawer'),
  textareaJsonSync: document.getElementById('textarea-json-sync'),
  btnCopyRawJson: document.getElementById('btn-copy-raw-json'),
  btnApplyRawJson: document.getElementById('btn-apply-raw-json'),
  backupStatusMsg: document.getElementById('backup-status-msg'),
  btnResetProgress: document.getElementById('btn-reset-progress'),

  // Stage A: Glossary Popover
  glossaryPopover: document.getElementById('glossary-popover'),
  glossCategory: document.getElementById('gloss-category'),
  glossTitle: document.getElementById('gloss-title'),
  btnCloseGlossary: document.getElementById('btn-close-glossary'),
  glossDefinition: document.getElementById('gloss-definition'),
  glossExample: document.getElementById('gloss-example'),

  toast: document.getElementById('app-toast')
};

const sprintController = new SprintController({
  viewSprint: dom.viewSprint,
  btnExit: document.getElementById('btn-sprint-exit'),
  modeTitle: document.getElementById('sprint-mode-title'),
  requeueBadge: document.getElementById('sprint-requeue-badge'),
  counterPill: document.getElementById('sprint-counter'),
  timerPill: document.getElementById('sprint-timer'),
  progressFill: document.getElementById('sprint-progress-fill'),
  discriminatorTrack: document.getElementById('discriminator-track'),
  discriminatorBar: document.getElementById('discriminator-timer-bar'),
  moduleChip: document.getElementById('q-module-chip'),
  typeChip: document.getElementById('q-type-chip'),
  trapChip: document.getElementById('q-trap-chip'),
  promptEl: document.getElementById('sprint-prompt'),
  svgStage: document.getElementById('sprint-svg-stage'),
  optionsGrid: document.getElementById('sprint-options'),
  btnNextHint: document.getElementById('btn-next-hint'),
  hintStepIndicator: document.getElementById('hint-step-indicator'),
  hint1Box: document.getElementById('hint-1-box'),
  hint2Box: document.getElementById('hint-2-box'),
  hint1Text: document.getElementById('hint-1-text'),
  hint2Text: document.getElementById('hint-2-text'),
  confidencePanel: document.getElementById('confidence-panel'),
  confidencePromptLabel: document.getElementById('confidence-prompt-label'),
  confButtons: Array.from(document.querySelectorAll('.conf-btn')),
  btnReveal: document.getElementById('btn-reveal-answer'),
  revealPanel: document.getElementById('reveal-panel'),
  outcomeBanner: document.getElementById('outcome-banner'),
  outcomeTitle: document.getElementById('outcome-title'),
  outcomeSubtitle: document.getElementById('outcome-subtitle'),
  solutionNcertTag: document.getElementById('solution-ncert-tag'),
  solutionText: document.getElementById('solution-text'),
  sm2Buttons: Array.from(document.querySelectorAll('.sm2-btn')),
  sm2Intervals: {
    Again: document.getElementById('ivl-Again'),
    Hard: document.getElementById('ivl-Hard'),
    Good: document.getElementById('ivl-Good'),
    Easy: document.getElementById('ivl-Easy')
  },
  btnNextCard: document.getElementById('btn-next-card')
});

// ============================================================================
// Stage A: Inline Tap-to-Decode Glossary Popover
// ============================================================================

function closeGlossaryPopover() {
  if (dom.glossaryPopover) {
    dom.glossaryPopover.classList.add('is-hidden');
  }
  if (activeGlossaryAnchor) {
    activeGlossaryAnchor.classList.remove('is-open');
    activeGlossaryAnchor = null;
  }
}

function positionGlossaryPopover(anchorEl) {
  if (!anchorEl || !dom.glossaryPopover) return;
  if (window.innerWidth <= 620) {
    // Mobile CSS docks the popover cleanly above the bottom edge
    dom.glossaryPopover.style.left = '';
    dom.glossaryPopover.style.top = '';
    return;
  }

  const rects = anchorEl.getClientRects();
  const anchorRect = rects.length > 0 ? rects[0] : anchorEl.getBoundingClientRect();
  const popRect = dom.glossaryPopover.getBoundingClientRect();
  const margin = 12;

  let left = anchorRect.left + anchorRect.width / 2 - popRect.width / 2;
  left = Math.max(margin, Math.min(left, window.innerWidth - popRect.width - margin));

  let top = anchorRect.bottom + 8;
  if (top + popRect.height + margin > window.innerHeight) {
    top = anchorRect.top - popRect.height - 8;
  }
  top = Math.max(margin, Math.min(top, window.innerHeight - popRect.height - margin));

  dom.glossaryPopover.style.left = `${Math.round(left)}px`;
  dom.glossaryPopover.style.top = `${Math.round(top)}px`;
}

function openGlossaryPopover(termId, anchorEl) {
  const entry = GLOSSARY_BY_ID[termId];
  if (!entry) return;

  if (
    activeGlossaryAnchor === anchorEl &&
    !dom.glossaryPopover.classList.contains('is-hidden')
  ) {
    closeGlossaryPopover();
    return;
  }

  if (activeGlossaryAnchor) {
    activeGlossaryAnchor.classList.remove('is-open');
  }
  activeGlossaryAnchor = anchorEl;
  activeGlossaryAnchor.classList.add('is-open');

  dom.glossCategory.textContent = entry.category;
  dom.glossTitle.innerHTML = formatChemHTML(entry.term);
  dom.glossDefinition.innerHTML = formatChemHTML(entry.definition);
  dom.glossExample.innerHTML = formatChemHTML(entry.example);

  dom.glossaryPopover.classList.remove('is-hidden');
  positionGlossaryPopover(anchorEl);
}

// ============================================================================
// Prerequisite Gate, Stage Progress & Stratified Deck Helpers
// ============================================================================

function getModuleLessonStats(moduleId) {
  const lessons = LESSONS_BY_MODULE[moduleId] || [];
  const done = lessons.filter((les) => Boolean(appState.lessonsProgress[les.id])).length;
  return { lessons, total: lessons.length, done };
}

function getModuleFadedStats(moduleId) {
  const items = FADED_BY_MODULE[moduleId] || [];
  const done = items.filter((item) => Boolean(appState.fadedProgress[item.id])).length;
  const requiredForMastery = Math.min(3, items.length);
  return { items, total: items.length, done, requiredForMastery };
}

function getModuleUnlockState(mod) {
  const masteredRecord = appState.mastery[mod.id];
  const isMastered = Boolean(masteredRecord?.mastered);
  const hasPriorMasteryAttempt = Number(masteredRecord?.attempts) > 0 || isMastered;
  const fadedStats = getModuleFadedStats(mod.id);

  if (appState.settings.overrideLock) {
    return {
      unlocked: true,
      isMastered,
      isPreview: false,
      prereqName: null,
      prereqShortCode: null,
      guidedCleared: true,
      canLaunchFaded: true,
      canLaunchMastery: true,
      fadedStats
    };
  }

  if (!mod.prerequisiteId) {
    const guidedCleared = hasPriorMasteryAttempt || fadedStats.done >= fadedStats.requiredForMastery;
    return {
      unlocked: true,
      isMastered,
      isPreview: false,
      prereqName: null,
      prereqShortCode: null,
      guidedCleared,
      canLaunchFaded: true,
      canLaunchMastery: guidedCleared,
      fadedStats
    };
  }

  const prereqMod = MODULE_BY_ID[mod.prerequisiteId];
  const prereqMastered = Boolean(appState.mastery[mod.prerequisiteId]?.mastered);

  if (mod.phase === 1) {
    // Preserve backward compatibility if an existing localStorage user already mastered this gate
    const unlocked = prereqMastered || isMastered;
    const guidedCleared = hasPriorMasteryAttempt || fadedStats.done >= fadedStats.requiredForMastery;
    return {
      unlocked,
      isMastered,
      isPreview: false,
      prereqName: prereqMod?.name || 'previous GOC gate',
      prereqShortCode: prereqMod?.shortCode || 'Prev Gate',
      guidedCleared,
      canLaunchFaded: unlocked,
      canLaunchMastery: unlocked && guidedCleared,
      fadedStats
    };
  }

  // Phase 2: Previewable anytime; full mastery unlock once Phase 1 GOC spine is mastered
  const guidedCleared =
    !prereqMastered || hasPriorMasteryAttempt || fadedStats.done >= fadedStats.requiredForMastery;
  return {
    unlocked: prereqMastered,
    isMastered,
    isPreview: !prereqMastered,
    prereqName: 'Phase 1 GOC Spine (GOC 4: Aromaticity)',
    prereqShortCode: 'GOC 4',
    guidedCleared,
    canLaunchFaded: true,
    canLaunchMastery: guidedCleared,
    fadedStats
  };
}

function getItemsForModule(moduleName) {
  return CURRICULUM_ITEMS.filter((i) => i.module === moduleName);
}

function sortItemsByStudyPriority(items) {
  return [...items].sort((a, b) => {
    const aTrap = appState.trapVault[a.id] && !appState.trapVault[a.id].resolved ? 1 : 0;
    const bTrap = appState.trapVault[b.id] && !appState.trapVault[b.id].resolved ? 1 : 0;
    if (aTrap !== bTrap) return bTrap - aTrap;
    const aSeen = appState.sm2[a.id] ? 1 : 0;
    const bSeen = appState.sm2[b.id] ? 1 : 0;
    if (aSeen !== bSeen) return aSeen - bSeen;
    const aDue = appState.sm2[a.id]?.dueAt || 0;
    const bDue = appState.sm2[b.id]?.dueAt || 0;
    return aDue - bDue;
  });
}

function buildModuleDeck(mod, targetCount) {
  const rawDirect = getItemsForModule(mod.name);
  const hasGradedTiers = rawDirect.some((item) => Boolean(item.difficulty));

  if (hasGradedTiers && rawDirect.length >= targetCount) {
    const easyBucket = sortItemsByStudyPriority(rawDirect.filter((i) => i.difficulty === 'easy'));
    const medBucket = sortItemsByStudyPriority(rawDirect.filter((i) => i.difficulty === 'medium'));
    const trapBucket = sortItemsByStudyPriority(rawDirect.filter((i) => i.difficulty === 'trap'));

    const easyQuota = targetCount <= 5 ? 2 : Math.max(2, Math.floor(targetCount * 0.3));
    const medQuota = targetCount <= 5 ? 2 : Math.max(3, Math.round(targetCount * 0.4));
    const trapQuota = Math.max(1, targetCount - easyQuota - medQuota);

    const chosen = [
      ...easyBucket.slice(0, easyQuota),
      ...medBucket.slice(0, medQuota),
      ...trapBucket.slice(0, trapQuota)
    ];

    if (chosen.length < targetCount) {
      const chosenIds = new Set(chosen.map((i) => i.id));
      const remainder = sortItemsByStudyPriority(rawDirect).filter((i) => !chosenIds.has(i.id));
      chosen.push(...remainder.slice(0, targetCount - chosen.length));
    }

    return chosen.slice(0, targetCount);
  }

  const direct = sortItemsByStudyPriority(rawDirect);

  if (direct.length >= targetCount || targetCount <= 5) {
    return direct.slice(0, targetCount);
  }

  // For a 10-card finite sprint on a module with 5–8 items, interleave reinforcement items from unlocked same-phase modules
  const used = new Set(direct.map((i) => i.id));
  const extras = sortItemsByStudyPriority(
    CURRICULUM_ITEMS.filter((item) => {
      if (used.has(item.id) || item.phase !== mod.phase) return false;
      const ownerMod = MODULES.find((m) => m.name === item.module);
      return ownerMod ? getModuleUnlockState(ownerMod).unlocked || ownerMod.phase === 2 : false;
    })
  );

  return [...direct, ...extras].slice(0, targetCount);
}

// ============================================================================
// Theme, Badges & Navigation
// ============================================================================

function applyTheme(theme) {
  const clean = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', clean);
  dom.themeIconLabel.textContent = clean === 'dark' ? '☀' : '☾';
  dom.settingThemeBtn.textContent = clean === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  if (dom.metaThemeColor) {
    dom.metaThemeColor.setAttribute('content', clean === 'dark' ? '#0b0f17' : '#f3f6fa');
  }
}

function showToast(msg) {
  dom.toast.textContent = msg;
  dom.toast.classList.remove('is-hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.toast.classList.add('is-hidden');
  }, 3000);
}

function getActiveCaughtTrapIds() {
  return Object.entries(appState.trapVault)
    .filter(([, rec]) => rec && !rec.resolved)
    .map(([id]) => id);
}

function refreshBadges() {
  const dueCount = getDueItems(CURRICULUM_ITEMS, appState).length;
  const caughtTrapCount = getActiveCaughtTrapIds().length;

  dom.badgeDueCount.textContent = String(dueCount);
  dom.quickDueLabel.textContent = `${dueCount} due`;
  dom.badgeVaultCount.textContent = String(caughtTrapCount);

  const gocMods = MODULES.filter((m) => m.isGocSpine);
  const gocMastered = gocMods.filter((m) => appState.mastery[m.id]?.mastered).length;
  dom.gocSpinePill.textContent = appState.settings.overrideLock
    ? `GOC Gates: ${gocMastered} / ${gocMods.length} (Override ON)`
    : `GOC Gates: ${gocMastered} / ${gocMods.length} Mastered`;
}

function switchView(viewName) {
  activeView = viewName;
  closeGlossaryPopover();

  dom.viewTree.classList.toggle('is-hidden', viewName !== 'tree');
  dom.viewMicrocards.classList.toggle('is-hidden', viewName !== 'microcards');
  dom.viewFaded.classList.toggle('is-hidden', viewName !== 'faded');
  dom.viewSprint.classList.toggle('is-hidden', viewName !== 'sprint');
  dom.viewComplete.classList.toggle('is-hidden', viewName !== 'complete');
  dom.viewVault.classList.toggle('is-hidden', viewName !== 'vault');
  dom.viewLab?.classList.toggle('is-hidden', viewName !== 'lab');

  dom.navTree.classList.toggle(
    'is-active',
    viewName === 'tree' || viewName === 'microcards' || viewName === 'faded'
  );
  dom.navReview.classList.toggle(
    'is-active',
    viewName === 'sprint' && sprintController.session?.mode === 'daily_review'
  );
  dom.navDiscriminator.classList.toggle(
    'is-active',
    viewName === 'sprint' && sprintController.session?.mode === 'discriminator'
  );
  dom.navVault.classList.toggle('is-active', viewName === 'vault');
  dom.navLab?.classList.toggle('is-active', viewName === 'lab');

  document.dispatchEvent(new CustomEvent('orgocore:viewchange', { detail: viewName }));
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ============================================================================
// Render View 1: Vertical Dependency Tree (4-Stage Learning Loop)
// ============================================================================

function renderDependencyTree() {
  const phase = appState.settings.activePhase;
  dom.btnPhase1.classList.toggle('is-active', phase === 1);
  dom.btnPhase1.setAttribute('aria-selected', String(phase === 1));
  dom.btnPhase2.classList.toggle('is-active', phase === 2);
  dom.btnPhase2.setAttribute('aria-selected', String(phase === 2));

  if (phase === 1) {
    dom.phaseEyebrow.textContent = 'PHASE 1 · FOUNDATION SPRINT (0% TO JEE MAIN)';
    dom.phaseHeading.textContent = 'High-ROI JEE Main Foundation Dependency Tree';
    dom.phaseDescription.textContent =
      'Follow the 4-Stage Cognitive Loop per chapter: (1) Contrasting-Case Lessons → (2) Guided Faded Examples (L1→L2→L3) → (3) 5-Q Mastery Check (≥80% unlocks the next GOC gate). Dotted chemistry terms are tap-to-decode.';
  } else {
    const gocDone = Boolean(appState.mastery['p1-goc-arom']?.mastered) || appState.settings.overrideLock;
    dom.phaseEyebrow.textContent = gocDone
      ? 'PHASE 2 · REACTION ENGINE (UNLOCKED)'
      : 'PHASE 2 · REACTION ENGINE (PREVIEW MODE)';
    dom.phaseHeading.textContent = 'Functional Group & Named Reaction Engine';
    dom.phaseDescription.textContent = gocDone
      ? 'Your GOC foundation is unlocked. Drill reagent chemoselectivity, ambident attack, and stereochemical mechanisms.'
      : 'Preview Mode active: study Contrasting-Case Lessons, Guided Faded Examples, and starter preview drills now, or finish the Phase 1 GOC Spine (GOC 0 → GOC 4) for full mastery tracking.';
  }

  refreshBadges();

  const phaseModules = MODULES.filter((m) => m.phase === phase);
  dom.dependencyTree.innerHTML = '';

  let renderedSpineHeader = false;
  let renderedParallelHeader = false;

  for (const mod of phaseModules) {
    if (phase === 1 && mod.isGocSpine && !renderedSpineHeader) {
      renderedSpineHeader = true;
      const div = document.createElement('div');
      div.className = 'tree-section-divider';
      div.textContent = 'Sequential Prerequisite Gate · GOC Mastery Spine (GOC 0 → GOC 4 · ≥80% Required)';
      dom.dependencyTree.appendChild(div);
    } else if (phase === 1 && mod.group === 'foundation_parallel' && !renderedParallelHeader) {
      renderedParallelHeader = true;
      const div = document.createElement('div');
      div.className = 'tree-section-divider';
      div.textContent = 'High-ROI Independent NCERT Scoring Chapters';
      dom.dependencyTree.appendChild(div);
    }

    const unlock = getModuleUnlockState(mod);
    const modItems = getItemsForModule(mod.name);
    const lessonStats = getModuleLessonStats(mod.id);
    const fadedStats = unlock.fadedStats;
    const bestAcc = appState.mastery[mod.id]?.bestAccuracy;

    const node = document.createElement('article');
    node.setAttribute('role', 'listitem');
    node.id = `module-node-${mod.id}`;
    const classes = ['tree-node'];
    if (mod.isGocSpine) {
      classes.push('is-spine');
      if (mod.spineOrder === 1) classes.push('is-spine-first');
    }
    if (unlock.isMastered) classes.push('is-mastered');
    if (!unlock.unlocked && !unlock.isPreview) classes.push('is-locked');
    node.className = classes.join(' ');

    let statusText = 'Unlocked';
    let statusClass = 'status-unlocked';
    if (unlock.isMastered) {
      statusText = `Mastered · ${bestAcc ?? 100}%`;
      statusClass = 'status-mastered';
    } else if (unlock.isPreview) {
      statusText = 'Previewable';
      statusClass = 'status-preview';
    } else if (!unlock.unlocked) {
      statusText = `Locked · Pass ${unlock.prereqShortCode} (≥80%)`;
      statusClass = '';
    } else if (typeof bestAcc === 'number') {
      statusText = `Best: ${bestAcc}% (Target ≥80%)`;
    } else if (unlock.guidedCleared) {
      statusText = 'Mastery Check Ready';
    }

    let masteryLabel = '';
    if (!unlock.canLaunchFaded) {
      masteryLabel = `🔒 Pass ${unlock.prereqShortCode}`;
    } else if (!unlock.guidedCleared) {
      masteryLabel = `🔒 3. 5-Q Check (${fadedStats.done}/${fadedStats.requiredForMastery} Guided)`;
    } else if (mod.phase === 2) {
      masteryLabel = unlock.isPreview
        ? `3. Preview Drill (${modItems.length}Q)`
        : `3. Module Drill (${modItems.length}Q)`;
    } else {
      masteryLabel = modItems.length >= 5 ? '3. 5-Q Mastery Check' : `3. ${modItems.length}-Q Check`;
    }

    node.innerHTML = `
      <div class="node-top-row">
        <div class="node-title-group">
          <span class="node-step-badge">${unlock.isMastered ? '✓' : mod.shortCode}</span>
          <div>
            <h3 class="node-heading">${mod.name}</h3>
            <p class="node-subtitle">${mod.summary}</p>
          </div>
        </div>
        <span class="node-status-pill ${statusClass}" title="${unlock.prereqName ? `Requires ≥80% in ${unlock.prereqName}` : statusText}">${statusText}</span>
      </div>

      <div class="node-actions-row">
        <div class="node-meta-tags">
          <span>${mod.ncertTag}</span>
          <span>·</span>
          <span>${lessonStats.done}/${lessonStats.total} Lessons · ${fadedStats.done}/${fadedStats.total} Guided · ${modItems.length} Qs</span>
        </div>
        <div class="node-btn-group">
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            id="btn-mc-${mod.id}"
            data-action="lessons"
            data-module-id="${mod.id}"
          >
            1. Lessons (${lessonStats.done}/${lessonStats.total})
          </button>
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            id="btn-faded-${mod.id}"
            data-action="faded"
            data-module-id="${mod.id}"
            ${!unlock.canLaunchFaded ? 'disabled' : ''}
          >
            ${!unlock.canLaunchFaded ? '🔒' : '2.'} Guided L1–L3 (${fadedStats.done}/${fadedStats.total})
          </button>
          <button
            type="button"
            class="btn btn-primary btn-sm"
            id="btn-mastery-${mod.id}"
            data-action="mastery"
            data-module-id="${mod.id}"
            ${!unlock.canLaunchMastery ? 'disabled' : ''}
          >
            ${masteryLabel}
          </button>
          ${
            unlock.canLaunchMastery
              ? `<button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  id="btn-sprint10-${mod.id}"
                  data-action="sprint10"
                  data-module-id="${mod.id}"
                >
                  10-Card Sprint
                </button>`
              : ''
          }
        </div>
      </div>
    `;

    dom.dependencyTree.appendChild(node);
  }
}

// ============================================================================
// View 2: Stage B — Visual Contrasting-Case Lessons
// ============================================================================

function openLessons(moduleId) {
  const mod = MODULE_BY_ID[moduleId];
  if (!mod) return;
  const lessons = LESSONS_BY_MODULE[moduleId] || [];
  if (lessons.length === 0) return;

  activeLessonDeck = { moduleId, lessons, index: 0 };
  renderActiveLesson();
  switchView('microcards');
}

function setLessonMode(mode) {
  const clean = mode === 'revision' ? 'revision' : 'beginner';
  appState.settings.lessonMode = clean;
  saveState(appState);
  renderActiveLesson();
}

function renderActiveLesson() {
  const { moduleId, lessons, index } = activeLessonDeck;
  const mod = MODULE_BY_ID[moduleId];
  const lesson = lessons[index];
  if (!mod || !lesson) return;

  closeGlossaryPopover();

  const isRevision = appState.settings.lessonMode === 'revision';
  const unlock = getModuleUnlockState(mod);
  const isSolved = Boolean(appState.lessonsProgress[lesson.id]);

  // Mode Switch Tabs
  dom.btnModeBeginner.classList.toggle('is-active', !isRevision);
  dom.btnModeBeginner.setAttribute('aria-selected', String(!isRevision));
  dom.btnModeRevision.classList.toggle('is-active', isRevision);
  dom.btnModeRevision.setAttribute('aria-selected', String(isRevision));

  // Headers
  dom.mcCounter.textContent = `Lesson ${index + 1} / ${lessons.length}`;
  dom.mcPhaseLabel.textContent = isRevision
    ? `PHASE ${mod.phase} · FAST REVISION (EXPERTISE REVERSAL MODE)`
    : `PHASE ${mod.phase} · STAGE 1 CONTRASTING-CASE LESSON`;
  dom.mcModuleTitle.textContent = mod.name;
  dom.lessonContrastLabel.innerHTML = formatRichChemHTML(lesson.contrastLabel, 4);
  dom.mcCardTitle.textContent = lesson.title;
  dom.mcSvgStage.innerHTML = CHEMICAL_SVGS[lesson.svgId] || '';

  // Beginner vs Fast Revision blocks
  dom.lessonBeginnerBlock.classList.toggle('is-hidden', isRevision);
  dom.lessonRevisionBlock.classList.toggle('is-hidden', !isRevision);
  dom.lessonSelfcheckBox.classList.toggle('is-hidden', isRevision);

  dom.lessonBeginnerText.innerHTML = formatRichChemHTML(lesson.beginnerText, 10);
  dom.lessonRevisionText.innerHTML = formatRichChemHTML(lesson.revisionText, 8);
  dom.mcCoreRule.innerHTML = formatRichChemHTML(lesson.firstPrinciplesRule, 6);

  dom.mcTrapList.innerHTML = '';
  for (const trap of lesson.traps) {
    const li = document.createElement('li');
    li.innerHTML = formatRichChemHTML(trap, 5);
    dom.mcTrapList.appendChild(li);
  }

  // Render 1-Tap Self-Explanation Micro-Check (Beginner Mode)
  if (!isRevision && lesson.selfCheck) {
    const sc = lesson.selfCheck;
    dom.lessonScStatus.textContent = isSolved
      ? '✓ SELF-EXPLANATION VERIFIED · NEXT LESSON UNLOCKED'
      : '1-TAP SELF-EXPLANATION CHECK · REQUIRED FOR NEXT LESSON';
    dom.lessonScStatus.classList.toggle('is-solved', isSolved);
    dom.lessonScQuestion.innerHTML = formatRichChemHTML(sc.question, 5);
    dom.lessonScOptions.innerHTML = '';

    sc.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `sc-opt-${idx}`;
      btn.className = 'sc-option-btn';
      if (isSolved) {
        btn.disabled = true;
        if (idx === sc.correctIndex) btn.classList.add('is-correct');
      }
      btn.innerHTML = `
        <span class="option-letter">${LETTERS[idx] || idx + 1}</span>
        <span class="option-text">${formatChemHTML(optText)}</span>
      `;
      btn.addEventListener('click', () => handleLessonSelfCheckAttempt(lesson, idx, btn));
      dom.lessonScOptions.appendChild(btn);
    });

    if (isSolved) {
      dom.lessonScFeedback.className = 'selfcheck-feedback is-correct';
      dom.lessonScFeedback.innerHTML = `<strong>Why this works:</strong> ${formatRichChemHTML(sc.explanation, 5)}`;
    } else {
      dom.lessonScFeedback.className = 'selfcheck-feedback is-hidden';
      dom.lessonScFeedback.innerHTML = '';
    }
  }

  // Footer navigation gating
  const isLastLesson = index >= lessons.length - 1;
  dom.btnMcPrev.disabled = index === 0;

  if (isLastLesson) {
    dom.btnMcNext.disabled = true;
    dom.btnMcNext.textContent = isSolved || isRevision ? 'All Lessons Viewed ✓' : 'Complete Check Above';
  } else if (!isRevision && !isSolved) {
    dom.btnMcNext.disabled = true;
    dom.btnMcNext.textContent = 'Answer Check for Next →';
  } else {
    dom.btnMcNext.disabled = false;
    dom.btnMcNext.textContent = 'Next Lesson →';
  }

  // Stage 2 (Guided Practice) & Stage 3 (Mastery Check) buttons
  dom.btnLessonToFaded.disabled = !unlock.canLaunchFaded;
  dom.btnLessonToFaded.textContent = !unlock.canLaunchFaded
    ? `🔒 Pass ${unlock.prereqShortCode} to Unlock Guided`
    : `Stage 2: Guided Practice (${unlock.fadedStats.done}/${unlock.fadedStats.total}) →`;

  dom.btnMcStartMastery.disabled = !unlock.canLaunchMastery;
  dom.btnMcStartMastery.textContent = !unlock.canLaunchFaded
    ? `🔒 Pass ${unlock.prereqShortCode} First`
    : !unlock.guidedCleared
      ? `🔒 Do L1–L3 Guided (${unlock.fadedStats.done}/${unlock.fadedStats.requiredForMastery}) First`
      : mod.phase === 2
        ? 'Stage 3: Module Drill →'
        : 'Stage 3: 5-Q Mastery Check →';
}

function handleLessonSelfCheckAttempt(lesson, chosenIdx, clickedBtn) {
  const sc = lesson.selfCheck;
  if (!sc) return;

  if (chosenIdx === sc.correctIndex) {
    appState.lessonsProgress[lesson.id] = true;
    saveState(appState);
    renderActiveLesson();
  } else {
    clickedBtn.classList.add('is-wrong');
    dom.lessonScFeedback.className = 'selfcheck-feedback is-wrong';
    dom.lessonScFeedback.innerHTML =
      '<strong>Re-check the Structural Contrast:</strong> Compare Case A vs. Case B in the diagram above and tap the physical mechanism that explains <em>why</em>.';
  }
}

// ============================================================================
// View 2B: Stage C — Backward-Faded Worked Examples & Error Analysis
// ============================================================================

function openFadedExamples(moduleId) {
  const mod = MODULE_BY_ID[moduleId];
  if (!mod) return;
  const unlock = getModuleUnlockState(mod);
  if (!unlock.canLaunchFaded) {
    showToast(`Score ≥80% in ${unlock.prereqName} (or use Override Lock in Settings) first.`);
    return;
  }

  const items = FADED_BY_MODULE[moduleId] || [];
  if (items.length === 0) return;

  const firstUnsolved = items.findIndex((item) => !appState.fadedProgress[item.id]);
  const startIdx = firstUnsolved >= 0 ? firstUnsolved : 0;

  activeFadedDeck = { moduleId, items, index: startIdx, suspectedStepNum: null };
  renderActiveFadedExample();
  switchView('faded');
}

function renderActiveFadedExample() {
  const { moduleId, items, index, suspectedStepNum } = activeFadedDeck;
  const mod = MODULE_BY_ID[moduleId];
  const item = items[index];
  if (!mod || !item) return;

  closeGlossaryPopover();

  const isSolved = Boolean(appState.fadedProgress[item.id]);
  const unlock = getModuleUnlockState(mod);

  dom.fadedCounter.textContent = `Guided ${index + 1} / ${items.length}`;
  dom.fadedPhaseLabel.textContent = `PHASE ${mod.phase} · STAGE 2 GUIDED PRACTICE (FADED EXAMPLES & ERROR ANALYSIS)`;
  dom.fadedModuleTitle.textContent = mod.name;

  // Update Triad Level 1 / Level 2 / Level 3 pills
  const triadItems = items.filter((it) => it.triadIndex === item.triadIndex);
  const pillMap = [
    { el: dom.fadedPillL1, lvl: 1, label: 'L1 · Full Worked' },
    { el: dom.fadedPillL2, lvl: 2, label: 'L2 · Faded Step 3' },
    { el: dom.fadedPillL3, lvl: 3, label: 'L3 · Spot the Flaw' }
  ];
  for (const { el, lvl, label } of pillMap) {
    const match = triadItems.find((t) => t.level === lvl);
    const done = match ? Boolean(appState.fadedProgress[match.id]) : false;
    el.classList.toggle('is-active', item.level === lvl);
    el.classList.toggle('is-done', done);
    el.textContent = done ? `✓ ${label}` : label;
  }

  // Level badge & skill title
  dom.fadedLevelBadge.classList.remove('is-l2', 'is-l3');
  if (item.level === 1) {
    dom.fadedLevelBadge.textContent = 'LEVEL 1 · FULL WORKED EXAMPLE (I DO)';
  } else if (item.level === 2) {
    dom.fadedLevelBadge.textContent = 'LEVEL 2 · FADED COMPLETION (WE DO — COMPLETE STEP 3)';
    dom.fadedLevelBadge.classList.add('is-l2');
  } else {
    dom.fadedLevelBadge.textContent = 'LEVEL 3 · SPOT THE FLAW (STUDENT ERROR ANALYSIS)';
    dom.fadedLevelBadge.classList.add('is-l3');
  }
  dom.fadedSkillTitle.textContent = item.skillTitle;

  // Problem & SVG
  dom.fadedProblem.innerHTML = formatRichChemHTML(item.problem, 8);
  dom.fadedSvgStage.innerHTML = CHEMICAL_SVGS[item.svgId] || '';

  // Render 3 Reasoning Steps
  dom.fadedStepsList.innerHTML = '';
  for (const step of item.steps) {
    const stepCard = document.createElement('div');
    const classes = ['faded-step-card'];

    if (item.level === 2 && step.isFaded && !isSolved) {
      classes.push('is-faded-slot');
      stepCard.className = classes.join(' ');
      stepCard.innerHTML = `
        <div class="faded-step-top">
          <span class="faded-step-title">${formatChemHTML(step.title)} — YOUR TURN</span>
        </div>
        <p class="faded-step-text">[ Step 3 Faded — Select the logical conclusion below to complete the GOC reasoning chain ]</p>
      `;
    } else if (item.level === 2 && step.isFaded && isSolved) {
      classes.push('is-faded-solved');
      stepCard.className = classes.join(' ');
      stepCard.innerHTML = `
        <div class="faded-step-top">
          <span class="faded-step-title">✓ ${formatChemHTML(step.title)}</span>
        </div>
        <p class="faded-step-text">${formatRichChemHTML(step.text, 5)}</p>
      `;
    } else if (item.level === 3) {
      const isFlawed = isSolved && step.num === item.flawedStepNum;
      const isSuspected = !isSolved && suspectedStepNum === step.num;
      if (isFlawed) classes.push('is-flawed-step');
      if (!isSolved) classes.push('is-clickable-flaw');
      if (isSuspected) classes.push('is-suspected-flaw');

      stepCard.className = classes.join(' ');
      stepCard.dataset.stepNum = String(step.num);

      const pillHTML = isFlawed
        ? `<span class="step-flaw-pill is-flaw-confirmed">FLAW IN STEP ${step.num}</span>`
        : !isSolved
          ? `<span class="step-flaw-pill">${isSuspected ? `Step ${step.num} Flagged — Confirm Why Below` : 'Tap step to flag flaw'}</span>`
          : '';

      stepCard.innerHTML = `
        <div class="faded-step-top">
          <span class="faded-step-title">${formatChemHTML(step.title)}</span>
          ${pillHTML}
        </div>
        <p class="faded-step-text">${formatRichChemHTML(step.text, 5)}</p>
      `;

      if (!isSolved) {
        stepCard.addEventListener('click', (e) => {
          if (e.target.closest('.chem-term')) return;
          activeFadedDeck.suspectedStepNum = step.num;
          renderActiveFadedExample();
        });
      }
    } else {
      stepCard.className = classes.join(' ');
      stepCard.innerHTML = `
        <div class="faded-step-top">
          <span class="faded-step-title">${formatChemHTML(step.title)}</span>
        </div>
        <p class="faded-step-text">${formatRichChemHTML(step.text, 5)}</p>
      `;
    }

    dom.fadedStepsList.appendChild(stepCard);
  }

  // Render Check Prompt & Options
  dom.fadedCheckTag.classList.toggle('is-solved', isSolved);
  if (isSolved) {
    dom.fadedCheckTag.textContent = '✓ GUIDED STEP COMPLETED';
  } else if (item.level === 1) {
    dom.fadedCheckTag.textContent = 'LEVEL 1 SELF-EXPLANATION · VERIFY WHY THIS MECHANISM WINS';
  } else if (item.level === 2) {
    dom.fadedCheckTag.textContent = 'LEVEL 2 FADED STEP · CHOOSE STEP 3 CONCLUSION';
  } else {
    dom.fadedCheckTag.textContent = 'LEVEL 3 ERROR ANALYSIS · CLICK WHICH STEP HAS THE FLAW & WHY';
  }

  dom.fadedCheckPrompt.innerHTML = formatRichChemHTML(item.checkPrompt, 5);
  dom.fadedCheckOptions.innerHTML = '';

  item.options.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = `faded-opt-${idx}`;
    btn.className = 'sc-option-btn';
    if (isSolved) {
      btn.disabled = true;
      if (idx === item.correctIndex) btn.classList.add('is-correct');
    } else if (
      item.level === 3 &&
      suspectedStepNum &&
      optText.includes(`Step ${suspectedStepNum}`)
    ) {
      btn.classList.add('is-nudged');
    }

    btn.innerHTML = `
      <span class="option-letter">${LETTERS[idx] || idx + 1}</span>
      <span class="option-text">${formatChemHTML(optText)}</span>
    `;
    btn.addEventListener('click', () => handleFadedAttempt(item, idx, btn));
    dom.fadedCheckOptions.appendChild(btn);
  });

  if (isSolved) {
    dom.fadedFeedback.className = 'selfcheck-feedback is-correct';
    dom.fadedFeedback.innerHTML = `<strong>Verified Reasoning:</strong> ${formatRichChemHTML(item.explanation, 5)}`;
  } else {
    dom.fadedFeedback.className = 'selfcheck-feedback is-hidden';
    dom.fadedFeedback.innerHTML = '';
  }

  // Footer navigation & Mastery Check Unlock
  const isLast = index >= items.length - 1;
  dom.btnFadedPrev.disabled = index === 0;
  if (isLast) {
    dom.btnFadedNext.disabled = true;
    dom.btnFadedNext.textContent = isSolved ? 'All Guided Levels Done ✓' : 'Solve Step Above';
  } else if (!isSolved) {
    dom.btnFadedNext.disabled = true;
    dom.btnFadedNext.textContent = 'Solve to Unlock Next Level →';
  } else {
    dom.btnFadedNext.disabled = false;
    dom.btnFadedNext.textContent = 'Next Level →';
  }

  dom.btnFadedStartMastery.disabled = !unlock.canLaunchMastery;
  dom.btnFadedStartMastery.textContent = unlock.canLaunchMastery
    ? mod.phase === 2
      ? 'Stage 3: Launch Module Drill →'
      : 'Stage 3: Launch 5-Q Mastery Check →'
    : `Complete L1→L2→L3 (${unlock.fadedStats.done}/${unlock.fadedStats.requiredForMastery}) to Unlock Mastery Check`;
}

function handleFadedAttempt(item, chosenIdx, clickedBtn) {
  if (chosenIdx === item.correctIndex) {
    const prevMasteryReady = getModuleUnlockState(MODULE_BY_ID[item.moduleId]).canLaunchMastery;
    appState.fadedProgress[item.id] = true;
    activeFadedDeck.suspectedStepNum = null;
    saveState(appState);
    renderActiveFadedExample();
    const nowMasteryReady = getModuleUnlockState(MODULE_BY_ID[item.moduleId]).canLaunchMastery;
    if (!prevMasteryReady && nowMasteryReady) {
      showToast('Guided Triad Complete! 5-Q Mastery Check is now unlocked.');
    }
  } else {
    clickedBtn.classList.add('is-wrong');
    dom.fadedFeedback.className = 'selfcheck-feedback is-wrong';
    dom.fadedFeedback.innerHTML =
      item.level === 3
        ? '<strong>Look closer at the Student Steps:</strong> Check orbital hybridization, formal charge valence count, or GOC priority (Resonance > Hyperconjugation > Inductive) to pinpoint the exact root error.'
        : '<strong>Re-apply the GOC Checklist:</strong> Trace (1) electron source/sink → (2) priority order → (3) charge delocalization and try again.';
  }
}

// ============================================================================
// Launching Sprints & Handling Completion
// ============================================================================

function launchModuleMastery(moduleId) {
  const mod = MODULE_BY_ID[moduleId];
  if (!mod) return;
  const unlock = getModuleUnlockState(mod);
  if (!unlock.canLaunchFaded) {
    showToast(`Score ≥80% in ${unlock.prereqName} (or use Override Lock in Settings) first.`);
    return;
  }
  if (!unlock.canLaunchMastery) {
    showToast(
      `Complete 1 Guided Practice triad (L1→L2→L3) in ${mod.shortCode} first to unlock its Mastery Check.`
    );
    openFadedExamples(moduleId);
    return;
  }

  const count = mod.phase === 1 ? 5 : Math.min(5, getItemsForModule(mod.name).length);
  const deck = buildModuleDeck(mod, count);
  switchView('sprint');
  sprintController.start({
    mode: 'mastery',
    title: `${mod.name} · ${mod.phase === 1 ? '5-Q Mastery Check' : 'Reaction Drill'}`,
    moduleId: mod.id,
    items: deck,
    state: appState,
    onStateChange: refreshBadges,
    onFinish: showSprintCompletion,
    onExit: () => {
      renderDependencyTree();
      switchView('tree');
    }
  });
}

function launchModule10Sprint(moduleId) {
  const mod = MODULE_BY_ID[moduleId];
  if (!mod) return;
  const unlock = getModuleUnlockState(mod);
  if (!unlock.canLaunchMastery) return;

  const deck = buildModuleDeck(mod, 10);
  switchView('sprint');
  sprintController.start({
    mode: 'module_sprint',
    title: `${mod.name} · 10-Card Finite Sprint`,
    moduleId: mod.id,
    items: deck,
    state: appState,
    onStateChange: refreshBadges,
    onFinish: showSprintCompletion,
    onExit: () => {
      renderDependencyTree();
      switchView('tree');
    }
  });
}

function launchDailyReview() {
  const { items, isEarlyReview } = buildDailyReviewDeck(CURRICULUM_ITEMS, appState, 10);
  if (items.length === 0) {
    showToast('No items available for review yet.');
    return;
  }
  if (isEarlyReview) {
    showToast('0 overdue items — running proactive Trap & Foundation SM-2 review.');
  }
  switchView('sprint');
  sprintController.start({
    mode: 'daily_review',
    title: 'Daily SM-2 Spaced Repetition Sprint',
    items,
    state: appState,
    onStateChange: refreshBadges,
    onFinish: showSprintCompletion,
    onExit: () => {
      renderDependencyTree();
      switchView('tree');
    }
  });
}

function launchDiscriminator() {
  const deck = buildDiscriminatorDeck(CURRICULUM_ITEMS, appState, 10);
  switchView('sprint');
  sprintController.start({
    mode: 'discriminator',
    title: '⚡ Reagent & Trap Discriminator (10Q · 45s/Q)',
    items: deck,
    state: appState,
    onStateChange: refreshBadges,
    onFinish: showSprintCompletion,
    onExit: () => {
      renderDependencyTree();
      switchView('tree');
    }
  });
}

function launchVaultDrill() {
  const activeIds = new Set(getActiveCaughtTrapIds());
  let deck = CURRICULUM_ITEMS.filter((i) => activeIds.has(i.id));
  if (deck.length === 0) {
    deck = CURRICULUM_ITEMS.filter((i) => i.isTrap).slice(0, 10);
    showToast('Vault is clean — drilling 10 curated JEE Main reference traps.');
  } else {
    deck = deck.slice(0, 10);
  }

  switchView('sprint');
  sprintController.start({
    mode: 'vault_drill',
    title: 'Trap & Exception Vault Hypercorrection Drill',
    items: deck,
    state: appState,
    onStateChange: refreshBadges,
    onFinish: showSprintCompletion,
    onExit: () => {
      renderTrapVault();
      switchView('vault');
    }
  });
}

function showSprintCompletion(summary) {
  lastCompletedSprint = summary;
  refreshBadges();

  dom.completeEyebrow.textContent = summary.hitTimeCap
    ? '15-MINUTE FINITE SPRINT CAP REACHED'
    : 'FINITE SPRINT BOUNDARY REACHED';
  dom.completeHeadline.textContent = 'Sprint Done — Close & Switch to PYQs';
  dom.statAccuracy.textContent = `${summary.accuracy}% (${summary.firstPassCorrect}/${summary.initialCount})`;
  dom.statTrapsCaught.textContent = String(summary.confidentWrongsCaught.length);

  // Determine Gate / Mode result label
  if (summary.mode === 'mastery' && summary.moduleId) {
    const mod = MODULE_BY_ID[summary.moduleId];
    const passed = summary.accuracy >= 80;
    dom.statGateResult.textContent = passed ? 'Mastered (≥80%)' : 'Below 80% Gate';

    if (passed) {
      const nextLockedMod = MODULES.find((m) => m.prerequisiteId === summary.moduleId);
      dom.completeUnlockBanner.classList.remove('is-hidden');
      dom.completeUnlockBanner.textContent = nextLockedMod
        ? `Prerequisite Gate Cleared (${summary.accuracy}%) → Unlocked "${nextLockedMod.name}"!`
        : `Mastery Verified (${summary.accuracy}%) on "${mod?.name}".`;
      dom.btnCompleteRetry.classList.add('is-hidden');
    } else {
      dom.completeUnlockBanner.classList.add('is-hidden');
      dom.btnCompleteRetry.classList.remove('is-hidden');
    }
  } else {
    dom.statGateResult.textContent =
      summary.mode === 'discriminator' ? '45s Drill Done' : 'SM-2 Updated';
    dom.completeUnlockBanner.classList.add('is-hidden');
    dom.btnCompleteRetry.classList.add('is-hidden');
  }

  // Confident-Wrong summary list
  if (summary.confidentWrongsCaught.length > 0) {
    dom.completeTrapsWrap.classList.remove('is-hidden');
    dom.btnCompleteVault.classList.remove('is-hidden');
    dom.completeTrapsList.innerHTML = '';
    for (const item of summary.confidentWrongsCaught) {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${item.module}:</strong> ${formatChemHTML(item.ncertTag)} — scheduled for 1-day review.`;
      dom.completeTrapsList.appendChild(li);
    }
  } else {
    dom.completeTrapsWrap.classList.add('is-hidden');
    dom.btnCompleteVault.classList.add('is-hidden');
  }

  switchView('complete');
}

// ============================================================================
// View 5: Trap & Exception Vault
// ============================================================================

function renderTrapVault() {
  refreshBadges();
  const caughtIds = getActiveCaughtTrapIds();
  const allTraps = CURRICULUM_ITEMS.filter((i) => i.isTrap);

  dom.vaultMineCount.textContent = String(caughtIds.length);
  dom.vaultAllCount.textContent = String(allTraps.length);

  dom.vaultTabMine.classList.toggle('is-active', vaultFilter === 'mine');
  dom.vaultTabAll.classList.toggle('is-active', vaultFilter === 'all');

  const listToRender =
    vaultFilter === 'mine'
      ? CURRICULUM_ITEMS.filter((i) => caughtIds.includes(i.id))
      : allTraps;

  dom.vaultList.innerHTML = '';

  if (listToRender.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'vault-empty';
    empty.innerHTML =
      'No personal Confident-Wrong traps caught yet. When you answer any question with <strong>Certain + Wrong</strong>, it automatically logs here for 1-day hypercorrection review. Switch to <strong>All Reference JEE Traps</strong> above to browse curated exam traps.';
    dom.vaultList.appendChild(empty);
    return;
  }

  for (const item of listToRender) {
    const trapRec = appState.trapVault[item.id];
    const sm2Rec = appState.sm2[item.id];
    const isPersonal = Boolean(trapRec && !trapRec.resolved);

    const card = document.createElement('article');
    card.className = `vault-item ${isPersonal ? 'is-confident-trap' : ''}`;
    card.id = `vault-item-${item.id}`;

    const dueLabel = sm2Rec
      ? `Next SM-2 Review: ${sm2Rec.intervalDays <= 1 ? '1d (High Priority)' : `${sm2Rec.intervalDays}d`}`
      : 'Unscheduled';

    card.innerHTML = `
      <div class="vault-item-top">
        <div class="vault-badge-row">
          <span class="q-module-chip">${item.module}</span>
          ${
            isPersonal
              ? `<span class="q-trap-chip">Confident Wrong ×${trapRec.confidentWrongCount || 1} · ${dueLabel}</span>`
              : `<span class="q-type-chip">${item.ncertTag}</span>`
          }
        </div>
        ${
          isPersonal
            ? `<button type="button" class="btn btn-ghost btn-sm" data-resolve-trap="${item.id}">Mark Resolved</button>`
            : ''
        }
      </div>
      <p class="vault-prompt">${formatRichChemHTML(item.prompt, 6)}</p>
      <div class="svg-stage q-svg-stage">${CHEMICAL_SVGS[item.svgId] || ''}</div>
      <p class="vault-answer-line">Verified Answer: ${formatChemHTML(item.options[item.correctIndex])}</p>
      <p class="vault-solution">${formatRichChemHTML(item.solution, 6)}</p>
    `;
    dom.vaultList.appendChild(card);
  }
}

// ============================================================================
// Settings, Backup Export/Import & PWA Registration
// ============================================================================

function showBackupStatus(message, isError = false) {
  dom.backupStatusMsg.textContent = message;
  dom.backupStatusMsg.classList.remove('is-hidden');
  dom.backupStatusMsg.classList.toggle('is-error', isError);
}

function openSettingsModal() {
  closeGlossaryPopover();
  dom.settingOverrideLock.checked = Boolean(appState.settings.overrideLock);
  dom.backupStatusMsg.classList.add('is-hidden');
  resetConfirmArmed = false;
  dom.btnResetProgress.textContent = 'Reset Data';
  dom.modalSettings.classList.remove('is-hidden');
}

function closeSettingsModal() {
  dom.modalSettings.classList.add('is-hidden');
}

function bindAppEvents() {
  // Delegated Stage A Tap-to-Decode Glossary handlers
  document.addEventListener('click', (e) => {
    const termEl = e.target.closest('.chem-term');
    if (termEl) {
      e.preventDefault();
      e.stopPropagation();
      openGlossaryPopover(termEl.dataset.termId, termEl);
      return;
    }

    if (
      dom.glossaryPopover &&
      !dom.glossaryPopover.classList.contains('is-hidden') &&
      !e.target.closest('#glossary-popover')
    ) {
      closeGlossaryPopover();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dom.glossaryPopover.classList.contains('is-hidden')) {
      e.stopPropagation();
      closeGlossaryPopover();
      return;
    }

    const termEl = e.target?.closest?.('.chem-term');
    if (termEl && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      e.stopPropagation();
      openGlossaryPopover(termEl.dataset.termId, termEl);
    }
  });

  dom.btnCloseGlossary.addEventListener('click', () => closeGlossaryPopover());
  window.addEventListener('resize', () => {
    if (activeGlossaryAnchor && !dom.glossaryPopover.classList.contains('is-hidden')) {
      positionGlossaryPopover(activeGlossaryAnchor);
    }
  });

  dom.btnBrandHome.addEventListener('click', () => {
    sprintController.stopTimers();
    renderDependencyTree();
    switchView('tree');
  });

  // Top-level Phase 1 / Phase 2 toggle
  const setPhase = (phaseNum) => {
    appState.settings.activePhase = phaseNum;
    saveState(appState);
    sprintController.stopTimers();
    renderDependencyTree();
    switchView('tree');
  };
  dom.btnPhase1.addEventListener('click', () => setPhase(1));
  dom.btnPhase2.addEventListener('click', () => setPhase(2));

  // Mode navigation bar
  dom.navTree.addEventListener('click', () => {
    sprintController.stopTimers();
    renderDependencyTree();
    switchView('tree');
  });
  dom.navReview.addEventListener('click', () => launchDailyReview());
  dom.navDiscriminator.addEventListener('click', () => launchDiscriminator());
  dom.navVault.addEventListener('click', () => {
    sprintController.stopTimers();
    renderTrapVault();
    switchView('vault');
  });
  dom.navLab?.addEventListener('click', () => {
    sprintController.stopTimers();
    switchView('lab');
  });

  // Quick strip inside Dependency Tree
  dom.btnQuickReview.addEventListener('click', () => launchDailyReview());
  dom.btnQuickDiscriminator.addEventListener('click', () => launchDiscriminator());

  // Delegated clicks inside Dependency Tree
  dom.dependencyTree.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, moduleId } = btn.dataset;
    if (action === 'lessons' || action === 'microcards') openLessons(moduleId);
    else if (action === 'faded') openFadedExamples(moduleId);
    else if (action === 'mastery') launchModuleMastery(moduleId);
    else if (action === 'sprint10') launchModule10Sprint(moduleId);
  });

  // Stage B: Contrasting-Case Lesson controls
  dom.btnMcBack.addEventListener('click', () => {
    renderDependencyTree();
    switchView('tree');
  });
  dom.btnModeBeginner.addEventListener('click', () => setLessonMode('beginner'));
  dom.btnModeRevision.addEventListener('click', () => setLessonMode('revision'));
  dom.btnMcPrev.addEventListener('click', () => {
    if (activeLessonDeck.index > 0) {
      activeLessonDeck.index -= 1;
      renderActiveLesson();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  dom.btnMcNext.addEventListener('click', () => {
    if (activeLessonDeck.index < activeLessonDeck.lessons.length - 1) {
      activeLessonDeck.index += 1;
      renderActiveLesson();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  dom.btnLessonToFaded.addEventListener('click', () => {
    if (activeLessonDeck.moduleId) {
      openFadedExamples(activeLessonDeck.moduleId);
    }
  });
  dom.btnMcStartMastery.addEventListener('click', () => {
    if (activeLessonDeck.moduleId) {
      launchModuleMastery(activeLessonDeck.moduleId);
    }
  });

  // Stage C: Backward-Faded Worked Examples controls
  dom.btnFadedBack.addEventListener('click', () => {
    renderDependencyTree();
    switchView('tree');
  });
  dom.btnFadedPrev.addEventListener('click', () => {
    if (activeFadedDeck.index > 0) {
      activeFadedDeck.index -= 1;
      activeFadedDeck.suspectedStepNum = null;
      renderActiveFadedExample();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  dom.btnFadedNext.addEventListener('click', () => {
    if (activeFadedDeck.index < activeFadedDeck.items.length - 1) {
      activeFadedDeck.index += 1;
      activeFadedDeck.suspectedStepNum = null;
      renderActiveFadedExample();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  dom.btnFadedStartMastery.addEventListener('click', () => {
    if (activeFadedDeck.moduleId) {
      launchModuleMastery(activeFadedDeck.moduleId);
    }
  });

  // Sprint completion buttons
  dom.btnCompleteTree.addEventListener('click', () => {
    renderDependencyTree();
    switchView('tree');
  });
  dom.btnCompleteVault.addEventListener('click', () => {
    vaultFilter = 'mine';
    renderTrapVault();
    switchView('vault');
  });
  dom.btnCompleteRetry.addEventListener('click', () => {
    if (lastCompletedSprint?.moduleId) {
      launchModuleMastery(lastCompletedSprint.moduleId);
    }
  });

  // Trap Vault controls
  dom.vaultTabMine.addEventListener('click', () => {
    vaultFilter = 'mine';
    renderTrapVault();
  });
  dom.vaultTabAll.addEventListener('click', () => {
    vaultFilter = 'all';
    renderTrapVault();
  });
  dom.btnDrillVault.addEventListener('click', () => launchVaultDrill());
  dom.vaultList.addEventListener('click', (e) => {
    if (e.target.closest('.chem-term')) return;
    const btn = e.target.closest('button[data-resolve-trap]');
    if (!btn) return;
    const itemId = btn.dataset.resolveTrap;
    if (appState.trapVault[itemId]) {
      appState.trapVault[itemId].resolved = true;
      saveState(appState);
      renderTrapVault();
      showToast('Trap marked resolved.');
    }
  });

  // Theme toggles
  const toggleTheme = () => {
    appState.settings.theme = appState.settings.theme === 'dark' ? 'light' : 'dark';
    saveState(appState);
    applyTheme(appState.settings.theme);
  };
  dom.btnThemeToggle.addEventListener('click', toggleTheme);
  dom.settingThemeBtn.addEventListener('click', toggleTheme);

  // Settings Modal
  dom.btnOpenSettings.addEventListener('click', openSettingsModal);
  dom.btnCloseSettings.addEventListener('click', closeSettingsModal);
  dom.modalSettings.addEventListener('click', (e) => {
    if (e.target === dom.modalSettings) closeSettingsModal();
  });

  dom.settingOverrideLock.addEventListener('change', () => {
    appState.settings.overrideLock = dom.settingOverrideLock.checked;
    saveState(appState);
    renderDependencyTree();
    if (activeView === 'microcards') renderActiveLesson();
    if (activeView === 'faded') renderActiveFadedExample();
    showToast(
      appState.settings.overrideLock
        ? 'Override Lock enabled — all curriculum gates unlocked.'
        : 'Override Lock disabled — sequential GOC gates active.'
    );
  });

  // JSON Export / Import Backup
  dom.btnExportJson.addEventListener('click', () => {
    const payload = downloadBackupFile(appState);
    dom.textareaJsonSync.value = payload;
    showBackupStatus('Exported orgocore_jee_v1 JSON backup file.');
  });

  dom.inputImportJson.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = importBackupFromJson(text);
      if (!res.ok) {
        showBackupStatus(res.error, true);
      } else {
        appState = res.state;
        applyTheme(appState.settings.theme);
        dom.settingOverrideLock.checked = Boolean(appState.settings.overrideLock);
        renderDependencyTree();
        if (activeView === 'microcards') renderActiveLesson();
        if (activeView === 'faded') renderActiveFadedExample();
        if (activeView === 'vault') renderTrapVault();
        showBackupStatus('Backup restored cleanly into orgocore_jee_v1.');
        showToast('Backup restored!');
      }
    } catch (err) {
      showBackupStatus(`Could not read file: ${err.message}`, true);
    } finally {
      dom.inputImportJson.value = '';
    }
  });

  dom.btnToggleRawJson.addEventListener('click', () => {
    const willOpen = dom.rawJsonDrawer.classList.contains('is-hidden');
    dom.rawJsonDrawer.classList.toggle('is-hidden');
    if (willOpen) {
      dom.textareaJsonSync.value = serializeBackup(appState);
    }
  });

  dom.btnCopyRawJson.addEventListener('click', async () => {
    const json = serializeBackup(appState);
    dom.textareaJsonSync.value = json;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(json);
        showBackupStatus('Copied current orgocore_jee_v1 JSON to clipboard.');
      } else {
        showBackupStatus('Loaded current JSON into text box — select & copy.');
      }
    } catch {
      showBackupStatus('Loaded current JSON into text box — select & copy.');
    }
  });

  dom.btnApplyRawJson.addEventListener('click', () => {
    const res = importBackupFromJson(dom.textareaJsonSync.value);
    if (!res.ok) {
      showBackupStatus(res.error, true);
      return;
    }
    appState = res.state;
    applyTheme(appState.settings.theme);
    dom.settingOverrideLock.checked = Boolean(appState.settings.overrideLock);
    renderDependencyTree();
    if (activeView === 'microcards') renderActiveLesson();
    if (activeView === 'faded') renderActiveFadedExample();
    if (activeView === 'vault') renderTrapVault();
    showBackupStatus('Restored state from pasted JSON payload.');
    showToast('Backup restored!');
  });

  dom.btnResetProgress.addEventListener('click', () => {
    if (!resetConfirmArmed) {
      resetConfirmArmed = true;
      dom.btnResetProgress.textContent = 'Tap Again to Confirm Reset';
      return;
    }
    appState = resetAllProgress(appState.settings.theme);
    resetConfirmArmed = false;
    dom.btnResetProgress.textContent = 'Reset Data';
    dom.settingOverrideLock.checked = false;
    renderDependencyTree();
    if (activeView === 'microcards') renderActiveLesson();
    if (activeView === 'faded') renderActiveFadedExample();
    if (activeView === 'vault') renderTrapVault();
    showBackupStatus('All local lessons, guided steps, mastery, SM-2, and Trap Vault records cleared.');
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('OrgoCore JEE Service Worker registration skipped:', err);
      });
    });
  }
}

// ============================================================================
// Bootstrap
// ============================================================================
applyTheme(appState.settings.theme);
bindAppEvents();
renderDependencyTree();
switchView('tree');
registerServiceWorker();
