/**
 * Scene 3 — Resonance / Mesomeric Push & Pull (+M, -M & Coplanarity)
 *
 * Systems: Phenol (+M), Nitrobenzene (-M), Allyl Carbocation.
 * Includes "Twist 90° (SIR / Break Coplanarity)" toggle that twists the
 * conjugated p-orbital perpendicular and freezes resonance flow immediately.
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
  Meter,
  Tag,
  seg,
  ease,
  bell,
  lerp,
  lerpPt,
  qCtrl,
  qPoint,
  rad,
} from '../core.js';

function arcSampler(a, b, bend) {
  const ctrl = qCtrl(a, b, bend);
  return (s) => qPoint(a, ctrl, b, s);
}

export default {
  id: 'resonance-mesomeric',
  pill: 'Resonance (±M & SIR)',
  title: `3. Resonance / Mesomeric Push & Pull (+M, ${MINUS}M & Coplanarity)`,
  toggles: [
    {
      key: 'sys',
      label: 'System',
      default: 'phenol',
      options: [
        { value: 'phenol', label: 'Phenol (+M)' },
        { value: 'nitro', label: `Nitrobenzene (${MINUS}M)` },
        { value: 'allyl', label: 'Allyl Carbocation' },
      ],
    },
    {
      key: 'sir',
      label: 'Coplanarity',
      default: 'planar',
      options: [
        { value: 'planar', label: 'Planar (0°)' },
        { value: 'twisted', label: 'Twist 90° (SIR / Break Coplanarity)' },
      ],
    },
  ],
  predict: {
    q: 'In Phenol (+M), which benzene position NEVER gets electron density?',
    options: ['Ortho', 'Meta', 'Para'],
    correct: 1,
    why: 'π-delocalization hops two atoms per arrow (ipso → ortho → para → ortho), completely skipping meta.',
  },
  captions: (opts) => {
    if (opts.sir === 'twisted') {
      return [
        {
          at: 0,
          lines: [
            'Bulky ortho groups (SIR) or forced 90° rotation twist the p-orbital out of the π plane.',
            'Watch the side-view 2p orbital rotate perpendicular to its neighbor.',
          ],
        },
        {
          at: 0.35,
          lines: [
            'At 90°, sideways 2p–2p overlap is strictly ZERO (cos 90° = 0).',
            'The curved electron-pushing arrow hits a geometric wall and cannot cross.',
          ],
        },
        {
          at: 0.7,
          lines: [
            'Zero coplanarity = ZERO resonance! Electrons stay trapped on their original atom.',
            'Ortho, meta, and para mesomeric charge densities remain locked at 0%.',
          ],
        },
        {
          at: 1.0,
          lines: [
            'Steric Inhibition of Resonance (SIR) shuts off ±M completely while ±I still works.',
            'Toggle back to Planar (0°) to restore 2p alignment and watch electrons cascade.',
          ],
        },
      ];
    }
    if (opts.sys === 'allyl') {
      return [
        {
          at: 0,
          lines: [
            'Allyl carbocation (CH₂=CH–CH₂⁺): three parallel 2p orbitals stand coplanar.',
            'C3 holds an empty p-orbital and a concentrated hot red + charge.',
          ],
        },
        {
          at: 0.35,
          lines: [
            'Curved arrow draws first: the C1=C2 π electron pair swings toward the empty C3 p-orbital.',
            'Central carbon C2 acts as a relay bridge and never accumulates formal charge.',
          ],
        },
        {
          at: 0.7,
          lines: [
            'Second resonance contributor: the π bond now sits at C2=C3 and + shifts to C1.',
            'Neither contributor exists alone — the real molecule is their weighted blend.',
          ],
        },
        {
          at: 1.0,
          lines: [
            'Resonance Hybrid: dashed 1.5-order bonds span C1–C2–C3 with cooled +½ on C1 & C3 only.',
            'Spreading +1 charge over two terminal carbons drops potential energy dramatically.',
          ],
        },
      ];
    }
    const isPhenol = (opts.sys || 'phenol') === 'phenol';
    return [
      {
        at: 0,
        lines: isPhenol
          ? [
              'Phenol (+M): oxygen’s 2p lone pair stands parallel to the six benzene 2p orbitals.',
              'Ring π bonds sit localized in Kekulé structure I before delocalization.',
            ]
          : [
              `Nitrobenzene (${MINUS}M): the planar ${MINUS}NO₂ π-system aligns parallel to the benzene 2p ring.`,
              'Strongly electronegative N=O pulls π density out of the conjugated ring.',
            ],
      },
      {
        at: 0.35,
        lines: isPhenol
          ? [
              'Oxygen pushes its lone pair into C=O⁺, kicking the C1=C2 π pair onto ORTHO (C2).',
              'Notice the curved arrow lands directly on ortho — meta (C3) is bypassed!',
            ]
          : [
              `The ring C1=C2 π pair swings up into C=N while N=O shifts onto O${MINUS}.`,
              'Ortho carbon C2 loses electrons and develops a + charge — meta (C3) is untouched.',
            ],
      },
      {
        at: 0.7,
        lines: isPhenol
          ? [
              'The lone pair cascades from ortho → PARA (C4) → the second ORTHO (C6).',
              'Every 2-bond π hop skips both meta carbons (C3 and C5).',
            ]
          : [
              'Neighboring π pairs shift toward ortho+, hopping the + hole to PARA (C4) then ORTHO (C6).',
              'Meta carbons (C3 and C5) never carry +1 in any valid resonance structure.',
            ],
      },
      {
        at: 1.0,
        lines: isPhenol
          ? [
              `Resonance Hybrid: cool cyan δ${MINUS} halos sit ONLY on ortho & para; meta stays at 0%.`,
              'Electrophiles therefore attack Phenol exclusively at ortho and para.',
            ]
          : [
              'Resonance Hybrid: δ+ sits ONLY on ortho & para, leaving meta relatively less positive.',
              `Electrophiles avoid the δ+ ortho/para sites and attack Nitrobenzene at META!`,
            ],
      },
    ];
  },
  trap: '+M and -M NEVER operate at the meta position (only Inductive effect works at meta).',

  create(layer, opts) {
    const sys = opts.sys || 'phenol';
    const twisted = opts.sir === 'twisted';

    const pMain = panel(layer, 12, 12, 514, 406, 'CONJUGATED ELECTRON FLOW');
    const stageTag = new Tag(pMain, 434, 28, 'Structure I', { color: C.teal });

    /* ---- Right-Top: Side-View 2p Coplanarity Inset ---- */
    const pSide = panel(layer, 538, 12, 290, 186, '2p COPLANARITY (SIDE VIEW)');
    el('line', { x1: 585, y1: 112, x2: 785, y2: 112, stroke: C.bond, 'stroke-width': 2.4 }, pSide);
    const sideExoOrb = new POrbital(pSide, { x: 615, y: 112, len: 40, w: 13 });
    const sideRing1 = new POrbital(pSide, { x: 685, y: 112, len: 40, w: 13 });
    const sideRing2 = new POrbital(pSide, { x: 755, y: 112, len: 40, w: 13, empty: sys === 'allyl' });
    const sideBridge = el(
      'rect',
      { x: 615, y: 74, width: 140, height: 12, rx: 6, fill: C.cyan, opacity: 0.25 },
      pSide
    );
    const sideX = text(pSide, 650, 114, '✕', { size: 24, weight: 800, fill: C.red, anchor: 'middle', baseline: 'central', opacity: 0 });
    text(pSide, 615, 166, sys === 'allyl' ? 'C1' : sys === 'phenol' ? 'O' : 'N', { size: 11.5, weight: 700, fill: C.muted, anchor: 'middle' });
    text(pSide, 685, 166, sys === 'allyl' ? 'C2' : 'C(ipso)', { size: 11.5, weight: 700, fill: C.muted, anchor: 'middle' });
    text(pSide, 755, 166, sys === 'allyl' ? 'C3⁺' : 'C(ortho)', { size: 11.5, weight: 700, fill: C.muted, anchor: 'middle' });
    const sideMsg = text(pSide, 683, 186, '', { size: 11.5, weight: 700, fill: C.cyan, anchor: 'middle' });

    /* ---- Right-Bottom: Position Charge Density Meters ---- */
    const pMeters = panel(
      layer,
      538,
      210,
      290,
      208,
      sys === 'allyl' ? 'CHARGE DENSITY BY CARBON' : 'MESOMERIC CHARGE DENSITY'
    );
    const mCol = sys === 'phenol' ? C.cyan : C.red;
    const mOrtho = new Meter(pMeters, 554, 250, 258, {
      label: sys === 'allyl' ? 'Terminal C1' : 'Ortho · C2 & C6',
      color: mCol,
    });
    const mMeta = new Meter(pMeters, 554, 298, 258, {
      label: sys === 'allyl' ? 'Central C2 (Node)' : 'Meta · C3 & C5',
      color: C.muted,
    });
    const mPara = new Meter(pMeters, 554, 346, 258, {
      label: sys === 'allyl' ? 'Terminal C3' : 'Para · C4',
      color: mCol,
    });
    const bottomRule = text(pMeters, 683, 402, '', { size: 11.5, weight: 700, fill: C.teal, anchor: 'middle' });

    /* ================================================================ */
    /* ALLYL CARBOCATION BRANCH                                         */
    /* ================================================================ */
    if (sys === 'allyl') {
      const c1 = { x: 145, y: 238 };
      const c2 = { x: 268, y: 198 };
      const c3 = { x: 391, y: 238 };

      const h1 = new Halo(pMain);
      const h3 = new Halo(pMain);

      const orb1 = new POrbital(pMain, { x: c1.x, y: c1.y, len: 52, w: 15 });
      const orb2 = new POrbital(pMain, { x: c2.x, y: c2.y, len: 52, w: 15 });
      const orb3 = new POrbital(pMain, { x: c3.x, y: c3.y, len: 52, w: 15, empty: true });

      const b12 = new Bond(pMain);
      const b23 = new Bond(pMain);
      const a1 = new Atom(pMain, 'C', c1.x, c1.y, { label: 'CH₂' });
      new Atom(pMain, 'C', c2.x, c2.y, { label: 'CH' });
      const a3 = new Atom(pMain, 'C', c3.x, c3.y, { label: 'CH₂' });

      text(pMain, c1.x, 314, 'C1 (Terminal)', { size: 11.5, weight: 700, fill: C.muted, anchor: 'middle' });
      text(pMain, c2.x, 274, 'C2 (0 charge)', { size: 11.5, weight: 700, fill: C.muted, anchor: 'middle' });
      text(pMain, c3.x, 314, 'C3 (Terminal)', { size: 11.5, weight: 700, fill: C.muted, anchor: 'middle' });

      const arrow = new CurvedArrow(pMain, { from: { x: 206, y: 186 }, to: { x: 330, y: 186 }, bend: -0.45 });
      const piPair = new ElectronPair(pMain);
      const sirBlock = text(pMain, 206, 178, '✕ No Overlap', { size: 13, weight: 800, fill: C.red, anchor: 'middle', opacity: 0 });
      const note = text(pMain, 268, 386, '', { size: 12, weight: 700, fill: C.cyan, anchor: 'middle' });

      const movePath = arcSampler({ x: 206, y: 212 }, { x: 330, y: 212 }, -0.28);

      return {
        update(t) {
          if (twisted) {
            const tw = ease(seg(t, 0, 0.28));
            const phi = (tw * Math.PI) / 2;
            orb1.set({ phi });
            orb2.set({ phi: 0 });
            orb3.set({ phi: 0, empty: true });
            sideExoOrb.set({ phi });

            b12.set(c1, c2, { r1: 18, r2: 18, piOpacity: 1 - 0.5 * tw });
            b23.set(c2, c3, { r1: 18, r2: 18, piOpacity: 0 });
            piPair.place(206, 212, { angle: 0.3, gap: 10 });
            arrow.set(0.32 * bell(t, 0.22, 0.6), 0.7);
            setAttrs(sirBlock, { opacity: seg(t, 0.22, 0.42) });

            h1.set({ x: c1.x, y: c1.y, r: 0, opacity: 0, t });
            h3.set({ x: c3.x, y: c3.y, r: 44, heat: 1, t, opacity: 0.9 });
            a1.charge('');
            a3.charge('+', 1, C.red);

            stageTag.set({ str: '90° Twisted', color: C.red });
            setText(note, '90° twist breaks C1–C2–C3 coplanarity → + stays trapped on C3');
            setAttrs(note, { fill: C.red });
            setAttrs(sideBridge, { opacity: 0.25 * (1 - tw) });
            setAttrs(sideX, { opacity: tw });
            setText(sideMsg, '90° Orthogonal → 0% π overlap');
            setAttrs(sideMsg, { fill: C.red });

            mOrtho.set(0, '0%');
            mMeta.set(0, '0% (Node)');
            mPara.set(1, '100% (+)', C.red);
            setText(bottomRule, 'No Coplanarity = No Resonance.');
            setAttrs(bottomRule, { fill: C.red });
            return;
          }

          orb1.set({ phi: 0, empty: t > 0.52 && t < 0.74 });
          orb2.set({ phi: 0 });
          orb3.set({ phi: 0, empty: t < 0.48 });
          sideExoOrb.set({ phi: 0 });
          setAttrs(sideBridge, { opacity: 0.28 });
          setAttrs(sideX, { opacity: 0 });
          setText(sideMsg, 'Parallel 2p orbitals → 100% conjugated');
          setAttrs(sideMsg, { fill: C.cyan });
          setAttrs(sirBlock, { opacity: 0 });

          const pArr = seg(t, 0.06, 0.26);
          const pMov = ease(seg(t, 0.22, 0.56));
          const hyb = ease(seg(t, 0.72, 0.94));

          arrow.set(pArr, 1 - seg(t, 0.54, 0.68));

          if (hyb > 0.02) {
            b12.set(c1, c2, { r1: 18, r2: 18, piOpacity: lerp(0, 0.85, hyb), piDash: '5 4', piColor: C.cyan });
            b23.set(c2, c3, { r1: 18, r2: 18, piOpacity: lerp(1, 0.85, hyb), piDash: hyb > 0.4 ? '5 4' : null, piColor: hyb > 0.4 ? C.cyan : C.bond });
            piPair.split(lerpPt({ x: 330, y: 212 }, { x: 206, y: 212 }, 0.5 * hyb), { x: 330, y: 212 }, 0.9);
          } else {
            b12.set(c1, c2, { r1: 18, r2: 18, piOpacity: 1 - pMov });
            b23.set(c2, c3, { r1: 18, r2: 18, piOpacity: pMov });
            piPair.along(movePath, pMov);
          }

          const c1Share = hyb > 0 ? lerp(1, 0.5, hyb) : pMov;
          const c3Share = hyb > 0 ? lerp(0, 0.5, hyb) : 1 - pMov;
          const heat = lerp(0.95, 0.2, hyb);

          h1.set({ x: c1.x, y: c1.y, r: 44 * c1Share, heat, t, opacity: 0.88 * c1Share });
          h3.set({ x: c3.x, y: c3.y, r: 44 * c3Share, heat, t, opacity: 0.88 * c3Share });
          a1.charge(hyb > 0.5 ? 'δ+' : c1Share > 0.5 ? '+' : '', c1Share, hyb > 0.5 ? C.cyan : C.red);
          a3.charge(hyb > 0.5 ? 'δ+' : c3Share > 0.5 ? '+' : '', c3Share, hyb > 0.5 ? C.cyan : C.red);

          stageTag.set({
            str: hyb > 0.5 ? 'Resonance Hybrid' : pMov > 0.5 ? 'Contributor II' : 'Contributor I',
            color: hyb > 0.5 ? C.cyan : C.teal,
          });
          setText(
            note,
            hyb > 0.5
              ? 'Hybrid: +½ dispersed equally on C1 & C3 · C2 carries ZERO charge'
              : 'π pair shifts across C2 into empty p-orbital'
          );
          setAttrs(note, { fill: hyb > 0.5 ? C.cyan : C.muted });

          mOrtho.set(c1Share, `${Math.round(c1Share * 100)}%`, hyb > 0.5 ? C.cyan : C.red);
          mMeta.set(0, '0% (NEVER)');
          mPara.set(c3Share, `${Math.round(c3Share * 100)}%`, hyb > 0.5 ? C.cyan : C.red);
          setText(bottomRule, 'Charge hits C1 & C3 only — central C2 is a node.');
          setAttrs(bottomRule, { fill: C.teal });
        },
      };
    }

    /* ================================================================ */
    /* PHENOL (+M) & NITROBENZENE (-M) RING BRANCH                       */
    /* ================================================================ */
    const isPhenol = sys === 'phenol';
    const center = { x: 268, y: 256 };
    const R = 72;
    // v0 = top ipso, v1 = ortho-R, v2 = meta-R, v3 = para, v4 = meta-L, v5 = ortho-L
    const V = [0, 1, 2, 3, 4, 5].map((i) => {
      const a = rad(-90 + i * 60);
      return { x: center.x + R * Math.cos(a), y: center.y + R * Math.sin(a), a };
    });

    // Halos on ortho-R (1), para (3), ortho-L (5)
    const hO1 = new Halo(pMain);
    const hP = new Halo(pMain);
    const hO2 = new Halo(pMain);

    // 6 ring bonds: b[i] connects V[i] to V[(i+1)%6]
    const ringBonds = [0, 1, 2, 3, 4, 5].map(() => new Bond(pMain));
    const exoBond = new Bond(pMain);

    // Substituent atoms above V[0]
    const exoPos = { x: center.x, y: 112 };
    let auxBond1 = null;
    let auxBond2 = null;
    let exoAtom = null;
    let auxAtom1 = null;
    let auxAtom2 = null;

    if (isPhenol) {
      auxBond1 = new Bond(pMain);
      exoAtom = new Atom(pMain, 'O', exoPos.x, exoPos.y, { chgDx: -24, chgDy: -6 });
      auxAtom1 = new Atom(pMain, 'H', exoPos.x + 48, exoPos.y - 22);
      auxBond1.set(exoPos, { x: exoPos.x + 48, y: exoPos.y - 22 }, { r1: 17, r2: 12 });
    } else {
      auxBond1 = new Bond(pMain);
      auxBond2 = new Bond(pMain);
      exoAtom = new Atom(pMain, 'N', exoPos.x, exoPos.y, { chgDx: 22, chgDy: 8 });
      exoAtom.charge('+', 1, C.red);
      auxAtom1 = new Atom(pMain, 'O', exoPos.x - 52, exoPos.y - 30, { chgDx: -22, chgDy: -6 });
      auxAtom2 = new Atom(pMain, 'O', exoPos.x + 52, exoPos.y - 30, { chgDx: 22, chgDy: -6 });
    }

    // Ring carbon atoms (with radial outward charge offsets!) + position labels placed outside charge badges
    const ringAtoms = V.map((v) =>
      new Atom(pMain, 'C', v.x, v.y, {
        r: 15,
        size: 13,
        chgDx: 27 * Math.cos(v.a),
        chgDy: 27 * Math.sin(v.a),
      })
    );
    const posLabels = [
      [V[1].x + 46, V[1].y - 12, 'ortho'],
      [V[2].x + 34, V[2].y + 12, 'meta (0%)'],
      [V[3].x, V[3].y + 46, 'para'],
      [V[4].x - 34, V[4].y + 12, 'meta (0%)'],
      [V[5].x - 46, V[5].y - 12, 'ortho'],
    ].map(([lx, ly, str]) =>
      text(pMain, lx, ly, str, {
        size: 11,
        weight: 700,
        fill: str.startsWith('meta') ? C.dim : C.muted,
        anchor: lx === V[3].x ? 'middle' : lx > center.x ? 'start' : 'end',
      })
    );

    // Moving electron pair + curved arrows
    const pair = new ElectronPair(pMain);
    const arrow1 = new CurvedArrow(pMain);
    const arrow2 = new CurvedArrow(pMain);

    const edgeMid = (i) => lerpPt(V[i], V[(i + 1) % 6], 0.5);
    const exoMid = lerpPt(exoPos, V[0], 0.5);

    if (isPhenol) {
      // Step 1: O lone pair -> C=O, and b0 (V0=V1) -> V1 (ortho-R)
      arrow1.geometry({ x: exoPos.x - 24, y: exoPos.y + 4 }, exoMid, -0.45);
      arrow2.geometry(edgeMid(0), { x: V[1].x + 14, y: V[1].y - 10 }, -0.45);
    } else {
      // Step 1 (-M): b0 (V0=V1) -> C=N, and N=O_R -> O_R^-
      arrow1.geometry(edgeMid(0), exoMid, 0.45);
      arrow2.geometry(lerpPt(exoPos, { x: exoPos.x + 52, y: exoPos.y - 30 }, 0.5), { x: exoPos.x + 56, y: exoPos.y - 44 }, -0.45);
    }

    const arrowHop2 = new CurvedArrow(pMain); // ortho-R -> para
    const arrowHop3 = new CurvedArrow(pMain); // para -> ortho-L
    if (isPhenol) {
      arrowHop2.geometry(V[1], V[3], -0.35);
      arrowHop3.geometry(V[3], V[5], -0.35);
    } else {
      arrowHop2.geometry(edgeMid(2), edgeMid(1), 0.45);
      arrowHop3.geometry(edgeMid(4), edgeMid(3), 0.45);
    }

    const sirBanner = new Tag(pMain, center.x, 150, '90° SIR: Coplanarity Broken → No Flow', { color: C.red });
    const footerTxt = text(pMain, center.x, 404, '', { size: 11.5, weight: 700, fill: C.cyan, anchor: 'middle' });

    const hop1Path = isPhenol
      ? arcSampler({ x: exoPos.x - 22, y: exoPos.y }, V[1], -0.25)
      : arcSampler(edgeMid(0), { x: exoPos.x + 52, y: exoPos.y - 30 }, 0.25);
    const hop2Path = arcSampler(V[1], V[3], -0.28);
    const hop3Path = arcSampler(V[3], V[5], -0.28);

    return {
      update(t) {
        if (twisted) {
          const tw = ease(seg(t, 0, 0.28));
          const phi = (tw * Math.PI) / 2;
          sideExoOrb.set({ phi });
          sideRing1.set({ phi: 0 });
          sideRing2.set({ phi: 0 });
          setAttrs(sideBridge, { opacity: 0.25 * (1 - tw) });
          setAttrs(sideX, { opacity: tw });
          setText(sideMsg, '90° Twist (SIR) → 0% 2p–2p overlap');
          setAttrs(sideMsg, { fill: C.red });

          // Foreshorten substituent sideways to visualize 90° out-of-plane twist
          if (isPhenol) {
            const hx = lerp(exoPos.x + 48, exoPos.x + 12, tw);
            const hy = lerp(exoPos.y - 22, exoPos.y - 34, tw);
            auxAtom1.move(hx, hy);
            auxBond1.set(exoPos, { x: hx, y: hy }, { r1: 17, r2: 12 });
            pair.place(exoPos.x - 24, exoPos.y, { angle: Math.PI / 2, gap: 9 });
          } else {
            const dx = lerp(52, 16, tw);
            auxAtom1.move(exoPos.x - dx, exoPos.y - 30);
            auxAtom2.move(exoPos.x + dx, exoPos.y - 30);
            auxBond1.set(exoPos, { x: exoPos.x - dx, y: exoPos.y - 30 }, { r1: 17, r2: 17, piOpacity: 0 });
            auxBond2.set(exoPos, { x: exoPos.x + dx, y: exoPos.y - 30 }, { r1: 17, r2: 17, piOpacity: 1 });
            auxAtom1.charge(MINUS, 1, C.cyan);
            auxAtom2.charge('');
            pair.place(exoPos.x - dx - 18, exoPos.y - 36, { angle: 0.5, gap: 8 });
          }

          // Kekule I stays frozen
          [1, 0, 1, 0, 1, 0].forEach((pi, i) =>
            ringBonds[i].set(V[i], V[(i + 1) % 6], { r1: 15, r2: 15, inner: center, piOpacity: pi })
          );
          exoBond.set(V[0], exoPos, { r1: 15, r2: 17, piOpacity: 0 });
          ringAtoms.forEach((a) => a.charge(''));
          hO1.set({ x: V[1].x, y: V[1].y, r: 0, opacity: 0, t });
          hP.set({ x: V[3].x, y: V[3].y, r: 0, opacity: 0, t });
          hO2.set({ x: V[5].x, y: V[5].y, r: 0, opacity: 0, t });

          arrow1.set(0.35 * bell(t, 0.2, 0.65), 0.7);
          arrow2.set(0, 0);
          arrowHop2.set(0, 0);
          arrowHop3.set(0, 0);
          sirBanner.set({ opacity: seg(t, 0.18, 0.36) });
          stageTag.set({ str: 'SIR Blocked', color: C.red });
          setText(footerTxt, 'Orthogonal p-orbitals cannot overlap → ±M drops to ZERO');
          setAttrs(footerTxt, { fill: C.red });

          mOrtho.set(0, '0% (SIR)');
          mMeta.set(0, '0%');
          mPara.set(0, '0% (SIR)');
          setText(bottomRule, 'No Coplanarity = No Resonance (SIR).');
          setAttrs(bottomRule, { fill: C.red });
          return;
        }

        /* ---- Planar conjugated cascade ---- */
        sirBanner.set({ opacity: 0 });
        sideExoOrb.set({ phi: 0 });
        sideRing1.set({ phi: 0 });
        sideRing2.set({ phi: 0 });
        setAttrs(sideBridge, { opacity: 0.28 });
        setAttrs(sideX, { opacity: 0 });
        setText(sideMsg, 'Coplanar 2p array → continuous π channel');
        setAttrs(sideMsg, { fill: C.cyan });

        // Timeline windows:
        // [0.04..0.27] I -> II (ortho-R)
        // [0.30..0.52] II -> III (para)
        // [0.55..0.74] III -> IV (ortho-L)
        // [0.76..0.96] Blend into Resonance Hybrid
        const a1 = seg(t, 0.04, 0.16);
        const m1 = ease(seg(t, 0.13, 0.27));
        const a2 = seg(t, 0.3, 0.41);
        const m2 = ease(seg(t, 0.38, 0.52));
        const a3 = seg(t, 0.55, 0.65);
        const m3 = ease(seg(t, 0.62, 0.75));
        const hyb = ease(seg(t, 0.78, 0.95));

        arrow1.set(a1, 1 - seg(t, 0.24, 0.3));
        arrow2.set(a1, 1 - seg(t, 0.24, 0.3));
        arrowHop2.set(a2, 1 - seg(t, 0.49, 0.55));
        arrowHop3.set(a3, 1 - seg(t, 0.72, 0.78));

        // Interpolate ring bond pi orders across I -> II -> III -> IV -> Hybrid
        const kI = [1, 0, 1, 0, 1, 0];
        const kII = [0, 0, 1, 0, 1, 0];
        const kIII = [0, 1, 0, 0, 1, 0];
        const kIV = [0, 1, 0, 1, 0, 0];

        for (let i = 0; i < 6; i++) {
          let pi = lerp(kI[i], kII[i], m1);
          pi = lerp(pi, kIII[i], m2);
          pi = lerp(pi, kIV[i], m3);
          const hybPi = lerp(pi, 0.78, hyb);
          ringBonds[i].set(V[i], V[(i + 1) % 6], {
            r1: 15,
            r2: 15,
            inner: center,
            piOpacity: hybPi,
            piDash: hyb > 0.45 ? '5 4' : null,
            piColor: hyb > 0.45 ? (isPhenol ? C.cyan : C.amber) : C.bond,
          });
        }

        // Exocyclic C=O / C=N pi character
        const exoPi = lerp(m1, 0.65, hyb);
        exoBond.set(V[0], exoPos, {
          r1: 15,
          r2: 17,
          piOpacity: exoPi,
          piDash: hyb > 0.45 ? '4 3' : null,
          piColor: hyb > 0.45 ? (isPhenol ? C.cyan : C.amber) : C.bond,
        });

        if (isPhenol) {
          exoAtom.charge(hyb > 0.5 ? 'δ+' : m1 > 0.5 ? '+' : '', Math.max(m1, hyb), C.amber);
        } else {
          auxBond1.set(exoPos, { x: exoPos.x - 52, y: exoPos.y - 30 }, { r1: 17, r2: 17, piOpacity: 0 });
          auxBond2.set(exoPos, { x: exoPos.x + 52, y: exoPos.y - 30 }, {
            r1: 17,
            r2: 17,
            piOpacity: lerp(1 - m1, 0.55, hyb),
            piDash: hyb > 0.45 ? '4 3' : null,
          });
          auxAtom1.charge(MINUS, 1, C.cyan);
          auxAtom2.charge(hyb > 0.5 ? `δ${MINUS}` : m1 > 0.5 ? MINUS : '', Math.max(m1, hyb), C.cyan);
        }

        // Moving electron pair position
        if (hyb > 0.55) {
          pair.hide();
        } else if (t < 0.29) {
          pair.along(hop1Path, m1, { opacity: 1 - hyb });
        } else if (t < 0.54) {
          if (isPhenol) pair.along(hop2Path, m2);
          else pair.place(exoPos.x + 68, exoPos.y - 38, { angle: 0.4, gap: 8 });
        } else {
          if (isPhenol) pair.along(hop3Path, m3, { opacity: 1 - hyb });
          else pair.place(exoPos.x + 68, exoPos.y - 38, { angle: 0.4, gap: 8, opacity: 1 - hyb });
        }

        // Charge weights on ortho-R (w1), para (wP), ortho-L (w2)
        const w1 = lerp(m1 * (1 - m2), 0.55, hyb);
        const wP = lerp(m2 * (1 - m3), 0.55, hyb);
        const w2 = lerp(m3, 0.55, hyb);
        const heat = isPhenol ? lerp(0.35, 0.05, hyb) : lerp(0.95, 0.55, hyb);
        const sym = isPhenol ? (hyb > 0.5 ? `δ${MINUS}` : MINUS) : hyb > 0.5 ? 'δ+' : '+';
        const chgCol = isPhenol ? C.cyan : C.red;

        hO1.set({ x: V[1].x, y: V[1].y, r: 40 * w1, heat, t, opacity: 0.9 * w1 });
        hP.set({ x: V[3].x, y: V[3].y, r: 40 * wP, heat, t, opacity: 0.9 * wP });
        hO2.set({ x: V[5].x, y: V[5].y, r: 40 * w2, heat, t, opacity: 0.9 * w2 });

        ringAtoms.forEach((a) => a.charge(''));
        ringAtoms[1].charge(w1 > 0.25 ? sym : '', w1, chgCol);
        ringAtoms[3].charge(wP > 0.25 ? sym : '', wP, chgCol);
        ringAtoms[5].charge(w2 > 0.25 ? sym : '', w2, chgCol);

        // Highlight ortho/para text labels when active; meta ALWAYS dim
        setAttrs(posLabels[0], { fill: w1 > 0.25 ? chgCol : C.muted });
        setAttrs(posLabels[2], { fill: wP > 0.25 ? chgCol : C.muted });
        setAttrs(posLabels[4], { fill: w2 > 0.25 ? chgCol : C.muted });

        const stName =
          hyb > 0.5
            ? 'Resonance Hybrid'
            : m3 > 0.4
              ? 'Contributor IV (Ortho′)'
              : m2 > 0.4
                ? 'Contributor III (Para)'
                : m1 > 0.4
                  ? 'Contributor II (Ortho)'
                  : 'Contributor I';
        stageTag.set({ str: stName, color: hyb > 0.5 ? chgCol : C.teal });

        setText(
          footerTxt,
          hyb > 0.5
            ? `Hybrid: ${sym} appears ONLY at ortho & para · Meta stays strictly 0%`
            : `2-carbon π hops visit ortho → para → ortho (skipping meta)`
        );
        setAttrs(footerTxt, { fill: hyb > 0.5 ? chgCol : C.muted });

        const oMeter = hyb > 0.05 ? lerp(Math.max(w1, w2), 0.78, hyb) : Math.max(w1, w2);
        const pMeter = hyb > 0.05 ? lerp(wP, 0.78, hyb) : wP;
        mOrtho.set(oMeter, `${Math.round(oMeter * 100)}%`);
        mMeta.set(0, '0% (NEVER)');
        mPara.set(pMeter, `${Math.round(pMeter * 100)}%`);
        setText(
          bottomRule,
          isPhenol ? '+M activates ortho & para; meta gets 0% +M.' : `${MINUS}M deactivates ortho & para; electrophiles go meta.`
        );
        setAttrs(bottomRule, { fill: C.teal });
      },
    };
  },
};
