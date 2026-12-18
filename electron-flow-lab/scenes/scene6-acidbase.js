/**
 * Scene 6 — Acidic & Basic Strength (Charge Dispersal vs. Lone-Pair Availability)
 *
 * Toggles:
 *   - Acids: CH3COOH vs CF3COOH (Resonance + -I cooling)
 *   - Acids: Ethanol vs Phenol (Localized vs Ring-Delocalized O-)
 *   - Bases: CH3NH2 vs Aniline (Exposed Lone Pair grabs H+ vs +M sucks pair into ring)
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
  CurvedArrow,
  Halo,
  Meter,
  Tag,
  seg,
  ease,
  lerp,
  qPoint,
  rad,
  mixColor,
} from '../core.js';

export default {
  id: 'acidity-basicity',
  pill: 'Acids & Bases',
  title: '6. Acidic & Basic Strength (Charge Dispersal vs. Lone-Pair Availability)',
  toggles: [
    {
      key: 'pair',
      label: 'Comparison',
      default: 'carbox',
      options: [
        { value: 'carbox', label: 'Acids: CH₃COOH vs CF₃COOH' },
        { value: 'alc_phe', label: 'Acids: Ethanol vs Phenol' },
        { value: 'bases', label: 'Bases: CH₃NH₂ vs Aniline' },
      ],
    },
  ],
  predict: {
    q: 'Why is Aniline a weaker base than Methylamine?',
    options: ['Ring pulls lone pair in', 'Steric block'],
    correct: 0,
    why: 'Aniline’s N lone pair delocalizes into the benzene π-ring (+M), making it far less available to capture H+.',
  },
  captions: (opts) => {
    const mode = opts.pair || 'carbox';
    if (mode === 'bases') {
      return [
        {
          at: 0,
          lines: [
            'Next: An incoming proton (H⁺) will approach Methylamine (left) and Aniline (right) to test basic strength.',
            'Why it matters: A strong base needs its nitrogen lone pair sitting freely on N, ready to donate to H⁺.',
            'Watch where Aniline’s nitrogen lone pair goes before H⁺ even arrives.',
          ],
        },
        {
          at: 0.35,
          lines: [
            'In CH₃NH₂, the +I methyl group pushes electron density toward N, keeping the yellow lone pair exposed on N.',
            'In Aniline, +M resonance pulls N’s lone pair into the benzene ring (C=N⁺ forms as ring π breaks onto C2⁻).',
            'Why: Parallel 2p orbitals in Aniline spread N’s lone pair into the ring, hiding it from H⁺.',
          ],
        },
        {
          at: 0.7,
          lines: [
            'CH₃NH₂’s exposed lone pair shoots out to form an N–H bond and capture H⁺ cleanly.',
            'On Aniline, N is now electron-poor (δ+) — its lone pair is busy in the ring, so H⁺ bounces off!',
          ],
        },
        {
          at: 1.0,
          lines: [
            'Result: Methylamine (pK_b = 3.38) is ~1,000,000× stronger as a base than Aniline (pK_b = 9.38).',
            'Key contrast: Resonance helps ACIDS (spreads out A⁻ charge) but weakens BASES (hides the lone pair).',
          ],
        },
      ];
    }
    if (mode === 'alc_phe') {
      return [
        {
          at: 0,
          lines: [
            'Next: Both Ethanol (left) and Phenol (right) will lose H⁺ so we can compare their conjugate bases.',
            'Why: An acid releases H⁺ easily ONLY if the leftover negative charge on O⁻ can be cooled and stabilized.',
            'Watch which O⁻ spreads its negative charge out — and which stays stuck hot red.',
          ],
        },
        {
          at: 0.35,
          lines: [
            'The O–H σ electrons stay behind on oxygen as H⁺ leaves, putting a concentrated −1 charge on both oxygens.',
            'Both conjugate bases start hot red — now watch how each carbon skeleton responds to O⁻.',
          ],
        },
        {
          at: 0.7,
          lines: [
            'In Ethoxide (left), the sp³ ethyl group has no π bonds (no resonance) and pushes +I density onto O⁻ — heating it up!',
            'In Phenoxide (right), O⁻’s lone pair pushes into the benzene ring, spreading negative charge onto ortho & para carbons.',
          ],
        },
        {
          at: 1.0,
          lines: [
            'Result: Cooler phenoxide makes Phenol (pK_a 10) ~1,000,000× more acidic than Ethanol (pK_a ~16).',
            'Why: Hot red Ethoxide desperately re-grabs H⁺, whereas resonance-cooled Phenoxide is happy to let H⁺ go.',
          ],
        },
      ];
    }
    return [
      {
        at: 0,
        lines: [
          'Next: Acetic acid (CH₃COOH) and Trifluoroacetic acid (CF₃COOH) will release H⁺ to form carboxylate ions.',
          'Why: Both ions share O⁻ across two oxygens by resonance, so the tie-breaker is how −CH₃ vs −CF₃ pulls σ electrons.',
          'Watch which conjugate base cools faster to icy cyan.',
        ],
      },
      {
        at: 0.35,
        lines: [
          'H⁺ detaches from −OH, leaving the bonding electron pair on O⁻; both carboxylates immediately delocalize O⁻ across both oxygens.',
          'Since resonance is identical on both sides, the inductive effect of the attached group decides the winner.',
        ],
      },
      {
        at: 0.7,
        lines: [
          'Left (CH₃COO⁻): −CH₃ pushes +I σ electrons toward the carboxylate, slightly concentrating the negative charge.',
          `Right (CF₃COO⁻): Three electronegative fluorines exert massive ${MINUS}I pull through the σ bonds, draining negative charge away!`,
        ],
      },
      {
        at: 1.0,
        lines: [
          'Result: CF₃COO⁻ cools to icy cyan (pK_a 0.23), making CF₃COOH ~34,000× stronger than CH₃COOH (pK_a 4.76).',
          `Why: Any ${MINUS}I or ${MINUS}M group that pulls electron density away from A⁻ stabilizes it and boosts acidity.`,
        ],
      },
    ];
  },
  trap: 'Stronger acid = more dispersed conjugate base; stronger base = more localized, available lone pair.',

  create(layer, opts) {
    const mode = opts.pair || 'carbox';

    /* ================================================================ */
    /* MODE 1: CH3COOH vs CF3COOH                                       */
    /* ================================================================ */
    if (mode === 'carbox') {
      const pL = panel(layer, 12, 12, 402, 266, 'CH₃COOH · pKₐ = 4.76');
      const pR = panel(layer, 426, 12, 402, 266, 'CF₃COOH · pKₐ = 0.23');
      const tagL = new Tag(pL, 336, 28, 'Weaker Acid', { color: C.amber });
      const tagR = new Tag(pR, 746, 28, 'Stronger Acid', { color: C.cyan });

      const buildCarbox = (parent, x0, isCF3) => {
        const sub = { x: x0 + 82, y: 146 };
        const c = { x: x0 + 174, y: 146 };
        const oTop = { x: x0 + 232, y: 88 };
        const oBot = { x: x0 + 232, y: 204 };
        const hStart = { x: x0 + 298, y: 204 };

        const hTop = new Halo(parent);
        const hBot = new Halo(parent);
        const hSub = new Halo(parent);

        const bSub = new Bond(parent);
        bSub.set(sub, c, { r1: 22, r2: 16 });
        const bTop = new Bond(parent);
        const bBot = new Bond(parent);
        const bOH = new Bond(parent);

        // Inductive chevron on C-Sub bond
        const chev = el(
          'path',
          {
            d: isCF3 ? 'M6,-6 L-6,0 L6,6 M14,-6 L2,0 L14,6' : 'M-6,-6 L6,0 L-6,6',
            fill: 'none',
            stroke: isCF3 ? C.cyan : C.amber,
            'stroke-width': 2.2,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            transform: `translate(${x0 + 130},122)`,
          },
          parent
        );
        text(parent, x0 + 130, 110, isCF3 ? `Strong ${MINUS}I Pull` : '+I Push', {
          size: 11,
          weight: 700,
          fill: isCF3 ? C.cyan : C.amber,
          anchor: 'middle',
        });

        // Concerted two-arrow carboxylate resonance (O- -> C-O bond AND C=O pi -> O-)
        const resArrowA = new CurvedArrow(parent, {
          from: { x: oBot.x - 2, y: oBot.y - 18 },
          to: { x: (c.x + oBot.x) / 2 + 4, y: (c.y + oBot.y) / 2 - 2 },
          bend: -0.5,
        });
        const resArrowB = new CurvedArrow(parent, {
          from: { x: (c.x + oTop.x) / 2 + 4, y: (c.y + oTop.y) / 2 + 2 },
          to: { x: oTop.x - 2, y: oTop.y + 18 },
          bend: -0.5,
        });
        const pair = new ElectronPair(parent);

        new Atom(parent, 'C', sub.x, sub.y, {
          r: 22,
          label: isCF3 ? 'CF₃' : 'CH₃',
          color: isCF3 ? '#8ee6a0' : C.amber,
          size: 12,
        });
        new Atom(parent, 'C', c.x, c.y, { r: 16 });
        const aOTop = new Atom(parent, 'O', oTop.x, oTop.y, { r: 16 });
        const aOBot = new Atom(parent, 'O', oBot.x, oBot.y, { r: 16 });
        const aH = new Atom(parent, 'H', hStart.x, hStart.y);
        const foot = text(parent, x0 + 201, 260, '', { size: 11.5, weight: 700, fill: C.muted, anchor: 'middle' });

        return { c, oTop, oBot, sub, hStart, hTop, hBot, hSub, bTop, bBot, bOH, chev, resArrowA, resArrowB, pair, aOTop, aOBot, aH, foot };
      };

      const L = buildCarbox(pL, 12, false);
      const R = buildCarbox(pR, 426, true);

      const pBot = panel(layer, 12, 290, 816, 128, 'CONJUGATE BASE CHARGE CONCENTRATION (HOTTER = LESS STABLE)');
      const mL = new Meter(pBot, 28, 330, 370, { label: 'CH₃COO⁻ Charge (+I warms O⁻)', color: C.amber });
      const mR = new Meter(pBot, 442, 330, 370, { label: 'CF₃COO⁻ Charge (−I cools O⁻)', color: C.cyan });
      const verdict = text(pBot, 420, 398, '', { size: 12, weight: 700, fill: C.teal, anchor: 'middle' });

      return {
        update(t) {
          const uDet = ease(seg(t, 0.06, 0.42));
          const uDisp = ease(seg(t, 0.38, 0.92));

          [
            [L, false, 12],
            [R, true, 426],
          ].forEach(([S, isCF3, x0]) => {
            const hx = lerp(S.hStart.x, x0 + 362, uDet);
            S.aH.move(hx, S.hStart.y);
            S.aH.charge(uDet > 0.35 ? '+' : '', uDet, C.red);
            S.bOH.set(S.oBot, { x: hx, y: S.hStart.y }, { r1: 16, r2: 12, sigmaOpacity: 1 - uDet });

            // Carboxylate resonance
            S.bTop.set(S.c, S.oTop, {
              r1: 16,
              r2: 16,
              piOpacity: lerp(1, 0.78, uDisp),
              piDash: uDisp > 0.45 ? '4 3' : null,
              piColor: uDisp > 0.45 ? C.cyan : C.bond,
            });
            S.bBot.set(S.c, S.oBot, {
              r1: 16,
              r2: 16,
              piOpacity: 0.78 * uDisp,
              piDash: '4 3',
              piColor: C.cyan,
            });
            const fadeCarbox = 1 - seg(t, 0.74, 0.9);
            S.resArrowA.set(seg(t, 0.36, 0.56), fadeCarbox);
            S.resArrowB.set(seg(t, 0.4, 0.6), fadeCarbox);

            // Electron pair moves from O-H bond onto O-, then delocalizes
            S.pair.place(lerp(S.oBot.x + 32, S.oBot.x - 6, uDet), lerp(S.oBot.y, S.c.y, 0.45 * uDisp), {
              angle: Math.PI / 2,
              gap: 9,
              opacity: 1 - 0.55 * uDisp,
            });

            const targetHeat = isCF3 ? 0.06 : 0.54;
            const heat = lerp(0.96, targetHeat, uDisp);
            const rBot = lerp(46 * uDet, isCF3 ? 22 : 34, uDisp);
            const rTop = lerp(0, isCF3 ? 22 : 34, uDisp);

            S.hBot.set({ x: S.oBot.x, y: S.oBot.y, r: rBot, heat, t, opacity: 0.9 * uDet });
            S.hTop.set({ x: S.oTop.x, y: S.oTop.y, r: rTop, heat, t, opacity: 0.85 * uDisp });
            if (isCF3) {
              S.hSub.set({ x: S.sub.x, y: S.sub.y, r: 30 * uDisp, heat: 0.05, t, opacity: 0.65 * uDisp });
            }

            const sym = uDisp > 0.5 ? `δ${MINUS}` : uDet > 0.4 ? MINUS : '';
            const col = mixColor(C.cyan, C.red, heat);
            S.aOBot.charge(sym, uDet, col);
            S.aOTop.charge(uDisp > 0.4 ? `δ${MINUS}` : '', uDisp, col);
            setAttrs(S.chev, { opacity: 0.35 + 0.65 * uDisp });

            setText(
              S.foot,
              uDisp > 0.5
                ? isCF3
                  ? 'Resonance + 3F (−I) drains charge → icy stable CF₃COO⁻'
                  : 'Resonance helps, but +I of CH₃ leaves O⁻ warmer'
                : uDet > 0.3
                  ? 'H⁺ departs, leaving concentrated −1 on O⁻'
                  : 'Neutral carboxylic acid before deprotonation'
            );
            setAttrs(S.foot, { fill: uDisp > 0.5 ? (isCF3 ? C.cyan : C.amber) : C.muted });
          });

          const cL = uDet * lerp(0.95, 0.56, uDisp);
          const cR = uDet * lerp(0.95, 0.16, uDisp);
          mL.set(cL, uDet > 0.1 ? `${Math.round(cL * 100)}% Warm` : '0%', mixColor(C.cyan, C.red, cL));
          mR.set(cR, uDet > 0.1 ? `${Math.round(cR * 100)}% Cooled` : '0%', mixColor(C.cyan, C.red, cR));
          tagL.set({ str: uDisp > 0.6 ? 'pKₐ 4.76 · Weaker' : 'Acetic Acid' });
          tagR.set({ str: uDisp > 0.6 ? 'pKₐ 0.23 · Stronger' : 'TFA' });
          setText(
            verdict,
            uDisp > 0.5
              ? 'Cooler conjugate base = Stronger acid → CF₃COOH beats CH₃COOH by ~34,000×!'
              : 'Deprotonate first, then compare how well each skeleton disperses O⁻ charge.'
          );
        },
      };
    }

    /* ================================================================ */
    /* MODE 2: ETHANOL vs PHENOL                                        */
    /* ================================================================ */
    if (mode === 'alc_phe') {
      const pL = panel(layer, 12, 12, 402, 266, 'ETHANOL · pKₐ ≈ 16');
      const pR = panel(layer, 426, 12, 402, 266, 'PHENOL · pKₐ = 10.0');
      new Tag(pL, 336, 28, 'Localized O⁻', { color: C.red });
      new Tag(pR, 746, 28, 'Delocalized O⁻', { color: C.cyan });

      // Left: Ethanol
      const etSub = { x: 118, y: 150 };
      const etO = { x: 224, y: 150 };
      const etH0 = { x: 294, y: 150 };
      const etHalo = new Halo(pL);
      new Bond(pL).set(etSub, etO, { r1: 23, r2: 16 });
      const etBOH = new Bond(pL);
      const etPair = new ElectronPair(pL);
      text(pL, 172, 124, 'sp³ (+I Push · Blocks π)', { size: 11, weight: 700, fill: C.red, anchor: 'middle' });
      new Atom(pL, 'C', etSub.x, etSub.y, { r: 23, label: 'C₂H₅', size: 11.5, color: C.amber });
      const aEtO = new Atom(pL, 'O', etO.x, etO.y, { r: 16 });
      const aEtH = new Atom(pL, 'H', etH0.x, etH0.y);
      const etFoot = text(pL, 213, 258, '', { size: 11.5, weight: 700, fill: C.red, anchor: 'middle' });

      // Right: Phenol (horizontal ring + O-H on right; V[0]=right ipso, V[1]=bottom-right ortho, V[5]=top-right ortho)
      const rc = { x: 542, y: 152 };
      const R = 50;
      const V = [0, 1, 2, 3, 4, 5].map((i) => {
        const a = rad(i * 60); // V[0] = rightmost ipso
        return { x: rc.x + R * Math.cos(a), y: rc.y + R * Math.sin(a) };
      });
      const phO = { x: 662, y: 152 };
      const phH0 = { x: 724, y: 152 };

      const phOHalo = new Halo(pR);
      const phRingHalos = [1, 3, 5].map(() => new Halo(pR)); // ortho, para, ortho

      const phRingBonds = [0, 1, 2, 3, 4, 5].map(() => new Bond(pR));
      const phCO = new Bond(pR);
      const phOH = new Bond(pR);
      // Concerted two-arrow entry into benzene ring (O- -> C1=O AND V[0]=V[1] pi -> V[1] ortho-)
      const phArrowA = new CurvedArrow(pR, {
        from: { x: phO.x - 4, y: phO.y - 18 },
        to: { x: (V[0].x + phO.x) / 2, y: phO.y - 4 },
        bend: 0.52,
      });
      const phArrowB = new CurvedArrow(pR, {
        from: { x: (V[0].x + V[1].x) / 2 + 5, y: (V[0].y + V[1].y) / 2 + 3 },
        to: { x: V[1].x + 12, y: V[1].y + 8 },
        bend: 0.55,
      });
      const phPair = new ElectronPair(pR);

      V.forEach((v) => new Atom(pR, 'C', v.x, v.y, { r: 13, size: 11.5 }));
      const aPhO = new Atom(pR, 'O', phO.x, phO.y, { r: 16 });
      const aPhH = new Atom(pR, 'H', phH0.x, phH0.y);
      const phFoot = text(pR, 627, 258, '', { size: 11.5, weight: 700, fill: C.cyan, anchor: 'middle' });

      const pBot = panel(layer, 12, 290, 816, 128, 'ANION CHARGE LOCALIZATION vs. RING DELOCALIZATION');
      const mL = new Meter(pBot, 28, 330, 370, { label: 'Ethoxide (CH₃CH₂O⁻) — On 1 Oxygen', color: C.red });
      const mR = new Meter(pBot, 442, 330, 370, { label: 'Phenoxide (C₆H₅O⁻) — Over O + Ring', color: C.cyan });
      const verdict = text(pBot, 420, 398, '', { size: 12, weight: 700, fill: C.teal, anchor: 'middle' });

      return {
        update(t) {
          const uDet = ease(seg(t, 0.06, 0.42));
          const uDisp = ease(seg(t, 0.4, 0.92));

          // Ethanol stays blazing hot!
          const hxL = lerp(etH0.x, 366, uDet);
          aEtH.move(hxL, etH0.y);
          aEtH.charge(uDet > 0.35 ? '+' : '', uDet, C.red);
          etBOH.set(etO, { x: hxL, y: etH0.y }, { r1: 16, r2: 12, sigmaOpacity: 1 - uDet });
          etPair.place(lerp(258, etO.x + 22, uDet), etO.y, { angle: Math.PI / 2, gap: 9 });
          etHalo.set({ x: etO.x, y: etO.y, r: 52 * uDet, heat: 0.98, t, opacity: 0.95 * uDet });
          aEtO.charge(uDet > 0.4 ? MINUS : '', uDet, C.red);
          setText(
            etFoot,
            uDet > 0.5 ? '0 resonance + +I push → hot localized O⁻ (pKₐ ≈ 16)' : 'Ethanol releases H⁺ reluctantly'
          );

          // Phenol cools into benzene ring!
          const hxR = lerp(phH0.x, 786, uDet);
          aPhH.move(hxR, phH0.y);
          aPhH.charge(uDet > 0.35 ? '+' : '', uDet, C.red);
          phOH.set(phO, { x: hxR, y: phH0.y }, { r1: 16, r2: 12, sigmaOpacity: 1 - uDet });

          [1, 0, 1, 0, 1, 0].forEach((pi, i) =>
            phRingBonds[i].set(V[i], V[(i + 1) % 6], {
              r1: 13,
              r2: 13,
              inner: rc,
              piOpacity: lerp(pi, 0.78, uDisp),
              piDash: uDisp > 0.45 ? '4 3' : null,
              piColor: uDisp > 0.45 ? C.cyan : C.bond,
            })
          );
          phCO.set(V[0], phO, {
            r1: 13,
            r2: 16,
            piOpacity: 0.72 * uDisp,
            piDash: '4 3',
            piColor: C.cyan,
          });
          const fadePh = 1 - seg(t, 0.74, 0.9);
          phArrowA.set(seg(t, 0.38, 0.58), fadePh);
          phArrowB.set(seg(t, 0.42, 0.62), fadePh);
          phPair.place(lerp(phO.x + 20, 628, uDisp), phO.y, {
            angle: Math.PI / 2,
            gap: 9,
            opacity: uDet * (1 - 0.5 * uDisp),
          });

          const phHeat = lerp(0.95, 0.1, uDisp);
          phOHalo.set({
            x: phO.x,
            y: phO.y,
            r: lerp(48 * uDet, 24, uDisp),
            heat: phHeat,
            t,
            opacity: 0.9 * uDet,
          });
          [1, 3, 5].forEach((vi, idx) =>
            phRingHalos[idx].set({
              x: V[vi].x,
              y: V[vi].y,
              r: 26 * uDisp,
              heat: 0.08,
              t,
              opacity: 0.78 * uDisp,
            })
          );
          aPhO.charge(uDisp > 0.5 ? `δ${MINUS}` : uDet > 0.4 ? MINUS : '', uDet, mixColor(C.cyan, C.red, phHeat));
          setText(
            phFoot,
            uDisp > 0.5 ? 'Phenoxide spreads δ⁻ across O + ortho/para (10⁶× more acidic!)' : 'Phenoxide pushes lone pair into ring'
          );

          mL.set(uDet, uDet > 0.1 ? '100% Hot!' : '0%');
          const cR = uDet * lerp(1, 0.25, uDisp);
          mR.set(cR, uDet > 0.1 ? `${Math.round(cR * 100)}% Cooled` : '0%', mixColor(C.cyan, C.red, cR));
          setText(
            verdict,
            uDisp > 0.5
              ? 'Phenol (pKₐ 10.0) dissolves in aq. NaOH; Ethanol (pKₐ ~16) does NOT!'
              : 'Watch how sp² ring conjugation cools Phenoxide while Ethoxide stays trapped.'
          );
        },
      };
    }

    /* ================================================================ */
    /* MODE 3: BASES — CH3NH2 vs ANILINE                                */
    /* ================================================================ */
    const pL = panel(layer, 12, 12, 402, 266, 'METHYLAMINE · pK_b = 3.38');
    const pR = panel(layer, 426, 12, 402, 266, 'ANILINE · pK_b = 9.38');
    const tagL = new Tag(pL, 336, 28, 'Localized Pair', { color: C.green });
    const tagR = new Tag(pR, 746, 28, 'Delocalized Pair', { color: C.red });

    // Left: CH3NH2 grabs H+
    const mePos = { x: 112, y: 152 };
    const nLPos = { x: 214, y: 152 };
    const hLTarget = { x: 292, y: 152 };
    const hLStart = { x: 372, y: 152 };

    const nLHalo = new Halo(pL);
    new Bond(pL).set(mePos, nLPos, { r1: 21, r2: 19 });
    const bNHNew = new Bond(pL, { color: C.green });
    text(pL, 163, 126, '+I Boosts Pair', { size: 11, weight: 700, fill: C.cyan, anchor: 'middle' });

    const grabArrow = new CurvedArrow(pL, {
      from: { x: 242, y: 140 },
      to: { x: 300, y: 140 },
      bend: -0.45,
      color: C.green,
    });
    const pairL = new ElectronPair(pL);

    new Atom(pL, 'C', mePos.x, mePos.y, { r: 21, label: 'CH₃', size: 11.5, color: C.cyan });
    const aNL = new Atom(pL, 'N', nLPos.x, nLPos.y, { r: 19, label: 'NH₂', size: 12 });
    const aHL = new Atom(pL, 'H', hLStart.x, hLStart.y, { color: C.red });
    const footL = text(pL, 213, 258, '', { size: 11.5, weight: 700, fill: C.green, anchor: 'middle' });

    // Right: Aniline sucks lone pair into benzene ring (2 concerted arrows so ipso C1 stays 4-valent!) -> H+ bounces off!
    const rc = { x: 534, y: 152 };
    const R = 48;
    const V = [0, 1, 2, 3, 4, 5].map((i) => {
      const a = rad(i * 60);
      return { x: rc.x + R * Math.cos(a), y: rc.y + R * Math.sin(a) };
    });
    const nRPos = { x: 652, y: 152 };

    const ringHalos = [1, 3, 5].map(() => new Halo(pR));
    const ringBonds = [0, 1, 2, 3, 4, 5].map(() => new Bond(pR));
    const bCN = new Bond(pR);

    const suckArrowA = new CurvedArrow(pR, {
      from: { x: 672, y: 134 },
      to: { x: (V[0].x + nRPos.x) / 2, y: 146 },
      bend: 0.5,
      color: C.amber,
    });
    const suckArrowB = new CurvedArrow(pR, {
      from: { x: (V[0].x + V[1].x) / 2 + 5, y: (V[0].y + V[1].y) / 2 + 3 },
      to: { x: V[1].x + 12, y: V[1].y + 8 },
      bend: 0.55,
      color: C.amber,
    });
    const pairR = new ElectronPair(pR);

    // Bounce trajectory guide (dashed)
    const bounceTrail = el(
      'path',
      { d: 'M792,152 Q710,152 706,152 Q716,118 776,84', fill: 'none', stroke: C.red, 'stroke-width': 1.6, 'stroke-dasharray': '4 4', opacity: 0 },
      pR
    );

    V.forEach((v) => new Atom(pR, 'C', v.x, v.y, { r: 13, size: 11.5 }));
    const aNR = new Atom(pR, 'N', nRPos.x, nRPos.y, { r: 19, label: 'NH₂', size: 12 });
    const aHR = new Atom(pR, 'H', 792, 152, { color: C.red });
    const footR = text(pR, 627, 258, '', { size: 11.5, weight: 700, fill: C.red, anchor: 'middle' });

    const pBot = panel(layer, 12, 290, 816, 128, 'LONE-PAIR AVAILABILITY ON NITROGEN (HIGHER = STRONGER BASE)');
    const mL = new Meter(pBot, 28, 330, 370, { label: 'CH₃NH₂ Pair on N (+I Localized)', color: C.green });
    const mR = new Meter(pBot, 442, 330, 370, { label: 'Aniline Pair on N (+M Drained)', color: C.red });
    const verdict = text(pBot, 420, 398, '', { size: 12, weight: 700, fill: C.teal, anchor: 'middle' });

    return {
      update(t) {
        // Left: CH3NH2 lone pair sits exposed & captures H+
        const uApp = ease(seg(t, 0.12, 0.62));
        const uBind = ease(seg(t, 0.56, 0.9));

        const hxL = lerp(hLStart.x, hLTarget.x, uApp);
        aHL.move(hxL, 152);
        aHL.charge(uBind < 0.5 ? '+' : '', 1 - uBind, C.red);

        grabArrow.set(seg(t, 0.34, 0.58), 1 - seg(t, 0.68, 0.84));
        pairL.place(lerp(240, 253, uBind), 152, { angle: Math.PI / 2, gap: 9 });
        bNHNew.set(nLPos, { x: hxL, y: 152 }, { r1: 19, r2: 12, sigmaOpacity: uBind });

        nLHalo.set({ x: 238, y: 152, r: lerp(34, 24, uBind), heat: 0.05, t, opacity: 0.75 });
        aNL.charge(uBind > 0.5 ? '+' : '', uBind, C.green);
        tagL.set({ str: uBind > 0.6 ? 'CH₃NH₃⁺ Formed!' : 'Exposed Pair', color: C.green });
        setText(
          footL,
          uBind > 0.6
            ? 'Localized lone pair locks onto H⁺ → Strong Base (pK_b = 3.38)'
            : '+I methyl push holds lone pair ready on N'
        );

        // Right: Aniline lone pair sucked into benzene ring -> H+ bounces away!
        const uSuck = ease(seg(t, 0.06, 0.5));
        const fadeAnil = 1 - seg(t, 0.55, 0.75);
        suckArrowA.set(seg(t, 0.06, 0.28), fadeAnil);
        suckArrowB.set(seg(t, 0.1, 0.32), fadeAnil);
        pairR.place(lerp(678, 616, uSuck), 152, { angle: Math.PI / 2, gap: 9, opacity: 1 - 0.35 * uSuck });

        [1, 0, 1, 0, 1, 0].forEach((pi, i) =>
          ringBonds[i].set(V[i], V[(i + 1) % 6], {
            r1: 13,
            r2: 13,
            inner: rc,
            piOpacity: lerp(pi, 0.75, uSuck),
            piDash: uSuck > 0.45 ? '4 3' : null,
            piColor: uSuck > 0.45 ? C.cyan : C.bond,
          })
        );
        bCN.set(V[0], nRPos, { r1: 13, r2: 19, piOpacity: 0.7 * uSuck, piDash: '4 3', piColor: C.amber });
        [1, 3, 5].forEach((vi, idx) =>
          ringHalos[idx].set({ x: V[vi].x, y: V[vi].y, r: 22 * uSuck, heat: 0.08, t, opacity: 0.68 * uSuck })
        );
        aNR.charge(uSuck > 0.45 ? 'δ+' : '', uSuck, C.amber);

        // Incoming H+ approaches [0.18..0.56] then deflects off [0.56..0.95]
        let hp;
        if (t < 0.56) {
          const u1 = ease(seg(t, 0.18, 0.56));
          hp = { x: lerp(792, 706, u1), y: 152 };
        } else {
          const u2 = ease(seg(t, 0.56, 0.95));
          hp = qPoint({ x: 706, y: 152 }, { x: 718, y: 104 }, { x: 780, y: 84 }, u2);
        }
        aHR.move(hp.x, hp.y);
        aHR.charge('+', 1, C.red);
        setAttrs(bounceTrail, { opacity: seg(t, 0.54, 0.85) });

        tagR.set({ str: t > 0.58 ? 'H⁺ Deflected!' : '+M Ring Pull', color: C.red });
        setText(
          footR,
          t > 0.58
            ? '✕ Lone pair busy in benzene ring → H⁺ bounces off (pK_b = 9.38)'
            : '+M delocalization drains lone-pair density away from N'
        );

        mL.set(0.95, '95% Ready');
        const availR = lerp(0.8, 0.18, uSuck);
        mR.set(availR, `${Math.round(availR * 100)}% (In Ring)`);
        setText(
          verdict,
          t > 0.6
            ? 'Basicity Order: CH₃NH₂ (sp³ localized) > NH₃ > C₆H₅NH₂ (+M delocalized into ring)'
            : 'Watch where nitrogen’s yellow lone pair lives when H⁺ arrives!'
        );
      },
    };
  },
};
