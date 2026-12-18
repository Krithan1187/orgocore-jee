/**
 * Scene 7 — Aromaticity (Hückel 4n+2 vs. 4n vs. Non-Aromatic)
 *
 * Toggles:
 *   - Benzene (6π — Aromatic): continuous cyan π tori, circulating 6π electrons, deep energy drop.
 *   - Cyclobutadiene (4π — Anti-aromatic): Jahn-Teller rectangular strain, violent red instability spike.
 *   - Cyclooctatetraene (8π — Non-aromatic): puckers out of plane into a 3D tub, breaking 2p overlap!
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
  Halo,
  EnergyGraph,
  Tag,
  seg,
  ease,
  lerp,
  rad,
} from '../core.js';

const RINGS = {
  benzene: {
    n: 6,
    pi: 6,
    rx: 120,
    ry: 50,
    rot0: -90,
    formula: 'C₆H₆ · 6π e⁻ (4n + 2, n = 1)',
    verdict: 'AROMATIC · Deep Stabilization',
    color: C.cyan,
  },
  cbd: {
    n: 4,
    pi: 4,
    rx: 96,
    ry: 44,
    rot0: -45,
    formula: 'C₄H₄ · 4π e⁻ (4n, n = 1)',
    verdict: 'ANTI-AROMATIC · Diradical Strain',
    color: C.red,
  },
  cot: {
    n: 8,
    pi: 8,
    rx: 132,
    ry: 54,
    rot0: -67.5,
    formula: 'C₈H₈ · 8π e⁻ (Tub Conformation)',
    verdict: 'NON-AROMATIC · Tub Escapes 4n!',
    color: C.amber,
  },
};

export default {
  id: 'aromaticity-huckel',
  pill: 'Aromaticity (4n+2)',
  title: '7. Aromaticity (Hückel 4n+2 vs. 4n vs. Non-Aromatic Tub)',
  toggles: [
    {
      key: 'ring',
      label: 'Molecule',
      default: 'benzene',
      options: [
        { value: 'benzene', label: 'Benzene (6π — Aromatic)' },
        { value: 'cbd', label: 'Cyclobutadiene (4π — Anti-aromatic)' },
        { value: 'cot', label: 'Cyclooctatetraene (8π — Non-aromatic)' },
      ],
    },
  ],
  predict: {
    q: 'How does 8π Cyclooctatetraene (COT) escape being anti-aromatic?',
    options: ['Stays flat', 'Puckers into a tub'],
    correct: 1,
    why: 'An 8-membered ring is flexible enough to bend into a non-planar 3D tub, breaking 2p overlap to avoid 4n instability.',
  },
  captions: (opts) => {
    const key = opts.ring || 'benzene';
    if (key === 'cbd') {
      return [
        {
          at: 0,
          lines: [
            'Next: We will turn on cyclic 2p overlap in flat Cyclobutadiene (4π electrons = 4n with n = 1).',
            'Why it is dangerous: A 4-membered ring is too tight to bend, trapping its 4π electrons in a planar loop.',
            'Watch what happens to its energy when 4π electrons try to delocalize around the ring.',
          ],
        },
        {
          at: 0.35,
          lines: [
            'Merging 4 planar 2p orbitals forces 2 of the 4π electrons to sit UNPAIRED in equal-energy non-bonding orbitals.',
            'Why energy spikes: Instead of pairing cleanly into lower-energy bonding orbitals, the ring becomes a reactive diradical!',
          ],
        },
        {
          at: 0.7,
          lines: [
            'To reduce repulsion, the ring stretches into a rectangle (two localized C=C bonds) while flashing violent red.',
            'Its potential energy shoots ABOVE a normal open-chain alkene — cyclic conjugation actually destabilizes it!',
          ],
        },
        {
          at: 1.0,
          lines: [
            'Result: Planar + Cyclic + Conjugated + 4n π = ANTI-AROMATIC (the most unstable class in organic chemistry).',
            'Why it cannot escape: Unlike larger 8-carbon rings, a 4-carbon square cannot pucker out of plane.',
          ],
        },
      ];
    }
    if (key === 'cot') {
      return [
        {
          at: 0,
          lines: [
            'Next: Cyclooctatetraene (8π electrons = 4n, n = 2) will respond to avoid becoming anti-aromatic.',
            'Why: If COT stayed flat, cyclic 8π overlap would create huge anti-aromatic instability like Cyclobutadiene.',
            'Watch how this flexible 8-carbon ring reshapes itself in 3D.',
          ],
        },
        {
          at: 0.35,
          lines: [
            'Alternating carbons fold upward and downward out of the plane, tilting adjacent 2p orbitals away from each other.',
            'Why it bends: Breaking planarity stops the 8π electrons from forming a destabilizing 4n cyclic loop.',
          ],
        },
        {
          at: 0.7,
          lines: [
            'COT locks into its 3D “Tub” conformation — neighboring C=C double bonds sit nearly perpendicular (0% overlap).',
            'Each π electron pair stays safely localized inside its own C=C double bond instead of circling the ring.',
          ],
        },
        {
          at: 1.0,
          lines: [
            'Result: Broken planarity → NON-AROMATIC! Energy relaxes calmly to normal alkene level (much better than anti-aromatic).',
            'Why it matters: COT reacts just like four ordinary isolated alkenes, not an aromatic ring.',
          ],
        },
      ];
    }
    return [
      {
        at: 0,
        lines: [
          'Next: Benzene’s 6 vertical 2p orbitals (6π electrons = 4n + 2 with n = 1) will merge around the flat ring.',
          'Why: All 6 carbons are sp² and coplanar, letting all 6π electrons spread evenly instead of staying in 3 isolated bonds.',
          'Watch the energy plunge downward as the continuous π ring locks in.',
        ],
      },
      {
        at: 0.35,
        lines: [
          'Neighboring parallel 2p lobes overlap sideways around all 6 carbons, merging the 3 separate π pairs into one loop.',
          'Why 6π is magic: 4n + 2 electrons completely fill every low-energy bonding orbital with zero unpaired electrons.',
        ],
      },
      {
        at: 0.7,
        lines: [
          'The 6π electrons circulate smoothly in two unbroken cyan clouds (above & below the ring), equalizing all six C–C bonds to 1.39 Å.',
          'Potential energy drops deeply below a normal open-chain triene (~150 kJ/mol resonance stabilization).',
        ],
      },
      {
        at: 1.0,
        lines: [
          'Result: Planar + Cyclic + Conjugated + (4n + 2) π = AROMATIC (extraordinarily stable).',
          'Why Benzene prefers substitution over addition: Breaking the aromatic ring would destroy that ~150 kJ/mol energy bonus!',
        ],
      },
    ];
  },
  trap: 'Stability order: Aromatic (4n+2, planar) > Non-aromatic > Anti-aromatic (4n, planar).',

  create(layer, opts) {
    const key = opts.ring || 'benzene';
    const cfg = RINGS[key];

    /* ---- Left 3D-Projected Ring Stage ---- */
    const pMain = panel(layer, 12, 12, 510, 406, 'CYCLIC 2p OVERLAP & 3D RING GEOMETRY');
    const topTag = new Tag(pMain, 420, 28, cfg.formula.split(' · ')[1], { color: cfg.color });

    const cx = 267;
    const cy = 228;
    const centerHalo = new Halo(pMain);

    // Upper & lower aromatic pi-tori (visible for Benzene)
    const torusBot = el(
      'ellipse',
      { cx, cy: cy + 34, rx: cfg.rx * 0.92, ry: cfg.ry * 0.88, fill: 'none', stroke: C.cyan, 'stroke-width': 12, opacity: 0 },
      pMain
    );

    const backLayer = el('g', {}, pMain);
    const midLayer = el('g', {}, pMain);
    const torusTop = el(
      'ellipse',
      { cx, cy: cy - 34, rx: cfg.rx * 0.92, ry: cfg.ry * 0.88, fill: 'none', stroke: C.cyan, 'stroke-width': 14, opacity: 0, filter: 'url(#efl-glow)' },
      pMain
    );
    const frontLayer = el('g', {}, pMain);
    const pairLayer = el('g', {}, pMain);

    // Create N bonds, N orbitals, N atoms sorted into back (y < cy) vs front (y >= cy)
    const N = cfg.n;
    const baseAngles = Array.from({ length: N }, (_, i) => rad(cfg.rot0 + (i * 360) / N));
    const bonds = Array.from({ length: N }, () => new Bond(midLayer));
    const orbitals = baseAngles.map((a) => {
      const parent = Math.sin(a) < 0 ? backLayer : frontLayer;
      return new POrbital(parent, { len: 42, w: 12.5 });
    });
    const atoms = baseAngles.map((a) => {
      const parent = Math.sin(a) < 0 ? midLayer : frontLayer;
      return new Atom(parent, 'C', cx, cy, { r: 14, size: 12 });
    });
    const pairs = Array.from({ length: cfg.pi / 2 }, () => new ElectronPair(pairLayer, { r: 3.9 }));

    const stageFoot = text(pMain, cx, 398, '', { size: 11.5, weight: 700, fill: cfg.color, anchor: 'middle' });

    /* ---- Right-Top: Energy vs Open-Chain Reference ---- */
    const graph = new EnergyGraph(layer, 534, 12, 294, 194, {
      title: 'ENERGY vs. OPEN-CHAIN REFERENCE',
      xLabel: 'Overlap',
    });
    // Reference horizontal line at e = 0.50 (non-aromatic baseline)
    const refL = graph.pt(0, 0.5);
    const refR = graph.pt(1, 0.5);
    el(
      'line',
      { x1: refL.x, y1: refL.y, x2: refR.x, y2: refR.y, stroke: C.muted, 'stroke-width': 1.3, 'stroke-dasharray': '4 3' },
      layer
    );
    text(layer, refR.x - 4, refR.y - 6, 'Non-Aromatic Ref', { size: 10.5, weight: 600, fill: C.muted, anchor: 'end' });

    const curveFn =
      key === 'benzene'
        ? (u) => lerp(0.5, 0.12, ease(u))
        : key === 'cbd'
          ? (u) => lerp(0.5, 0.92, ease(u))
          : (u) => 0.5 + 0.22 * Math.sin(Math.PI * seg(u, 0, 0.55)) * (1 - ease(seg(u, 0.25, 0.9)));
    graph.addCurve(curveFn, cfg.color);

    /* ---- Right-Bottom: Live π-Electron Counter & Hückel Checklist ---- */
    const pDiag = panel(layer, 534, 218, 294, 200, 'LIVE π-COUNTER & HÜCKEL CHECKLIST');
    text(pDiag, 550, 256, `${cfg.pi} π Electrons`, { size: 20, weight: 800, fill: cfg.color });
    // Mini glowing pi-electron dots next to counter
    for (let i = 0; i < cfg.pi; i++) {
      el('circle', { cx: 704 + i * 14, cy: 250, r: 4, fill: C.yellow, filter: 'url(#efl-glow)' }, pDiag);
    }

    const rowY = [284, 308, 332, 356];
    const checkRows = [
      ['1. Cyclic Ring', '✓ Yes', C.green],
      ['2. Conjugated sp² Atoms', `✓ All ${N} C’s`, C.green],
      ['3. Planar (Coplanar 2p)', '✓ Planar', C.green],
      [
        '4. Hückel π Count',
        key === 'benzene' ? '✓ 4n+2 (6π)' : key === 'cbd' ? '✕ 4n (4π Trap!)' : '4n (8π if flat)',
        key === 'benzene' ? C.cyan : key === 'cbd' ? C.red : C.amber,
      ],
    ].map(([lbl, val, col], idx) => {
      text(pDiag, 550, rowY[idx], lbl, { size: 11.5, weight: 600, fill: C.muted });
      return text(pDiag, 812, rowY[idx], val, { size: 11.5, weight: 700, fill: col, anchor: 'end' });
    });

    const verdictTag = new Tag(pDiag, 681, 392, cfg.verdict, { color: cfg.color });

    return {
      update(t) {
        const u = ease(seg(t, 0.1, 0.88));
        graph.set(t);

        // Compute 3D-projected vertex positions
        const V = baseAngles.map((a, i) => {
          let rx = cfg.rx;
          let ry = cfg.ry;
          let z = 0;
          if (key === 'cbd') {
            // Jahn-Teller rectangular distortion stretches horizontal single bonds, shortens vertical double bonds
            rx = cfg.rx + 18 * u;
            ry = cfg.ry - 6 * u;
          } else if (key === 'cot') {
            // Tub boat puckering: cos(2*theta) alternates up/down around the 8-ring!
            z = 26 * u * Math.cos(2 * (a - rad(cfg.rot0)));
            rx = cfg.rx * lerp(1, 0.92, u);
          }
          return {
            x: cx + rx * Math.cos(a),
            y: cy + ry * Math.sin(a) - z,
            a,
            z,
          };
        });

        // Position atoms and 2p orbitals
        V.forEach((v, i) => {
          atoms[i].move(v.x, v.y);
          let rot = 0;
          let tint = null;
          let fillOp = 0.3;
          if (key === 'benzene') {
            tint = u > 0.45 ? C.cyan : null;
            fillOp = lerp(0.32, 0.22, u);
          } else if (key === 'cbd') {
            tint = u > 0.25 ? C.red : null;
            fillOp = lerp(0.3, 0.44, u);
          } else if (key === 'cot') {
            // Tilt p-orbitals outward/inward as the tub folds so broken overlap is visually obvious!
            rot = 28 * u * Math.sin(2 * (v.a - rad(cfg.rot0)));
          }
          orbitals[i].set({ x: v.x, y: v.y, rot, tint, fillOpacity: fillOp });
        });

        // Bonds around ring
        for (let i = 0; i < N; i++) {
          const a = V[i];
          const b = V[(i + 1) % N];
          const isEven = i % 2 === 0;
          if (key === 'benzene') {
            bonds[i].set(a, b, {
              r1: 14,
              r2: 14,
              inner: { x: cx, y: cy },
              piOpacity: lerp(isEven ? 1 : 0, 0.8, u),
              piDash: u > 0.45 ? '5 4' : null,
              piColor: u > 0.45 ? C.cyan : C.bond,
            });
          } else if (key === 'cbd') {
            // Double bonds stay localized on the two shorter vertical edges (i=0, 2 or i=1, 3)
            bonds[i].set(a, b, {
              r1: 14,
              r2: 14,
              inner: { x: cx, y: cy },
              piOpacity: isEven ? 1 : 0,
              color: u > 0.3 ? C.red : C.bond,
            });
          } else {
            // COT: 4 localized isolated C=C double bonds on alternating tub edges
            bonds[i].set(a, b, {
              r1: 14,
              r2: 14,
              inner: { x: cx, y: cy },
              piOpacity: isEven ? 1 : 0,
              piColor: u > 0.5 ? C.teal : C.bond,
            });
          }
        }

        // Branch-specific tori, halos, electron pairs & checklist updates
        if (key === 'benzene') {
          setAttrs(torusTop, { opacity: 0.36 * u });
          setAttrs(torusBot, { opacity: 0.22 * u });
          centerHalo.set({ x: cx, y: cy, r: 95 * u, heat: 0.02, t, opacity: 0.45 * u });

          // 3 electron pairs circulate smoothly around upper aromatic pi-torus as t scrubs
          pairs.forEach((pr, k) => {
            const baseA = lerp(
              (baseAngles[2 * k] + baseAngles[2 * k + 1]) / 2,
              rad(-90 + k * 120) + t * Math.PI * 1.35,
              u
            );
            const px = cx + cfg.rx * 0.9 * Math.cos(baseA);
            const py = cy - 34 * u + cfg.ry * 0.88 * Math.sin(baseA);
            pr.place(px, py, { angle: baseA + Math.PI / 2, gap: lerp(9, 15, u) });
          });

          topTag.set({ str: u > 0.5 ? 'Aromatic · −150 kJ/mol' : '6π Planar Hexagon', color: C.cyan });
          setText(
            stageFoot,
            u > 0.5
              ? 'Unbroken 6π cyan doughnut cloud — all 6 C–C bonds equalized (1.39 Å)'
              : '6 parallel 2p orbitals ready to overlap around the ring'
          );
          verdictTag.set({ str: 'AROMATIC (4n+2, Planar)', color: C.cyan });
        } else if (key === 'cbd') {
          setAttrs(torusTop, { opacity: 0 });
          setAttrs(torusBot, { opacity: 0 });
          centerHalo.set({ x: cx, y: cy, r: 45 + 65 * u, heat: 1, t, opacity: 0.3 + 0.65 * u });

          // 2 electron pairs remain trapped on opposite localized edges
          [0, 2].forEach((edgeIdx, k) => {
            const midX = (V[edgeIdx].x + V[(edgeIdx + 1) % 4].x) / 2;
            const midY = (V[edgeIdx].y + V[(edgeIdx + 1) % 4].y) / 2 - 22;
            pairs[k].place(midX, midY, { angle: Math.PI / 2, gap: lerp(9, 16, u) });
          });

          topTag.set({ str: u > 0.5 ? 'Anti-Aromatic Strain!' : '4π Planar Ring', color: C.red });
          setText(
            stageFoot,
            u > 0.5
              ? '4n planar trap! Rectangular distortion + diradical anti-aromatic spike'
              : 'Rigid 4-ring forces 4π electrons into planar cyclic overlap'
          );
          verdictTag.set({ str: 'ANTI-AROMATIC (4n, Planar)', color: C.red });
        } else {
          // COT tub
          setAttrs(torusTop, { opacity: 0 });
          setAttrs(torusBot, { opacity: 0 });
          const warn = Math.sin(Math.PI * seg(t, 0, 0.45)) * (1 - u);
          centerHalo.set({ x: cx, y: cy, r: 85 * warn, heat: 0.9, t, opacity: 0.5 * warn });

          [0, 2, 4, 6].forEach((edgeIdx, k) => {
            const midX = (V[edgeIdx].x + V[(edgeIdx + 1) % 8].x) / 2;
            const midY = (V[edgeIdx].y + V[(edgeIdx + 1) % 8].y) / 2 - 16;
            pairs[k].place(midX, midY, { angle: 0, gap: 8.5 });
          });

          // Live update checklist row #3 (Planarity!) as COT folds into a tub
          if (u > 0.4) {
            setText(checkRows[2], '✕ Non-Planar Tub!');
            setAttrs(checkRows[2], { fill: C.teal });
            setText(checkRows[3], 'Rule N/A (Overlap Broken)');
            setAttrs(checkRows[3], { fill: C.muted });
          } else {
            setText(checkRows[2], '⚠ Flat 8π (Unstable)');
            setAttrs(checkRows[2], { fill: C.amber });
            setText(checkRows[3], '4n (8π Threat)');
            setAttrs(checkRows[3], { fill: C.red });
          }

          topTag.set({
            str: u > 0.45 ? '3D Tub · Non-Aromatic' : 'Flat 8π Threat',
            color: u > 0.45 ? C.teal : C.amber,
          });
          setText(
            stageFoot,
            u > 0.45
              ? '3D Tub tilts adjacent 2p orbitals out of plane → escapes anti-aromaticity!'
              : 'If C₈H₈ stayed flat, 8π (4n) would make it anti-aromatic...'
          );
          setAttrs(stageFoot, { fill: u > 0.45 ? C.teal : C.amber });
          verdictTag.set({
            str: u > 0.45 ? 'NON-AROMATIC (Tub Escapes 4n!)' : 'Bending out of plane...',
            color: u > 0.45 ? C.teal : C.amber,
          });
        }
      },
    };
  },
};
