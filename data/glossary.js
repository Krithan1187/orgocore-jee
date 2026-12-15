/* ==========================================================================
   OrgoCore JEE — Stage A: Inline Tap-to-Decode Chemistry Glossary
   Plain-English definitions + concrete molecular examples for 0%-to-JEE
   Representational Competence.
   ========================================================================== */

export const GLOSSARY_TERMS = [
  {
    id: 'sigma-bond',
    term: 'σ bond (Sigma Bond)',
    category: 'Bonding & Orbitals',
    definition: 'A strong single covalent bond formed by direct head-on overlap of two atomic orbitals along the axis connecting two nuclei. Its electrons are tightly held and allow free rotation.',
    example: 'Every C–C and C–H single bond in ethane (CH₃–CH₃) is a σ bond (7 σ bonds total).',
    aliases: ['σ bonds', 'σ bond', 'σ-bonds', 'σ-bond', 'sigma bonds', 'sigma bond', 'σ-electrons']
  },
  {
    id: 'pi-bond',
    term: 'π bond (Pi Bond)',
    category: 'Bonding & Orbitals',
    definition: 'A weaker, reactive bond formed by sideways overlap of two parallel unhybridized p-orbitals above and below the σ-bond axis. Because π electrons sit exposed outside the axis, they easily flow toward positive targets and lock rotation.',
    example: 'A double bond (C=C in ethene) = 1 σ + 1 π bond; a triple bond (C≡C in ethyne) = 1 σ + 2 π bonds.',
    aliases: ['π bonds', 'π bond', 'π-bonds', 'π-bond', 'pi bonds', 'pi bond', 'π-electrons', 'π electrons', 'π-cloud']
  },
  {
    id: 'sp3',
    term: 'sp³ Hybridization',
    category: 'Bonding & Orbitals',
    definition: 'Carbon mixes one 2s and three 2p orbitals into four equal orbitals (25% s-character) pointing to the corners of a 3D tetrahedron (109.5° bond angle). Occurs when an atom has 4 σ-domains and zero π bonds.',
    example: 'Every carbon in methane (CH₄) and ethane (CH₃–CH₃), plus the carbanion CH₃⁻ (3 σ bonds + 1 lone pair = 4 domains).',
    aliases: ['sp³-hybridized', 'sp3-hybridized', 'sp³', 'sp3']
  },
  {
    id: 'sp2',
    term: 'sp² Hybridization',
    category: 'Bonding & Orbitals',
    definition: 'Carbon mixes one 2s and two 2p orbitals into three flat trigonal-planar orbitals (33.3% s-character, 120° angle), leaving one unhybridized perpendicular p-orbital free to form a π bond or hold a positive charge.',
    example: 'Both carbons in ethene (H₂C=CH₂), every carbon in benzene, and the flat positively charged carbon in CH₃⁺.',
    aliases: ['sp²-hybridized', 'sp2-hybridized', 'sp²', 'sp2']
  },
  {
    id: 'sp',
    term: 'sp Hybridization',
    category: 'Bonding & Orbitals',
    definition: 'Carbon mixes one 2s and one 2p orbital into two straight-line orbitals (50% s-character, 180° linear geometry), leaving two perpendicular p-orbitals to form two π bonds. High 50% s-character pulls electrons close to the nucleus.',
    example: 'Both carbons in ethyne (HC≡CH), the nitrile carbon in –C≡N, and the central carbon of allene (H₂C=C=CH₂).',
    aliases: ['sp-hybridized', 'sp hybridized', 'sp carbon', 'sp-carbon', 'sp orbital', 'sp']
  },
  {
    id: 'lone-pair',
    term: 'Lone Pair (Non-Bonding Pair)',
    category: 'Bonding & Orbitals',
    definition: 'A pair of valence electrons sitting on a single atom (usually N, O, S, or a halogen) rather than being shared in a bond. Lone pairs act as ready-made electron sources (nucleophiles, bases, or +M resonance donors).',
    example: 'Nitrogen in NH₃ has 1 lone pair (:NH₃); Oxygen in H₂O or CH₃OH has 2 lone pairs; Cl in CH₃Cl has 3 lone pairs.',
    aliases: ['lone pairs', 'lone pair', 'lone-pair']
  },
  {
    id: 'electronegativity',
    term: 'Electronegativity',
    category: 'Electronic Effects',
    definition: 'How strongly an atom pulls shared bonding electrons toward itself. Across Period 2 it rises left-to-right (F > O > N > C > H), and for carbon it rises with % s-character: C(sp) > C(sp²) > C(sp³).',
    example: 'In C–O, oxygen (EN 3.5) outpulls carbon (EN 2.5), leaving carbon electron-poor (δ+) and oxygen electron-rich (δ−).',
    aliases: ['electronegativity', 'electronegative']
  },
  {
    id: 'partial-charge',
    term: 'δ+ / δ− (Partial Charges)',
    category: 'Electronic Effects',
    definition: 'Fractional electric charges created when one atom in a covalent bond pulls electrons harder than its partner. δ− marks electron-rich regions; δ+ marks electron-poor target spots.',
    example: 'In H₃C(δ+)–Cl(δ−), chlorine hogs the σ-pair, making carbon δ+ and vulnerable to nucleophiles like OH⁻.',
    aliases: ['δ+ / δ−', 'partial charges', 'partial charge', 'δ+', 'δ−']
  },
  {
    id: 'formal-charge',
    term: 'Formal Charge',
    category: 'Structure & Language',
    definition: 'The exact integer electric charge (+1, 0, −1) assigned to an atom assuming shared bonds split 50:50: Formal Charge = (Valence e⁻) − (Non-bonding e⁻) − (Number of Bonds).',
    example: 'Carbon (4 valence e⁻) with 3 bonds and 0 lone pairs has charge 4 − 0 − 3 = +1 (carbocation C⁺).',
    aliases: ['formal charges', 'formal charge']
  },
  {
    id: 'skeletal-structure',
    term: 'Skeletal / Bond-Line Structure',
    category: 'Structure & Language',
    definition: 'Organic shorthand where zig-zag corners and line ends represent Carbon atoms, and C–H hydrogens are omitted (implied by giving neutral carbon 4 total bonds). Heteroatoms (O, N, X) and their H atoms are always written out.',
    example: 'A simple V-shaped 3-vertex zig-zag (/\\) represents propane: CH₃–CH₂–CH₃.',
    aliases: ['bond-line structures', 'bond-line structure', 'skeletal structures', 'skeletal structure', 'bond-line']
  },
  {
    id: 'conjugated-system',
    term: 'Conjugated System (Conjugation)',
    category: 'Electronic Effects',
    definition: 'An unbroken chain of adjacent parallel p-orbitals separated by exactly ONE single bond (e.g., π–σ–π, π–σ–lone pair, or π–σ–empty p), allowing π-electrons to flow freely across multiple atoms.',
    example: 'Buta-1,3-diene (H₂C=CH–CH=CH₂) is conjugated; penta-1,4-diene (H₂C=CH–CH₂–CH=CH₂) is NOT because an sp³ –CH₂– blocks the bridge.',
    aliases: ['conjugated systems', 'conjugated system', 'through-conjugation', 'cross-conjugation', 'conjugation', 'conjugated']
  },
  {
    id: 'delocalization',
    term: 'Delocalization',
    category: 'Electronic Effects',
    definition: 'Spreading electron density or electric charge over three or more atoms instead of trapping it on one atom. In quantum mechanics, spreading charge over larger volume always lowers kinetic energy and increases stability.',
    example: 'In acetate ion CH₃COO⁻, the −1 charge spreads 50:50 across both oxygens rather than sitting on one oxygen.',
    aliases: ['delocalization', 'delocalized', 'delocalizes', 'delocalize']
  },
  {
    id: 'alpha-carbon',
    term: 'Cα (Alpha Carbon)',
    category: 'Structure & Language',
    definition: 'The carbon atom directly attached (one single bond away) to your reference functional group, double bond (C=C), carbocation (C⁺), or free radical (C•).',
    example: 'In propene (CH₃–CH=CH₂), the –CH₃ carbon is Cα relative to the C=C double bond.',
    aliases: ['alpha carbons', 'alpha carbon', 'α-carbons', 'α-carbon', 'Cα']
  },
  {
    id: 'alpha-hydrogen',
    term: 'α-Hydrogen (α-H)',
    category: 'Electronic Effects',
    definition: 'A hydrogen atom bonded to an sp³-hybridized α-carbon (Cα) next to C=C, C⁺, C•, or C=O. Only sp³ Cα–H bonds can align with adjacent p/π* orbitals for hyperconjugation or enolization.',
    example: '(CH₃)₃C⁺ has three methyl Cα carbons carrying 3 + 3 + 3 = 9 α-hydrogens; (CH₃)₃C–CH=CH₂ has 0 α-H because its Cα holds three methyls and zero H!',
    aliases: ['α-hydrogens', 'α-hydrogen', 'alpha-hydrogens', 'alpha-hydrogen', 'α-H']
  },
  {
    id: 'carbocation',
    term: 'Carbocation (C⁺)',
    category: 'Intermediates',
    definition: 'A positively charged carbon with only 3 σ bonds and an empty p-orbital (6 valence electrons—incomplete octet!). It is trigonal planar (sp²) and desperately seeks electron density (+M, α-H hyperconjugation, +I).',
    example: 'tert-Butyl cation (CH₃)₃C⁺ is a stable 3° carbocation; methyl cation CH₃⁺ is unstable.',
    aliases: ['carbocations', 'carbocation']
  },
  {
    id: 'carbanion',
    term: 'Carbanion (C⁻)',
    category: 'Intermediates',
    definition: 'A negatively charged carbon holding 3 σ bonds plus 1 lone pair (8 valence electrons, complete octet). Usually pyramidal (sp³) unless conjugated (sp²), and stabilized by electron withdrawal (−M, vacant 3d, −I, high %s).',
    example: 'Acetylide ion HC≡C⁻ (sp, 50% s) and trichloromethyl anion ⁻CCl₃ (3d back-bonding) are stabilized carbanions.',
    aliases: ['carbanions', 'carbanion']
  },
  {
    id: 'free-radical',
    term: 'Free Radical (C•)',
    category: 'Intermediates',
    definition: 'A neutral carbon species with 3 σ bonds and 1 unpaired electron (7 valence electrons—electron-deficient!) formed by homolytic bond cleavage. Stabilized by resonance (allylic/benzylic) and α-H hyperconjugation (3° > 2° > 1°).',
    example: 'Allyl radical (H₂C=CH–CH₂•) and tert-butyl radical (CH₃)₃C•.',
    aliases: ['free radicals', 'free radical']
  },
  {
    id: 'ortho-meta-para',
    term: 'ipso / ortho / meta / para Positions',
    category: 'Structure & Language',
    definition: 'Relative addresses on a benzene ring around a reference substituent at C-1 (ipso): C-2 & C-6 (adjacent) are ortho (o-); C-3 & C-5 (one carbon gap) are meta (m-); C-4 (directly opposite, 180°) is para (p-).',
    example: 'In 4-nitrophenol, –NO₂ sits para (1,4) to –OH; in 2-nitrophenol, –NO₂ sits ortho (1,2) to –OH.',
    aliases: ['ortho/para', 'ortho', 'meta', 'para', 'ipso']
  },
  {
    id: 'sir',
    term: 'SIR (Steric Inhibition of Resonance)',
    category: 'Electronic Effects',
    definition: 'When bulky ortho groups physically bump a planar multi-atom group (like –NO₂, –COOH, or –NMe₂) and twist it ~90° out of the benzene plane, breaking p-orbital alignment and switching OFF its ±M resonance.',
    example: 'In 3,5-dimethyl-4-nitroaniline, the two methyls flanking –NO₂ twist it perpendicular, lengthening the C–NO₂ bond. Linear –C≡N never suffers SIR!',
    aliases: ['Steric Inhibition of Resonance', 'SIR']
  },
  {
    id: 'heat-of-hydrogenation',
    term: '|ΔH_hydrog| (Heat of Hydrogenation)',
    category: 'Electronic Effects',
    definition: 'The heat released per mole when H₂ adds across π-bonds to form a saturated alkane. For isomeric alkenes yielding the SAME alkane, a MORE stable starting alkene sits at lower energy and releases LESS heat (smaller |ΔH_hydrog|).',
    example: 'Among linear butenes giving n-butane: |ΔH_hydrog| is but-1-ene (126 kJ/mol) > cis-but-2-ene (120) > trans-but-2-ene (115, most stable of the three).',
    aliases: ['heat of hydrogenation', '|ΔH_hydrog|', 'ΔH_hydrog']
  },
  {
    id: 'vinylic',
    term: 'Vinylic Position',
    category: 'Structure & Language',
    definition: 'An atom or group attached DIRECTLY to one of the sp² carbons of a C=C double bond. Vinylic C–X bonds have partial double-bond character and resist SN1/SN2, and vinylic C–H bonds give ZERO hyperconjugation.',
    example: 'In vinyl chloride (H₂C=CH–Cl), Cl is directly on the sp² alkene carbon.',
    aliases: ['vinylic', 'vinyl']
  },
  {
    id: 'allylic',
    term: 'Allylic Position',
    category: 'Structure & Language',
    definition: 'The saturated sp³ carbon IMMEDIATELY NEXT TO a C=C double bond (H₂C=CH–CH₂–). Allylic cations, radicals, and anions are strongly stabilized because their p-orbital conjugates directly with the adjacent C=C π-bond.',
    example: 'In allyl bromide (H₂C=CH–CH₂–Br), losing Br⁻ forms the resonance-stabilized allyl cation [H₂C=CH–CH₂⁺ ↔ ⁺CH₂–CH=CH₂].',
    aliases: ['allylic', 'allyl']
  },
  {
    id: 'benzylic',
    term: 'Benzylic Position',
    category: 'Structure & Language',
    definition: 'The sp³ carbon attached directly to a benzene ring (Ar–CH₂–). Charges or unpaired electrons at the benzylic carbon delocalize into the ortho and para carbons of the aromatic ring.',
    example: 'In benzyl chloride (C₆H₅–CH₂–Cl), the –CH₂– carbon is benzylic (whereas Cl directly on benzene in C₆H₅–Cl is aryl, NOT benzylic!).',
    aliases: ['benzylic', 'benzyl']
  },
  {
    id: 'bridgehead',
    term: 'Bridgehead Carbon & Bredt’s Rule',
    category: 'Structure & Language',
    definition: 'A carbon shared by two or more rings in a bridged bicyclic cage. By Bredt’s Rule, small rigid cages (like [2.2.1] norbornane) cannot flatten a bridgehead carbon to 120° planar sp², making bridgehead alkenes and carbocations extremely unstable.',
    example: '1-Bromobicyclo[2.2.1]heptane refuses SN1 ionization because the bridgehead carbocation cannot flatten.',
    aliases: ["Bredt's Rule", "Bredt's rule", 'Bredt’s Rule', 'bridgehead']
  },
  {
    id: 'electrophile',
    term: 'Electrophile ("Electron-Lover", E⁺)',
    category: 'Reactivity',
    definition: 'An electron-poor species carrying an empty orbital or δ+/+ charge that accepts an electron pair to form a new bond. Curved arrows ALWAYS point their arrowhead INTO the electrophile.',
    example: 'H⁺, NO₂⁺, carbocations (R₃C⁺), BF₃, AlCl₃, singlet :CCl₂, and the δ+ carbonyl carbon of >C=O.',
    aliases: ['electrophiles', 'electrophile', 'electrophilic', 'electrophilicity']
  },
  {
    id: 'nucleophile',
    term: 'Nucleophile ("Nucleus-Lover", Nu⁻)',
    category: 'Reactivity',
    definition: 'An electron-rich species possessing a reactive lone pair or π-bond that donates an electron pair to an electron-poor carbon. Curved arrows ALWAYS start their tail AT the nucleophile.',
    example: 'OH⁻, CN⁻, I⁻, R–NH₂, H₂O, and alkene C=C π-bonds.',
    aliases: ['nucleophiles', 'nucleophile', 'nucleophilic']
  },
  {
    id: 'conjugate-base',
    term: 'Conjugate Base (A⁻)',
    category: 'Acidity & Basicity',
    definition: 'The species left behind after an acid (HA) loses one proton (H⁺). Acid strength is judged almost entirely by conjugate-base stability: the more stable and delocalized A⁻ is, the stronger the parent acid HA!',
    example: 'Removing H⁺ from acetic acid (CH₃COOH) gives its conjugate base, acetate ion (CH₃COO⁻).',
    aliases: ['conjugate bases', 'conjugate base']
  },
  {
    id: 'hyperconjugation',
    term: 'Hyperconjugation ("No-Bond Resonance")',
    category: 'Electronic Effects',
    definition: 'Weak stabilizing electron donation from a filled adjacent sp³ Cα–H σ-bond into an empty p-orbital (carbocation/radical) or π* antibonding orbital (alkene). More α-hydrogens = stronger stabilization.',
    example: '(CH₃)₃C⁺ (9 α-H) > (CH₃)₂CH⁺ (6 α-H) > CH₃CH₂⁺ (3 α-H) > CH₃⁺ (0 α-H).',
    aliases: ['hyperconjugation', 'hyperconjugative']
  },
  {
    id: 'inductive-effect',
    term: '±I (Inductive Effect)',
    category: 'Electronic Effects',
    definition: 'Permanent polarization of σ-bonds caused by electronegativity differences. −I groups pull electrons through σ-bonds; +I (alkyl) groups push weakly. Inductive pull decays rapidly with distance and virtually vanishes past 3–4 carbons.',
    example: '−I priority: −NR₃⁺ > −NO₂ > −CN > −COOH > −F > −Cl > −Br > −I. 2-Chlorobutanoic acid is much stronger than 4-chlorobutanoic acid.',
    aliases: ['inductive effect', '±I', '−I', '+I', '-I']
  },
  {
    id: 'mesomeric-effect',
    term: '±M (Mesomeric / Resonance Effect)',
    category: 'Electronic Effects',
    definition: 'Delocalization of π-electrons or lone pairs through a conjugated p-orbital network. +M groups (with lone pairs like –O⁻, –NH₂, –OH) push π-density; −M groups (with π-bonds to electronegative atoms like –NO₂, –CN, –CHO) pull π-density without distance decay.',
    example: '±M is much stronger than ±I in conjugated rings—EXCEPT in halogens (–F, –Cl, –Br, –I), where −I beats +M!',
    aliases: ['mesomeric effect', 'resonance effect', '±M', '−M', '+M', '-M']
  },
  {
    id: 'aromaticity',
    term: 'Aromaticity',
    category: 'Aromaticity',
    definition: 'Extraordinary thermodynamic stabilization achieved when a molecule is (1) cyclic, (2) planar, (3) completely conjugated (unbroken p-orbital on every ring atom), and (4) holds (4n + 2) π-electrons.',
    example: 'Benzene (6π), pyridine (6π), pyrrole (6π), cyclopropenium cation [C₃H₃]⁺ (2π), and cyclopentadienyl anion [C₅H₅]⁻ (6π).',
    aliases: ['quasi-aromaticity', 'quasi-aromatic', 'aromaticity', 'anti-aromaticity', 'anti-aromatic', 'non-aromatic']
  },
  {
    id: 'huckel-rule',
    term: 'Hückel (4n + 2)π Rule',
    category: 'Aromaticity',
    definition: 'For planar cyclic conjugated rings: 2, 6, 10, 14... π-electrons (4n + 2, n = 0, 1, 2...) are closed-shell Aromatic; 4, 8, 12... π-electrons (4n) are severely destabilized Anti-Aromatic.',
    example: 'n = 0 → 2π ([C₃H₃]⁺); n = 1 → 6π (benzene, C₅H₅⁻, C₇H₇⁺); n = 2 → 10π (naphthalene, [C₈H₈]²⁻).',
    aliases: ['Hückel (4n+2)', 'Hückel 4n+2', '(4n + 2)', '(4n+2)π', '4n+2']
  },
  {
    id: 'octet-rule',
    term: 'Octet Rule (8-Electron Limit)',
    category: 'Bonding & Orbitals',
    definition: 'Second-period elements (C, N, O, F) have only one 2s and three 2p valence orbitals—they can hold AT MOST 8 valence electrons (4 bonds). Any structure giving C, N, or O 5 bonds (10e⁻) is physically impossible.',
    example: 'CH₃–O⁺=CH₂ is extra stable because both C and O have a complete 8e⁻ octet; pentavalent carbon is always illegal!',
    aliases: ['complete-octet', 'complete octet', 'octet rule', 'octet']
  },
  {
    id: 'curved-arrow',
    term: 'Curved Electron-Pushing Arrow (↷)',
    category: 'Reactivity',
    definition: 'A full-headed curved arrow tracks the movement of a PAIR of electrons (2e⁻). The tail ALWAYS starts at an electron-rich source (lone pair or bond), and the head ALWAYS points to an electron-poor sink (atom or bond).',
    example: 'In H₃N: + H–Cl, the arrow starts at N’s lone pair and points to H, while a second arrow moves the H–Cl bond pair onto Cl.',
    aliases: ['curved arrows', 'curved arrow', 'electron-pushing arrows', 'electron-pushing arrow']
  },
  {
    id: 'coplanar',
    term: 'Coplanar (Planar Alignment)',
    category: 'Bonding & Orbitals',
    definition: 'Atoms lying flat in the exact same geometric plane so their perpendicular p-orbitals stand parallel side-by-side. Twist two p-orbitals to 90° (orthogonal) and π-overlap drops to zero.',
    example: 'Benzene and its –NO₂ group must stay coplanar for −M pull; bulky ortho groups break coplanarity (SIR).',
    aliases: ['coplanarity', 'coplanar']
  },
  {
    id: 'vacant-3d',
    term: 'Vacant 3d Orbital (pπ–dπ Back-Bonding)',
    category: 'Bonding & Orbitals',
    definition: 'Period-3 elements like Chlorine, Sulfur, and Phosphorus possess low-lying empty 3d orbitals that can accept lone-pair density from an adjacent carbanion (2p → 3d), whereas Period-2 Fluorine/Oxygen have NO 2d orbitals.',
    example: '⁻CCl₃ is MORE stable than ⁻CF₃ (making CHCl₃ more acidic than CHF₃) due to 2p(C⁻) → 3d(Cl) delocalization.',
    aliases: ['vacant 3d orbitals', 'vacant 3d orbital', '3d orbitals', '3d orbital', 'pπ–dπ']
  },
  {
    id: 'steric-hindrance',
    term: 'Steric Hindrance (Steric Clash)',
    category: 'Electronic Effects',
    definition: 'Physical crowding when bulky atom clouds occupy the same space, raising energy, blocking backside SN2 nucleophiles, or twisting groups out of plane.',
    example: 'cis-But-2-ene is less stable than trans-but-2-ene because its two cis –CH₃ groups crowd each other on the same side.',
    aliases: ['steric hindrance', 'steric clash', 'steric strain']
  },
  {
    id: 'bde',
    term: 'BDE (Homolytic Bond Dissociation Energy)',
    category: 'Intermediates',
    definition: 'Energy needed to snap a covalent bond evenly (A–B → A• + B•). Forming a MORE stable free radical requires LESS energy—so C–H BDE is the exact INVERSE of radical stability!',
    example: 'Radical stability: 3° allylic > 1° alkyl > vinylic ⇒ Homolytic C–H BDE: vinylic > 1° alkyl > 3° allylic.',
    aliases: ['Bond Dissociation Energies', 'Bond Dissociation Energy', 'BDE']
  },
  {
    id: 'pka',
    term: 'pKₐ (Logarithmic Acid Strength)',
    category: 'Acidity & Basicity',
    definition: 'pKₐ = −log₁₀(Kₐ). Just like pH, a SMALLER (or more negative) pKₐ means a STRONGER acid! Every 1-unit drop in pKₐ means 10× stronger acidity.',
    example: 'Benzoic acid (pKₐ 4.2) < H₂CO₃ (pKₐ 6.4) < Phenol (pKₐ 10.0) < Ethyne (pKₐ 25). Only acids with pKₐ < 6.4 release CO₂ from NaHCO₃.',
    aliases: ['pKₐ', 'pKa']
  },
  {
    id: 'ambident',
    term: 'Ambident Nucleophile',
    category: 'Reactivity',
    definition: 'A single nucleophile carrying TWO different nucleophilic donor atoms capable of attacking an electrophile depending on ionic vs. covalent reagent conditions.',
    example: 'Cyanide [⁻C≡N:]: ionic KCN attacks via Carbon (→ R–CN nitrile), whereas covalent AgCN blocks C and forces Nitrogen attack (→ R–NC isocyanide).',
    aliases: ['ambident nucleophiles', 'ambident nucleophile', 'ambident']
  },
  {
    id: 'tautomerism',
    term: 'Tautomerism (Keto ⇌ Enol)',
    category: 'Isomerism',
    definition: 'Rapid equilibrium between two true constitutional isomers differing by the migration of an α-proton (H⁺) and a shift of an adjacent double bond (unlike resonance structures, atoms actually move!).',
    example: 'Acetone (CH₃–CO–CH₃, >99.9%) ⇌ Prop-1-en-2-ol (CH₂=C(OH)CH₃); Acetylacetone reaches ~76% enol via intramolecular H-bonding.',
    aliases: ['tautomerism', 'tautomers', 'keto-enol']
  },
  {
    id: 'meso',
    term: 'Meso Compound',
    category: 'Isomerism',
    definition: 'A single pure molecule that contains 2 or more chiral centers YET is optically INACTIVE (achiral, non-resolvable) because an internal mirror plane (σ) cancels opposite R and S halves internally.',
    example: 'meso-Tartaric acid (2R, 3S) has two chiral carbons split by a mirror plane—internal compensation.',
    aliases: ['meso compound', 'meso-tartaric', 'internal compensation']
  }
];

