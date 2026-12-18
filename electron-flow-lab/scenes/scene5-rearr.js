/**
 * Scene 5 — Carbocation Rearrangement (1,2-Hydride & 1,2-Methyl Shift)
 *
 * Toggle between 1,2-Hydride Shift and 1,2-Methyl Shift on a 2° carbocation
 * adjacent to a 3°/4° carbon, with live downhill Reaction Energy Diagram.
 * The migrating group lifts along an arc carrying BOTH yellow bonding electrons
 * (as H− or CH3−) into the empty 2p orbital, shifting + to the 3° carbon.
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
  POrbital,
  ElectronPair,
  CurvedArrow,
  Halo,
  EnergyGraph,
  Meter,
  Tag,
  seg,
  ease,
  bell,
  lerp,
  qPoint,
  mixColor,
} from '../core.js';

const MODES = {
  hydride: {
    groupSym: 'H',
    groupLabel: 'H',
    ionName: `H${MINUS} (Hydride: 1p + 2e${MINUS})`,
    beforeEq: '2° Carbocation (4 α-H)',
    afterEq: '3° Carbocation (8 α-H)',
    alphaBefore: 4,
    alphaAfter: 8,
  },
  methyl: {
    groupSym: 'C',
    groupLabel: 'CH₃',
    ionName: `CH₃${MINUS} (Methide: + 2e${MINUS})`,
    beforeEq: '2° Carbocation (3 α-H)',
    afterEq: '3° Carbocation (7 α-H)',
    alphaBefore: 3,
    alphaAfter: 7,
  },
};

export default {
  id: 'carbocation-rearr',
  pill: '1,2-Shift',
  title: '5. Carbocation Rearrangement (1,2-Hydride & 1,2-Methyl Shift)',
  toggles: [
    {
      key: 'shift',
      label: 'Shift Type',
      default: 'hydride',
      options: [
        { value: 'hydride', label: '1,2-Hydride Shift (H⁻)' },
        { value: 'methyl', label: '1,2-Methyl Shift (CH₃⁻)' },
      ],
    },
  ],
  predict: {
    q: 'Does H move as H+ (no electrons) or H- (with 2 electrons)?',
    options: ['H+', 'H-'],
    correct: 1,
    why: 'The empty 2p orbital on C+ needs electrons — the migrating group brings its entire σ electron pair (H−).',
  },
  captions: (opts) => {
    const m = MODES[opts.shift || 'hydride'];
    return [
      {
        at: 0,
        lines: [
          `Next: ${m.groupLabel} will hop from C1 to C2⁺, carrying BOTH of its σ bonding electrons as ${m.ionName}.`,
          `Why: Moving ${m.groupLabel} turns an unstable ${m.beforeEq} into a much more stable ${m.afterEq}.`,
          'Watch the energy curve drop sharply downhill once the + charge lands on C1.',
        ],
      },
      {
        at: 0.35,
        lines: [
          `The C1–${m.groupLabel} σ bond breaks and BOTH yellow bonding electrons ride with ${m.groupLabel} toward C2’s empty 2p orbital.`,
          `Why the arrow starts on the bond (not on +): Curved arrows always track moving electrons, never empty positive charges.`,
        ],
      },
      {
        at: 0.7,
        lines: [
          `Mid-flight (3-center-2-electron bridge): ${m.groupLabel} partially bonds to both C1 and C2 using the same 2 electrons.`,
          'As those 2 electrons leave C1 to fill C2’s empty 2p orbital, the empty orbital and +1 charge transfer onto C1.',
        ],
      },
      {
        at: 1.0,
        lines: [
          `Result: ${m.groupLabel} locks onto C2, leaving a ${m.afterEq} on C1 — the red halo cools and energy slides downhill!`,
          `Why it happens spontaneously: Jumping from ${m.alphaBefore} α-H to ${m.alphaAfter} α-H gives far stronger hyperconjugation.`,
        ],
      },
    ];
  },
  trap: 'Rearrangement happens ONLY when the new carbocation is strictly more stable (migratory aptitude: H > Ph > Me).',

  create(layer, opts) {
    const m = MODES[opts.shift || 'hydride'];

    /* ---- Left Main Stage ---- */
    const pMain = panel(layer, 12, 12, 502, 406, '1,2-MIGRATION WITH σ BONDING PAIR');
    const stateTag = new Tag(pMain, 418, 28, '2° Carbocation', { color: C.red });

    const cL = { x: 186, y: 252 }; // C1: starts sp3, becomes 3° C+
    const cR = { x: 350, y: 252 }; // C2: starts 2° C+, becomes sp3

    const haloL = new Halo(pMain);
    const haloR = new Halo(pMain);

    const orbL = new POrbital(pMain, { x: cL.x, y: cL.y, len: 56, w: 15, empty: true });
    const orbR = new POrbital(pMain, { x: cR.x, y: cR.y, len: 56, w: 15, empty: true });

    // Fixed substituents on C_L: two CH3 groups -> becomes 3° C+ after shift!
    const lSub1 = { x: 96, y: 204 };
    const lSub2 = { x: 96, y: 310 };
    new Bond(pMain).set(cL, lSub1, { r1: 18, r2: 19 });
    new Bond(pMain).set(cL, lSub2, { r1: 18, r2: 19 });
    new Atom(pMain, 'C', lSub1.x, lSub1.y, { r: 19, label: 'CH₃', size: 11.5 });
    new Atom(pMain, 'C', lSub2.x, lSub2.y, { r: 19, label: 'CH₃', size: 11.5 });

    // Fixed substituents on C_R: one H + one CH3 (so C_R starts as 2° C+)
    const rSub1 = { x: 438, y: 204 };
    const rSub2 = { x: 438, y: 310 };
    new Bond(pMain).set(cR, rSub1, { r1: 18, r2: 12 });
    new Bond(pMain).set(cR, rSub2, { r1: 18, r2: 19 });
    new Atom(pMain, 'H', rSub1.x, rSub1.y);
    new Atom(pMain, 'C', rSub2.x, rSub2.y, { r: 19, label: 'CH₃', size: 11.5 });

    // Central C1–C2 bond
    new Bond(pMain).set(cL, cR, { r1: 18, r2: 18 });

    // Old C1–G bond, 3c-2e dashed bridge lines, and new C2–G bond
    const bOld = new Bond(pMain, { color: C.amber });
    const bNew = new Bond(pMain, { color: C.cyan });

    // Curved arrow from C1–G bond midpoint into C2 empty 2p lobe
    const arrow = new CurvedArrow(pMain, {
      from: { x: cL.x + 8, y: 196 },
      to: { x: cR.x - 10, y: 178 },
      bend: -0.46,
    });

    // Migrating electron pair + migrating atom/group G
    const pair = new ElectronPair(pMain);
    const gStart = { x: cL.x, y: 144 };
    const gCtrl = { x: (cL.x + cR.x) / 2, y: 80 };
    const gEnd = { x: cR.x, y: 144 };
    const gRadius = m.groupLabel === 'H' ? 14 : 20;
    const gAtom = new Atom(pMain, m.groupSym, gStart.x, gStart.y, {
      r: gRadius,
      label: m.groupLabel,
      color: C.amber,
      size: m.groupLabel === 'H' ? 13 : 11.5,
    });

    const aCL = new Atom(pMain, 'C', cL.x, cL.y, { r: 18, label: 'C1' });
    const aCR = new Atom(pMain, 'C', cR.x, cR.y, { r: 18, label: 'C2' });

    const lblCL = text(pMain, cL.x, 336, 'C1 (3° Center)', { size: 11.5, weight: 700, fill: C.muted, anchor: 'middle' });
    const lblCR = text(pMain, cR.x, 336, 'C2 (2° Center)', { size: 11.5, weight: 700, fill: C.red, anchor: 'middle' });

    const tsTag = new Tag(pMain, 268, 72, `3c–2e TS · ${m.groupLabel} carries 2e${MINUS}`, { color: C.amber });
    const footNote = text(pMain, 263, 396, '', { size: 11.5, weight: 700, fill: C.cyan, anchor: 'middle' });

    /* ---- Right-Top: Reaction Coordinate Energy Diagram ---- */
    // Downhill curve: 0.72 (2° C+) -> small TS barrier 0.83 at u=0.45 -> 0.22 (3° C+)
    const eCurve = (u) => {
      const base = lerp(0.72, 0.22, ease(u));
      const bump = 0.22 * Math.exp(-Math.pow((u - 0.44) / 0.18, 2));
      return Math.min(0.92, base + bump);
    };
    const graph = new EnergyGraph(layer, 526, 12, 302, 214, {
      title: 'ENERGY PROFILE (2° C⁺ → 3° C⁺)',
      xLabel: '1,2-Shift',
    });
    graph.addCurve(eCurve, C.teal, { label: '2° C⁺ (High E)', lx: 564, ly: 76 });
    text(layer, 682, 56, '3c–2e TS', { size: 11, weight: 700, fill: C.amber, anchor: 'middle' });
    text(layer, 814, 172, '3° C⁺ (Low E)', { size: 11, weight: 700, fill: C.cyan, anchor: 'end' });

    /* ---- Right-Bottom: Driving Force & Migratory Aptitude ---- */
    const pInfo = panel(layer, 526, 238, 302, 180, 'DRIVING FORCE & MIGRATORY APTITUDE');
    const mAlpha = new Meter(pInfo, 542, 268, 270, { label: 'Stabilizing α-Hydrogens', color: C.cyan });
    text(pInfo, 542, 326, 'JEE Migratory Aptitude Priority:', { size: 11, weight: 700, fill: C.muted });
    text(pInfo, 542, 346, `${MINUS}H  >  ${MINUS}Ph (Aryl)  >  3° > 2° > 1° > ${MINUS}CH₃`, {
      size: 12,
      weight: 800,
      fill: C.amber,
    });
    text(pInfo, 542, 376, 'Why? Smaller / π-rich group bridges the', { size: 11, fill: C.muted });
    text(pInfo, 542, 394, '3c–2e transition state with lower barrier.', { size: 11, fill: C.muted });

    const pairArc = (s) => {
      const gp = qPoint(gStart, gCtrl, gEnd, s);
      return { x: gp.x, y: gp.y + gRadius + 8 };
    };

    return {
      update(t) {
        const pArr = seg(t, 0.05, 0.28);
        const u = ease(seg(t, 0.22, 0.84));
        const inFlight = u > 0.04 && u < 0.96;

        arrow.set(pArr, 1 - seg(t, 0.52, 0.72));

        // Migrating group position along quadratic arc (carries 2 bonding electrons; +1 is shared as δ+ on C1 & C2)
        const gp = qPoint(gStart, gCtrl, gEnd, u);
        gAtom.move(gp.x, gp.y);
        gAtom.charge('');

        // Bonding electron pair rides directly under G along the arc!
        if (u <= 0.01) {
          pair.place(cL.x, (cL.y + gStart.y) / 2, { angle: 0, gap: 9.5 });
        } else if (u >= 0.99) {
          pair.place(cR.x, (cR.y + gEnd.y) / 2, { angle: 0, gap: 9.5 });
        } else {
          pair.along(pairArc, u, { gap: 9.5, trail: 0.2 });
        }

        // Old C1–G bond breaks -> 3c-2e dashed partial bonds -> New C2–G bond forms
        bOld.set(cL, gp, {
          r1: 18,
          r2: gRadius,
          sigmaOpacity: 1 - seg(u, 0.1, 0.85),
          sigmaDash: u > 0.12 ? '4 4' : null,
        });
        bNew.set(cR, gp, {
          r1: 18,
          r2: gRadius,
          sigmaOpacity: seg(u, 0.15, 0.9),
          sigmaDash: u < 0.88 ? '4 4' : null,
        });

        // Empty 2p orbital transfers from C2 (right) to vacated C1 (left)
        orbR.set({ opacity: 1 - u, stretch: lerp(1, 0.55, u), empty: true });
        orbL.set({ opacity: u, stretch: lerp(0.55, 1, u), empty: true });

        // Charge halo transfers from C2 (hot red 2°) to vacated C1 (cooler 3°)
        haloR.set({
          x: cR.x,
          y: cR.y,
          r: 50 * (1 - u),
          heat: 0.95,
          t,
          opacity: 0.92 * (1 - u),
        });
        haloL.set({
          x: cL.x,
          y: cL.y,
          r: 42 * u,
          heat: 0.3,
          t,
          opacity: 0.88 * u,
        });

        aCR.charge(u < 0.7 ? (inFlight ? 'δ+' : '+') : '', 1 - u, C.red);
        aCL.charge(u > 0.3 ? (inFlight ? 'δ+' : '+') : '', u, inFlight ? C.amber : C.red);

        setAttrs(lblCR, { fill: u < 0.5 ? C.red : C.muted });
        setAttrs(lblCL, { fill: u > 0.5 ? C.cyan : C.muted });

        tsTag.set({ opacity: bell(t, 0.24, 0.82) });

        if (u > 0.88) {
          stateTag.set({ str: m.afterEq, color: C.cyan });
          setText(footNote, `Shift complete! + moved to 3° C1 (${m.alphaAfter} α-H) — downhill & irreversible`);
          setAttrs(footNote, { fill: C.cyan });
        } else if (inFlight) {
          stateTag.set({ str: '3c–2e Transition State', color: C.amber });
          setText(footNote, `${m.groupLabel} carries BOTH yellow σ electrons (${m.ionName}) into C2’s empty 2p`);
          setAttrs(footNote, { fill: C.amber });
        } else {
          stateTag.set({ str: m.beforeEq, color: C.red });
          setText(footNote, `2° C2⁺ (${m.alphaBefore} α-H) sits next to a more substituted carbon — primed to shift`);
          setAttrs(footNote, { fill: C.muted });
        }

        graph.set(t);
        const curAlpha = Math.round(lerp(m.alphaBefore, m.alphaAfter, u));
        mAlpha.set(curAlpha / 9, `${curAlpha} α-H`, mixColor(C.red, C.cyan, u));
      },
    };
  },
};
