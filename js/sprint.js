import { CHEMICAL_SVGS } from '../data/svgs.js';
import { renderTextWithGlossary } from '../data/glossary.js';
import { getCardSm2, recordRevealOutcome, commitSm2Grade } from './sm2.js';
import { saveState } from './storage.js';

const ASCII_CHEM_MAP = [
  [/\bNaH14CO3\b/g, 'NaH<sup>14</sup>CO<sub>3</sub>'],
  [/\b14CO2\b/g, '<sup>14</sup>CO<sub>2</sub>'],
  [/\b12CO2\b/g, '<sup>12</sup>CO<sub>2</sub>'],
  [/\bNaHCO3\b/g, 'NaHCO<sub>3</sub>'],
  [/\bNa2CO3\b/g, 'Na<sub>2</sub>CO<sub>3</sub>'],
  [/\bH2CO3\b/g, 'H<sub>2</sub>CO<sub>3</sub>'],
  [/\bLiAlH4\b/g, 'LiAlH<sub>4</sub>'],
  [/\bNaBH4\b/g, 'NaBH<sub>4</sub>'],
  [/\bNaHSO3\b/g, 'NaHSO<sub>3</sub>'],
  [/\bH2SO4\b/g, 'H<sub>2</sub>SO<sub>4</sub>'],
  [/\bHNO3\b/g, 'HNO<sub>3</sub>'],
  [/\bHNO2\b/g, 'HNO<sub>2</sub>'],
  [/\bAgNO3\b/g, 'AgNO<sub>3</sub>'],
  [/\bAgNO2\b/g, 'AgNO<sub>2</sub>'],
  [/\bKNO2\b/g, 'KNO<sub>2</sub>'],
  [/\bKMnO4\b/g, 'KMnO<sub>4</sub>'],
  [/\bR2O2\b/g, 'R<sub>2</sub>O<sub>2</sub>'],
  [/\bH2O2\b/g, 'H<sub>2</sub>O<sub>2</sub>'],
  [/\bH2O\b/g, 'H<sub>2</sub>O'],
  [/\bCO2\b/g, 'CO<sub>2</sub>'],
  [/\bSO3H\b/g, 'SO<sub>3</sub>H'],
  [/\bNO2\b/g, 'NO<sub>2</sub>'],
  [/\bNH3\b/g, 'NH<sub>3</sub>'],
  [/\bNH2\b/g, 'NH<sub>2</sub>'],
  [/\bCHCl3\b/g, 'CHCl<sub>3</sub>'],
  [/\bCHI3\b/g, 'CHI<sub>3</sub>'],
  [/\bCS2\b/g, 'CS<sub>2</sub>'],
  [/\bBr2\b/g, 'Br<sub>2</sub>'],
  [/\bCl2\b/g, 'Cl<sub>2</sub>'],
  [/\bI2\b/g, 'I<sub>2</sub>'],
  [/\bN2\b/g, 'N<sub>2</sub>'],
  [/\bH2\b/g, 'H<sub>2</sub>'],
  [/\bO3\b/g, 'O<sub>3</sub>'],
  [/\bsp2\b/g, 'sp<sup>2</sup>'],
  [/\bsp3\b/g, 'sp<sup>3</sup>'],
  [/\bpKa\b/g, 'pK<sub>a</sub>'],
  [/\bpKb\b/g, 'pK<sub>b</sub>']
];

const SUB_DIGITS = {
  '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
  '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₐ': 'a'
};

const SUP_CHARS = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  '⁺': '+', '⁻': '−'
};

export function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function formatChemHTML(raw) {
  let html = escapeHTML(raw);

  // Convert runs of Unicode subscript characters into semantic <sub> tags
  html = html.replace(/[₀₁₂₃₄₅₆₇₈₉ₐ]+/g, (match) => {
    const mapped = [...match].map((ch) => SUB_DIGITS[ch] || ch).join('');
    return `<sub>${mapped}</sub>`;
  });

  // Convert runs of Unicode superscript characters into semantic <sup> tags
  html = html.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, (match) => {
    const mapped = [...match].map((ch) => SUP_CHARS[ch] || ch).join('');
    return `<sup>${mapped}</sup>`;
  });

  // Convert standard ASCII chemical formulas into semantic <sub>/<sup> tags
  for (const [pattern, replacement] of ASCII_CHEM_MAP) {
    html = html.replace(pattern, replacement);
  }

  return html;
}

