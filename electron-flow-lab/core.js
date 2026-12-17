/**
 * Electron Flow Lab — core parametric SVG engine.
 *
 * Everything here is deterministic: primitives never animate on their own.
 * Scenes compute geometry from a single normalized state t ∈ [0, 1] and push
 * it into these primitives, so scrubbing forwards or backwards always lands
 * on exactly the same frame.
 */

export const NS = 'http://www.w3.org/2000/svg';
export const VIEW_W = 840;
export const VIEW_H = 430;
export const MINUS = '−';

/* ------------------------------------------------------------------ */
/* Palette (fixed dark lab stage in both app themes)                   */
/* ------------------------------------------------------------------ */
export const C = {
  bg: '#0f141d',
  panel: '#151c28',
  panel2: '#111824',
  grid: '#243146',
  bond: '#dce3ec',
  text: '#eef2f7',
  muted: '#8f9bb0',
  dim: '#5d6a80',
  teal: '#21cab6',
  cyan: '#4fd8f0',
  amber: '#f6aa28',
  red: '#ec5160',
  green: '#2fd08f',
  yellow: '#ffe14d',
  phaseA: '#4c9bff',
  phaseB: '#ff9f43',
};

export const ATOM_COLORS = {
  C: '#c9d3df',
  H: '#8f9bb0',
  O: '#ff6b6b',
  N: '#5b8cff',
  F: '#8ee6a0',
  Cl: '#c4e65a',
};

/* ------------------------------------------------------------------ */
/* Math helpers                                                        */
/* ------------------------------------------------------------------ */
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, u) => a + (b - a) * u;
/** Normalized progress of t inside the window [a, b]. */
export const seg = (t, a, b) => clamp((t - a) / (b - a));
/** easeInOutCubic */
export const ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
export const smooth = (u) => u * u * (3 - 2 * u);
/** 0 → 1 → 0 bump across [a, b]. */
export const bell = (t, a, b) => Math.sin(Math.PI * seg(t, a, b));
export const deg = (r) => (r * 180) / Math.PI;
export const rad = (d) => (d * Math.PI) / 180;
export const lerpPt = (p, q, u) => ({ x: lerp(p.x, q.x, u), y: lerp(p.y, q.y, u) });
export const dist = (p, q) => Math.hypot(q.x - p.x, q.y - p.y);

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function mixColor(h1, h2, u) {
  const a = hexToRgb(h1);
  const b = hexToRgb(h2);
  const k = clamp(u);
  return `rgb(${Math.round(lerp(a[0], b[0], k))},${Math.round(lerp(a[1], b[1], k))},${Math.round(lerp(a[2], b[2], k))})`;
}

/** Quadratic Bezier point. */
export function qPoint(p0, p1, p2, u) {
  const m = 1 - u;
  return { x: m * m * p0.x + 2 * m * u * p1.x + u * u * p2.x, y: m * m * p0.y + 2 * m * u * p1.y + u * u * p2.y };
}
/** Control point for an arc from p0 to p2 bulging `bend` × chord length to the left of travel. */
export function qCtrl(p0, p2, bend) {
  const mx = (p0.x + p2.x) / 2;
  const my = (p0.y + p2.y) / 2;
  const dx = p2.x - p0.x;
  const dy = p2.y - p0.y;
  return { x: mx + dy * bend, y: my - dx * bend };
}
/** Shorten segment a→b by ra at a and rb at b. */
export function trim(a, b, ra = 0, rb = 0) {
  const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const ux = (b.x - a.x) / L;
  const uy = (b.y - a.y) / L;
  return [
    { x: a.x + ux * ra, y: a.y + uy * ra },
    { x: b.x - ux * rb, y: b.y - uy * rb },
  ];
}

/* ------------------------------------------------------------------ */
/* DOM helpers                                                         */
/* ------------------------------------------------------------------ */
const r2 = (v) => Math.round(v * 100) / 100;

export function setAttrs(node, attrs) {
  for (const k in attrs) {
    let v = attrs[k];
    if (v === null || v === undefined || v === false) {
      node.removeAttribute(k);
      continue;
    }
    if (typeof v === 'number') v = Number.isFinite(v) ? r2(v) : 0;
    v = String(v);
    if (node.getAttribute(k) !== v) node.setAttribute(k, v);
  }
  return node;
}

