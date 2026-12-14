export const MICRO_CARDS = [
  // =========================================================================
  // PHASE 1: IUPAC NOMENCLATURE
  // =========================================================================
  {
    id: 'mc-iupac-01',
    moduleId: 'p1-iupac',
    phase: 1,
    title: 'Principal Functional Group Priority & Prefix Conversion',
    coreRule: 'The single highest-priority functional group claims the main suffix and lowest possible carbon locant, demoting every other functional group on the molecule to a substituent prefix.',
    svgId: 'mc_iupac_priority',
    traps: [
      'When −CHO is a substituent and its carbon IS counted in the main chain, use prefix "oxo"; use "formyl" ONLY when its carbon is NOT part of the parent chain.',
      'Alkenes/alkynes are unsaturation endings (−en/−yn), not substituent prefixes—never put substituents ahead of the principal functional group when numbering.'
    ]
  },
  {
    id: 'mc-iupac-02',
    moduleId: 'p1-iupac',
    phase: 1,
    title: 'Ene vs. Yne Locant Set Tie-Breaker',
    coreRule: 'Minimize the multiple-bond locant set as a whole first regardless of double or triple bond identity, and give the double bond (−ene) C-1 only when both directions produce the exact same locant set.',
    svgId: 'mc_iupac_eneyne',
    traps: [
      'HC≡C−CH=CH−CH₃ is pent-3-en-1-yne (locants {1,3} beat {2,4}), NOT pent-2-en-4-yne.',
      'H₂C=CH−CH₂−C≡CH ties at {1,4} from both ends, so alphabetical priority gives pent-1-en-4-yne (drop terminal "e" of −ene before −yne).'
    ]
  },

  // =========================================================================
  // PHASE 1: GOC 1 — ELECTRONIC EFFECTS
  // =========================================================================
  {
    id: 'mc-goc-elec-01',
    moduleId: 'p1-goc-elec',
    phase: 1,
    title: 'Resonance (±M) vs. Inductive (±I) & The Halogen Paradox',
    coreRule: 'Conjugated π-orbital delocalization (±M) transmits charge without distance decay and dominates σ-bond polarization (±I) everywhere except in halogens, where poor 2p(C)–np(X) overlap makes −I stronger than +M.',
    svgId: 'mc_inductive_mesomeric',
    traps: [
      'Halogens (−F, −Cl, −Br, −I) deactivate benzene toward electrophilic attack (net −I > +M), yet direct incoming electrophiles to ortho/para via +M stabilization of the Wheland σ-complex.',
      'In fluorobenzene vs chlorobenzene, −F has the best 2p–2p back-donation among halogens, making fluorobenzene the most reactive halobenzene toward EAS despite F being most electronegative.'
    ]
  },
  {
    id: 'mc-goc-elec-02',
    moduleId: 'p1-goc-elec',
    phase: 1,
    title: 'Hyperconjugation (σ → Empty p / π* Delocalization)',
    coreRule: 'Adjacent sp³ Cα–H σ-electrons partially overlap into an empty p-orbital (carbocation/radical) or antibonding π* orbital (alkene), stabilizing the system proportionally to the count of α-hydrogens.',
    svgId: 'mc_hyperconjugation',
    traps: [
      'Thermodynamic stability of C₄H₈ isomers follows 2-methylpropene > trans-but-2-ene > cis-but-2-ene > but-1-ene; for isomers giving the SAME alkane product, higher stability strictly means lower |ΔH_hydrog|.',
      'Vinylic, acetylenic, and bridgehead C–H bonds lie orthogonal to the π/p system and contribute ZERO hyperconjugation.'
    ]
  },
  {
    id: 'mc-goc-elec-03',
    moduleId: 'p1-goc-elec',
    phase: 1,
    title: 'Steric Inhibition of Resonance (SIR)',
    coreRule: 'Flanking a multi-atom group (−NO₂, −COOH, −NMe₂) with bulky ortho substituents twists it out of the benzene π-plane, decoupling p-orbital overlap and shutting off its ±M resonance effect.',
    svgId: 'mc_sir_twist',
    traps: [
      'Linear/cylindrical groups like −C≡N, −C≡CH, and monoatomic halogens (−Cl, −Br) have cylindrical symmetry and NEVER suffer Steric Inhibition of Resonance.',
      'When SIR twists −NO₂ out of plane, its C–N partial double-bond character vanishes, lengthening the C–N bond back to a pure single bond.'
    ]
  },

  // =========================================================================
  // PHASE 1: GOC 2 — INTERMEDIATE STABILITY
  // =========================================================================
  {
    id: 'mc-goc-inter-01',
    moduleId: 'p1-goc-inter',
    phase: 1,
    title: 'Carbocation Stability & Complete-Octet Back-Bonding',
    coreRule: 'Carbocations stabilize fastest when an adjacent lone-pair heteroatom (O or N) or bent cyclopropyl bond donates electrons to give every atom a complete 8-electron octet.',
    svgId: 'mc_carbocation_octet',
    traps: [
      'CH₃–O–CH₂⁺ (octet-complete oxonium resonance) is far more stable than (CH₃)₃C⁺ (incomplete 6e⁻ sextet stabilized only by 9 α-H).',
      'Bridgehead bicyclic carbocations (e.g., bicyclo[2.2.1]hept-1-yl⁺) cannot flatten into planar sp² geometry due to ring strain (Bredt’s Rule) and are extreme high-energy traps.'
    ]
  },
  {
    id: 'mc-goc-inter-02',
    moduleId: 'p1-goc-inter',
    phase: 1,
    title: 'Carbanion Stabilization: % s-Character & Vacant 3d-Orbitals',
    coreRule: 'Negative charge on carbon stabilizes as hybrid orbital s-character increases (holding electrons closer to the positive nucleus) or when delocalized into adjacent −M groups or vacant 3d orbitals.',
    svgId: 'mc_carbanion_3d',
    traps: [
      '⁻CCl₃ is MORE stable than ⁻CF₃ (CHCl₃ is more acidic than CHF₃) because chlorine possesses vacant 3d orbitals for 2p(C⁻)→3d(Cl) back-bonding while fluorine lacks 2d orbitals.',
      'Hybridization stability of carbanions runs sp (HC≡C⁻, 50% s) > sp² (H₂C=CH⁻, 33% s) > sp³ (CH₃CH₂⁻, 25% s)—the exact reverse of carbocations.'
    ]
  },

  // =========================================================================
  // PHASE 1: GOC 3 — ACIDITY & BASICITY
  // =========================================================================
  {
    id: 'mc-goc-acid-01',
    moduleId: 'p1-goc-acid',
    phase: 1,
    title: 'Conjugate-Base Equivalent Resonance & NaHCO₃ Threshold',
    coreRule: 'Deprotonate the acid first and inspect where the negative charge lives: spreading charge equally across two electronegative oxygens (RCOO⁻) beats pushing charge onto reluctant ring carbons (PhO⁻).',
    svgId: 'mc_conjugate_base_res',
    traps: [
      'Only acids stronger than carbonic acid (pKₐ < 6.4: carboxylic acids, sulfonic acids, and 2,4,6-trinitrophenol/picric acid) give brisk CO₂↑ effervescence with NaHCO₃; ordinary phenol and p-nitrophenol do NOT.',
      'In R–COOH + NaH¹⁴CO₃ → RCOONa + H₂O + ¹⁴CO₂↑, the evolved CO₂ gas comes strictly from bicarbonate (NaHCO₃), never from the carboxylic acid carbon.'
    ]
  },
  {
    id: 'mc-goc-acid-02',
    moduleId: 'p1-goc-acid',
    phase: 1,
    title: 'Ortho-Effect in Benzoic Acids vs. Anilines',
    coreRule: 'Ortho substituents twist −COOH out of the benzene plane, cutting off destabilizing phenyl→carbonyl π-donation so the carboxylate oxygens disperse charge more effectively.',
    svgId: 'mc_sir_ortho_benzoic',
    traps: [
      'Nearly all ortho-substituted benzoic acids (with −NO₂, −Cl, −CH₃, or −OCH₃) are MORE acidic than unsubstituted benzoic acid.',
      'In contrast, ortho-substituted anilines are LESS basic than aniline (Steric Inhibition of Protonation / solvation crowding of Ar–NH₃⁺).'
    ]
  },
  {
    id: 'mc-goc-acid-03',
    moduleId: 'p1-goc-acid',
    phase: 1,
    title: 'Aqueous vs. Gas-Phase Aliphatic Amine Basicity',
    coreRule: 'In gas phase, pure alkyl +I push makes 3° > 2° > 1° > NH₃, whereas in water, a tug-of-war between +I push and H-bond hydration of the ammonium cation peaks at 2° amines.',
    svgId: 'mc_amine_solvation',
    traps: [
      'Memorize the exact NCERT aqueous orders: Ethyl = 2° > 3° > 1° > NH₃ (231); Methyl = 2° > 1° > 3° > NH₃ (213).',
      'Guanidine HN=C(NH₂)₂ is the strongest neutral organic base because protonation on =NH yields a cation with THREE identical equivalent resonance structures.'
    ]
  },

  // =========================================================================
  // PHASE 1: GOC 4 — AROMATICITY
  // =========================================================================
  {
    id: 'mc-goc-arom-01',
    moduleId: 'p1-goc-arom',
    phase: 1,
    title: 'Hückel Aromaticity vs. Anti-Aromaticity vs. Non-Planar Escape',
    coreRule: 'A cyclic, planar, unbroken loop of p-orbitals with (4n + 2) π-electrons drops sharply in energy (aromatic), whereas planar 4n π-loops destabilize (anti-aromatic) so severely that rings ≥8 carbons pucker out of plane to become non-aromatic.',
    svgId: 'mc_huckel_orbitals',
    traps: [
      'Stability order is strictly: Aromatic > Non-Aromatic > Anti-Aromatic.',
      'Cyclooctatetraene (C₈H₈, 8π) adopts a non-planar "tub" shape and is NON-aromatic (not anti-aromatic!), but adding 2 K atoms flattens it into planar aromatic 10π [C₈H₈]²⁻.'
    ]
  },
  {
    id: 'mc-goc-arom-02',
    moduleId: 'p1-goc-arom',
    phase: 1,
    title: 'Heterocycle Lone-Pair Orbitals: Pyridine vs. Pyrrole',
    coreRule: 'An atom contributes at most one p-orbital to a π-ring: if a ring nitrogen already forms a ring π-bond (pyridine), its lone pair sits in an external sp² orbital and is free to act as a base.',
    svgId: 'mc_heterocycle_lonepairs',
    traps: [
      'Pyrrole’s nitrogen has no double bond in the ring, so its lone pair occupies the p-orbital needed to complete the 6π aromatic sextet—protonating pyrrole destroys aromaticity, making it virtually non-basic.',
      'In furan (:O: has two lone pairs), one lone pair enters the p-orbital (6π aromatic) while the second remains in an orthogonal sp² orbital.'
    ]
  },

  // =========================================================================
  // PHASE 1: BASIC ISOMERISM
  // =========================================================================
  {
    id: 'mc-isom-01',
    moduleId: 'p1-isom',
    phase: 1,
    title: 'Keto–Enol Equilibrium & Chelated H-Bonding',
    coreRule: 'Simple ketones prefer the keto form because C=O + C–H bonds are stronger than C=C + O–H, unless enolization creates aromaticity or a conjugated 6-membered intramolecular H-bond ring.',
    svgId: 'mc_keto_enol_hbond',
    traps: [
      'Enol % order: Phenol (~100%, aromatic) > Acetylacetone (~76%, conjugated + strong H-bond) > Acetoacetic ester (~8%, ester OMe cross-competes) > Acetone (<0.001%).',
      'Benzophenone (Ph–CO–Ph) and benzaldehyde (Ph–CHO) have ZERO enolizable α-hydrogens and cannot tautomerize.'
    ]
  },
  {
    id: 'mc-isom-02',
    moduleId: 'p1-isom',
    phase: 1,
    title: 'Meso Internal Compensation & Axial Chirality in Allenes',
    coreRule: 'A molecule is optically active if and only if it lacks an improper axis of symmetry (specifically lacking both a mirror plane σ and an inversion center i), regardless of whether point chiral centers exist.',
    svgId: 'mc_stereochem_meso',
    traps: [
      'Meso-tartaric acid has two chiral centers (2R, 3S) yet is optically INACTIVE by internal compensation and CANNOT be resolved into enantiomers (it is a single pure achiral compound).',
      'Cumulenes with an EVEN number of double bonds (e.g., CH₃–CH=C=CH–CH₃) hold terminal planes 90° orthogonal—making them axially CHIRAL without any chiral carbon!'
    ]
  },

  // =========================================================================
  // PHASE 1: BIOMOLECULES (NCERT)
  // =========================================================================
  {
    id: 'mc-bio-01',
    moduleId: 'p1-bio',
    phase: 1,
    title: 'Glycosidic Linkages: Reducing vs. Non-Reducing Sugars',
    coreRule: 'A carbohydrate reduces Tollens’/Fehling’s reagents and exhibits mutarotation only if at least one anomeric carbon retains a free hemiacetal/hemiketal −OH capable of opening into an open-chain carbonyl.',
    svgId: 'mc_sugar_glycosidic',
    traps: [
      'Sucrose links C-1 of α-D-glucose directly to C-2 of β-D-fructose—locking BOTH anomeric carbons so sucrose is NON-reducing and does NOT mutarotate.',
      'D/L notation checks ONLY the bottom-most chiral center −OH on a Fischer projection (Right = D, Left = L) and has ZERO relation to (+) dextrorotatory or (−) levorotatory sign (e.g., natural fructose is D-(−)-fructose!).'
    ]
  },
  {
    id: 'mc-bio-02',
    moduleId: 'p1-bio',
    phase: 1,
    title: 'NCERT D-Glucose Diagnostic Reactions & Cyclic Proof',
    coreRule: 'Mild bromine water oxidizes only the C-1 aldehyde of D-glucose to gluconic acid, nitric acid oxidizes both C-1 and primary C-6 to saccharic acid, and prolonged HI/Δ reduces all oxygens to straight-chain n-hexane.',
    svgId: 'mc_glucose_reactions',
    traps: [
      'Despite having an aldehyde group in open-chain reactions, D-glucose FAILS Schiff’s test and does NOT form an addition product with NaHSO₃ because >99% exists locked in its cyclic 6-membered pyranose hemiacetal ring.',
      'DNA uses 2-deoxy-D-ribose and Thymine (A=T, G≡C), whereas RNA uses D-ribose (with C2′–OH) and replaces Thymine with Uracil.'
    ]
  },

  // =========================================================================
  // PHASE 1: PURIFICATION & POC BASICS
  // =========================================================================
  {
    id: 'mc-poc-01',
    moduleId: 'p1-poc',
    phase: 1,
    title: 'Lassaigne’s Sodium Fusion Extract (SFE) & False Negatives',
    coreRule: 'Fusing an organic sample with molten Na converts covalent N, S, and X atoms into water-soluble inorganic ions (CN⁻, S²⁻, SCN⁻, X⁻) detectable by wet ionic precipitation.',
    svgId: 'mc_lassaigne_sfe',
    traps: [
      'Hydrazine (NH₂–NH₂) and hydroxylamine (NH₂OH) contain Nitrogen without Carbon—so NaCN cannot form and Lassaigne’s N test gives a FALSE NEGATIVE.',
      'Before adding AgNO₃ to test halogens, the extract MUST be boiled with conc. HNO₃ to expel CN⁻ (as HCN↑) and S²⁻ (as H₂S↑), otherwise AgCN↓ / Ag₂S↓ give false precipitates.'
    ]
  },
  {
    id: 'mc-poc-02',
    moduleId: 'p1-poc',
    phase: 1,
    title: 'Kjeldahl Scope Limits & Steam Distillation Separation',
    coreRule: 'Kjeldahl’s H₂SO₄ digestion estimates nitrogen only when N reduces cleanly to (NH₄)₂SO₄, while steam distillation selectively vaporizes water-insoluble liquids whose intramolecular H-bonding prevents association.',
    svgId: 'mc_kjeldahl_steam',
    traps: [
      'Kjeldahl’s method FAILS for nitro (−NO₂), azo/diazo (−N=N−), and nitrogen inside aromatic rings (pyridine, quinoline)—use Dumas’ N₂-gas method for those.',
      'o-Nitrophenol is steam-volatile (intramolecular H-bond keeps molecules discrete), separating cleanly from non-volatile p-nitrophenol (intermolecular H-bonding).'
    ]
  },

  // =========================================================================
  // PHASE 2: HYDROCARBONS
  // =========================================================================
  {
    id: 'mc-hydro-01',
    moduleId: 'p2-hydro',
    phase: 2,
    title: 'Electrophilic HBr vs. Kharasch Peroxide Radical Addition',
    coreRule: 'Dark HBr addition proceeds via the most stable carbocation (allowing 1,2-hydride/methyl shifts), whereas HBr + R₂O₂ switches to a Br• free-radical chain attacking the terminal carbon to form the more stable internal carbon radical.',
    svgId: 'mc_alkene_hbr_peroxide',
    traps: [
      'The peroxide anti-Markovnikov effect works ONLY with HBr! With HCl (H–Cl cleavage endothermic) and HI (I• addition endothermic), adding peroxide STILL yields the Markovnikov product.',
      'Internal alkynes + H₂/Lindlar’s catalyst give syn cis-alkenes, whereas Na/liquid NH₃ (Birch) gives anti trans-alkenes.'
    ]
  },

  // =========================================================================
  // PHASE 2: HALOALKANES & HALOARENES
  // =========================================================================
  {
    id: 'mc-halo-01',
    moduleId: 'p2-halo',
    phase: 2,
    title: 'aq. KOH vs. alc. KOH & Ambident KCN vs. AgCN',
    coreRule: 'Water solvates OH⁻ into a moderate nucleophile favoring substitution, alcohol + heat generates unsolvated RO⁻ base driving E2 β-elimination, and covalent Ag–CN blocks carbon to force nitrogen attack.',
    svgId: 'mc_sn2_e2_ambident',
    traps: [
      'R–X + KCN (ionic) forms alkyl cyanide/nitrile (R–CN, C-attack because C–C bond is stronger than C–N), while R–X + AgCN (covalent) forms alkyl isocyanide (R–NC, N-attack).',
      'Similarly, KNO₂ (ionic) gives O-attack alkyl nitrite (R–O–N=O), whereas AgNO₂ (covalent) gives N-attack nitroalkane (R–NO₂).'
    ]
  },

  // =========================================================================
  // PHASE 2: ALCOHOLS, PHENOLS & ETHERS
  // =========================================================================
  {
    id: 'mc-alc-01',
    moduleId: 'p2-alc',
    phase: 2,
    title: 'Ether Cleavage by HI: SN2 Default vs. 3°/Benzylic SN1 Switch',
    coreRule: 'Protonated ethers cleave by I⁻ attacking the less sterically hindered alkyl carbon (SN2), UNLESS one side can depart unimolecularly as a stabilized 3° or benzylic carbocation (SN1).',
    svgId: 'mc_ether_hi_cleavage',
    traps: [
      '(CH₃)₃C–O–CH₃ + anhyd. HI gives (CH₃)₃C–I + CH₃OH via SN1 tert-butyl carbocation—NOT CH₃I + t-BuOH!',
      'Anisole (Ph–O–CH₃) + HI ALWAYS gives Phenol (Ph–OH) + CH₃I because the sp² Ph–O partial double bond never breaks.'
    ]
  },

  // =========================================================================
  // PHASE 2: ALDEHYDES, KETONES & CARBOXYLIC ACIDS
  // =========================================================================
  {
    id: 'mc-carb-01',
    moduleId: 'p2-carb',
    phase: 2,
    title: 'NaBH₄ vs. LiAlH₄ Selectivity & Aromatic Aldehyde Tests',
    coreRule: 'Mild NaBH₄ delivers hydride only to strongly electrophilic aldehydes, ketones, and acid chlorides, whereas powerful LiAlH₄ reduces esters, carboxylic acids, amides, and nitriles as well.',
    svgId: 'mc_hydride_carbonyl_tests',
    traps: [
      'Benzaldehyde (Ar–CHO) gives a POSITIVE Tollens’ silver mirror test, but FAILS Fehling’s and Benedict’s Cu²⁺ tests because ring conjugation lowers carbonyl oxidizability.',
      'Positive Iodoform (CHI₃↓ yellow ppt with I₂/NaOH) requires a CH₃–C(=O)– group or a CH₃–CH(OH)– group oxidizable to it (ethanol is the ONLY 1° alcohol that gives positive iodoform).'
    ]
  },

  // =========================================================================
  // PHASE 2: AMINES
  // =========================================================================
  {
    id: 'mc-amine-01',
    moduleId: 'p2-amine',
    phase: 2,
    title: 'Carbylamine 1° Filter & Gabriel Phthalimide Aryl Block',
    coreRule: 'Only primary amines (aliphatic or aromatic) condense with :CCl₂ from CHCl₃/alc. KOH to form foul-smelling isocyanides, while Gabriel synthesis relies on SN2 displacement by phthalimide anion.',
    svgId: 'mc_amine_tests',
    traps: [
      'Aniline CANNOT be synthesized by Gabriel phthalimide reaction because chlorobenzene/bromobenzene refuses SN2 nucleophilic attack at its sp² C–X bond.',
      'In Hinsberg’s test (PhSO₂Cl): 1° amine forms alkali-SOLUBLE sulfonamide (has acidic N–H), 2° amine forms alkali-INSOLUBLE solid (no N–H), and 3° amine does not react.'
    ]
  },

  // =========================================================================
  // PHASE 2: NAMED REACTIONS
  // =========================================================================
  {
    id: 'mc-named-01',
    moduleId: 'p2-named',
    phase: 2,
    title: 'Cross-Cannizzaro Rule, Reimer-Tiemann :CCl₂ & Hoffmann Retention',
    coreRule: 'In Cross-Cannizzaro with formaldehyde, OH⁻ attacks tiny, maximally δ+ HCHO first to turn it into the hydride donor (always oxidizing HCHO → HCOO⁻ and reducing the partner ArCHO → ArCH₂OH).',
    svgId: 'mc_cannizzaro_reimer',
    traps: [
      'Reimer-Tiemann (Phenol + CHCl₃/aq. NaOH → Salicylaldehyde) uses neutral singlet dichlorocarbene (:CCl₂, 6 valence e⁻) as the electrophile; ortho isomer dominates due to intramolecular H-bonding.',
      'Hoffmann Bromamide (R*–CONH₂ + Br₂ + 4 NaOH → R*–NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O) extrudes the carbonyl carbon via concerted migration to R–N=C=O with 100% RETENTION of chiral configuration at R*.'
    ]
  }
];