export function formatRichChemHTML(raw, maxHighlights = 8) {
  return renderTextWithGlossary(raw, formatChemHTML, maxHighlights);
}

const LETTERS = ['A', 'B', 'C', 'D'];
const SPRINT_CAP_SECONDS = 15 * 60; // 15-minute finite sprint cap
const DISCRIMINATOR_QUESTION_MS = 45 * 1000; // 45-sec per-question cap

export class SprintController {
  constructor(dom) {
    this.dom = dom;
    this.session = null;
    this.sessionTimerId = null;
    this.questionTimerId = null;
    this.handleKeyDown = this.handleKeyDown.bind(this);
    window.addEventListener('keydown', this.handleKeyDown);
    this.bindStaticEvents();
  }

  bindStaticEvents() {
    this.dom.btnExit.addEventListener('click', () => {
      this.stopTimers();
      const onExit = this.session?.onExit;
      this.session = null;
      if (onExit) onExit();
    });

    this.dom.btnNextHint.addEventListener('click', () => this.unlockNextHint());

    for (const btn of this.dom.confButtons) {
      btn.addEventListener('click', () => {
        this.selectConfidence(btn.dataset.confidence);
      });
    }

    this.dom.btnReveal.addEventListener('click', () => this.revealAnswer(false));

    for (const btn of this.dom.sm2Buttons) {
      btn.addEventListener('click', () => {
        this.selectSm2Grade(btn.dataset.grade, true);
      });
    }

    this.dom.btnNextCard.addEventListener('click', () => this.advanceCard());
  }

  isActive() {
    return Boolean(this.session && !this.dom.viewSprint.classList.contains('is-hidden'));
  }

  start({ mode, title, moduleId = null, items, state, onStateChange, onFinish, onExit }) {
    this.stopTimers();
    const queue = items.map((item) => ({ ...item, _isRequeue: false }));

    this.session = {
      mode,
      title,
      moduleId,
      queue,
      initialCount: queue.length,
      index: 0,
      firstPassAnswered: 0,
      firstPassCorrect: 0,
      confidentWrongsCaught: [],
      startedAt: Date.now(),
      remainingSessionSec: SPRINT_CAP_SECONDS,
      questionDeadlineAt: 0,
      state,
      onStateChange,
      onFinish,
      onExit,
      // Current card UI state
      selectedIndex: null,
      selectedConfidence: null,
      hintsUsed: 0,
      revealed: false,
      currentOutcome: null,
      selectedGrade: null
    };

    this.dom.modeTitle.textContent = title;

    if (mode === 'discriminator') {
      this.dom.discriminatorTrack.classList.remove('is-hidden');
    } else {
      this.dom.discriminatorTrack.classList.add('is-hidden');
      this.startSessionCountdown();
    }

    this.renderCurrentCard();
  }

  startSessionCountdown() {
    this.updateSessionTimerDisplay();
    this.sessionTimerId = window.setInterval(() => {
      if (!this.session) return;
      this.session.remainingSessionSec = Math.max(0, this.session.remainingSessionSec - 1);
      this.updateSessionTimerDisplay();
      if (this.session.remainingSessionSec <= 0) {
        this.finishSprint(true);
      }
    }, 1000);
  }

  updateSessionTimerDisplay() {
    if (!this.session) return;
    const sec = this.session.remainingSessionSec;
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(sec % 60).padStart(2, '0');
    this.dom.timerPill.textContent = `${mm}:${ss}`;
    this.dom.timerPill.classList.toggle('is-urgent', sec <= 60);
  }