export function el(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(NS, tag);
  setAttrs(node, attrs);
  if (parent) parent.appendChild(node);
  return node;
}

export function setText(node, str) {
  const s = String(str);
  if (node.textContent !== s) node.textContent = s;
  return node;
}

export function text(parent, x, y, str, opts = {}) {
  const node = el(
    'text',
    {
      x,
      y,
      fill: opts.fill || C.text,
      'font-size': opts.size || 13,
      'font-weight': opts.weight || 500,
      'text-anchor': opts.anchor || 'start',
      'dominant-baseline': opts.baseline || 'alphabetic',
      opacity: opts.opacity ?? 1,
      'letter-spacing': opts.spacing || null,
      class: opts.cls || null,
    },
    parent
  );
  setText(node, str);
  return node;
}

/** A dark rounded panel with an optional uppercase caption. */
export function panel(parent, x, y, w, h, label = '', opts = {}) {
  const g = el('g', {}, parent);
  el('rect', { x, y, width: w, height: h, rx: 12, fill: opts.fill || C.panel2, stroke: opts.stroke || C.grid, 'stroke-width': 1 }, g);
  if (label) text(g, x + 12, y + 18, label, { size: 11, weight: 700, fill: opts.labelColor || C.muted, spacing: '0.08em' });
  return g;
}

let uid = 0;
export const nextId = (p = 'efl') => `${p}-${++uid}`;