export const GLOSSARY_BY_ID = Object.fromEntries(GLOSSARY_TERMS.map((t) => [t.id, t]));

// Precompute longest-first matcher list so multi-word terms always match before shorter substrings
const COMPILED_MATCHERS = (() => {
  const pairs = [];
  for (const entry of GLOSSARY_TERMS) {
    for (const alias of entry.aliases) {
      pairs.push({ alias, termId: entry.id });
    }
  }
  pairs.sort((a, b) => b.alias.length - a.alias.length);

  return pairs.map(({ alias, termId }) => {
    const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const startsWord = /[A-Za-z0-9αβπσδ]/.test(alias[0]);
    const endsWord = /[A-Za-z0-9αβπσδ³²ₐ]/.test(alias[alias.length - 1]);
    const left = startsWord ? '(?<![A-Za-z0-9αβπσδ\\-])' : '';
    const right = endsWord ? '(?![A-Za-z0-9αβπσδ³²ₐ])' : '';
    return {
      termId,
      regex: new RegExp(`${left}(${escaped})${right}`, 'i')
    };
  });
})();

/**
 * Safely wraps the FIRST occurrence of each matching glossary term inside raw text
 * using Private-Use-Area sentinels BEFORE running formatChemHTML, guaranteeing zero
 * HTML tag corruption and valid HTML5 (<span> instead of nested <button>).
 */
export function renderTextWithGlossary(rawText, formatChemFn, maxHighlights = 8) {
  let working = String(rawText ?? '');
  const slots = [];
  let count = 0;

  for (const { termId, regex } of COMPILED_MATCHERS) {
    if (count >= maxHighlights) break;
    const match = regex.exec(working);
    if (!match) continue;

    const matchedText = match[1];
    const slotIdx = slots.length;
    slots.push({ termId, matchedText });
    working =
      working.slice(0, match.index) +
      `\uE000${slotIdx}\uE002` +
      working.slice(match.index + matchedText.length);
    count += 1;
  }

  let formatted = formatChemFn(working);
  formatted = formatted.replace(/\uE000(\d+)\uE002/g, (_, idxStr) => {
    const slot = slots[Number(idxStr)];
    if (!slot) return '';
    const inner = formatChemFn(slot.matchedText);
    return `<span role="button" tabindex="0" class="chem-term" data-term-id="${slot.termId}" title="Tap to decode chemistry term">${inner}</span>`;
  });

  return formatted;
}
