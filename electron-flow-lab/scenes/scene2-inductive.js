/**
 * Scene 2 — Inductive Effect (-I / +I & Distance Decay)
 *
 * Chain C4–C3–C2–C1–X with substituent toggles (-NO2, -F, -CH3, -C(CH3)3),
 * shifting sigma electron clouds, distance-attenuated dipole arrowheads,
 * partial charge badges (δ+, δδ+, δδδ+, ≈0), and per-carbon pull meters.
 */
import {
  C,
  MINUS,
  el,
  text,
  panel,
  setAttrs,
  setText,
  Atom,
  Bond,
  ElectronPair,
  Halo,
  Meter,
  Tag,
  seg,
  ease,
  lerp,
} from '../core.js';

const GROUPS = {
  NO2: { label: 'NO₂', dir: 1, mag: 1.0, color: C.red, tag: `${MINUS}I Strong Pull`, xChg: `δ${MINUS}`, cChg: '+' },
  F: { label: 'F', dir: 1, mag: 0.78, color: '#8ee6a0', tag: `${MINUS}I Halide Pull`, xChg: `δ${MINUS}`, cChg: '+' },
  CH3: { label: 'CH₃', dir: -1, mag: 0.48, color: C.cyan, tag: '+I Alkyl Push', xChg: 'δ+', cChg: MINUS },
  tBu: { label: 't-Bu', dir: -1, mag: 0.68, color: C.teal, tag: '+I Strong Push', xChg: 'δ+', cChg: MINUS },
};

// Distance attenuation from C1–X (index 3) back to C4–C3 (index 0)
const BOND_DECAY = [0.05, 0.16, 0.42, 1.0];
const ATOM_DECAY = [0.04, 0.16, 0.42, 1.0]; // C4, C3, C2, C1

