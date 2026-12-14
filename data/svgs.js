/* ==========================================================================
   OrgoCore JEE — Precision Inline SVG Chemical & Electron-Flow Registry
   Uses exact geometric ring/chain builders + CSS theme variables so diagrams
   render crisply offline in both Dark and Light themes without clipping.
   ========================================================================== */

const BOND = 'var(--chem-bond)';
const TXT = 'var(--chem-text)';
const MUTED = 'var(--chem-muted)';
const NEG = 'var(--chem-neg)';
const POS = 'var(--chem-pos)';
const ARR = 'var(--chem-arrow)';
const ORB = 'var(--chem-orb)';

function svgWrap(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" fill="none">
    <defs>
      <marker id="arr-flow" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
        <polygon points="0,0.5 6.5,3.5 0,6.5" fill="${ARR}" />
      </marker>
      <marker id="arr-neg" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
        <polygon points="0,0.5 6.5,3.5 0,6.5" fill="${NEG}" />
      </marker>
      <marker id="arr-pos" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
        <polygon points="0,0.5 6.5,3.5 0,6.5" fill="${POS}" />
      </marker>
      <marker id="arr-bond" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
        <polygon points="0,0.5 6.5,3.5 0,6.5" fill="${MUTED}" />
      </marker>
    </defs>
    ${body}
  </svg>`;
}

/**
 * Generates an upright hexagon (benzene/cyclohexane) centered at (cx, cy) with radius r.
 * Vertices: 0=top, 1=top-right, 2=bottom-right, 3=bottom, 4=bottom-left, 5=top-left.
 */
function hexPoints(cx, cy, r = 28) {
  const pts = [];
  for (let k = 0; k < 6; k++) {
    const ang = (k * Math.PI) / 3;
    pts.push([
      +(cx + r * Math.sin(ang)).toFixed(1),
      +(cy - r * Math.cos(ang)).toFixed(1)
    ]);
  }
  return pts;
}

function benzeneSvg(cx, cy, r = 28, aromatic = true, stroke = BOND) {
  const pts = hexPoints(cx, cy, r);
  const poly = pts.map((p) => p.join(',')).join(' ');
  let inner = '';
  if (aromatic === 'circle') {
    inner = `<circle cx="${cx}" cy="${cy}" r="${+(r * 0.56).toFixed(1)}" stroke="${stroke}" stroke-width="1.8" stroke-dasharray="3 2"/>`;
  } else if (aromatic) {
    const ir = r * 0.74;
    const ipts = hexPoints(cx, cy, ir);
    inner = `
      <line x1="${ipts[0][0]}" y1="${ipts[0][1]}" x2="${ipts[1][0]}" y2="${ipts[1][1]}" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round"/>
      <line x1="${ipts[2][0]}" y1="${ipts[2][1]}" x2="${ipts[3][0]}" y2="${ipts[3][1]}" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round"/>
      <line x1="${ipts[4][0]}" y1="${ipts[4][1]}" x2="${ipts[5][0]}" y2="${ipts[5][1]}" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round"/>
    `;
  }
  return `<polygon points="${poly}" stroke="${stroke}" stroke-width="2.1" stroke-linejoin="round"/>${inner}`;
}

function subBond(cx, cy, r, vertexIdx, len = 16, stroke = BOND) {
  const pts = hexPoints(cx, cy, r);
  const [vx, vy] = pts[vertexIdx];
  const ang = (vertexIdx * Math.PI) / 3;
  const ex = +(vx + len * Math.sin(ang)).toFixed(1);
  const ey = +(vy - len * Math.cos(ang)).toFixed(1);
  return {
    line: `<line x1="${vx}" y1="${vy}" x2="${ex}" y2="${ey}" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    x: ex,
    y: ey,
    vx,
    vy
  };
}

