/**
 * Scene 3 — Resonance / Mesomeric Push & Pull (+M, -M & Coplanarity)
 *
 * Systems: Phenol (+M), Nitrobenzene (-M), Allyl Carbocation.
 * Uses strict concerted two-arrow perimeter electron pushing (never jumping
 * across the ring center) so every carbon and nitrogen obeys the octet rule:
 *   Phenol (+M):
 *     Step 1: Arrow 1A (O lone pair → O–C1) + Arrow 1B (C1=C2 π → C2 ortho⁻)
 *     Step 2: Arrow 2A (C2⁻ lone pair → C2–C3) + Arrow 2B (C3=C4 π → C4 para⁻)
 *     Step 3: Arrow 3A (C4⁻ lone pair → C4–C5) + Arrow 3B (C5=C6 π → C6 ortho′⁻)
 *   Nitrobenzene (-M):
 *     Step 1: Arrow 1A (C1=C2 π → C1–N) + Arrow 1B (N=O π → O⁻), leaving C2 ortho⁺
 *     Step 2: Perimeter shift (C3=C4 π → C2–C3), moving + from C2 ortho⁺ to C4 para⁺
 *     Step 3: Perimeter shift (C5=C6 π → C4–C5), moving + from C4 para⁺ to C6 ortho′⁺
 * Includes "Twist 90° (SIR / Break Coplanarity)" toggle that twists the
 * conjugated 2p orbital perpendicular and freezes resonance flow immediately.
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
    why: 'Concerted two-arrow shifts form C2=C3 while breaking C3=C4 onto C4, so meta (C3/C5) stays 4-bonded and neutral.',
  },
  captions: (opts) => {
    if (opts.sir === 'twisted') {
      return [
        {
          at: 0,
          lines: [
            'Next: We will try to push electrons across a 90°-twisted substituent (Steric Inhibition of Resonance).',
            'Why: Bulky ortho groups force the substituent out of the ring plane so its 2p orbital turns perpendicular.',
            'Watch what happens to resonance when parallel 2p–2p overlap disappears.',
          ],
        },
        {
          at: 0.35,
          lines: [
            'At 90°, the substituent’s 2p orbital is perpendicular to the ring’s 2p orbitals (0% overlap).',
            'Electrons cannot cross the gap — the curved arrow stalls and no π electrons move into or out of the ring.',
            'Why: Resonance requires continuous side-by-side 2p orbital overlap.',
          ],
        },
        {
          at: 0.7,
          lines: [
            'Every lone pair and π bond stays trapped on its original atom; ortho, meta, and para stay at 0% ±M charge.',
            'Why: Without coplanarity, mesomeric (±M) delocalization is completely switched off.',
          ],
        },
        {
          at: 1.0,
          lines: [
            'Result: SIR shuts off ±M resonance completely (only through-σ ±I inductive pull/push still operates).',
            'Switch back to Planar (0°) to re-align the 2p orbitals and watch electrons flow around the ring.',
          ],
        },
      ];
    }
    if (opts.sys === 'allyl') {
      return [
        {
          at: 0,
          lines: [
            'Next: The C1=C2 π electron pair will swing over into the C2–C3 bond to fill C3’s empty 2p orbital.',
            'Why: C3 has only 6 valence electrons (hot red +1 charge); spreading that + charge over two carbons lowers energy.',
            'Watch both ends share the charge while central C2 stays neutral.',
          ],
        },
        {
          at: 0.35,
          lines: [
            'The 2 yellow π electrons leave the C1=C2 bond and flow into the C2–C3 space to form a new π bond.',
            'Why C2 stays neutral: C2 keeps one π bond the whole time (4 bonds = full octet, never overloaded).',
          ],
        },
        {
          at: 0.7,
          lines: [
            'Now C2=C3 is a double bond and C1 is left with the empty 2p orbital (+1 charge).',
            'Why both forms matter: Because C1 and C3 are identical, the π electrons smear evenly across all three carbons.',
          ],
        },
        {
          at: 1.0,
          lines: [
            'Resonance Hybrid: Dashed 1.5-order bonds span C1–C2–C3 with a cooled +½ charge on C1 and C3 only.',
            'Why it is so stable: Halving the concentrated +1 charge onto two carbons cuts potential energy sharply.',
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
              'Next: Oxygen’s lone pair will push into the benzene ring, relaying π electrons around the perimeter.',
              'Why: Oxygen’s 2p lone pair stands parallel to the ring’s 2p orbitals, letting electrons spread out and lower energy.',
              'Watch why charge lands ONLY on ortho (C2, C6) and para (C4) — never on meta (C3, C5).',
            ]
          : [
              `Next: The electron-hungry ${MINUS}NO₂ group will pull π electrons out of the benzene ring along the perimeter.`,
              'Why: Planar N=O aligns its π orbitals with the ring, drawing electron density onto electronegative oxygen.',
              'Watch why + charge appears ONLY on ortho (C2, C6) and para (C4) — never on meta (C3, C5).',
            ],
      },
      {
        at: 0.35,
        lines: isPhenol
          ? [
              'Two arrows move together: O’s lone pair forms C1=O⁺ while the C1=C2 π pair breaks onto ortho C2 (C2⁻).',
              'Why two arrows? Ipso C1 already has 4 bonds — it must push C1=C2 away to obey the octet rule.',
            ]
          : [
              `Two arrows move together: C1=C2 π electrons swing into C1=N⁺ while the N=O π pair breaks onto O${MINUS}.`,
              'Why two arrows? Nitrogen already has 4 bonds (full octet), so N=O must open onto O⁻ as C2 becomes C2⁺.',
            ],
      },
      {
        at: 0.7,
        lines: isPhenol
          ? [
              'Perimeter relay: C2⁻ forms C2=C3 as C3=C4 breaks onto para C4⁻; then C4⁻ forms C4=C5 as C5=C6 breaks onto C6⁻.',
              'Why meta (C3, C5) is bypassed: Stopping a lone pair on C3 or C5 would give them 5 bonds — violating the octet rule!',
              'Instead, C3 and C5 merely trade one π bond for another and stay 4-bonded and neutral.',
            ]
          : [
              'Perimeter relay: C3=C4 swings into C2=C3 (moving + to para C4⁺), then C5=C6 swings into C4=C5 (moving + to C6⁺).',
              'Why meta (C3, C5) is bypassed: Each π shift pivots on C3/C5, so they always keep 4 bonds (octet rule) and never lose a bond.',
            ],
      },
      {
        at: 1.0,
        lines: isPhenol
          ? [
              `Resonance Hybrid: Cool cyan δ${MINUS} halos sit ONLY on ortho (C2, C6) and para (C4); meta stays 0%.`,
              'Why it guides reactions: Electron-seeking electrophiles attack Phenol exclusively at the electron-rich ortho & para carbons.',
            ]
          : [
              'Resonance Hybrid: δ+ sits ONLY on ortho (C2, C6) and para (C4), leaving meta carbons least electron-poor.',
              'Why it guides reactions: Electrophiles avoid the δ+ ortho/para sites and attack Nitrobenzene at META!',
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
    text(pSide, 685, 166, sys === 'allyl' ? 'C2' : 'C1(ipso)', { size: 11.5, weight: 700, fill: C.muted, anchor: 'middle' });
    text(pSide, 755, 166, sys === 'allyl' ? 'C3⁺' : 'C2(ortho)', { size: 11.5, weight: 700, fill: C.muted, anchor: 'middle' });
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

      // Tail directly on electron-rich C1=C2 pi bond -> Head on C2-C3 bond
      const arrow = new CurvedArrow(pMain, { from: { x: 206, y: 210 }, to: { x: 330, y: 210 }, bend: -0.45 });
      const piPair = new ElectronPair(pMain);
      const sirBlock = text(pMain, 206, 176, '✕ No Overlap', { size: 13, weight: 800, fill: C.red, anchor: 'middle', opacity: 0 });
      const note = text(pMain, 268, 386, '', { size: 12, weight: 700, fill: C.cyan, anchor: 'middle' });

      const movePath = arcSampler({ x: 206, y: 214 }, { x: 330, y: 214 }, -0.28);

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
            piPair.place(206, 214, { angle: 0.3, gap: 10 });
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
            piPair.split(lerpPt({ x: 330, y: 214 }, { x: 206, y: 214 }, 0.5 * hyb), { x: 330, y: 214 }, 0.9);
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
              : 'C1=C2 π pair shifts into C2=C3, moving + to vacated C1'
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
    /* PHENOL (+M) & NITROBENZENE (-M) — CONCERTED PERIMETER MECHANISM   */
    /* ================================================================ */
    const isPhenol = sys === 'phenol';
    const center = { x: 268, y: 254 };
    const R = 72;
    // V[0]=C1(ipso), V[1]=C2(ortho), V[2]=C3(meta), V[3]=C4(para), V[4]=C5(meta), V[5]=C6(ortho')
    const V = [0, 1, 2, 3, 4, 5].map((i) => {
      const a = rad(-90 + i * 60);
      return { x: center.x + R * Math.cos(a), y: center.y + R * Math.sin(a), a };
    });

    // Radially nudge any perimeter point outward (d > 0) or inward (d < 0) from ring center
    const outPt = (p, d) => {
      const dx = p.x - center.x;
      const dy = p.y - center.y;
      const L = Math.hypot(dx, dy) || 1;
      return { x: p.x + (dx / L) * d, y: p.y + (dy / L) * d };
    };
    const edgeMid = (i) => lerpPt(V[i], V[(i + 1) % 6], 0.5);

    // Halos on ortho C2 (V[1]), para C4 (V[3]), ortho' C6 (V[5])
    const hO1 = new Halo(pMain);
    const hP = new Halo(pMain);
    const hO2 = new Halo(pMain);

    // 6 ring bonds: ringBonds[i] connects C(i+1) to C((i+1)%6 + 1)
    const ringBonds = [0, 1, 2, 3, 4, 5].map(() => new Bond(pMain));
    const exoBond = new Bond(pMain);

    // Substituent atoms above C1 (V[0])
    const exoPos = { x: center.x, y: 110 };
    const oLPos = { x: exoPos.x - 52, y: exoPos.y - 30 };
    const oRPos = { x: exoPos.x + 52, y: exoPos.y - 30 };
    let auxBond1 = null;
    let auxBond2 = null;
    let exoAtom = null;
    let auxAtom1 = null;
    let auxAtom2 = null;

    if (isPhenol) {
      auxBond1 = new Bond(pMain);
      exoAtom = new Atom(pMain, 'O', exoPos.x, exoPos.y, { chgDx: 23, chgDy: 10 });
      auxAtom1 = new Atom(pMain, 'H', exoPos.x + 48, exoPos.y - 22);
      auxBond1.set(exoPos, { x: exoPos.x + 48, y: exoPos.y - 22 }, { r1: 17, r2: 12 });
    } else {
      auxBond1 = new Bond(pMain);
      auxBond2 = new Bond(pMain);
      exoAtom = new Atom(pMain, 'N', exoPos.x, exoPos.y, { chgDx: 23, chgDy: 10 });
      exoAtom.charge('+', 1, C.red);
      auxAtom1 = new Atom(pMain, 'O', oLPos.x, oLPos.y, { chgDx: -22, chgDy: -6 });
      auxAtom2 = new Atom(pMain, 'O', oRPos.x, oRPos.y, { chgDx: 22, chgDy: -6 });
    }

    // Ring carbons labeled C1..C6 with clean outward charge offsets
    const chgOffsets = [
      [0, -26],
      [27, -15],
      [26, 14],
      [0, 27],
      [-26, 14],
      [-27, -15],
    ];
    const ringAtoms = V.map((v, i) =>
      new Atom(pMain, 'C', v.x, v.y, {
        r: 15.5,
        label: `C${i + 1}`,
        size: 11.5,
        chgDx: chgOffsets[i][0],
        chgDy: chgOffsets[i][1],
      })
    );

    const posLabels = [
      [V[1].x + 50, V[1].y - 14, 'ortho'],
      [V[2].x + 40, V[2].y + 18, 'meta (0%)'],
      [V[3].x, V[3].y + 47, 'para'],
      [V[4].x - 40, V[4].y + 18, 'meta (0%)'],
      [V[5].x - 50, V[5].y - 14, 'ortho′'],
    ].map(([lx, ly, str]) =>
      text(pMain, lx, ly, str, {
        size: 11,
        weight: 700,
        fill: str.startsWith('meta') ? C.dim : C.muted,
        anchor: lx === V[3].x ? 'middle' : lx > center.x ? 'start' : 'end',
      })
    );

    // TWO simultaneous (staggered) moving electron pairs + concerted perimeter curved arrows!
    const pairA = new ElectronPair(pMain);
    const pairB = new ElectronPair(pMain);

    const arrow1A = new CurvedArrow(pMain);
    const arrow1B = new CurvedArrow(pMain);
    const arrow2A = new CurvedArrow(pMain);
    const arrow2B = new CurvedArrow(pMain);
    const arrow3A = new CurvedArrow(pMain);
    const arrow3B = new CurvedArrow(pMain);

    const exoMid = lerpPt(exoPos, V[0], 0.5);
    const oLonePt = { x: exoPos.x - 21, y: exoPos.y + 3 };
    const c2LonePt = { x: V[1].x + 18, y: V[1].y + 4 };
    const c4LoneRPt = { x: V[3].x + 15, y: V[3].y + 8 };
    const c4LoneLPt = { x: V[3].x - 15, y: V[3].y + 8 };
    const c4LoneMid = { x: V[3].x, y: V[3].y + 19 };
    const c6LonePt = { x: V[5].x - 18, y: V[5].y + 4 };

    let path1A, path1B, path2A, path2B, path3A, path3B;

    if (isPhenol) {
      // Step 1 (O -> C2 ortho):
      //   1A: O lone pair -> O–C1 bond (forming C1=O+)
      //   1B: C1=C2 pi bond -> C2 ortho (forming C2- lone pair)
      arrow1A.geometry(oLonePt, { x: exoMid.x - 5, y: exoMid.y }, -0.56);
      arrow1B.geometry(outPt(edgeMid(0), 6), { x: V[1].x + 6, y: V[1].y - 16 }, 0.58);
      path1A = arcSampler(oLonePt, { x: exoMid.x - 4, y: exoMid.y }, -0.42);
      path1B = arcSampler(outPt(edgeMid(0), -3), c2LonePt, 0.45);

      // Step 2 (C2 ortho -> C4 para):
      //   2A: C2- lone pair -> C2–C3 bond (forming C2=C3)
      //   2B: C3=C4 pi bond -> C4 para (so C3 meta never exceeds 4 bonds!)
      arrow2A.geometry(c2LonePt, outPt(edgeMid(1), 6), 0.58);
      arrow2B.geometry(outPt(edgeMid(2), 6), c4LoneRPt, 0.58);
      path2A = arcSampler(c2LonePt, outPt(edgeMid(1), -3), 0.45);
      path2B = arcSampler(outPt(edgeMid(2), -3), c4LoneMid, 0.45);

      // Step 3 (C4 para -> C6 ortho'):
      //   3A: C4- lone pair -> C4–C5 bond (forming C4=C5)
      //   3B: C5=C6 pi bond -> C6 ortho' (so C5 meta never exceeds 4 bonds!)
      arrow3A.geometry(c4LoneLPt, outPt(edgeMid(3), 6), 0.58);
      arrow3B.geometry(outPt(edgeMid(4), 6), c6LonePt, 0.58);
      path3A = arcSampler(c4LoneMid, outPt(edgeMid(3), -3), 0.45);
      path3B = arcSampler(outPt(edgeMid(4), -3), c6LonePt, 0.45);
    } else {
      // Nitrobenzene (-M):
      // Step 1 (2 concerted arrows so N+ never exceeds 4 bonds!):
      //   1A: C1=C2 pi bond -> C1–N bond (forming C1=N+ and leaving C2+ ortho)
      //   1B: N=O_R pi bond -> O_R^-
      const noRMid = lerpPt(exoPos, oRPos, 0.5);
      const oRLone = { x: oRPos.x + 16, y: oRPos.y - 12 };
      arrow1A.geometry(outPt(edgeMid(0), 6), { x: exoMid.x + 6, y: exoMid.y }, -0.58);
      arrow1B.geometry(noRMid, { x: oRPos.x + 4, y: oRPos.y - 16 }, -0.55);
      path1A = arcSampler(outPt(edgeMid(0), -3), { x: exoMid.x + 4, y: exoMid.y }, -0.44);
      path1B = arcSampler(noRMid, oRLone, -0.42);

      // Step 2 (Perimeter pi-bond shift: C3=C4 -> C2=C3, moving + from C2+ to C4+):
      arrow2A.geometry(outPt(edgeMid(2), 6), outPt(edgeMid(1), 6), -0.58);
      path2A = arcSampler(outPt(edgeMid(2), -3), outPt(edgeMid(1), -3), -0.45);
      path2B = () => oRLone;

      // Step 3 (Perimeter pi-bond shift: C5=C6 -> C4=C5, moving + from C4+ to C6+):
      arrow3A.geometry(outPt(edgeMid(4), 6), outPt(edgeMid(3), 6), -0.58);
      path3A = arcSampler(outPt(edgeMid(4), -3), outPt(edgeMid(3), -3), -0.45);
      path3B = () => oRLone;
    }

    const sirBanner = new Tag(pMain, center.x, 148, '90° SIR: Coplanarity Broken → No Flow', { color: C.red });
    const footerTxt = text(pMain, center.x, 405, '', { size: 11.5, weight: 700, fill: C.cyan, anchor: 'middle' });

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
            pairA.place(oLonePt.x, oLonePt.y, { angle: Math.PI / 2, gap: 9 });
            pairB.place(outPt(edgeMid(0), -3).x, outPt(edgeMid(0), -3).y, { angle: rad(-30), gap: 9 });
          } else {
            const dx = lerp(52, 16, tw);
            auxAtom1.move(exoPos.x - dx, exoPos.y - 30);
            auxAtom2.move(exoPos.x + dx, exoPos.y - 30);
            auxBond1.set(exoPos, { x: exoPos.x - dx, y: exoPos.y - 30 }, { r1: 17, r2: 17, piOpacity: 0 });
            auxBond2.set(exoPos, { x: exoPos.x + dx, y: exoPos.y - 30 }, { r1: 17, r2: 17, piOpacity: 1 });
            auxAtom1.charge(MINUS, 1, C.cyan);
            auxAtom2.charge('');
            pairA.place(outPt(edgeMid(0), -3).x, outPt(edgeMid(0), -3).y, { angle: rad(-30), gap: 9 });
            pairB.hide();
          }

          // Kekulé I stays frozen
          [1, 0, 1, 0, 1, 0].forEach((pi, i) =>
            ringBonds[i].set(V[i], V[(i + 1) % 6], { r1: 15.5, r2: 15.5, inner: center, piOpacity: pi })
          );
          exoBond.set(V[0], exoPos, { r1: 15.5, r2: 17, piOpacity: 0 });
          ringAtoms.forEach((a) => a.charge(''));
          if (isPhenol) exoAtom.charge('');
          hO1.set({ x: V[1].x, y: V[1].y, r: 0, opacity: 0, t });
          hP.set({ x: V[3].x, y: V[3].y, r: 0, opacity: 0, t });
          hO2.set({ x: V[5].x, y: V[5].y, r: 0, opacity: 0, t });

          arrow1A.set(0.35 * bell(t, 0.2, 0.65), 0.7);
          arrow1B.set(0, 0);
          arrow2A.set(0, 0);
          arrow2B.set(0, 0);
          arrow3A.set(0, 0);
          arrow3B.set(0, 0);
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

        /* ---- Planar concerted two-arrow cascade ---- */
        sirBanner.set({ opacity: 0 });
        sideExoOrb.set({ phi: 0 });
        sideRing1.set({ phi: 0 });
        sideRing2.set({ phi: 0 });
        setAttrs(sideBridge, { opacity: 0.28 });
        setAttrs(sideX, { opacity: 0 });
        setText(sideMsg, 'Coplanar 2p array → continuous π channel');
        setAttrs(sideMsg, { fill: C.cyan });

        // Timeline engineered so t = 0, 0.35, 0.50, 0.70, 1.00 each highlight a crisp stage:
        //   Step 1 (I  -> II,  ortho C2):  t ∈ [0.03 .. 0.38] (visible at t = 0.35!)
        //   Step 2 (II -> III, para C4):   t ∈ [0.39 .. 0.63] (mid-flight at t = 0.50!)
        //   Step 3 (III -> IV, ortho' C6): t ∈ [0.64 .. 0.87] (in-flight at t = 0.70!)
        //   Hybrid (IV -> Hybrid):         t ∈ [0.88 .. 0.98] (complete at t = 1.00!)
        const a1A = seg(t, 0.03, 0.14);
        const a1B = seg(t, 0.07, 0.18);
        const fade1 = 1 - seg(t, 0.36, 0.39);
        const m1A = ease(seg(t, 0.11, 0.31));
        const m1B = ease(seg(t, 0.15, 0.36));

        const a2A = seg(t, 0.39, 0.46);
        const a2B = seg(t, 0.42, 0.49);
        const fade2 = 1 - seg(t, 0.61, 0.64);
        const m2A = ease(seg(t, 0.43, 0.58));
        const m2B = ease(seg(t, 0.46, 0.61));

        const a3A = seg(t, 0.64, 0.685);
        const a3B = seg(t, 0.66, 0.70);
        const fade3 = 1 - seg(t, 0.85, 0.88);
        const m3A = ease(seg(t, 0.665, 0.81));
        const m3B = ease(seg(t, 0.685, 0.84));

        const hyb = ease(seg(t, 0.88, 0.98));

        // Draw concerted curved arrows (2 simultaneous arrows per step in Phenol; 2 in Step 1 + perimeter shifts in Nitro)
        arrow1A.set(a1A, fade1);
        arrow1B.set(a1B, fade1);
        arrow2A.set(a2A, fade2);
        arrow2B.set(isPhenol ? a2B : 0, isPhenol ? fade2 : 0);
        arrow3A.set(a3A, fade3);
        arrow3B.set(isPhenol ? a3B : 0, isPhenol ? fade3 : 0);

        // Dynamically form and break each perimeter pi-bond in exact sync with staggered pairA & pairB!
        //   b0 (C1=C2): breaks with m1B (Phenol) or m1A (Nitro)
        //   b1 (C2=C3): forms with m2A
        //   b2 (C3=C4): breaks with m2B (Phenol) or m2A (Nitro)
        //   b3 (C4=C5): forms with m3A
        //   b4 (C5=C6): breaks with m3B (Phenol) or m3A (Nitro)
        //   b5 (C6-C1): 0 in I..IV, partial in Hybrid
        const piOrders = isPhenol
          ? [1 - m1B, m2A, 1 - m2B, m3A, 1 - m3B, 0]
          : [1 - m1A, m2A, 1 - m2A, m3A, 1 - m3A, 0];

        for (let i = 0; i < 6; i++) {
          const hybPi = lerp(piOrders[i], 0.78, hyb);
          ringBonds[i].set(V[i], V[(i + 1) % 6], {
            r1: 15.5,
            r2: 15.5,
            inner: center,
            piOpacity: hybPi,
            piDash: hyb > 0.45 ? '5 4' : null,
            piColor: hyb > 0.45 ? (isPhenol ? C.cyan : C.amber) : C.bond,
          });
        }

        // Exocyclic C1=O+ / C1=N+ double-bond formation
        const exoPi = lerp(m1A, 0.68, hyb);
        exoBond.set(V[0], exoPos, {
          r1: 15.5,
          r2: 17,
          piOpacity: exoPi,
          piDash: hyb > 0.45 ? '4 3' : null,
          piColor: hyb > 0.45 ? (isPhenol ? C.cyan : C.amber) : C.bond,
        });

        if (isPhenol) {
          exoAtom.charge(hyb > 0.5 ? 'δ+' : m1A > 0.5 ? '+' : '', Math.max(m1A, hyb), C.amber);
        } else {
          auxBond1.set(exoPos, oLPos, { r1: 17, r2: 17, piOpacity: 0 });
          auxBond2.set(exoPos, oRPos, {
            r1: 17,
            r2: 17,
            piOpacity: lerp(1 - m1B, 0.55, hyb),
            piDash: hyb > 0.45 ? '4 3' : null,
          });
          auxAtom1.charge(MINUS, 1, C.cyan);
          auxAtom2.charge(hyb > 0.5 ? `δ${MINUS}` : m1B > 0.5 ? MINUS : '', Math.max(m1B, hyb), C.cyan);
        }

        // Position BOTH staggered yellow electron pairs (pairA & pairB) along actual perimeter bonds!
        const pairOp = 1 - seg(hyb, 0.15, 0.75);
        if (pairOp <= 0.01) {
          pairA.hide();
          pairB.hide();
        } else if (t < 0.385) {
          // Step 1: both pairs move simultaneously (staggered) along O->O=C1 and C1=C2->C2 (or C1=C2->C1=N and N=O->O-)
          pairA.along(path1A, m1A, { opacity: pairOp });
          pairB.along(path1B, m1B, { opacity: pairOp });
        } else if (t < 0.635) {
          // Step 2: Phenol moves C2- -> C2=C3 AND C3=C4 -> C4-; Nitro moves C3=C4 -> C2=C3 while pairB rests on O_R-
          pairA.along(path2A, m2A, { opacity: pairOp });
          if (isPhenol) {
            pairB.along(path2B, m2B, { opacity: pairOp });
          } else {
            const p = path2B(0);
            pairB.place(p.x, p.y, { angle: 0.5, gap: 8.5, opacity: pairOp });
          }
        } else {
          // Step 3: Phenol moves C4- -> C4=C5 AND C5=C6 -> C6-; Nitro moves C5=C6 -> C4=C5 while pairB rests on O_R-
          pairA.along(path3A, m3A, { opacity: pairOp });
          if (isPhenol) {
            pairB.along(path3B, m3B, { opacity: pairOp });
          } else {
            const p = path3B(0);
            pairB.place(p.x, p.y, { angle: 0.5, gap: 8.5, opacity: pairOp });
          }
        }

        // Charge weights on ortho C2 (w1), para C4 (wP), ortho' C6 (w2)
        const c2Gain = isPhenol ? m1B : m1A;
        const c2Lose = m2A;
        const c4Gain = isPhenol ? m2B : m2A;
        const c4Lose = m3A;
        const c6Gain = isPhenol ? m3B : m3A;

        const w1 = lerp(c2Gain * (1 - c2Lose), 0.58, hyb);
        const wP = lerp(c4Gain * (1 - c4Lose), 0.58, hyb);
        const w2 = lerp(c6Gain, 0.58, hyb);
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
            : c6Gain > 0.4
              ? 'IV · C6 Ortho′'
              : c4Gain > 0.4
                ? 'III · C4 Para'
                : c2Gain > 0.4
                  ? 'II · C2 Ortho'
                  : 'Kekulé I';
        stageTag.set({ str: stName, color: hyb > 0.5 ? chgCol : C.teal });

        const stepSummary =
          hyb > 0.5
            ? `Hybrid: ${sym} sits ONLY at C2, C4, C6 · C3 & C5 (meta) stay strictly 0%`
            : t < 0.385
              ? isPhenol
                ? 'Step 1: O lone pair → O=C1 while C1=C2 π breaks onto C2 (ortho⁻)'
                : 'Step 1: C1=C2 π → C1=N⁺ while N=O breaks onto O⁻ (leaving ortho C2⁺)'
              : t < 0.635
                ? isPhenol
                  ? 'Step 2: C2⁻ forms C2=C3 while C3=C4 π breaks onto C4 (para⁻)'
                  : 'Step 2: C3=C4 π shifts to C2=C3 along perimeter → + moves to para C4⁺'
                : isPhenol
                  ? 'Step 3: C4⁻ forms C4=C5 while C5=C6 π breaks onto C6 (ortho′⁻)'
                  : 'Step 3: C5=C6 π shifts to C4=C5 along perimeter → + moves to ortho′ C6⁺';
        setText(footerTxt, stepSummary);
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
