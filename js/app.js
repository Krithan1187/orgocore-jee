import { MODULES, MODULE_BY_ID } from '../data/modules.js';
import { CHEMICAL_SVGS } from '../data/svgs.js';
import { MICRO_CARDS } from '../data/microcards.js';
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
import { SprintController, formatChemHTML } from './sprint.js';

let appState = loadState();
let activeView = 'tree'; // 'tree' | 'microcards' | 'sprint' | 'complete' | 'vault'
let vaultFilter = 'mine'; // 'mine' | 'all'
let activeMicroDeck = { moduleId: null, cards: [], index: 0 };
let lastCompletedSprint = null;
let resetConfirmArmed = false;
let toastTimer = null;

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
  badgeDueCount: document.getElementById('badge-due-count'),
  badgeVaultCount: document.getElementById('badge-vault-count'),

  viewTree: document.getElementById('view-tree'),
  viewMicrocards: document.getElementById('view-microcards'),
  viewSprint: document.getElementById('view-sprint'),
  viewComplete: document.getElementById('view-complete'),
  viewVault: document.getElementById('view-vault'),

  // Tree view
  phaseEyebrow: document.getElementById('phase-eyebrow'),
  phaseHeading: document.getElementById('phase-heading'),
  gocSpinePill: document.getElementById('goc-spine-pill'),
  phaseDescription: document.getElementById('phase-description'),
  quickDueLabel: document.getElementById('quick-due-label'),
  btnQuickReview: document.getElementById('btn-quick-review'),
  btnQuickDiscriminator: document.getElementById('btn-quick-discriminator'),
  dependencyTree: document.getElementById('dependency-tree'),

  // Micro-cards view
  btnMcBack: document.getElementById('btn-mc-back'),
  mcCounter: document.getElementById('mc-counter'),
  mcPhaseLabel: document.getElementById('mc-phase-label'),
  mcModuleTitle: document.getElementById('mc-module-title'),
  mcCardTitle: document.getElementById('mc-card-title'),
  mcCoreRule: document.getElementById('mc-core-rule'),
  mcSvgStage: document.getElementById('mc-svg-stage'),
  mcTrapList: document.getElementById('mc-trap-list'),
  btnMcPrev: document.getElementById('btn-mc-prev'),
  btnMcNext: document.getElementById('btn-mc-next'),
  btnMcStartMastery: document.getElementById('btn-mc-start-mastery'),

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
// Prerequisite Gate & Deck Helpers
// ============================================================================

function getModuleUnlockState(mod) {
  const masteredRecord = appState.mastery[mod.id];
  const isMastered = Boolean(masteredRecord?.mastered);

  if (appState.settings.overrideLock) {
    return {
      unlocked: true,
      isMastered,
      isPreview: false,
      prereqName: null
    };
  }

  if (!mod.prerequisiteId) {
    return {
      unlocked: true,
      isMastered,
      isPreview: false,
      prereqName: null
    };
  }

  const prereqMod = MODULE_BY_ID[mod.prerequisiteId];
  const prereqMastered = Boolean(appState.mastery[mod.prerequisiteId]?.mastered);

  if (mod.phase === 1) {
    return {
      unlocked: prereqMastered,
      isMastered,
      isPreview: false,
      prereqName: prereqMod?.name || 'previous GOC gate',
      prereqShortCode: prereqMod?.shortCode || 'Prev Gate'
    };
  }

  // Phase 2: Previewable anytime; full mastery unlock once Phase 1 GOC spine is mastered
  return {
    unlocked: prereqMastered,
    isMastered,
    isPreview: !prereqMastered,
    prereqName: 'Phase 1 GOC Spine (GOC 4: Aromaticity)',
    prereqShortCode: 'GOC 4'
  };
}

function getItemsForModule(moduleName) {
  return CURRICULUM_ITEMS.filter((i) => i.module === moduleName);
}

