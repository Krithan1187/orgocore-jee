/**
 * Scene 4 — Hyperconjugation (No-Bond Resonance)
 *
 * Toggles: 3° (9 α-H), 2° (6 α-H), 1° (3 α-H), CH3+ (0 α-H).
 * Scrubbing tilts an aligned Cα–H σ-cloud sideways into the empty vertical
 * 2p orbital on C+, forming a dashed partial C=C bond while H+ hovers with
 * no bond and the red instability halo shrinks proportionally to α-H count.
 */
import {
  C,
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
  Meter,
  Tag,
  seg,
  ease,
  lerp,
  mixColor,
} from '../core.js';

const SPECIES = {
  tert: {
    name: '(CH₃)₃C⁺ · 3° Carbocation',
    nAlpha: 9,
    leftTop: 'CH₃',
    leftBot: 'CH₃',
    hasCalpha: true,
    activeGroups: 3,
  },
  sec: {
    name: '(CH₃)₂CH⁺ · 2° Carbocation',
    nAlpha: 6,
    leftTop: 'CH₃',
    leftBot: 'H',
    hasCalpha: true,
    activeGroups: 2,
  },
  prim: {
    name: 'CH₃CH₂⁺ · 1° Carbocation',
    nAlpha: 3,
    leftTop: 'H',
    leftBot: 'H',
    hasCalpha: true,
    activeGroups: 1,
  },
  methyl: {
    name: 'CH₃⁺ · Methyl Carbocation',
    nAlpha: 0,
    leftTop: 'H',
    leftBot: 'H',
    hasCalpha: false,
    activeGroups: 0,
  },
};

