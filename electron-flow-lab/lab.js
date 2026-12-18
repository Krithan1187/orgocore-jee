/**
 * Electron Flow Lab — controller.
 *
 * Self-contained tab for OrgoCore JEE. Mounts lazily into #view-lab the first
 * time the app dispatches `orgocore:viewchange` with detail === 'lab'.
 * It never touches the app's localStorage state.
 *
 * Single source of truth: `t ∈ [0, 1]`. Slider, step pills, play loop and
 * arrow keys only ever change t; render(t) derives every visual from it.
 */
import { NS, VIEW_W, VIEW_H, C, el, installDefs, clamp } from './core.js';
import scene1 from './scenes/scene1-pi.js';
import scene2 from './scenes/scene2-inductive.js';
import scene3 from './scenes/scene3-resonance.js';
import scene4 from './scenes/scene4-hyper.js';
import scene5 from './scenes/scene5-rearr.js';
import scene6 from './scenes/scene6-acidbase.js';
import scene7 from './scenes/scene7-arom.js';

const SCENES = [scene1, scene2, scene3, scene4, scene5, scene6, scene7];
const STEPS = [0.35, 0.7, 1];
const SWEEP_MS = 6500;
const REVEAL_AT = 0.7;
const END_AT = 0.995;

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

class ElectronFlowLab {
  constructor(root) {
    this.root = root;
    this.t = 0;
    this.playing = false;
    this.slow = false;
    this.tween = null;
    this.raf = 0;
    this.last = 0;
    this.sceneIdx = 0;
    this.opts = {};
    this.predictions = {}; // sceneId -> chosen option index (in-memory only)
    this.capKey = -1;
    this.build();
    this.loadScene(0);
  }