function buildModuleDeck(mod, targetCount) {
  const direct = [...getItemsForModule(mod.name)];
  // Prioritize unmastered or due items first while remaining deterministic enough
  direct.sort((a, b) => {
    const aTrap = appState.trapVault[a.id] ? 1 : 0;
    const bTrap = appState.trapVault[b.id] ? 1 : 0;
    if (aTrap !== bTrap) return bTrap - aTrap;
    const aSeen = appState.sm2[a.id] ? 1 : 0;
    const bSeen = appState.sm2[b.id] ? 1 : 0;
    return aSeen - bSeen;
  });

  if (direct.length >= targetCount || targetCount <= 5) {
    return direct.slice(0, targetCount);
  }

  // For a 10-card finite sprint on a module with 5–8 items, interleave reinforcement items from unlocked same-phase modules
  const used = new Set(direct.map((i) => i.id));
  const extras = CURRICULUM_ITEMS.filter((item) => {
    if (used.has(item.id) || item.phase !== mod.phase) return false;
    const ownerMod = MODULES.find((m) => m.name === item.module);
    return ownerMod ? getModuleUnlockState(ownerMod).unlocked || ownerMod.phase === 2 : false;
  });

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
  dom.viewTree.classList.toggle('is-hidden', viewName !== 'tree');
  dom.viewMicrocards.classList.toggle('is-hidden', viewName !== 'microcards');
  dom.viewSprint.classList.toggle('is-hidden', viewName !== 'sprint');
  dom.viewComplete.classList.toggle('is-hidden', viewName !== 'complete');
  dom.viewVault.classList.toggle('is-hidden', viewName !== 'vault');

  dom.navTree.classList.toggle('is-active', viewName === 'tree' || viewName === 'microcards');
  dom.navReview.classList.toggle(
    'is-active',
    viewName === 'sprint' && sprintController.session?.mode === 'daily_review'
  );
  dom.navDiscriminator.classList.toggle(
    'is-active',
    viewName === 'sprint' && sprintController.session?.mode === 'discriminator'
  );
  dom.navVault.classList.toggle('is-active', viewName === 'vault');

  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ============================================================================
// Render View 1: Vertical Dependency Tree
// ============================================================================

function renderDependencyTree() {
  const phase = appState.settings.activePhase;
  dom.btnPhase1.classList.toggle('is-active', phase === 1);
  dom.btnPhase1.setAttribute('aria-selected', String(phase === 1));
  dom.btnPhase2.classList.toggle('is-active', phase === 2);
  dom.btnPhase2.setAttribute('aria-selected', String(phase === 2));

  if (phase === 1) {
    dom.phaseEyebrow.textContent = 'PHASE 1 · FOUNDATION SPRINT (DEFAULT ACTIVE)';
    dom.phaseHeading.textContent = 'High-ROI JEE Main Foundation Dependency Tree';
    dom.phaseDescription.textContent =
      'Master physical electron flow before memorizing reactions. Score ≥80% (4/5) on each sequential GOC mastery check to unlock the next dependency gate.';
  } else {
    const gocDone = Boolean(appState.mastery['p1-goc-arom']?.mastered) || appState.settings.overrideLock;
    dom.phaseEyebrow.textContent = gocDone
      ? 'PHASE 2 · REACTION ENGINE (UNLOCKED)'
      : 'PHASE 2 · REACTION ENGINE (PREVIEW MODE)';
    dom.phaseHeading.textContent = 'Functional Group & Named Reaction Engine';
    dom.phaseDescription.textContent = gocDone
      ? 'Your GOC foundation is unlocked. Drill reagent chemoselectivity, ambident attack, and stereochemical mechanisms.'
      : 'Preview Mode active: study all Electron-Flow Micro-Cards and run starter preview drills now, or finish the Phase 1 GOC Spine (or toggle Override Lock in Settings) for full mastery tracking.';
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
      div.textContent = 'Sequential Prerequisite Gate · GOC Mastery Spine (≥80% Required)';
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
    const modCards = MICRO_CARDS.filter((c) => c.moduleId === mod.id);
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
    }

    const sprintLocked = !unlock.unlocked && !unlock.isPreview;
    const primarySprintLabel =
      mod.phase === 2
        ? unlock.isPreview
          ? `Preview Drill (${modItems.length}Q)`
          : `Module Drill (${modItems.length}Q)`
        : modItems.length >= 5
          ? '5-Q Mastery Check'
          : `${modItems.length}-Q Check`;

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
          <span>${modCards.length} Micro-Card${modCards.length === 1 ? '' : 's'} · ${modItems.length} Qs</span>
        </div>
        <div class="node-btn-group">
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            id="btn-mc-${mod.id}"
            data-action="microcards"
            data-module-id="${mod.id}"
          >
            Electron-Flow Cards (${modCards.length})
          </button>
          <button
            type="button"
            class="btn btn-primary btn-sm"
            id="btn-mastery-${mod.id}"
            data-action="mastery"
            data-module-id="${mod.id}"
            ${sprintLocked ? 'disabled' : ''}
          >
            ${sprintLocked ? '🔒 Gate Locked' : primarySprintLabel}
          </button>
          ${
            !sprintLocked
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
// View 2: Electron-Flow First Micro-Cards
// ============================================================================

function openMicroCards(moduleId) {
  const mod = MODULE_BY_ID[moduleId];
  if (!mod) return;
  const cards = MICRO_CARDS.filter((c) => c.moduleId === moduleId);
  if (cards.length === 0) return;

  activeMicroDeck = { moduleId, cards, index: 0 };
  renderActiveMicroCard();
  switchView('microcards');
}

function renderActiveMicroCard() {
  const { moduleId, cards, index } = activeMicroDeck;
  const mod = MODULE_BY_ID[moduleId];
  const card = cards[index];
  if (!mod || !card) return;

  const unlock = getModuleUnlockState(mod);
  const sprintLocked = !unlock.unlocked && !unlock.isPreview;

  dom.mcCounter.textContent = `Card ${index + 1} / ${cards.length}`;
  dom.mcPhaseLabel.textContent = `PHASE ${mod.phase} · ELECTRON-FLOW FIRST MICRO-CARD`;
  dom.mcModuleTitle.textContent = mod.name;
  dom.mcCardTitle.textContent = card.title;
  dom.mcCoreRule.innerHTML = formatChemHTML(card.coreRule);
  dom.mcSvgStage.innerHTML = CHEMICAL_SVGS[card.svgId] || '';

  dom.mcTrapList.innerHTML = '';
  for (const trap of card.traps) {
    const li = document.createElement('li');
    li.innerHTML = formatChemHTML(trap);
    dom.mcTrapList.appendChild(li);
  }

  dom.btnMcPrev.disabled = index === 0;
  dom.btnMcNext.disabled = index >= cards.length - 1;
  dom.btnMcStartMastery.disabled = sprintLocked;
  dom.btnMcStartMastery.textContent = sprintLocked
    ? `🔒 Unlock ${unlock.prereqName} First`
    : mod.phase === 2
      ? 'Launch Module Drill →'
      : 'Launch 5-Q Mastery Check →';
}

// ============================================================================
// Launching Sprints & Handling Completion
// ============================================================================

function launchModuleMastery(moduleId) {
  const mod = MODULE_BY_ID[moduleId];
  if (!mod) return;
  const unlock = getModuleUnlockState(mod);
  if (!unlock.unlocked && !unlock.isPreview) {
    showToast(`Score ≥80% in ${unlock.prereqName} (or use Override Lock in Settings) first.`);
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
  if (!unlock.unlocked && !unlock.isPreview) return;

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
      <p class="vault-prompt">${formatChemHTML(item.prompt)}</p>
      <div class="svg-stage q-svg-stage">${CHEMICAL_SVGS[item.svgId] || ''}</div>
      <p class="vault-answer-line">Verified Answer: ${formatChemHTML(item.options[item.correctIndex])}</p>
      <p class="vault-solution">${formatChemHTML(item.solution)}</p>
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

  // Quick strip inside Dependency Tree
  dom.btnQuickReview.addEventListener('click', () => launchDailyReview());
  dom.btnQuickDiscriminator.addEventListener('click', () => launchDiscriminator());

  // Delegated clicks inside Dependency Tree
  dom.dependencyTree.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, moduleId } = btn.dataset;
    if (action === 'microcards') openMicroCards(moduleId);
    else if (action === 'mastery') launchModuleMastery(moduleId);
    else if (action === 'sprint10') launchModule10Sprint(moduleId);
  });

  // Micro-card controls
  dom.btnMcBack.addEventListener('click', () => {
    renderDependencyTree();
    switchView('tree');
  });
  dom.btnMcPrev.addEventListener('click', () => {
    if (activeMicroDeck.index > 0) {
      activeMicroDeck.index -= 1;
      renderActiveMicroCard();
    }
  });
  dom.btnMcNext.addEventListener('click', () => {
    if (activeMicroDeck.index < activeMicroDeck.cards.length - 1) {
      activeMicroDeck.index += 1;
      renderActiveMicroCard();
    }
  });
  dom.btnMcStartMastery.addEventListener('click', () => {
    if (activeMicroDeck.moduleId) {
      launchModuleMastery(activeMicroDeck.moduleId);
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
    if (activeView === 'vault') renderTrapVault();
    showBackupStatus('All local mastery, SM-2, and Trap Vault records cleared.');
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