  startQuestionCountdown() {
    this.stopQuestionTimer();
    if (!this.session || this.session.mode !== 'discriminator') return;

    this.session.questionDeadlineAt = Date.now() + DISCRIMINATOR_QUESTION_MS;
    this.dom.discriminatorBar.style.width = '100%';
    this.dom.discriminatorBar.classList.remove('is-danger');
    this.dom.timerPill.textContent = '45s';
    this.dom.timerPill.classList.remove('is-urgent');

    this.questionTimerId = window.setInterval(() => {
      if (!this.session || this.session.revealed) return;
      const leftMs = Math.max(0, this.session.questionDeadlineAt - Date.now());
      const leftSec = Math.ceil(leftMs / 1000);
      const pct = (leftMs / DISCRIMINATOR_QUESTION_MS) * 100;

      this.dom.timerPill.textContent = `${leftSec}s`;
      this.dom.discriminatorBar.style.width = `${pct.toFixed(1)}%`;

      const urgent = leftSec <= 10;
      this.dom.timerPill.classList.toggle('is-urgent', urgent);
      this.dom.discriminatorBar.classList.toggle('is-danger', urgent);

      if (leftMs <= 0) {
        this.stopQuestionTimer();
        this.revealAnswer(true);
      }
    }, 200);
  }

  stopQuestionTimer() {
    if (this.questionTimerId) {
      window.clearInterval(this.questionTimerId);
      this.questionTimerId = null;
    }
  }

  stopTimers() {
    if (this.sessionTimerId) {
      window.clearInterval(this.sessionTimerId);
      this.sessionTimerId = null;
    }
    this.stopQuestionTimer();
  }

  currentItem() {
    return this.session ? this.session.queue[this.session.index] : null;
  }