export default {
  id: 'hyperconjugation',
  pill: 'Hyperconjugation',
  title: '4. Hyperconjugation (σ → Empty p “No-Bond Resonance”)',
  toggles: [
    {
      key: 'cat',
      label: 'Carbocation',
      default: 'tert',
      options: [
        { value: 'tert', label: '3° (9 α-H)' },
        { value: 'sec', label: '2° (6 α-H)' },
        { value: 'prim', label: '1° (3 α-H)' },
        { value: 'methyl', label: 'CH₃⁺ (0 α-H)' },
      ],
    },
  ],
  predict: {
    q: 'Which carbocation has the most stabilizing α-H?',
    options: ['3°', '2°', '1°'],
    correct: 0,
    why: 'Three attached −CH₃ groups supply 9 α-C–H σ bonds (10 no-bond structures) to disperse +1 charge.',
  },
  captions: (opts) => {
    const sp = SPECIES[opts.cat || 'tert'];
    if (!sp.hasCalpha) {
      return [
        {
          at: 0,
          lines: [
            'CH₃⁺ has ZERO α-carbons — its three C–H bonds lie in the nodal plane (90° to empty 2p).',
            'A hot pulsing red halo traps 100% of the +1 charge on the central carbon.',
          ],
        },
        {
          at: 0.35,
          lines: [
            'Orthogonal C–H σ bonds directly on C⁺ CANNOT overlap sideways with its own 2p orbital.',
            'No σ → 2p electron donation is geometrically possible.',
          ],
        },
        {
          at: 0.7,
          lines: [
            'Zero α-H = ZERO hyperconjugative structures.',
            'The empty 2p orbital stays completely vacant and high in energy.',
          ],
        },
        {
          at: 1.0,
          lines: [
            'CH₃⁺ remains acutely unstable (hot red halo unchanged).',
            'Switch to 1°, 2°, or 3° to add sp³ Cα–H donors and watch the halo cool.',
          ],
        },
      ];
    }
    return [
      {
        at: 0,
        lines: [
          `${sp.name}: C⁺ carries an empty vertical 2p orbital and a hot red + halo.`,
          `Adjacent sp³ Cα holds a Cα–H σ bond aligned parallel to the empty 2p lobe.`,
        ],
      },
      {
        at: 0.35,
        lines: [
          'Because Cα–H is parallel to the empty 2p orbital, its σ electron cloud tilts sideways.',
          'Electrons begin leaking from the filled Cα–H σ orbital into the vacant 2p sink.',
        ],
      },
      {
        at: 0.7,
        lines: [
          'A partial C=C π bond forms while Hδ+ hovers nearby without a full covalent line.',
          'This σ(C–H) → p(empty) delocalization is called “No-Bond Resonance”.',
        ],
      },
      {
        at: 1.0,
        lines: [
          `All ${sp.nAlpha} α-H atoms take turns sharing the + load (${sp.nAlpha + 1} contributors total).`,
          `More α-H = cooler, smaller charge halo = strictly lower potential energy.`,
        ],
      },
    ];
  },
  trap: 'Count α-H ONLY on sp3 carbons directly attached to C+ or C=C.',

  create(layer, opts) {
    const sp = SPECIES[opts.cat || 'tert'];

    /* ---- Left Main Stage ---- */
    const pMain = panel(layer, 12, 12, 512, 406, 'σ(Cα–H) → EMPTY 2p DELOCALIZATION');
    const topTag = new Tag(
      pMain,
      430,
      28,
      sp.nAlpha > 0 ? `${sp.nAlpha} α-H Donors` : '0 α-H · No Overlap',
      { color: sp.nAlpha > 0 ? C.cyan : C.red }
    );

    const cPlus = { x: 256, y: 236 };
    const halo = new Halo(pMain);

    // Sideways hyperconjugative overlap bridge (between C+ 2p and Cα-H sigma)
    const overlapBridge = el('path', { fill: C.cyan, opacity: 0 }, pMain);

    // Empty vertical 2p orbital on C+
    const emptyOrb = new POrbital(pMain, { x: cPlus.x, y: cPlus.y, len: 56, w: 16, empty: true });

    // Left substituent arms on C+
    const lTop = { x: 142, y: 170 };
    const lBot = { x: 142, y: 302 };
    const bLTop = new Bond(pMain);
    const bLBot = new Bond(pMain);
    bLTop.set(cPlus, lTop, { r1: 18, r2: sp.leftTop === 'H' ? 12 : 20 });
    bLBot.set(cPlus, lBot, { r1: 18, r2: sp.leftBot === 'H' ? 12 : 20 });

    const aLTop = new Atom(pMain, sp.leftTop === 'H' ? 'H' : 'C', lTop.x, lTop.y, {
      r: sp.leftTop === 'H' ? 12 : 20,
      label: sp.leftTop,
      color: sp.leftTop === 'CH₃' ? C.teal : null,
    });
    const aLBot = new Atom(pMain, sp.leftBot === 'H' ? 'H' : 'C', lBot.x, lBot.y, {
      r: sp.leftBot === 'H' ? 12 : 20,
      label: sp.leftBot,
      color: sp.leftBot === 'CH₃' ? C.teal : null,
    });
    if (sp.leftTop === 'CH₃') {
      text(pMain, lTop.x - 30, lTop.y + 4, '3 α-H', { size: 11, weight: 700, fill: C.teal, anchor: 'end' });
    }
    if (sp.leftBot === 'CH₃') {
      text(pMain, lBot.x - 30, lBot.y + 4, '3 α-H', { size: 11, weight: 700, fill: C.teal, anchor: 'end' });
    }

    // Right arm: either sp3 Cα with aligned vertical Cα-H, or plain H for CH3+
    const cAlpha = { x: 394, y: 236 };
    const bRight = new Bond(pMain);

    let sigmaCloud = null;
    let bAlignedCH = null;
    let hAligned = null;
    let hHalo = null;
    let sigmaPair = null;
    let arrow = null;
    let noBondLabel = null;

    if (sp.hasCalpha) {
      hHalo = new Halo(pMain);
      // Glowing Cα–H sigma orbital lobe
      sigmaCloud = el(
        'ellipse',
        { cx: cAlpha.x, cy: 184, rx: 14, ry: 38, fill: C.phaseA, opacity: 0.28, stroke: C.phaseA, 'stroke-width': 1.2 },
        pMain
      );

      // Spectator H's on Cα
      const hS1 = { x: 462, y: 198 };
      const hS2 = { x: 462, y: 280 };
      new Bond(pMain).set(cAlpha, hS1, { r1: 18, r2: 12 });
      new Bond(pMain).set(cAlpha, hS2, { r1: 18, r2: 12 });
      new Atom(pMain, 'H', hS1.x, hS1.y);
      new Atom(pMain, 'H', hS2.x, hS2.y);

      bAlignedCH = new Bond(pMain, { color: C.cyan });
      bRight.set(cPlus, cAlpha, { r1: 18, r2: 18 });

      sigmaPair = new ElectronPair(pMain);
      arrow = new CurvedArrow(pMain, {
        from: { x: cAlpha.x - 8, y: 180 },
        to: { x: 325, y: 214 },
        bend: 0.42,
      });

      new Atom(pMain, 'C', cAlpha.x, cAlpha.y, { r: 18, label: 'Cα', color: C.teal });
      text(pMain, cAlpha.x, 276, 'sp³ α-Carbon', { size: 11, weight: 700, fill: C.teal, anchor: 'middle' });
      hAligned = new Atom(pMain, 'H', cAlpha.x, 132, { color: C.cyan });
      noBondLabel = text(pMain, cAlpha.x + 26, 126, '“No-bond” H⁺', {
        size: 11.5,
        weight: 700,
        fill: C.amber,
        opacity: 0,
      });
    } else {
      // CH3+: 3rd H directly on C+
      const hR = { x: 378, y: 236 };
      bRight.set(cPlus, hR, { r1: 18, r2: 12 });
      new Atom(pMain, 'H', hR.x, hR.y);
      text(pMain, 378, 266, '90° to 2p (0% overlap)', { size: 11, weight: 700, fill: C.red, anchor: 'middle' });
    }

    const cPlusAtom = new Atom(pMain, 'C', cPlus.x, cPlus.y, { r: 18 });
    text(pMain, cPlus.x, 316, 'sp² Carbocation (C⁺)', { size: 11.5, weight: 700, fill: C.muted, anchor: 'middle' });
    const stageFoot = text(pMain, 268, 396, '', { size: 11.5, weight: 700, fill: C.cyan, anchor: 'middle' });

    /* ---- Right-Top: Live α-H Counter & 3×3 Grid ---- */
    const pCount = panel(layer, 536, 12, 292, 208, 'LIVE α-HYDROGEN COUNTER');
    const bigCount = text(pCount, 554, 62, `${sp.nAlpha} α-H`, {
      size: 24,
      weight: 800,
      fill: sp.nAlpha > 0 ? C.cyan : C.red,
    });
    text(
      pCount,
      654,
      58,
      `${sp.nAlpha + 1} canonical form${sp.nAlpha === 0 ? '' : 's'}`,
      { size: 12, weight: 700, fill: C.muted }
    );

    // 3 rows (Cα groups 1..3) × 3 H badges
    const cells = [];
    for (let r = 0; r < 3; r++) {
      const y = 92 + r * 36;
      const activeRow = r < sp.activeGroups;
      text(pCount, 554, y + 15, activeRow ? `Cα #${r + 1} (−CH₃)` : `Arm #${r + 1} (−H)`, {
        size: 11,
        weight: 700,
        fill: activeRow ? C.teal : C.dim,
      });
      for (let c = 0; c < 3; c++) {
        const x = 674 + c * 46;
        const rect = el(
          'rect',
          {
            x,
            y,
            width: 38,
            height: 22,
            rx: 6,
            fill: C.panel,
            stroke: activeRow ? C.grid : C.panel,
            'stroke-width': 1.2,
          },
          pCount
        );
        const lbl = text(pCount, x + 19, y + 11.5, activeRow ? 'α-H' : '—', {
          size: 11,
          weight: 700,
          fill: activeRow ? C.muted : C.dim,
          anchor: 'middle',
          baseline: 'central',
        });
        cells.push({ rect, lbl, activeRow, idx: r * 3 + c });
      }
    }
    text(pCount, 554, 206, 'Only sp³ carbons attached directly to C⁺ count!', {
      size: 11,
      weight: 600,
      fill: C.amber,
    });

    /* ---- Right-Bottom: Stability Energy Bar & Ladder ---- */
    const pStab = panel(layer, 536, 232, 292, 186, 'STABILITY & POTENTIAL ENERGY');
    const mStab = new Meter(pStab, 552, 262, 260, { label: 'Charge Dispersal (Stabilization)', color: C.cyan });
    const mEnergy = new Meter(pStab, 552, 312, 260, { label: 'Potential Energy (Instability)', color: C.red });

    text(pStab, 552, 368, 'Carbocation Stability Order:', { size: 11, weight: 700, fill: C.muted });
    text(pStab, 552, 388, '3° (9 α-H)  >  2° (6)  >  1° (3)  >  CH₃⁺ (0)', {
      size: 12,
      weight: 800,
      fill: C.teal,
    });

    return {
      update(t) {
        const u = ease(seg(t, 0.18, 0.86));
        const frac = sp.nAlpha / 9; // 1, 0.67, 0.33, 0

        if (!sp.hasCalpha) {
          // CH3+ — zero overlap at all t
          halo.set({ x: cPlus.x, y: cPlus.y, r: 52, heat: 1, t, opacity: 0.95 });
          cPlusAtom.charge('+', 1, C.red);
          emptyOrb.set({ empty: true });
          setText(stageFoot, '0 α-H: No parallel Cα–H bond exists → +1 stays 100% localized');
          setAttrs(stageFoot, { fill: C.red });
          mStab.set(0, '0%');
          mEnergy.set(1, 'MAX (Unstable)', C.red);
          return;
        }

        // Curved arrow draws first [0.06..0.28], fades after 0.65
        arrow.set(seg(t, 0.06, 0.28), 1 - seg(t, 0.62, 0.82));

        // Aligned H lifts slightly as Cα–H sigma bond becomes "no-bond"
        const hy = lerp(132, 118, u);
        hAligned.move(cAlpha.x, hy);
        hAligned.charge(u > 0.45 ? 'δ+' : '', u, C.amber);
        bAlignedCH.set(cAlpha, { x: cAlpha.x, y: hy }, {
          r1: 18,
          r2: 12,
          sigmaOpacity: lerp(1, 0.18, u),
          sigmaDash: u > 0.35 ? '3 4' : null,
        });
        setAttrs(noBondLabel, { y: hy - 2, opacity: seg(t, 0.55, 0.85) });

        // Tilt sigma cloud sideways toward C+ empty 2p
        const tiltDeg = lerp(0, -34, u);
        const cxCloud = lerp(cAlpha.x, 356, u);
        const cyCloud = lerp(184, 190, u);
        setAttrs(sigmaCloud, {
          cx: cxCloud,
          cy: cyCloud,
          transform: `rotate(${tiltDeg.toFixed(1)} ${cxCloud.toFixed(1)} ${cyCloud.toFixed(1)})`,
          opacity: lerp(0.3, 0.18, u),
        });

        // Sideways sigma-to-2p bridge + partial C=C pi bond
        setAttrs(overlapBridge, {
          d: `M${cPlus.x},184 Q325,${lerp(202, 174, u)} ${cAlpha.x},184 L${cAlpha.x},204 Q325,212 ${cPlus.x},204 Z`,
          opacity: 0.28 * u,
        });
        bRight.set(cPlus, cAlpha, {
          r1: 18,
          r2: 18,
          piOpacity: 0.88 * u,
          piDash: '5 4',
          piColor: C.cyan,
        });

        // Sigma electron pair slides from Cα-H midpoint (394, 184) into partial C=C pi bond (325, 212)
        sigmaPair.place(lerp(cAlpha.x, 325, u), lerp(184, 212, u), {
          angle: lerp(0, Math.PI / 2, u),
          gap: 9.5,
        });

        // Empty 2p orbital receives partial cyan density
        emptyOrb.set({
          empty: u < 0.45,
          tint: u >= 0.45 ? C.cyan : null,
          fillOpacity: lerp(0.08, 0.24, u),
        });

        // Halo on C+ shrinks and cools proportionally to (nAlpha / 9) * u
        const cool = frac * u;
        const heat = lerp(0.96, 1 - 0.88 * frac, u);
        halo.set({
          x: cPlus.x,
          y: cPlus.y,
          r: lerp(52, 52 - 26 * frac, u),
          heat,
          t,
          opacity: lerp(0.95, 0.82 - 0.32 * frac, u),
        });
        hHalo.set({
          x: cAlpha.x,
          y: hy,
          r: 22 * u,
          heat: 0.35,
          t,
          opacity: 0.55 * u,
        });
        cPlusAtom.charge(u > 0.55 ? 'δ+' : '+', 1, mixColor(C.red, C.cyan, cool));

        // Light up α-H counter badges progressively
        cells.forEach((cell) => {
          if (!cell.activeRow) return;
          const lit = u > (cell.idx / Math.max(1, sp.nAlpha)) * 0.7;
          setAttrs(cell.rect, {
            stroke: lit ? C.cyan : C.grid,
            fill: lit ? '#132836' : C.panel,
          });
          setAttrs(cell.lbl, { fill: lit ? C.cyan : C.muted });
        });
        setAttrs(bigCount, { fill: C.cyan });
        topTag.set({ str: `${sp.nAlpha} α-H Donors` });

        // Bottom caption & meters
        setText(
          stageFoot,
          u > 0.6
            ? `Partial C=C formed + H⁺ hovers (×${sp.nAlpha} α-H positions share the + charge)`
            : 'Aligned Cα–H σ pair tilts sideways into vacant 2p lobe'
        );
        setAttrs(stageFoot, { fill: u > 0.6 ? C.cyan : C.muted });

        const stabVal = frac * u;
        const energyVal = 1 - 0.78 * frac * u;
        mStab.set(stabVal, `${Math.round(stabVal * 100)}%`);
        mEnergy.set(energyVal, energyVal < 0.4 ? 'LOW (Stable)' : energyVal < 0.7 ? 'MODERATE' : 'HIGH', mixColor(C.cyan, C.red, energyVal));
      },
    };
  },
};