function txt(x, y, label, size = 12, color = TXT, anchor = 'middle', weight = 600) {
  return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="Inter, system-ui, sans-serif">${label}</text>`;
}

function badge(x, y, label, color = NEG) {
  const w = Math.max(24, label.length * 7.4 + 10);
  return `
    <rect x="${x - w / 2}" y="${y - 10}" width="${w}" height="18" rx="5" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="1.2"/>
    ${txt(x, y + 3, label, 10.5, color, 'middle', 700)}
  `;
}

export const CHEMICAL_SVGS = {
  // =========================================================================
  // 1. IUPAC NOMENCLATURE
  // =========================================================================
  mc_iupac_priority: svgWrap(560, 170, `
    ${txt(280, 22, 'Principal Group Priority Sets C-1 & Suffix; Lower Group Becomes Prefix', 12, MUTED, 'middle', 600)}
    <!-- 4-oxopentanoic acid zig-zag -->
    <polyline points="85,105 130,80 175,105 220,80 265,105" stroke="${BOND}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="127" y1="81" x2="127" y2="50" stroke="${POS}" stroke-width="2.1"/>
    <line x1="133" y1="81" x2="133" y2="50" stroke="${POS}" stroke-width="2.1"/>
    ${txt(130, 43, 'O', 12.5, POS, 'middle', 700)}
    <line x1="265" y1="105" x2="302" y2="85" stroke="${NEG}" stroke-width="2.3"/>
    ${txt(322, 87, 'OH', 12.5, NEG, 'middle', 700)}
    <line x1="262" y1="104" x2="262" y2="136" stroke="${NEG}" stroke-width="2.1"/>
    <line x1="268" y1="104" x2="268" y2="136" stroke="${NEG}" stroke-width="2.1"/>
    ${txt(265, 151, 'O', 12.5, NEG, 'middle', 700)}
    ${badge(265, 65, 'C1 (-oic acid)', NEG)}
    ${ txt(220, 68, '2', 11, ARR, 'middle', 700) }
    ${ txt(175, 122, '3', 11, ARR, 'middle', 700) }
    ${ badge(130, 118, 'C4 (4-oxo)', POS) }
    ${ txt(85, 123, '5', 11, ARR, 'middle', 700) }
    <!-- Priority box on right -->
    <rect x="368" y="42" width="174" height="106" rx="8" stroke="${MUTED}" stroke-width="1.2" stroke-dasharray="3 2"/>
    ${txt(455, 62, '-COOH > -SO₃H > -COOR', 11, TXT, 'middle', 700)}
    ${txt(455, 82, '> -COCl > -CONH₂ > -CN', 11, TXT, 'middle', 600)}
    ${txt(455, 102, '> -CHO > >C=O > -OH', 11, ARR, 'middle', 700)}
    ${txt(455, 122, '> -NH₂ > (C=C / C≡C)', 11, NEG, 'middle', 600)}
    ${txt(455, 140, '4-Oxopentanoic acid', 10.5, MUTED, 'middle', 600)}
  `),

  mc_iupac_eneyne: svgWrap(560, 165, `
    <!-- Left: Tie at 1,4 -> Ene wins C1 -->
    <rect x="18" y="20" width="252" height="128" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(144, 40, 'Locant Tie {1,4} → Ene Wins C-1', 10.5, NEG, 'middle', 700)}
    <polyline points="46,96 88,74 130,96 172,74 218,74" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="49" y1="102" x2="88" y2="81" stroke="${NEG}" stroke-width="2.2"/>
    <line x1="176" y1="68" x2="215" y2="68" stroke="${ARR}" stroke-width="2"/>
    <line x1="176" y1="80" x2="215" y2="80" stroke="${ARR}" stroke-width="2"/>
    ${txt(46, 118, '1', 11, NEG, 'middle', 700)}
    ${txt(88, 63, '2', 11, NEG, 'middle', 700)}
    ${txt(130, 114, '3', 11, MUTED, 'middle', 600)}
    ${txt(172, 60, '4', 11, ARR, 'middle', 700)}
    ${txt(218, 60, '5', 11, ARR, 'middle', 700)}
    ${txt(144, 136, 'pent-1-en-4-yne (✓)', 11.5, TXT, 'middle', 700)}

    <!-- Right: Asymmetric -> Lowest locant wins -->
    <rect x="290" y="20" width="252" height="128" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(416, 40, 'No Tie ({1,3} < {2,4}) → Lowest Wins', 10.5, POS, 'middle', 700)}
    <polyline points="318,74 364,74 406,96 448,74 490,96" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="321" y1="68" x2="361" y2="68" stroke="${POS}" stroke-width="2"/>
    <line x1="321" y1="80" x2="361" y2="80" stroke="${POS}" stroke-width="2"/>
    <line x1="408" y1="89" x2="446" y2="68" stroke="${NEG}" stroke-width="2.2"/>
    ${txt(318, 60, '1', 11, POS, 'middle', 700)}
    ${txt(364, 60, '2', 11, POS, 'middle', 700)}
    ${txt(406, 114, '3', 11, NEG, 'middle', 700)}
    ${txt(448, 60, '4', 11, NEG, 'middle', 700)}
    ${txt(490, 114, '5', 11, MUTED, 'middle', 600)}
    ${txt(416, 136, 'pent-3-en-1-yne (✓)', 11.5, TXT, 'middle', 700)}
  `),

  iupac_eneyne_chain: svgWrap(520, 145, `
    ${txt(260, 24, 'Unsaturated En-yne Skeletal Structure', 11.5, MUTED, 'middle', 600)}
    <!-- H2C=CH-CH2-C≡CH / substituted en-yne neutral depiction -->
    <polyline points="110,95 165,65 220,95 275,65 345,65" stroke="${BOND}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="114" y1="103" x2="165" y2="75" stroke="${BOND}" stroke-width="2.3" stroke-linecap="round"/>
    <line x1="279" y1="58" x2="341" y2="58" stroke="${BOND}" stroke-width="2.1" stroke-linecap="round"/>
    <line x1="279" y1="72" x2="341" y2="72" stroke="${BOND}" stroke-width="2.1" stroke-linecap="round"/>
    ${txt(85, 102, 'H₂C', 12.5, TXT, 'middle', 700)}
    ${txt(366, 69, 'CH', 12.5, TXT, 'middle', 700)}
    ${txt(260, 130, 'Compare double-bond vs triple-bond locant sets from both terminals', 11, MUTED, 'middle', 500)}
  `),

  iupac_polyfunc_ester: svgWrap(540, 160, `
    ${txt(270, 22, 'Polyfunctional Carbonyl & Hydroxy Chain', 11.5, MUTED, 'middle', 600)}
    <polyline points="90,98 140,72 190,98 240,72 290,98 340,72" stroke="${BOND}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Ketone at C4 -->
    <line x1="137" y1="73" x2="137" y2="43" stroke="${BOND}" stroke-width="2"/>
    <line x1="143" y1="73" x2="143" y2="43" stroke="${BOND}" stroke-width="2"/>
    ${txt(140, 36, 'O', 12.5, POS, 'middle', 700)}
    <!-- OH at C3 -->
    <line x1="190" y1="98" x2="190" y2="130" stroke="${BOND}" stroke-width="2.1"/>
    ${txt(190, 146, 'OH', 12, NEG, 'middle', 700)}
    <!-- Ester / Acid derivative at right -->
    <line x1="287" y1="97" x2="287" y2="128" stroke="${BOND}" stroke-width="2"/>
    <line x1="293" y1="97" x2="293" y2="128" stroke="${BOND}" stroke-width="2"/>
    ${txt(290, 144, 'O', 12.5, POS, 'middle', 700)}
    ${txt(366, 74, 'OCH₂CH₃', 12.5, TXT, 'start', 700)}
    ${txt(73, 104, 'H₃C', 12, TXT, 'end', 600)}
  `),

  iupac_formyl_cyclo: svgWrap(560, 165, `
    <!-- Left: Ring with -COOH and -CHO -->
    ${benzeneSvg(135, 92, 32, false)}
    ${subBond(135, 92, 32, 0, 18).line}
    ${txt(135, 34, 'COOH', 12, NEG, 'middle', 700)}
    ${subBond(135, 92, 32, 2, 18).line}
    ${txt(202, 118, 'CHO', 12, ARR, 'middle', 700)}
    ${txt(135, 152, '(A) Ring bearing -COOH & -CHO', 11, MUTED, 'middle', 600)}

    <!-- Right: Symmetrical tricarboxylic acid -->
    <polyline points="335,98 385,74 435,98" stroke="${BOND}" stroke-width="2.3" stroke-linecap="round"/>
    <line x1="335" y1="98" x2="305" y2="115" stroke="${BOND}" stroke-width="2.1"/>
    ${txt(280, 124, 'HOOC', 11.5, NEG, 'middle', 700)}
    <line x1="385" y1="74" x2="385" y2="45" stroke="${BOND}" stroke-width="2.1"/>
    ${txt(385, 37, 'COOH', 11.5, NEG, 'middle', 700)}
    <line x1="435" y1="98" x2="465" y2="115" stroke="${BOND}" stroke-width="2.1"/>
    ${txt(492, 124, 'COOH', 11.5, NEG, 'middle', 700)}
    ${txt(390, 152, '(B) Three identical -COOH on 3-C chain', 11, MUTED, 'middle', 600)}
  `),

  iupac_cycloalkene: svgWrap(480, 160, `
    ${benzeneSvg(240, 84, 38, false)}
    <!-- Single double bond on top-right edge (v0 to v1) -->
    <line x1="242" y1="54" x2="266" y2="68" stroke="${NEG}" stroke-width="2.3" stroke-linecap="round"/>
    <!-- Substituent at v1 or v5 -->
    ${subBond(240, 84, 38, 5, 20).line}
    ${txt(174, 54, 'Br', 12.5, POS, 'middle', 700)}
    ${subBond(240, 84, 38, 1, 20).line}
    ${txt(308, 54, 'CH₃', 12.5, TXT, 'middle', 700)}
    ${txt(240, 148, 'Numbering must traverse BOTH sp² carbons as C-1 and C-2 consecutively', 11, MUTED, 'middle', 600)}
  `),

  // =========================================================================
  // 2. GOC 1: ELECTRONIC EFFECTS
  // =========================================================================
  mc_inductive_mesomeric: svgWrap(560, 170, `
    <!-- Left: +M conjugated pi push -->
    <rect x="16" y="16" width="256" height="138" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(144, 36, '+M Resonance: Conjugated π Push', 10.4, NEG, 'middle', 700)}
    ${benzeneSvg(144, 98, 27, true)}
    ${subBond(144, 98, 27, 0, 16).line}
    ${txt(144, 49, ':OCH₃', 11.5, NEG, 'middle', 700)}
    <path d="M 157 50 C 170 55, 168 68, 150 69" stroke="${ARR}" stroke-width="1.8" marker-end="url(#arr-flow)"/>
    ${badge(102, 82, 'δ−', NEG)}
    ${badge(144, 140, 'δ− (para)', NEG)}

    <!-- Right: -I sigma decay & Halogen paradox -->
    <rect x="288" y="16" width="256" height="138" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(416, 36, 'Halogen Trap: −I > +M (2p–3p gap)', 10.4, POS, 'middle', 700)}
    ${benzeneSvg(416, 98, 27, true)}
    ${subBond(416, 98, 27, 0, 16, POS).line}
    ${txt(416, 49, ':Cl: (δ−)', 11.5, POS, 'middle', 700)}
    <line x1="416" y1="69" x2="416" y2="55" stroke="${POS}" stroke-width="2" marker-end="url(#arr-pos)"/>
    ${txt(416, 138, 'Deactivating (−I > +M) · o/p-directing (+M)', 9.8, TXT, 'middle', 600)}
  `),

  mc_hyperconjugation: svgWrap(560, 165, `
    ${txt(280, 22, 'σ(Cα–H) → Empty p / π* Orbital Overlap (Count α-Hydrogens on sp³ Carbon)', 11.5, NEG, 'middle', 700)}
    <!-- C_alpha - C+ -->
    <line x1="210" y1="95" x2="315" y2="95" stroke="${BOND}" stroke-width="2.8"/>
    <!-- alpha C-H vertical lobe -->
    <line x1="210" y1="95" x2="210" y2="48" stroke="${NEG}" stroke-width="2.4"/>
    ${txt(210, 38, 'Hα', 12.5, NEG, 'middle', 700)}
    <ellipse cx="210" cy="70" rx="13" ry="22" fill="${ORB}" stroke="${NEG}" stroke-width="1.4"/>
    <!-- Empty p orbital on C+ -->
    <ellipse cx="315" cy="64" rx="14" ry="26" fill="none" stroke="${POS}" stroke-width="1.6" stroke-dasharray="3 2"/>
    <ellipse cx="315" cy="122" rx="14" ry="22" fill="none" stroke="${POS}" stroke-width="1.6" stroke-dasharray="3 2"/>
    ${txt(210, 114, 'Cα(sp³)', 11.5, TXT, 'middle', 700)}
    ${txt(315, 99, 'C⁺(sp²)', 11.5, POS, 'start', 700)}
    <!-- Overlap arrow -->
    <path d="M 224 58 C 255 44, 282 44, 300 58" stroke="${ARR}" stroke-width="2" marker-end="url(#arr-flow)"/>
    ${txt(445, 76, 'More α-H ⇒', 12, TXT, 'middle', 700)}
    ${txt(445, 96, 'Higher stability &', 11.5, NEG, 'middle', 600)}
    ${txt(445, 114, 'Lower |ΔH_hydrog|', 11.5, NEG, 'middle', 700)}
  `),

  mc_sir_twist: svgWrap(560, 165, `
    <!-- Coplanar vs Orthogonal SIR -->
    <rect x="18" y="18" width="250" height="130" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(143, 38, 'No Ortho Bulk: Coplanar π Overlap', 11, NEG, 'middle', 700)}
    ${benzeneSvg(143, 94, 26, true)}
    ${subBond(143, 94, 26, 0, 15).line}
    ${txt(143, 47, 'NO₂ (0° twist)', 11, NEG, 'middle', 700)}
    ${txt(143, 138, 'Short C–N partial double bond', 10.5, TXT, 'middle', 600)}

    <rect x="292" y="18" width="250" height="130" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(417, 38, 'Bulky Ortho Methyls: SIR Twists Group ⊥', 11, POS, 'middle', 700)}
    ${benzeneSvg(417, 94, 26, true)}
    ${subBond(417, 94, 26, 0, 15).line}
    ${subBond(417, 94, 26, 1, 14, ARR).line}
    ${subBond(417, 94, 26, 5, 14, ARR).line}
    ${txt(466, 74, 'Me', 10.5, ARR, 'middle', 700)}
    ${txt(368, 74, 'Me', 10.5, ARR, 'middle', 700)}
    ${txt(417, 47, 'NO₂ (90° twist)', 11, POS, 'middle', 700)}
    ${txt(417, 138, '−M switched OFF → pure single C–N bond', 10.5, TXT, 'middle', 600)}
  `),

  halogen_chlorobenzene: svgWrap(480, 155, `
    ${benzeneSvg(240, 88, 32, true)}
    ${subBond(240, 88, 32, 0, 18).line}
    ${txt(240, 32, ':Cl:', 13, TXT, 'middle', 700)}
    ${txt(292, 68, 'ortho', 10.5, MUTED, 'start', 600)}
    ${txt(292, 112, 'meta', 10.5, MUTED, 'start', 600)}
    ${txt(240, 142, 'para', 10.5, MUTED, 'middle', 600)}
  `),

  alkene_isomers_hoh: svgWrap(580, 160, `
    <!-- (I) trans-2-butene -->
    <polyline points="24,104 48,84 78,84 102,64" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="50" y1="78" x2="76" y2="78" stroke="${BOND}" stroke-width="2"/>
    ${txt(63, 134, '(I) trans-but-2-ene', 10.5, TXT, 'middle', 600)}

    <!-- (II) 2-methylpropene (isobutene) -->
    <polyline points="168,106 196,84 224,106" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="193" y1="84" x2="193" y2="54" stroke="${BOND}" stroke-width="2"/>
    <line x1="199" y1="84" x2="199" y2="54" stroke="${BOND}" stroke-width="2"/>
    ${txt(196, 134, '(II) 2-methylpropene', 10.5, TXT, 'middle', 600)}

    <!-- (III) cis-2-butene -->
    <polyline points="294,64 318,88 348,88 372,64" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="320" y1="82" x2="346" y2="82" stroke="${BOND}" stroke-width="2"/>
    ${txt(333, 134, '(III) cis-but-2-ene', 10.5, TXT, 'middle', 600)}

    <!-- (IV) but-1-ene -->
    <polyline points="432,98 460,76 488,98 516,76" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="435" y1="104" x2="460" y2="84" stroke="${BOND}" stroke-width="2"/>
    ${txt(475, 134, '(IV) but-1-ene', 10.5, TXT, 'middle', 600)}
  `),

  c_cl_bond_lengths: svgWrap(560, 155, `
    <!-- (I) Chlorobenzene -->
    ${benzeneSvg(85, 86, 25, true)}
    ${subBond(85, 86, 25, 0, 14).line}
    ${txt(85, 40, 'Cl', 11.5, TXT, 'middle', 700)}
    ${txt(85, 136, '(I) C₆H₅–Cl', 11, TXT, 'middle', 600)}

    <!-- (II) Vinyl chloride -->
    <polyline points="200,95 232,75 264,95" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="203" y1="101" x2="232" y2="83" stroke="${BOND}" stroke-width="2"/>
    ${txt(275, 102, 'Cl', 11.5, TXT, 'start', 700)}
    ${txt(238, 136, '(II) H₂C=CH–Cl', 11, TXT, 'middle', 600)}

    <!-- (III) Ethyl chloride -->
    <polyline points="355,95 387,75 419,95" stroke="${BOND}" stroke-width="2.2"/>
    ${txt(430, 102, 'Cl', 11.5, TXT, 'start', 700)}
    ${txt(392, 136, '(III) CH₃CH₂–Cl', 11, TXT, 'middle', 600)}
  `),

  sir_nitroaniline: svgWrap(560, 165, `
    <!-- Left: Unhindered N,N-dimethyl-4-nitroaniline -->
    ${benzeneSvg(145, 86, 26, true)}
    ${subBond(145, 86, 26, 0, 14).line}
    ${txt(145, 40, 'N(CH₃)₂', 11, NEG, 'middle', 700)}
    ${subBond(145, 86, 26, 3, 14).line}
    ${txt(145, 140, 'NO₂ (bond a)', 11, POS, 'middle', 700)}
    ${txt(145, 157, '(I) Unhindered para-NO₂', 10.5, MUTED, 'middle', 600)}

    <!-- Right: 3,5-dimethyl-N,N-dimethyl-4-nitroaniline -->
    ${benzeneSvg(415, 86, 26, true)}
    ${subBond(415, 86, 26, 0, 14).line}
    ${txt(415, 40, 'N(CH₃)₂', 11, NEG, 'middle', 700)}
    ${subBond(415, 86, 26, 2, 14).line}
    ${subBond(415, 86, 26, 4, 14).line}
    ${txt(462, 108, 'CH₃', 10.5, ARR, 'start', 700)}
    ${txt(368, 108, 'CH₃', 10.5, ARR, 'end', 700)}
    ${subBond(415, 86, 26, 3, 14).line}
    ${txt(415, 140, 'NO₂ (bond b)', 11, POS, 'middle', 700)}
    ${txt(415, 157, '(II) Flanked by two ortho-CH₃ around NO₂', 10.5, MUTED, 'middle', 600)}
  `),

  para_dipole_phenols: svgWrap(580, 165, `
    <!-- (I) p-dichlorobenzene -->
    ${benzeneSvg(80, 84, 23, true)}
    ${subBond(80, 84, 23, 0, 12).line}
    ${subBond(80, 84, 23, 3, 12).line}
    ${txt(80, 42, 'Cl', 11, TXT, 'middle', 700)}
    ${txt(80, 133, 'Cl', 11, TXT, 'middle', 700)}
    ${txt(80, 152, '(I) p-C₆H₄Cl₂', 10.5, MUTED, 'middle', 600)}

    <!-- (II) p-dicyanobenzene -->
    ${benzeneSvg(220, 84, 23, true)}
    ${subBond(220, 84, 23, 0, 12).line}
    ${subBond(220, 84, 23, 3, 12).line}
    ${txt(220, 42, 'C≡N', 11, TXT, 'middle', 700)}
    ${txt(220, 133, 'C≡N', 11, TXT, 'middle', 700)}
    ${txt(220, 152, '(II) p-C₆H₄(CN)₂', 10.5, MUTED, 'middle', 600)}

    <!-- (III) p-dihydroxybenzene (bent O-H!) -->
    ${benzeneSvg(365, 84, 23, true)}
    ${subBond(365, 84, 23, 0, 12).line}
    ${subBond(365, 84, 23, 3, 12).line}
    ${txt(365, 44, 'O', 11, NEG, 'middle', 700)}
    <line x1="371" y1="40" x2="386" y2="33" stroke="${NEG}" stroke-width="1.9"/>
    ${txt(394, 35, 'H', 10.5, NEG, 'middle', 700)}
    ${txt(365, 132, 'O', 11, NEG, 'middle', 700)}
    <line x1="371" y1="129" x2="386" y2="136" stroke="${NEG}" stroke-width="1.9"/>
    ${txt(394, 140, 'H', 10.5, NEG, 'middle', 700)}
    ${txt(365, 152, '(III) Hydroquinone', 10.5, MUTED, 'middle', 600)}

    <!-- (IV) trans-1,2-dichloroethene -->
    <line x1="482" y1="84" x2="518" y2="84" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="482" y1="90" x2="518" y2="90" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="482" y1="84" x2="465" y2="62" stroke="${BOND}" stroke-width="2"/>
    <line x1="518" y1="90" x2="535" y2="112" stroke="${BOND}" stroke-width="2"/>
    ${txt(458, 56, 'Cl', 11, TXT, 'middle', 700)}
    ${txt(542, 124, 'Cl', 11, TXT, 'middle', 700)}
    ${txt(502, 152, '(IV) trans-C₂H₂Cl₂', 10.5, MUTED, 'middle', 600)}
  `),

  // =========================================================================
  // 3. GOC 2: INTERMEDIATE STABILITY
  // =========================================================================
  mc_carbocation_octet: svgWrap(560, 165, `
    ${txt(280, 22, 'Complete-Octet Heteroatom Back-Bonding (2p→2p) Beats Pure Hyperconjugation', 11.2, NEG, 'middle', 700)}
    <!-- CH3-O-CH2+ <-> CH3-O+=CH2 -->
    ${txt(95, 92, 'H₃C — O — CH₂⁺', 14, TXT, 'start', 700)}
    ${txt(148, 72, '••', 12, NEG, 'middle', 700)}
    <path d="M 154 68 C 170 54, 188 58, 194 74" stroke="${ARR}" stroke-width="2" marker-end="url(#arr-flow)"/>
    ${txt(258, 92, '⟷', 18, ARR, 'middle', 700)}
    ${txt(295, 92, 'H₃C — O⁺ = CH₂', 14, NEG, 'start', 700)}
    ${badge(375, 118, 'Every atom has 8 e⁻ octet!', NEG)}
    ${txt(280, 148, 'Stability: Cyclopropylcarbinyl / Tropylium / CH₃OCH₂⁺ > (CH₃)₃C⁺ (9 α-H) > PhCH₂⁺', 10.8, MUTED, 'middle', 600)}
  `),

  mc_carbanion_3d: svgWrap(560, 165, `
    <!-- Cl3C- vs F3C- -->
    <rect x="18" y="18" width="252" height="130" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(144, 38, '⁻CCl₃: 2p(C⁻) → 3d(Cl) Back-Bonding', 10.4, NEG, 'middle', 700)}
    ${txt(144, 82, 'Cl₂C⁻ — Cl (empty 3d)', 13, TXT, 'middle', 700)}
    <path d="M 128 65 C 145 48, 172 48, 185 66" stroke="${ARR}" stroke-width="1.9" marker-end="url(#arr-flow)"/>
    ${badge(144, 122, 'More Stable Carbanion (✓)', NEG)}

    <rect x="290" y="18" width="252" height="130" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(416, 38, '⁻CF₃: Fluorine Lacks 2d Orbitals!', 10.4, POS, 'middle', 700)}
    ${txt(416, 82, 'F₂C⁻ — :F: (2p–2p repulsion)', 13, TXT, 'middle', 700)}
    ${badge(416, 122, 'Less Stable Despite F −I (✗)', POS)}
  `),

  carbocation_series: svgWrap(560, 145, `
    ${txt(78, 78, 'CH₃–O–CH₂⁺', 13, TXT, 'middle', 700)}
    ${txt(78, 118, '(I)', 11.5, MUTED, 'middle', 700)}

    ${txt(218, 78, '(CH₃)₃C⁺', 13, TXT, 'middle', 700)}
    ${txt(218, 118, '(II)', 11.5, MUTED, 'middle', 700)}

    ${txt(354, 78, '(CH₃)₂CH⁺', 13, TXT, 'middle', 700)}
    ${txt(354, 118, '(III)', 11.5, MUTED, 'middle', 700)}

    ${txt(485, 78, 'CH₃–CH₂⁺', 13, TXT, 'middle', 700)}
    ${txt(485, 118, '(IV)', 11.5, MUTED, 'middle', 700)}
  `),

  trihalomethyl_anions: svgWrap(520, 150, `
    ${txt(115, 76, '⁻CCl₃', 15, TXT, 'middle', 700)}
    ${txt(115, 115, '(I) Trichloromethyl', 11, MUTED, 'middle', 600)}

    ${txt(260, 76, '⁻CF₃', 15, TXT, 'middle', 700)}
    ${txt(260, 115, '(II) Trifluoromethyl', 11, MUTED, 'middle', 600)}

    ${txt(405, 76, '⁻CH₃', 15, TXT, 'middle', 700)}
    ${txt(405, 115, '(III) Methyl anion', 11, MUTED, 'middle', 600)}
  `),

  bredt_bridgehead: svgWrap(560, 160, `
    <!-- Bicyclic [2.2.1] bridgehead cation -->
    <polygon points="90,108 128,82 182,82 208,108 164,118 112,118" stroke="${BOND}" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="128,82 152,44 182,82" stroke="${BOND}" stroke-width="2.1" stroke-linejoin="round"/>
    ${badge(128, 66, '⁺ (Bridgehead)', POS)}
    ${txt(150, 144, '(I) Bicyclo[2.2.1]hept-1-yl⁺', 10.8, MUTED, 'middle', 600)}

    <!-- Acyclic 3° cation -->
    <polyline points="285,105 320,82 355,105" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="320" y1="82" x2="320" y2="48" stroke="${BOND}" stroke-width="2.2"/>
    ${txt(320, 102, '⁺', 15, POS, 'middle', 700)}
    ${txt(320, 144, '(II) (CH₃)₃C⁺', 10.8, MUTED, 'middle', 600)}

    <!-- Allylic cation -->
    <polyline points="428,100 462,76 496,100" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="431" y1="106" x2="462" y2="84" stroke="${BOND}" stroke-width="2"/>
    ${txt(508, 96, '⁺', 15, POS, 'start', 700)}
    ${txt(468, 144, '(III) H₂C=CH–CH₂⁺', 10.8, MUTED, 'middle', 600)}
  `),

  hybridization_anions: svgWrap(560, 145, `
    ${txt(88, 78, 'HC≡C⁻', 14.5, TXT, 'middle', 700)}
    ${txt(88, 114, '(I) Acetylide', 11, MUTED, 'middle', 600)}

    ${txt(222, 78, 'C₆H₅⁻', 14.5, TXT, 'middle', 700)}
    ${txt(222, 114, '(II) Phenyl', 11, MUTED, 'middle', 600)}

    ${txt(356, 78, 'H₂C=CH⁻', 14.5, TXT, 'middle', 700)}
    ${txt(356, 114, '(III) Vinyl', 11, MUTED, 'middle', 600)}

    ${txt(482, 78, 'CH₃–CH₂⁻', 14.5, TXT, 'middle', 700)}
    ${txt(482, 114, '(IV) Ethyl', 11, MUTED, 'middle', 600)}
  `),

  radical_bde_sites: svgWrap(540, 160, `
    ${txt(270, 24, 'Compare Homolytic C–H Bond Dissociation Energies (ΔH°_BDE)', 11.5, MUTED, 'middle', 600)}
    <!-- CH2=CH-CH(CH3)2 with labeled C-H bonds -->
    <polyline points="145,102 195,72 245,102 295,72 345,102" stroke="${BOND}" stroke-width="2.4"/>
    <line x1="148" y1="109" x2="195" y2="81" stroke="${BOND}" stroke-width="2.2"/>
    <!-- Methyl on C3 (x=295, y=72) -->
    <line x1="295" y1="72" x2="295" y2="38" stroke="${BOND}" stroke-width="2.2"/>
    ${txt(295, 29, 'CH₃', 11.5, TXT, 'middle', 600)}
    <!-- Labeled C-H sites -->
    ${badge(145, 128, 'C–H (a) vinylic', POS)}
    ${badge(295, 114, 'C–H (b) 3° allylic', NEG)}
    ${badge(382, 102, 'C–H (c) 1° alkyl', ARR)}
  `),

  // =========================================================================
  // 4. GOC 3: ACIDITY & BASICITY
  // =========================================================================
  mc_conjugate_base_res: svgWrap(560, 165, `
    <rect x="18" y="18" width="252" height="130" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(144, 38, 'Carboxylate: 2 Equal O(δ−) Hybrids', 10.4, NEG, 'middle', 700)}
    ${txt(144, 82, 'R — C(O⁻/²)==O⁻/²', 14, NEG, 'middle', 700)}
    ${txt(144, 112, 'Charge stays 100% on electronegative O', 10.2, TXT, 'middle', 600)}
    ${txt(144, 134, 'pKₐ ≈ 4–5 (NaHCO₃ → CO₂↑)', 10.4, ARR, 'middle', 700)}

    <rect x="290" y="18" width="252" height="130" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(416, 38, 'Phenoxide: Unequal Ring Carbon δ−', 10.4, POS, 'middle', 700)}
    ${txt(416, 82, 'C₆H₅–O⁻ ↔ ⁻C₆H₅=O', 14, TXT, 'middle', 700)}
    ${txt(416, 112, 'Disrupts ring & puts − on carbon', 10.2, TXT, 'middle', 600)}
    ${txt(416, 134, 'pKₐ ≈ 10 (Fails NaHCO₃ test)', 10.4, POS, 'middle', 700)}
  `),

  mc_sir_ortho_benzoic: svgWrap(560, 165, `
    ${txt(280, 22, 'Ortho-Effect: Twisting −COOH Out of Ring Plane Stabilizes Carboxylate Ion', 11.2, NEG, 'middle', 700)}
    <!-- Left: Coplanar benzoic acid cross-conjugation -->
    ${benzeneSvg(140, 96, 26, true)}
    ${subBond(140, 96, 26, 0, 14).line}
    ${txt(140, 46, 'COO⁻ (coplanar)', 11, POS, 'middle', 700)}
    <path d="M 122 76 C 115 62, 123 54, 132 52" stroke="${POS}" stroke-width="1.8" marker-end="url(#arr-pos)"/>
    ${txt(140, 144, 'Ring π pushes into C=O → destabilizes COO⁻', 10.2, MUTED, 'middle', 600)}

    <!-- Right: Ortho-substituted twisted -->
    ${benzeneSvg(400, 96, 26, true)}
    ${subBond(400, 96, 26, 0, 14).line}
    ${subBond(400, 96, 26, 1, 15, ARR).line}
    ${txt(452, 74, 'G (NO₂/Me)', 10.4, ARR, 'start', 700)}
    ${txt(400, 46, 'COO⁻ (twisted ⊥)', 11, NEG, 'middle', 700)}
    ${txt(400, 144, 'Ring push blocked → Higher Kₐ than PhCOOH!', 10.2, NEG, 'middle', 700)}
  `),

  mc_amine_solvation: svgWrap(560, 165, `
    ${txt(280, 22, 'Aqueous Amine Basicity = (+I Alkyl Push) + (H₂O H-Bond Solvation of RₙNH₄₋ₙ⁺) + Sterics', 10.8, TXT, 'middle', 700)}
    <rect x="20" y="38" width="165" height="110" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(102, 58, 'Gas Phase (No H₂O)', 11, ARR, 'middle', 700)}
    ${txt(102, 86, 'Pure +I / Polarizability', 10.5, MUTED, 'middle', 600)}
    ${txt(102, 114, '3° > 2° > 1° > NH₃', 12.5, TXT, 'middle', 700)}

    <rect x="198" y="38" width="165" height="110" rx="8" stroke="${NEG}" stroke-width="1.3"/>
    ${txt(280, 58, 'Aqueous R = −C₂H₅', 11, NEG, 'middle', 700)}
    ${txt(280, 86, 'Strong +I keeps 3° > 1°', 10.5, MUTED, 'middle', 600)}
    ${txt(280, 114, '2° > 3° > 1° > NH₃', 12.5, NEG, 'middle', 700)}
    ${txt(280, 135, 'Code: 2 - 3 - 1', 10.5, ARR, 'middle', 700)}

    <rect x="376" y="38" width="165" height="110" rx="8" stroke="${POS}" stroke-width="1.3"/>
    ${txt(458, 58, 'Aqueous R = −CH₃', 11, POS, 'middle', 700)}
    ${txt(458, 86, 'Solvation beats weak +I', 10.5, MUTED, 'middle', 600)}
    ${txt(458, 114, '2° > 1° > 3° > NH₃', 12.5, POS, 'middle', 700)}
    ${txt(458, 135, 'Code: 2 - 1 - 3', 10.5, ARR, 'middle', 700)}
  `),

  // REQUIRED EXACT EXAMPLE SVG ID: nitrobenzoic_isomers
  nitrobenzoic_isomers: svgWrap(580, 170, `
    <!-- (I) o-Nitrobenzoic acid -->
    ${benzeneSvg(76, 86, 24, true)}
    ${subBond(76, 86, 24, 0, 13).line}
    ${subBond(76, 86, 24, 1, 13).line}
    ${txt(76, 42, 'COOH', 10.8, TXT, 'middle', 700)}
    ${txt(122, 68, 'NO₂', 10.8, POS, 'start', 700)}
    ${txt(76, 152, '(I) ortho-NO₂', 11, MUTED, 'middle', 700)}

    <!-- (II) p-Nitrobenzoic acid -->
    ${benzeneSvg(222, 86, 24, true)}
    ${subBond(222, 86, 24, 0, 13).line}
    ${subBond(222, 86, 24, 3, 13).line}
    ${txt(222, 42, 'COOH', 10.8, TXT, 'middle', 700)}
    ${txt(222, 136, 'NO₂', 10.8, POS, 'middle', 700)}
    ${txt(222, 152, '(II) para-NO₂', 11, MUTED, 'middle', 700)}

    <!-- (III) m-Nitrobenzoic acid -->
    ${benzeneSvg(368, 86, 24, true)}
    ${subBond(368, 86, 24, 0, 13).line}
    ${subBond(368, 86, 24, 2, 13).line}
    ${txt(368, 42, 'COOH', 10.8, TXT, 'middle', 700)}
    ${txt(414, 108, 'NO₂', 10.8, POS, 'start', 700)}
    ${txt(368, 152, '(III) meta-NO₂', 11, MUTED, 'middle', 700)}

    <!-- (IV) Benzoic acid -->
    ${benzeneSvg(508, 86, 24, true)}
    ${subBond(508, 86, 24, 0, 13).line}
    ${txt(508, 42, 'COOH', 10.8, TXT, 'middle', 700)}
    ${txt(508, 152, '(IV) Benzoic acid', 11, MUTED, 'middle', 700)}
  `),

  nitrophenol_isomers: svgWrap(580, 170, `
    <!-- (I) p-Nitrophenol -->
    ${benzeneSvg(76, 86, 24, true)}
    ${subBond(76, 86, 24, 0, 13).line}
    ${subBond(76, 86, 24, 3, 13).line}
    ${txt(76, 42, 'OH', 11, NEG, 'middle', 700)}
    ${txt(76, 136, 'NO₂', 11, POS, 'middle', 700)}
    ${txt(76, 152, '(I) para-NO₂', 11, MUTED, 'middle', 700)}

    <!-- (II) o-Nitrophenol -->
    ${benzeneSvg(222, 86, 24, true)}
    ${subBond(222, 86, 24, 0, 13).line}
    ${subBond(222, 86, 24, 1, 13).line}
    ${txt(222, 42, 'OH', 11, NEG, 'middle', 700)}
    ${txt(268, 68, 'NO₂', 11, POS, 'start', 700)}
    ${txt(222, 152, '(II) ortho-NO₂', 11, MUTED, 'middle', 700)}

    <!-- (III) m-Nitrophenol -->
    ${benzeneSvg(368, 86, 24, true)}
    ${subBond(368, 86, 24, 0, 13).line}
    ${subBond(368, 86, 24, 2, 13).line}
    ${txt(368, 42, 'OH', 11, NEG, 'middle', 700)}
    ${txt(414, 108, 'NO₂', 11, POS, 'start', 700)}
    ${txt(368, 152, '(III) meta-NO₂', 11, MUTED, 'middle', 700)}

    <!-- (IV) Phenol -->
    ${benzeneSvg(508, 86, 24, true)}
    ${subBond(508, 86, 24, 0, 13).line}
    ${txt(508, 42, 'OH', 11, NEG, 'middle', 700)}
    ${txt(508, 152, '(IV) Phenol', 11, MUTED, 'middle', 700)}
  `),

  aqueous_amines_et_me: svgWrap(540, 145, `
    ${txt(270, 26, 'Aliphatic Amines in Aqueous Solution (H₂O, 298 K)', 11.5, MUTED, 'middle', 600)}
    <rect x="28" y="46" width="110" height="72" rx="8" stroke="${BOND}" stroke-width="1.2"/>
    ${txt(83, 78, 'R–NH₂', 13, TXT, 'middle', 700)}
    ${txt(83, 102, '1° Amine', 10.5, MUTED, 'middle', 600)}

    <rect x="158" y="46" width="110" height="72" rx="8" stroke="${BOND}" stroke-width="1.2"/>
    ${txt(213, 78, 'R₂NH', 13, TXT, 'middle', 700)}
    ${txt(213, 102, '2° Amine', 10.5, MUTED, 'middle', 600)}

    <rect x="288" y="46" width="110" height="72" rx="8" stroke="${BOND}" stroke-width="1.2"/>
    ${txt(343, 78, 'R₃N', 13, TXT, 'middle', 700)}
    ${txt(343, 102, '3° Amine', 10.5, MUTED, 'middle', 600)}

    <rect x="418" y="46" width="94" height="72" rx="8" stroke="${BOND}" stroke-width="1.2"/>
    ${txt(465, 78, 'NH₃', 13, TXT, 'middle', 700)}
    ${txt(465, 102, 'Ammonia', 10.5, MUTED, 'middle', 600)}
  `),

  nahco3_isotopic_test: svgWrap(540, 145, `
    ${txt(270, 26, 'Sodium Bicarbonate Effervescence & ¹⁴C Isotopic Label Test', 11.5, MUTED, 'middle', 600)}
    ${txt(140, 82, 'R–COOH  +  NaH¹⁴CO₃(aq)', 14, TXT, 'middle', 700)}
    <line x1="255" y1="78" x2="315" y2="78" stroke="${ARR}" stroke-width="2.2" marker-end="url(#arr-flow)"/>
    ${txt(425, 82, 'Salt  +  H₂O  +  CO₂↑', 14, NEG, 'middle', 700)}
    ${txt(270, 124, 'Compare Kₐ(Acid) vs Kₐ₁(H₂CO₃ ≈ 10⁻⁶·⁴) and trace which carbon forms CO₂↑', 10.8, MUTED, 'middle', 600)}
  `),

  aniline_sip_vs_sir: svgWrap(560, 165, `
    <!-- (I) N,N-dimethylaniline -->
    ${benzeneSvg(160, 92, 26, true)}
    ${subBond(160, 92, 26, 0, 14).line}
    ${txt(160, 43, ':N(CH₃)₂', 12, NEG, 'middle', 700)}
    ${txt(160, 148, '(I) N,N-Dimethylaniline', 11, MUTED, 'middle', 600)}

    <!-- (II) 2,6-dimethyl-N,N-dimethylaniline -->
    ${benzeneSvg(400, 92, 26, true)}
    ${subBond(400, 92, 26, 0, 14).line}
    ${subBond(400, 92, 26, 1, 14).line}
    ${subBond(400, 92, 26, 5, 14).line}
    ${txt(400, 43, ':N(CH₃)₂', 12, NEG, 'middle', 700)}
    ${txt(450, 72, 'CH₃', 11, ARR, 'start', 700)}
    ${txt(350, 72, 'CH₃', 11, ARR, 'end', 700)}
    ${txt(400, 148, '(II) 2,6-Dimethyl-N,N-dimethylaniline', 11, MUTED, 'middle', 600)}
  `),

  guanidine_structure: svgWrap(560, 155, `
    <!-- Guanidine -->
    <line x1="95" y1="74" x2="95" y2="45" stroke="${NEG}" stroke-width="2.1"/>
    <line x1="101" y1="74" x2="101" y2="45" stroke="${NEG}" stroke-width="2.1"/>
    ${txt(98, 37, 'NH', 12, NEG, 'middle', 700)}
    <line x1="98" y1="74" x2="68" y2="96" stroke="${BOND}" stroke-width="2.1"/>
    <line x1="98" y1="74" x2="128" y2="96" stroke="${BOND}" stroke-width="2.1"/>
    ${txt(54, 110, 'H₂N', 11.5, TXT, 'middle', 700)}
    ${txt(144, 110, 'NH₂', 11.5, TXT, 'middle', 700)}
    ${txt(98, 140, '(I) Guanidine', 11, MUTED, 'middle', 600)}

    ${txt(250, 84, 'CH₃CH₂–NH₂', 13, TXT, 'middle', 700)}
    ${txt(250, 140, '(II) Ethanamine', 11, MUTED, 'middle', 600)}

    ${benzeneSvg(385, 84, 22, true)}
    ${txt(385, 112, 'N', 11.5, NEG, 'middle', 700)}
    ${txt(385, 140, '(III) Pyridine', 11, MUTED, 'middle', 600)}

    ${benzeneSvg(500, 88, 22, true)}
    ${subBond(500, 88, 22, 0, 12).line}
    ${txt(500, 46, 'NH₂', 11, TXT, 'middle', 700)}
    ${txt(500, 140, '(IV) Aniline', 11, MUTED, 'middle', 600)}
  `),

  polyfunc_deprotonation: svgWrap(540, 160, `
    ${benzeneSvg(240, 88, 30, true)}
    ${subBond(240, 88, 30, 0, 16).line}
    ${txt(240, 32, 'COOH (a)', 12, POS, 'middle', 700)}
    ${subBond(240, 88, 30, 2, 16).line}
    ${txt(302, 116, 'OH (b)', 12, NEG, 'start', 700)}
    ${subBond(240, 88, 30, 4, 24).line}
    ${txt(172, 118, 'HC≡C (c)', 12, ARR, 'end', 700)}
    ${txt(425, 86, '+  1 equiv. NaNH₂', 13, TXT, 'middle', 700)}
    ${txt(270, 148, 'Identify which acidic proton reacts selectively with 1 mole of strong base', 10.8, MUTED, 'middle', 600)}
  `),

  // =========================================================================
  // 5. GOC 4: AROMATICITY
  // =========================================================================
  mc_huckel_orbitals: svgWrap(580, 165, `
    <!-- Aromatic 6pi -->
    <rect x="14" y="18" width="176" height="130" rx="8" stroke="${NEG}" stroke-width="1.2"/>
    ${txt(102, 38, 'Aromatic: (4n+2)π = 6π', 10.8, NEG, 'middle', 700)}
    ${benzeneSvg(102, 88, 24, 'circle', NEG)}
    ${txt(102, 134, 'Cyclic · Planar · Stabilized', 10.2, TXT, 'middle', 600)}

    <!-- Non-aromatic COT tub -->
    <rect x="202" y="18" width="176" height="130" rx="8" stroke="${ARR}" stroke-width="1.2"/>
    ${txt(290, 38, 'Non-Aromatic: Tub C₈H₈', 10.8, ARR, 'middle', 700)}
    <polygon points="244,96 264,74 300,74 334,96 314,112 278,112" stroke="${ARR}" stroke-width="2" stroke-linejoin="round"/>
    ${txt(290, 134, 'Bends out of plane to escape 8π!', 10, TXT, 'middle', 600)}

    <!-- Anti-aromatic 4pi -->
    <rect x="390" y="18" width="176" height="130" rx="8" stroke="${POS}" stroke-width="1.2"/>
    ${txt(478, 38, 'Anti-Aromatic: 4nπ = 4π', 10.8, POS, 'middle', 700)}
    <rect x="454" y="66" width="48" height="44" stroke="${POS}" stroke-width="2.1"/>
    <line x1="460" y1="71" x2="460" y2="105" stroke="${POS}" stroke-width="2"/>
    <line x1="496" y1="71" x2="496" y2="105" stroke="${POS}" stroke-width="2"/>
    ${txt(478, 134, 'Planar 4nπ → Highly Unstable', 10.2, POS, 'middle', 700)}
  `),

  mc_heterocycle_lonepairs: svgWrap(560, 165, `
    <!-- Pyridine -->
    <rect x="18" y="16" width="252" height="134" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(144, 36, 'Pyridine: Orthogonal sp² Lone Pair', 10.4, NEG, 'middle', 700)}
    ${benzeneSvg(144, 86, 25, true)}
    ${badge(144, 121, 'N : (sp² — NOT in 6π)', NEG)}
    ${txt(144, 142, 'Free for H⁺ → Good Base (pK_b ≈ 8.8)', 10, TXT, 'middle', 600)}

    <!-- Pyrrole -->
    <rect x="290" y="16" width="252" height="134" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(416, 36, 'Pyrrole: Lone Pair Inside 6π Sextet', 10.4, POS, 'middle', 700)}
    <polygon points="416,58 444,78 434,110 398,110 388,78" stroke="${BOND}" stroke-width="2.1"/>
    <line x1="395" y1="81" x2="403" y2="104" stroke="${BOND}" stroke-width="1.9"/>
    <line x1="437" y1="81" x2="429" y2="104" stroke="${BOND}" stroke-width="1.9"/>
    ${badge(416, 54, 'NH (p-orbital 2e⁻ in 6π)', POS)}
    ${txt(416, 142, 'H⁺ breaks 6π → Very Weak Base', 10, TXT, 'middle', 600)}
  `),

  pyrrole_vs_pyridine: svgWrap(560, 155, `
    <!-- Pyridine -->
    ${benzeneSvg(115, 82, 26, true)}
    ${txt(115, 122, 'N:', 12, NEG, 'middle', 700)}
    ${txt(115, 144, '(I) Pyridine', 11, MUTED, 'middle', 600)}

    <!-- Pyrrole -->
    <polygon points="280,56 308,76 297,108 263,108 252,76" stroke="${BOND}" stroke-width="2.1"/>
    <line x1="259" y1="79" x2="267" y2="102" stroke="${BOND}" stroke-width="1.9"/>
    <line x1="301" y1="79" x2="293" y2="102" stroke="${BOND}" stroke-width="1.9"/>
    ${txt(280, 50, 'H–N:', 11.5, POS, 'middle', 700)}
    ${txt(280, 144, '(II) Pyrrole', 11, MUTED, 'middle', 600)}

    <!-- Piperidine -->
    ${benzeneSvg(445, 82, 26, false)}
    ${txt(445, 122, 'NH', 12, TXT, 'middle', 700)}
    ${txt(445, 144, '(III) Piperidine', 11, MUTED, 'middle', 600)}
  `),

  cot_and_dianion: svgWrap(540, 155, `
    <polygon points="105,46 138,46 162,70 162,102 138,124 105,124 82,102 82,70" stroke="${BOND}" stroke-width="2.1"/>
    <line x1="108" y1="53" x2="135" y2="53" stroke="${BOND}" stroke-width="1.8"/>
    <line x1="155" y1="73" x2="155" y2="99" stroke="${BOND}" stroke-width="1.8"/>
    <line x1="135" y1="117" x2="108" y2="117" stroke="${BOND}" stroke-width="1.8"/>
    <line x1="89" y1="99" x2="89" y2="73" stroke="${BOND}" stroke-width="1.8"/>
    ${txt(122, 145, 'C₈H₈ (Cyclooctatetraene)', 11, MUTED, 'middle', 600)}

    <line x1="215" y1="85" x2="295" y2="85" stroke="${ARR}" stroke-width="2.2" marker-end="url(#arr-flow)"/>
    ${txt(255, 73, '2 K / THF', 11.5, ARR, 'middle', 700)}

    <polygon points="385,46 418,46 442,70 442,102 418,124 385,124 362,102 362,70" stroke="${NEG}" stroke-width="2.2"/>
    <circle cx="402" cy="85" r="24" stroke="${NEG}" stroke-width="1.8" stroke-dasharray="3 2"/>
    ${txt(402, 90, '2−', 13, NEG, 'middle', 700)}
    ${txt(402, 145, '2K⁺ [C₈H₈]²⁻', 11, NEG, 'middle', 700)}
  `),

  cyclopentadiene_rings: svgWrap(560, 155, `
    <!-- Cyclopenta-1,3-diene -->
    <polygon points="105,54 135,76 123,110 87,110 75,76" stroke="${BOND}" stroke-width="2.1"/>
    <line x1="83" y1="79" x2="91" y2="103" stroke="${BOND}" stroke-width="1.9"/>
    <line x1="127" y1="79" x2="119" y2="103" stroke="${BOND}" stroke-width="1.9"/>
    ${txt(105, 46, 'CH₂', 11, TXT, 'middle', 700)}
    ${txt(105, 140, '(I) Cyclopenta-1,3-diene', 10.5, MUTED, 'middle', 600)}

    <!-- 3-Bromocyclopropene -->
    <polygon points="280,60 308,108 252,108" stroke="${BOND}" stroke-width="2.1"/>
    <line x1="262" y1="102" x2="298" y2="102" stroke="${BOND}" stroke-width="1.9"/>
    ${txt(280, 49, 'CH–Br', 11, POS, 'middle', 700)}
    ${txt(280, 140, '(II) 3-Bromocyclopropene', 10.5, MUTED, 'middle', 600)}

    <!-- 5-Bromocyclopenta-1,3-diene -->
    <polygon points="455,54 485,76 473,110 437,110 425,76" stroke="${BOND}" stroke-width="2.1"/>
    <line x1="433" y1="79" x2="441" y2="103" stroke="${BOND}" stroke-width="1.9"/>
    <line x1="477" y1="79" x2="469" y2="103" stroke="${BOND}" stroke-width="1.9"/>
    ${txt(455, 46, 'CH–Br', 11, POS, 'middle', 700)}
    ${txt(455, 140, '(III) 5-Bromocyclopenta-1,3-diene', 10.5, MUTED, 'middle', 600)}
  `),

  quasi_aromatic_ketones: svgWrap(520, 155, `
    <!-- Cyclopropenone -->
    <polygon points="155,74 185,118 125,118" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="135" y1="112" x2="175" y2="112" stroke="${BOND}" stroke-width="1.9"/>
    <line x1="152" y1="74" x2="152" y2="45" stroke="${BOND}" stroke-width="2"/>
    <line x1="158" y1="74" x2="158" y2="45" stroke="${BOND}" stroke-width="2"/>
    ${txt(155, 36, 'O', 12.5, NEG, 'middle', 700)}
    ${txt(155, 142, '(I) Cyclopropenone', 11, MUTED, 'middle', 600)}

    <!-- Tropone -->
    <polygon points="365,60 395,70 407,96 391,120 339,120 323,96 335,70" stroke="${BOND}" stroke-width="2.1"/>
    <line x1="391" y1="75" x2="400" y2="95" stroke="${BOND}" stroke-width="1.8"/>
    <line x1="385" y1="114" x2="345" y2="114" stroke="${BOND}" stroke-width="1.8"/>
    <line x1="330" y1="95" x2="339" y2="75" stroke="${BOND}" stroke-width="1.8"/>
    <line x1="362" y1="60" x2="362" y2="36" stroke="${BOND}" stroke-width="2"/>
    <line x1="368" y1="60" x2="368" y2="36" stroke="${BOND}" stroke-width="2"/>
    ${txt(365, 28, 'O', 12.5, NEG, 'middle', 700)}
    ${txt(365, 142, '(II) Tropone (Cyclohepta-2,4,6-trienone)', 11, MUTED, 'middle', 600)}
  `),

  // =========================================================================
  // 6. BASIC ISOMERISM
  // =========================================================================
  mc_keto_enol_hbond: svgWrap(560, 165, `
    ${txt(280, 22, 'Enol Content Spikes via Conjugation + 6-Membered Intramolecular H-Bond Chelation', 11, NEG, 'middle', 700)}
    <!-- Diketo -->
    <polyline points="55,110 90,86 125,110 160,86 195,110" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="88" y1="86" x2="88" y2="58" stroke="${BOND}" stroke-width="2"/>
    <line x1="93" y1="86" x2="93" y2="58" stroke="${BOND}" stroke-width="2"/>
    <line x1="158" y1="86" x2="158" y2="58" stroke="${BOND}" stroke-width="2"/>
    <line x1="163" y1="86" x2="163" y2="58" stroke="${BOND}" stroke-width="2"/>
    ${txt(90, 50, 'O', 11.5, POS, 'middle', 700)}
    ${txt(160, 50, 'O', 11.5, POS, 'middle', 700)}
    ${txt(125, 142, 'Keto form (24%)', 11, MUTED, 'middle', 600)}

    ${txt(252, 92, '⇌', 20, ARR, 'middle', 700)}

    <!-- Cyclic H-bonded enol -->
    <polyline points="320,112 355,88 395,108 435,88 470,112" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="358" y1="94" x2="393" y2="113" stroke="${NEG}" stroke-width="2.1"/>
    <line x1="355" y1="88" x2="355" y2="58" stroke="${NEG}" stroke-width="2.1"/>
    <line x1="432" y1="88" x2="432" y2="58" stroke="${POS}" stroke-width="2"/>
    <line x1="438" y1="88" x2="438" y2="58" stroke="${POS}" stroke-width="2"/>
    ${txt(355, 48, 'O — H', 11.5, NEG, 'start', 700)}
    ${txt(435, 48, 'O', 11.5, POS, 'middle', 700)}
    <line x1="396" y1="44" x2="425" y2="44" stroke="${ARR}" stroke-width="2" stroke-dasharray="3 3"/>
    ${txt(395, 142, 'Chelated Enol of Acetylacetone (~76%!)', 11, NEG, 'middle', 700)}
  `),

  mc_stereochem_meso: svgWrap(560, 165, `
    ${txt(280, 22, 'Meso Compound: Chiral Centers Present + Internal Mirror Plane (σ) ⇒ Optically Inactive', 10.8, NEG, 'middle', 700)}
    <!-- Meso Fischer -->
    <line x1="175" y1="42" x2="175" y2="132" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="135" y1="68" x2="215" y2="68" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="135" y1="106" x2="215" y2="106" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="115" y1="87" x2="240" y2="87" stroke="${ARR}" stroke-width="1.8" stroke-dasharray="4 3"/>
    ${txt(258, 91, 'σ plane', 11, ARR, 'start', 700)}
    ${txt(175, 36, 'COOH', 11, TXT, 'middle', 700)}
    ${txt(175, 147, 'COOH', 11, TXT, 'middle', 700)}
    ${txt(124, 72, 'H', 11, TXT, 'end', 600)}
    ${txt(224, 72, 'OH', 11, NEG, 'start', 700)}
    ${txt(124, 110, 'H', 11, TXT, 'end', 600)}
    ${txt(224, 110, 'OH', 11, NEG, 'start', 700)}

    <rect x="315" y="44" width="225" height="96" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(427, 68, 'Internal Compensation (Meso):', 11, NEG, 'middle', 700)}
    ${txt(427, 88, '(2R, 3S) cancel inside 1 molecule', 10.5, TXT, 'middle', 600)}
    ${txt(427, 108, '→ Single pure compound (NOT resolvable!)', 10.5, POS, 'middle', 700)}
    ${txt(427, 128, 'Racemic (±) = 1:1 external mix (resolvable)', 10.2, MUTED, 'middle', 600)}
  `),

  keto_enol_series: svgWrap(580, 155, `
    ${txt(72, 82, 'CH₃–CO–CH₃', 12, TXT, 'middle', 700)}
    ${txt(72, 122, '(I) Acetone', 10.8, MUTED, 'middle', 600)}

    ${txt(215, 82, 'CH₃COCH₂COOEt', 12, TXT, 'middle', 700)}
    ${txt(215, 122, '(II) Acetoacetic ester', 10.8, MUTED, 'middle', 600)}

    ${txt(368, 82, 'CH₃COCH₂COCH₃', 12, TXT, 'middle', 700)}
    ${txt(368, 122, '(III) Acetylacetone', 10.8, MUTED, 'middle', 600)}

    ${txt(502, 82, 'C₆H₅–OH', 12, TXT, 'middle', 700)}
    ${txt(502, 122, '(IV) Phenol (enol)', 10.8, MUTED, 'middle', 600)}
  `),

  ez_cip_alkene: svgWrap(480, 155, `
    <line x1="205" y1="82" x2="275" y2="82" stroke="${BOND}" stroke-width="2.5"/>
    <line x1="205" y1="90" x2="275" y2="90" stroke="${BOND}" stroke-width="2.5"/>
    <!-- Left C substituents -->
    <line x1="205" y1="82" x2="155" y2="48" stroke="${BOND}" stroke-width="2.1"/>
    <line x1="205" y1="90" x2="155" y2="124" stroke="${BOND}" stroke-width="2.1"/>
    ${txt(146, 46, 'Br', 13, POS, 'end', 700)}
    ${txt(146, 132, 'Cl', 13, TXT, 'end', 700)}
    <!-- Right C substituents -->
    <line x1="275" y1="82" x2="325" y2="48" stroke="${BOND}" stroke-width="2.1"/>
    <line x1="275" y1="90" x2="325" y2="124" stroke="${BOND}" stroke-width="2.1"/>
    ${txt(334, 46, 'CHO', 13, ARR, 'start', 700)}
    ${txt(334, 132, 'CH₂OH', 13, NEG, 'start', 700)}
  `),

  tartaric_fischer: svgWrap(520, 160, `
    <!-- Symmetrical 2,3-dichlorobutane / tartaric skeleton -->
    <line x1="260" y1="36" x2="260" y2="126" stroke="${BOND}" stroke-width="2.3"/>
    <line x1="215" y1="64" x2="305" y2="64" stroke="${BOND}" stroke-width="2.3"/>
    <line x1="215" y1="98" x2="305" y2="98" stroke="${BOND}" stroke-width="2.3"/>
    ${txt(260, 28, 'CH₃', 12, TXT, 'middle', 700)}
    ${txt(260, 144, 'CH₃', 12, TXT, 'middle', 700)}
    ${txt(206, 68, 'H', 12, TXT, 'end', 600)}
    ${txt(314, 68, 'Cl', 12, POS, 'start', 700)}
    ${txt(206, 102, 'H', 12, TXT, 'end', 600)}
    ${txt(314, 102, 'Cl', 12, POS, 'start', 700)}
  `),

  cumulene_allene: svgWrap(520, 155, `
    ${txt(260, 24, 'Cumulene Geometry: Even vs Odd Number of Cumulated Double Bonds', 11.2, MUTED, 'middle', 600)}
    <!-- C=C=C -->
    ${txt(260, 86, 'C  =  C  =  C', 16, TXT, 'middle', 700)}
    <line x1="205" y1="78" x2="160" y2="48" stroke="${BOND}" stroke-width="2.1"/>
    <line x1="205" y1="88" x2="160" y2="118" stroke="${BOND}" stroke-width="2.1"/>
    ${txt(150, 48, 'CH₃', 12, NEG, 'end', 700)}
    ${txt(150, 124, 'H', 12, TXT, 'end', 600)}
    <!-- Orthogonal wedge/dash on right -->
    <polygon points="315,80 362,45 368,54" fill="${ARR}"/>
    <line x1="315" y1="88" x2="362" y2="118" stroke="${MUTED}" stroke-width="2.2" stroke-dasharray="3 3"/>
    ${txt(374, 52, 'CH₃ (⊥ plane)', 11.5, ARR, 'start', 700)}
    ${txt(374, 124, 'H (⊥ plane)', 11.5, MUTED, 'start', 600)}
  `),

  // =========================================================================
  // 7. BIOMOLECULES (NCERT)
  // =========================================================================
  mc_sugar_glycosidic: svgWrap(560, 165, `
    <rect x="18" y="18" width="252" height="130" rx="8" stroke="${POS}" stroke-width="1.2"/>
    ${txt(144, 38, 'Sucrose: α-Glc(C1) — O — (C2)β-Fru', 10.6, POS, 'middle', 700)}
    ${txt(144, 76, 'BOTH anomeric carbons locked!', 11.2, TXT, 'middle', 700)}
    ${txt(144, 100, 'No free hemiacetal / hemiketal', 10.4, MUTED, 'middle', 600)}
    ${badge(144, 126, 'NON-REDUCING · No Mutarotation', POS)}

    <rect x="290" y="18" width="252" height="130" rx="8" stroke="${NEG}" stroke-width="1.2"/>
    ${txt(416, 38, 'Maltose (α-1,4) & Lactose (β-1,4)', 10.6, NEG, 'middle', 700)}
    ${txt(416, 76, 'One C-1 hemiacetal −OH is FREE', 11.2, TXT, 'middle', 700)}
    ${txt(416, 100, 'Ring opens ⇌ free −CHO in base', 10.4, MUTED, 'middle', 600)}
    ${badge(416, 126, 'REDUCING · Mutarotates', NEG)}
  `),

  mc_glucose_reactions: svgWrap(580, 165, `
    ${badge(275, 84, 'D-Glucose (C₆H₁₂O₆)', TXT)}
    <!-- Left: HI, heat -->
    <line x1="198" y1="84" x2="128" y2="84" stroke="${ARR}" stroke-width="2" marker-end="url(#arr-flow)"/>
    ${txt(163, 72, 'HI, Δ', 11, ARR, 'middle', 700)}
    ${txt(68, 82, 'n-Hexane', 12, NEG, 'middle', 700)}
    ${txt(68, 99, '(Straight 6-C)', 10, MUTED, 'middle', 600)}

    <!-- Top Right: Br2/H2O -->
    <line x1="345" y1="70" x2="398" y2="45" stroke="${NEG}" stroke-width="2" marker-end="url(#arr-neg)"/>
    ${txt(364, 45, 'Br₂ / H₂O', 10.5, NEG, 'middle', 700)}
    ${txt(478, 44, 'Gluconic acid (C1 −COOH)', 10.5, NEG, 'middle', 700)}

    <!-- Bottom Right: conc. HNO3 -->
    <line x1="345" y1="98" x2="398" y2="124" stroke="${POS}" stroke-width="2" marker-end="url(#arr-pos)"/>
    ${txt(364, 126, 'conc. HNO₃', 10.5, POS, 'middle', 700)}
    ${txt(478, 128, 'Saccharic acid (C1,C6 diacid)', 10.5, POS, 'middle', 700)}

    <!-- Bottom Note -->
    ${txt(290, 152, 'Cyclic Pyranose Trap: Fails Schiff test, NaHSO₃ addition & 2,4-DNP!', 10.2, MUTED, 'middle', 600)}
  `),

  disaccharide_comparison: svgWrap(540, 145, `
    <rect x="24" y="42" width="150" height="70" rx="8" stroke="${BOND}" stroke-width="1.2"/>
    ${txt(99, 72, 'Sucrose', 13, TXT, 'middle', 700)}
    ${txt(99, 94, 'C1(Glc)–O–C2(Fru)', 10.5, MUTED, 'middle', 600)}

    <rect x="195" y="42" width="150" height="70" rx="8" stroke="${BOND}" stroke-width="1.2"/>
    ${txt(270, 72, 'Maltose', 13, TXT, 'middle', 700)}
    ${txt(270, 94, 'C1(α-Glc)–O–C4(Glc)', 10.5, MUTED, 'middle', 600)}

    <rect x="366" y="42" width="150" height="70" rx="8" stroke="${BOND}" stroke-width="1.2"/>
    ${txt(441, 72, 'Lactose', 13, TXT, 'middle', 700)}
    ${txt(441, 94, 'C1(β-Gal)–O–C4(Glc)', 10.5, MUTED, 'middle', 600)}
  `),

  glucose_reagent_map: svgWrap(520, 150, `
    ${badge(120, 78, 'D-Glucose', TXT)}
    <line x1="185" y1="62" x2="295" y2="42" stroke="${BOND}" stroke-width="1.8" marker-end="url(#arr-bond)"/>
    ${txt(240, 42, 'Br₂ / H₂O', 11, ARR, 'middle', 700)}
    ${txt(385, 44, 'Product (X)', 12, TXT, 'middle', 700)}

    <line x1="185" y1="94" x2="295" y2="114" stroke="${BOND}" stroke-width="1.8" marker-end="url(#arr-bond)"/>
    ${txt(240, 118, 'conc. HNO₃', 11, POS, 'middle', 700)}
    ${txt(385, 118, 'Product (Y)', 12, TXT, 'middle', 700)}
  `),

  fischer_dl_glyceraldehyde: svgWrap(520, 160, `
    <!-- D-(+)-Glyceraldehyde -->
    <line x1="150" y1="42" x2="150" y2="122" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="112" y1="82" x2="188" y2="82" stroke="${BOND}" stroke-width="2.2"/>
    ${txt(150, 34, 'CHO', 11.5, TXT, 'middle', 700)}
    ${txt(150, 138, 'CH₂OH', 11.5, TXT, 'middle', 700)}
    ${txt(103, 86, 'H', 11.5, TXT, 'end', 600)}
    ${txt(196, 86, 'OH (Right → D)', 11.5, NEG, 'start', 700)}

    <!-- Hexose bottom chiral center C-5 -->
    <line x1="380" y1="36" x2="380" y2="124" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="342" y1="100" x2="418" y2="100" stroke="${BOND}" stroke-width="2.2"/>
    ${txt(380, 28, 'CH₂OH–C=O', 11.5, TXT, 'middle', 700)}
    ${txt(380, 66, '(C3, C4)', 10.5, MUTED, 'middle', 600)}
    ${txt(334, 104, 'H', 11.5, TXT, 'end', 600)}
    ${txt(426, 104, 'OH (C-5)', 11.5, ARR, 'start', 700)}
    ${txt(380, 140, 'CH₂OH', 11.5, TXT, 'middle', 700)}
  `),

  dna_rna_basepair: svgWrap(540, 150, `
    <rect x="28" y="34" width="225" height="88" rx="8" stroke="${NEG}" stroke-width="1.2"/>
    ${txt(140, 62, 'DNA: 2-Deoxy-D-ribose', 12, NEG, 'middle', 700)}
    ${txt(140, 86, 'Bases: A, G, C, Thymine (T)', 11, TXT, 'middle', 600)}
    ${txt(140, 108, 'A = T (2 H-bonds) · G ≡ C (3 H-bonds)', 10.2, MUTED, 'middle', 600)}

    <rect x="287" y="34" width="225" height="88" rx="8" stroke="${ARR}" stroke-width="1.2"/>
    ${txt(400, 62, 'RNA: D-Ribose (C2′–OH present)', 12, ARR, 'middle', 700)}
    ${txt(400, 86, 'Bases: A, G, C, Uracil (U)', 11, TXT, 'middle', 600)}
    ${txt(400, 108, 'Replaces 5-methyluracil (T) with U', 10.2, MUTED, 'middle', 600)}
  `),

  // =========================================================================
  // 8. PURIFICATION & POC BASICS
  // =========================================================================
  mc_lassaigne_sfe: svgWrap(580, 165, `
    ${badge(86, 82, 'Na + Org (Δ)', ARR)}
    <line x1="146" y1="68" x2="210" y2="44" stroke="${NEG}" stroke-width="1.8" marker-end="url(#arr-neg)"/>
    ${txt(388, 46, 'NaCN + Fe²⁺/Fe³⁺ → Fe₄[Fe(CN)₆]₃ (Prussian Blue)', 10.4, NEG, 'middle', 700)}

    <line x1="146" y1="82" x2="210" y2="82" stroke="${POS}" stroke-width="1.8" marker-end="url(#arr-pos)"/>
    ${txt(388, 86, 'N + S together → NaSCN + Fe³⁺ → [Fe(SCN)]²⁺ (Blood Red)', 10.4, POS, 'middle', 700)}

    <line x1="146" y1="96" x2="210" y2="122" stroke="${ARR}" stroke-width="1.8" marker-end="url(#arr-flow)"/>
    ${txt(388, 124, 'Halogens: Boil SFE + conc. HNO₃ (expels HCN/H₂S) → AgX↓', 10.3, TXT, 'middle', 600)}
    ${txt(290, 152, 'Trap: Hydrazine (NH₂NH₂) & NH₂OH lack Carbon ⇒ No CN⁻ ⇒ Lassaigne (−)!', 10, POS, 'middle', 700)}
  `),

  mc_kjeldahl_steam: svgWrap(560, 165, `
    <rect x="18" y="18" width="254" height="130" rx="8" stroke="${POS}" stroke-width="1.2"/>
    ${txt(145, 38, 'Kjeldahl Method FAILS For:', 11, POS, 'middle', 700)}
    ${txt(145, 66, '1. Nitro groups (−NO₂)', 11, TXT, 'middle', 600)}
    ${txt(145, 88, '2. Azo / Diazo (−N=N−)', 11, TXT, 'middle', 600)}
    ${txt(145, 110, '3. Ring Nitrogen (Pyridine, Quinoline)', 10.6, TXT, 'middle', 600)}
    ${txt(145, 134, '(Do not convert to (NH₄)₂SO₄)', 9.8, MUTED, 'middle', 600)}

    <rect x="288" y="18" width="254" height="130" rx="8" stroke="${NEG}" stroke-width="1.2"/>
    ${txt(415, 38, 'Steam Distillation: o-Nitrophenol', 11, NEG, 'middle', 700)}
    ${txt(415, 68, 'o-Nitrophenol: Intramolecular H-bond', 10.4, TXT, 'middle', 600)}
    ${txt(415, 88, '→ Monomeric & Steam-Volatile (✓)', 10.6, NEG, 'middle', 700)}
    ${txt(415, 114, 'p-Nitrophenol: Intermolecular H-bonds', 10.4, TXT, 'middle', 600)}
    ${txt(415, 134, '→ Associated & Non-Volatile', 10, MUTED, 'middle', 600)}
  `),

  kjeldahl_substrates: svgWrap(580, 160, `
    ${benzeneSvg(76, 86, 23, true)}
    ${subBond(76, 86, 23, 0, 12).line}
    ${txt(76, 44, 'NH₂', 11, NEG, 'middle', 700)}
    ${txt(76, 142, '(I) Aniline', 10.8, MUTED, 'middle', 600)}

    ${benzeneSvg(218, 86, 23, true)}
    ${subBond(218, 86, 23, 0, 12).line}
    ${txt(218, 44, 'NO₂', 11, POS, 'middle', 700)}
    ${txt(218, 142, '(II) Nitrobenzene', 10.8, MUTED, 'middle', 600)}

    ${txt(365, 88, 'Ph–N=N–Ph', 12.5, POS, 'middle', 700)}
    ${txt(365, 142, '(III) Azobenzene', 10.8, MUTED, 'middle', 600)}

    ${benzeneSvg(504, 84, 23, true)}
    ${txt(504, 114, 'N', 11.5, POS, 'middle', 700)}
    ${txt(504, 142, '(IV) Pyridine', 10.8, MUTED, 'middle', 600)}
  `),

  lassaigne_substrates: svgWrap(540, 145, `
    ${txt(95, 76, 'H₂N–NH₂', 13.5, TXT, 'middle', 700)}
    ${txt(95, 114, '(I) Hydrazine', 11, MUTED, 'middle', 600)}

    ${txt(270, 76, 'H₂N–C(=S)–NH₂', 13.5, TXT, 'middle', 700)}
    ${txt(270, 114, '(II) Thiourea', 11, MUTED, 'middle', 600)}

    ${txt(445, 76, 'H₂N–C(=O)–NH₂', 13.5, TXT, 'middle', 700)}
    ${txt(445, 114, '(III) Urea', 11, MUTED, 'middle', 600)}
  `),

  steam_distill_phenols: svgWrap(520, 155, `
    ${benzeneSvg(155, 86, 25, true)}
    ${subBond(155, 86, 25, 0, 13).line}
    ${subBond(155, 86, 25, 1, 13).line}
    ${txt(155, 42, 'O–H', 11, NEG, 'middle', 700)}
    ${txt(202, 68, 'NO₂', 11, POS, 'start', 700)}
    <line x1="172" y1="42" x2="202" y2="57" stroke="${ARR}" stroke-width="1.8" stroke-dasharray="3 2"/>
    ${txt(155, 142, 'o-Nitrophenol', 11, MUTED, 'middle', 700)}

    ${benzeneSvg(375, 86, 25, true)}
    ${subBond(375, 86, 25, 0, 13).line}
    ${subBond(375, 86, 25, 3, 13).line}
    ${txt(375, 42, 'OH', 11, NEG, 'middle', 700)}
    ${txt(375, 134, 'NO₂', 11, POS, 'middle', 700)}
    ${txt(375, 150, 'p-Nitrophenol', 11, MUTED, 'middle', 700)}
  `),

  // =========================================================================
  // 9. PHASE 2: REACTION ENGINE & DISCRIMINATOR SVGS
  // =========================================================================
  mc_alkene_hbr_peroxide: svgWrap(560, 165, `
    ${badge(100, 84, 'R–CH=CH₂', TXT)}
    <!-- Ionic Markovnikov -->
    <line x1="162" y1="70" x2="250" y2="44" stroke="${POS}" stroke-width="2" marker-end="url(#arr-pos)"/>
    ${txt(202, 43, 'HBr (dark)', 10.8, POS, 'middle', 700)}
    ${txt(400, 42, 'Ionic R–CH⁺–CH₃ (shifts!) → 2-Bromo', 10.6, TXT, 'middle', 700)}

    <!-- Radical Anti-Markovnikov -->
    <line x1="162" y1="98" x2="250" y2="122" stroke="${NEG}" stroke-width="2" marker-end="url(#arr-neg)"/>
    ${txt(202, 126, 'HBr / R₂O₂', 10.8, NEG, 'middle', 700)}
    ${txt(400, 122, 'Radical Br• via R–CH•–CH₂Br → 1-Bromo', 10.6, NEG, 'middle', 700)}

    ${txt(280, 153, 'Trap: Peroxide works ONLY with HBr! HCl/R₂O₂ & HI/R₂O₂ still give Markovnikov!', 10, ARR, 'middle', 700)}
  `),

  alkene_hbr_substrates: svgWrap(540, 150, `
    <!-- 3-methylbut-1-ene -->
    <polyline points="80,96 125,70 170,96 215,70" stroke="${BOND}" stroke-width="2.3"/>
    <line x1="125" y1="70" x2="125" y2="38" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="172" y1="88" x2="212" y2="63" stroke="${BOND}" stroke-width="2.1"/>
    ${txt(125, 29, 'CH₃', 11.5, TXT, 'middle', 700)}
    ${txt(150, 130, '(CH₃)₂CH–CH=CH₂', 11.5, MUTED, 'middle', 700)}

    <line x1="255" y1="78" x2="345" y2="78" stroke="${ARR}" stroke-width="2.2" marker-end="url(#arr-flow)"/>
    ${txt(300, 65, 'HX / Cond.', 11.5, ARR, 'middle', 700)}
    ${txt(430, 82, 'Major Product ?', 13, TXT, 'middle', 700)}
  `),

  alkyne_stereored: svgWrap(540, 155, `
    ${txt(105, 84, 'CH₃–C≡C–CH₃', 14, TXT, 'middle', 700)}
    <line x1="185" y1="72" x2="285" y2="45" stroke="${NEG}" stroke-width="2" marker-end="url(#arr-neg)"/>
    ${txt(232, 43, 'H₂ / Lindlar', 10.8, NEG, 'middle', 700)}
    ${txt(410, 48, 'Path A (Syn on Pd surface)', 11.5, NEG, 'middle', 700)}

    <line x1="185" y1="94" x2="285" y2="120" stroke="${ARR}" stroke-width="2" marker-end="url(#arr-flow)"/>
    ${txt(232, 125, 'Na / liq. NH₃', 10.8, ARR, 'middle', 700)}
    ${txt(410, 122, 'Path B (Radical anion trans)', 11.5, ARR, 'middle', 700)}
  `),

  mc_sn2_e2_ambident: svgWrap(560, 165, `
    <rect x="16" y="18" width="256" height="130" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(144, 38, 'aq. KOH vs alc. KOH / Δ on 2° R–X', 10.6, NEG, 'middle', 700)}
    ${txt(144, 72, 'aq. KOH → Solvated OH⁻ (Nucleophile)', 10.2, TXT, 'middle', 600)}
    ${txt(144, 90, '⇒ Substitution → Alcohol (R–OH)', 10.6, NEG, 'middle', 700)}
    ${txt(144, 116, 'alc. KOH, Δ → Strong RO⁻ Base (E2)', 10.2, TXT, 'middle', 600)}
    ${txt(144, 134, '⇒ Elimination → Saytzeff Alkene', 10.6, ARR, 'middle', 700)}

    <rect x="288" y="18" width="256" height="130" rx="8" stroke="${MUTED}" stroke-width="1"/>
    ${txt(416, 38, 'Ambident Cyanide: KCN vs AgCN', 10.6, POS, 'middle', 700)}
    ${txt(416, 72, 'K⁺ ⁻C≡N: (Ionic) → C–C beats C–N', 10.2, TXT, 'middle', 600)}
    ${txt(416, 90, '⇒ Alkyl Cyanide / Nitrile (R–CN)', 10.6, NEG, 'middle', 700)}
    ${txt(416, 116, 'Ag–C≡N: (Covalent Ag–C blocks C)', 10.2, TXT, 'middle', 600)}
    ${txt(416, 134, '⇒ N-attack Isocyanide (R–N⁺≡C⁻)', 10.6, POS, 'middle', 700)}
  `),

  haloalkane_koh_kcn: svgWrap(540, 150, `
    <polyline points="75,98 120,72 165,98 210,72" stroke="${BOND}" stroke-width="2.3"/>
    <line x1="120" y1="72" x2="120" y2="40" stroke="${BOND}" stroke-width="2.2"/>
    ${txt(120, 31, 'Br', 12.5, POS, 'middle', 700)}
    ${txt(142, 130, '2-Bromobutane (2° R–Br)', 11, MUTED, 'middle', 600)}

    <line x1="255" y1="78" x2="345" y2="78" stroke="${ARR}" stroke-width="2.2" marker-end="url(#arr-flow)"/>
    ${txt(300, 64, 'Reagent ?', 11.5, ARR, 'middle', 700)}
    ${txt(435, 82, 'Major Product ?', 13, TXT, 'middle', 700)}
  `),

  mc_ether_hi_cleavage: svgWrap(560, 165, `
    <rect x="16" y="18" width="256" height="130" rx="8" stroke="${POS}" stroke-width="1.2"/>
    ${txt(144, 38, '3° / Benzylic Ether + HI → SN1 Path!', 10.5, POS, 'middle', 700)}
    ${txt(144, 74, 't-Bu–O⁺(H)–Me → (CH₃)₃C⁺ + CH₃OH', 10.2, TXT, 'middle', 600)}
    ${txt(144, 108, 'I⁻ traps stable 3° carbocation:', 10.2, MUTED, 'middle', 600)}
    ${txt(144, 130, '⇒ (CH₃)₃C–I  +  CH₃OH (✓)', 11, POS, 'middle', 700)}

    <rect x="288" y="18" width="256" height="130" rx="8" stroke="${NEG}" stroke-width="1.2"/>
    ${txt(416, 38, 'Anisole (Ph–O–CH₃) + HI → Methyl SN2', 10.4, NEG, 'middle', 700)}
    ${txt(416, 74, 'sp² Ph–O has partial double bond', 10.2, TXT, 'middle', 600)}
    ${txt(416, 108, 'I⁻ attacks unhindered methyl C:', 10.2, MUTED, 'middle', 600)}
    ${txt(416, 130, '⇒ Ph–OH + CH₃–I (NEVER Ph–I!)', 10.8, NEG, 'middle', 700)}
  `),

  ether_phenol_reagents: svgWrap(560, 155, `
    ${txt(115, 78, '(CH₃)₃C–O–CH₃', 13, TXT, 'middle', 700)}
    ${txt(115, 118, '(I) tert-Butyl methyl ether', 10.5, MUTED, 'middle', 600)}

    ${benzeneSvg(295, 82, 23, true)}
    ${subBond(295, 82, 23, 0, 12).line}
    ${txt(295, 41, 'OCH₃', 11, NEG, 'middle', 700)}
    ${txt(295, 136, '(II) Anisole', 10.5, MUTED, 'middle', 600)}

    ${benzeneSvg(455, 82, 23, true)}
    ${subBond(455, 82, 23, 0, 12).line}
    ${txt(455, 41, 'OH', 11, NEG, 'middle', 700)}
    ${txt(455, 136, '(III) Phenol', 10.5, MUTED, 'middle', 600)}
  `),

  mc_hydride_carbonyl_tests: svgWrap(560, 165, `
    <rect x="16" y="18" width="256" height="130" rx="8" stroke="${NEG}" stroke-width="1.2"/>
    ${txt(144, 38, 'NaBH₄ vs LiAlH₄ Chemoselectivity', 10.5, NEG, 'middle', 700)}
    ${txt(144, 68, 'NaBH₄ reduces: −CHO, >C=O, −COCl', 10.2, NEG, 'middle', 700)}
    ${txt(144, 92, 'NaBH₄ SPARES: −COOR, −COOH, −NO₂', 10.2, TXT, 'middle', 600)}
    ${txt(144, 122, 'LiAlH₄ reduces esters, acids & amides', 10.2, ARR, 'middle', 700)}

    <rect x="288" y="18" width="256" height="130" rx="8" stroke="${POS}" stroke-width="1.2"/>
    ${txt(416, 38, 'Aromatic Aldehyde & Iodoform Traps', 10.5, POS, 'middle', 700)}
    ${txt(416, 68, 'Ph–CHO: Tollens (+) Silver Mirror', 10.2, NEG, 'middle', 700)}
    ${txt(416, 92, 'Ph–CHO: Fehling Cu²⁺ (−) FAILS!', 10.2, POS, 'middle', 700)}
    ${txt(416, 122, 'I₂/NaOH (+): CH₃CO– or CH₃CH(OH)–', 10.2, ARR, 'middle', 700)}
  `),

  ketoester_benzaldehyde: svgWrap(560, 155, `
    <!-- Keto-ester -->
    <polyline points="55,102 95,78 135,102 175,78 215,102 255,78" stroke="${BOND}" stroke-width="2.2"/>
    <line x1="92" y1="78" x2="92" y2="50" stroke="${BOND}" stroke-width="2"/>
    <line x1="98" y1="78" x2="98" y2="50" stroke="${BOND}" stroke-width="2"/>
    ${txt(95, 42, 'O', 11.5, POS, 'middle', 700)}
    <line x1="212" y1="102" x2="212" y2="128" stroke="${BOND}" stroke-width="2"/>
    <line x1="218" y1="102" x2="218" y2="128" stroke="${BOND}" stroke-width="2"/>
    ${txt(215, 142, 'O', 11.5, POS, 'middle', 700)}
    ${txt(263, 80, 'OEt', 11.5, NEG, 'start', 700)}
    ${txt(155, 148, 'Keto-ester substrate', 10.5, MUTED, 'middle', 600)}

    <!-- Benzaldehyde -->
    ${benzeneSvg(435, 86, 25, true)}
    ${subBond(435, 86, 25, 0, 13).line}
    ${txt(435, 42, 'CH=O', 12, ARR, 'middle', 700)}
    ${txt(435, 148, 'Benzaldehyde (Ar–CHO)', 10.5, MUTED, 'middle', 600)}
  `),

  mc_amine_tests: svgWrap(560, 165, `
    <rect x="16" y="18" width="256" height="130" rx="8" stroke="${NEG}" stroke-width="1.2"/>
    ${txt(144, 38, 'Carbylamine (CHCl₃ + alc. KOH, Δ)', 10.5, NEG, 'middle', 700)}
    ${txt(144, 70, 'Positive ONLY for 1° R–NH₂ & Ar–NH₂', 10.2, TXT, 'middle', 700)}
    ${txt(144, 96, 'Forms foul Isocyanide (R–N⁺≡C⁻)', 10.2, NEG, 'middle', 600)}
    ${txt(144, 124, '2° & 3° Amines give NEGATIVE test', 10.1, POS, 'middle', 600)}

    <rect x="288" y="18" width="256" height="130" rx="8" stroke="${POS}" stroke-width="1.2"/>
    ${txt(416, 38, 'Gabriel Phthalimide Limit', 10.5, POS, 'middle', 700)}
    ${txt(416, 70, 'Phthalimide⁻ + R–X (SN2) → 1° R–NH₂', 10.1, TXT, 'middle', 600)}
    ${txt(416, 98, 'FAILS for Aniline (Ar–NH₂):', 10.5, POS, 'middle', 700)}
    ${txt(416, 122, 'sp² Ar–X refuses SN2 displacement!', 10.1, MUTED, 'middle', 600)}
  `),

  amine_reagent_substrates: svgWrap(560, 155, `
    ${benzeneSvg(95, 84, 24, true)}
    ${subBond(95, 84, 24, 0, 13).line}
    ${txt(95, 42, 'NH₂', 11.5, NEG, 'middle', 700)}
    ${txt(95, 140, '(I) Aniline (1° Ar)', 10.5, MUTED, 'middle', 600)}

    ${benzeneSvg(275, 84, 24, true)}
    ${subBond(275, 84, 24, 0, 13).line}
    ${txt(275, 42, 'NH–CH₃', 11.5, ARR, 'middle', 700)}
    ${txt(275, 140, '(II) N-Methylaniline (2°)', 10.5, MUTED, 'middle', 600)}

    ${txt(455, 84, 'CH₃CH₂–NH₂', 13.5, NEG, 'middle', 700)}
    ${txt(455, 140, '(III) Ethanamine (1° R)', 10.5, MUTED, 'middle', 600)}
  `),

  mc_cannizzaro_reimer: svgWrap(560, 165, `
    <rect x="16" y="18" width="256" height="130" rx="8" stroke="${NEG}" stroke-width="1.2"/>
    ${txt(144, 38, 'Cross-Cannizzaro (No α-H + OH⁻)', 10.5, NEG, 'middle', 700)}
    ${txt(144, 68, 'Ph–CHO + HCHO + conc. NaOH:', 10.5, TXT, 'middle', 700)}
    ${txt(144, 94, 'OH⁻ attacks tiny δ+ HCHO first!', 10.2, MUTED, 'middle', 600)}
    ${txt(144, 122, '⇒ HCOONa (ox) + PhCH₂OH (red)', 10.3, NEG, 'middle', 700)}

    <rect x="288" y="18" width="256" height="130" rx="8" stroke="${ARR}" stroke-width="1.2"/>
    ${txt(416, 38, 'Reimer-Tiemann & Hoffmann', 10.5, ARR, 'middle', 700)}
    ${txt(416, 68, 'Reimer-Tiemann E⁺: Singlet :CCl₂ (6e⁻)', 10.1, POS, 'middle', 700)}
    ${txt(416, 94, '⇒ Salicylaldehyde (ortho H-bond)', 10.2, TXT, 'middle', 600)}
    ${txt(416, 122, 'R*CONH₂ + Br₂/OH⁻ → R*NH₂ (retention!)', 10, NEG, 'middle', 700)}
  `),

  named_rxn_substrates: svgWrap(560, 150, `
    ${txt(145, 78, 'Ph–CHO  +  H–CHO', 13.5, TXT, 'middle', 700)}
    <line x1="238" y1="74" x2="328" y2="74" stroke="${ARR}" stroke-width="2.2" marker-end="url(#arr-flow)"/>
    ${txt(283, 58, '50% NaOH', 11, ARR, 'middle', 700)}
    ${txt(438, 78, 'Products (A) + (B) ?', 13, NEG, 'middle', 700)}
    ${txt(280, 126, 'Aldehydes lacking α-hydrogens undergo base-induced disproportionation (hydride transfer)', 10.5, MUTED, 'middle', 600)}
  `)
};