  renderCurrentCard() {
    const s = this.session;
    const item = this.currentItem();
    if (!s || !item) return;

    s.selectedIndex = null;
    s.selectedConfidence = null;
    s.hintsUsed = 0;
    s.revealed = false;
    s.currentOutcome = null;
    s.selectedGrade = null;

    // Header counters & progress bar
    this.dom.counterPill.textContent = `${s.index + 1} / ${s.queue.length}`;
    const pct = (s.index / s.queue.length) * 100;
    this.dom.progressFill.style.width = `${pct.toFixed(1)}%`;
    this.dom.requeueBadge.classList.toggle('is-hidden', !item._isRequeue);

    // Metadata chips (hide trap badge until reveal so we don't spoil!)
    this.dom.moduleChip.textContent = item.module;
    const baseType = item.type === 'mcq_order' ? 'ORDERING' : 'CONCEPT / REAGENT';
    const tierPrefix =
      item.difficulty === 'easy'
        ? 'FOUNDATION · '
        : item.difficulty === 'medium'
          ? 'APPLICATION · '
          : item.difficulty === 'trap'
            ? 'CHALLENGE · '
            : '';
    this.dom.typeChip.textContent = `${tierPrefix}${baseType}`;
    this.dom.trapChip.classList.add('is-hidden');

    // Prompt & inline SVG
    this.dom.promptEl.innerHTML = formatRichChemHTML(item.prompt, 8);
    const svgMarkup = CHEMICAL_SVGS[item.svgId] || '';
    this.dom.svgStage.innerHTML = svgMarkup;

    // Render 4 options
    this.dom.optionsGrid.innerHTML = '';
    item.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `opt-${idx}`;
      btn.className = 'option-btn';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');
      btn.innerHTML = `
        <span class="option-left">
          <span class="option-letter">${LETTERS[idx] || idx + 1}</span>
          <span class="option-text">${formatChemHTML(optText)}</span>
        </span>
        <kbd class="kbd">${idx + 1}</kbd>
      `;
      btn.addEventListener('click', () => this.selectOption(idx));
      this.dom.optionsGrid.appendChild(btn);
    });

    // Reset 3-tier hint ladder
    this.dom.btnNextHint.disabled = false;
    this.dom.btnNextHint.classList.remove('is-hidden');
    this.dom.btnNextHint.innerHTML = `<span>Hint 1: Governing Principle</span><kbd class="kbd">H</kbd>`;
    this.dom.hintStepIndicator.textContent = '0 / 2 hints used';
    this.dom.hint1Box.classList.add('is-hidden');
    this.dom.hint2Box.classList.add('is-hidden');
    this.dom.hint1Text.innerHTML = formatRichChemHTML(item.hints[0], 5);
    this.dom.hint2Text.innerHTML = formatRichChemHTML(item.hints[1], 5);

    // Reset Confidence & Reveal panels
    this.dom.confidencePanel.classList.remove('is-hidden', 'is-nudged');
    this.dom.confidencePromptLabel.textContent = '1. Select answer · 2. Tag confidence before reveal:';
    for (const btn of this.dom.confButtons) {
      btn.classList.remove('is-selected');
    }
    this.dom.btnReveal.disabled = true;
    this.dom.revealPanel.classList.add('is-hidden');

    if (s.mode === 'discriminator') {
      this.startQuestionCountdown();
    }
  }

  selectOption(idx) {
    const s = this.session;
    if (!s || s.revealed) return;
    if (idx < 0 || idx >= this.currentItem().options.length) return;

    s.selectedIndex = idx;
    const buttons = this.dom.optionsGrid.querySelectorAll('.option-btn');
    buttons.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-checked', String(active));
    });
    this.syncRevealButtonState();
  }

  selectConfidence(conf) {
    const s = this.session;
    if (!s || s.revealed) return;
    s.selectedConfidence = conf;
    this.dom.confidencePanel.classList.remove('is-nudged');
    for (const btn of this.dom.confButtons) {
      btn.classList.toggle('is-selected', btn.dataset.confidence === conf);
    }
    this.syncRevealButtonState();
  }

  syncRevealButtonState() {
    const s = this.session;
    if (!s) return;
    const ready = s.selectedIndex !== null && s.selectedConfidence !== null;
    this.dom.btnReveal.disabled = !ready;
  }

  unlockNextHint() {
    const s = this.session;
    if (!s || s.revealed) return;

    if (s.hintsUsed === 0) {
      s.hintsUsed = 1;
      this.dom.hint1Box.classList.remove('is-hidden');
      this.dom.btnNextHint.innerHTML = `<span>Hint 2: Key Comparison Step</span><kbd class="kbd">H</kbd>`;
      this.dom.hintStepIndicator.textContent = '1 / 2 hints used';
    } else if (s.hintsUsed === 1) {
      s.hintsUsed = 2;
      this.dom.hint2Box.classList.remove('is-hidden');
      this.dom.btnNextHint.disabled = true;
      this.dom.btnNextHint.innerHTML = `<span>Both Hints Unlocked</span>`;
      this.dom.hintStepIndicator.textContent = '2 / 2 hints used';
    }
  }

  revealAnswer(timedOut = false) {
    const s = this.session;
    const item = this.currentItem();
    if (!s || !item || s.revealed) return;

    if (!timedOut && (s.selectedIndex === null || s.selectedConfidence === null)) {
      this.dom.confidencePanel.classList.add('is-nudged');
      this.dom.confidencePromptLabel.textContent =
        s.selectedIndex === null
          ? 'Select an answer option (1–4) and a confidence tag (G / S / C) first:'
          : 'Tap your confidence tag (Guess [G] · Shaky [S] · Certain [C]) before revealing:';
      return;
    }

    this.stopQuestionTimer();
    s.revealed = true;

    const confidence = timedOut ? s.selectedConfidence || 'Shaky' : s.selectedConfidence;
    const outcome = recordRevealOutcome(s.state, item, {
      selectedIndex: s.selectedIndex,
      confidence,
      hintsUsed: s.hintsUsed,
      timedOut
    });
    s.currentOutcome = outcome;
    s.selectedGrade = outcome.recommendedGrade;

    // Track first-pass accuracy (excluding hypercorrection re-queues)
    if (!item._isRequeue) {
      s.firstPassAnswered += 1;
      if (outcome.isCorrect) {
        s.firstPassCorrect += 1;
      }
    }

    // Confident Wrong Hypercorrection: immediate re-queue in current session!
    if (outcome.isConfidentWrong) {
      if (!s.confidentWrongsCaught.some((t) => t.id === item.id)) {
        s.confidentWrongsCaught.push(item);
      }
      if (!item._isRequeue) {
        s.queue.push({ ...item, _isRequeue: true });
        this.dom.counterPill.textContent = `${s.index + 1} / ${s.queue.length}`;
      }
    }

    saveState(s.state);
    if (s.onStateChange) s.onStateChange();

    // Highlight correct & wrong options
    const optionButtons = this.dom.optionsGrid.querySelectorAll('.option-btn');
    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === item.correctIndex) {
        btn.classList.add('is-correct');
      } else if (idx === s.selectedIndex && !outcome.isCorrect) {
        btn.classList.add('is-wrong');
      }
    });

    if (item.isTrap) {
      this.dom.trapChip.classList.remove('is-hidden');
    }

    // Swap confidence panel for reveal panel
    this.dom.confidencePanel.classList.add('is-hidden');
    this.dom.btnNextHint.disabled = true;
    this.dom.revealPanel.classList.remove('is-hidden');

    // Render outcome banner
    this.dom.outcomeBanner.classList.remove('is-correct', 'is-wrong', 'is-confident-wrong');
    if (timedOut) {
      this.dom.outcomeBanner.classList.add('is-wrong');
      this.dom.outcomeTitle.textContent = '45s Time Cap Reached — Review the Discriminator Rule';
      this.dom.outcomeSubtitle.textContent = 'Scheduled for short-interval active recall.';
    } else if (outcome.isConfidentWrong) {
      this.dom.outcomeBanner.classList.add('is-confident-wrong');
      this.dom.outcomeTitle.textContent = 'HIGH-PRIORITY TRAP (Confident Wrong — Certain + Incorrect)';
      this.dom.outcomeSubtitle.textContent = item._isRequeue
        ? 'Logged in Trap & Exception Vault · Locked to 1-Day SM-2 Review.'
        : 'Hypercorrection triggered: Re-queued immediately in this sprint + 1-Day Review + Added to Trap Vault.';
    } else if (outcome.isCorrect) {
      this.dom.outcomeBanner.classList.add('is-correct');
      this.dom.outcomeTitle.textContent =
        confidence === 'Guess'
          ? 'Correct (Flagged as Guess — Verify the Physical Rule)'
          : `Correct · ${confidence}`;
      this.dom.outcomeSubtitle.textContent =
        s.hintsUsed > 0
          ? `Solved using ${s.hintsUsed} hint${s.hintsUsed > 1 ? 's' : ''}.`
          : 'Zero hints needed — clean first-principles recall.';
    } else {
      this.dom.outcomeBanner.classList.add('is-wrong');
      this.dom.outcomeTitle.textContent = `Incorrect (${confidence}) — Study the Electron-Flow Rule`;
      this.dom.outcomeSubtitle.textContent = 'Use Again or Hard below to reinforce this concept.';
    }

    // Render intuitive 3–4 line solution
    this.dom.solutionNcertTag.textContent = item.ncertTag;
    this.dom.solutionText.innerHTML = formatRichChemHTML(item.solution, 8);

    // Populate SM-2 interval labels & highlight recommended grade
    for (const grade of ['Again', 'Hard', 'Good', 'Easy']) {
      const ivlEl = this.dom.sm2Intervals[grade];
      if (ivlEl) {
        ivlEl.textContent = outcome.sm2Options[grade].label;
      }
    }
    this.highlightSm2Grade(s.selectedGrade);

    const isLast = s.index + 1 >= s.queue.length;
    this.dom.btnNextCard.innerHTML = `
      <span>${isLast ? 'Finish Sprint' : 'Next Question'}</span>
      <kbd class="kbd kbd-on-primary">Enter</kbd>
    `;
  }

  highlightSm2Grade(grade) {
    for (const btn of this.dom.sm2Buttons) {
      btn.classList.toggle('is-recommended', btn.dataset.grade === grade);
    }
  }

  selectSm2Grade(grade, advanceImmediately = false) {
    const s = this.session;
    if (!s || !s.revealed) return;
    s.selectedGrade = grade;
    this.highlightSm2Grade(grade);
    if (advanceImmediately) {
      this.advanceCard();
    }
  }

  advanceCard() {
    const s = this.session;
    const item = this.currentItem();
    if (!s || !item || !s.revealed) return;

    commitSm2Grade(s.state, item.id, s.selectedGrade || 'Good', s.currentOutcome.sm2Options, {
      isCorrect: s.currentOutcome.isCorrect,
      confidence: s.selectedConfidence || 'Shaky'
    });
    saveState(s.state);
    if (s.onStateChange) s.onStateChange();

    if (s.index + 1 >= s.queue.length) {
      this.finishSprint(false);
    } else {
      s.index += 1;
      this.renderCurrentCard();
    }
  }

  finishSprint(hitTimeCap = false) {
    const s = this.session;
    if (!s) return;
    this.stopTimers();

    this.dom.progressFill.style.width = '100%';
    const denom = Math.max(1, s.mode === 'mastery' ? s.initialCount : s.firstPassAnswered || s.initialCount);
    const accuracy = Math.round((s.firstPassCorrect / denom) * 100);

    s.state.stats.sprintsCompleted = (Number(s.state.stats.sprintsCompleted) || 0) + 1;

    let unlockedMasteryNow = false;
    if (s.moduleId && (s.mode === 'mastery' || s.mode === 'module_sprint')) {
      const prevMod = s.state.mastery[s.moduleId] || {
        bestAccuracy: 0,
        attempts: 0,
        mastered: false
      };
      const wasMastered = Boolean(prevMod.mastered);
      const earnedMastery = s.mode === 'mastery' ? accuracy >= 80 : wasMastered;
      s.state.mastery[s.moduleId] = {
        bestAccuracy: Math.max(Number(prevMod.bestAccuracy) || 0, accuracy),
        lastAccuracy: accuracy,
        attempts: (Number(prevMod.attempts) || 0) + 1,
        mastered: wasMastered || earnedMastery,
        updatedAt: Date.now()
      };
      unlockedMasteryNow = !wasMastered && earnedMastery;
    }

    saveState(s.state);
    if (s.onStateChange) s.onStateChange();

    const summary = {
      mode: s.mode,
      title: s.title,
      moduleId: s.moduleId,
      accuracy,
      firstPassCorrect: s.firstPassCorrect,
      initialCount: denom,
      confidentWrongsCaught: s.confidentWrongsCaught,
      unlockedMasteryNow,
      hitTimeCap,
      elapsedSec: Math.round((Date.now() - s.startedAt) / 1000)
    };

    const onFinish = s.onFinish;
    this.session = null;
    if (onFinish) onFinish(summary);
  }

  handleKeyDown(e) {
    if (!this.isActive()) return;
    const modalOpen = !document.getElementById('modal-settings')?.classList.contains('is-hidden');
    if (modalOpen) return;
    const glossaryOpen = !document.getElementById('glossary-popover')?.classList.contains('is-hidden');
    if (glossaryOpen && e.key === 'Escape') return;
    if (e.target?.closest?.('.chem-term') && (e.key === 'Enter' || e.code === 'Space' || e.key === ' ')) {
      return;
    }

    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    const s = this.session;
    if (!s.revealed) {
      if (e.key >= '1' && e.key <= '4') {
        e.preventDefault();
        this.selectOption(Number(e.key) - 1);
      } else if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        this.unlockNextHint();
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        this.selectConfidence('Guess');
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        this.selectConfidence('Shaky');
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        this.selectConfidence('Certain');
      } else if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        this.revealAnswer(false);
      }
    } else {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.advanceCard();
      }
    }
  }
}
