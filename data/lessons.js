/* ==========================================================================
   OrgoCore JEE — Stage B: Visual Contrasting-Case Lessons
   Each lesson pairs a 1-feature structural contrast SVG with:
   - beginnerText: Zero-jargon explanation written from 0% Organic Chemistry
   - firstPrinciplesRule: Exact physical/NCERT mechanism
   - revisionText: Compressed JEE Main trap & priority summary (Expertise Reversal)
   - traps: Top JEE Main exam exceptions
   - selfCheck: 1-Tap Self-Explanation Micro-Check gating "Next Lesson"
   ========================================================================== */

export const LESSONS = [
  // =========================================================================
  // MODULE 0: GOC 0 — ORGANIC LANGUAGE & ORBITALS (8 Progressive Lessons)
  // =========================================================================
  {
    id: 'les-goc0-01',
    moduleId: 'p1-goc-zero',
    phase: 1,
    order: 1,
    title: '1. Reading Skeletal / Bond-Line Structures & Counting Implicit Hydrogens',
    contrastLabel: 'Case A: Propane Bend (2 lines) vs. Case B: Branched Junction (3 lines)',
    svgId: 'cc_goc0_skeletal_h',
    beginnerText: 'If chemists drew every "C" and "H" in big molecules, pages would look like alphabet soup. In a skeletal structure, every corner (bend) and every line end is a Carbon atom. Neutral Carbon ALWAYS forms 4 covalent bonds. Count the visible bond lines touching a carbon and subtract from 4—the missing bonds are invisible C–H hydrogens! In Case A, the top corner has 2 visible lines (4 − 2 = 2 H). Adding one branch in Case B uses 3 lines (4 − 3 = only 1 H).',
    firstPrinciplesRule: 'For any neutral carbon (formal charge = 0), Implicit Hydrogens = 4 − (total visible σ and π bond lines attached to that carbon).',
    revisionText: 'Neutral C = 4 bonds; C⁺ or C• = 3 bonds (0 lone pairs); C⁻ = 3 bonds + 1 lone pair. Internal alkyne carbons (–C≡C–) have 4 − 4 = 0 H. Heteroatom H (–OH, –NH₂) must always be drawn explicitly.',
    traps: [
      'Never apply "4 − visible bonds" blindly to a carbocation (C⁺) or free radical (C•): a positive carbon has only 3 total bonds, so CH₃–CH⁺–CH₃ has ONE H on C⁺, not two!',
      'Count EVERY line in double (= counts as 2) and triple (≡ counts as 3) bonds when subtracting from 4.'
    ],
    selfCheck: {
      question: 'Look at an internal alkyne carbon (CH₃–C≡C–H, specifically the left triple-bonded carbon). How many implicit hydrogens sit on it, and WHY?',
      options: [
        '0 hydrogens, because 1 single bond + 1 triple bond = 4 visible bond lines (4 − 4 = 0).',
        '1 hydrogen, because every interior carbon in a chain carries at least one H.',
        '2 hydrogens, because a triple bond counts as one connection.'
      ],
      correctIndex: 0,
      explanation: 'The left alkyne carbon already has 1 single C–C line + 3 lines in C≡C = 4 covalent bonds, leaving 4 − 4 = 0 implicit hydrogens.'
    }
  },
  {
    id: 'les-goc0-02',
    moduleId: 'p1-goc-zero',
    phase: 1,
    order: 2,
    title: '2. Carbon Hybridization (sp³, sp², sp) & Molecular Geometry',
    contrastLabel: 'Case A: Ethane (0 π → sp³ 3D) vs. Case B: Ethene (1 π → sp²) & Ethyne (2 π → sp)',
    svgId: 'cc_goc0_hybridization',
    beginnerText: 'Think of carbon’s 4 valence orbitals (one 2s + three 2p) as balloons that repel each other to stay as far apart as possible. When carbon makes ONLY single bonds (Case A), it blends all 4 orbitals into four sp³ orbitals pointing to a 3D tetrahedron (109.5°). To make 1 π bond (Case B, C=C), carbon holds back 1 raw p-orbital and blends the remaining three into a flat sp² triangle (120°). To make 2 π bonds (C≡C or =C=), it holds back 2 p-orbitals, leaving a straight-line sp rod (180°).',
    firstPrinciplesRule: 'Steric Number = (number of σ bonds) + (number of localized lone pairs): 4 → sp³ (25% s, 109.5° tetrahedral); 3 → sp² (33.3% s, 120° planar); 2 → sp (50% s, 180° linear).',
    revisionText: 'Shortcut for neutral C: 0 π bonds = sp³; 1 π bond = sp²; 2 π bonds (–C≡C– or =C=) = sp. Electronegativity scales with % s-character: C(sp, 50% s) > C(sp², 33% s) > C(sp³, 25% s). Conjugated lone pairs (amides, aniline) rehybridize from sp³ to sp²!',
    traps: [
      'In allene (H₂C=C=CH₂), the central carbon has TWO π bonds (=C=), making it sp-hybridized (180° linear), NOT sp²!',
      'If a heteroatom lone pair sits next to a π bond (e.g., nitrogen in acetamide CH₃CONH₂), that lone pair moves into a p-orbital to conjugate—making N sp² planar rather than sp³.'
    ],
    selfCheck: {
      question: 'Compare a carbon in ethane (CH₃–CH₃) vs. ethyne (HC≡CH). Which carbon holds its bonding electrons tighter (is more electronegative), and WHY?',
      options: [
        'Ethyne’s sp carbon, because 50% s-character holds electrons much closer to the positive nucleus than sp³ (25% s).',
        'Ethane’s sp³ carbon, because having more p-orbitals increases nuclear attraction.',
        'Both have identical electronegativity because both are Carbon atoms.'
      ],
      correctIndex: 0,
      explanation: 'Spherical 2s orbitals sit closer to the nucleus than dumbbell 2p orbitals. Ethyne’s sp carbon is 50% s (vs 25% s in sp³ ethane), pulling electrons strongly and making HC≡CH far more acidic!'
    }
  },
  {
    id: 'les-goc0-03',
    moduleId: 'p1-goc-zero',
    phase: 1,
    order: 3,
    title: '3. σ Bonds vs. π Bonds (Why π Electrons Are Mobile & Reactive)',
    contrastLabel: 'Case A: Buried Head-On σ Bond vs. Case B: Exposed Sideways π Cloud',
    svgId: 'cc_goc0_sigma_pi',
    beginnerText: 'Why do alkanes barely react at room temperature while alkenes react immediately with Br₂ or HBr? In Case A, a σ bond traps electrons directly on the line between two positive carbon nuclei—like money locked inside a vault—and lets the two ends spin freely like wheels on an axle. In Case B, the second bond of C=C is a π bond formed by sideways overlap above and below the axis. Those π electrons stick out in the open (weaker overlap) AND lock rotation ( twisting 90° would snap the sideways overlap!).',
    firstPrinciplesRule: 'Head-on σ overlap concentrates electron density along the internuclear axis (stronger, free rotation), whereas sideways p–p π overlap places exposed, higher-energy electron density above/below the plane (nucleophilic toward electrophiles, restricted rotation).',
    revisionText: 'Single = 1σ; Double = 1σ + 1π; Triple = 1σ + 2π. Total σ bonds in acyclic molecule = (Total atoms − 1); add +1 σ per ring. π bonds act as electron-rich nucleophiles and create cis/trans geometrical isomerism.',
    traps: [
      'When counting σ bonds in skeletal formulas, students forget to add the IMPLICIT C–H bonds first! Always count hidden C–H σ bonds.',
      'A C=C double bond is stronger overall than a C–C single bond, yet MORE reactive because its second component (the π bond, ~264 kJ/mol) is weaker than its σ bond (~348 kJ/mol).'
    ],
    selfCheck: {
      question: 'Why does a C=C double bond prevent free rotation at room temperature while a C–C single bond rotates freely?',
      options: [
        'Spinning one carbon of C=C twists the two parallel p-orbitals perpendicular (90°), breaking sideways π overlap.',
        'Double bonds are twice as long as single bonds, tangling adjacent hydrogens.',
        'σ bonds cannot rotate unless a π bond is present.'
      ],
      correctIndex: 0,
      explanation: 'Sideways π overlap requires both p-orbitals to stand strictly parallel. Twisting 90° destroys π overlap (~264 kJ/mol energy barrier), locking cis and trans isomers in place.'
    }
  },
  {
    id: 'les-goc0-04',
    moduleId: 'p1-goc-zero',
    phase: 1,
    order: 4,
    title: '4. Electronegativity, Bond Polarity (δ+ / δ−), and Lone Pairs',
    contrastLabel: 'Case A: CH₃–Cl (C is δ+ Electrophile) vs. Case B: CH₃–MgBr (C is δ− Nucleophile)',
    svgId: 'cc_goc0_polarity_lp',
    beginnerText: 'You never need to memorize 100 reactions if you can spot who is electron-rich (δ−) and who is electron-poor (δ+)—organic chemistry is just opposite charges attracting! Compare carbon’s tug-of-war strength (electronegativity: F > O > N > Cl > Br > C ≈ H > Mg/Li). In Case A (CH₃–Cl), greedier Chlorine pulls the shared pair away, leaving Carbon electron-hungry (δ+). Swap Cl for Magnesium metal in Case B (CH₃–MgBr), and Carbon wins the tug-of-war—turning Carbon itself into an electron-rich δ− attacker!',
    firstPrinciplesRule: 'Shared σ/π electrons shift toward the more electronegative atom (creating δ− there and δ+ on its partner); non-bonding lone pairs on N, O, or X act as concentrated δ− electron sources.',
    revisionText: 'EN scale: F (4.0) > O (3.5) > N ≈ Cl (3.0) > Br (2.8) > C (2.5) > H (2.1) >> Mg (1.2) > Li (1.0). C–X / C=O carbons are δ+ electrophiles; organometallics (R–MgX, R–Li) flip carbon to a δ− carbanion-like nucleophile.',
    traps: [
      'In carbonyls (>C=O), the mobile π pair polarizes fiercely toward oxygen: Carbon is ALWAYS δ+ (attacked by Nu⁻) and Oxygen is ALWAYS δ− (attacked by H⁺).',
      'Count hidden lone pairs on neutral heteroatoms automatically: Nitrogen (3 bonds → 1 lone pair), Oxygen (2 bonds → 2 lone pairs), Halogens (1 bond → 3 lone pairs).'
    ],
    selfCheck: {
      question: 'Contrast CH₃–Cl (Case A) and CH₃–MgBr (Case B). Which molecule’s carbon atom will attack a positively polarized δ+ carbonyl carbon, and WHY?',
      options: [
        'Case B (CH₃–MgBr), because Carbon is more electronegative than Mg, making the CH₃ carbon δ− (nucleophilic).',
        'Case A (CH₃–Cl), because Chlorine pushes electrons into Carbon.',
        'Both attack δ+ targets because methyl groups are always δ−.'
      ],
      correctIndex: 0,
      explanation: 'Because EN(C) = 2.5 >> EN(Mg) = 1.2, the C–Mg bond polarizes strongly toward carbon (H₃Cδ− — MgBrδ+), turning carbon into a powerful nucleophile!'
    }
  },
  {
    id: 'les-goc0-05',
    moduleId: 'p1-goc-zero',
    phase: 1,
    order: 5,
    title: '5. Formal Charge & The Three Reactive Intermediates (C⁺, C⁻, C•)',
    contrastLabel: 'Case A: Carbocation CH₃⁺ (6e⁻, sp² Flat) vs. Case B: Carbanion :CH₃⁻ (8e⁻, sp³)',
    svgId: 'cc_goc0_reactive_species',
    beginnerText: 'When a carbon bond snaps mid-reaction, three short-lived "intermediates" can appear. If the leaving partner steals BOTH bond electrons (Case A), carbon is left with 3 bonds, 0 lone pairs, only 6 valence electrons, and a +1 charge: a Carbocation (C⁺, flat sp² with an empty p-orbital crying for electrons). If carbon keeps BOTH electrons (Case B), it has 3 bonds + 1 lone pair = 8 electrons and a −1 charge: a Carbanion (C⁻, overflowing with electrons!). If the bond splits 1-and-1, carbon gets 3 bonds + 1 solo electron (7e⁻, neutral): a Free Radical (C•).',
    firstPrinciplesRule: 'Carbocations (6e⁻, C⁺) and Free Radicals (7e⁻, C•) are electron-deficient and stabilized by electron-donating groups, whereas Carbanions (8e⁻, :C⁻) are electron-rich and stabilized by electron-withdrawing groups.',
    revisionText: 'CH₃⁺: 6e⁻, sp² planar (120°), diamagnetic, empty p-orbital. •CH₃: 7e⁻, shallow/planar sp², paramagnetic (1 unpaired e⁻). :CH₃⁻: 8e⁻ complete octet, sp³ pyramidal (~107°, isoelectronic with NH₃), unless conjugated (then sp²!).',
    traps: [
      'Students often think BOTH carbocations (C⁺) and free radicals (C•) are electron-rich vs poor in opposite ways—NO! BOTH C⁺ (6e⁻) and C• (7e⁻) lack a full 8-electron octet, so BOTH are stabilized by electron donors (+M, α-H, +I)!',
      'Only Carbanions (:C⁻, 8e⁻ + negative charge) want electron WITHDRAWERS (−M, −I)!'
    ],
    selfCheck: {
      question: 'Why does adding electron-donating groups stabilize BOTH a carbocation (C⁺) and a free radical (C•), while destabilizing a carbanion (:C⁻)?',
      options: [
        'C⁺ (6e⁻) and C• (7e⁻) both have incomplete valence octets (electron-poor), whereas :C⁻ already holds 8e⁻ and excess negative charge.',
        'Free radicals carry a +1 formal charge just like carbocations.',
        'Carbanions have only 6 valence electrons and reject extra orbitals.'
      ],
      correctIndex: 0,
      explanation: 'Both C⁺ (6e⁻) and C• (7e⁻) are electron-deficient species hungry for electron density; :C⁻ already has an 8e⁻ octet plus −1 charge, so pushing more electrons onto it intensifies charge repulsion.'
    }
  },
  {
    id: 'les-goc0-06',
    moduleId: 'p1-goc-zero',
    phase: 1,
    order: 6,
    title: '6. Identifying Conjugation (Unbroken p-Orbital Bridges)',
    contrastLabel: 'Case A: Buta-1,3-diene (π–σ–π Bridge) vs. Case B: Penta-1,4-diene (sp³ Wall)',
    svgId: 'cc_goc0_conjugation',
    beginnerText: 'Imagine p-orbitals as stepping stones across a river. Electrons can hop across the whole molecule ONLY if every adjacent atom in the path has a p-orbital standing parallel—that occurs when multiple bonds, lone pairs, or empty p-orbitals are separated by EXACTLY ONE single bond (Case A: double–single–double). In Case B, there are TWO single bonds in the middle, meaning a tetrahedral sp³ –CH₂– carbon sits in between with ZERO p-orbitals—acting like a concrete wall that traps electrons on either side!',
    firstPrinciplesRule: 'Conjugation requires 3 or more contiguous atoms each possessing an aligned p-orbital (patterns: π–σ–π, π–σ–lone pair, π–σ–C⁺ empty p, π–σ–C•, or lone pair–σ–C⁺).',
    revisionText: '5 JEE Conjugation Patterns: (1) π–σ–π (buta-1,3-diene), (2) π–σ–(:X) (vinyl chloride / anisole), (3) π–σ–C⁺ (allyl cation), (4) π–σ–C• (allyl radical), (5) (:O:)–σ–C⁺ (CH₃–O–CH₂⁺ back-bonding). Any intervening sp³ carbon without lone pair/empty p breaks conjugation!',
    traps: [
      'Cumulated double bonds touching on the SAME carbon (H₂C=C=CH₂, π–π with zero σ between them) are NOT conjugated—the two π bonds lie at 90° to each other and cannot overlap!',
      'H₂C=CH–OCH₃ IS conjugated because oxygen’s lone pair adopts a p-orbital right next to C=C (π–σ–lone pair).'
    ],
    selfCheck: {
      question: 'Compare H₂C=CH–CH₂⁺ (allyl cation) vs. H₂C=CH–CH₂–CH₂⁺ (but-3-en-1-yl cation). Which one is conjugated, and WHY?',
      options: [
        'H₂C=CH–CH₂⁺, because the C=C π-bond is separated by exactly one σ-bond from C⁺’s empty p-orbital (3 parallel p-orbitals in a row).',
        'H₂C=CH–CH₂–CH₂⁺, because longer carbon chains spread positive charge further.',
        'Neither is conjugated because conjugation requires two double bonds.'
      ],
      correctIndex: 0,
      explanation: 'In H₂C=CH–CH₂⁺, C1(p)–C2(p)–C3(empty p) form an unbroken 3-atom p-orbital highway. In H₂C=CH–CH₂–CH₂⁺, the middle sp³ –CH₂– lacks a p-orbital and blocks delocalization.'
    }
  },
  {
    id: 'les-goc0-07',
    moduleId: 'p1-goc-zero',
    phase: 1,
    order: 7,
    title: '7. Ring Addresses (ortho, meta, para) & Special Sites (Vinylic, Allylic, Benzylic)',
    contrastLabel: 'Case A: Benzene & Benzylic Sites vs. Case B: Vinylic (ON C=C) vs. Allylic (NEXT to C=C)',
    svgId: 'cc_goc0_positions',
    beginnerText: 'JEE questions constantly test four positional words that sound similar but behave completely differently. On a benzene ring (Case A), the carbon holding the main group is ipso (C1), its immediate neighbors (C2, C6) are ortho, one gap away (C3, C5) are meta, and straight across (C4) is para; an sp³ carbon attached right outside the benzene ring is Benzylic. Around a C=C double bond (Case B), an atom sitting DIRECTLY ON the C=C carbon is Vinylic, whereas the sp³ carbon ONE step NEXT to C=C is Allylic (an α-carbon, Cα)!',
    firstPrinciplesRule: 'Allylic (C=C–C*) and Benzylic (Ar–C*) sp³ sites form resonance-stabilized intermediates (fast reactions), whereas Vinylic (C=C*) and Aryl (Ar*) sp² sites hold groups tightly via partial double-bond character.',
    revisionText: 'ortho = 1,2; meta = 1,3; para = 1,4. Vinylic/Aryl = directly ON sp² C (strong short C–X bond, NO SN1/SN2, vinylic H = 0 hyperconjugation). Allylic/Benzylic = on sp³ C NEXT to π-system (resonance-stabilized C⁺/C•/C⁻, rapid SN1).',
    traps: [
      'Chlorobenzene (C₆H₅–Cl) is an ARYL halide, NOT a benzylic halide! Benzyl chloride is C₆H₅–CH₂–Cl (has a –CH₂– spacer).',
      'Never count vinylic hydrogens (directly on C=C) as α-hydrogens! Only hydrogens on the adjacent sp³ allylic/α-carbon (Cα) count as α-H.'
    ],
    selfCheck: {
      question: 'Why does allyl bromide (H₂C=CH–CH₂–Br) ionize millions of times faster than vinyl bromide (H₂C=CH–Br)?',
      options: [
        'Losing Br⁻ from the sp³ allylic carbon gives a resonance-stabilized allyl carbocation, whereas vinylic C(sp²)–Br is strengthened by partial double-bond character.',
        'Vinyl bromide is too sterically crowded for Br⁻ to leave.',
        'Allyl bromide has a shorter C–Br bond than vinyl bromide.'
      ],
      correctIndex: 0,
      explanation: 'In vinyl bromide, Br’s lone pair conjugates with C=C (partial C=Br⁺ double bond) and vinyl⁺ is unstable. In allyl bromide, Br⁻ leaves an sp³ carbon to form a conjugated, delocalized allyl cation!'
    }
  },
  {
    id: 'les-goc0-08',
    moduleId: 'p1-goc-zero',
    phase: 1,
    order: 8,
    title: '8. Reading Curved Electron-Pushing Arrows (The Golden Law of Mechanisms)',
    contrastLabel: 'Case A: Legal Arrow (Tail = e⁻ Rich → Head = e⁻ Poor) vs. Case B: Illegal H⁺ Arrow',
    svgId: 'cc_goc0_curved_arrows',
    beginnerText: 'Every reaction in Phase 1 and Phase 2 obeys ONE unbreakable arrow law: curved arrows show where a PAIR OF ELECTRONS moves—NEVER where an atom or positive charge moves! Look at Case A: ammonia’s nitrogen has a juicy lone pair (electron-rich δ−), so the arrow’s TAIL starts right on that lone pair and its HEAD points at the δ+ hydrogen of H–Cl. Since H can hold only 1 bond (2e⁻), a second arrow simultaneously pushes the old H–Cl bond pair onto Chlorine. Case B starts an arrow at H⁺—which is 100% illegal because bare H⁺ has ZERO electrons to push!',
    firstPrinciplesRule: 'Curved Arrow Law: Tail ALWAYS originates at an electron source (lone pair or π/σ bond); Head ALWAYS terminates at an electron sink (electrophilic atom or adjacent bond to form π) without exceeding 8 valence electrons on Period-2 atoms.',
    revisionText: 'Full arrowhead (↷) = 2e⁻ pair movement (heterolytic/polar); half-headed fishhook (⇀) = 1e⁻ movement (homolytic radical). Charge conservation: source atom becomes +1 more positive; sink atom becomes −1 more negative. Never exceed 4 bonds on C, N, O!',
    traps: [
      'Never draw an arrow from H⁺, Na⁺, or a carbocation C⁺! Positive sites are ALWAYS arrowheads (receivers), never arrow tails.',
      'Whenever an arrow forms a new bond to an atom that already has a full octet (like H in H–Cl or C in C=O), a second arrow MUST simultaneously break a π or leaving-group σ bond!'
    ],
    selfCheck: {
      question: 'When ethene (H₂C=CH₂) reacts with H⁺, which curved arrow correctly represents the mechanism step, and WHY?',
      options: [
        'Tail starts at the C=C π-bond and head points to H⁺, because curved arrows always move an electron pair from electron-rich source to electron-poor sink.',
        'Tail starts at H⁺ and head points to C=C, showing the proton jumping onto the alkene.',
        'Two arrows point toward each other from H⁺ and C=C.'
      ],
      correctIndex: 0,
      explanation: 'The exposed C=C π-bond holds the 2 electrons (nucleophilic source = tail), and empty-orbital H⁺ accepts them (electrophilic sink = head).'
    }
  },

  // =========================================================================
  // MODULE 1: GOC 1 — ELECTRONIC EFFECTS (8 Progressive Mastery Lessons)
  // =========================================================================
  {
    id: 'les-goc1-01',
    moduleId: 'p1-goc-elec',
    phase: 1,
    order: 1,
    title: '1. Inductive Effect (−I vs. +I) & Rapid Distance Decay',
    contrastLabel: 'Case A: 2-Fluorobutanoic Acid (C-2 F) vs. Case B: 4-Fluorobutanoic Acid (C-4 F)',
    svgId: 'cc_goc1_inductive_decay',
    beginnerText: 'Think of the Inductive Effect (±I) as a tug-of-war transmitted through a chain of single (σ) bonds. In Case A, super-electronegative Fluorine sits right next door (C-2) to –COO⁻, pulling negative charge away through σ-bonds and stabilizing the anion (strong acid, pKₐ 2.6). Move that exact same Fluorine two carbons further down to C-4 (Case B), and its σ-tug fades out like whispers down a hallway—pKₐ jumps to 4.8, almost identical to plain unsubstituted butanoic acid!',
    firstPrinciplesRule: 'Inductive polarization (±I) propagates strictly along σ-bonds via electronegativity differences and decays sharply with distance (negligible beyond 3–4 carbons).',
    revisionText: 'Memorize JEE −I order: −NR₃⁺ > −NO₂ > −CN > −SO₃H > −CHO > −CO− > −COOH > −F > −Cl > −Br > −I > −OCH₃ > −C₆H₅ > −H. +I alkyl order: −O⁻ > −COO⁻ > −C(CH₃)₃ > −CH(CH₃)₂ > −CH₂CH₃ > −CH₃ > −T > −D > −H. Remember Rule: Distance > Number > Power (DNP) for halo-acid inductive problems!',
    traps: [
      'Positively charged −NR₃⁺ (and −NH₃⁺) exerts a STRONGER −I pull than neutral −NO₂ or −F because a full +1 formal charge pulls σ-electrons hardest!',
      'Isotope +I order: Tritium (−CT₃) > Deuterium (−CD₃) > Protium (−CH₃) because shorter, lower-amplitude C–D/C–T vibrations hold electron density slightly closer to carbon.'
    ],
    selfCheck: {
      question: 'Why is 2-chlorobutanoic acid a stronger acid than 3-fluorobutanoic acid even though Fluorine is more electronegative than Chlorine?',
      options: [
        'Inductive pull decays sharply with distance (DNP rule: Distance beats Power)—Cl at C-2 pulls much closer to –COO⁻ than F at C-3.',
        'Chlorine has a stronger −I effect than Fluorine at the same position.',
        'Fluorine exerts a +I electron-donating effect at C-3.'
      ],
      correctIndex: 0,
      explanation: 'Inductive effect drops off drastically with each intervening σ-bond (Distance > Number > Power), so a C-2 chlorine stabilizes –COO⁻ more strongly than a C-3 fluorine.'
    }
  },
  {
    id: 'les-goc1-02',
    moduleId: 'p1-goc-elec',
    phase: 1,
    order: 2,
    title: '2. Resonance / Mesomeric Basics & The Period-2 Octet Boundary',
    contrastLabel: 'Case A: Allyl Cation (Valid 2p Sink) vs. Case B: Vinyl–N⁺Me₃ (Illegal 5-Bond N!)',
    svgId: 'cc_goc1_resonance_octet',
    beginnerText: 'Resonance happens when π-electrons or lone pairs spread across adjacent parallel p-orbitals without moving a single atom! In Case A (H₂C=CH–CH₂⁺), the right carbon has an EMPTY 2p orbital (only 6e⁻), so the C=C π-bond smoothly slides over—sharing the + charge 50:50 across both ends. Now look at the trap in Case B (H₂C=CH–N⁺(CH₃)₃): students see a "+" on Nitrogen and try pushing π-electrons onto N. STOP! Nitrogen already has 4 bonds (8 valence electrons) and ZERO empty orbitals in shell n=2—giving N a 5th bond (10e⁻) violates quantum mechanics!',
    firstPrinciplesRule: 'Valid resonance structures keep all atomic nuclei stationary, conserve net charge and unpaired electrons, and NEVER exceed 8 valence electrons (4 bonds) on second-period elements (B, C, N, O, F).',
    revisionText: 'Resonance Hybrid Stability Rules (in strict priority): (1) Neutral > Charge-separated; (2) MORE covalent π-bonds & COMPLETE 8e⁻ octets on every atom > incomplete 6e⁻ sextet (even if "+" sits on O or N, e.g., CH₃–O⁺=CH₂ > CH₃–O–CH₂⁺!); (3) Negative charge on MORE electronegative atom; (4) Opposite charges closer, like charges apart.',
    traps: [
      '−N⁺(CH₃)₃ has ZERO −M resonance withdrawal because Period-2 Nitrogen has no d-orbitals to accept π-electrons! It acts PURELY by strong −I.',
      'Between R–C⁺=O (8e⁻ on both C and O!) and R–C⁺(=O:)... wait: in acylium [R–C≡O⁺ ↔ R–C⁺=O], R–C≡O⁺ is the MAJOR contributor because every atom has a complete 8e⁻ octet despite "+" being on electronegative Oxygen! Octet completion ALWAYS beats electronegativity!'
    ],
    selfCheck: {
      question: 'In methoxymethyl cation [CH₃–O–CH₂⁺ ↔ CH₃–O⁺=CH₂], which resonance contributor is MORE stable, and WHY?',
      options: [
        'CH₃–O⁺=CH₂, because forming the extra π-bond gives BOTH carbon and oxygen a complete 8-electron octet (octet rule outranks oxygen carrying +1).',
        'CH₃–O–CH₂⁺, because electronegative oxygen can never carry a positive formal charge.',
        'Both contribute 50:50 because they have the same net +1 charge.'
      ],
      correctIndex: 0,
      explanation: 'Completing every atom’s 8-electron octet (forming an extra covalent π-bond in CH₃–O⁺=CH₂) releases far more bond energy than avoiding a formal + charge on oxygen.'
    }
  },
  {
    id: 'les-goc1-03',
    moduleId: 'p1-goc-elec',
    phase: 1,
    order: 3,
    title: '3. +M Donors vs. −M Withdrawers on Benzene (Why Meta Is Untouched!)',
    contrastLabel: 'Case A: Anisole (:OCH₃ → o/p δ−) vs. Case B: Nitrobenzene (−NO₂ → o/p δ+)',
    svgId: 'cc_goc1_benzene_mpush_mpull',
    beginnerText: 'How do you recognize a +M pusher versus a −M puller at one glance? Check the atom attached directly to benzene! If that first atom holds a LONE PAIR (like :OCH₃, :OH, :NH₂ in Case A), it pushes electrons INTO the ring (+M), piling negative charge (δ−) specifically onto the two ortho carbons and the para carbon. If that first atom is double/triple-bonded to a greedier partner (like –N(=O)O, –C≡N, –CH=O in Case B), it sucks π-electrons OUT of the ring (−M), leaving positive holes (δ+) specifically at ortho and para. Notice what NEVER gets resonance charge in either case: META!',
    firstPrinciplesRule: 'Alternating π-bond shifts around a 6-membered benzene ring place ±M resonance charge density EXCLUSIVELY at ortho (C2, C6) and para (C4) carbons; at meta (C3, C5), ±M contribution is strictly ZERO (only ±I operates at meta!).',
    revisionText: '+M strength: −O⁻ > −NH₂ > −NHR > −OH > −OCH₃ > −NHCOCH₃ > −Ph. −M strength: −NO₂ > −CN > −SO₃H > −CHO > −COR > −COOR > −COOH > −CONH₂. Crucial JEE Rule: Resonance (±M) operates ONLY at ortho & para (with equal magnitude at o and p!), NEVER at meta.',
    traps: [
      'At the META position of Anisole (Ph–OCH₃), +M = 0, so ONLY oxygen’s −I pull acts—meaning meta carbon of anisole actually has LESS electron density than plain benzene, while ortho/para have MORE!',
      '−NO (nitroso) and −CH=CH₂ can act as either +M or −M depending on partner demand, whereas −NH₃⁺ and −NR₃⁺ have NO lone pair and NO empty orbital (±M = 0, pure −I).'
    ],
    selfCheck: {
      question: 'In p-nitrophenol vs. m-nitrophenol, why does the –NO₂ group make the para isomer significantly more acidic than the meta isomer?',
      options: [
        'At para, –NO₂ withdraws phenoxide negative charge by BOTH −M resonance and −I inductive pull; at meta, −M is zero so only weaker −I operates.',
        '−NO₂ exerts +M electron donation when placed at the meta position.',
        'Inductive pull (−I) is stronger at para than at meta.'
      ],
      correctIndex: 0,
      explanation: 'Alternating ring arrow-pushing delivers phenoxide negative charge to ortho and para carbons only. A para –NO₂ directly delocalizes that charge (−M + −I), whereas meta –NO₂ can only help via σ-inductive (−I) pull.'
    }
  },
  {
    id: 'les-goc1-04',
    moduleId: 'p1-goc-elec',
    phase: 1,
    order: 4,
    title: '4. The Halogen Paradox (−I > +M Deactivation vs. Ortho/Para Direction)',
    contrastLabel: 'Case A: Anisole (2p–2p Match → +M >> −I) vs. Case B: Chlorobenzene (2p–3p Mismatch → −I > +M)',
    svgId: 'mc_inductive_mesomeric',
    beginnerText: 'Almost every group in organic chemistry follows a simple rule: Resonance (±M) beats Inductive (±I). So why do Halogens (–F, –Cl, –Br, –I) break that rule?! Compare Case A (Anisole) and Case B (Chlorobenzene). Oxygen is a Period-2 atom: its 2p lone pair matches Carbon’s 2p orbital size perfectly (+M wins easily → ring is activated). Chlorine’s lone pair sits in a huge, puffy Period-3 (3p) orbital that overlaps poorly with Carbon’s tiny 2p orbital—so Cl’s σ-pull (−I) beats its weak +M push, slowing reactions down! Yet when an electrophile DOES attack, Cl donates its lone pair (+M) to rescue ortho/para intermediates with an 8e⁻ octet!',
    firstPrinciplesRule: 'In halobenzenes, net −I > +M reduces ground-state ring electron density (deactivating relative to benzene), while +M back-bonding selectively lowers the activation barrier for ortho and para arenium σ-complexes.',
    revisionText: 'Halogens = ONLY common Deactivating Ortho/Para Directors! Wait—memorize the JEE Main Halobenzene EAS Reactivity Order: Benzene > Fluorobenzene > Chlorobenzene > Bromobenzene > Iodobenzene! Why is Ph–F fastest among halobenzenes? Because matched 2p(C)–2p(F) +M back-donation into the o/p carbocation outweighs F’s −I pull!',
    traps: [
      'Students guess Iodobenzene > Chlorobenzene > Fluorobenzene for EAS rate thinking "F has strongest −I"—WRONG! Experimental & NCERT EAS rate is Ph–F > Ph–Cl > Ph–Br > Ph–I because 2p–2p +M overlap in Ph–F best stabilizes the Wheland intermediate!',
      'For acidity of p-halobenzoic acids, net electron withdrawal (σ_p) runs −Cl ≈ −Br > −F because strong 2p–2p +M donation of para-F partially cancels its −I pull!'
    ],
    selfCheck: {
      question: 'All four halobenzenes react SLOWER than benzene with HNO₃/H₂SO₄, yet Fluorobenzene reacts FASTER than Chlorobenzene. Why?',
      options: [
        'Fluorine’s 2p lone pair matches carbon’s 2p orbital size (strong 2p–2p +M stabilization of the ortho/para intermediate), whereas Chlorine suffers poor 2p–3p overlap.',
        'Fluorine is less electronegative than Chlorine.',
        'Chlorobenzene directs electrophiles exclusively to the meta position.'
      ],
      correctIndex: 0,
      explanation: 'While −I > +M makes all halobenzenes slower than benzene, same-shell 2p(F)→2p(C) +M donation stabilizes the rate-determining σ-complex far better than mismatched 3p(Cl)→2p(C) overlap.'
    }
  },
  {
    id: 'les-goc1-05',
    moduleId: 'p1-goc-elec',
    phase: 1,
    order: 5,
    title: '5. Hyperconjugation from Scratch (Step-by-Step α-Hydrogen Counting)',
    contrastLabel: 'Case A: Ethyl Cation (3 α-H) vs. Case B: tert-Butyl Cation (9 α-H)',
    svgId: 'cc_goc1_hyperconj_count',
    beginnerText: 'What rescues an electron-starved carbocation (C⁺) or alkene when NO lone pairs or conjugated π-bonds exist nearby? Neighboring C–H single bonds lend a hand! Step 1: Put your finger on the sp² center (the C⁺ carbon, radical C•, or the TWO carbons of C=C). Step 2: Walk ONE single bond outward to every directly attached sp³ neighbor—those neighbors are your α-carbons (Cα). Step 3: Count ONLY the hydrogens directly bonded to those sp³ Cα atoms! In Case A (CH₃–CH₂⁺), one CH₃ neighbor gives 3 α-H. In Case B ((CH₃)₃C⁺), three CH₃ neighbors give 9 α-H—three times more σ→p electron support!',
    firstPrinciplesRule: 'Filled sp³ Cα–H σ-orbitals partially overlap side-by-side with an adjacent empty 2p orbital (C⁺/C•) or antibonding π* orbital (alkene); Total Hyperconjugative Canonical Forms = (Number of α-H) + 1 (including the base structure, or = Number of α-H no-bond structures).',
    revisionText: '3-Step α-H Algorithm: (1) Highlight sp² system (C⁺, C•, C=C, or benzene ring); (2) Circle ONLY directly attached sp³ carbons (Cα); (3) Sum H atoms directly on those sp³ Cα carbons. Stability of alkyl C⁺ & C•: (CH₃)₃C (9 α-H) > (CH₃)₂CH (6) > CH₃CH₂ (3) > CH₃ (0).',
    traps: [
      'NEVER count hydrogens sitting ON the C⁺ carbon itself (e.g., the 2 H in CH₃–CH₂⁺ are NOT α-H; they lie at 90° nodal plane to the empty p-orbital!).',
      'If Cα is sp² or sp (e.g., phenyl or alkyne), its C–H bonds do NOT hyperconjugate—Cα MUST be sp³!'
    ],
    selfCheck: {
      question: 'Apply the 3-step α-H algorithm to isopropyl carbocation, CH₃–CH⁺–CH₃. How many α-hydrogens stabilize it, and WHY?',
      options: [
        '6 α-hydrogens, because two sp³ –CH₃ α-carbons flank C⁺ (3 + 3 = 6), while the 1 H directly on C⁺ does not count.',
        '7 α-hydrogens, counting all seven hydrogens in the formula C₃H₇⁺.',
        '3 α-hydrogens, because only one methyl group can overlap at a time.'
      ],
      correctIndex: 0,
      explanation: 'Walk 1 bond out from CH⁺ to find two sp³ –CH₃ α-carbons carrying 3 + 3 = 6 α-hydrogens. The hydrogen sitting directly on CH⁺ lies orthogonal to the empty p-orbital and contributes zero hyperconjugation.'
    }
  },
  {
    id: 'les-goc1-06',
    moduleId: 'p1-goc-elec',
    phase: 1,
    order: 6,
    title: '6. Alkene Stability, |ΔH_hydrog|, and Zero-α-H Structural Traps',
    contrastLabel: 'Case A: Propene (3 α-H) vs. Case B: 3,3-Dimethylbut-1-ene (0 α-H Trap!)',
    svgId: 'cc_goc1_alkene_zero_alpha',
    beginnerText: 'Let’s test your α-H detector against JEE Main’s nastiest trap! Look at Case B: (CH₃)₃C–CH=CH₂. Rushing students see nine hydrogens on the tert-butyl group plus three on =CH–CH₂ and yell "9 or 12 α-H!" Let’s slow down and run our 3-step rule: highlight C=C. Walk ONE bond left to find Cα—it is the central quaternary carbon bonded to THREE methyl carbons and ZERO hydrogens! Those 9 methyl hydrogens sit TWO bonds away (β-hydrogens, too far to reach C=C!), and the 3 hydrogens on =CH–CH₂ are vinylic (on C=C itself). True α-H count = ZERO!',
    firstPrinciplesRule: 'Alkene stability increases with (1) conjugation, then (2) sp³ α-H count, then (3) relief of steric clash (isobutene > trans-but-2-ene > cis-but-2-ene); for isomers yielding the SAME alkane, |ΔH_hydrog| is strictly INVERSE to alkene stability.',
    revisionText: 'Zero-Overlap Checklist: Vinylic C=C–H = 0 α-H; β-hydrogens on –C(CH₃)₃ = 0 α-H; Bicyclic bridgehead Cα–H = ~0 overlap (locked orthogonal by Bredt’s rule). C₄H₈ thermodynamic stability: 2-methylpropene > trans-but-2-ene > cis-but-2-ene > but-1-ene.',
    traps: [
      '(CH₃)₃C–CH=CH₂ has ZERO α-hydrogens! Always inspect Cα itself before counting methyls further down the branch.',
      'Only invert |ΔH_hydrog| ↔ stability directly when alkenes hydrogenate to the SAME alkane (or have the same number of π-bonds—a diene always releases ~2× more heat than a mono-alkene!).'
    ],
    selfCheck: {
      question: 'Between (I) but-1-ene (2 α-H), (II) cis-but-2-ene (6 α-H), and (III) trans-but-2-ene (6 α-H)—all three hydrogenating to n-butane—which releases the LEAST heat of hydrogenation |ΔH_hydrog|, and WHY?',
      options: [
        '(III) trans-but-2-ene, because 6 α-H + zero cis methyl steric clash puts it at the lowest starting energy, releasing the least heat to reach n-butane.',
        '(I) but-1-ene, because having fewer α-hydrogens means fewer bonds react with H₂.',
        '(II) cis-but-2-ene, because cis steric strain absorbs heat during hydrogenation.'
      ],
      correctIndex: 0,
      explanation: 'All three reach the exact same floor (n-butane). Since trans-but-2-ene starts at the lowest potential energy (6 α-H, no steric clash), the energy drop |ΔH_hydrog| down to n-butane is smallest!'
    }
  },
  {
    id: 'les-goc1-07',
    moduleId: 'p1-goc-elec',
    phase: 1,
    order: 7,
    title: '7. Steric Inhibition of Resonance (SIR) & Coplanarity',
    contrastLabel: 'Case A: Coplanar 4-Nitro (0° Twist) vs. Case B: Ortho-Flanked 90° SIR Twist',
    svgId: 'mc_sir_twist',
    beginnerText: 'Resonance has one strict geometric demand: all participating p-orbitals must stand parallel like fence posts, which forces planar multi-atom groups (like flat V-shaped –NO₂, –COOH, or –N(CH₃)₂) to lie FLAT in the exact same plane as the benzene ring (Case A). What if we bolt two fat –CH₃ or –t-Bu bumpers onto the carbons right beside –NO₂ (Case B)? Physical collision twists the flat –NO₂ paddle 90° sideways like a revolving door! At 90°, p-orbital overlap drops to cos(90°) = ZERO—switching –NO₂’s −M resonance completely OFF while its σ-bond −I pull keeps working!',
    firstPrinciplesRule: 'Bulky groups ortho to a non-cylindrical, multi-atom π/lone-pair group (–NO₂, –COOH, –COR, –NMe₂) force out-of-plane rotation (SIR), eliminating ±M resonance and reverting partial double bonds to longer pure single bonds.',
    revisionText: 'SIR Effects: (1) C–NO₂ or C–NMe₂ bond LENGTHENS (loses partial double-bond character); (2) Push-pull dipole moment DROPS; (3) 2,6-dimethyl-N,N-dimethylaniline becomes MORE basic than N,N-dimethylaniline (lone pair locked out of ring!); (4) Ortho-substituted benzoic acids become MORE acidic (ortho-effect).',
    traps: [
      'Linear/cylindrical groups like –C≡N and –C≡CH, plus single-atom groups like –F, –Cl, –Br, –I, and small –OH / –NH₂, do NOT suffer SIR because a cylinder looks identical at every rotation angle!',
      'Always check WHICH group is flanked by the methyls! In 3,5-dimethyl-4-nitroaniline, the methyls sit at C3 & C5—flanking C4 (–NO₂), NOT C1 (–NH₂)!'
    ],
    selfCheck: {
      question: 'If bulky tert-butyl groups sit at positions 2 and 6 flanking C-1 in (I) 2,6-di-tert-butylnitrobenzene vs. (II) 2,6-di-tert-butylbenzonitrile (Ar–C≡N), which group loses its −M resonance, and WHY?',
      options: [
        'Only (I) –NO₂ loses −M via SIR; linear –C≡N in (II) has cylindrical two-plane π-symmetry and overlaps at any rotation angle.',
        'Both –NO₂ and –C≡N twist 90° and lose −M resonance.',
        'Only –C≡N loses −M because triple bonds are wider than –NO₂.'
      ],
      correctIndex: 0,
      explanation: 'Planar V-shaped –NO₂ collides with ortho-t-Bu groups and twists 90° out of plane (SIR). Linear rod-like –C≡N has zero ortho bump and cylindrical πx/πy symmetry, so its −M pull is 100% immune to SIR!'
    }
  },
  {
    id: 'les-goc1-08',
    moduleId: 'p1-goc-elec',
    phase: 1,
    order: 8,
    title: '8. The Master GOC Decision Hierarchy (Resolving Competing Effects)',
    contrastLabel: 'Case A: Standard Priority Ladder vs. Case B: The Two Mandatory Exceptions',
    svgId: 'cc_goc1_hierarchy_ladder',
    beginnerText: 'When a JEE Main question throws Resonance, Hyperconjugation, Inductive pull, AND bulky groups into the same problem, beginners freeze because two effects point in opposite directions. Never guess—run this exact 4-rung Tie-Breaker Ladder from top to bottom! Rung 1: Aromaticity (closed 4n+2 loop—strongest force in GOC). Rung 2: Resonance / ±M (especially complete-octet heteroatom back-bonding!). Rung 3: Hyperconjugation (sp³ α-H count). Rung 4: Inductive (±I, weakest tie-breaker). Before finalizing Rung 2, check ONLY TWO overrides: Is it a Halogen (−I > +M)? And did Ortho Bulk twist ±M off (SIR)?',
    firstPrinciplesRule: 'Electronic Dominance Order: Aromaticity >> Resonance (±M) > Hyperconjugation (α-H) > Inductive (±I), subject strictly to (1) Halogens where −I > +M in net density and (2) SIR where ortho steric clash switches planar ±M off.',
    revisionText: 'Classic Showdowns Won by the Ladder: (1) CH₃–O–CH₂⁺ (+M complete octet, Rung 2) beats (CH₃)₃C⁺ (9 α-H, Rung 3) despite O’s −I! (2) p-Methylbenzyl⁺ (3 α-H at para, Rung 3) beats p-tert-butylbenzyl⁺ (0 α-H, +I only, Rung 4) — Baker-Nathan order! (3) Chlorobenzene (−I > +M Override 1) is slower than benzene.',
    traps: [
      'Baker–Nathan Effect: When alkyl groups sit para on a benzyl carbocation (p-R–C₆H₄–CH₂⁺), hyperconjugation (Rung 3: –CH₃ has 3 C–H > –C(CH₃)₃ has 0 C–H) beats inductive +I (Rung 4)!',
      'Reverse Hyperconjugation: –CF₃ and –CCl₃ on benzene lack π-bonds yet pull π-density via strong −I + σ*(C–X) overlap, acting as powerful meta-directing deactivators!'
    ],
    selfCheck: {
      question: 'Use the Master GOC Ladder to compare p-methylbenzyl carbocation vs. p-tert-butylbenzyl carbocation. Which is MORE stable, and WHY?',
      options: [
        'p-Methylbenzyl⁺, because Hyperconjugation (Rung 3: –CH₃ has 3 C–H bonds conjugating through the ring) outranks Inductive +I (Rung 4: –C(CH₃)₃ has 0 α-H).',
        'p-tert-Butylbenzyl⁺, because –C(CH₃)₃ has the strongest +I effect.',
        'Both have identical stability because para groups are too far from –CH₂⁺.'
      ],
      correctIndex: 0,
      explanation: 'Resonance delivers positive charge directly to the para ring carbon. At that para spot, –CH₃ donates via 3 C–H hyperconjugative bonds (Rung 3), beating –C(CH₃)₃ which has 0 C–H bonds and only weaker +I (Rung 4).'
    }
  },

  // =========================================================================
  // REMAINING PHASE 1 & PHASE 2 MODULES (Full Contrasting-Case Schema)
  // =========================================================================

  // --- GOC 2: Intermediate Stability ---
  {
    id: 'les-goc2-01',
    moduleId: 'p1-goc-inter',
    phase: 1,
    order: 1,
    title: '1. Carbocation Stability: Complete-Octet Back-Bonding & Bredt’s Bridgehead Trap',
    contrastLabel: 'Case A: CH₃–O–CH₂⁺ (8e⁻ Octet Back-Bonding) vs. (CH₃)₃C⁺ (6e⁻ Sextet)',
    svgId: 'mc_carbocation_octet',
    beginnerText: 'Every carbocation (C⁺) suffers from having only 6 valence electrons around carbon. Hyperconjugation from 9 α-hydrogens in (CH₃)₃C⁺ helps cushion that + charge, BUT carbon still has an incomplete 6e⁻ sextet. Put an oxygen atom with a lone pair right next to CH₂⁺ (CH₃–O–CH₂⁺), and oxygen drops a lone pair into carbon’s empty p-orbital to form CH₃–O⁺=CH₂—giving EVERY single atom a full 8-electron octet! Meanwhile, at a rigid bicyclic bridgehead, C⁺ cannot even flatten to 120° sp² (Bredt’s Rule), making it catastrophically unstable.',
    firstPrinciplesRule: 'Carbocations stabilize fastest via aromaticity (tropylium 6π) or complete-octet heteroatom 2p→2p back-bonding (CH₃OCH₂⁺), followed by allylic/benzylic resonance and α-H hyperconjugation, while non-planar bridgehead cations violate Bredt’s Rule.',
    revisionText: 'Master Carbocation Order: Cyclopropylmethyl / Tropylium (6π) / CH₃OCH₂⁺ (octet) > Ph₃C⁺ > Ph₂CH⁺ > (CH₃)₃C⁺ (9 α-H) > PhCH₂⁺ ≈ Allyl⁺ > 2° > 1° >> Vinyl⁺ / Aryl⁺ / Bridgehead⁺.',
    traps: [
      'CH₃–O–CH₂⁺ is far MORE stable than (CH₃)₃C⁺ despite oxygen’s −I pull—2p→2p complete-octet resonance easily crushes −I!',
      'Bicyclo[2.2.1]hept-1-yl⁺ is a 3° carbon yet LESS stable than even a 1° carbocation because cage rigidity blocks planar sp² geometry.'
    ],
    selfCheck: {
      question: 'Why is methoxymethyl cation (CH₃–O–CH₂⁺) more stable than tert-butyl cation ((CH₃)₃C⁺)?',
      options: [
        'Oxygen’s 2p lone pair donates into CH₂⁺’s empty 2p orbital (CH₃–O⁺=CH₂), giving every atom a complete 8-electron octet.',
        'Oxygen exerts a strong +I inductive push through the C–O σ-bond.',
        'CH₃–O–CH₂⁺ has more α-hydrogens than (CH₃)₃C⁺.'
      ],
      correctIndex: 0,
      explanation: '2p(O)→2p(C⁺) back-bonding forms an oxonium π-bond that completes the 8-electron octet on every atom, releasing far more energy than 9-α-H hyperconjugation.'
    }
  },
  {
    id: 'les-goc2-02',
    moduleId: 'p1-goc-inter',
    phase: 1,
    order: 2,
    title: '2. Carbanion Stability: Vacant 3d Orbitals (⁻CCl₃ vs. ⁻CF₃) & % s-Character',
    contrastLabel: 'Case A: ⁻CCl₃ (2p → Vacant 3d Relief) vs. Case B: ⁻CF₃ (No 2d + Lone-Pair Clash)',
    svgId: 'mc_carbanion_3d',
    beginnerText: 'A carbanion (:C⁻) is overcrowded with negative charge, so it loves anything that pulls electrons away. If you only knew Inductive pull (−I), you would bet money that three Fluorines stabilize ⁻CF₃ better than three Chlorines stabilize ⁻CCl₃. Surprise—CHCl₃ is 10,000× MORE acidic than CHF₃! Why? Chlorine lives in Period 3 and owns empty 3d orbitals: carbon’s lone pair spills directly into three roomy 3d orbitals (pπ–dπ delocalization). Period-2 Fluorine has NO 2d orbitals at all, so ⁻CF₃ relies only on σ-pull while F’s tight 2p lone pairs repel C⁻!',
    firstPrinciplesRule: 'Carbanion stability increases with aromaticity (C₅H₅⁻), −M conjugation, Period-3 vacant 3d back-bonding (⁻CCl₃ > ⁻CF₃), increasing % s-character (sp > sp² > sp³), and −I withdrawal.',
    revisionText: 'Carbanion Checkpoints: (1) ⁻CCl₃ > ⁻CF₃ (2p→3d resonance beats F’s −I); (2) HC≡C⁻ (sp, 50% s) > C₆H₅⁻ > H₂C=CH⁻ (sp², 33% s) > RCH₂⁻ (sp³, 25% s); (3) Homolytic C–H BDE is strictly INVERSE to free-radical stability.',
    traps: [
      '⁻CCl₃ > ⁻CF₃ is one of JEE Main’s top 5 most repeated intermediate traps (explains why haloform CHCl₃ deprotonates rapidly in aq. NaOH to form :CCl₂!).',
      'When asked for C–H Bond Dissociation Energy (BDE), remember: MORE stable radical = EASIER to break = SMALLER BDE!'
    ],
    selfCheck: {
      question: 'Why is chloroform (CHCl₃) significantly more acidic than fluoroform (CHF₃)?',
      options: [
        'Conjugate base ⁻CCl₃ delocalizes negative charge into chlorine’s vacant 3d orbitals (2p→3d), whereas Period-2 fluorine lacks 2d orbitals.',
        'Chlorine has a stronger −I inductive effect than Fluorine.',
        '⁻CF₃ is destabilized by +M donation only without −I pull.'
      ],
      correctIndex: 0,
      explanation: 'Resonance delocalization of C(2p) lone-pair density into three vacant Cl(3d) orbitals in ⁻CCl₃ far outweighs fluorine’s stronger −I σ-pull in ⁻CF₃.'
    }
  },

  // --- GOC 3: Acidity & Basicity ---
  {
    id: 'les-goc3-01',
    moduleId: 'p1-goc-acid',
    phase: 1,
    order: 1,
    title: '1. Equivalent vs. Non-Equivalent Conjugate-Base Resonance & NaHCO₃ Test',
    contrastLabel: 'Case A: Carboxylate RCOO⁻ (2 Equal Oδ−) vs. Case B: Phenoxide PhO⁻ (Carbon δ−)',
    svgId: 'mc_conjugate_base_res',
    beginnerText: 'To compare two acids, NEVER stare at the neutral acids—pull off H⁺ and ask which leftover anion (conjugate base) feels more comfortable! Both acetate (CH₃COO⁻, Case A) and phenoxide (C₆H₅O⁻, Case B) have resonance—in fact, phenoxide has 5 resonance structures while acetate has only 2! Why does acetic acid crush phenol by 100,000× (pKₐ 4.76 vs 10.0)? Because in acetate, both resonance forms are IDENTICAL, parking negative charge 100% on two electronegative Oxygens. Three of phenoxide’s structures dump negative charge onto reluctant Carbon atoms while disrupting benzene’s aromaticity!',
    firstPrinciplesRule: 'Two equivalent resonance hybrids sharing negative charge across electronegative oxygens (RCOO⁻, RSO₃⁻) stabilize a conjugate base vastly better than non-equivalent hybrids placing negative charge on carbon (PhO⁻).',
    revisionText: 'pKₐ Ladder: RSO₃H (<1) < Picric acid (0.4) < HCOOH (3.75) < PhCOOH (4.2) < CH₃COOH (4.76) < H₂CO₃ (6.4) < p-Nitrophenol (7.1) < Phenol (10.0) < H₂O (15.7) < ROH (16–18) < HC≡CH (25). NaHCO₃ CO₂↑ rule: ONLY acids with pKₐ < 6.4 (stronger than H₂CO₃)!',
    traps: [
      'p-Nitrophenol (pKₐ 7.1) and o-nitrophenol (7.2) DO NOT evolve CO₂ with NaHCO₃; 2,4,6-trinitrophenol (Picric acid, pKₐ 0.4) DOES despite lacking a –COOH group!',
      'In R–COOH + NaH¹⁴CO₃ → RCOONa + H₂O + ¹⁴CO₂↑, the CO₂ carbon comes 100% from bicarbonate, NEVER from the acid!'
    ],
    selfCheck: {
      question: 'Phenoxide ion has 5 resonance contributors whereas carboxylate ion has only 2. Why is a carboxylic acid ~10⁵ times stronger than phenol?',
      options: [
        'Carboxylate’s 2 resonance forms are equivalent and keep negative charge strictly on electronegative oxygen, whereas phenoxide puts negative charge on less electronegative ring carbons.',
        'Having fewer resonance structures always increases stability.',
        'Phenol’s O–H bond is longer than a carboxylic acid O–H bond.'
      ],
      correctIndex: 0,
      explanation: 'Quality of delocalization beats raw count: two equivalent O(−1/2) structures stabilize charge far better than pushing −1 onto carbon atoms.'
    }
  },
  {
    id: 'les-goc3-02',
    moduleId: 'p1-goc-acid',
    phase: 1,
    order: 2,
    title: '2. Ortho-Effect in Benzoic Acids vs. Ortho-Substituted Anilines',
    contrastLabel: 'Case A: Coplanar PhCOO⁻ (Ring Disrupts C=O) vs. Case B: Ortho-Twisted ArCOO⁻',
    svgId: 'mc_sir_ortho_benzoic',
    beginnerText: 'In plain benzoate (Case A), the benzene ring lies flat next to –COO⁻ and pushes π-electrons into the carbonyl carbon—distracting the carbonyl from sharing negative charge equally across its two oxygens. Now stick almost ANY substituent (–NO₂, –Cl, –CH₃, even +M –OCH₃!) at the ortho position (Case B): steric bumping twists –COO⁻ perpendicular to the ring (SIR), cutting off benzene’s unwanted push so –COO⁻ stabilizes itself cleanly! Thus ortho-benzoic acids are STRONGER acids than benzoic acid.',
    firstPrinciplesRule: 'Ortho substitution on benzoic acid twists –COOH/–COO⁻ out of the ring plane (SIR), boosting acidity above benzoic acid regardless of ±M nature; on 1° anilines, ortho substitution crowds ArNH₃⁺ hydration (SIP/ortho-effect), lowering basicity.',
    revisionText: 'Nitrobenzoic acidity: ortho > para > meta > benzoic. Nitrophenol acidity (NO ortho-effect; ortho has intra-H-bond holding H⁺!): para > ortho > meta > phenol. Bulky 3° 2,6-dimethyl-N,N-dimethylaniline: SIR twists –NMe₂ out of plane → MORE basic than PhNMe₂!',
    traps: [
      'Do NOT apply the benzoic-acid ortho-effect to phenols! In nitrophenols, p-nitrophenol (pKₐ 7.1) beats o-nitrophenol (7.2) because ortho intramolecular H-bonding slightly holds H⁺ back.',
      'Even o-toluic acid (ortho-CH₃) and o-methoxybenzoic acid (ortho-OCH₃) are MORE acidic than unsubstituted benzoic acid!'
    ],
    selfCheck: {
      question: 'Contrast o-nitrobenzoic acid vs. p-nitrobenzoic acid, and o-nitrophenol vs. p-nitrophenol. Which isomer wins acidity in each pair?',
      options: [
        'o-Nitrobenzoic acid beats p-nitrobenzoic acid (SIR ortho-effect), whereas p-nitrophenol beats o-nitrophenol (ortho intramolecular H-bond holds H⁺).',
        'Ortho wins in both pairs due to stronger −I proximity.',
        'Para wins in both pairs because steric hindrance blocks ionization at ortho.'
      ],
      correctIndex: 0,
      explanation: 'SIR twists –COOH in o-nitrobenzoic acid (boosting Kₐ), whereas flat –OH in o-nitrophenol chelates with –NO₂ via an intramolecular H-bond, making p-nitrophenol slightly stronger.'
    }
  },
  {
    id: 'les-goc3-03',
    moduleId: 'p1-goc-acid',
    phase: 1,
    order: 3,
    title: '3. Aqueous vs. Gas-Phase Aliphatic Amine Basicity (2-3-1 vs. 2-1-3)',
    contrastLabel: 'Gas Phase (3° > 2° > 1°) vs. Water Ethyl (2° > 3° > 1°) vs. Water Methyl (2° > 1° > 3°)',
    svgId: 'mc_amine_solvation',
    beginnerText: 'A base grabs H⁺ to become a positively charged ammonium ion (R–NH₃⁺). In empty space (Gas Phase), more alkyl groups mean stronger +I electron push onto N, so 3° > 2° > 1° > NH₃—simple! Drop those amines into WATER, and a second force fights back: water molecules love wrapping H-bonds around N⁺–H hydrogens to stabilize the cation! A 1° ion (RNH₃⁺) offers 3 H-bond hooks while a crowded 3° ion (R₃NH⁺) offers only 1. Those two opposite trends always peak in the middle at 2° amines!',
    firstPrinciplesRule: 'In gas phase, pure +I/polarizability gives 3° > 2° > 1° > NH₃; in water, balancing +I push against H₂O hydration of the conjugate ammonium ion yields 2° > 3° > 1° > NH₃ for Ethyl and 2° > 1° > 3° > NH₃ for Methyl.',
    revisionText: 'Memory Codes in Water: Ethyl = 231 ((C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃); Methyl = 213 ((CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃). Strongest neutral organic base: Guanidine HN=C(NH₂)₂ (protonated cation has 3 identical equivalent resonance structures!).',
    traps: [
      'Always read whether the JEE prompt specifies "in gas phase / non-aqueous vapor" (3° > 2° > 1°) versus "in aqueous solution" (231 Ethyl / 213 Methyl)!',
      'Basicity by N hybridization (localized lone pairs): sp³ (RNH₂) > sp² (Pyridine / imine) > sp (R–C≡N, virtually non-basic).'
    ],
    selfCheck: {
      question: 'Why does trimethylamine (CH₃)₃N drop below methylamine CH₃NH₂ in water (2° > 1° > 3°), whereas triethylamine (C₂H₅)₃N stays above ethylamine (2° > 3° > 1°)?',
      options: [
        'Three small methyls provide weaker +I donation than three ethyls, so poor hydration of 3° (CH₃)₃NH⁺ (only 1 N–H bond) drops it below well-hydrated CH₃NH₃⁺ (3 N–H bonds).',
        'Trimethylamine has no lone pair on nitrogen in water.',
        'Methyl groups exert a −I electron-withdrawing effect in water.'
      ],
      correctIndex: 0,
      explanation: 'In methylamines, hydration stabilization (1° > 2° > 3°) outweighs weak methyl +I at 3°, pushing 1° ahead of 3°. Stronger +I from three ethyl groups keeps Et₃N ahead of EtNH₂.'
    }
  },

  // --- GOC 4: Aromaticity ---
  {
    id: 'les-goc4-01',
    moduleId: 'p1-goc-arom',
    phase: 1,
    order: 1,
    title: '1. Hückel (4n+2)π Aromaticity vs. 4nπ Anti-Aromaticity vs. Tub Escape',
    contrastLabel: '6π Benzene (Aromatic) vs. Non-Planar Tub C₈H₈ (Non-Aromatic) vs. Planar 4π (Anti-Aromatic)',
    svgId: 'mc_huckel_orbitals',
    beginnerText: 'Not every ring with alternating double bonds is stabilized like benzene! Quantum molecular orbitals reward planar, unbroken p-orbital loops holding 2, 6, 10, 14... (4n + 2) π-electrons (Aromatic), but severely PUNISH planar loops holding 4, 8, 12... (4n) π-electrons (Anti-Aromatic—even less stable than open chains!). In fact, 4n anti-aromaticity is so painful that if a ring is flexible enough (8 carbons or larger, like Cyclooctatetraene C₈H₈ with 8π), it folds into a 3D bathtub shape just to break p-orbital overlap and escape into harmless Non-Aromaticity!',
    firstPrinciplesRule: 'Stability strictly follows Aromatic [cyclic, planar, unbroken p-loop, (4n+2)π] > Non-Aromatic [acyclic, sp³ break, or non-planar tub] > Anti-Aromatic [cyclic, forced planar, unbroken p-loop, 4nπ].',
    revisionText: 'COT Trap: Neutral C₈H₈ = Non-aromatic (tub); C₈H₈ + 2K → [C₈H₈]²⁻ (10π) = Planar Aromatic! Acidity/Ionization: Cyclopentadiene pKₐ ≈ 16 (forms 6π aromatic C₅H₅⁻); 3-Bromocyclopropene + AgNO₃ → instant AgBr↓ (forms 2π aromatic C₃H₃⁺, n=0!).',
    traps: [
      'NEVER call Cyclooctatetraene (C₈H₈) anti-aromatic! Only small rigid 4n rings forced flat (cyclobutadiene 4π, cyclopentadienyl cation C₅H₅⁺ 4π) are anti-aromatic; C₈H₈ puckers into a non-aromatic tub.',
      'For n = 0 in (4n + 2), 2 π-electrons IS a valid Hückel aromatic number (cyclopropenium cation [C₃H₃]⁺)!'
    ],
    selfCheck: {
      question: 'Why does cyclopenta-1,3-diene have pKₐ ≈ 16 (nearly as acidic as water!), whereas cycloheptatriene has pKₐ ≈ 36?',
      options: [
        'Deprotonating cyclopentadiene creates a planar 6π (4n+2) aromatic anion [C₅H₅]⁻, whereas deprotonating cycloheptatriene gives an 8π (4n) system.',
        '5-membered rings have stronger −I inductive pull than 7-membered rings.',
        'Cyclopentadiene is anti-aromatic before losing H⁺.'
      ],
      correctIndex: 0,
      explanation: 'Neutral cyclopentadiene has an sp³ CH₂ (non-aromatic); losing H⁺ puts 2e⁻ into a p-orbital to complete a super-stable 6π Hückel aromatic sextet!'
    }
  },
  {
    id: 'les-goc4-02',
    moduleId: 'p1-goc-arom',
    phase: 1,
    order: 2,
    title: '2. Heterocycle Lone-Pair Orbitals: Pyridine vs. Pyrrole',
    contrastLabel: 'Case A: Pyridine (sp² Lone Pair Outside 6π) vs. Case B: Pyrrole (p Lone Pair Locked Inside 6π)',
    svgId: 'mc_heterocycle_lonepairs',
    beginnerText: 'When a Nitrogen or Oxygen sits inside an aromatic ring, how do you know whether to count its lone pair toward (4n + 2) π-electrons? Use the "One Orbital Per Atom" rule! Each ring atom can donate AT MOST ONE perpendicular p-orbital to the aromatic loop. In Pyridine (Case A), nitrogen ALREADY participates in a ring C=N double bond—so its p-orbital is already busy! Therefore, Pyridine’s lone pair points outward in a flat sp² orbital (NOT counted in 6π, totally free to grab H⁺ as a good base). In Pyrrole (Case B), nitrogen has only single bonds, so its lone pair MUST sit in the p-orbital to complete 6π—grabbing H⁺ would wreck aromaticity!',
    firstPrinciplesRule: 'If a ring heteroatom already forms a ring π-bond (Pyridine), its lone pair occupies an external sp² orbital (excluded from π-count, basic); if it has only single bonds (Pyrrole, Furan), one lone pair occupies the p-orbital (counted in 6π, non-basic).',
    revisionText: 'Basicity: Piperidine (sp³ localized, non-aromatic) > Pyridine (sp² localized outside 6π) >> Pyrrole (2p lone pair locked inside 6π aromatic sextet). Furan/Thiophene (:O:/:S: have 2 lone pairs): ONE goes into p (6π), ONE stays outside in sp²!',
    traps: [
      'Students count Pyridine’s lone pair + 3 double bonds = "8π anti-aromatic"—DEAD WRONG! Pyridine’s 3 double bonds already supply 6π; the lone pair sits orthogonal in sp²!',
      'Quasi-aromatic ketones (cyclopropenone, tropone) polarize C=O → C⁺–O⁻ to make their rings 2π or 6π aromatic, giving huge dipole moments.'
    ],
    selfCheck: {
      question: 'Why is Pyridine ~10⁵ times more basic than Pyrrole?',
      options: [
        'Pyridine’s lone pair sits in an external sp² orbital orthogonal to the 6π ring (protonation preserves aromaticity), whereas protonating Pyrrole’s p-orbital lone pair destroys its 6π aromaticity.',
        'Pyridine’s nitrogen is sp³-hybridized while Pyrrole’s is sp-hybridized.',
        'Pyrrole is non-aromatic before protonation.'
      ],
      correctIndex: 0,
      explanation: 'Protonating Pyridine leaves its 6π sextet completely intact; protonating Pyrrole steals 2e⁻ from the 6π sextet, costing huge aromatic stabilization energy.'
    }
  },

  // --- IUPAC Nomenclature ---
  {
    id: 'les-iupac-01',
    moduleId: 'p1-iupac',
    phase: 1,
    order: 1,
    title: '1. Principal Functional Group Priority & Oxo vs. Formyl Prefixes',
    contrastLabel: 'Principal Suffix Claiming C-1 vs. Demoted Prefix Substituents',
    svgId: 'mc_iupac_priority',
    beginnerText: 'When a molecule wears two or three functional groups at once, only ONE can be king! Look up the IUPAC Priority Ladder: the single highest-ranking group claims the main ending (suffix, like -oic acid or -oate) and gets the lowest possible carbon number. Every lower-ranking group gets demoted to a front prefix (like hydroxy- for –OH, or oxo- for >C=O). Watch the aldehyde trap: if –CHO is demoted and its carbon IS counted in your numbered chain, call it "oxo"; if –CHO hangs off a ring where its carbon is NOT counted in the parent, call it "formyl"!',
    firstPrinciplesRule: 'Numbering priority follows: Principal Functional Group > Unsaturation (C=C / C≡C combined lowest locant set) > Longest/Most-Substituted Chain > Alphabetical Substituent Tie-Break.',
    revisionText: 'Priority: −COOH > −SO₃H > −COOR > −COCl > −CONH₂ > −CN > −CHO > >C=O > −OH > −NH₂ > (= / ≡). Excluded C prefixes: –CHO outside ring = formyl; –CN outside = cyano. 3+ identical –COOH on chain → exclude all carboxyl C (propane-1,2,3-tricarboxylic acid).',
    traps: [
      'Never use "keto" in strict modern IUPAC options when "oxo" is present; use "formyl" ONLY when the –CHO carbon is excluded from the parent carbon count!',
      'In cycloalkenes, C-1 and C-2 MUST pass consecutively through BOTH carbons of the double bond before reaching adjacent substituents.'
    ],
    selfCheck: {
      question: 'In 3-formylcyclohexanecarboxylic acid, why is the –CHO group named "formyl" instead of "oxo"?',
      options: [
        'Because –COOH outranks –CHO, and the aldehyde’s carbon atom lies outside the 6-carbon parent cyclohexane ring.',
        'Because aldehydes are always named "formyl" even in straight-chain keto-acids.',
        'Because –CHO has higher priority than –COOH.'
      ],
      correctIndex: 0,
      explanation: '"Oxo" means =O double-bonded to a carbon ALREADY counted inside the parent chain; "formyl" denotes an entire –CH=O carbon+oxygen unit attached outside the parent ring.'
    }
  },
  {
    id: 'les-iupac-02',
    moduleId: 'p1-iupac',
    phase: 1,
    order: 2,
    title: '2. Ene vs. Yne Multiple-Bond Locant Tie-Breaker',
    contrastLabel: 'Case A: Symmetric Tie {1,4} vs {1,4} (Ene Wins) vs. Case B: Asymmetric {1,3} < {2,4} (Lowest Wins)',
    svgId: 'mc_iupac_eneyne',
    beginnerText: 'Students lose easy marks on molecules containing BOTH a double bond and a triple bond because they memorize a half-truth ("double bond beats triple bond"). Here is the real 2-step rule: FIRST compare the multiple-bond number sets from left-to-right vs right-to-left without caring which is double or triple! In Case B (HC≡C–CH=CH–CH₃), starting at the triple bond gives {1,3}, which beats {2,4} at the very first number (1 < 2)—so triple bond gets C-1 (pent-3-en-1-yne)! ONLY when both ends tie at the exact same numbers (Case A: {1,4} vs {1,4}) does double bond win C-1 alphabetically (pent-1-en-4-yne)!',
    firstPrinciplesRule: 'Minimize the first point of difference in the combined unsaturation locant set first; award C-1 to the double bond (−ene) ONLY when both numbering directions produce identical unsaturation locant sets.',
    revisionText: 'H₂C=CH–CH₂–C≡CH → {1,4} tie → pent-1-en-4-yne (drop terminal "e" of -ene before -yne!). CH₃–CH=CH–C≡CH → {1,3} < {2,4} → pent-3-en-1-yne ("en" is still written before "yne" in the name even when yne has locant 1!).',
    traps: [
      'Even when the triple bond gets locant 1 (pent-3-en-1-yne), "-en-" is ALWAYS written ahead of "-yne" in the word order!',
      'Always drop the final "e" of "-ene" when followed by "-yne" (write "-en-4-yne", never "-ene-4-yne").'
    ],
    selfCheck: {
      question: 'Why is CH₃–CH=CH–C≡CH named pent-3-en-1-yne instead of pent-2-en-4-yne?',
      options: [
        'Numbering from the triple-bond terminal gives unsaturation locants {1,3}, which is lower at the first point of difference than {2,4}; ene beats yne ONLY on a locant tie.',
        'Triple bonds always have higher IUPAC priority than double bonds.',
        'Methyl groups must always receive the highest carbon number C-5.'
      ],
      correctIndex: 0,
      explanation: 'Lowest unsaturation locant set ({1,3} vs {2,4}) always takes precedence; alphabetical preference for -ene applies only when both directions tie (like {1,4} vs {1,4}).'
    }
  },

  // --- Basic Isomerism ---
  {
    id: 'les-isom-01',
    moduleId: 'p1-isom',
    phase: 1,
    order: 1,
    title: '1. Keto–Enol Tautomerism & Chelated Intramolecular H-Bonding',
    contrastLabel: 'Case A: Simple Ketone (<0.01% Enol) vs. Case B: Chelated β-Diketone (~76% Enol)',
    svgId: 'mc_keto_enol_hbond',
    beginnerText: 'If an sp³ carbon next to C=O holds an α-hydrogen, that proton can hop onto oxygen while the π-bond shifts (Keto ⇌ Enol). For ordinary acetone, >99.99% stays Keto because a C=O double bond is much stronger than C=C. Why does acetylacetone (Case B) flip to 76% Enol?! Because shifting one C=O into C=C–OH creates TWO bonuses at once: conjugated C=C–C=O resonance AND a cozy 6-membered intramolecular hydrogen-bond ring!',
    firstPrinciplesRule: 'Keto–enol equilibrium favors keto unless enolization creates full aromaticity (phenol ~100%) or simultaneous π-conjugation + 6-membered intramolecular H-bonding (β-diketones > β-keto-esters >> simple ketones).',
    revisionText: 'Enol % Order: Phenol (~100%, aromatic) > Acetylacetone (~76%, conjugation + strong H-bond) > Acetoacetic ester (~8%, ester –OEt cross-competes with C=O) > Acetone (~10⁻⁴%). Zero enol if no enolizable sp³ α-H (PhCHO, PhCOPh, bridgehead α-C).',
    traps: [
      'Acetylacetone (~76% enol) beats ethyl acetoacetate (~8% enol) because the ester –OEt lone pair cross-conjugates into C=O, weakening C=O and reducing enol stabilization.',
      'Tautomers are real constitutional isomers (H atom moves!), NOT resonance structures.'
    ],
    selfCheck: {
      question: 'Why does acetylacetone have ~76% enol content while ethyl acetoacetate has only ~8% enol?',
      options: [
        'In the ester, –OEt lone-pair cross-conjugation satisfies the ester carbonyl, reducing drive to enolize and weakening intramolecular H-bond chelation compared to a second ketone.',
        'Ethyl acetoacetate has zero α-hydrogens between the two carbonyls.',
        'Esters cannot form hydrogen bonds.'
      ],
      correctIndex: 0,
      explanation: 'Ester cross-resonance (–O⁺=C(O⁻)–) stabilizes the keto-ester form and alters H-bond strength, keeping its enol fraction (~8%) well below acetylacetone (~76%).'
    }
  },
  {
    id: 'les-isom-02',
    moduleId: 'p1-isom',
    phase: 1,
    order: 2,
    title: '2. Meso Internal Compensation vs. Racemic Mixtures & Chiral Allenes',
    contrastLabel: 'Meso Mirror Plane (σ, Single Achiral Molecule) vs. Orthogonal Chiral Allene (No Chiral C!)',
    svgId: 'mc_stereochem_meso',
    beginnerText: 'Beginners memorize "chiral carbons = optically active"—and fall straight into two JEE traps! First, meso-tartaric acid has TWO chiral carbons (2R, 3S), yet its top half is the exact mirror reflection of its bottom half (internal mirror plane σ)—canceling light rotation inside ONE single pure molecule (cannot be resolved!). Second, penta-2,3-diene (CH₃–CH=C=CH–CH₃) has ZERO chiral sp³ carbons, yet because its central =C= holds the left and right ends at 90°, it has no mirror plane at all—making it CHIRAL and optically active!',
    firstPrinciplesRule: 'Optical activity requires the absence of an internal plane (σ) or center (i) of symmetry: meso compounds are achiral via internal compensation (non-resolvable), racemates are 1:1 d/l mixtures (external compensation, resolvable), and even-double-bond cumulenes (a≠b)C=C=C(c≠d) are axially chiral.',
    revisionText: 'CIP E/Z Priority: By atomic number Z of directly attached atom (Br > Cl > O > N > C > D > H); multiple bonds duplicate atoms (–CHO = C(O,O,H) > –CH₂OH = C(O,H,H)). Symmetrical n=2 stereoisomers (2,3-dichlorobutane) = 3 total (d, l, meso), NOT 4!',
    traps: [
      'Meso-tartaric acid CANNOT be resolved into d and l isomers because it is a single pure achiral compound; racemic (±)-tartaric acid CAN be resolved.',
      'EVEN number of cumulated = bonds (C=C=C, 2 double bonds) → orthogonal terminals → Optical Isomerism (NO cis/trans); ODD number (C=C=C=C, 3 double bonds) → coplanar terminals → cis/trans GI!'
    ],
    selfCheck: {
      question: 'Why does symmetrical 2,3-dichlorobutane have 3 stereoisomers instead of 2² = 4?',
      options: [
        'Because (2R,3S) and (2S,3R) share an internal mirror plane σ and are superimposable—collapsing into 1 optically inactive meso isomer alongside the (2R,3R)/(2S,3S) enantiomeric pair.',
        'Because C–Cl bonds rotate too slowly to form enantiomers.',
        'Because 2,3-dichlorobutane has only one chiral center.'
      ],
      correctIndex: 0,
      explanation: 'Identical ends create an internal symmetry plane when one center is R and the other is S, merging two of the four theoretical combinations into one achiral meso compound (2 + 1 = 3).'
    }
  },

  // --- Biomolecules (NCERT) ---
  {
    id: 'les-bio-01',
    moduleId: 'p1-bio',
    phase: 1,
    order: 1,
    title: '1. Glycosidic Linkages: Reducing (Maltose/Lactose) vs. Non-Reducing (Sucrose)',
    contrastLabel: 'Case A: Sucrose (Both C1 & C2 Anomeric Locked) vs. Case B: Maltose/Lactose (Free C1 Hemiacetal)',
    svgId: 'mc_sugar_glycosidic',
    beginnerText: 'How do you tell if a sugar reduces Tollens’/Fehling’s reagents and mutarotates? Check its "anomeric" door-hinge carbon (C-1 in aldoses like glucose; C-2 in ketoses like fructose). If at least ONE ring still has a free hemiacetal –OH on that hinge carbon (Case B: Maltose α-1,4 and Lactose β-1,4), the ring swings open in water to expose a free –CHO aldehyde → REDUCING! In Sucrose (Case A), glucose’s C-1 door connects directly to fructose’s C-2 door—padlocking BOTH hinges shut → NON-REDUCING!',
    firstPrinciplesRule: 'A carbohydrate is reducing and exhibits mutarotation if and only if it possesses at least one unlocked hemiacetal/hemiketal anomeric –OH; capital D/L checks ONLY the bottom-most chiral –OH on Fischer projection (Right = D) independently of (+)/(−) optical rotation.',
    revisionText: 'Sucrose = α-D-Glc(C1)–O–(C2)β-D-Fru (Non-reducing, no mutarotation; dextrorotatory +66.5° hydrolyzes to +52.5° Glc and −92.4° Fru → net negative "invert sugar"). Maltose = α-D-Glc(1→4)α-D-Glc (Reducing). Lactose = β-D-Gal(1→4)β-D-Glc (Reducing).',
    traps: [
      'Fructose is a ketose yet STILL reduces Tollens’ and Fehling’s solutions because mild alkali tautomerizes fructose via an enediol intermediate into glucose/mannose!',
      'D-(−)-Fructose belongs to the D-family (C-5 –OH on right) even though it rotates plane-polarized light strongly to the left (−92.4°)!'
    ],
    selfCheck: {
      question: 'Why does Sucrose fail both Tollens’ test and mutarotation, while Maltose passes both?',
      options: [
        'Sucrose links C-1 of α-D-glucose directly to C-2 of β-D-fructose, locking both anomeric carbons with zero free hemiacetal/hemiketal groups; Maltose (α-1,4) keeps one free C-1 hemiacetal.',
        'Sucrose contains no oxygen atoms in its ring.',
        'Maltose is a monosaccharide whereas sucrose is a polysaccharide.'
      ],
      correctIndex: 0,
      explanation: 'Locking both anomeric centers (Glc C-1 and Fru C-2) in an acetal/ketal bridge prevents ring opening in aqueous solution, eliminating reducing power and mutarotation.'
    }
  },
  {
    id: 'les-bio-02',
    moduleId: 'p1-bio',
    phase: 1,
    order: 2,
    title: '2. NCERT D-Glucose Diagnostic Reactions & Nucleic Acid Sugar/Base Pairs',
    contrastLabel: 'Mild Br₂/H₂O (Gluconic) vs. Strong HNO₃ (Saccharic) vs. HI/Δ (n-Hexane)',
    svgId: 'mc_glucose_reactions',
    beginnerText: 'NCERT tests three classic D-glucose reactions + one cyclic-ring mystery! Heating glucose with HI strips every oxygen to yield straight-chain n-hexane (proving all 6 carbons sit in an unbranched row). Mild Br₂ water oxidizes ONLY the C-1 aldehyde to Gluconic acid, whereas strong conc. HNO₃ oxidizes BOTH C-1 and primary C-6 –CH₂OH to dicarboxylic Saccharic acid. Yet glucose FAILS Schiff’s test and NaHSO₃ addition—proving >99% hides inside a 6-membered C1–O–C5 pyranose hemiacetal ring!',
    firstPrinciplesRule: 'Reversible aldehyde reagents (Schiff, NaHSO₃, 2,4-DNP) fail on cyclic D-glucopyranose; irreversible oxidants/reductants pull equilibrium open (Br₂/H₂O → gluconic; HNO₃ → saccharic; HI → n-hexane).',
    revisionText: 'Glucose Cyclic Proof: Fails Schiff, 2,4-DNP, NaHSO₃; pentaacetate fails NH₂OH; exists as α (mp 419 K) & β (mp 423 K) anomers. DNA vs RNA: DNA = β-D-2-deoxyribose (no C2′–OH) + A=T (2 H-bonds), G≡C (3 H-bonds); RNA = β-D-ribose (has C2′–OH) + Uracil replaces Thymine.',
    traps: [
      'Do NOT confuse Br₂/H₂O (gives monocarboxylic Gluconic acid) with conc. HNO₃ (gives dicarboxylic Saccharic acid)!',
      'Glucose DOES react with NH₂OH (oxime) and HCN (cyanohydrin), yet Glucose PENTAACETATE fails NH₂OH (confirming absence of free –CHO).'
    ],
    selfCheck: {
      question: 'Which experimental failure proved that D-glucose exists predominantly as a cyclic hemiacetal rather than a free open-chain aldehyde?',
      options: [
        'It fails Schiff’s test and fails to form a hydrogensulfite addition product with NaHSO₃ despite reducing Tollens’ reagent.',
        'It fails to react with HI upon prolonged heating.',
        'It fails to form gluconic acid with bromine water.'
      ],
      correctIndex: 0,
      explanation: 'Weak reversible addition reagents like NaHSO₃ and Schiff’s reagent cannot break open the stable 6-membered pyranose hemiacetal ring.'
    }
  },

  // --- Purification & POC Basics ---
  {
    id: 'les-poc-01',
    moduleId: 'p1-poc',
    phase: 1,
    order: 1,
    title: '1. Lassaigne’s Sodium Fusion Extract (SFE) & False-Negative Traps',
    contrastLabel: 'Carbon+Nitrogen → NaCN (Prussian Blue) vs. Carbon-Free Hydrazine (False Negative!) & SCN⁻',
    svgId: 'mc_lassaigne_sfe',
    beginnerText: 'Organic N, S, and Halogens are locked in covalent bonds that won’t precipitate with wet lab reagents. Dropping the sample into red-hot molten Sodium smashes it into ionic salts: NaCN, Na₂S, and NaX! Iron ions turn CN⁻ into Prussian blue Fe₄[Fe(CN)₆]₃. Trap #1: Hydrazine (H₂N–NH₂) has Nitrogen WITHOUT Carbon—so NaCN can’t form and the N-test gives a false negative! Trap #2: If N and S coexist (thiourea), NaSCN forms blood-red [Fe(SCN)]²⁺ (unless excess Na splits NaSCN → NaCN + Na₂S). Trap #3: Always boil SFE with conc. HNO₃ before AgNO₃ to boil away HCN↑ and H₂S↑!',
    firstPrinciplesRule: 'Lassaigne’s N-test requires BOTH carbon and nitrogen to generate CN⁻; halogen AgNO₃ testing requires prior conc. HNO₃ boiling to destroy interfering CN⁻ and S²⁻ ions.',
    revisionText: 'Prussian Blue = Fe₄[Fe(CN)₆]₃ (Fe³⁺ outside, Fe²⁺ inside). Blood Red = [Fe(SCN)]²⁺ (destroyed by excess Na → NaCN + Na₂S). Violet Nitroprusside = [Fe(CN)₅NOS]⁴⁻ (S²⁻ test). AgCl = white (soluble in aq NH₃); AgBr = pale yellow (sparingly); AgI = yellow (insoluble).',
    traps: [
      'Hydrazine (NH₂NH₂) and hydroxylamine (NH₂OH) fail Lassaigne’s test unless carbon (like pure starch) is added before sodium fusion!',
      'Diazonium salts expel N₂↑ gas upon heating before fusing with Na, also failing Lassaigne’s N-test.'
    ],
    selfCheck: {
      question: 'Why must Sodium Fusion Extract be boiled with concentrated HNO₃ before adding AgNO₃ to test for Cl⁻, Br⁻, or I⁻?',
      options: [
        'To decompose NaCN and Na₂S into volatile HCN↑ and H₂S↑ gases, preventing false white AgCN↓ and black Ag₂S↓ precipitates.',
        'To oxidize Cl⁻ and Br⁻ into Cl₂ and Br₂ vapors.',
        'To precipitate sodium nitrate.'
      ],
      correctIndex: 0,
      explanation: 'Both CN⁻ and S²⁻ precipitate with Ag⁺ (white AgCN↓, black Ag₂S↓), giving false positives unless boiled off first with conc. HNO₃.'
    }
  },
  {
    id: 'les-poc-02',
    moduleId: 'p1-poc',
    phase: 1,
    order: 2,
    title: '2. Kjeldahl’s Method Failures & Steam Distillation H-Bond Separation',
    contrastLabel: 'Kjeldahl Failures (−NO₂, −N=N−, Pyridine) vs. Steam-Volatile o-Nitrophenol',
    svgId: 'mc_kjeldahl_steam',
    beginnerText: 'To measure % Nitrogen quantitatively, Kjeldahl’s method boils the compound in conc. H₂SO₄ to turn N into ammonium sulfate (NH₄)₂SO₄. Memorize the THREE compounds that refuse to turn into NH₄⁺: Nitro (−NO₂), Azo/Diazo (−N=N−), and Ring Nitrogen (Pyridine/Quinoline)—use Dumas’ N₂-gas method for them! For purification, o-nitrophenol curls up in an intramolecular H-bond (staying a light, steam-volatile monomer), boiling away cleanly with steam while p-nitrophenol chains stick together in the pot via intermolecular H-bonds!',
    firstPrinciplesRule: 'Kjeldahl digestion fails whenever nitrogen is oxidized (−NO₂), N–N linked (−N=N−), or part of an aromatic ring (pyridine); steam distillation separates water-insoluble liquids having high vapor pressure due to intramolecular H-bonding.',
    revisionText: 'Kjeldahl (+) = Aniline, Urea, Benzamide, Amino acids; Kjeldahl (−) = Nitrobenzene, Azobenzene, Diazonium, Pyridine, Quinoline. Reduced-pressure distillation = Glycerol from spent-lye. Steam distillation = Aniline, o-Nitrophenol.',
    traps: [
      'Pyridine has no –NO₂ or –N=N– group, yet Kjeldahl’s method STILL FAILS on pyridine because its aromatic ring resists H₂SO₄ digestion!',
      'In Dumas’ method over water, ALWAYS subtract aqueous tension: P(dry N₂) = P(atmospheric) − P(water vapor)!'
    ],
    selfCheck: {
      question: 'Why can o-nitrophenol be separated from p-nitrophenol by steam distillation?',
      options: [
        'o-Nitrophenol forms an intramolecular H-bond (preventing neighbor association → steam-volatile), whereas p-nitrophenol associates via intermolecular H-bonds (non-volatile).',
        'p-Nitrophenol decomposes at 100 °C in water.',
        'o-Nitrophenol dissolves completely in cold water while p-nitrophenol is insoluble.'
      ],
      correctIndex: 0,
      explanation: 'Self-chelated o-nitrophenol molecules have weak intermolecular attraction and high vapor pressure, co-distilling with steam at <100 °C.'
    }
  },

  // --- Phase 2: Reaction Engine Modules ---
  {
    id: 'les-p2-hydro-01',
    moduleId: 'p2-hydro',
    phase: 2,
    order: 1,
    title: '1. Markovnikov Carbocation Shifts vs. Kharasch HBr/Peroxide Radical Path',
    contrastLabel: 'Case A: Dark HBr (Ionic C⁺ + Shifts) vs. Case B: HBr / R₂O₂ (Radical Br•, HBr ONLY!)',
    svgId: 'mc_alkene_hbr_peroxide',
    beginnerText: 'Dark HBr adds H⁺ first to make the best carbocation—and if a 2° carbocation sits next to a 3° branch, a hydride (H⁻) or methyl shifts instantly to make a 3° bromide! Add Peroxide (R₂O₂) to HBr, and the mechanism flips to Free Radicals: Br• attacks the outer carbon first to make the more stable inner radical (anti-Markovnikov 1-bromo, ZERO rearrangements!). Warning: HCl + R₂O₂ and HI + R₂O₂ DO NOT show the peroxide effect—they still give Markovnikov!',
    firstPrinciplesRule: 'Electrophilic HX addition proceeds via carbocations (Markovnikov + 1,2-shifts), whereas free-radical anti-Markovnikov addition occurs EXCLUSIVELY with HBr + peroxide (both propagation steps exothermic only for HBr).',
    revisionText: 'HBr dark on (CH₃)₂CH–CH=CH₂ → 2-bromo-2-methylbutane (1,2-H⁻ shift); HBr/R₂O₂ → 1-bromo-3-methylbutane (no shift). HCl + R₂O₂ → Markovnikov! Internal alkyne: H₂/Lindlar → syn cis-alkene; Na/liq. NH₃ → anti trans-alkene.',
    traps: [
      'Propene + HCl + Benzoyl Peroxide gives 2-chloropropane (Markovnikov!), NOT 1-chloropropane!',
      'Free radicals NEVER undergo 1,2-hydride or 1,2-methyl shifts like carbocations do.'
    ],
    selfCheck: {
      question: 'Why does Propene + HCl in the presence of benzoyl peroxide yield 2-chloropropane instead of 1-chloropropane?',
      options: [
        'The strong H–Cl bond makes radical propagation endothermic, shutting down the Kharasch radical chain so normal ionic Markovnikov addition occurs.',
        'Peroxide oxidizes HCl into Cl₂ gas.',
        'Primary radicals are more stable than secondary radicals for chlorine.'
      ],
      correctIndex: 0,
      explanation: 'Only HBr has two exothermic radical propagation steps; HCl (H–Cl cleavage endothermic) and HI (I• addition endothermic) revert to ionic Markovnikov addition.'
    }
  },
  {
    id: 'les-p2-halo-01',
    moduleId: 'p2-halo',
    phase: 2,
    order: 1,
    title: '1. aq. KOH vs. alc. KOH & Ambident Nucleophiles (KCN vs. AgCN)',
    contrastLabel: 'aq. KOH (Substitution) vs. alc. KOH/Δ (E2) · Ionic KCN (C-Attack) vs. Covalent AgCN (N-Attack)',
    svgId: 'mc_sn2_e2_ambident',
    beginnerText: 'In water (aq. KOH), water cages wrap OH⁻ so it acts gently as a nucleophile, swapping X⁻ for –OH (Alcohol). Switch to hot ethanol (alc. KOH, Δ), and unsolvated ethoxide (EtO⁻) acts as a fierce base ripping off β-H + X⁻ to make the more substituted Saytzeff Alkene (E2)! With cyanide: ionic K⁺CN⁻ exposes both C and N, and C attacks to form the stronger C–C bond (Nitrile R–CN); covalent Ag–CN keeps Ag glued to Carbon, forcing Nitrogen’s lone pair to attack (Isocyanide R–NC)!',
    firstPrinciplesRule: 'Aqueous OH⁻ favors nucleophilic substitution while hot alcoholic RO⁻ drives E2 β-elimination; ionic KCN/KNO₂ attack via C / O, whereas covalent AgCN/AgNO₂ force N-attack.',
    revisionText: '2-Bromobutane + aq. KOH → butan-2-ol; + alc. KOH/Δ → trans-but-2-ene major. R–X + KCN → R–CN; + AgCN → R–NC. R–X + KNO₂ → R–O–N=O (nitrite); + AgNO₂ → R–NO₂ (nitroalkane). Haloarenes resist SN1/SN2 (sp² + partial C=X).',
    traps: [
      'Students mix up KNO₂ vs AgNO₂: ionic K⁺[O–N=O]⁻ attacks via negatively charged Oxygen (alkyl nitrite), while covalent Ag–O–N=O forces Nitrogen lone-pair attack (nitroalkane R–NO₂)!',
      'With a 3° alkyl halide (t-BuBr), even mild bases trigger elimination rapidly.'
    ],
    selfCheck: {
      question: 'Why does bromoethane react with KCN to give propanenitrile (CH₃CH₂CN), but with AgCN to give ethyl isocyanide (CH₃CH₂NC)?',
      options: [
        'KCN is ionic (free CN⁻ attacks via C to form a stronger C–C bond), whereas covalent Ag–CN blocks carbon so nitrogen’s lone pair attacks.',
        'Silver oxidizes the nitrile into an isocyanide.',
        'Potassium coordinates strictly to nitrogen.'
      ],
      correctIndex: 0,
      explanation: 'Ionic KCN exposes the carbon carbanion center (forming a stronger C–C σ-bond), while covalent Ag–C binding leaves only nitrogen’s lone pair available for SN2 attack.'
    }
  },
  {
    id: 'les-p2-alc-01',
    moduleId: 'p2-alc',
    phase: 2,
    order: 1,
    title: '1. Ether Cleavage by HI: SN2 Default vs. 3°/Benzylic SN1 Switch & Anisole Rule',
    contrastLabel: 'Case A: t-Bu–O–CH₃ + HI (SN1 → t-Bu–I!) vs. Case B: Ph–O–CH₃ + HI (SN2 → PhOH + CH₃I)',
    svgId: 'mc_ether_hi_cleavage',
    beginnerText: 'Cleaving an ether (R–O–R′) with HI always starts by protonating oxygen. For 1° and 2° alkyl groups (like CH₃–O–CH₂CH₃), I⁻ attacks the SMALLER carbon from behind (SN2 → CH₃I + EtOH). TRAP ALERT: If one side can pop off on its own as a super-stable 3° or benzylic carbocation (Case A: (CH₃)₃C–O–CH₃), it snaps by SN1 first—so I⁻ lands on the BIGGER tert-butyl carbon ((CH₃)₃C–I + CH₃OH)! And in Anisole (Case B: Ph–O–CH₃), the sp² Ph–O bond never breaks, ALWAYS giving Phenol + CH₃I!',
    firstPrinciplesRule: 'Protonated 1°/2° dialkyl ethers cleave via SN2 (I⁻ attacks less hindered alkyl); presence of a 3° or benzylic group switches mechanism to SN1 (forming R_stable–I); aryl–O bonds resist cleavage, forcing SN2 on the alkyl side.',
    revisionText: 'Et–O–Me + HI → Me–I + EtOH (SN2). t-Bu–O–Me + anhyd. HI → t-Bu–I + MeOH (SN1!). Ph–CH₂–O–Me + HI → Ph–CH₂–I + MeOH (SN1 benzylic!). Ph–O–Me (Anisole) + HI → Ph–OH + Me–I (NEVER Ph–I!). Phenol + Br₂/H₂O → 2,4,6-tribromophenol; + Br₂/CS₂ → p-bromophenol.',
    traps: [
      '(CH₃)₃C–O–CH₃ + anhyd. HI → (CH₃)₃C–I + CH₃OH is one of JEE Main’s highest-error traps!',
      'Benzyl phenyl ether (Ph–CH₂–O–Ph) + HI gives Ph–CH₂–I + Ph–OH (benzylic C–O breaks, aryl Ph–O stays intact!).'
    ],
    selfCheck: {
      question: 'What are the products when tert-butyl methyl ether, (CH₃)₃C–O–CH₃, reacts with 1 equivalent of anhydrous HI, and WHY?',
      options: [
        '(CH₃)₃C–I + CH₃OH, because protonated ether cleaves unimolecularly (SN1) into the stable 3° (CH₃)₃C⁺ carbocation trapped by I⁻.',
        '(CH₃)₃C–OH + CH₃I, because I⁻ always attacks the less sterically hindered methyl group.',
        'Isobutene + CH₄.'
      ],
      correctIndex: 0,
      explanation: 'A 3° tert-butyl group switches HI cleavage from SN2 to SN1: C–O heterolysis generates stable (CH₃)₃C⁺, yielding tert-butyl iodide + methanol.'
    }
  },
  {
    id: 'les-p2-carb-01',
    moduleId: 'p2-carb',
    phase: 2,
    order: 1,
    title: '1. NaBH₄ vs. LiAlH₄ Selectivity & Aromatic Aldehyde / Iodoform Traps',
    contrastLabel: 'Mild NaBH₄ (Spares Esters/Acids) vs. LiAlH₄ · Benzaldehyde Tollens (+) vs. Fehling (−)',
    svgId: 'mc_hydride_carbonyl_tests',
    beginnerText: 'Think of NaBH₄ as a sniper and LiAlH₄ as a bulldozer. Mild NaBH₄ reduces ONLY reactive aldehydes (–CHO), ketones (>C=O), and acid chlorides (–COCl)—walking right past esters (–COOR), carboxylic acids (–COOH), amides, and –NO₂ untouched! Powerful LiAlH₄ reduces ALL of them. For lab tests: Benzaldehyde gives a silver mirror with Tollens’ reagent, YET FAILS Fehling’s Cu²⁺ test because benzene conjugation makes Ar–CHO harder to oxidize! And yellow Iodoform (CHI₃↓) requires CH₃–C(=O)– or CH₃–CH(OH)–.',
    firstPrinciplesRule: 'NaBH₄ selectively reduces aldehydes, ketones, and acyl chlorides while sparing esters/acids/amides/nitro; Tollens’ oxidizes both aliphatic and aromatic aldehydes while Fehling’s oxidizes aliphatic aldehydes ONLY.',
    revisionText: 'NaBH₄ (+) = –CHO, >C=O, –COCl, imines; NaBH₄ (−) = –COOR, –COOH, –CONH₂, –CN, –NO₂. Benzaldehyde: Tollens (+), Fehling (−), Benedict (−). Formic acid (HCOOH) ALSO reduces Tollens (+)! Positive Iodoform 1° alcohol = Ethanol ONLY (methanol fails!).',
    traps: [
      'Benzaldehyde gives Tollens (+) silver mirror but Fehling (−) NO red Cu₂O precipitate!',
      'Ethanol (CH₃CH₂OH) is the ONLY primary alcohol giving positive yellow CHI₃↓ iodoform test; acetophenone (+) vs benzophenone (−); pentan-2-one (+) vs pentan-3-one (−).'
    ],
    selfCheck: {
      question: 'When ethyl 4-oxopentanoate (CH₃–CO–CH₂CH₂–COOEt) is treated with NaBH₄ in ethanol, which functional group reacts and WHY?',
      options: [
        'Only the ketone (>C=O) reduces to a 2° alcohol while the resonance-stabilized ester (–COOEt) remains untouched.',
        'Both ketone and ester reduce to pentane-1,4-diol.',
        'Only the ester reduces because –OEt is a leaving group.'
      ],
      correctIndex: 0,
      explanation: 'Ester +M ethoxy donation lowers carbonyl electrophilicity below NaBH₄’s threshold, allowing selective reduction of the ketone.'
    }
  },
  {
    id: 'les-p2-amine-01',
    moduleId: 'p2-amine',
    phase: 2,
    order: 1,
    title: '1. Carbylamine 1° Filter & Gabriel Phthalimide Haloarene Block',
    contrastLabel: 'Carbylamine (1° R–NH₂ & Ar–NH₂ ONLY) vs. Gabriel Synthesis (Fails for Aniline!)',
    svgId: 'mc_amine_tests',
    beginnerText: 'Heating ANY primary amine (1° aliphatic like EtNH₂ OR 1° aromatic like Aniline) with CHCl₃ + alc. KOH generates :CCl₂ carbene, stripping both N–H protons to make a foul-smelling isocyanide (R–N⁺≡C⁻)—2° and 3° amines give ZERO smell! Conversely, Gabriel Phthalimide synthesis makes ultra-pure 1° aliphatic amines via SN2 attack of phthalimide⁻ on R–X, which means it FAILS completely for Aniline because chlorobenzene/bromobenzene refuses SN2 attack at its sp² carbon!',
    firstPrinciplesRule: 'Carbylamine (CHCl₃/alc. KOH) tests positive exclusively for primary (1°) aliphatic and aromatic amines; Gabriel phthalimide synthesis relies on SN2 displacement and cannot synthesize primary arylamines (aniline).',
    revisionText: 'Carbylamine (+) = EtNH₂, PhNH₂; (−) = PhNHMe (2°), Et₃N (3°), Benzamide (amide!). Gabriel (+) = 1° unbranched R–NH₂; (−) = PhNH₂, t-BuNH₂ (E2!). Hinsberg (PhSO₂Cl): 1° → alkali-soluble sulfonamide; 2° → alkali-insoluble solid; 3° → no reaction.',
    traps: [
      'Amides (R–CONH₂) have an –NH₂ group yet DO NOT give the Carbylamine test!',
      'Aniline CANNOT be prepared by Gabriel phthalimide synthesis (sp² Ar–X blocks SN2).'
    ],
    selfCheck: {
      question: 'Why does Gabriel Phthalimide synthesis fail to prepare Aniline?',
      options: [
        'Potassium phthalimide anion must displace X⁻ via SN2, and haloarenes (C₆H₅–X) resist SN2 attack due to partial C=X double-bond character and ring repulsion.',
        'Aniline gives a positive Carbylamine test that destroys phthalimide.',
        'Phthalimide cannot be deprotonated by alcoholic KOH.'
      ],
      correctIndex: 0,
      explanation: 'Step 2 of Gabriel synthesis is a classic backside SN2 reaction on R–X, which is impossible on resonance-strengthened sp² aryl halides.'
    }
  },
  {
    id: 'les-p2-named-01',
    moduleId: 'p2-named',
    phase: 2,
    order: 1,
    title: '1. Cross-Cannizzaro Formaldehyde Rule, Reimer-Tiemann :CCl₂ & Hoffmann Retention',
    contrastLabel: 'Cross-Cannizzaro (HCHO Always Oxidized!) vs. Reimer-Tiemann (:CCl₂) & Hoffmann (Retention)',
    svgId: 'mc_cannizzaro_reimer',
    beginnerText: 'Three high-yield JEE Main mechanism rules in one visual: (1) Aldehydes with NO α-H (PhCHO + HCHO) in conc. 50% NaOH do Cross-Cannizzaro—and tiny, super-δ+ Formaldehyde (HCHO) ALWAYS grabs OH⁻ first to become the hydride donor, so HCHO ALWAYS oxidizes to HCOONa while ArCHO reduces to ArCH₂OH! (2) Reimer-Tiemann (Phenol + CHCl₃/NaOH → Salicylaldehyde) attacks via neutral singlet dichlorocarbene (:CCl₂, 6 valence e⁻). (3) Hoffmann Bromamide (R*CONH₂ + Br₂/4NaOH → R*NH₂) drops 1 carbon with 100% RETENTION of chirality at migrating R*!',
    firstPrinciplesRule: 'In Cross-Cannizzaro with HCHO, unhindered HCHO is selectively oxidized to formate while ArCHO reduces to alcohol; Reimer-Tiemann uses electrophilic singlet :CCl₂; Hoffmann Bromamide rearranges concertedly via R–N=C=O with stereochemical retention.',
    revisionText: 'PhCHO + HCHO + 50% NaOH → PhCH₂OH + HCOONa (100% selective!). Reimer-Tiemann: Phenol + CHCl₃/aq. NaOH → o-hydroxybenzaldehyde (salicylaldehyde major via intra-H-bond); E⁺ = :CCl₂. Hoffmann Bromamide: 1 mol amide consumes 1 Br₂ + 4 NaOH → amine with 1 less C + Na₂CO₃, intermediate = R–N=C=O, chiral R* retains config!',
    traps: [
      'Never oxidize PhCHO to PhCOONa in Cross-Cannizzaro when HCHO is present—HCHO is ALWAYS the species oxidized to HCOONa!',
      'Singlet :CCl₂ in Reimer-Tiemann is NEUTRAL (zero formal charge!), yet strongly electrophilic because carbon has only 6 valence electrons.'
    ],
    selfCheck: {
      question: 'In Cross-Cannizzaro between Benzaldehyde (PhCHO) and Formaldehyde (HCHO) in 50% NaOH, why is Formaldehyde always oxidized to HCOONa?',
      options: [
        'HCHO is least sterically hindered and most electrophilic (no +M phenyl ring), so OH⁻ attacks HCHO first to form the hydride-donating intermediate.',
        'Benzaldehyde cannot be oxidized under any alkaline conditions.',
        'Formaldehyde has two α-hydrogens that undergo Aldol condensation.'
      ],
      correctIndex: 0,
      explanation: 'Lack of steric bulk and absence of ring +M donation make HCHO’s carbonyl carbon maximally δ+, capturing OH⁻ rapidly and donating H⁻ to reduce PhCHO → PhCH₂OH.'
    }
  }
];

export const LESSONS_BY_MODULE = LESSONS.reduce((acc, les) => {
  if (!acc[les.moduleId]) acc[les.moduleId] = [];
  acc[les.moduleId].push(les);
  return acc;
}, {});
