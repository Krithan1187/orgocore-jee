export const MODULES = [
  // =========================================================================
  // PHASE 1: FOUNDATION SPRINT — GOC SEQUENTIAL MASTERY SPINE (GOC 0 -> GOC 4)
  // =========================================================================
  {
    id: 'p1-goc-zero',
    phase: 1,
    name: 'GOC 0: Organic Language & Orbitals',
    shortCode: 'GOC 0',
    group: 'goc_spine',
    isGocSpine: true,
    spineOrder: 1,
    prerequisiteId: null,
    ncertTag: 'Zero-to-Hero Root · Start Here at 0%',
    summary: 'Bond-line skeletons, implicit H, sp³/sp²/sp geometry, σ vs π bonds, δ+/δ− polarity, conjugation, positions, and curved arrows.'
  },
  {
    id: 'p1-goc-elec',
    phase: 1,
    name: 'GOC: Electronic Effects',
    shortCode: 'GOC 1',
    group: 'goc_spine',
    isGocSpine: true,
    spineOrder: 2,
    prerequisiteId: 'p1-goc-zero',
    ncertTag: 'GOC Spine Gate 1 · Requires ≥80% in GOC 0',
    summary: 'Inductive (±I) decay, Resonance (±M), Halogen 2p–3p paradox, α-H Hyperconjugation, |ΔH_hydrog|, SIR, and GOC priority hierarchy.'
  },
  {
    id: 'p1-goc-inter',
    phase: 1,
    name: 'GOC: Intermediate Stability',
    shortCode: 'GOC 2',
    group: 'goc_spine',
    isGocSpine: true,
    spineOrder: 3,
    prerequisiteId: 'p1-goc-elec',
    ncertTag: 'GOC Spine Gate 2 · Requires ≥80% in GOC 1',
    summary: 'Carbocations (octet back-bonding, Bredt bridgehead), carbanions (3d-orbital & %s), and radical C–H BDE.'
  },
  {
    id: 'p1-goc-acid',
    phase: 1,
    name: 'GOC: Acidity & Basicity',
    shortCode: 'GOC 3',
    group: 'goc_spine',
    isGocSpine: true,
    spineOrder: 4,
    prerequisiteId: 'p1-goc-inter',
    ncertTag: 'GOC Spine Gate 3 · Requires ≥80% in GOC 2',
    summary: 'Conjugate-base charge dispersion, ortho-effect, aqueous vs gas-phase amines, and NaHCO3 effervescence.'
  },
  {
    id: 'p1-goc-arom',
    phase: 1,
    name: 'GOC: Aromaticity',
    shortCode: 'GOC 4',
    group: 'goc_spine',
    isGocSpine: true,
    spineOrder: 5,
    prerequisiteId: 'p1-goc-acid',
    ncertTag: 'GOC Spine Gate 4 · Requires ≥80% in GOC 3',
    summary: 'Hückel (4n+2)π vs 4nπ anti-aromatic vs non-planar COT, heterocycle lone-pair orbitals, and quasi-aromatics.'
  },

  // =========================================================================
  // PHASE 1: HIGH-ROI INDEPENDENT NCERT CHAPTERS
  // =========================================================================
  {
    id: 'p1-iupac',
    phase: 1,
    name: 'IUPAC Nomenclature',
    shortCode: 'P1.6',
    group: 'foundation_parallel',
    isGocSpine: false,
    prerequisiteId: null,
    ncertTag: 'Class 11 NCERT Ch. 8 · 1–2 Qs/Shift',
    summary: 'Principal functional group hierarchy, ene-yne locant tie-breakers, and alicyclic suffixes.'
  },
  {
    id: 'p1-isom',
    phase: 1,
    name: 'Basic Isomerism',
    shortCode: 'P1.7',
    group: 'foundation_parallel',
    isGocSpine: false,
    prerequisiteId: null,
    ncertTag: 'Stereochemistry & Tautomerism · High-ROI',
    summary: 'Keto-enol H-bond stabilization, CIP E/Z & R/S priority, meso internal compensation, and chiral allenes.'
  },
  {
    id: 'p1-bio',
    phase: 1,
    name: 'Biomolecules (NCERT)',
    shortCode: 'P1.8',
    group: 'foundation_parallel',
    isGocSpine: false,
    prerequisiteId: null,
    ncertTag: 'Class 12 NCERT Ch. 10 · Direct Scoring',
    summary: 'Reducing vs non-reducing glycosidic linkages, D-glucose diagnostic reactions, D/L notation, and DNA/RNA bases.'
  },
  {
    id: 'p1-poc',
    phase: 1,
    name: 'Purification & POC Basics',
    shortCode: 'P1.9',
    group: 'foundation_parallel',
    isGocSpine: false,
    prerequisiteId: null,
    ncertTag: 'Practical Organic Chemistry · Guaranteed 1 Q',
    summary: 'Lassaigne sodium fusion traps, Kjeldahl vs Dumas scope, Carius estimation, and steam distillation.'
  },

  // =========================================================================
  // PHASE 2: REACTION ENGINE (Unlockable / Previewable)
  // =========================================================================
  {
    id: 'p2-hydro',
    phase: 2,
    name: 'Hydrocarbons',
    shortCode: 'P2.1',
    group: 'reaction_engine',
    isGocSpine: false,
    prerequisiteId: 'p1-goc-arom',
    ncertTag: 'Alkanes, Alkenes, Alkynes & Arenes',
    summary: 'Markovnikov carbocation shifts vs Kharasch HBr/peroxide radical addition, Lindlar cis vs Birch trans.'
  },
  {
    id: 'p2-halo',
    phase: 2,
    name: 'Haloalkanes & Haloarenes',
    shortCode: 'P2.2',
    group: 'reaction_engine',
    isGocSpine: false,
    prerequisiteId: 'p1-goc-arom',
    ncertTag: 'SN1 / SN2 / E2 & Ambident Nucleophiles',
    summary: 'aq. KOH substitution vs alc. KOH E2 elimination, KCN vs AgCN orbital attack, and sp2 C–X inertness.'
  },
  {
    id: 'p2-alc',
    phase: 2,
    name: 'Alcohols, Phenols & Ethers',
    shortCode: 'P2.3',
    group: 'reaction_engine',
    isGocSpine: false,
    prerequisiteId: 'p1-goc-arom',
    ncertTag: 'HI Cleavage & Phenol Electrophilic Attack',
    summary: 'SN1 vs SN2 HI cleavage in t-butyl & aryl ethers, Br2/H2O vs Br2/CS2 on phenol, and selective oxidations.'
  },
  {
    id: 'p2-carb',
    phase: 2,
    name: 'Aldehydes, Ketones & Carboxylic Acids',
    shortCode: 'P2.4',
    group: 'reaction_engine',
    isGocSpine: false,
    prerequisiteId: 'p1-goc-arom',
    ncertTag: 'Chemoselective Hydrides & Carbonyl Tests',
    summary: 'NaBH4 vs LiAlH4 functional selectivity, Tollens vs Fehling aromatic aldehyde trap, and Iodoform rule.'
  },
  {
    id: 'p2-amine',
    phase: 2,
    name: 'Amines',
    shortCode: 'P2.5',
    group: 'reaction_engine',
    isGocSpine: false,
    prerequisiteId: 'p1-goc-arom',
    ncertTag: 'Carbylamine, Hinsberg & Diazonium Salt Chemistry',
    summary: '1°-only Carbylamine test, Gabriel phthalimide aryl failure, Hinsberg alkali solubility, and Sandmeyer.'
  },
  {
    id: 'p2-named',
    phase: 2,
    name: 'Named Reactions',
    shortCode: 'P2.6',
    group: 'reaction_engine',
    isGocSpine: false,
    prerequisiteId: 'p1-goc-arom',
    ncertTag: 'High-Frequency JEE Main Mechanisms',
    summary: 'Cross-Cannizzaro HCHO oxidation rule, Reimer-Tiemann :CCl2 singlet carbene, and Hoffmann Bromamide.'
  }
];

export const MODULE_BY_ID = Object.fromEntries(MODULES.map((m) => [m.id, m]));
export const MODULE_BY_NAME = Object.fromEntries(MODULES.map((m) => [m.name, m]));