  /* ---------------------------------------------------------------- */
  /* DOM                                                               */
  /* ---------------------------------------------------------------- */
  build() {
    this.root.innerHTML = `
      <div class="efl">
        <header class="efl-head">
          <div class="efl-head-text">
            <p class="eyebrow">Electron Flow Lab · Parametric GOC Simulator</p>
            <h2 class="section-title efl-title" id="efl-title"></h2>
          </div>
          <div class="efl-tread" aria-hidden="true">t = <b>0.00</b></div>
        </header>
        <div class="efl-scenes" role="tablist" aria-label="Electron Flow Lab scenes">
          ${SCENES.map(
            (s, i) =>
              `<button type="button" role="tab" class="efl-scene-pill" data-idx="${i}" aria-selected="false"><span class="efl-pill-num">${i + 1}</span>${esc(s.pill)}</button>`
          ).join('')}
        </div>
        <div class="efl-toggles"></div>
        <div class="efl-stage"></div>
        <div class="efl-caption" aria-live="polite">
          <span class="efl-cap-tag">Preview</span>
          <p class="efl-cap-line efl-cap-1"></p>
          <p class="efl-cap-line efl-cap-2"></p>
          <p class="efl-cap-line efl-cap-3"></p>
        </div>
        <div class="efl-trap" aria-live="polite">
          <span class="efl-trap-badge">JEE Trap</span>
          <span class="efl-trap-text"></span>
        </div>
        <div class="efl-predict"></div>
        <div class="efl-dock">
          <div class="efl-slider-row">
            <input type="range" class="efl-slider" min="0" max="1000" step="1" value="0" aria-label="Scrub animation progress" />
            <span class="efl-pct">0%</span>
          </div>
          <div class="efl-dock-row">
            <div class="efl-steps" role="group" aria-label="Snap to step">
              ${STEPS.map((v, i) => `<button type="button" class="efl-step" data-t="${v}">Step ${i + 1}</button>`).join('')}
            </div>
            <div class="efl-btns">
              <button type="button" class="btn btn-primary btn-sm efl-play" aria-label="Play">▶ Play</button>
              <button type="button" class="btn btn-secondary btn-sm efl-slow" aria-pressed="false">0.5× Slow-Mo</button>
              <button type="button" class="btn btn-ghost btn-sm efl-reset">↺ Reset</button>
            </div>
          </div>
          <p class="efl-keys"><span class="kbd">←</span><span class="kbd">→</span> scrub 5% · <span class="kbd">Space</span> play / pause</p>
        </div>
      </div>`;

    const q = (s) => this.root.querySelector(s);
    this.dom = {
      title: q('#efl-title'),
      tread: q('.efl-tread b'),
      scenes: q('.efl-scenes'),
      toggles: q('.efl-toggles'),
      stage: q('.efl-stage'),
      cap1: q('.efl-cap-1'),
      cap2: q('.efl-cap-2'),
      cap3: q('.efl-cap-3'),
      capTag: q('.efl-cap-tag'),
      trap: q('.efl-trap'),
      trapText: q('.efl-trap-text'),
      predict: q('.efl-predict'),
      slider: q('.efl-slider'),
      pct: q('.efl-pct'),
      steps: [...this.root.querySelectorAll('.efl-step')],
      play: q('.efl-play'),
      slowBtn: q('.efl-slow'),
      reset: q('.efl-reset'),
    };

    // SVG stage
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${VIEW_W} ${VIEW_H}`);
    svg.setAttribute('class', 'efl-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    installDefs(svg);
    el('rect', { x: 0, y: 0, width: VIEW_W, height: VIEW_H, fill: C.bg }, svg);
    this.layer = el('g', { class: 'efl-layer' }, svg);
    this.svg = svg;
    this.dom.stage.appendChild(svg);

    // Events
    this.dom.scenes.addEventListener('click', (e) => {
      const b = e.target.closest('.efl-scene-pill');
      if (b) this.loadScene(Number(b.dataset.idx));
    });
    this.dom.toggles.addEventListener('click', (e) => {
      const b = e.target.closest('[data-toggle]');
      if (!b) return;
      const key = b.dataset.toggle;
      const v = b.dataset.value;
      if (this.opts[key] === v) return;
      this.opts[key] = v;
      this.rebuildScene();
    });
    this.dom.slider.addEventListener('input', () => {
      this.stop();
      this.setT(Number(this.dom.slider.value) / 1000);
    });
    this.dom.steps.forEach((b) => b.addEventListener('click', () => this.tweenTo(Number(b.dataset.t))));
    this.dom.play.addEventListener('click', () => this.togglePlay());
    this.dom.slowBtn.addEventListener('click', () => {
      this.slow = !this.slow;
      this.dom.slowBtn.classList.toggle('is-on', this.slow);
      this.dom.slowBtn.setAttribute('aria-pressed', String(this.slow));
    });
    this.dom.reset.addEventListener('click', () => {
      this.stop();
      this.setT(0);
    });
    this.dom.predict.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-opt]');
      const sc = this.scene;
      if (opt) {
        this.predictions[sc.id] = Number(opt.dataset.opt);
        this.renderPredict(true);
        return;
      }
      if (e.target.closest('.efl-repredict')) {
        delete this.predictions[sc.id];
        this.renderPredict(true);
      }
    });

    this.onKey = this.onKey.bind(this);
    document.addEventListener('keydown', this.onKey);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.pause();
    });
  }

  /* ---------------------------------------------------------------- */
  /* Scenes                                                            */
  /* ---------------------------------------------------------------- */
  loadScene(idx) {
    this.stop();
    this.sceneIdx = idx;
    this.scene = SCENES[idx];
    this.opts = {};
    (this.scene.toggles || []).forEach((tg) => (this.opts[tg.key] = tg.default));
    [...this.dom.scenes.children].forEach((b, i) => {
      b.classList.toggle('is-active', i === idx);
      b.setAttribute('aria-selected', String(i === idx));
    });
    this.dom.title.textContent = this.scene.title;
    this.svg.setAttribute('aria-label', `${this.scene.title} — interactive diagram`);
    this.t = 0;
    this.rebuildScene();
  }

  rebuildScene() {
    const sc = this.scene;
    this.renderToggles();
    while (this.layer.firstChild) this.layer.removeChild(this.layer.firstChild);
    this.instance = sc.create(this.layer, { ...this.opts });
    this.captions = sc.captions({ ...this.opts });
    this.capKey = -1;
    this.trapShown = null;
    this.trapRule = typeof sc.trap === 'function' ? sc.trap({ ...this.opts }) : sc.trap;
    this.renderPredict(true);
    this.render();
  }

  renderToggles() {
    const tgs = this.scene.toggles || [];
    this.dom.toggles.classList.toggle('is-hidden', tgs.length === 0);
    this.dom.toggles.innerHTML = tgs
      .map(
        (tg) => `
        <div class="efl-toggle" role="group" aria-label="${esc(tg.label)}">
          <span class="efl-toggle-label">${esc(tg.label)}</span>
          <div class="efl-seg">
            ${tg.options
              .map(
                (o) =>
                  `<button type="button" class="efl-seg-btn${this.opts[tg.key] === o.value ? ' is-active' : ''}" data-toggle="${esc(tg.key)}" data-value="${esc(o.value)}" aria-pressed="${this.opts[tg.key] === o.value}">${esc(o.label)}</button>`
              )
              .join('')}
          </div>
        </div>`
      )
      .join('');
  }

  /* ---------------------------------------------------------------- */
  /* Predict-first micro-quiz                                          */
  /* ---------------------------------------------------------------- */
  renderPredict(force = false) {
    const sc = this.scene;
    const p = sc.predict;
    const chosen = this.predictions[sc.id];
    const answered = chosen !== undefined;
    const revealed = this.t >= REVEAL_AT;
    const state = `${sc.id}|${answered ? chosen : 'x'}|${revealed}`;
    if (!force && state === this.predictState) return;
    this.predictState = state;
    const box = this.dom.predict;
    box.classList.remove('is-open', 'is-waiting', 'is-right', 'is-wrong', 'is-revealed');
    const correctLabel = esc(p.options[p.correct]);

    if (!answered && !revealed) {
      box.classList.add('is-open');
      box.innerHTML = `
        <div class="efl-predict-q"><span class="efl-predict-tag">Predict first</span><span>${esc(p.q)}</span></div>
        <div class="efl-predict-opts">
          ${p.options.map((o, i) => `<button type="button" class="efl-opt" data-opt="${i}">${esc(o)}</button>`).join('')}
        </div>`;
      return;
    }
    if (answered && !revealed) {
      box.classList.add('is-waiting');
      box.innerHTML = `<span class="efl-predict-tag">Locked in</span><span class="efl-predict-msg">“${esc(
        p.options[chosen]
      )}” — scrub past 70% to check.</span><button type="button" class="efl-repredict">Change</button>`;
      return;
    }
    const right = answered && chosen === p.correct;
    box.classList.add(answered ? (right ? 'is-right' : 'is-wrong') : 'is-revealed');
    const head = !answered ? `Answer: ${correctLabel}` : right ? `✓ Correct — ${correctLabel}` : `✗ Not quite — answer: ${correctLabel}`;
    box.innerHTML = `<span class="efl-predict-tag">${answered ? 'Your call' : 'Prediction'}</span><span class="efl-predict-msg"><b>${head}</b> · ${esc(
      p.why
    )}</span><button type="button" class="efl-repredict">Re-predict</button>`;
  }

  /* ---------------------------------------------------------------- */
  /* Time / playback                                                   */
  /* ---------------------------------------------------------------- */
  setT(t) {
    this.t = clamp(t);
    this.render();
  }

  render() {
    const t = this.t;
    if (this.instance) this.instance.update(t);
    const v = Math.round(t * 1000);
    if (Number(this.dom.slider.value) !== v) this.dom.slider.value = String(v);
    this.dom.slider.style.setProperty('--pct', `${(t * 100).toFixed(2)}%`);
    this.dom.pct.textContent = `${Math.round(t * 100)}%`;
    this.dom.tread.textContent = t.toFixed(2);

    const k = t >= END_AT ? 3 : t >= 0.7 ? 2 : t >= 0.35 ? 1 : 0;
    if (k !== this.capKey) {
      this.capKey = k;
      const cap = this.captions[k] || { lines: ['', ''] };
      this.dom.cap1.textContent = cap.lines[0] || '';
      this.dom.cap2.textContent = cap.lines[1] || '';
      this.dom.cap3.textContent = cap.lines[2] || '';
      this.dom.capTag.textContent = ['Preview', 'Step 1', 'Step 2', 'Step 3'][k];
      this.dom.cap1.parentElement.dataset.k = String(k);
    }
    const trapOn = t >= END_AT;
    if (trapOn !== this.trapShown) {
      this.trapShown = trapOn;
      this.dom.trap.classList.toggle('is-lit', trapOn);
      this.dom.trapText.textContent = trapOn
        ? this.trapRule
        : 'Scrub to 100% (Step 3) to unlock the JEE Main MCQ elimination rule.';
    }
    this.dom.steps.forEach((b, i) => {
      const lo = i === 0 ? 0 : STEPS[i - 1];
      b.classList.toggle('is-active', t > lo + 0.001 && t <= STEPS[i] + 0.001);
      b.classList.toggle('is-done', t >= STEPS[i] - 0.001);
    });
    this.renderPredict();
  }

  tweenTo(target) {
    this.playing = false;
    this.syncPlayBtn();
    this.tween = { from: this.t, to: clamp(target), start: performance.now(), dur: 280 };
    this.kick();
  }

  togglePlay() {
    if (this.playing) this.pause();
    else this.play();
  }

  play() {
    this.tween = null;
    if (this.t >= END_AT) this.setT(0);
    this.playing = true;
    this.syncPlayBtn();
    this.kick();
  }

  pause() {
    this.playing = false;
    this.syncPlayBtn();
  }

  stop() {
    this.playing = false;
    this.tween = null;
    this.syncPlayBtn();
  }

  syncPlayBtn() {
    if (!this.dom) return;
    this.dom.play.textContent = this.playing ? '❚❚ Pause' : '▶ Play';
    this.dom.play.setAttribute('aria-label', this.playing ? 'Pause' : 'Play');
    this.dom.play.classList.toggle('is-playing', this.playing);
  }

  kick() {
    if (this.raf) return;
    this.last = performance.now();
    const loop = (now) => {
      this.raf = 0;
      const dt = Math.min(64, now - this.last);
      this.last = now;
      let next = this.t;
      if (this.tween) {
        const u = clamp((now - this.tween.start) / this.tween.dur);
        const e = 1 - Math.pow(1 - u, 3);
        next = this.tween.from + (this.tween.to - this.tween.from) * e;
        if (u >= 1) this.tween = null;
      } else if (this.playing) {
        next = this.t + dt / (SWEEP_MS * (this.slow ? 2 : 1));
        if (next >= 1) {
          next = 1;
          this.playing = false;
          this.syncPlayBtn();
        }
      }
      this.setT(next);
      if (this.playing || this.tween) this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  /* ---------------------------------------------------------------- */
  /* Keyboard: ←/→ scrub 5%, Space play/pause                          */
  /* ---------------------------------------------------------------- */
  isVisible() {
    return !this.root.classList.contains('is-hidden');
  }

  onKey(e) {
    if (!this.isVisible() || e.ctrlKey || e.metaKey || e.altKey) return;
    const modal = document.getElementById('modal-settings');
    if (modal && !modal.classList.contains('is-hidden')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'TEXTAREA' || (tag === 'INPUT' && e.target.type !== 'range') || e.target?.isContentEditable) return;
    if (e.target?.closest?.('.chem-term')) return;

    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      this.stop();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      this.setT(clamp(Math.round((this.t + dir * 0.05) * 20) / 20));
    } else if (e.key === ' ' || e.code === 'Space') {
      e.preventDefault();
      this.togglePlay();
    }
  }
}

/* ------------------------------------------------------------------ */
/* Lazy mount                                                          */
/* ------------------------------------------------------------------ */
let lab = null;
function ensureLab() {
  const root = document.getElementById('view-lab');
  if (!root) return null;
  if (!lab) lab = new ElectronFlowLab(root);
  return lab;
}

document.addEventListener('orgocore:viewchange', (e) => {
  if (e.detail === 'lab') ensureLab();
  else if (lab) lab.pause();
});

const initial = document.getElementById('view-lab');
if (initial && !initial.classList.contains('is-hidden')) ensureLab();

export { ElectronFlowLab, SCENES };
