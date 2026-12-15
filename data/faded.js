/* ==========================================================================
   OrgoCore JEE — Stage C: Backward-Faded Worked Examples & Error Analysis
   Follows Cognitive Load Theory (I Do -> We Do -> You Critique) using the
   3-Step GOC Hierarchy Checklist:
     Step 1: Identify electron source / sink & orbital connectivity
     Step 2: Apply GOC Priority (Aromaticity > Resonance > Hyperconj > Ind > Sterics)
     Step 3: Compare charge / energy stability & conclude
   ========================================================================== */

export const FADED_EXAMPLES = [
  // =========================================================================
  // GOC 0: ORGANIC LANGUAGE & ORBITALS — 6 ITEMS (2 Skill Triads × L1–L3)
  // =========================================================================
  {
    id: 'fad-goc0-01',
    moduleId: 'p1-goc-zero',
    triadIndex: 1,
    skillTitle: 'Skill Triad 1 · Orbitals, Implicit Hydrogens & Conjugation Bridges',
    level: 1,
    problem: 'Compare nitrogen’s hybridization and lone-pair availability in Acetamide (CH₃–C(=O)–NH₂) versus Ethanamine (CH₃–CH₂–NH₂).',
    svgId: 'q_goc0_tcne_amide',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Identify Electron Source / Sink & Connectivity',
        text: 'Both nitrogens hold 1 lone pair (electron source) and 3 σ bonds. Acetamide places an electron-poor C=O π-sink 1 single bond away; ethanamine places an sp³ –CH₂– spacer next door.'
      },
      {
        num: 2,
        title: 'Step 2 · Apply GOC Priority (Resonance > Default Hybridization)',
        text: 'Conjugated +M delocalization (π–σ–lone pair) lowers energy strongly if nitrogen’s lone pair occupies an unhybridized parallel 2p orbital rather than an sp³ hybrid.'
      },
      {
        num: 3,
        title: 'Step 3 · Compare Charge / Energy Stability & Conclude',
        text: 'Acetamide’s nitrogen adopts planar sp² geometry (lone pair delocalized into C=O), whereas ethanamine’s isolated nitrogen remains pyramidal sp³ with a localized basic lone pair.'
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Self-Explanation Check: Why did nitrogen in acetamide rehybridize from sp³ to planar sp²?',
    options: [
      'Because nitrogen always adopts sp² hybridization in any molecule containing oxygen.',
      'Because shifting its lone pair into a 2p orbital allows stabilizing +M resonance overlap with the adjacent C=O π-sink.',
      'Because –CH₃ exerts steric clash that flattens the –NH₂ group.'
    ],
    correctIndex: 1,
    explanation: 'Delocalizing the lone pair into C=O (+M conjugation) releases significant stabilization energy, which requires a parallel unhybridized 2p orbital (sp² geometry).'
  },
  {
    id: 'fad-goc0-02',
    moduleId: 'p1-goc-zero',
    triadIndex: 1,
    skillTitle: 'Skill Triad 1 · Orbitals, Implicit Hydrogens & Conjugation Bridges',
    level: 2,
    problem: 'Determine which species has a truly conjugated electron system: (III) Methyl vinyl ether (H₂C=CH–OCH₃) vs. (IV) But-3-en-1-yl cation (H₂C=CH–CH₂–CH₂⁺).',
    svgId: 'q_goc0_conjugation_pairs',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Identify Electron Source / Sink & Connectivity',
        text: 'In (III), oxygen’s lone pair sits 1 σ-bond away from C=C (π–σ–lone pair). In (IV), the empty 2p orbital on CH₂⁺ is separated from C=C by TWO single bonds (an intervening –CH₂–).'
      },
      {
        num: 2,
        title: 'Step 2 · Apply GOC Priority (Continuous Parallel p-Orbital Rule)',
        text: 'Resonance delocalization requires an unbroken chain of adjacent atoms each possessing a parallel p-orbital; any saturated sp³ carbon with 4 σ-bonds lacks a p-orbital and blocks flow.'
      },
      {
        num: 3,
        title: 'Step 3 · Complete the Faded Conclusion',
        text: 'Only (III) H₂C=CH–OCH₃ is conjugated (oxygen places 1 lone pair in a 2p orbital across C–C–O); (IV) is isolated because the middle sp³ –CH₂– acts as an insulating wall.',
        isFaded: true
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 reasoning to complete this worked example:',
    options: [
      'Both (III) and (IV) are conjugated because positive charges can jump across sp³ carbons.',
      'Only (IV) is conjugated because carbocations always resonate with double bonds.',
      'Only (III) H₂C=CH–OCH₃ is conjugated (π–σ–lone pair continuous p-bridge); in (IV), the intervening sp³ –CH₂– lacks a p-orbital and blocks delocalization.'
    ],
    correctIndex: 2,
    explanation: 'In (III), C=C and :OCH₃ sit directly adjacent (3 parallel p-orbitals in a row). In (IV), the C-3 sp³ –CH₂– has zero p-orbitals, trapping the positive charge at C-1.'
  },
  {
    id: 'fad-goc0-03',
    moduleId: 'p1-goc-zero',
    triadIndex: 1,
    skillTitle: 'Skill Triad 1 · Orbitals, Implicit Hydrogens & Conjugation Bridges',
    level: 3,
    problem: 'SPOT THE FLAW: A student was asked to find the total number of hydrogens and central carbon hybridization in the isopropyl carbocation drawn as a skeletal V-shape with "+" at the apex.',
    svgId: 'q_goc0_intermediates',
    steps: [
      {
        num: 1,
        title: 'Student Step 1 · Count Carbons & Terminal Hydrogens',
        text: 'The two terminal line ends have 1 visible C–C bond each and no charge, so each end is a neutral –CH₃ group (3 + 3 = 6 terminal hydrogens).'
      },
      {
        num: 2,
        title: 'Student Step 2 · Count Implicit Hydrogens on the Central C⁺ Apex',
        text: 'The central apex carbon has 2 visible C–C bonds, so using "4 − visible bonds", it carries 4 − 2 = 2 implicit hydrogens, giving formula C₃H₈⁺.'
      },
      {
        num: 3,
        title: 'Student Step 3 · Assign Hybridization from Total Bonds',
        text: 'With 4 σ-bonds around the central carbon, the carbocation center is sp³ tetrahedral.'
      }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Which step introduces the root conceptual flaw in this student’s solution, and WHY?',
    options: [
      'Flaw in Step 1: Terminal methyl carbons in a carbocation carry only 2 hydrogens each.',
      'Flaw in Step 2 (cascading into Step 3): A +1 carbocation carbon has ONLY 3 total covalent bonds (6 valence e⁻, empty 2p), so 3 − 2 = 1 implicit H (CH₃–CH⁺–CH₃, sp² planar), NOT 2 H!',
      'Flaw in Step 3 only: A carbon with 4 σ-bonds is sp² planar rather than sp³.'
    ],
    correctIndex: 1,
    explanation: 'Formal charge +1 on carbon means 4 valence e⁻ − 1 = 3 total covalent bonds (and an empty 2p orbital). Subtracting 2 visible C–C bonds from 3 leaves ONLY 1 implicit H (C₃H₇⁺, sp² planar)!'
  },
  {
    id: 'fad-goc0-04',
    moduleId: 'p1-goc-zero',
    triadIndex: 2,
    skillTitle: 'Skill Triad 2 · Positional Language, Curved Arrows & Octet Limits',
    level: 1,
    problem: 'Trace the valid curved electron-pushing arrows when Ethene (H₂C=CH₂) reacts with H–Br in the first step of electrophilic addition.',
    svgId: 'q_goc0_arrow_options',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Identify Electron Source (δ−) and Electron Sink (δ+)',
        text: 'Ethene’s exposed C=C π-cloud is the electron-rich nucleophile (source). In H–Br, electronegative Br pulls σ-density away, making H electron-poor (δ+ electrophilic sink).'
      },
      {
        num: 2,
        title: 'Step 2 · Draw Curved Arrow #1 (Source Tail → Sink Head)',
        text: 'Start Arrow #1’s tail at the middle of the C=C π-bond and point its head directly at the δ+ hydrogen of H–Br to form a new C–H σ-bond.'
      },
      {
        num: 3,
        title: 'Step 3 · Conserve Octet/Duet with Simultaneous Arrow #2',
        text: 'Because Hydrogen can hold at most 2 electrons (1 bond), simultaneously draw Arrow #2 from the H–Br σ-bond onto Bromine, generating CH₃–CH₂⁺ + :Br⁻.'
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Self-Explanation Check: Why is Arrow #2 (breaking H–Br onto Br) mandatory in the exact same step as Arrow #1?',
    options: [
      'Because Hydrogen’s 1s shell holds at most 2 electrons (1 bond)—forming C–H without breaking H–Br would illegally put 4 electrons on H.',
      'Because Br⁺ is a stronger nucleophile than C=C.',
      'Because curved arrows must always come in pairs in every reaction.'
    ],
    correctIndex: 0,
    explanation: 'Hydrogen’s 1s orbital holds a maximum of 2 electrons (duet rule). As 2 π-electrons arrive to form C–H, the 2 H–Br σ-electrons must depart onto electronegative Br⁻.'
  },
  {
    id: 'fad-goc0-05',
    moduleId: 'p1-goc-zero',
    triadIndex: 2,
    skillTitle: 'Skill Triad 2 · Positional Language, Curved Arrows & Octet Limits',
    level: 2,
    problem: 'In 1-(bromomethyl)-4-(3-chloroprop-1-en-1-yl)benzene — wait: inspect the diagram carrying top –CH₂–Br (site a) on benzene and bottom –CH₂–CH=CH–Cl (site b = –CH₂–, site c = =CH–Cl). Compare SN1 ionization readiness of C–Br at (a) vs. C–Cl at (c).',
    svgId: 'q_goc0_positions_map',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Classify Exact Positional Identities',
        text: 'Site (a) –CH₂–Br is a benzylic sp³ carbon attached directly outside the benzene ring. Site (c) =CH–Cl is a vinylic sp² carbon directly on the C=C double bond.'
      },
      {
        num: 2,
        title: 'Step 2 · Apply GOC Priority (Resonance Stabilization vs. Partial Double Bond)',
        text: 'At benzylic site (a), Br⁻ departure leaves an sp² –CH₂⁺ empty p-orbital conjugated with the 6π ring. At vinylic site (c), Cl’s lone pair conjugates into C=C, creating partial C=Cl⁺ double-bond character.'
      },
      {
        num: 3,
        title: 'Step 3 · Complete the Faded Conclusion',
        text: 'Benzylic C–Br at site (a) ionizes rapidly via resonance-stabilized PhCH₂⁺, whereas vinylic C–Cl at site (c) is locked by sp² partial double-bond character and refuses SN1 cleavage.',
        isFaded: true
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 conclusion to finish this analysis:',
    options: [
      'Vinylic C–Cl at (c) ionizes faster because double bonds push Cl⁻ away.',
      'Benzylic C–Br at (a) ionizes rapidly to form a resonance-stabilized benzylic carbocation, whereas vinylic sp² C–Cl at (c) has partial double-bond character and resists ionization.',
      'Both (a) and (c) ionize at equal speed because both sit near π-electrons.'
    ],
    correctIndex: 1,
    explanation: 'Benzylic sp³ C–X cleaves easily into a ring-delocalized benzylic cation; vinylic sp² C–X is shortened/strengthened by lone-pair +M resonance and would yield an unstable vinyl cation.'
  },
  {
    id: 'fad-goc0-06',
    moduleId: 'p1-goc-zero',
    triadIndex: 2,
    skillTitle: 'Skill Triad 2 · Positional Language, Curved Arrows & Octet Limits',
    level: 3,
    problem: 'SPOT THE FLAW: A student tries to explain why the trimethylammonium group –N⁺(CH₃)₃ on H₂C=CH–N⁺(CH₃)₃ withdraws electrons by drawing Move II: π(C=C) ↷ C–N to give ⁺H₂C–CH=N⁺(CH₃)₃.',
    svgId: 'q_goc0_arrow_options',
    steps: [
      {
        num: 1,
        title: 'Student Step 1 · Spot the Positive Formal Charge',
        text: 'Nitrogen in –N⁺(CH₃)₃ carries a +1 formal charge, making it strongly electron-attracting.'
      },
      {
        num: 2,
        title: 'Student Step 2 · Push C=C π-Electrons to Form C=N Double Bond (−M)',
        text: 'Draw a curved arrow from C=C into the C–N bond to form ⁺H₂C–CH=N⁺(CH₃)₃, proving –N⁺(CH₃)₃ is a strong −M resonance withdrawer.'
      },
      {
        num: 3,
        title: 'Student Step 3 · Conclude Resonance Dominance',
        text: 'Therefore –N⁺(CH₃)₃ withdraws π-electrons primarily by −M mesomeric resonance rather than inductive pull.'
      }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Which step commits a fatal quantum/octet violation, and WHY?',
    options: [
      'Flaw in Step 1: Nitrogen in –N⁺(CH₃)₃ actually carries a −1 formal charge.',
      'Flaw in Step 2 (invalidating Step 3): Nitrogen in –N⁺(CH₃)₃ already has 4 σ-bonds (8 valence e⁻) and ZERO vacant 2d orbitals—forming C=N would give Period-2 N 5 bonds (10e⁻)! –N⁺(CH₃)₃ acts ONLY by −I.',
      'Flaw in Step 3 only: −M is weaker than −I for all nitrogen groups.'
    ],
    correctIndex: 1,
    explanation: 'Second-period elements (C, N, O, F) have only four n=2 orbitals (max 8 valence electrons). Because –N⁺(CH₃)₃ has no π-bond to break and no 2d orbitals, its ±M effect is strictly ZERO (pure strong −I)!'
  },

  // =========================================================================
  // GOC 1: ELECTRONIC EFFECTS — 6 ITEMS (2 Skill Triads × L1–L3)
  // =========================================================================
  {
    id: 'fad-goc1-01',
    moduleId: 'p1-goc-elec',
    triadIndex: 1,
    skillTitle: 'Skill Triad 1 · Resonance vs. Inductive & The Halogen Paradox',
    level: 1,
    problem: 'Rank the decreasing rate of Electrophilic Aromatic Substitution (nitration) for: (I) Fluorobenzene, (II) Chlorobenzene, (III) Anisole (Ph–OCH₃), and (IV) (Trifluoromethyl)benzene (Ph–CF₃).',
    svgId: 'q_goc1_halobenzenes_cf3',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Identify Electron Pushers vs. Pullers Around the 6π Ring',
        text: 'Electrophilic nitration (NO₂⁺) needs high ring electron density to stabilize the cationic σ-complex. –OCH₃, –F, and –Cl hold lone pairs; –CF₃ has zero lone pairs and three electronegative fluorines.'
      },
      {
        num: 2,
        title: 'Step 2 · Apply GOC Priority Ladder (+M vs. Halogen −I > +M Override)',
        text: 'In Anisole (III), matched 2p(O)–2p(C) +M >> −I strongly activates the ring. In halogens (I, II), −I > +M deactivates both below benzene, YET 2p(F)–2p(C) +M back-donation stabilizes the σ-complex much better than mismatched 3p(Cl)–2p(C). In Ph–CF₃ (IV), strong −I + reverse hyperconjugation purely deactivates.'
      },
      {
        num: 3,
        title: 'Step 3 · Compare σ-Complex Stability & Conclude',
        text: 'Reactivity order is (III) Anisole >> (I) Fluorobenzene > (II) Chlorobenzene >> (IV) C₆H₅–CF₃.'
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Self-Explanation Check: Why did Fluorobenzene beat Chlorobenzene despite Fluorine having a stronger −I pull?',
    options: [
      'Because same-shell 2p(F)→2p(C) +M overlap stabilizes the cationic Wheland intermediate far more effectively than mismatched 3p(Cl)→2p(C) overlap.',
      'Because Fluorine exerts a +I inductive push on sp² carbons.',
      'Because Chlorobenzene is anti-aromatic.'
    ],
    correctIndex: 0,
    explanation: 'Transition-state / σ-complex stabilization by matched 2p–2p +M lone-pair donation in fluorobenzene outweighs fluorine’s stronger σ-inductive pull.'
  },
  {
    id: 'fad-goc1-02',
    moduleId: 'p1-goc-elec',
    triadIndex: 1,
    skillTitle: 'Skill Triad 1 · Resonance vs. Inductive & The Halogen Paradox',
    level: 2,
    problem: 'Compare the ground-state π/total electron density at the PARA carbon (C-4) versus the META carbon (C-3) of Anisole (C₆H₅–OCH₃) relative to unsubstituted Benzene.',
    svgId: 'cc_goc1_benzene_mpush_mpull',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Identify Dual Electronic Nature of –OCH₃',
        text: 'Oxygen has two 2p lone pairs (+M resonance donor) AND higher electronegativity than carbon (3.5 vs 2.5 → −I inductive withdrawer).'
      },
      {
        num: 2,
        title: 'Step 2 · Apply Positional Rules (Ortho/Para ±M vs. Meta-Only ±I)',
        text: 'Alternating π-shifts deliver +M lone-pair density ONLY to ortho and para carbons (where +M >> −I). At the meta carbon (C-3), +M is strictly ZERO, leaving −I unopposed!'
      },
      {
        num: 3,
        title: 'Step 3 · Complete the Faded Conclusion',
        text: 'Relative to benzene, Anisole’s para carbon is electron-ENRICHED (+M >> −I), whereas its meta carbon is actually slightly electron-DEPLETED (only −I acts): Para > Benzene > Meta!',
        isFaded: true
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 comparison of electron density (Para of Anisole vs. Benzene vs. Meta of Anisole):',
    options: [
      'Para > Meta > Benzene, because +M activates every carbon in the benzene ring.',
      'Para > Benzene > Meta, because +M >> −I enriches para, while at meta +M = 0 so oxygen’s unopposed −I pull depletes meta slightly below plain benzene!',
      'Meta > Para > Benzene, because −I vanishes at meta.'
    ],
    correctIndex: 1,
    explanation: 'Because ±M is strictly zero at meta, only oxygen’s σ-withdrawing −I effect reaches C-3—making meta slightly poorer than benzene while ortho/para are richly activated!'
  },
  {
    id: 'fad-goc1-03',
    moduleId: 'p1-goc-elec',
    triadIndex: 1,
    skillTitle: 'Skill Triad 1 · Resonance vs. Inductive & The Halogen Paradox',
    level: 3,
    problem: 'SPOT THE FLAW: A student predicts the major nitration product of Chlorobenzene (C₆H₅–Cl + HNO₃ / H₂SO₄) using the following 3 steps:',
    svgId: 'mc_inductive_mesomeric',
    steps: [
      {
        num: 1,
        title: 'Student Step 1 · Compare −I and +M Magnitude on Chlorine',
        text: 'Because chlorine uses a large 3p orbital overlapping poorly with carbon’s 2p orbital, chlorine’s −I inductive withdrawal is stronger than its +M resonance donation (−I > +M).'
      },
      {
        num: 2,
        title: 'Student Step 2 · Predict Orientation from Net −I > +M Deactivation',
        text: 'Since every ring-deactivating group where withdrawal beats donation directs incoming electrophiles to the least-deactivated meta position, NO₂⁺ attacks meta.'
      },
      {
        num: 3,
        title: 'Student Step 3 · Write Final Major Product',
        text: 'Therefore, nitration of chlorobenzene yields 1-chloro-3-nitrobenzene (m-chloronitrobenzene) as the major product.'
      }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Identify which step contains the fatal conceptual flaw and explain WHY:',
    options: [
      'Flaw in Step 1: In chlorobenzene, +M is actually stronger than −I.',
      'Flaw in Step 2 (invalidating Step 3): Overall rate (deactivation) is set by −I > +M, BUT regioselectivity (orientation) is set by Wheland σ-complex stability—where Cl donates a lone pair (+M) to give complete-octet stabilization ONLY for ortho and para attack!',
      'Flaw in Step 3 only: Nitration of chlorobenzene gives 100% ipso substitution of Cl.'
    ],
    correctIndex: 1,
    explanation: 'Step 1 is 100% true (slower than benzene), but Step 2 conflates reactivity with orientation! During ortho/para attack, Cl’s lone pair donates (+M) to create an extra octet-complete resonance structure—making halogens ortho/para directors!'
  },
  {
    id: 'fad-goc1-04',
    moduleId: 'p1-goc-elec',
    triadIndex: 2,
    skillTitle: 'Skill Triad 2 · Hyperconjugation Counting, |ΔH_hydrog| & SIR Immunity',
    level: 1,
    problem: 'Compare the thermodynamic stability of (I) 1-Methylcyclohexene versus (II) Methylenecyclohexane (exocyclic =CH₂).',
    svgId: 'q_goc1_alpha_h_cyclo',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Highlight the sp² Alkene Unit & Circle Directly Attached sp³ Cα Carbons',
        text: 'In (I), endocyclic C1=C2 connects to three sp³ α-carbons: the –CH₃ group, ring C-6 (–CH₂–), and ring C-3 (–CH₂–). In (II), exocyclic C1=CH₂ connects ONLY to ring C-2 (–CH₂–) and ring C-6 (–CH₂–).'
      },
      {
        num: 2,
        title: 'Step 2 · Count α-Hydrogens & Apply GOC Priority',
        text: 'Neither alkene is conjugated. Count H directly on sp³ Cα: (I) has 3 (from CH₃) + 2 (at C-6) + 2 (at C-3) = 7 α-H. (II) has 2 (at C-2) + 2 (at C-6) = 4 α-H (the two =CH₂ hydrogens are vinylic = 0!).'
      },
      {
        num: 3,
        title: 'Step 3 · Compare Stabilization & Conclude',
        text: 'With 7 α-H vs. 4 α-H (and trisubstituted vs. disubstituted C=C), (I) 1-Methylcyclohexene is significantly more stable and releases less heat upon hydrogenation to methylcyclohexane.'
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Self-Explanation Check: Why weren’t the two hydrogens on =CH₂ in Methylenecyclohexane (II) counted toward its α-H total?',
    options: [
      'Because they are vinylic hydrogens sitting directly on the sp² alkene carbon (orthogonal nodal plane → zero hyperconjugation).',
      'Because exocyclic hydrogens are sp-hybridized.',
      'Because only methyl hydrogens can hyperconjugate.'
    ],
    correctIndex: 0,
    explanation: 'Vinylic C(sp²)–H bonds lie in the horizontal nodal plane of the π-system (90° to the p-orbitals) and have zero overlap with π*.'
  },
  {
    id: 'fad-goc1-05',
    moduleId: 'p1-goc-elec',
    triadIndex: 2,
    skillTitle: 'Skill Triad 2 · Hyperconjugation Counting, |ΔH_hydrog| & SIR Immunity',
    level: 2,
    problem: 'Compare the electron-withdrawing resonance (−M) effectiveness of C-1 substituents in: (I) 2,6-Di-tert-butylnitrobenzene (–NO₂ flanked by t-Bu) vs. (II) 2,6-Di-tert-butylbenzonitrile (–C≡N flanked by t-Bu).',
    svgId: 'q_goc1_sir_cyanide_vs_nitro',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Inspect 3D Substituent Geometry Next to Bulky Ortho t-Bu Groups',
        text: '–NO₂ is a wide, flat V-shaped sp² paddle spanning both sides of the C–N axis. –C≡N is a thin, straight 180° sp rod.'
      },
      {
        num: 2,
        title: 'Step 2 · Apply Steric Inhibition of Resonance (SIR) Coplanarity Check',
        text: 'In (I), severe steric collision with the two ortho-t-Bu groups twists flat –NO₂ ~90° perpendicular to the benzene ring, decoupling p-orbital overlap. In (II), linear –C≡N has zero ortho clash and two orthogonal π-planes (cylindrical symmetry).'
      },
      {
        num: 3,
        title: 'Step 3 · Complete the Faded Conclusion',
        text: 'In (I), SIR switches –NO₂’s −M effect OFF (leaving only −I), whereas in (II), linear –C≡N retains 100% of its −M resonance withdrawal!',
        isFaded: true
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 conclusion to finish this SIR comparison:',
    options: [
      'Both (I) and (II) lose all −M resonance because ortho-tert-butyl blocks every substituent.',
      'In (I), SIR twists planar –NO₂ perpendicular and shuts its −M effect OFF, whereas cylindrical linear –C≡N in (II) is immune to SIR and retains full −M withdrawal!',
      'Only –C≡N loses −M because sp carbons cannot conjugate with sp² benzene rings.'
    ],
    correctIndex: 1,
    explanation: 'SIR affects only non-cylindrical multi-atom planar groups (–NO₂, –COOH, –NMe₂). Rod-like –C≡N and –C≡CH maintain π-overlap at every angle!'
  },
  {
    id: 'fad-goc1-06',
    moduleId: 'p1-goc-elec',
    triadIndex: 2,
    skillTitle: 'Skill Triad 2 · Hyperconjugation Counting, |ΔH_hydrog| & SIR Immunity',
    level: 3,
    problem: 'SPOT THE FLAW: A student ranks 3,3-dimethylbut-1-ene, (CH₃)₃C–CH=CH₂ (Molecule III), as MORE stable than 1-methylcyclohexene (Molecule I) using the steps below:',
    svgId: 'q_goc1_alpha_h_cyclo',
    steps: [
      {
        num: 1,
        title: 'Student Step 1 · Locate the Substituent Next to C=C in (CH₃)₃C–CH=CH₂',
        text: 'The double bond –CH=CH₂ is directly attached to a bulky tert-butyl group –C(CH₃)₃.'
      },
      {
        num: 2,
        title: 'Student Step 2 · Count α-Hydrogens on the tert-Butyl Group',
        text: 'Since the tert-butyl group contains three CH₃ groups (3 × 3 = 9 H) plus 1 H on =CH–, Molecule (III) enjoys 10 α-hydrogens of hyperconjugation—beating 7 α-H in Molecule (I)!'
      },
      {
        num: 3,
        title: 'Student Step 3 · Conclude Stability Order',
        text: 'Therefore, 3,3-dimethylbut-1-ene (III) is more stable than 1-methylcyclohexene (I).'
      }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Spot the exact step where the student fell into JEE Main’s classic α-H counting trap:',
    options: [
      'Flaw in Step 1: (CH₃)₃C–CH=CH₂ contains an isopropyl group, not a tert-butyl group.',
      'Flaw in Step 2 (invalidating Step 3): The only Cα atom directly attached to C=C is the central quaternary carbon of –C(CH₃)₃, which holds ZERO hydrogens! The 9 methyl H are β-hydrogens and =CH– is vinylic, so true α-H count is 0 (NOT 10)!',
      'Flaw in Step 3 only: More α-hydrogens actually make an alkene less stable.'
    ],
    correctIndex: 1,
    explanation: 'Only hydrogens bonded DIRECTLY to Cα (one bond away from C=C) can overlap with π*. In (CH₃)₃C–CH=CH₂, Cα is bonded to three carbons and 0 hydrogens → ZERO hyperconjugation!'
  },

  // =========================================================================
  // GUIDED 3-LEVEL TRIADS FOR REMAINING GOC SPINE & CORE MODULES
  // =========================================================================

  // --- GOC 2: Intermediate Stability (L1 -> L2 -> L3) ---
  {
    id: 'fad-goc2-01',
    moduleId: 'p1-goc-inter',
    triadIndex: 1,
    skillTitle: 'Carbocation Octet Back-Bonding, 3d Carbanions & Inverse BDE',
    level: 1,
    problem: 'Rank carbocation stability: (I) CH₃–O–CH₂⁺, (II) (CH₃)₃C⁺, (III) Bicyclo[2.2.1]hept-1-yl⁺ (bridgehead).',
    svgId: 'bredt_bridgehead',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Identify Empty Orbital Geometry & Neighboring Donors',
        text: '(I) has an oxygen lone pair adjacent to CH₂⁺; (II) is acyclic 3° with 9 α-H; (III) is locked at a rigid [2.2.1] cage bridgehead.'
      },
      {
        num: 2,
        title: 'Step 2 · Apply GOC Priority (Complete-Octet +M > Hyperconjugation >> Bredt Strain)',
        text: '2p(O)→2p(C⁺) back-bonding in (I) gives every atom an 8e⁻ octet (CH₃–O⁺=CH₂), beating 9-α-H sextet (II). Rigid cage (III) cannot flatten to 120° sp² (Bredt’s Rule).'
      },
      {
        num: 3,
        title: 'Step 3 · Conclude Stability Order',
        text: '(I) CH₃–O–CH₂⁺ > (II) (CH₃)₃C⁺ >> (III) Bridgehead bicyclic cation.'
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Why does bridgehead cation (III) fail to stabilize despite being a 3° carbon?',
    options: [
      'Rigid small bicyclic cages prevent flattening to planar 120° sp² geometry (Bredt’s Rule) and block orbital alignment.',
      'Bicyclic rings have too many π-electrons.',
      '3° carbocations are always less stable than 1° carbocations.'
    ],
    correctIndex: 0,
    explanation: 'A carbocation wants trigonal planar sp² geometry; locking it in a pyramid inside a rigid [2.2.1] cage introduces severe angle strain.'
  },
  {
    id: 'fad-goc2-02',
    moduleId: 'p1-goc-inter',
    triadIndex: 1,
    skillTitle: 'Carbocation Octet Back-Bonding, 3d Carbanions & Inverse BDE',
    level: 2,
    problem: 'Compare carbanion stability and parent haloform acidity between (I) ⁻CCl₃ and (II) ⁻CF₃.',
    svgId: 'trihalomethyl_anions',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Identify Excess Charge & Valence Shells of F (n=2) vs. Cl (n=3)',
        text: 'Both anions hold a carbon lone pair surrounded by three halogens. Fluorine is Period 2 (only 2s, 2p); Chlorine is Period 3 (possesses empty 3d orbitals).'
      },
      {
        num: 2,
        title: 'Step 2 · Apply GOC Priority (2p→3d Delocalization > −I Inductive Pull)',
        text: '⁻CCl₃ delocalizes carbon’s 2p lone pair into three vacant 3d orbitals on Cl (pπ–dπ back-bonding). ⁻CF₃ has zero 2d orbitals and suffers 2p–2p lone-pair repulsion.'
      },
      {
        num: 3,
        title: 'Step 3 · Complete the Faded Conclusion',
        text: '⁻CCl₃ is MORE stable than ⁻CF₃, making CHCl₃ significantly more acidic than CHF₃!',
        isFaded: true
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 conclusion:',
    options: [
      '⁻CF₃ is more stable because F has the strongest −I pull in the periodic table.',
      '⁻CCl₃ is MORE stable than ⁻CF₃ (and CHCl₃ more acidic than CHF₃) because pπ–dπ delocalization into Cl’s vacant 3d orbitals outweighs F’s −I pull.',
      'Both carbanions have equal stability.'
    ],
    correctIndex: 1,
    explanation: 'Orbital delocalization (2p→3d resonance in ⁻CCl₃) outranks σ-inductive pull (−I in ⁻CF₃).'
  },
  {
    id: 'fad-goc2-03',
    moduleId: 'p1-goc-inter',
    triadIndex: 1,
    skillTitle: 'Carbocation Octet Back-Bonding, 3d Carbanions & Inverse BDE',
    level: 3,
    problem: 'SPOT THE FLAW: A student ranks homolytic C–H Bond Dissociation Energy (BDE) in H₂C=CH–CH(CH₃)₂ across (a) vinylic C–H, (b) 3° allylic C–H, and (c) 1° methyl C–H:',
    svgId: 'radical_bde_sites',
    steps: [
      {
        num: 1,
        title: 'Student Step 1 · Rank Free-Radical Stability After C–H Homolysis',
        text: 'Breaking C–H forms a free radical at each site: (b) 3° allylic radical (resonance + 6 α-H) > (c) 1° alkyl radical > (a) vinylic sp² radical.'
      },
      {
        num: 2,
        title: 'Student Step 2 · Equate Radical Stability Directly with Higher BDE',
        text: 'Because radical (b) is the most stable, bond (b) must be the strongest bond requiring the highest Bond Dissociation Energy to break.'
      },
      {
        num: 3,
        title: 'Student Step 3 · Final BDE Ranking',
        text: 'Therefore, homolytic C–H BDE runs (b) > (c) > (a).'
      }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Spot the flawed step and explain WHY:',
    options: [
      'Flaw in Step 1: Vinylic radicals are actually more stable than allylic radicals.',
      'Flaw in Step 2 (reversing Step 3): BDE is the energy penalty to SNAP the bond—forming a MORE stable low-energy radical requires LESS energy! True BDE is the exact inverse: (a) > (c) > (b).',
      'Flaw in Step 3 only: All C–H bonds have identical 410 kJ/mol BDE.'
    ],
    correctIndex: 1,
    explanation: 'Easier radical formation = lower barrier/enthalpy to cleave C–H! Radical stability (b > c > a) means homolytic BDE is strictly (a) > (c) > (b).'
  },

  // --- GOC 3: Acidity & Basicity (L1 -> L2 -> L3) ---
  {
    id: 'fad-goc3-01',
    moduleId: 'p1-goc-acid',
    triadIndex: 1,
    skillTitle: 'Ortho-Effect vs. H-Bond Chelation & Aqueous Amine Solvation',
    level: 1,
    problem: 'Rank decreasing acidity of: (I) o-Nitrobenzoic acid, (II) p-Nitrobenzoic acid, (III) m-Nitrobenzoic acid, (IV) Benzoic acid.',
    svgId: 'nitrobenzoic_isomers',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Form Carboxylate Conjugate Bases (Ar–COO⁻)',
        text: 'All four share equivalent O-carboxylate resonance; substituents that pull electron density or stop ring→C=O donation increase acidity.'
      },
      {
        num: 2,
        title: 'Step 2 · Apply SIR Ortho-Effect & Positional −M / −I Rules',
        text: '(I) Ortho –NO₂ twists –COO⁻ out of plane (SIR ortho-effect) + exerts maximum short-range −I. (II) Para exerts −M + −I; (III) Meta exerts ONLY −I; (IV) has no EWG.'
      },
      {
        num: 3,
        title: 'Step 3 · Conclude Acidity Order',
        text: '(I) o-NO₂ > (II) p-NO₂ > (III) m-NO₂ > (IV) Benzoic acid.'
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Why does o-methoxybenzoic acid ALSO beat unsubstituted benzoic acid even though –OCH₃ is a +M donor?',
    options: [
      'Because the SIR ortho-effect twists –COO⁻ out of the benzene plane, shutting off destabilizing phenyl→carbonyl π-donation regardless of the ortho group’s ±M sign.',
      'Because –OCH₃ becomes a −M withdrawer at ortho.',
      'Because –OCH₃ protonates in water.'
    ],
    correctIndex: 0,
    explanation: 'Twisting –COO⁻ orthogonal to the ring relieves cross-conjugation from benzene, stabilizing ArCOO⁻ for virtually all ortho substituents.'
  },
  {
    id: 'fad-goc3-02',
    moduleId: 'p1-goc-acid',
    triadIndex: 1,
    skillTitle: 'Ortho-Effect vs. H-Bond Chelation & Aqueous Amine Solvation',
    level: 2,
    problem: 'Predict the decreasing aqueous basicity order of methylamines: CH₃NH₂ (1°), (CH₃)₂NH (2°), (CH₃)₃N (3°), and NH₃.',
    svgId: 'aqueous_amines_et_me',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Identify Competing Forces on Conjugate Ammonium Ions in Water',
        text: 'Alkyl +I electron push favors 3° > 2° > 1°, whereas H₂O H-bond hydration of N⁺–H protons favors 1° (3 H-bonds) > 2° (2 H-bonds) > 3° (1 H-bond).'
      },
      {
        num: 2,
        title: 'Step 2 · Weigh Small Methyl +I Against Hydration Loss at 3°',
        text: '2° (CH₃)₂NH balances both forces best. Between 1° and 3°, small –CH₃ groups supply relatively weak +I push, so poor hydration + steric crowding of (CH₃)₃NH⁺ drops 3° below 1°.'
      },
      {
        num: 3,
        title: 'Step 3 · Complete the Faded Conclusion',
        text: 'Aqueous methylamine basicity follows 2° > 1° > 3° > NH₃ [(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃] (code 2-1-3).',
        isFaded: true
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 aqueous basicity order for methylamines:',
    options: [
      '(CH₃)₃N > (CH₃)₂NH > CH₃NH₂ > NH₃ (3-2-1, same as gas phase).',
      '(CH₃)₂NH > (CH₃)₃N > CH₃NH₂ > NH₃ (2-3-1, the ethylamine order).',
      '(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ (2-1-3, hydration pushes 1° ahead of 3° for methyl).'
    ],
    correctIndex: 2,
    explanation: 'Memorize NCERT’s exact aqueous split: Methyl = 2° > 1° > 3° > NH₃ (213), whereas Ethyl = 2° > 3° > 1° > NH₃ (231).'
  },
  {
    id: 'fad-goc3-03',
    moduleId: 'p1-goc-acid',
    triadIndex: 1,
    skillTitle: 'Ortho-Effect vs. H-Bond Chelation & Aqueous Amine Solvation',
    level: 3,
    problem: 'SPOT THE FLAW: A student ranks o-nitrophenol vs. p-nitrophenol acidity and tests p-nitrophenol with NaHCO₃:',
    svgId: 'nitrophenol_isomers',
    steps: [
      {
        num: 1,
        title: 'Student Step 1 · Apply −M and −I to Ortho & Para Nitrophenols',
        text: 'Both o-nitrophenol and p-nitrophenol stabilize phenoxide by −M resonance and −I inductive pull.'
      },
      {
        num: 2,
        title: 'Student Step 2 · Apply Benzoic-Acid Ortho-Effect to Phenols',
        text: 'Just like o-nitrobenzoic acid, o-nitrophenol experiences the SIR ortho-effect, making o-nitrophenol MORE acidic than p-nitrophenol.'
      },
      {
        num: 3,
        title: 'Student Step 3 · Predict NaHCO₃ Effervescence',
        text: 'Furthermore, since nitrophenols are much stronger than plain phenol, p-nitrophenol (pKₐ 7.1) gives brisk CO₂ effervescence with NaHCO₃ (H₂CO₃ pKₐ 6.4).'
      }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Identify the flawed reasoning in Steps 2–3:',
    options: [
      'Flaw in Step 1: –NO₂ exerts +M on phenols.',
      'Flaw in Step 2 (and Step 3): Single-atom –OH does NOT suffer SIR ortho-effect—instead o-nitrophenol forms a 6-membered intramolecular H-bond holding H⁺ back (so para pKₐ 7.1 beats ortho 7.2), AND pKₐ 7.1 > 6.4 is STILL too weak to release CO₂ from NaHCO₃!',
      'Flaw in Step 3 only: o-nitrophenol really does beat p-nitrophenol via SIR.'
    ],
    correctIndex: 1,
    explanation: 'Phenols have no –COOH paddle to twist! Intramolecular H-bonding makes p-nitrophenol (7.1) slightly stronger than o-nitrophenol (7.2), and only picric acid (2,4,6-trinitrophenol, pKₐ 0.4 < 6.4) passes the NaHCO₃ test!'
  },

  // --- GOC 4: Aromaticity (L1 -> L2 -> L3) ---
  {
    id: 'fad-goc4-01',
    moduleId: 'p1-goc-arom',
    triadIndex: 1,
    skillTitle: 'Hückel π-Counting, Tub Escape & Heterocycle Lone-Pair Orbitals',
    level: 1,
    problem: 'Predict which allylic bromide gives an instant AgBr↓ precipitate with alcoholic AgNO₃: (II) 3-bromocyclopropene vs. (III) 5-bromocyclopenta-1,3-diene.',
    svgId: 'cyclopentadiene_rings',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Form the Carbocation Left Behind by Ag⁺-Assisted Br⁻ Departure',
        text: '(II) forms the 3-membered cyclopropenium cation [C₃H₃]⁺; (III) forms the 5-membered cyclopentadienyl cation [C₅H₅]⁺.'
      },
      {
        num: 2,
        title: 'Step 2 · Apply Hückel (4n + 2)π vs. 4nπ Rule (Rung 1 Aromaticity)',
        text: '[C₃H₃]⁺ is cyclic, planar, fully conjugated with 2 π-electrons (4n+2, n=0 → Aromatic!). [C₅H₅]⁺ is cyclic, planar, conjugated with 4 π-electrons (4n, n=1 → Anti-Aromatic!).'
      },
      {
        num: 3,
        title: 'Step 3 · Conclude Precipitation Outcome',
        text: 'Only (II) 3-bromocyclopropene precipitates AgBr immediately; (III) refuses to ionize into an anti-aromatic barrier.'
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Why does 3-bromocyclopropene overcome severe 60° 3-membered ring strain to ionize rapidly?',
    options: [
      'Gaining closed-shell 2π Hückel aromaticity (n = 0) releases massive electronic stabilization energy.',
      '3-membered rings actually have zero angle strain.',
      'Ag⁺ reduces the double bond into cyclopropane.'
    ],
    correctIndex: 0,
    explanation: 'Aromaticity sits at Rung 1 of GOC—forming the 2π aromatic cyclopropenium cation powerfully lowers the ionization barrier.'
  },
  {
    id: 'fad-goc4-02',
    moduleId: 'p1-goc-arom',
    triadIndex: 1,
    skillTitle: 'Hückel π-Counting, Tub Escape & Heterocycle Lone-Pair Orbitals',
    level: 2,
    problem: 'Rank basicity in decreasing order: (I) Pyridine, (II) Pyrrole, (III) Piperidine.',
    svgId: 'pyrrole_vs_pyridine',
    steps: [
      {
        num: 1,
        title: 'Step 1 · Identify the Exact Orbital Holding Each Nitrogen Lone Pair',
        text: 'Piperidine (III) is saturated: N lone pair sits in sp³. Pyridine (I) already has a C=N ring π-bond: N lone pair sits in external sp². Pyrrole (II) has no C=N bond: N lone pair sits in 2p.'
      },
      {
        num: 2,
        title: 'Step 2 · Check Aromaticity Penalty & % s-Character Upon Protonation',
        text: 'Protonating Pyrrole (II) steals 2e⁻ from its 6π aromatic sextet (destroys aromaticity!). Both (III) and (I) keep localized lone pairs, and sp³ (25% s) releases electrons more easily than sp² (33% s).'
      },
      {
        num: 3,
        title: 'Step 3 · Complete the Faded Conclusion',
        text: 'Basicity runs (III) Piperidine (sp³ localized) > (I) Pyridine (sp² localized) >> (II) Pyrrole (2p locked in 6π sextet).',
        isFaded: true
      }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 decreasing basicity order:',
    options: [
      '(I) Pyridine > (II) Pyrrole > (III) Piperidine.',
      '(III) Piperidine > (I) Pyridine >> (II) Pyrrole.',
      '(II) Pyrrole > (III) Piperidine > (I) Pyridine.'
    ],
    correctIndex: 1,
    explanation: 'Localized sp³ (piperidine) beats localized sp² (pyridine), while delocalized aromatic 2p (pyrrole) is virtually non-basic.'
  },
  {
    id: 'fad-goc4-03',
    moduleId: 'p1-goc-arom',
    triadIndex: 1,
    skillTitle: 'Hückel π-Counting, Tub Escape & Heterocycle Lone-Pair Orbitals',
    level: 3,
    problem: 'SPOT THE FLAW: A student classifies neutral Cyclooctatetraene (C₈H₈) as Anti-Aromatic:',
    svgId: 'cot_and_dianion',
    steps: [
      {
        num: 1,
        title: 'Student Step 1 · Count Alternating Ring π-Electrons',
        text: 'Cyclooctatetraene is an 8-membered ring containing 4 alternating double bonds = 8 π-electrons (fits 4n for n = 2).'
      },
      {
        num: 2,
        title: 'Student Step 2 · Assume Coplanarity Because Every Carbon Is sp²',
        text: 'Because every carbon in the ring is sp²-hybridized, the 8-membered ring lies completely flat (planar) with continuous p-orbital overlap.'
      },
      {
        num: 3,
        title: 'Student Step 3 · Classify as Anti-Aromatic',
        text: 'Cyclic + Planar + Fully Conjugated + 4n (8π) ⇒ Neutral C₈H₈ is Anti-Aromatic.'
      }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Which step contains the classic JEE Main misconception on Cyclooctatetraene?',
    options: [
      'Flaw in Step 1: C₈H₈ actually contains 10 π-electrons.',
      'Flaw in Step 2 (invalidating Step 3): Flexible 8-membered rings bend out of plane into a 3D "tub" conformation specifically to break p-orbital overlap and ESCAPE 8π anti-aromaticity—making neutral C₈H₈ Non-Aromatic!',
      'Flaw in Step 3 only: Planar 8π rings are Hückel aromatic.'
    ],
    correctIndex: 1,
    explanation: 'Rings ≥8 atoms are flexible enough to pucker into a non-planar tub, severing p-overlap so C₈H₈ behaves as a non-aromatic polyene (until 2K reduces it to planar 10π aromatic [C₈H₈]²⁻!).'
  },

  // --- Starter 3-Level Guided Triads for Remaining Independent & Phase 2 Modules ---
  {
    id: 'fad-iupac-01',
    moduleId: 'p1-iupac',
    triadIndex: 1,
    skillTitle: 'IUPAC Priority, Excluded Carbons & Ene-Yne Numbering',
    level: 1,
    problem: 'Name the cyclohexane derivative bearing –COOH at C-1 and –CHO at C-3.',
    svgId: 'iupac_formyl_cyclo',
    steps: [
      { num: 1, title: 'Step 1 · Rank Functional Groups', text: '–COOH outranks –CHO on the IUPAC priority table, claiming C-1 and suffix "-carboxylic acid".' },
      { num: 2, title: 'Step 2 · Check Whether Demoted –CHO Carbon Is Inside Parent Ring', text: 'The 6-carbon parent is cyclohexane; the aldehyde carbon sits OUTSIDE that 6-carbon count.' },
      { num: 3, title: 'Step 3 · Select Prefix & Assemble Name', text: 'An excluded –CHO substituent takes prefix "formyl" (never "oxo"), giving 3-formylcyclohexanecarboxylic acid.' }
    ],
    flawedStepNum: null,
    checkPrompt: 'When IS the prefix "oxo" used for an aldehyde carbon?',
    options: [
      'When –CHO’s carbon IS counted inside the numbered acyclic parent chain (e.g., 5-oxopentanoic acid).',
      'Whenever –CHO sits on a benzene ring.',
      'Never; "oxo" only applies to esters.'
    ],
    correctIndex: 0,
    explanation: 'Counted carbon = "oxo" (only the =O oxygen is the prefix); uncounted carbon+oxygen –CHO unit = "formyl".'
  },
  {
    id: 'fad-iupac-02',
    moduleId: 'p1-iupac',
    triadIndex: 1,
    skillTitle: 'IUPAC Priority, Excluded Carbons & Ene-Yne Numbering',
    level: 2,
    problem: 'Determine the IUPAC name of CH₃–CH=CH–C≡CH.',
    svgId: 'iupac_eneyne_chain',
    steps: [
      { num: 1, title: 'Step 1 · Compare Multiple-Bond Locant Sets From Both Ends', text: 'From right (alkyne end): multiple bonds sit at {1, 3}. From left (methyl end): multiple bonds sit at {2, 4}.' },
      { num: 2, title: 'Step 2 · Apply Lowest Unsaturation Set Before Ene/Yne Tie-Breaker', text: 'Because {1, 3} beats {2, 4} at the first point of difference (1 < 2), numbering MUST start at the alkyne carbon C-1.' },
      { num: 3, title: 'Step 3 · Complete the Faded Name', text: 'Write "-en-" alphabetically ahead of "-yne" (dropping terminal "e"): pent-3-en-1-yne.', isFaded: true }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 IUPAC name:',
    options: ['Pent-2-en-4-yne', 'Pent-3-en-1-yne', 'Pent-1-yn-3-ene'],
    correctIndex: 1,
    explanation: 'Alkyne wins locant 1 ({1,3} < {2,4}), while "-en-" is still written before "-yne" → pent-3-en-1-yne.'
  },
  {
    id: 'fad-iupac-03',
    moduleId: 'p1-iupac',
    triadIndex: 1,
    skillTitle: 'IUPAC Priority, Excluded Carbons & Ene-Yne Numbering',
    level: 3,
    problem: 'SPOT THE FLAW: A student names cyclohexene carrying –CH₃ on one sp² carbon and –Br on the adjacent sp³ carbon next to the other sp² carbon:',
    svgId: 'iupac_cycloalkene',
    steps: [
      { num: 1, title: 'Student Step 1 · Put C-1 on the Methylated Double-Bond Carbon', text: 'Start C-1 at the sp² carbon bearing –CH₃ so the double bond starts at 1 and methyl gets locant 1.' },
      { num: 2, title: 'Student Step 2 · Move Directly Away From C=C Toward Nearby –Br', text: 'Number toward the closest substituent without traversing the second C=C carbon, placing –Br at C-3 and the second C=C carbon at C-6.' },
      { num: 3, title: 'Student Step 3 · Final Name', text: 'Name the compound 2-bromo-1-methylcyclohex-6-ene.' }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Which step broke IUPAC cycloalkene numbering law?',
    options: [
      'Flaw in Step 1: Substituents on C=C can never receive C-1.',
      'Flaw in Step 2 (invalidating Step 3): In cycloalkenes, C-1 and C-2 MUST pass consecutively through BOTH sp² carbons of the double bond! Going C1(=CMe) → C2(=CH) → C3(–CHBr–) gives 3-bromo-1-methylcyclohex-1-ene.',
      'Flaw in Step 3 only: Methyl must be listed alphabetically before bromo.'
    ],
    correctIndex: 1,
    explanation: 'A ring double bond at C-1 mandates traversing C1=C2 consecutively; starting at =C(CH₃)– as C-1 and passing through =CH– (C-2) hits –CH(Br)– right at C-3!'
  },

  {
    id: 'fad-isom-01',
    moduleId: 'p1-isom',
    triadIndex: 1,
    skillTitle: 'Enol Chelation, CIP Priority & Symmetrical Stereocenters',
    level: 1,
    problem: 'Assign CIP (E/Z) geometry to (Br)(Cl)C=C(CHO)(CH₂OH) where Br and CHO sit on the top side.',
    svgId: 'ez_cip_alkene',
    steps: [
      { num: 1, title: 'Step 1 · Rank Left Terminal by Atomic Number Z', text: 'Br (Z = 35) > Cl (Z = 17) → Priority #1 on left is TOP.' },
      { num: 2, title: 'Step 2 · Rank Right Terminal Using Duplicate-Atom Rule', text: '–CH=O counts as C bonded to (O, O, H); –CH₂OH counts as C bonded to (O, H, H). Comparing atom lists: (O,O,H) > (O,H,H) → Priority #1 on right is TOP.' },
      { num: 3, title: 'Step 3 · Compare Sides', text: 'Both Priority #1 groups lie on the same (top) face → (Z) configuration.' }
    ],
    flawedStepNum: null,
    checkPrompt: 'Why did –CHO outrank –CH₂OH even though –CH₂OH has higher formula mass (31 vs 29)?',
    options: [
      'CIP compares atomic numbers atom-by-atom outward (treating C=O as two oxygens on C), NEVER total group molar mass!',
      'Aldehydes always outrank alcohols in CIP just like IUPAC nomenclature.',
      'Hydrogen outweighs oxygen in CIP.'
    ],
    correctIndex: 0,
    explanation: 'CIP ignores IUPAC suffix priority and total mass—it strictly compares atomic numbers outward along bond paths.'
  },
  {
    id: 'fad-isom-02',
    moduleId: 'p1-isom',
    triadIndex: 1,
    skillTitle: 'Enol Chelation, CIP Priority & Symmetrical Stereocenters',
    level: 2,
    problem: 'Rank decreasing enol content: (I) Acetone, (II) Ethyl acetoacetate, (III) Acetylacetone, (IV) Phenol.',
    svgId: 'keto_enol_series',
    steps: [
      { num: 1, title: 'Step 1 · Check Aromaticity Gain First', text: 'Phenol (IV) is the enol tautomer of cyclohexadienone—gaining full 6π benzene aromaticity (~100% enol).' },
      { num: 2, title: 'Step 2 · Compare Conjugated H-Bonded Chelates vs. Isolated Ketone', text: '(III) forms a strong conjugated 6-membered H-bond (~76%); ester –OEt cross-resonance weakens (II) (~8%); isolated acetone (I) has neither (~10⁻⁴%).' },
      { num: 3, title: 'Step 3 · Complete Faded Ranking', text: 'Enol content: (IV) Phenol > (III) Acetylacetone > (II) Ethyl acetoacetate > (I) Acetone.', isFaded: true }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 decreasing enol order:',
    options: ['III > IV > II > I', 'IV > III > II > I', 'IV > II > III > I'],
    correctIndex: 1,
    explanation: 'Aromaticity (Phenol) > Conjugated diketone H-bond chelate (Acetylacetone) > Keto-ester > Simple ketone.'
  },
  {
    id: 'fad-isom-03',
    moduleId: 'p1-isom',
    triadIndex: 1,
    skillTitle: 'Enol Chelation, CIP Priority & Symmetrical Stereocenters',
    level: 3,
    problem: 'SPOT THE FLAW: A student calculates the total stereoisomers of 2,3-dichlorobutane (CH₃–CHCl–CHCl–CH₃):',
    svgId: 'tartaric_fischer',
    steps: [
      { num: 1, title: 'Student Step 1 · Count Chiral Centers', text: 'C-2 and C-3 each carry four different groups (–H, –Cl, –CH₃, –CHClCH₃), giving n = 2 chiral centers.' },
      { num: 2, title: 'Student Step 2 · Apply 2ⁿ Formula Directly', text: 'Since n = 2, the molecule forms 2² = 4 distinct stereoisomers (two pairs of optically active enantiomers).' },
      { num: 3, title: 'Student Step 3 · Conclude Count', text: 'Total stereoisomers = 4.' }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Where did the student err?',
    options: [
      'Flaw in Step 1: 2,3-dichlorobutane has zero chiral centers.',
      'Flaw in Step 2 (invalidating Step 3): Symmetrical molecule ends give an internal mirror plane σ in (2R,3S), collapsing (2R,3S) and (2S,3R) into ONE achiral meso isomer → 3 stereoisomers total (d, l, meso)!',
      'Flaw in Step 3 only: Total stereoisomers should be 6.'
    ],
    correctIndex: 1,
    explanation: 'Always check for identical molecule ends before using 2ⁿ! Symmetrical n = 2 yields 2 + 1 = 3 stereoisomers.'
  },

  {
    id: 'fad-bio-01',
    moduleId: 'p1-bio',
    triadIndex: 1,
    skillTitle: 'NCERT Carbohydrate Anomeric Locks & Diagnostic Oxidations',
    level: 1,
    problem: 'Determine which disaccharides among Sucrose, Maltose, and Lactose reduce Tollens’ reagent.',
    svgId: 'disaccharide_comparison',
    steps: [
      { num: 1, title: 'Step 1 · Inspect Anomeric Carbons in Each Glycosidic Bridge', text: 'Sucrose links C1(α-Glc)–O–C2(β-Fru); Maltose links C1(α-Glc)–O–C4(Glc); Lactose links C1(β-Gal)–O–C4(Glc).' },
      { num: 2, title: 'Step 2 · Check for Unlocked Hemiacetal –OH', text: 'Maltose and Lactose retain one free C-1 hemiacetal –OH that opens in base; Sucrose locks BOTH anomeric carbons.' },
      { num: 3, title: 'Step 3 · Conclude', text: 'Maltose and Lactose are reducing (and mutarotate); Sucrose is non-reducing.' }
    ],
    flawedStepNum: null,
    checkPrompt: 'Why is aqueous hydrolyzed sucrose called "invert sugar"?',
    options: [
      'Hydrolysis flips optical rotation from dextrorotatory (+66.5°) to net levorotatory because D-(−)-fructose (−92.4°) outweighs D-(+)-glucose (+52.5°).',
      'It turns D-glucose into L-glucose.',
      'It converts glucose into starch.'
    ],
    correctIndex: 0,
    explanation: 'Equimolar (+52.5°) + (−92.4°) gives a net negative rotation, inverting the sign from (+) sucrose.'
  },
  {
    id: 'fad-bio-02',
    moduleId: 'p1-bio',
    triadIndex: 1,
    skillTitle: 'NCERT Carbohydrate Anomeric Locks & Diagnostic Oxidations',
    level: 2,
    problem: 'Distinguish products (X) and (Y) when D-glucose reacts with Br₂/H₂O → (X) and conc. HNO₃ → (Y).',
    svgId: 'glucose_reagent_map',
    steps: [
      { num: 1, title: 'Step 1 · Compare Oxidant Strength', text: 'Bromine water is a mild selective aldehyde oxidant; concentrated HNO₃ is a vigorous oxidant attacking aldehydes and 1° alcohols.' },
      { num: 2, title: 'Step 2 · Map C-1 and C-6 Sites on D-Glucose', text: 'C-1 carries –CHO while C-6 carries primary –CH₂OH (C2–C5 are secondary alcohols untouched here).' },
      { num: 3, title: 'Step 3 · Complete Faded Products', text: '(X) = Gluconic acid (C-1 –COOH only); (Y) = Saccharic acid (both C-1 and C-6 oxidized to –COOH).', isFaded: true }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 product pair:',
    options: [
      '(X) = Saccharic acid, (Y) = Gluconic acid.',
      '(X) = Gluconic acid (monocarboxylic), (Y) = Saccharic acid (dicarboxylic).',
      '(X) = n-Hexane, (Y) = Sorbitol.'
    ],
    correctIndex: 1,
    explanation: 'Mild Br₂/H₂O stops at C-1 Gluconic acid; strong HNO₃ oxidizes C-1 and C-6 to Saccharic acid.'
  },
  {
    id: 'fad-bio-03',
    moduleId: 'p1-bio',
    triadIndex: 1,
    skillTitle: 'NCERT Carbohydrate Anomeric Locks & Diagnostic Oxidations',
    level: 3,
    problem: 'SPOT THE FLAW: A student interprets the name "D-(−)-Fructose":',
    svgId: 'fischer_dl_glyceraldehyde',
    steps: [
      { num: 1, title: 'Student Step 1 · Read the Polarimeter Sign (−)', text: 'The "(−)" symbol shows that an aqueous solution of fructose rotates plane-polarized light counterclockwise (levorotatory).' },
      { num: 2, title: 'Student Step 2 · Link Capital "D" to Dextrorotation', text: 'Since capital "D" stands for Dextrorotatory, writing "D-(−)-fructose" is a contradiction—levorotatory sugars must be labeled L-(−)-fructose!' },
      { num: 3, title: 'Student Step 3 · Re-assign Family', text: 'Therefore natural fructose belongs to the L-sugar family.' }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Which step commits the classic D/L vs. (+)/(−) error?',
    options: [
      'Flaw in Step 1: (−) actually means dextrorotatory.',
      'Flaw in Step 2 (invalidating Step 3): Capital D/L has ZERO relation to optical rotation sign! D simply means the bottom-most chiral carbon (C-5) –OH sits on the RIGHT in Fischer projection (matching D-glyceraldehyde).',
      'Flaw in Step 3 only: Fructose is achiral.'
    ],
    correctIndex: 1,
    explanation: 'D/L = relative Fischer stereochemistry at C-5; (+)/(−) = measured optical rotation. Natural fructose is D-(−)-fructose!'
  },

  {
    id: 'fad-poc-01',
    moduleId: 'p1-poc',
    triadIndex: 1,
    skillTitle: 'Practical Organic Chemistry Traps (Kjeldahl, Lassaigne & Steam Distillation)',
    level: 1,
    problem: 'Filter which compounds CAN be estimated by Kjeldahl’s nitrogen method: (I) Aniline, (II) Nitrobenzene, (III) Azobenzene, (IV) Pyridine.',
    svgId: 'kjeldahl_substrates',
    steps: [
      { num: 1, title: 'Step 1 · Recall Kjeldahl Digestion Requirement', text: 'Boiling conc. H₂SO₄ must quantitatively reduce organic N into (NH₄)₂SO₄.' },
      { num: 2, title: 'Step 2 · Apply NCERT 3-Class Exclusion Filter', text: 'Exclude (1) Nitro –NO₂ (II), (2) Azo/diazo –N=N– (III), and (3) Aromatic ring-N (IV Pyridine).' },
      { num: 3, title: 'Step 3 · Conclude', text: 'Only (I) Aniline gives accurate % N by Kjeldahl’s method (use Dumas for II–IV).' }
    ],
    flawedStepNum: null,
    checkPrompt: 'Which universal nitrogen estimation method works even on Nitrobenzene, Azobenzene, and Pyridine?',
    options: ['Dumas’ method (oxidizes with CuO to free N₂ gas)', 'Carius method', 'Lucas test'],
    correctIndex: 0,
    explanation: 'Dumas’ combustion with CuO converts ALL nitrogen types quantitatively into measurable N₂ gas.'
  },
  {
    id: 'fad-poc-02',
    moduleId: 'p1-poc',
    triadIndex: 1,
    skillTitle: 'Practical Organic Chemistry Traps (Kjeldahl, Lassaigne & Steam Distillation)',
    level: 2,
    problem: 'Explain what happens when Hydrazine (H₂N–NH₂) vs. Thiourea (H₂N–CS–NH₂) undergoes Lassaigne’s Sodium Fusion test for Nitrogen.',
    svgId: 'lassaigne_substrates',
    steps: [
      { num: 1, title: 'Step 1 · Check Elemental Composition Needed for Cyanide (CN⁻)', text: 'Forming NaCN requires molten Na + BOTH Carbon and Nitrogen.' },
      { num: 2, title: 'Step 2 · Inspect Hydrazine vs. Thiourea', text: 'Hydrazine (N₂H₄) has ZERO carbon atoms; Thiourea has C + N + S together (forming NaSCN with moderate Na).' },
      { num: 3, title: 'Step 3 · Complete Faded Observation', text: 'Hydrazine gives a FALSE NEGATIVE (no Prussian blue), whereas Thiourea gives a blood-red [Fe(SCN)]²⁺ coloration with Fe³⁺!', isFaded: true }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 experimental observation:',
    options: [
      'Both give deep Prussian blue precipitates.',
      'Hydrazine gives a false negative (lacks Carbon for CN⁻), while Thiourea forms NaSCN giving blood-red [Fe(SCN)]²⁺ with Fe³⁺.',
      'Hydrazine gives blood-red while Thiourea gives no color.'
    ],
    correctIndex: 1,
    explanation: 'No Carbon = no NaCN! And C + N + S together fuse into thiocyanate SCN⁻ → blood-red [Fe(SCN)]²⁺.'
  },
  {
    id: 'fad-poc-03',
    moduleId: 'p1-poc',
    triadIndex: 1,
    skillTitle: 'Practical Organic Chemistry Traps (Kjeldahl, Lassaigne & Steam Distillation)',
    level: 3,
    problem: 'SPOT THE FLAW: A student tests an N- and S-containing organic compound for Chlorine by adding AgNO₃ directly to the alkaline/weakly acidified Sodium Fusion Extract without boiling with conc. HNO₃:',
    svgId: 'mc_lassaigne_sfe',
    steps: [
      { num: 1, title: 'Student Step 1 · Fuse Sample With Sodium & Filter Extract', text: 'Prepare clear aqueous Sodium Fusion Extract containing ionic fusion salts.' },
      { num: 2, title: 'Student Step 2 · Add AgNO₃ Directly Without Boiling With conc. HNO₃', text: 'Skip boiling with conc. HNO₃ and add AgNO₃ immediately; a white/dark precipitate forms instantly.' },
      { num: 3, title: 'Student Step 3 · Conclude Halide Presence', text: 'Conclude with 100% certainty that Chlorine is present in the organic compound.' }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Why is Step 2 an experimental blunder?',
    options: [
      'Flaw in Step 1: Sodium fusion must be done in water.',
      'Flaw in Step 2 (invalidating Step 3): Without boiling with conc. HNO₃ to expel HCN↑ and H₂S↑, CN⁻ and S²⁻ in the extract react with Ag⁺ to form false white AgCN↓ and black Ag₂S↓ precipitates even when ZERO halogen exists!',
      'Flaw in Step 3 only: AgCl is bright blue.'
    ],
    correctIndex: 1,
    explanation: 'Boiling SFE with conc. HNO₃ is mandatory to destroy CN⁻ and S²⁻ before adding AgNO₃!'
  },

  // --- Phase 2 Starter Guided Triads (1 per module so Phase 2 also supports Stage C!) ---
  {
    id: 'fad-p2-hydro-01',
    moduleId: 'p2-hydro',
    triadIndex: 1,
    skillTitle: 'Alkene HX Addition: Carbocation Shifts vs. Kharasch Peroxide Scope',
    level: 1,
    problem: 'Predict major products of (CH₃)₂CH–CH=CH₂ with (A) dark HBr vs. (B) HBr / R₂O₂.',
    svgId: 'alkene_hbr_substrates',
    steps: [
      { num: 1, title: 'Step 1 · Select Ionic vs. Radical Intermediate', text: '(A) Dark HBr protonates to 2° (CH₃)₂CH–CH⁺–CH₃; (B) Peroxide initiates Br• radical attack at C-1 → 2° (CH₃)₂CH–CH•–CH₂Br.' },
      { num: 2, title: 'Step 2 · Check Rearrangement Rules', text: 'Ionic 2° carbocation shifts H⁻ from C-3 to form 3° (CH₃)₂C⁺–CH₂CH₃; carbon free radicals DO NOT rearrange!' },
      { num: 3, title: 'Step 3 · Conclude Products', text: '(A) 2-Bromo-2-methylbutane; (B) 1-Bromo-3-methylbutane.' }
    ],
    flawedStepNum: null,
    checkPrompt: 'Why didn’t path (B) rearrange to a 3° radical?',
    options: ['Free radicals do not undergo 1,2-hydride shifts under HBr/peroxide conditions.', '1° radicals are more stable than 3° radicals.', 'Br• attacks C-3 directly.'],
    correctIndex: 0,
    explanation: '1,2-Hydride shifts require an empty 2p carbocation orbital (3-center-2-electron transition state) and have too high a barrier for radicals.'
  },
  {
    id: 'fad-p2-hydro-02',
    moduleId: 'p2-hydro',
    triadIndex: 1,
    skillTitle: 'Alkene HX Addition: Carbocation Shifts vs. Kharasch Peroxide Scope',
    level: 2,
    problem: 'Contrast stereochemistry of But-2-yne reduced by (A) H₂ / Lindlar’s catalyst vs. (B) Na / liquid NH₃.',
    svgId: 'alkyne_stereored',
    steps: [
      { num: 1, title: 'Step 1 · Compare Surface Delivery vs. Dissolved-Metal Radical Anion', text: 'Poisoned Pd adsorbs alkyne and delivers both H atoms to the same face (syn); Na/NH₃ transfers e⁻ to a vinylic radical anion.' },
      { num: 2, title: 'Step 2 · Minimize Steric Repulsion in Radical Anion', text: 'The vinylic radical anion rapidly inverts to place the two –CH₃ groups anti (180° apart) before protonation.' },
      { num: 3, title: 'Step 3 · Complete Faded Stereoisomers', text: 'Path A (Lindlar) → cis-but-2-ene; Path B (Na/liq. NH₃) → trans-but-2-ene.', isFaded: true }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 stereochemical outcome:',
    options: ['A = trans, B = cis', 'A = cis-but-2-ene (syn), B = trans-but-2-ene (anti)', 'Both give n-butane'],
    correctIndex: 1,
    explanation: 'Lindlar = syn cis-alkene; Birch Na/liq. NH₃ = anti trans-alkene.'
  },
  {
    id: 'fad-p2-hydro-03',
    moduleId: 'p2-hydro',
    triadIndex: 1,
    skillTitle: 'Alkene HX Addition: Carbocation Shifts vs. Kharasch Peroxide Scope',
    level: 3,
    problem: 'SPOT THE FLAW: A student predicts Propene + HCl + Benzoyl Peroxide → 1-Chloropropane:',
    svgId: 'alkene_hbr_substrates',
    steps: [
      { num: 1, title: 'Student Step 1 · Spot Peroxide Initiator', text: 'Benzoyl peroxide (R₂O₂) is present alongside HX and an unsymmetrical alkene.' },
      { num: 2, title: 'Student Step 2 · Apply Anti-Markovnikov Rule to HCl', text: 'Peroxide always triggers Kharasch free-radical chain addition for every hydrogen halide HX.' },
      { num: 3, title: 'Student Step 3 · Write Anti-Markovnikov Product', text: 'Therefore Propene + HCl / R₂O₂ yields 1-chloropropane.' }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Where is the thermodynamic flaw?',
    options: [
      'Flaw in Step 1: Propene is a symmetrical alkene.',
      'Flaw in Step 2 (invalidating Step 3): Peroxide anti-Markovnikov chain propagation is exothermic for BOTH steps ONLY with HBr! Strong H–Cl makes H-abstraction endothermic, so HCl + R₂O₂ still gives Markovnikov 2-chloropropane!',
      'Flaw in Step 3 only: Product is 2,2-dichloropropane.'
    ],
    correctIndex: 1,
    explanation: 'Kharasch peroxide effect works EXCLUSIVELY for HBr—never HCl or HI!'
  },

  {
    id: 'fad-p2-halo-01',
    moduleId: 'p2-halo',
    triadIndex: 1,
    skillTitle: 'Substitution vs. Elimination & Ambident Cyanide Attack',
    level: 1,
    problem: 'Predict major products of 2-Bromobutane with (A) aq. KOH vs. (B) alc. KOH, Δ.',
    svgId: 'haloalkane_koh_kcn',
    steps: [
      { num: 1, title: 'Step 1 · Identify Active Reagent Species', text: 'Water hydrates OH⁻ (moderate nucleophile); hot ethanol generates unsolvated EtO⁻ strong base.' },
      { num: 2, title: 'Step 2 · Apply Substitution vs. Saytzeff E2 Rule', text: 'aq. KOH substitutes Br⁻ for –OH; alc. KOH + heat eliminates β-H to give the more substituted internal alkene.' },
      { num: 3, title: 'Step 3 · Conclude', text: '(A) Butan-2-ol; (B) But-2-ene (trans major).' }
    ],
    flawedStepNum: null,
    checkPrompt: 'Why does heating favor elimination (E2) over substitution?',
    options: ['Elimination increases particle count (1 → 3 molecules, ΔS > 0), making −TΔS more favorable at higher T.', 'Heat destroys alkenes.', 'Alcohol protonates KOH.'],
    correctIndex: 0,
    explanation: 'Elimination is entropically favored (ΔS > 0), so elevated temperature shifts competition toward E2.'
  },
  {
    id: 'fad-p2-halo-02',
    moduleId: 'p2-halo',
    triadIndex: 1,
    skillTitle: 'Substitution vs. Elimination & Ambident Cyanide Attack',
    level: 2,
    problem: 'Determine products of CH₃CH₂Br treated with (X) KCN vs. (Y) AgCN.',
    svgId: 'haloalkane_koh_kcn',
    steps: [
      { num: 1, title: 'Step 1 · Compare Ionic K⁺CN⁻ vs. Covalent Ag–C≡N:', text: 'KCN dissociates into free [⁻C≡N:]; AgCN retains a predominantly covalent Ag–C bond.' },
      { num: 2, title: 'Step 2 · Identify Unblocked Donor Site', text: 'Free CN⁻ attacks via Carbon (stronger C–C bond); covalent Ag–C blocks Carbon, forcing Nitrogen lone-pair attack.' },
      { num: 3, title: 'Step 3 · Complete Faded Products', text: '(X) KCN → CH₃CH₂–CN (propanenitrile); (Y) AgCN → CH₃CH₂–NC (ethyl isocyanide).', isFaded: true }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 product pair:',
    options: ['X = EtNC, Y = EtCN', 'X = CH₃CH₂CN (nitrile), Y = CH₃CH₂NC (isocyanide)', 'Both give CH₃CH₂CN'],
    correctIndex: 1,
    explanation: 'Ionic KCN → C-attack nitrile; Covalent AgCN → N-attack isocyanide.'
  },
  {
    id: 'fad-p2-halo-03',
    moduleId: 'p2-halo',
    triadIndex: 1,
    skillTitle: 'Substitution vs. Elimination & Ambident Cyanide Attack',
    level: 3,
    problem: 'SPOT THE FLAW: A student proposes synthesizing phenol at room temperature via Chlorobenzene + aq. NaOH (298 K, 1 atm):',
    svgId: 'c_cl_bond_lengths',
    steps: [
      { num: 1, title: 'Student Step 1 · Spot Polar C–Cl Bond', text: 'Chlorobenzene has an electronegative Cl atom attached to carbon.' },
      { num: 2, title: 'Student Step 2 · Run Backside SN2 Displacement With OH⁻', text: 'OH⁻ attacks C-1 from behind in a standard room-temperature SN2 step, kicking out Cl⁻.' },
      { num: 3, title: 'Student Step 3 · Conclude Instant Reaction', text: 'Phenol forms quantitatively at 298 K without heating.' }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Why does Step 2 completely fail at 298 K?',
    options: [
      'Flaw in Step 1: Chlorine is less electronegative than carbon.',
      'Flaw in Step 2: Haloarenes refuse backside SN2 (ring blocks the back face + π-repulsion + +M partial C=Cl⁺ double bond on sp² C); Dow’s process requires harsh 623 K & 300 atm!',
      'Flaw in Step 3 only: Product is benzene.'
    ],
    correctIndex: 1,
    explanation: 'sp² aryl C–Cl bonds cannot undergo backside SN2; industrial Dow hydrolysis requires 623 K and 300 atm (or strong ortho/para –NO₂ groups for SNAr).'
  },

  {
    id: 'fad-p2-alc-01',
    moduleId: 'p2-alc',
    triadIndex: 1,
    skillTitle: 'Ether Cleavage Mechanisms (SN1 vs. SN2) & Phenol Bromination',
    level: 1,
    problem: 'Predict cleavage products of Anisole (C₆H₅–O–CH₃) + HI, Δ.',
    svgId: 'ether_phenol_reagents',
    steps: [
      { num: 1, title: 'Step 1 · Protonate Ether Oxygen', text: 'HI protonates anisole rapidly to form C₆H₅–O⁺(H)–CH₃.' },
      { num: 2, title: 'Step 2 · Compare sp² Ph–O vs. sp³ H₃C–O Bond Strength', text: 'Ph–O has partial double-bond character and phenyl⁺ is unstable, so I⁻ attacks unhindered –CH₃ via SN2.' },
      { num: 3, title: 'Step 3 · Conclude', text: 'Products are exclusively Phenol (C₆H₅OH) + CH₃I (never iodobenzene!).' }
    ],
    flawedStepNum: null,
    checkPrompt: 'Even with EXCESS concentrated HI, why doesn’t Phenol convert further into Iodobenzene?',
    options: ['sp² C(aryl)–OH partial double bond resists both SN1 and SN2 cleavage.', 'HI is a weak acid.', 'I⁻ cannot exist in hot solution.'],
    correctIndex: 0,
    explanation: 'Just like haloarenes, phenol’s sp² C–O bond has partial double-bond character and never cleaves with HX.'
  },
  {
    id: 'fad-p2-alc-02',
    moduleId: 'p2-alc',
    triadIndex: 1,
    skillTitle: 'Ether Cleavage Mechanisms (SN1 vs. SN2) & Phenol Bromination',
    level: 2,
    problem: 'Contrast Phenol bromination in (A) Br₂ / H₂O vs. (B) Br₂ / CS₂ at 273 K.',
    svgId: 'ether_phenol_reagents',
    steps: [
      { num: 1, title: 'Step 1 · Evaluate Solvent Polarity Effect on Phenol Ionization', text: 'Polar water partially ionizes PhOH → hyper-activating PhO⁻ (–O⁻ +M) and polarizes Br₂; non-polar CS₂ suppresses ionization.' },
      { num: 2, title: 'Step 2 · Count Activated Ring Positions Attacked', text: 'In water, all three ortho/ortho′/para sites brominate; in cold CS₂, reaction stops cleanly at monobromination.' },
      { num: 3, title: 'Step 3 · Complete Faded Products', text: '(A) Br₂/H₂O → 2,4,6-Tribromophenol (white ppt); (B) Br₂/CS₂ → p-Bromophenol (major).', isFaded: true }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 product pair:',
    options: ['A = p-bromophenol, B = 2,4,6-tribromophenol', 'A = 2,4,6-tribromophenol (white ppt), B = p-bromophenol (major)', 'Both require FeBr₃'],
    correctIndex: 1,
    explanation: 'Bromine water gives white 2,4,6-tribromophenol precipitate; non-polar CS₂ gives p-bromophenol.'
  },
  {
    id: 'fad-p2-alc-03',
    moduleId: 'p2-alc',
    triadIndex: 1,
    skillTitle: 'Ether Cleavage Mechanisms (SN1 vs. SN2) & Phenol Bromination',
    level: 3,
    problem: 'SPOT THE FLAW: A student cleaves tert-butyl methyl ether, (CH₃)₃C–O–CH₃, with 1 equiv. anhydrous HI:',
    svgId: 'ether_phenol_reagents',
    steps: [
      { num: 1, title: 'Student Step 1 · Protonate Ether Oxygen', text: 'Form oxonium ion (CH₃)₃C–O⁺(H)–CH₃.' },
      { num: 2, title: 'Student Step 2 · Force SN2 Attack on Smaller Methyl Group', text: 'Because I⁻ always attacks the less sterically hindered carbon in every ether, I⁻ attacks –CH₃ via SN2.' },
      { num: 3, title: 'Student Step 3 · Write Wrong Product Pair', text: 'Products are CH₃–I + (CH₃)₃C–OH.' }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Spot the #1 JEE Main HI-ether flaw:',
    options: [
      'Flaw in Step 1: Ethers do not protonate with HI.',
      'Flaw in Step 2 (reversing Step 3): When one group is 3° (or benzylic), the mechanism switches from SN2 to SN1! Protonated ether snaps into stable (CH₃)₃C⁺ + CH₃OH, yielding (CH₃)₃C–I + CH₃OH!',
      'Flaw in Step 3 only: Product is dimethyl ether.'
    ],
    correctIndex: 1,
    explanation: '3° or benzylic alkyl groups trigger unimolecular SN1 cleavage → (CH₃)₃C–I + CH₃OH!'
  },

  {
    id: 'fad-p2-carb-01',
    moduleId: 'p2-carb',
    triadIndex: 1,
    skillTitle: 'Chemoselective Hydrides & Carbonyl Diagnostic Tests',
    level: 1,
    problem: 'Reduce ethyl 4-oxopentanoate (CH₃–CO–CH₂CH₂–COOEt) gently with NaBH₄ / EtOH.',
    svgId: 'ketoester_benzaldehyde',
    steps: [
      { num: 1, title: 'Step 1 · Compare Carbonyl Electrophilicity', text: 'Ketone (>C=O) is strongly δ+; ester (–COOEt) is deactivated by +M ethoxy oxygen resonance.' },
      { num: 2, title: 'Step 2 · Apply NaBH₄ Chemoselectivity Filter', text: 'Mild NaBH₄ reduces aldehydes, ketones, and acyl chlorides ONLY—it spares esters.' },
      { num: 3, title: 'Step 3 · Conclude', text: 'Selective ketone reduction yields ethyl 4-hydroxypentanoate (–COOEt intact).' }
    ],
    flawedStepNum: null,
    checkPrompt: 'Which reagent would you pick to reduce BOTH the ketone and the ester to pentane-1,4-diol?',
    options: ['Excess LiAlH₄ followed by H₃O⁺', 'Cold NaBH₄', 'Tollens’ reagent'],
    correctIndex: 0,
    explanation: 'Powerful LiAlH₄ reduces ketones, aldehydes, esters, and carboxylic acids alike.'
  },
  {
    id: 'fad-p2-carb-02',
    moduleId: 'p2-carb',
    triadIndex: 1,
    skillTitle: 'Chemoselective Hydrides & Carbonyl Diagnostic Tests',
    level: 2,
    problem: 'Predict how Benzaldehyde (C₆H₅–CHO) responds to Tollens’ reagent vs. Fehling’s solution.',
    svgId: 'ketoester_benzaldehyde',
    steps: [
      { num: 1, title: 'Step 1 · Compare Oxidant Potentials', text: 'Ammoniacal Ag⁺ (Tollens) is stronger than alkaline tartrate-complexed Cu²⁺ (Fehling’s).' },
      { num: 2, title: 'Step 2 · Account for Aromatic Ring Conjugation', text: 'Benzene conjugation stabilizes Ar–CHO so mild Fehling’s Cu²⁺ cannot oxidize aromatic aldehydes.' },
      { num: 3, title: 'Step 3 · Complete Faded Result', text: 'Benzaldehyde gives Tollens (+) silver mirror, but Fehling (−) NO red Cu₂O precipitate!', isFaded: true }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 test pair for Benzaldehyde:',
    options: ['Tollens (+), Fehling (+)', 'Tollens (+) silver mirror, Fehling (−) negative', 'Tollens (−), Fehling (−)'],
    correctIndex: 1,
    explanation: 'Aromatic aldehydes reduce Tollens’ reagent (+) but FAIL Fehling’s and Benedict’s tests (−).'
  },
  {
    id: 'fad-p2-carb-03',
    moduleId: 'p2-carb',
    triadIndex: 1,
    skillTitle: 'Chemoselective Hydrides & Carbonyl Diagnostic Tests',
    level: 3,
    problem: 'SPOT THE FLAW: A student claims Methanol (CH₃OH) gives a positive yellow Iodoform (I₂/NaOH) precipitate because it contains a CH₃– group:',
    svgId: 'ketoester_benzaldehyde',
    steps: [
      { num: 1, title: 'Student Step 1 · Inspect Formula CH₃–OH', text: 'Methanol contains a methyl group bonded to –OH.' },
      { num: 2, title: 'Student Step 2 · Oxidize In Situ With I₂ / NaOH', text: 'Mild I₂ oxidation converts CH₃OH into formaldehyde (H–CH=O), which then forms CHI₃↓.' },
      { num: 3, title: 'Student Step 3 · Conclude Positive Iodoform', text: 'Therefore Methanol gives a yellow CHI₃ precipitate.' }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Why does Methanol fail the Iodoform test?',
    options: [
      'Flaw in Step 1: Methanol has two carbons.',
      'Flaw in Step 2: Haloform cleavage requires a CH₃–C(=O)– unit (at least TWO carbons)! Oxidizing CH₃OH gives H–C(=O)–H (zero α-CH₃ carbons!). Ethanol (CH₃CH₂OH → CH₃CHO) is the ONLY 1° alcohol that passes!',
      'Flaw in Step 3 only: CHI₃ is colorless.'
    ],
    correctIndex: 1,
    explanation: 'Iodoform requires CH₃–C(=O)–R/H or CH₃–CH(OH)–R/H. Methanol oxidizes to HCHO (no α-methyl!), so it fails completely.'
  },

  {
    id: 'fad-p2-amine-01',
    moduleId: 'p2-amine',
    triadIndex: 1,
    skillTitle: 'Amine Classification Filters & Gabriel Synthesis Scope',
    level: 1,
    problem: 'Test (I) Aniline, (II) N-Methylaniline, and (III) Ethanamine with CHCl₃ + alc. KOH, Δ (Carbylamine test).',
    svgId: 'amine_reagent_substrates',
    steps: [
      { num: 1, title: 'Step 1 · Classify Amine Degree (1°, 2°, 3°)', text: '(I) Aniline = 1° aromatic; (II) N-Methylaniline = 2°; (III) Ethanamine = 1° aliphatic.' },
      { num: 2, title: 'Step 2 · Apply Carbylamine 1°-Only Rule', text: 'Forming R–N⁺≡C⁻ with :CCl₂ requires removing two protons from –NH₂ (works for ALL 1° amines, fails for 2°/3°).' },
      { num: 3, title: 'Step 3 · Conclude', text: 'Both (I) Aniline and (III) Ethanamine give foul-smelling isocyanides (+); (II) fails (−).' }
    ],
    flawedStepNum: null,
    checkPrompt: 'Does Benzamide (Ph–CONH₂) give a positive Carbylamine test?',
    options: ['No—amides are deactivated by C=O resonance and do NOT give the Carbylamine test.', 'Yes, any –NH₂ group works.', 'Only in cold water.'],
    correctIndex: 0,
    explanation: 'Carbylamine is specific to primary AMINES (R–NH₂ and Ar–NH₂), not amides!'
  },
  {
    id: 'fad-p2-amine-02',
    moduleId: 'p2-amine',
    triadIndex: 1,
    skillTitle: 'Amine Classification Filters & Gabriel Synthesis Scope',
    level: 2,
    problem: 'Distinguish Ethanamine (1°) vs. N-Ethylethanamine (2°) using Hinsberg’s reagent (C₆H₅SO₂Cl + aq. KOH).',
    svgId: 'amine_reagent_substrates',
    steps: [
      { num: 1, title: 'Step 1 · Form Sulfonamides With PhSO₂Cl', text: '1° amine forms PhSO₂–NH–Et (retains 1 acidic N–H!); 2° amine forms PhSO₂–NEt₂ (zero N–H protons remaining).' },
      { num: 2, title: 'Step 2 · Add Aqueous KOH Base', text: 'Strong −SO₂− pull makes the remaining N–H in the 1° derivative acidic enough to dissolve in KOH as a soluble salt.' },
      { num: 3, title: 'Step 3 · Complete Faded Observation', text: '1° Ethanamine forms a KOH-SOLUBLE sulfonamide; 2° Et₂NH forms a KOH-INSOLUBLE precipitate.', isFaded: true }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 Hinsberg distinction:',
    options: [
      '1° sulfonamide is insoluble in KOH; 2° is soluble.',
      '1° sulfonamide dissolves in aq. KOH (has acidic N–H), whereas 2° sulfonamide is insoluble in aq. KOH (no N–H).',
      'Neither reacts with PhSO₂Cl.'
    ],
    correctIndex: 1,
    explanation: 'Presence of 1 remaining acidic N–H proton on PhSO₂NHR makes the 1° product alkali-soluble.'
  },
  {
    id: 'fad-p2-amine-03',
    moduleId: 'p2-amine',
    triadIndex: 1,
    skillTitle: 'Amine Classification Filters & Gabriel Synthesis Scope',
    level: 3,
    problem: 'SPOT THE FLAW: A student attempts to synthesize pure Aniline via Gabriel Phthalimide Synthesis using Potassium Phthalimide + Chlorobenzene:',
    svgId: 'mc_amine_tests',
    steps: [
      { num: 1, title: 'Student Step 1 · Form Potassium Phthalimide Nucleophile', text: 'Deprotonate phthalimide with ethanolic KOH to form the resonance-stabilized phthalimide⁻ anion.' },
      { num: 2, title: 'Student Step 2 · Run SN2 Alkylation on Chlorobenzene', text: 'React phthalimide⁻ with C₆H₅–Cl via SN2 displacement to form N-phenylphthalimide.' },
      { num: 3, title: 'Student Step 3 · Hydrolyze to Aniline', text: 'Alkaline hydrolysis releases pure Aniline.' }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Which step blocks Gabriel synthesis of Aniline?',
    options: [
      'Flaw in Step 1: Phthalimide has no acidic N–H.',
      'Flaw in Step 2: Haloarenes (C₆H₅–Cl) do NOT undergo SN2 displacement with phthalimide anion due to sp² partial C=Cl double-bond character and ring blockage!',
      'Flaw in Step 3: N-phenylphthalimide cannot hydrolyze.'
    ],
    correctIndex: 1,
    explanation: 'Gabriel phthalimide synthesis fails for primary aromatic amines because Step 2 requires an SN2-active alkyl halide.'
  },

  {
    id: 'fad-p2-named-01',
    moduleId: 'p2-named',
    triadIndex: 1,
    skillTitle: 'Cross-Cannizzaro, Reimer-Tiemann :CCl₂ & Hoffmann Stereochemistry',
    level: 1,
    problem: 'Predict products of Ph–CHO + H–CHO in 50% conc. NaOH (Cross-Cannizzaro).',
    svgId: 'named_rxn_substrates',
    steps: [
      { num: 1, title: 'Step 1 · Confirm Zero α-H & Compare Carbonyl δ+ / Sterics', text: 'Neither has α-H. HCHO has zero steric bulk and zero phenyl +M donation → maximally electrophilic.' },
      { num: 2, title: 'Step 2 · Form Hydride Donor on HCHO & Transfer H⁻ to PhCHO', text: 'OH⁻ attacks HCHO first to form H₂C(OH)O⁻, which transfers H⁻ onto PhCHO.' },
      { num: 3, title: 'Step 3 · Conclude', text: 'HCHO oxidizes to Sodium formate (HCOONa) and PhCHO reduces to Benzyl alcohol (PhCH₂OH).' }
    ],
    flawedStepNum: null,
    checkPrompt: 'What is the rate-determining step of the Cannizzaro mechanism?',
    options: ['Intermolecular hydride (H⁻) transfer to the second aldehyde carbonyl.', 'Initial protonation of NaOH.', 'Free-radical cleavage of C–H.'],
    correctIndex: 0,
    explanation: 'Direct intermolecular hydride transfer from the hydrate anion/dianion to the second aldehyde is rate-determining.'
  },
  {
    id: 'fad-p2-named-02',
    moduleId: 'p2-named',
    triadIndex: 1,
    skillTitle: 'Cross-Cannizzaro, Reimer-Tiemann :CCl₂ & Hoffmann Stereochemistry',
    level: 2,
    problem: 'Identify the active electrophile and major product in Reimer-Tiemann formylation (Phenol + CHCl₃ + aq. NaOH, then H₃O⁺).',
    svgId: 'mc_cannizzaro_reimer',
    steps: [
      { num: 1, title: 'Step 1 · Generate Reactive Carbene From CHCl₃ + OH⁻', text: 'OH⁻ deprotonates CHCl₃ → ⁻CCl₃ (3d-stabilized), which α-eliminates Cl⁻ to leave neutral singlet :CCl₂ (6 valence e⁻).' },
      { num: 2, title: 'Step 2 · Attack Activated Phenoxide Ring & Hydrolyze –CHCl₂', text: 'Phenoxide attacks electrophilic :CCl₂ predominantly at ortho; alkaline hydrolysis + acidification converts –CHCl₂ → –CHO.' },
      { num: 3, title: 'Step 3 · Complete Faded Summary', text: 'Electrophile = neutral singlet dichlorocarbene (:CCl₂); Major product = Salicylaldehyde (o-hydroxybenzaldehyde, stabilized by intra-H-bond).', isFaded: true }
    ],
    flawedStepNum: null,
    checkPrompt: 'Select the correct Step 3 summary:',
    options: [
      'Electrophile = ⁺CHO; Major = p-hydroxybenzaldehyde.',
      'Electrophile = neutral singlet :CCl₂ (6e⁻); Major = Salicylaldehyde (ortho major via intramolecular H-bond).',
      'Electrophile = •CCl₃ radical; Major = chlorobenzene.'
    ],
    correctIndex: 1,
    explanation: 'Neutral singlet :CCl₂ has an empty 2p orbital (6e⁻ electrophile), and chelated salicylaldehyde is the major product.'
  },
  {
    id: 'fad-p2-named-03',
    moduleId: 'p2-named',
    triadIndex: 1,
    skillTitle: 'Cross-Cannizzaro, Reimer-Tiemann :CCl₂ & Hoffmann Stereochemistry',
    level: 3,
    problem: 'SPOT THE FLAW: Enantiopure (R)-2-phenylpropanamide is subjected to Hoffmann Bromamide degradation (Br₂ + 4 NaOH). A student predicts a racemic (±) amine product:',
    svgId: 'mc_cannizzaro_reimer',
    steps: [
      { num: 1, title: 'Student Step 1 · Form N-Bromoamide & Nitrene/Anion', text: 'Base + Br₂ converts R*–CONH₂ into R*–CO–N⁻–Br.' },
      { num: 2, title: 'Student Step 2 · Detach Chiral R* as a Free Planar Carbocation', text: 'Chiral R* breaks off completely as a free planar carbocation R*⁺ before re-attaching to Nitrogen, causing 50:50 racemization.' },
      { num: 3, title: 'Student Step 3 · Conclude Racemic Product', text: 'Hydrolysis of isocyanate yields racemic (±)-1-phenylethanamine.' }
    ],
    flawedStepNum: 2,
    checkPrompt: 'Why is the product 100% optically pure with RETENTION of configuration instead of racemic?',
    options: [
      'Flaw in Step 1: Hoffmann Bromamide adds 1 extra carbon instead of losing 1 carbon.',
      'Flaw in Step 2 (invalidating Step 3): R* NEVER breaks free as a carbocation! Migration of R* from C to N occurs in a concerted intramolecular step as Br⁻ leaves (forming R*–N=C=O) with 100% RETENTION of configuration!',
      'Flaw in Step 3 only: Migration causes 100% Walden inversion.'
    ],
    correctIndex: 1,
    explanation: 'Concerted intramolecular 1,2-shift to isocyanate preserves the exact stereochemical bond face at R* → 100% retention!'
  }
];

export const FADED_BY_MODULE = FADED_EXAMPLES.reduce((acc, item) => {
  if (!acc[item.moduleId]) acc[item.moduleId] = [];
  acc[item.moduleId].push(item);
  return acc;
}, {});