/** Install glow filters once in the root <svg>. userSpaceOnUse prevents clipping on flat shapes. */
export function installDefs(svg) {
  const defs = el('defs', {}, svg);
  [
    ['efl-glow', 2.4],
    ['efl-glow-lg', 5],
  ].forEach(([id, sd]) => {
    const f = el('filter', { id, filterUnits: 'userSpaceOnUse', x: -50, y: -50, width: VIEW_W + 100, height: VIEW_H + 100 }, defs);
    el('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: sd, result: 'b' }, f);
    const m = el('feMerge', {}, f);
    el('feMergeNode', { in: 'b' }, m);
    el('feMergeNode', { in: 'SourceGraphic' }, m);
  });
  return defs;
}

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

export class Atom {
  constructor(parent, sym, x, y, opts = {}) {
    this.sym = sym;
    this.r = opts.r ?? (sym === 'H' ? 12 : 17);
    this.g = el('g', {}, parent);
    this.circle = el(
      'circle',
      { r: this.r, fill: opts.fill || C.panel, stroke: opts.color || ATOM_COLORS[sym] || C.bond, 'stroke-width': sym === 'H' ? 1.5 : 2 },
      this.g
    );
    const label = opts.label ?? sym;
    this.txt = text(this.g, 0, 0.5, label, {
      size: opts.size ?? (label.length > 2 ? 11 : sym === 'H' ? 12 : 15),
      weight: 700,
      anchor: 'middle',
      baseline: 'central',
      fill: opts.color || ATOM_COLORS[sym] || C.text,
    });
    this.chg = text(
      this.g,
      opts.chgDx ?? this.r + 7,
      opts.chgDy ?? -(this.r + 2),
      '',
      { size: 13.5, weight: 800, anchor: 'middle', baseline: 'central' }
    );
    this.move(x, y);
  }
  move(x, y) {
    this.x = x;
    this.y = y;
    setAttrs(this.g, { transform: `translate(${r2(x)},${r2(y)})` });
    return this;
  }
  charge(sym, opacity = 1, color = null) {
    setText(this.chg, sym || '');
    setAttrs(this.chg, { opacity: sym ? opacity : 0, fill: color || (sym === '+' || sym === 'δ+' ? C.red : C.cyan) });
    return this;
  }
  opacity(o) {
    setAttrs(this.g, { opacity: o });
    return this;
  }
  label(s) {
    setText(this.txt, s);
    return this;
  }
  stroke(color) {
    setAttrs(this.circle, { stroke: color });
    setAttrs(this.txt, { fill: color });
    return this;
  }
}

/**
 * Sigma line + optional pi line. `inner` (a point) chooses which side the pi
 * line sits on (ring-style, shortened); without it the double bond is symmetric.
 */
export class Bond {
  constructor(parent, opts = {}) {
    this.g = el('g', {}, parent);
    this.color = opts.color || C.bond;
    this.piColor = opts.piColor || this.color;
    this.sigma = el('line', { stroke: this.color, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, this.g);
    this.pi = el('line', { stroke: opts.piColor || opts.color || C.bond, 'stroke-width': 2.6, 'stroke-linecap': 'round', opacity: 0 }, this.g);
  }
  set(a, b, o = {}) {
    const ra = o.r1 ?? 17;
    const rb = o.r2 ?? 17;
    const [p, q] = trim(a, b, ra, rb);
    const L = Math.hypot(q.x - p.x, q.y - p.y) || 1;
    let nx = -(q.y - p.y) / L;
    let ny = (q.x - p.x) / L;
    const piOp = o.piOpacity ?? 0;
    let sOff = 0;
    let pOff = 0;
    let shrink = 0;
    if (o.inner) {
      const mx = (p.x + q.x) / 2;
      const my = (p.y + q.y) / 2;
      if ((o.inner.x - mx) * nx + (o.inner.y - my) * ny < 0) {
        nx = -nx;
        ny = -ny;
      }
      pOff = 7;
      shrink = 0.16 * L;
    } else if (piOp > 0.001) {
      sOff = -3.6 * Math.min(1, piOp * 1.5);
      pOff = 3.6;
    }
    const ux = (q.x - p.x) / L;
    const uy = (q.y - p.y) / L;
    setAttrs(this.sigma, {
      x1: p.x + nx * sOff,
      y1: p.y + ny * sOff,
      x2: q.x + nx * sOff,
      y2: q.y + ny * sOff,
      opacity: o.sigmaOpacity ?? 1,
      'stroke-dasharray': o.sigmaDash || null,
      stroke: o.color || this.color,
    });
    setAttrs(this.pi, {
      x1: p.x + nx * pOff + ux * shrink,
      y1: p.y + ny * pOff + uy * shrink,
      x2: q.x + nx * pOff - ux * shrink,
      y2: q.y + ny * pOff - uy * shrink,
      opacity: piOp,
      'stroke-dasharray': o.piDash || null,
      stroke: o.piColor || o.color || this.piColor,
    });
    return this;
  }
}

/**
 * Two-lobed p-orbital (dumbbell). Phase A lobe points "up" at phi = 0.
 * phi rotates the orbital about the in-plane bond axis and is projected with
 * a slight camera elevation so twisting reads as 3D.
 */
const ELEV = 0.42;
export class POrbital {
  constructor(parent, opts = {}) {
    this.len = opts.len ?? 44;
    this.w = opts.w ?? 15;
    this.g = el('g', {}, parent);
    const L = this.len;
    const w = this.w;
    const d = `M0,0 C${w},${-L * 0.22} ${w * 1.12},${-L * 0.96} 0,${-L} C${-w * 1.12},${-L * 0.96} ${-w},${-L * 0.22} 0,0Z`;
    this.a = el('path', { d, 'stroke-width': 1.4, 'vector-effect': 'non-scaling-stroke' }, this.g);
    this.b = el('path', { d, transform: 'rotate(180)', 'stroke-width': 1.4, 'vector-effect': 'non-scaling-stroke' }, this.g);
    this.empty = !!opts.empty;
    this.set({ x: opts.x ?? 0, y: opts.y ?? 0 });
  }
  set(o = {}) {
    const st = (this.st = { x: 0, y: 0, phi: 0, rot: 0, stretch: 1, opacity: 1, fillOpacity: 0.32, tint: null, empty: this.empty, ...this.st, ...o });
    this.empty = st.empty;
    const dy = Math.cos(st.phi);
    const dz = Math.sin(st.phi);
    const sx = dz * 0.32;
    const sy = -dy * Math.cos(ELEV) + dz * Math.sin(ELEV);
    const k = Math.max(0.3, Math.hypot(sx, sy) / Math.cos(ELEV));
    const rot = deg(Math.atan2(sx, -sy)) + st.rot;
    setAttrs(this.g, {
      transform: `translate(${r2(st.x)},${r2(st.y)}) rotate(${r2(rot)}) scale(1,${r2(k * st.stretch)})`,
      opacity: st.opacity,
    });
    const ca = st.tint || (st.empty ? C.muted : C.phaseA);
    const cb = st.tint || (st.empty ? C.muted : C.phaseB);
    const fo = st.empty ? 0.06 : st.fillOpacity;
    setAttrs(this.a, { fill: ca, stroke: ca, 'fill-opacity': fo, 'stroke-dasharray': st.empty ? '4 3' : null });
    setAttrs(this.b, { fill: cb, stroke: cb, 'fill-opacity': fo, 'stroke-dasharray': st.empty ? '4 3' : null });
    return this;
  }
}

/** Two glowing yellow electrons that travel as a pair, with a deterministic trail. */
export class ElectronPair {
  constructor(parent, opts = {}) {
    this.g = el('g', {}, parent);
    this.trail = el(
      'polyline',
      { fill: 'none', stroke: C.yellow, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 },
      this.g
    );
    this.d1 = el('circle', { r: opts.r ?? 4.2, fill: C.yellow, filter: 'url(#efl-glow)' }, this.g);
    this.d2 = el('circle', { r: opts.r ?? 4.2, fill: C.yellow, filter: 'url(#efl-glow)' }, this.g);
  }
  place(x, y, o = {}) {
    const a = o.angle ?? 0;
    const gap = (o.gap ?? 9.5) / 2;
    const op = o.opacity ?? 1;
    setAttrs(this.d1, { cx: x - Math.cos(a) * gap, cy: y - Math.sin(a) * gap, opacity: op });
    setAttrs(this.d2, { cx: x + Math.cos(a) * gap, cy: y + Math.sin(a) * gap, opacity: op });
    if (!o.keepTrail) setAttrs(this.trail, { opacity: 0, points: null });
    return this;
  }
  split(p1, p2, opacity = 1) {
    setAttrs(this.d1, { cx: p1.x, cy: p1.y, opacity });
    setAttrs(this.d2, { cx: p2.x, cy: p2.y, opacity });
    setAttrs(this.trail, { opacity: 0, points: null });
    return this;
  }
  /** Move along a parametric path fn(s) → {x,y}. */
  along(fn, s, o = {}) {
    const p = fn(s);
    const e = 0.01;
    const p0 = fn(clamp(s - e));
    const p1 = fn(clamp(s + e));
    const angle = Math.atan2(p1.y - p0.y, p1.x - p0.x) + Math.PI / 2;
    this.place(p.x, p.y, { angle, gap: o.gap, opacity: o.opacity, keepTrail: true });
    const tr = o.trail ?? 0.16;
    if (s > 0.002 && s < 0.998 && tr > 0) {
      const pts = [];
      const a = Math.max(0, s - tr);
      for (let i = 0; i <= 10; i++) {
        const q = fn(lerp(a, s, i / 10));
        pts.push(`${r2(q.x)},${r2(q.y)}`);
      }
      setAttrs(this.trail, { points: pts.join(' '), opacity: 0.28 * (o.opacity ?? 1) });
    } else {
      setAttrs(this.trail, { opacity: 0, points: null });
    }
    return this;
  }
  hide() {
    setAttrs(this.d1, { opacity: 0 });
    setAttrs(this.d2, { opacity: 0 });
    setAttrs(this.trail, { opacity: 0, points: null });
    return this;
  }
}

/** Glowing curved arrow that "draws" from tail to head as p goes 0 → 1. */
export class CurvedArrow {
  constructor(parent, opts = {}) {
    this.color = opts.color || C.amber;
    this.g = el('g', { filter: 'url(#efl-glow)' }, parent);
    this.path = el(
      'path',
      { fill: 'none', stroke: this.color, 'stroke-width': opts.width ?? 2.6, 'stroke-linecap': 'round' },
      this.g
    );
    this.head = el('path', { d: 'M0,0 L-11,-5.5 L-8,0 L-11,5.5Z', fill: this.color }, this.g);
    this.lut = [];
    this.L = 1;
    if (opts.from && opts.to) this.geometry(opts.from, opts.to, opts.bend ?? 0.35);
    this.set(0, 0);
  }
  geometry(p0, p2, bend = 0.35) {
    const c = qCtrl(p0, p2, bend);
    const N = 48;
    const pts = [];
    let acc = 0;
    let prev = null;
    for (let i = 0; i <= N; i++) {
      const p = qPoint(p0, c, p2, i / N);
      if (prev) acc += Math.hypot(p.x - prev.x, p.y - prev.y);
      pts.push({ x: p.x, y: p.y, s: acc });
      prev = p;
    }
    this.lut = pts;
    this.L = acc || 1;
    setAttrs(this.path, {
      d: 'M' + pts.map((p) => `${r2(p.x)},${r2(p.y)}`).join(' L'),
      'stroke-dasharray': `${r2(this.L)} ${r2(this.L + 2)}`,
    });
    return this;
  }
  set(p, opacity = 1) {
    const k = clamp(p);
    setAttrs(this.path, { 'stroke-dashoffset': this.L * (1 - k), opacity: k > 0.001 ? opacity : 0 });
    const target = k * this.L;
    let i = 1;
    while (i < this.lut.length - 1 && this.lut[i].s < target) i++;
    const a = this.lut[i - 1] || { x: 0, y: 0, s: 0 };
    const b = this.lut[i] || a;
    const u = b.s > a.s ? clamp((target - a.s) / (b.s - a.s)) : 0;
    const x = lerp(a.x, b.x, u);
    const y = lerp(a.y, b.y, u);
    const ang = deg(Math.atan2(b.y - a.y, b.x - a.x));
    setAttrs(this.head, { transform: `translate(${r2(x)},${r2(y)}) rotate(${r2(ang)})`, opacity: k > 0.04 ? opacity : 0 });
    return this;
  }
}

/** Radial charge halo: hot pulsing red when concentrated, calm cyan when dispersed. */
export class Halo {
  constructor(parent) {
    this.id = nextId('halo');
    const defs = el('defs', {}, parent);
    const gr = el('radialGradient', { id: this.id }, defs);
    this.s0 = el('stop', { offset: '0%', 'stop-opacity': 0.62 }, gr);
    this.s1 = el('stop', { offset: '55%', 'stop-opacity': 0.22 }, gr);
    this.s2 = el('stop', { offset: '100%', 'stop-opacity': 0 }, gr);
    this.c = el('circle', { fill: `url(#${this.id})`, r: 0 }, parent);
  }
  set({ x, y, r = 40, heat = 1, t = 0, opacity = 1 }) {
    const col = mixColor(C.cyan, C.red, heat);
    [this.s0, this.s1, this.s2].forEach((s) => setAttrs(s, { 'stop-color': col }));
    const pulse = 1 + 0.08 * heat * Math.sin(2 * Math.PI * 6 * t);
    setAttrs(this.c, { cx: x, cy: y, r: Math.max(0, r * pulse), opacity });
    return this;
  }
}

/** Small potential-energy plot. Curves are fn(u ∈ [0,1]) → energy ∈ [0,1]. */
export class EnergyGraph {
  constructor(parent, x, y, w, h, opts = {}) {
    this.g = el('g', {}, parent);
    this.box = { x, y, w, h };
    this.pl = { x: x + 34, y: y + 28, w: w - 46, h: h - 52 };
    el('rect', { x, y, width: w, height: h, rx: 12, fill: C.panel2, stroke: C.grid }, this.g);
    text(this.g, x + 12, y + 18, opts.title || 'POTENTIAL ENERGY', { size: 11, weight: 700, fill: C.muted, spacing: '0.08em' });
    const { pl } = this;
    el('line', { x1: pl.x, y1: pl.y, x2: pl.x, y2: pl.y + pl.h, stroke: C.dim, 'stroke-width': 1.2 }, this.g);
    el('line', { x1: pl.x, y1: pl.y + pl.h, x2: pl.x + pl.w, y2: pl.y + pl.h, stroke: C.dim, 'stroke-width': 1.2 }, this.g);
    text(this.g, pl.x - 8, pl.y + 8, 'E', { size: 12, weight: 700, fill: C.muted, anchor: 'end' });
    text(this.g, pl.x + pl.w, pl.y + pl.h + 16, opts.xLabel || '', { size: 11, fill: C.muted, anchor: 'end' });
    this.curves = [];
  }
  pt(u, e) {
    const { pl } = this;
    return { x: pl.x + u * pl.w, y: pl.y + pl.h - clamp(e, -0.05, 1.05) * pl.h };
  }
  addCurve(fn, color, o = {}) {
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const p = this.pt(i / 60, fn(i / 60));
      pts.push(`${r2(p.x)},${r2(p.y)}`);
    }
    const base = el('polyline', { points: pts.join(' '), fill: 'none', stroke: color, 'stroke-width': 1.5, opacity: 0.22, 'stroke-dasharray': o.dash || null }, this.g);
    const live = el('polyline', { fill: 'none', stroke: color, 'stroke-width': 2.6, 'stroke-linejoin': 'round', 'stroke-dasharray': o.dash || null }, this.g);
    const dot = el('circle', { r: 4.5, fill: color, filter: 'url(#efl-glow)' }, this.g);
    let label = null;
    if (o.label) label = text(this.g, o.lx, o.ly, o.label, { size: 11, weight: 700, fill: color, anchor: o.anchor || 'start' });
    const c = { fn, base, live, dot, label };
    this.curves.push(c);
    return c;
  }
  set(t) {
    const u = clamp(t);
    this.curves.forEach((c) => {
      const n = Math.max(1, Math.round(60 * u));
      const pts = [];
      for (let i = 0; i <= n; i++) {
        const uu = (u * i) / n;
        const p = this.pt(uu, c.fn(uu));
        pts.push(`${r2(p.x)},${r2(p.y)}`);
      }
      setAttrs(c.live, { points: pts.join(' ') });
      const p = this.pt(u, c.fn(u));
      setAttrs(c.dot, { cx: p.x, cy: p.y });
    });
    return this;
  }
}

/** Horizontal bar meter with a label and value readout. */
export class Meter {
  constructor(parent, x, y, w, opts = {}) {
    this.g = el('g', {}, parent);
    this.w = w;
    this.color = opts.color || C.teal;
    this.label = text(this.g, x, y, opts.label || '', { size: 11.5, weight: 600, fill: C.muted });
    this.val = text(this.g, x + w, y, '', { size: 11.5, weight: 700, fill: C.text, anchor: 'end' });
    el('rect', { x, y: y + 6, width: w, height: 7, rx: 3.5, fill: C.grid }, this.g);
    this.fill = el('rect', { x, y: y + 6, width: 0, height: 7, rx: 3.5, fill: opts.color || C.teal }, this.g);
  }
  set(v, valueText = '', color = null) {
    setAttrs(this.fill, { width: this.w * clamp(v), fill: color || this.color });
    setText(this.val, valueText);
    return this;
  }
  setLabel(s) {
    setText(this.label, s);
    return this;
  }
}

/** A small rounded tag (e.g. "δ+", "Free rotation"). */
export class Tag {
  constructor(parent, x, y, str, opts = {}) {
    this.g = el('g', {}, parent);
    this.base = { color: opts.color || C.grid, fill: opts.fill || C.panel, text: opts.textColor || opts.color || C.text };
    this.rect = el('rect', { rx: 8, fill: opts.fill || C.panel, stroke: opts.color || C.grid, 'stroke-width': 1.2 }, this.g);
    this.t = text(this.g, 0, 0, str, { size: opts.size || 11.5, weight: 700, anchor: 'middle', baseline: 'central', fill: opts.color || C.text });
    this.size = opts.size || 11.5;
    this.set({ x, y, str });
  }
  set(o = {}) {
    this.st = { ...this.st, ...o };
    const { x, y, str, color, opacity = 1, fill } = this.st;
    if (str !== undefined) setText(this.t, str);
    const w = Math.max(26, String(this.st.str).length * this.size * 0.62 + 16);
    const h = this.size + 11;
    setAttrs(this.g, { transform: `translate(${r2(x)},${r2(y)})`, opacity });
    setAttrs(this.rect, { x: -w / 2, y: -h / 2, width: w, height: h, stroke: color || this.base.color, fill: fill || this.base.fill });
    setAttrs(this.t, { fill: color || this.base.text });
    return this;
  }
}
