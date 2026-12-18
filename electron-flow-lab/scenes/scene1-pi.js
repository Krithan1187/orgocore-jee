/**
 * Scene 1 — Why Pi Bonds Can't Rotate (Sigma vs. Pi)
 *
 * Split stage: Ethane (C–C σ free rotation) vs. Ethene (C=C σ + π twist 0° → 90°),
 * torsion telemetry, and live Potential Energy curves.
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
  EnergyGraph,
  Meter,
  Tag,
  seg,
  bell,
  lerp,
  rad,
  mixColor,
} from '../core.js';

function projectH(cx, cy, dirX, R, phi) {
  return {
    x: cx + dirX * 34 + Math.sin(phi) * 14,
    y: cy - Math.cos(phi) * R,
  };
}

// Projects sp2 C–H bonds in the plane perpendicular to a 2p orbital at angle phi2p
function projectSp2H(cx, cy, dirX, R, alpha) {
  const dy = Math.cos(alpha);
  const dz = Math.sin(alpha);
  return {
    x: cx + dirX * 42 + dz * 15,
    y: cy + (-dy * Math.cos(0.42) + dz * Math.sin(0.42)) * R,
  };
}

export default {
  id: 'pi-rotation',
  pill: 'σ vs π Rotation',
  title: '1. Why Pi Bonds Can’t Rotate (Sigma vs. Pi)',
  toggles: [],
  predict: {
    q: 'Twist Ethene 90° — what happens to the pi bond?',
    options: ['Bends smoothly', 'Snaps & spikes energy'],
    correct: 1,
    why: 'Sideways 2p–2p overlap scales with cos θ and hits zero at 90°, breaking the π bond (~270 kJ/mol barrier).',
  },
  captions: () => [
    {
      at: 0,
      lines: [
        'Next: We will twist the right carbon by 90° in both Ethane (C–C σ) and Ethene (C=C σ + π).',
        'Why it matters: Head-on σ bonds stay connected when twisted, while sideways 2p–2p π bonds must stay parallel.',
        'Watch the energy graph to see which molecule pays a huge bond-breaking penalty.',
      ],
    },
    {
      at: 0.35,
      lines: [
        'At ~32° twist: Ethane’s cylindrical σ electron pair stays locked between both carbons with 100% overlap.',
        'In Ethene, the right 2p orbital tilts out of plane, pulling the shared π electron pair apart as overlap drops (cos θ).',
        'Why: Sideways overlap is strongest only when the two 2p dumbbells stand perfectly parallel.',
      ],
    },
    {
      at: 0.7,
      lines: [
        'At ~63° twist: Ethene’s π electron cloud stretches thin and flashes red under severe misalignment.',
        'Ethane’s σ electrons barely notice the spin (~12 kJ/mol), while Ethene’s energy climbs sharply.',
        'Why: Breaking electron sharing between the two 2p lobes forces the molecule uphill in potential energy.',
      ],
    },
    {
      at: 1.0,
      lines: [
        'At 90°: Ethene’s two 2p orbitals are perpendicular (0% overlap) — the π bond SNAPS and its 2 electrons unpair!',
        'Why rotation is locked: Breaking a C=C π bond costs ~270 kJ/mol, far more than room-temperature collisions can supply.',
        'Ethane still spins freely because its head-on σ bond never loses overlap.',
      ],
    },
  ],
  trap: 'Restricted rotation around C=C + two different groups on each C = Geometrical Isomerism.',

  create(layer) {
    /* ---- Left: Ethane (C–C σ) ---- */
    const pEthane = panel(layer, 12, 12, 402, 258, 'ETHANE · C–C σ BOND');
    const tagEthane = new Tag(pEthane, 344, 28, 'Free Rotation', { color: C.green });

    const ethCL = { x: 148, y: 146 };
    const ethCR = { x: 274, y: 146 };

    // Cylindrical sigma cloud
    el(
      'rect',
      { x: 162, y: 132, width: 98, height: 28, rx: 14, fill: C.green, opacity: 0.16, stroke: C.green, 'stroke-opacity': 0.35 },
      pEthane
    );

    const ethHLBonds = [0, 1, 2].map(() => new Bond(pEthane));
    const ethHRBonds = [0, 1, 2].map(() => new Bond(pEthane));
    const ethCC = new Bond(pEthane, { color: C.green });
    const ethPair = new ElectronPair(pEthane);

    // Rotation ring hint on right carbon
    el(
      'ellipse',
      { cx: ethCR.x + 34, cy: ethCR.y, rx: 14, ry: 52, fill: 'none', stroke: C.green, 'stroke-dasharray': '3 3', opacity: 0.35 },
      pEthane
    );

    const ethCLAtom = new Atom(pEthane, 'C', ethCL.x, ethCL.y);
    const ethCRAtom = new Atom(pEthane, 'C', ethCR.x, ethCR.y);
    const ethHL = [0, 1, 2].map(() => new Atom(pEthane, 'H', 0, 0));
    const ethHR = [0, 1, 2].map(() => new Atom(pEthane, 'H', 0, 0));

    // Fixed left H atoms on Ethane
    [0, 1, 2].forEach((k) => {
      const p = projectH(ethCL.x, ethCL.y, -1, 52, rad(120 * k));
      ethHL[k].move(p.x, p.y);
      ethHLBonds[k].set(ethCL, p, { r1: 17, r2: 12 });
    });
    ethCC.set(ethCL, ethCR, { r1: 17, r2: 17 });

    text(pEthane, 213, 252, 'Head-on σ overlap stays 100% cylindrical at every angle', {
      size: 11.5,
      weight: 600,
      fill: C.green,
      anchor: 'middle',
    });

    /* ---- Right: Ethene (C=C σ + π) ---- */
    const pEthene = panel(layer, 426, 12, 402, 258, 'ETHENE · C=C (σ + π)');
    const tagEthene = new Tag(pEthene, 750, 28, 'π Intact', { color: C.cyan });

    const eneCL = { x: 564, y: 146 };
    const eneCR = { x: 692, y: 146 };

    // Sideways pi-overlap bridge bands (top & bottom lobes)
    const bridgeTop = el('path', { fill: C.cyan, opacity: 0.24 }, pEthene);
    const bridgeBot = el('path', { fill: C.phaseB, opacity: 0.2 }, pEthene);

    const orbL = new POrbital(pEthene, { x: eneCL.x, y: eneCL.y, len: 50, w: 15 });
    const orbR = new POrbital(pEthene, { x: eneCR.x, y: eneCR.y, len: 50, w: 15 });

    const eneHLBonds = [0, 1].map(() => new Bond(pEthene));
    const eneHRBonds = [0, 1].map(() => new Bond(pEthene));
    const eneCC = new Bond(pEthene);

    const eneSigmaPair = new ElectronPair(pEthene, { r: 3.6 });
    const enePiPair = new ElectronPair(pEthene);

    // Snap flash ring & sparks at pi-bridge midpoint
    const snapG = el('g', { opacity: 0 }, pEthene);
    const snapRing = el('circle', { cx: 628, cy: 104, r: 10, fill: 'none', stroke: C.red, 'stroke-width': 2.5 }, snapG);
    const sparks = [
      [-14, -10, -24, -18],
      [14, -10, 24, -18],
      [-14, 10, -24, 18],
      [14, 10, 24, 18],
    ].map(([x1, y1, x2, y2]) =>
      el('line', { x1: 628 + x1, y1: 104 + y1, x2: 628 + x2, y2: 104 + y2, stroke: C.red, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, snapG)
    );

    const eneCLAtom = new Atom(pEthene, 'C', eneCL.x, eneCL.y);
    const eneCRAtom = new Atom(pEthene, 'C', eneCR.x, eneCR.y);
    const eneHL = [0, 1].map(() => new Atom(pEthene, 'H', 0, 0));
    const eneHR = [0, 1].map(() => new Atom(pEthene, 'H', 0, 0));

    // Fixed left H atoms on Ethene (sp2 plane is 90° perpendicular to vertical 2p orbital!)
    [0, 1].forEach((k) => {
      const p = projectSp2H(eneCL.x, eneCL.y, -1, 48, rad(90 + 180 * k));
      eneHL[k].move(p.x, p.y);
      eneHLBonds[k].set(eneCL, p, { r1: 17, r2: 12 });
    });
    eneCC.set(eneCL, eneCR, { r1: 17, r2: 17 });
    eneSigmaPair.place(628, 146, { angle: Math.PI / 2, gap: 8, opacity: 0.7 });

    const eneStatus = text(pEthene, 628, 252, '', {
      size: 11.5,
      weight: 700,
      fill: C.cyan,
      anchor: 'middle',
    });

    /* ---- Bottom-Left: Torsion Telemetry ---- */
    const pTel = panel(layer, 12, 282, 402, 136, 'TORSION TELEMETRY');
    const degTxt = text(pTel, 28, 336, 'θ = 0°', { size: 22, weight: 800, fill: C.teal });
    const subDeg = text(pTel, 28, 358, 'Dihedral twist', { size: 11.5, fill: C.muted });
    text(pTel, 28, 405, 'Barrier: Ethane ~12 kJ/mol · Ethene ~270 kJ/mol', { size: 11.5, weight: 600, fill: C.muted });

    const mSigma = new Meter(pTel, 174, 318, 222, { label: 'Ethane σ Overlap', color: C.green });
    const mPi = new Meter(pTel, 174, 358, 222, { label: 'Ethene π Overlap (cos θ)', color: C.cyan });

    /* ---- Bottom-Right: Live Potential Energy Graph ---- */
    const graph = new EnergyGraph(layer, 426, 282, 402, 136, {
      title: 'POTENTIAL ENERGY vs. TWIST (0° → 90°)',
      xLabel: '90°',
    });
    graph.addCurve((u) => 0.07 + 0.045 * (1 - Math.cos((3 * u * Math.PI) / 2)) * 0.5, C.green, {
      label: 'Ethane (~12 kJ)',
      lx: 468,
      ly: 382,
    });
    graph.addCurve((u) => 0.08 + 0.86 * (1 - Math.cos((u * Math.PI) / 2)), C.red, {
      label: 'Ethene (~270 kJ)',
      lx: 604,
      ly: 322,
    });

    return {
      update(t) {
        const theta = (t * Math.PI) / 2;
        const degVal = Math.round(t * 90);
        const overlap = Math.max(0, Math.cos(theta));
        const snapped = t >= 0.88;
        const strain = seg(t, 0.35, 0.88);

        // Rotate Ethane right-hand CH3 smoothly
        [0, 1, 2].forEach((k) => {
          const p = projectH(ethCR.x, ethCR.y, 1, 52, rad(60 + 120 * k) + theta);
          ethHR[k].move(p.x, p.y);
          ethHRBonds[k].set(ethCR, p, { r1: 17, r2: 12 });
        });
        ethPair.place(211, 146, { angle: Math.PI / 2, gap: 9.5 });
        tagEthane.set({ str: 'Free Rotation' });

        // Rotate Ethene right-hand =CH2 strictly 90° perpendicular to its rotating 2p orbital
        [0, 1].forEach((k) => {
          const p = projectSp2H(eneCR.x, eneCR.y, 1, 48, rad(90 + 180 * k) + theta);
          eneHR[k].move(p.x, p.y);
          eneHRBonds[k].set(eneCR, p, { r1: 17, r2: 12 });
        });

        // Update 2p orbitals
        const orbTint = snapped ? C.red : strain > 0.25 ? mixColor(C.phaseA, C.red, strain * 0.75) : null;
        orbL.set({ phi: 0, tint: snapped ? C.red : null, fillOpacity: 0.32 });
        orbR.set({ phi: theta, tint: orbTint, fillOpacity: 0.32 });

        // Update sideways pi-overlap bridge polygons
        const rTipY = 146 - 44 * Math.cos(theta);
        const rTipX = 692 + 13 * Math.sin(theta);
        const rBotY = 146 + 44 * Math.cos(theta);
        const rBotX = 692 - 13 * Math.sin(theta);
        const bCol = mixColor(C.cyan, C.red, strain);
        const bOp = snapped ? 0 : 0.26 * Math.pow(overlap, 0.85);
        const halfH = lerp(2, 11, overlap);

        setAttrs(bridgeTop, {
          d: `M564,${102 - halfH} Q628,${lerp(122, 100 - halfH, overlap)} ${rTipX},${rTipY - halfH} L${rTipX},${rTipY + halfH} Q628,${lerp(126, 104 + halfH, overlap)} 564,${102 + halfH} Z`,
          fill: bCol,
          opacity: bOp,
        });
        setAttrs(bridgeBot, {
          d: `M564,${190 - halfH} Q628,${lerp(166, 192 - halfH, overlap)} ${rBotX},${rBotY - halfH} L${rBotX},${rBotY + halfH} Q628,${lerp(170, 196 + halfH, overlap)} 564,${190 + halfH} Z`,
          fill: bCol,
          opacity: bOp * 0.85,
        });

        // Pi electron pair: paired in top pi cloud until snap, then splits into 2 unpaired radical electrons!
        if (!snapped) {
          const py = lerp(104, 118, strain);
          const gap = lerp(11, 28, strain);
          enePiPair.place(628, py, { angle: 0, gap, opacity: 1 });
        } else {
          const uSnap = seg(t, 0.88, 0.98);
          enePiPair.split(
            { x: lerp(610, 564, uSnap), y: lerp(114, 102, uSnap) },
            { x: lerp(646, rTipX, uSnap), y: lerp(118, rTipY, uSnap) },
            1
          );
        }

        // Snap burst flash around t ∈ [0.85, 1.0]
        const flash = bell(t, 0.84, 1.0);
        const snapHold = seg(t, 0.88, 0.96);
        setAttrs(snapG, { opacity: Math.max(flash, snapHold * 0.75) });
        setAttrs(snapRing, { r: lerp(8, 24, seg(t, 0.85, 0.98)) });
        sparks.forEach((ln) => setAttrs(ln, { opacity: Math.max(flash, snapHold * 0.65) }));

        // Status tags & labels
        if (snapped) {
          tagEthene.set({ str: 'SNAP! π Broken', color: C.red });
          setText(eneStatus, 'SNAP! 90° orthogonal 2p orbitals → 0% π overlap');
          setAttrs(eneStatus, { fill: C.red });
        } else if (t > 0.35) {
          tagEthene.set({ str: 'π Strained', color: C.amber });
          setText(eneStatus, `2p lobes tilted ${degVal}° — overlap drops to ${Math.round(overlap * 100)}%`);
          setAttrs(eneStatus, { fill: C.amber });
        } else {
          tagEthene.set({ str: 'π Intact', color: C.cyan });
          setText(eneStatus, 'Parallel 2p lobes locked in-plane — strong π bond');
          setAttrs(eneStatus, { fill: C.cyan });
        }

        // Telemetry & Energy Graph
        setText(degTxt, `θ = ${degVal}°`);
        setText(subDeg, snapped ? 'Orthogonal 2p (diradical TS)' : 'Dihedral twist angle');
        mSigma.set(1, '100%');
        mPi.set(overlap, `${Math.round(overlap * 100)}%`, mixColor(C.red, C.cyan, overlap));
        graph.set(t);
      },
    };
  },
};