export default {
  id: 'inductive-decay',
  pill: 'Inductive (±I)',
  title: `2. Inductive Effect (${MINUS}I / +I & Distance Decay)`,
  toggles: [
    {
      key: 'group',
      label: 'Group X',
      default: 'NO2',
      options: [
        { value: 'NO2', label: `${MINUS}NO₂ (Strong ${MINUS}I)` },
        { value: 'F', label: `${MINUS}F (${MINUS}I)` },
        { value: 'CH3', label: `${MINUS}CH₃ (+I)` },
        { value: 'tBu', label: `${MINUS}C(CH₃)₃ (Strong +I)` },
      ],
    },
  ],
  predict: {
    q: 'Which carbon feels almost ZERO inductive pull?',
    options: ['C1', 'C2', 'C4'],
    correct: 2,
    why: 'σ-bond polarization drops ~60% across every C–C bond and becomes negligible past C3.',
  },
  captions: (opts) => {
    const g = GROUPS[opts.group || 'NO2'];
    const isPull = g.dir > 0;
    return [
      {
        at: 0,
        lines: [
          isPull
            ? `Next: ${g.label} will tug the C1–X σ bonding electrons toward itself along the carbon chain.`
            : `Next: ${g.label} will push σ bonding electron density away from itself into C1.`,
          isPull
            ? `Why: ${g.label} is more electron-hungry (electronegative) than carbon, polarizing each σ bond.`
            : `Why: Alkyl groups are less electronegative than sp³ chain carbons and release σ density (+I).`,
          'Watch how quickly that pull/push fades with every extra carbon bond.',
        ],
      },
      {
        at: 0.35,
        lines: [
          isPull
            ? `The C1–X σ electron pair shifts closer to ${g.label} (${MINUS}I pull), leaving C1 electron-poor (δ+).`
            : `The C1–X σ electron pair shifts toward C1 (+I push), making C1 slightly electron-rich (δ${MINUS}).`,
          'Only σ electrons shift slightly off-center — no bond breaks and no electrons jump to a new atom.',
          'Why C1 feels it most: C1 is bonded directly to the polarizing group.',
        ],
      },
      {
        at: 0.7,
        lines: [
          isPull
            ? `Electron-poor C1 now pulls slightly on the C2–C1 σ pair (giving C2 δδ+), which barely tugs C3 (δδδ+).`
            : `Electron-rich C1 gently pushes the C2–C1 σ pair toward C2 (δδ${MINUS}), with only a tiny ripple on C3.`,
          'Why it weakens: Each σ bond holds its electrons tightly, cutting the shift by more than half per step.',
        ],
      },
      {
        at: 1.0,
        lines: [
          'At C4 (4 σ bonds away), the σ electron pair barely moves (< 5%) — inductive charge is effectively ZERO.',
          'Why this matters in JEE: Unlike resonance (which travels across conjugated rings), ±I dies out after C3.',
        ],
      },
    ];
  },
  trap: 'Inductive effect acts ONLY through σ-bonds and becomes negligible after C3.',

  create(layer, opts) {
    const g = GROUPS[opts.group || 'NO2'];
    const isPull = g.dir > 0;

    /* ---- Top Chain Stage ---- */
    const pChain = panel(layer, 12, 12, 816, 246, 'CARBON σ-CHAIN POLARIZATION & DISTANCE DECAY');
    new Tag(pChain, 742, 28, g.tag, { color: isPull ? C.red : C.cyan });

    const yC = 148;
    const xs = [115, 250, 385, 520, 675]; // C4, C3, C2, C1, X

    // Charge halos under C4..C1 and X
    const halos = xs.map(() => new Halo(pChain));

    // Shifting sigma-cloud capsules on the 4 bonds
    const clouds = [0, 1, 2, 3].map(() =>
      el(
        'ellipse',
        { cy: yC, rx: 42, ry: 13, fill: isPull ? C.amber : C.cyan, opacity: 0.14 },
        pChain
      )
    );

    // Bonds & sigma electron pairs
    const bonds = [0, 1, 2, 3].map((i) => {
      const b = new Bond(pChain);
      b.set({ x: xs[i], y: yC }, { x: xs[i + 1], y: yC }, { r1: 18, r2: i === 3 ? 23 : 18 });
      return b;
    });
    const pairs = [0, 1, 2, 3].map(() => new ElectronPair(pChain));

    // Shrinking dipole arrowheads above each bond
    const chevrons = [0, 1, 2, 3].map(() =>
      el(
        'path',
        {
          d: 'M-7,-6 L5,0 L-7,6 M1,-6 L13,0 L1,6',
          fill: 'none',
          stroke: isPull ? C.red : C.cyan,
          'stroke-width': 2.2,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          opacity: 0,
        },
        pChain
      )
    );

    // Atoms C4, C3, C2, C1 and X
    const cNames = ['C4', 'C3', 'C2', 'C1'];
    cNames.map((nm, i) => {
      text(pChain, xs[i], yC + 38, nm, { size: 12.5, weight: 700, fill: C.muted, anchor: 'middle' });
      return new Atom(pChain, 'C', xs[i], yC, { r: 18 });
    });
    text(pChain, xs[4], yC + 42, g.dir > 0 ? 'EWG (Pulls e⁻)' : 'EDG (Pushes e⁻)', {
      size: 11.5,
      weight: 700,
      fill: isPull ? C.red : C.cyan,
      anchor: 'middle',
    });
    new Atom(pChain, opts.group === 'F' ? 'F' : 'C', xs[4], yC, {
      r: 23,
      label: g.label,
      color: g.color,
      size: g.label.length > 3 ? 11 : 13,
    });

    // Partial charge tags above C4..C1 and X
    const cTags = [0, 1, 2, 3].map((i) => new Tag(pChain, xs[i], 76, '0', { size: 11.5 }));
    const xTag = new Tag(pChain, xs[4], 76, '0', { size: 11.5 });

    // Negligible zone bracket under C4
    el('line', { x1: 68, y1: 212, x2: 162, y2: 212, stroke: C.teal, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, pChain);
    const fadeNote = text(pChain, 220, 236, ' Relay dies ~60% per σ-bond → C4 feels ≈ 0 inductive effect', {
      size: 11.5,
      weight: 600,
      fill: C.teal,
    });

    /* ---- Bottom-Left: Per-Carbon Polarization Meters ---- */
    const pMeters = panel(layer, 12, 270, 456, 148, 'RELATIVE σ-POLARIZATION BY CARBON');
    const meterColor = isPull ? C.red : C.cyan;
    const mC1 = new Meter(pMeters, 26, 308, 426, { label: 'C1 (1 bond from X — Maximum)', color: meterColor });
    const mC2 = new Meter(pMeters, 26, 337, 426, { label: 'C2 (2 bonds — Moderate)', color: meterColor });
    const mC3 = new Meter(pMeters, 26, 366, 426, { label: 'C3 (3 bonds — Weak)', color: meterColor });
    const mC4 = new Meter(pMeters, 26, 395, 426, { label: 'C4 (4 bonds — Negligible)', color: C.muted });

    /* ---- Bottom-Right: JEE Priority Card ---- */
    const pRef = panel(layer, 480, 270, 348, 148, `JEE MAIN ${MINUS}I & +I PRIORITY ORDER`);
    text(pRef, 494, 304, `${MINUS}I Pull (EWG):`, { size: 11.5, weight: 700, fill: C.red });
    text(pRef, 494, 323, `${MINUS}NR₃⁺ > ${MINUS}NO₂ > ${MINUS}CN > ${MINUS}COOH > ${MINUS}F > ${MINUS}Cl > ${MINUS}OH`, {
      size: 11.5,
      weight: 600,
      fill: C.text,
    });
    text(pRef, 494, 354, '+I Push (EDG):', { size: 11.5, weight: 700, fill: C.cyan });
    text(pRef, 494, 373, `${MINUS}O${MINUS} > ${MINUS}C(CH₃)₃ > ${MINUS}CH(CH₃)₂ > ${MINUS}C₂H₅ > ${MINUS}CH₃`, {
      size: 11.5,
      weight: 600,
      fill: C.text,
    });
    text(pRef, 494, 403, 'Within ±I (DNP Rule): Distance > Number > Power!', {
      size: 11,
      weight: 700,
      fill: C.amber,
    });

    return {
      update(t) {
        // Progressive wave from X (bond 3) back to C4–C3 (bond 0)
        const bondWindows = [
          [0.48, 0.92],
          [0.32, 0.82],
          [0.18, 0.68],
          [0.04, 0.52],
        ];

        for (let i = 0; i < 4; i++) {
          const u = ease(seg(t, bondWindows[i][0], bondWindows[i][1]));
          const mid = (xs[i] + xs[i + 1]) / 2;
          const shift = g.dir * g.mag * BOND_DECAY[i] * 38 * u;

          pairs[i].place(mid + shift, yC, { angle: Math.PI / 2, gap: 9 });
          setAttrs(clouds[i], {
            cx: mid + shift * 0.85,
            rx: lerp(42, 34 + 12 * BOND_DECAY[i], u),
            opacity: 0.12 + 0.18 * BOND_DECAY[i] * g.mag * u,
          });

          // Dipole chevron above bond
          const scale = 0.48 + 0.62 * BOND_DECAY[i] * g.mag;
          const flip = g.dir > 0 ? scale : -scale;
          setAttrs(chevrons[i], {
            transform: `translate(${mid.toFixed(1)},114) scale(${flip.toFixed(2)},${scale.toFixed(2)})`,
            opacity: u * (0.22 + 0.78 * BOND_DECAY[i]),
          });
        }

        // Atom halos & partial charge badges (C4..C1)
        const labels = ['≈ 0', `δδδ${g.cChg}`, `δδ${g.cChg}`, `δ${g.cChg}`];
        for (let i = 0; i < 4; i++) {
          const u = ease(seg(t, bondWindows[i][0], bondWindows[i][1]));
          const strength = ATOM_DECAY[i] * g.mag * u;
          halos[i].set({
            x: xs[i],
            y: yC,
            r: 18 + 30 * strength,
            heat: isPull ? 0.92 : 0.08,
            t,
            opacity: i === 0 ? 0.15 * u : 0.2 + 0.75 * strength,
          });
          const active = u > 0.15;
          cTags[i].set({
            str: active ? labels[i] : '0',
            y: lerp(84, 72 - 6 * ATOM_DECAY[i], u),
            color: !active ? C.dim : i === 0 ? C.teal : isPull ? C.red : C.cyan,
            opacity: 0.45 + 0.55 * u,
          });
        }

        // Substituent X halo & badge
        const uX = ease(seg(t, 0.04, 0.52));
        halos[4].set({
          x: xs[4],
          y: yC,
          r: 24 + 26 * g.mag * uX,
          heat: isPull ? 0.08 : 0.92,
          t,
          opacity: 0.25 + 0.7 * g.mag * uX,
        });
        xTag.set({
          str: uX > 0.12 ? g.xChg : '0',
          y: lerp(84, 68, uX),
          color: uX > 0.12 ? (isPull ? C.cyan : C.red) : C.dim,
          opacity: 0.5 + 0.5 * uX,
        });

        setAttrs(fadeNote, { opacity: 0.4 + 0.6 * seg(t, 0.5, 0.95) });

        // Bottom meters
        const u1 = ease(seg(t, 0.04, 0.52)) * g.mag;
        const u2 = ease(seg(t, 0.18, 0.68)) * g.mag;
        const u3 = ease(seg(t, 0.32, 0.82)) * g.mag;
        const u4 = ease(seg(t, 0.48, 0.92)) * g.mag;
        mC1.set(1.0 * u1, `${Math.round(100 * u1)}%`);
        mC2.set(0.42 * u2, `${Math.round(42 * u2)}%`);
        mC3.set(0.16 * u3, `${Math.round(16 * u3)}%`);
        mC4.set(0.04 * u4, u4 > 0.2 ? '< 4% (≈ 0)' : '0%');
      },
    };
  },
};
