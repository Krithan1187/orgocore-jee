export const CURRICULUM_ITEMS = [
  // =========================================================================
  // PHASE 1 — MODULE 1: IUPAC Nomenclature (6 Items)
  // =========================================================================
  {
    "id": "iupac-001",
    "phase": 1,
    "module": "IUPAC Nomenclature",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "What is the correct IUPAC name of H₂C=CH–CH₂–C≡CH?",
    "svgId": "iupac_eneyne_chain",
    "options": [
      "Pent-4-en-1-yne",
      "Pent-1-en-4-yne",
      "Pent-1-yn-4-ene",
      "Pent-2-en-4-yne"
    ],
    "correctIndex": 1,
    "hints": [
      "Compare the multiple-bond locant set obtained by numbering from the left terminal versus the right terminal.",
      "Both directions give the exact same locant set {1, 4}; when double and triple bonds tie, the double bond (-ene) wins the lower locant C-1 alphabetically."
    ],
    "solution": "Pent-1-en-4-yne. Numbering from either end gives locants {1, 4}. When -ene and -yne tie, the double bond takes C-1, and the terminal 'e' of '-ene' is dropped before '-yne'.",
    "ncertTag": "Class 11 NCERT Ch. 8 — Ene-Yne Tie-Breaker Trap"
  },
  {
    "id": "iupac-002",
    "phase": 1,
    "module": "IUPAC Nomenclature",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Determine the correct IUPAC name of CH₃–CH=CH–C≡CH.",
    "svgId": "iupac_eneyne_chain",
    "options": [
      "Pent-2-en-4-yne",
      "Pent-4-yn-2-ene",
      "Pent-3-en-1-yne",
      "Pent-1-yn-3-ene"
    ],
    "correctIndex": 2,
    "hints": [
      "Do NOT automatically give the double bond C-1—check the lowest set of multiple-bond locants from both ends first.",
      "Numbering from the alkyne end gives multiple-bond locants {1, 3}, whereas numbering from the methyl end gives {2, 4}."
    ],
    "solution": "Pent-3-en-1-yne. Lowest locant set for unsaturation ({1, 3} < {2, 4}) overrides the double-over-triple tie-breaker. In writing the name, '-en-' still precedes '-yne' alphabetically.",
    "ncertTag": "Class 11 NCERT — Lowest Locant Set vs Ene-Yne Trap"
  },
  {
    "id": "iupac-003",
    "phase": 1,
    "module": "IUPAC Nomenclature",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "Give the IUPAC name of CH₃–C(=O)–CH(OH)–CH₂–COOCH₂CH₃.",
    "svgId": "iupac_polyfunc_ester",
    "options": [
      "Ethyl 3-hydroxy-4-oxopentanoate",
      "Ethyl 4-keto-3-hydroxypentanoate",
      "Ethyl 2-hydroxy-1-methyl-3-oxobutanoate",
      "1-Ethoxy-3-hydroxy-1,4-dioxopentane"
    ],
    "correctIndex": 0,
    "hints": [
      "Identify the principal functional group among ester (-COOR), ketone (>C=O), and alcohol (-OH).",
      "Ester (-oate) has highest priority and sets C-1 at the ester carbonyl; ketone becomes '4-oxo' and alcohol becomes '3-hydroxy' listed alphabetically."
    ],
    "solution": "Ethyl 3-hydroxy-4-oxopentanoate. Ester outranks ketone and alcohol, claiming C-1. 'Hydroxy' precedes 'oxo' alphabetically.",
    "ncertTag": "NCERT Polyfunctional Priority Ladder"
  },
  {
    "id": "iupac-004",
    "phase": 1,
    "module": "IUPAC Nomenclature",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "What is the 1993/NCERT IUPAC name of HOOC–CH₂–CH(COOH)–CH₂–COOH?",
    "svgId": "iupac_formyl_cyclo",
    "options": [
      "3-Carboxypentanedioic acid",
      "Propane-1,2,3-tricarboxylic acid",
      "Propane-1,2,3-trioic acid",
      "2-Carboxyglutaric acid"
    ],
    "correctIndex": 1,
    "hints": [
      "Count how many identical -COOH groups are directly attached to an unbranched 3-carbon skeleton.",
      "When more than two identical -COOH groups attach to an acyclic chain, exclude all three carboxyl carbons from the parent alkane so none is treated unequally."
    ],
    "solution": "Propane-1,2,3-tricarboxylic acid. To treat all three -COOH groups identically, the 3-carbon backbone (propane) serves as the parent with the suffix '-tricarboxylic acid'.",
    "ncertTag": "NCERT Poly-Carboxylic Suffix Rule"
  },
  {
    "id": "iupac-005",
    "phase": 1,
    "module": "IUPAC Nomenclature",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "A cyclohexane ring carries –COOH at C-1 and –CHO at C-3. What is its IUPAC name?",
    "svgId": "iupac_formyl_cyclo",
    "options": [
      "3-Oxocyclohexanecarboxylic acid",
      "3-Formylcyclohexanecarboxylic acid",
      "3-Carboxycyclohexanecarbaldehyde",
      "3-Aldocyclohexanoic acid"
    ],
    "correctIndex": 1,
    "hints": [
      "Carboxylic acid outranks aldehyde; check whether the aldehyde's carbon atom is counted inside the 6-carbon parent cyclohexane ring.",
      "Use prefix 'oxo' ONLY when the carbonyl carbon is part of the parent chain; when an excluded -CHO group sits off a ring, its IUPAC prefix is 'formyl'."
    ],
    "solution": "3-Formylcyclohexanecarboxylic acid. -COOH sets C-1 as '-carboxylic acid'. Because the -CHO carbon lies outside the 6-carbon ring, it is named 'formyl', not 'oxo'.",
    "ncertTag": "JEE Main Classic — Formyl vs Oxo Prefix Trap"
  },
  {
    "id": "iupac-006",
    "phase": 1,
    "module": "IUPAC Nomenclature",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "In the substituted cyclohexene shown (–CH₃ on one sp² carbon and –Br on the adjacent sp³ carbon next to the other sp² carbon), what is the correct IUPAC name?",
    "svgId": "iupac_cycloalkene",
    "options": [
      "6-Bromo-1-methylcyclohex-1-ene",
      "1-Bromo-3-methylcyclohex-2-ene",
      "3-Bromo-1-methylcyclohex-1-ene",
      "2-Bromo-1-methylcyclohex-6-ene"
    ],
    "correctIndex": 2,
    "hints": [
      "In cycloalkenes, C-1 and C-2 MUST pass consecutively through both carbons of the double bond.",
      "Start C-1 at the methylated sp² carbon and move through the second sp² carbon (C-2) directly into the brominated carbon (C-3) to get substituent locants {1, 3} instead of {2, 6}."
    ],
    "solution": "3-Bromo-1-methylcyclohex-1-ene. Traversing C1(=CMe) → C2(=CH) → C3(–CHBr–) keeps the alkene at C-1 and minimizes substituent locants to {1, 3} rather than {2, 6}.",
    "ncertTag": "JEE Main — Cycloalkene Consecutive Numbering Trap"
  },

  // =========================================================================
  // PHASE 1 — MODULE 2: GOC: Electronic Effects (7 Items)
  // =========================================================================
  {
    "id": "goc-elec-001",
    "phase": 1,
    "module": "GOC: Electronic Effects",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Why is –Cl on chlorobenzene ortho/para-directing in electrophilic aromatic substitution despite being ring-deactivating?",
    "svgId": "halogen_chlorobenzene",
    "options": [
      "Its +M effect is stronger than its −I effect overall",
      "−I > +M lowers overall ring electron density (deactivating), while +M lone-pair donation selectively stabilizes ortho/para arenium σ-complexes",
      "−I operates only at meta positions while +M operates at ortho/para",
      "Chlorine exhibits +I hyperconjugation at ortho and para carbons"
    ],
    "correctIndex": 1,
    "hints": [
      "Separate overall reactivity (controlled by net electron density) from orientation (controlled by transition-state / σ-complex stability).",
      "Poor 2p(C)–3p(Cl) orbital overlap makes −I stronger than +M, deactivating the ring, yet Cl donates a lone pair (+M) to complete octets in ortho/para carbocation intermediates."
    ],
    "solution": "In halogens, −I > +M withdraws net electron density (slower than benzene), but during ortho/para attack, chlorine's lone pair delocalizes (+M) to give an extra octet-complete resonance structure.",
    "ncertTag": "NCERT Haloarenes — Halogen Reactivity vs Orientation Paradox"
  },
  {
    "id": "goc-elec-002",
    "phase": 1,
    "module": "GOC: Electronic Effects",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "Arrange the isomeric C₄H₈ alkenes in decreasing order of thermodynamic stability: (I) trans-but-2-ene, (II) 2-methylpropene, (III) cis-but-2-ene, (IV) but-1-ene.",
    "svgId": "alkene_isomers_hoh",
    "options": [
      "I > II > III > IV",
      "II > I > III > IV",
      "I > III > II > IV",
      "II > III > I > IV"
    ],
    "correctIndex": 1,
    "hints": [
      "Count α-hydrogens first: (I), (II), and (III) each have 6 α-H, whereas (IV) has only 2 α-H.",
      "Compare how the two CH₃ groups attach to C=C in (II) vs (I) vs (III): two methyls on the SAME sp² carbon polarize the π-bond more stabilizingly than 1,2-disubstitution, and cis suffers steric clash."
    ],
    "solution": "II > I > III > IV. 2-Methylpropene (ΔH°f = −16.9 kJ/mol) beats trans-but-2-ene (−11.4) due to concentrated hyperconjugative C⁺–C⁻ stabilization on one terminal; cis (−7.1) has methyl-methyl steric strain; but-1-ene (0.0) has only 2 α-H.",
    "ncertTag": "GOC — Hyperconjugation & C₄H₈ Stability Trap"
  },
  {
    "id": "goc-elec-003",
    "phase": 1,
    "module": "GOC: Electronic Effects",
    "type": "mcq_order",
    "isTrap": false,
    "prompt": "Compare C–Cl bond lengths in: (I) Chlorobenzene, (II) Ethyl chloride (CH₃CH₂Cl). Which statement is factually accurate?",
    "svgId": "c_cl_bond_lengths",
    "options": [
      "C–Cl is shorter in (I) (≈169 pm) than in (II) (≈177 pm) due to sp² C hybridization and +M partial double-bond character",
      "C–Cl is longer in (I) because benzene repels chlorine's lone pairs",
      "Both have identical 177 pm C–Cl single bonds",
      "C–Cl is shorter in (II) due to +I electron donation from ethyl"
    ],
    "correctIndex": 0,
    "hints": [
      "Check both the % s-character of the carbon bonded to Cl and whether Cl's lone pairs conjugate with a π-system.",
      "In chlorobenzene, sp² carbon + lone-pair resonance (C=Cl⁺) imparts partial double-bond character, shrinking the C–Cl bond."
    ],
    "solution": "Chlorobenzene has a significantly shorter, stronger C–Cl bond (169 pm vs 177 pm in ethyl chloride) due to +M conjugation of Cl lone pairs with the ring and higher s-character (sp² vs sp³).",
    "ncertTag": "Class 12 NCERT Ch. 6 — Haloarene C–X Bond Length"
  },
  {
    "id": "goc-elec-004",
    "phase": 1,
    "module": "GOC: Electronic Effects",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Compare the C(ring)–NO₂ bond length 'a' in N,N-dimethyl-4-nitroaniline (I) with bond length 'b' in 3,5-dimethyl-N,N-dimethyl-4-nitroaniline (II).",
    "svgId": "sir_nitroaniline",
    "options": [
      "a > b because −CH₃ groups push electrons by +I",
      "b > a because the two ortho-CH₃ groups around –NO₂ force Steric Inhibition of Resonance (SIR), eliminating C=N partial double-bond character",
      "a = b because –N(CH₃)₂ is unhindered in both",
      "a > b because SIR affects –N(CH₃)₂ instead of –NO₂"
    ],
    "correctIndex": 1,
    "hints": [
      "Look at the positions 3 and 5 in molecule (II): both methyl groups flank the C-4 nitro group!",
      "Twisting –NO₂ perpendicular to the benzene ring shuts off through-conjugation (+M of –NMe₂ → −M of –NO₂), reverting C–NO₂ from a partial double bond back to a longer single bond."
    ],
    "solution": "b > a. In (I), coplanar push-pull resonance creates strong C=NO₂⁻ double-bond character (shorter 'a'). In (II), the 3,5-dimethyl groups twist –NO₂ out of plane (SIR), lengthening 'b'.",
    "ncertTag": "JEE Main / Adv — SIR Effect on Bond Lengths"
  },
  {
    "id": "goc-elec-005",
    "phase": 1,
    "module": "GOC: Electronic Effects",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Which of the following para-disubstituted or symmetrical molecules possesses a NON-ZERO net dipole moment (μ ≠ 0)?",
    "svgId": "para_dipole_phenols",
    "options": [
      "(I) p-Dichlorobenzene",
      "(II) p-Dicyanobenzene",
      "(III) p-Dihydroxybenzene (Hydroquinone)",
      "(IV) trans-1,2-Dichloroethene"
    ],
    "correctIndex": 2,
    "hints": [
      "Check whether the substituent's dipole vector lies strictly collinear with the C(1)···C(4) para axis.",
      "−Cl is monoatomic and −C≡N is linear (180°), so their para vectors cancel to zero; −O–H is bent (~109° at sp³ oxygen), so non-anti conformers retain a net dipole moment."
    ],
    "solution": "(III) Hydroquinone (p-dihydroxybenzene) has μ > 0 (~1.4 D). Because C–O–H is angular rather than linear, its equilibrium mixture includes cisoid O–H conformers whose bond moments do not cancel.",
    "ncertTag": "GOC — Classic Bent-Group Para Dipole Trap"
  },
  {
    "id": "goc-elec-006",
    "phase": 1,
    "module": "GOC: Electronic Effects",
    "type": "mcq_order",
    "isTrap": false,
    "prompt": "Which sequence correctly represents decreasing −I (electron-withdrawing inductive) power?",
    "svgId": "halogen_chlorobenzene",
    "options": [
      "–NO₂ > –NR₃⁺ > –CN > –COOH > –F",
      "–NR₃⁺ > –NO₂ > –CN > –COOH > –F",
      "–F > –NO₂ > –NR₃⁺ > –CN > –COOH",
      "–NR₃⁺ > –CN > –NO₂ > –F > –COOH"
    ],
    "correctIndex": 1,
    "hints": [
      "A full formal positive charge on an electronegative atom exerts a stronger σ-pull than any neutral functional group.",
      "Compare sp-hybridized –C≡N (50% s) + N pull against sp² –COOH after placing –NR₃⁺ and –NO₂ at the top."
    ],
    "solution": "–NR₃⁺ > –NO₂ > –CN > –COOH > –F. Full cationic charge (–NR₃⁺) leads, followed by zwitterionic –N⁺(=O)O⁻, sp-carbon –CN, sp² –COOH, and –F.",
    "ncertTag": "NCERT GOC — Standard −I Hierarchy"
  },
  {
    "id": "goc-elec-007",
    "phase": 1,
    "module": "GOC: Electronic Effects",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "Arrange the following groups in decreasing order of +M (electron-donating resonance) strength when attached to a benzene ring:",
    "svgId": "halogen_chlorobenzene",
    "options": [
      "–O⁻ > –NH₂ > –OH > –NHCOCH₃",
      "–OH > –O⁻ > –NH₂ > –NHCOCH₃",
      "–NH₂ > –O⁻ > –NHCOCH₃ > –OH",
      "–O⁻ > –OH > –NH₂ > –NHCOCH₃"
    ],
    "correctIndex": 0,
    "hints": [
      "An anionic donor (–O⁻) carries excess negative charge and donates π-density far better than any neutral heteroatom.",
      "Between neutral –NH₂ and –OH (both 2p), less electronegative N shares its lone pair more readily; in –NHCOCH₃, the adjacent C=O cross-conjugates and steals N's lone pair."
    ],
    "solution": "–O⁻ > –NH₂ > –OH > –NHCOCH₃. Anionic –O⁻ donates strongest; neutral N beats more electronegative O; amide cross-conjugation weakens –NHCOCH₃.",
    "ncertTag": "GOC / EAS — Activating Group +M Strength Order"
  },

  // =========================================================================
  // PHASE 1 — MODULE 3: GOC: Intermediate Stability (6 Items)
  // =========================================================================
  {
    "id": "goc-inter-001",
    "phase": 1,
    "module": "GOC: Intermediate Stability",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "Arrange the carbocations in decreasing order of stability: (I) CH₃–O–CH₂⁺, (II) (CH₃)₃C⁺, (III) (CH₃)₂CH⁺, (IV) CH₃CH₂⁺.",
    "svgId": "carbocation_series",
    "options": [
      "II > I > III > IV",
      "I > II > III > IV",
      "II > III > I > IV",
      "I > III > II > IV"
    ],
    "correctIndex": 1,
    "hints": [
      "Do not look only at the −I effect of oxygen in CH₃–O–CH₂⁺—check oxygen's lone pairs adjacent to the empty 2p orbital of CH₂⁺!",
      "2p(O) → 2p(C⁺) back-bonding forms CH₃–O⁺=CH₂ where EVERY atom has a complete 8-electron octet, beating the 6-electron sextet of (CH₃)₃C⁺."
    ],
    "solution": "I > II > III > IV. Complete-octet resonance stabilization in methoxymethyl cation (CH₃–O⁺=CH₂) outweighs 9-α-H hyperconjugation in (CH₃)₃C⁺ > 6 α-H > 3 α-H.",
    "ncertTag": "JEE Main Trap — Complete-Octet Oxonium Back-Bonding"
  },
  {
    "id": "goc-inter-002",
    "phase": 1,
    "module": "GOC: Intermediate Stability",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "Arrange the carbanions in decreasing order of stability: (I) ⁻CCl₃, (II) ⁻CF₃, (III) ⁻CH₃.",
    "svgId": "trihalomethyl_anions",
    "options": [
      "II > I > III",
      "I > II > III",
      "III > II > I",
      "II > III > I"
    ],
    "correctIndex": 1,
    "hints": [
      "Fluorine has a stronger −I pull than chlorine, yet CHCl₃ is significantly more acidic than CHF₃—check the valence shell orbitals of Period-3 Cl vs Period-2 F!",
      "Chlorine possesses vacant 3d orbitals that accept 2p(C⁻) electron density (pπ–dπ delocalization); fluorine has no 2d orbitals and suffers lone-pair repulsion."
    ],
    "solution": "I > II > III. ⁻CCl₃ delocalizes its negative charge into three chlorine vacant 3d orbitals (2p→3d back-bonding), beating −I-only ⁻CF₃, which beats unstabilized ⁻CH₃.",
    "ncertTag": "Classic JEE Main Trap — ⁻CCl₃ vs ⁻CF₃ d-Orbital Resonance"
  },
  {
    "id": "goc-inter-003",
    "phase": 1,
    "module": "GOC: Intermediate Stability",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "Arrange the carbocations in decreasing order of stability: (I) Bicyclo[2.2.1]hept-1-yl⁺ (bridgehead), (II) (CH₃)₃C⁺, (III) H₂C=CH–CH₂⁺.",
    "svgId": "bredt_bridgehead",
    "options": [
      "I > II > III",
      "II > I > III",
      "II > III > I",
      "III > II > I"
    ],
    "correctIndex": 2,
    "hints": [
      "Although (I) is formally a 3° carbocation, inspect whether the rigid [2.2.1] cage lets the bridgehead carbon flatten to 120° trigonal planar sp².",
      "Bredt's Rule: Rigid small bicyclic bridgeheads cannot attain planar sp² geometry (nor overlap with α-C–H bonds), making (I) drastically less stable than both (CH₃)₃C⁺ and allyl⁺."
    ],
    "solution": "II > III > I. (CH₃)₃C⁺ (9 α-H) slightly edges unsubstituted allyl⁺ in solution/gas phase, while the rigid [2.2.1] bridgehead cation (I) cannot flatten to sp² (Bredt's rule) and is extremely unstable.",
    "ncertTag": "GOC — Bredt's Rule Bridgehead Carbocation Trap"
  },
  {
    "id": "goc-inter-004",
    "phase": 1,
    "module": "GOC: Intermediate Stability",
    "type": "mcq_order",
    "isTrap": false,
    "prompt": "Arrange the carbanions in decreasing order of stability: (I) HC≡C⁻, (II) C₆H₅⁻, (III) H₂C=CH⁻, (IV) CH₃–CH₂⁻.",
    "svgId": "hybridization_anions",
    "options": [
      "I > II > III > IV",
      "IV > III > II > I",
      "II > I > III > IV",
      "I > III > II > IV"
    ],
    "correctIndex": 0,
    "hints": [
      "Evaluate the % s-character of the orbital holding the lone pair: sp (50% s), sp² (33.3% s), and sp³ (25% s).",
      "Higher s-character pulls the negative charge closer to the nucleus; between phenyl (II) and vinyl (III) (both sp²), additional sp² ring carbons exert slightly greater −I stabilization in C₆H₅⁻."
    ],
    "solution": "I > II > III > IV. Acetylide (sp, 50% s, pKₐ 25) is vastly most stable, followed by sp² phenyl (pKₐ 43) > sp² vinyl (pKₐ 44) > sp³ ethyl (25% s, pKₐ 50).",
    "ncertTag": "GOC — Hybridization % s-Character & Carbanion Stability"
  },
  {
    "id": "goc-inter-005",
    "phase": 1,
    "module": "GOC: Intermediate Stability",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "In 3-methylbut-1-ene, H₂C=CH–CH(CH₃)₂, compare the homolytic C–H Bond Dissociation Energies (BDE) of: (a) vinylic C–H, (b) 3° allylic C–H, (c) 1° methyl C–H.",
    "svgId": "radical_bde_sites",
    "options": [
      "b > c > a",
      "a > c > b",
      "a > b > c",
      "c > a > b"
    ],
    "correctIndex": 1,
    "hints": [
      "Careful—the question asks for Bond Dissociation Energy (energy required to BREAK C–H), NOT radical stability!",
      "Forming a more stable free radical requires LESS energy: Radical stability runs (b) 3° allylic > (c) 1° alkyl > (a) sp² vinylic, so C–H BDE is the exact inverse."
    ],
    "solution": "a > c > b. Homolytic BDE is inversely proportional to product radical stability. Vinylic C(sp²)–H (a) is hardest to break; resonance-stabilized 3° allylic C–H (b) breaks with the lowest energy.",
    "ncertTag": "JEE Main Trap — Inverse Radical Stability vs C–H BDE"
  },
  {
    "id": "goc-inter-006",
    "phase": 1,
    "module": "GOC: Intermediate Stability",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "Why is tropylium bromide ([C₇H₇]⁺Br⁻) water-soluble and ionic at room temperature whereas 5-bromocyclopenta-1,3-diene refuses to ionize?",
    "svgId": "cyclopentadiene_rings",
    "options": [
      "C₇H₇⁺ has more α-hydrogens than C₅H₅⁺",
      "C₇H₇⁺ is planar 6π Hückel aromatic, whereas C₅H₅⁺ would be planar 4π anti-aromatic",
      "7-membered rings have zero Baeyer angle strain",
      "Bromide cannot leave a 5-membered ring due to steric hindrance"
    ],
    "correctIndex": 1,
    "hints": [
      "Count the conjugated π-electrons in the cycloheptatrienyl cation (C₇H₇⁺) versus the cyclopentadienyl cation (C₅H₅⁺).",
      "C₇H₇⁺ has 3 double bonds + 1 empty p-orbital = 6π (4n+2, aromatic!), whereas C₅H₅⁺ has 2 double bonds + 1 empty p-orbital = 4π (4n, anti-aromatic!)."
    ],
    "solution": "Tropylium cation [C₇H₇]⁺ is cyclic, planar, fully conjugated with 6 π-electrons (aromatic), stabilizing the free ion; [C₅H₅]⁺ has 4 π-electrons (anti-aromatic) and is severely destabilized.",
    "ncertTag": "GOC — Aromatic vs Anti-Aromatic Carbocations"
  },

  // =========================================================================
  // PHASE 1 — MODULE 4: GOC: Acidity & Basicity (8 Items, incl. goc-acid-004)
  // =========================================================================
  {
    "id": "goc-acid-001",
    "phase": 1,
    "module": "GOC: Acidity & Basicity",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "Arrange in decreasing order of acidic strength: (I) p-Nitrophenol, (II) o-Nitrophenol, (III) m-Nitrophenol, (IV) Phenol.",
    "svgId": "nitrophenol_isomers",
    "options": [
      "II > I > III > IV",
      "I > II > III > IV",
      "I > III > II > IV",
      "II > III > I > IV"
    ],
    "correctIndex": 1,
    "hints": [
      "Phenols do NOT show the benzoic-acid ortho-effect; instead check whether –OH in o-nitrophenol forms a 6-membered intramolecular hydrogen bond with –NO₂!",
      "Both (I) and (II) enjoy −M + −I stabilization (unlike meta III which has only −I), but intramolecular H-bonding in o-nitrophenol slightly resists H⁺ release, letting para edge ortho."
    ],
    "solution": "I > II > III > IV (NCERT pKₐ: p-NO₂ 7.1 < o-NO₂ 7.2 < m-NO₂ 8.3 < phenol 10.0). Para and ortho both use −M and −I, but intramolecular H-bonding slightly holds H⁺ in ortho.",
    "ncertTag": "Class 12 NCERT Ch. 7 — Nitrophenol pKₐ Order Trap"
  },
  {
    "id": "goc-acid-002",
    "phase": 1,
    "module": "GOC: Acidity & Basicity",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "What is the correct decreasing order of basic strength of ethylamines in AQUEOUS solution?",
    "svgId": "aqueous_amines_et_me",
    "options": [
      "(C₂H₅)₃N > (C₂H₅)₂NH > C₂H₅NH₂ > NH₃",
      "(C₂H₅)₂NH > C₂H₅NH₂ > (C₂H₅)₃N > NH₃",
      "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃",
      "C₂H₅NH₂ > (C₂H₅)₂NH > (C₂H₅)₃N > NH₃"
    ],
    "correctIndex": 2,
    "hints": [
      "In water, basicity balances alkyl +I electron donation (3° > 2° > 1°) against H₂O H-bond hydration of the protonated cation (1° > 2° > 3°).",
      "Because ethyl groups exert a strong +I push, 3° stays ahead of 1° while 2° peaks overall (remember code 2° > 3° > 1° for Ethyl!)."
    ],
    "solution": "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃ (2° > 3° > 1° > NH₃). Combined +I push and H-bond solvation peak at 2°; three ethyls provide enough +I stabilization to beat 1°.",
    "ncertTag": "Class 12 NCERT Ch. 9 — Aqueous Ethylamine Basicity (2-3-1)"
  },
  {
    "id": "goc-acid-003",
    "phase": 1,
    "module": "GOC: Acidity & Basicity",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "What is the correct decreasing order of basic strength of methylamines in AQUEOUS solution?",
    "svgId": "aqueous_amines_et_me",
    "options": [
      "(CH₃)₂NH > (CH₃)₃N > CH₃NH₂ > NH₃",
      "(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃",
      "(CH₃)₃N > (CH₃)₂NH > CH₃NH₂ > NH₃",
      "CH₃NH₂ > (CH₃)₂NH > (CH₃)₃N > NH₃"
    ],
    "correctIndex": 1,
    "hints": [
      "Do NOT confuse methylamines in water with ethylamines in water or with gas-phase basicity!",
      "Smaller –CH₃ groups have weaker +I push than –C₂H₅, so better hydration of CH₃NH₃⁺ (3 H-bonds) beats poorly solvated (CH₃)₃NH⁺ (1 H-bond): code 2° > 1° > 3°."
    ],
    "solution": "(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ (2° > 1° > 3° > NH₃). Weak methyl +I cannot compensate for poor hydration of 3° (CH₃)₃NH⁺, dropping 3° below 1°.",
    "ncertTag": "Class 12 NCERT Ch. 9 — Aqueous Methylamine Basicity (2-1-3)"
  },
  {
    "id": "goc-acid-004",
    "phase": 1,
    "module": "GOC: Acidity & Basicity",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "Arrange in decreasing order of acidic strength: (I) o-Nitrobenzoic acid, (II) p-Nitrobenzoic acid, (III) m-Nitrobenzoic acid, (IV) Benzoic acid.",
    "svgId": "nitrobenzoic_isomers",
    "options": [
      "I > II > III > IV",
      "II > I > III > IV",
      "I > III > II > IV",
      "II > III > I > IV"
    ],
    "correctIndex": 0,
    "hints": [
      "Check whether an ortho substituent on benzoic acid causes Steric Inhibition of Resonance (SIR).",
      "Ortho-effect twists the -COOH group out of the benzene plane, preventing ring resonance from destabilizing the carboxylate ion, making ortho-substituted benzoic acids stronger regardless of -NO2's electronic nature."
    ],
    "solution": "I > II > III > IV. (I) wins via the ortho-effect (SIR) + strong -I. (II) beats (III) because -NO2 exerts both -M and -I at para, but only -I at meta. (IV) has no EWG.",
    "ncertTag": "GOC / Carboxylic Acids — Classic JEE Main Trap"
  },
  {
    "id": "goc-acid-005",
    "phase": 1,
    "module": "GOC: Acidity & Basicity",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Unlabeled benzoic acid (C₆H₅COOH) is treated with isotopically labeled aqueous NaH¹⁴CO₃, while p-nitrophenol is tested separately with NaHCO₃. What happens?",
    "svgId": "nahco3_isotopic_test",
    "options": [
      "Both evolve ¹⁴CO₂ gas",
      "Benzoic acid evolves unlabeled ¹²CO₂ from –COOH, while p-nitrophenol does not react",
      "Benzoic acid evolves labeled ¹⁴CO₂ (from NaH¹⁴CO₃), while p-nitrophenol does NOT liberate CO₂",
      "Both evolve unlabeled ¹²CO₂"
    ],
    "correctIndex": 2,
    "hints": [
      "Compare pKₐ values against carbonic acid (H₂CO₃, pKₐ₁ ≈ 6.4): benzoic acid has pKₐ ≈ 4.2, whereas p-nitrophenol has pKₐ ≈ 7.1.",
      "Acid-base proton transfer simply protonates H¹⁴CO₃⁻ into unstable H₂¹⁴CO₃, which decomposes into H₂O + ¹⁴CO₂↑—the –COO⁻ group stays intact as C₆H₅COONa!"
    ],
    "solution": "Benzoic acid (pKₐ 4.2 < 6.4) protonates H¹⁴CO₃⁻ to release ¹⁴CO₂↑ strictly from bicarbonate. p-Nitrophenol (pKₐ 7.1 > 6.4) is weaker than H₂CO₃ and fails the NaHCO₃ test (unlike picric acid, pKₐ 0.4).",
    "ncertTag": "POC / GOC — NaH¹⁴CO₃ Isotopic Tracer & pKₐ Threshold Trap"
  },
  {
    "id": "goc-acid-006",
    "phase": 1,
    "module": "GOC: Acidity & Basicity",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Compare the basic strength of (I) N,N-Dimethylaniline and (II) 2,6-Dimethyl-N,N-dimethylaniline.",
    "svgId": "aniline_sip_vs_sir",
    "options": [
      "(I) > (II) due to ortho-effect steric hindrance to protonation",
      "(II) > (I) because Steric Inhibition of Resonance (SIR) twists –N(CH₃)₂ out of the ring plane, localizing the nitrogen lone pair for H⁺ capture",
      "(I) = (II) because +I of methyl cancels steric hindrance",
      "(I) > (II) because methyl groups withdraw electrons at ortho"
    ],
    "correctIndex": 1,
    "hints": [
      "Distinguish small 1° –NH₂ (no SIR twist, suffers ortho solvation hindrance) from bulky 3° –N(CH₃)₂ flanked by two ortho-CH₃ groups!",
      "Severe steric clash between –N(CH₃)₂ and the 2,6-methyls twists N's lone pair perpendicular to the benzene π-cloud, stopping ring delocalization and raising basicity."
    ],
    "solution": "(II) > (I). In (II), two ortho-methyls force bulky –N(CH₃)₂ out of plane (SIR), shutting off lone-pair delocalization into benzene and increasing basicity over coplanar (I).",
    "ncertTag": "JEE Main / Adv — SIR Basicity Boost in 3° Arylamines"
  },
  {
    "id": "goc-acid-007",
    "phase": 1,
    "module": "GOC: Acidity & Basicity",
    "type": "mcq_order",
    "isTrap": false,
    "prompt": "Arrange in decreasing order of basic strength: (I) Guanidine HN=C(NH₂)₂, (II) Ethanamine, (III) Pyridine, (IV) Aniline.",
    "svgId": "guanidine_structure",
    "options": [
      "II > I > III > IV",
      "I > II > III > IV",
      "I > II > IV > III",
      "II > III > I > IV"
    ],
    "correctIndex": 1,
    "hints": [
      "Protonate the imine (=NH) nitrogen of guanidine and draw the resonance structures of the resulting guanidinium cation [C(NH₂)₃]⁺.",
      "Guanidinium has 3 IDENTICAL equivalent resonance structures (strongest neutral organic base); sp³ localized ethanamine beats sp² localized pyridine, which beats delocalized aniline."
    ],
    "solution": "I > II > III > IV. Guanidinium ion enjoys 3 equivalent resonance hybrids (pKₐH ≈ 13.6) > sp³ ethanamine (10.7) > localized sp² pyridine (5.2) > ring-delocalized aniline (4.6).",
    "ncertTag": "GOC — Guanidine Equivalent Resonance & Hybridization Basicity"
  },
  {
    "id": "goc-acid-008",
    "phase": 1,
    "module": "GOC: Acidity & Basicity",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "When 1 equivalent of NaNH₂ is added to the aromatic compound carrying (a) –COOH, (b) phenolic –OH, and (c) terminal –C≡CH, which proton is abstracted selectively?",
    "svgId": "polyfunc_deprotonation",
    "options": [
      "Terminal alkyne proton (c) because NaNH₂ is specific for alkynes",
      "Phenolic proton (b) due to direct ring attachment",
      "Carboxylic acid proton (a) because thermodynamic acid-base reaction removes the lowest-pKₐ proton first",
      "An equimolar mixture of (a), (b), and (c) anions forms"
    ],
    "correctIndex": 2,
    "hints": [
      "Rank the pKₐ values of the three acidic protons: –COOH (~4–5), Ar–OH (~10), and –C≡CH (~25).",
      "With exactly 1 equivalent of base (NH₂⁻), proton transfer rapidly equilibrates to leave the most stable conjugate base."
    ],
    "solution": "Carboxylic acid proton (a) is removed exclusively. Acidity runs –COOH (pKₐ ~4.2) >> Ar–OH (~10) >> –C≡CH (~25), so 1 equiv. of NH₂⁻ neutralizes only –COOH.",
    "ncertTag": "GOC — Selective Polyfunctional Deprotonation"
  },

  // =========================================================================
  // PHASE 1 — MODULE 5: GOC: Aromaticity (6 Items)
  // =========================================================================
  {
    "id": "goc-arom-001",
    "phase": 1,
    "module": "GOC: Aromaticity",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "Arrange the nitrogen heterocycles in decreasing order of basicity: (I) Pyridine, (II) Pyrrole, (III) Piperidine.",
    "svgId": "pyrrole_vs_pyridine",
    "options": [
      "I > III > II",
      "III > I > II",
      "III > II > I",
      "I > II > III"
    ],
    "correctIndex": 1,
    "hints": [
      "Identify the orbital holding nitrogen's lone pair in each ring: sp³ localized (piperidine), sp² orthogonal to 6π (pyridine), or 2p inside the 6π sextet (pyrrole).",
      "Protonating pyrrole steals two electrons from its 6π aromatic loop, destroying aromaticity!"
    ],
    "solution": "III > I > II. Piperidine (localized sp³ N, pKₐH ~11.2) > Pyridine (localized sp² N outside 6π ring, pKₐH ~5.2) >> Pyrrole (lone pair needed for 6π aromaticity, virtually non-basic).",
    "ncertTag": "GOC — Pyrrole vs Pyridine Lone-Pair Orbital Trap"
  },
  {
    "id": "goc-arom-002",
    "phase": 1,
    "module": "GOC: Aromaticity",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Cyclooctatetraene (C₈H₈) reacts readily with 2 equivalents of potassium metal to form K₂[C₈H₈]. Classify C₈H₈ and [C₈H₈]²⁻ respectively:",
    "svgId": "cot_and_dianion",
    "options": [
      "Anti-aromatic and Aromatic",
      "Non-aromatic (tub-shaped) and Aromatic (planar 10π)",
      "Aromatic and Anti-aromatic",
      "Non-aromatic and Non-aromatic"
    ],
    "correctIndex": 1,
    "hints": [
      "Watch out for the #1 JEE Main trap on C₈H₈: does an 8-membered 8π ring stay planar and suffer anti-aromaticity, or bend out of plane?",
      "Neutral C₈H₈ adopts a non-planar 'tub' conformation (non-aromatic); gaining 2e⁻ gives 10π (4n+2, n=2), which flattens into a regular planar aromatic octagon!"
    ],
    "solution": "Non-aromatic and Aromatic. Neutral C₈H₈ bends into a non-planar tub to escape 8π anti-aromaticity (non-aromatic). [C₈H₈]²⁻ has 10 π-electrons and flattens into a planar Hückel aromatic ring.",
    "ncertTag": "Classic JEE Main Trap — COT Tub Non-Aromaticity vs 10π Dianion"
  },
  {
    "id": "goc-arom-003",
    "phase": 1,
    "module": "GOC: Aromaticity",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "Why does cyclopenta-1,3-diene have an extraordinarily low hydrocarbon pKₐ ≈ 16 (comparable to water/alcohols, and 10²⁰× more acidic than cycloheptatriene)?",
    "svgId": "cyclopentadiene_rings",
    "options": [
      "Its sp³ CH₂ carbon has unusually high angle strain",
      "Loss of H⁺ converts non-aromatic cyclopenta-1,3-diene into the planar, symmetrical 6π aromatic cyclopentadienyl anion [C₅H₅]⁻",
      "Cyclopenta-1,3-diene is anti-aromatic before deprotonation",
      "Inductive −I pull of two double bonds equals a carbonyl group"
    ],
    "correctIndex": 1,
    "hints": [
      "Draw the conjugate base formed when the sp³ –CH₂– loses H⁺ as a carbanion lone pair.",
      "The lone pair enters a p-orbital on C-5, creating a cyclic, planar 5-carbon loop with 2 + 2 + 2 = 6 π-electrons (Hückel n = 1 aromatic!)."
    ],
    "solution": "Deprotonating cyclopenta-1,3-diene generates the cyclic, planar, 6π-electron cyclopentadienyl anion [C₅H₅]⁻, gaining huge Hückel aromatic stabilization energy.",
    "ncertTag": "GOC — Aromaticity-Driven Hydrocarbon Acidity"
  },
  {
    "id": "goc-arom-004",
    "phase": 1,
    "module": "GOC: Aromaticity",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Between (II) 3-bromocyclopropene and (III) 5-bromocyclopenta-1,3-diene, which gives an immediate pale-yellow AgBr precipitate with alcoholic AgNO₃ at room temperature?",
    "svgId": "cyclopentadiene_rings",
    "options": [
      "Both give instant AgBr precipitate because both are allylic bromides",
      "Only (III) because 5-membered rings have less angle strain than 3-membered rings",
      "Only (II) because Ag⁺-assisted Br⁻ departure forms the 2π (n=0) aromatic cyclopropenium cation, whereas (III) would form 4π anti-aromatic [C₅H₅]⁺",
      "Neither reacts because sp³ C–Br bonds never react with AgNO₃"
    ],
    "correctIndex": 2,
    "hints": [
      "Ag⁺ pulls off Br⁻ heterolytically (SN1-like); count the π-electrons in the carbocation left behind in each ring!",
      "Cyclopropenium cation [C₃H₃]⁺ has 2 π-electrons (4n+2 for n=0 → Aromatic!), overriding 3-ring strain; [C₅H₅]⁺ has 4 π-electrons (anti-aromatic barrier)."
    ],
    "solution": "Only (II) 3-bromocyclopropene precipitates AgBr immediately. Ionization yields the 2π Hückel aromatic cyclopropenium cation (n = 0), while (III) resists forming 4π anti-aromatic [C₅H₅]⁺.",
    "ncertTag": "JEE Main — AgNO₃ Precipitation & 2π Aromaticity Test"
  },
  {
    "id": "goc-arom-005",
    "phase": 1,
    "module": "GOC: Aromaticity",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "Why do cyclopropenone (I) and tropone (II) display unusually high dipole moments and significantly higher carbonyl basicity than simple cyclic ketones?",
    "svgId": "quasi_aromatic_ketones",
    "options": [
      "They exist 100% as enol tautomers",
      "Polarization of C=O into C⁺–O⁻ creates a 2π (cyclopropenium) or 6π (tropylium) Hückel aromatic ring (quasi-aromaticity)",
      "Angle strain compresses the C=O bond length",
      "Both molecules are anti-aromatic in their dipolar forms"
    ],
    "correctIndex": 1,
    "hints": [
      "Push the carbonyl π-electrons onto electronegative oxygen (C=O → C⁺–O⁻) and inspect the ring's π-electron count.",
      "In (I), C⁺ completes a 2π aromatic 3-membered ring; in (II), C⁺ completes a 6π aromatic 7-membered tropylium ring!"
    ],
    "solution": "Both are quasi-aromatic ketones: charge-separated C⁺–O⁻ resonance contributors gain 2π (n=0) and 6π (n=1) Hückel aromaticity respectively, elevating dipole moment and O-basicity.",
    "ncertTag": "GOC — Quasi-Aromatic Compounds"
  },
  {
    "id": "goc-arom-006",
    "phase": 1,
    "module": "GOC: Aromaticity",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "How many of the following six species are AROMATIC? Furan, Thiophene, Anthracene, Cycloheptatriene (C₇H₈), Cyclopentadienyl cation (C₅H₅⁺), and Pyridine.",
    "svgId": "pyrrole_vs_pyridine",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correctIndex": 1,
    "hints": [
      "Check each of the six for an unbroken loop of p-orbitals and (4n + 2) π-electrons.",
      "Furan (6π), Thiophene (6π), Anthracene (14π), and Pyridine (6π) are aromatic; C₇H₈ has an sp³ –CH₂– break (non-aromatic) and C₅H₅⁺ has 4π (anti-aromatic)."
    ],
    "solution": "4 species (Furan, Thiophene, Anthracene, and Pyridine). Cycloheptatriene is non-aromatic (sp³ CH₂ interrupts conjugation) and C₅H₅⁺ is 4π anti-aromatic.",
    "ncertTag": "JEE Main Integer/Count Style — Aromatic Species Filter"
  },

  // =========================================================================
  // PHASE 1 — MODULE 6: Basic Isomerism (5 Items)
  // =========================================================================
  {
    "id": "isom-001",
    "phase": 1,
    "module": "Basic Isomerism",
    "type": "mcq_order",
    "isTrap": true,
    "prompt": "Arrange in decreasing order of equilibrium enol content: (I) Acetone, (II) Acetoacetic ester (CH₃COCH₂COOEt), (III) Acetylacetone (CH₃COCH₂COCH₃), (IV) Phenol.",
    "svgId": "keto_enol_series",
    "options": [
      "III > IV > II > I",
      "IV > III > II > I",
      "IV > II > III > I",
      "III > II > IV > I"
    ],
    "correctIndex": 1,
    "hints": [
      "Recognize that Phenol IS the enol tautomer of cyclohexa-2,4-dienone—gaining full 36 kcal/mol benzene aromaticity!",
      "Between β-dicarbonyls (III) and (II), both form conjugated 6-membered H-bonded enols, but in ester (II), –OEt cross-conjugation reduces C=O H-bond acceptor strength (~8% vs ~76%)."
    ],
    "solution": "IV > III > II > I. Phenol (~100%, aromaticity) > Acetylacetone (~76%, conjugated + strong intramolecular H-bond) > Ethyl acetoacetate (~8%, ester cross-resonance) > Acetone (~10⁻⁴%).",
    "ncertTag": "GOC / Isomerism — Keto-Enol Equilibrium Order Trap"
  },
  {
    "id": "isom-002",
    "phase": 1,
    "module": "Basic Isomerism",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Assign the CIP (E/Z) configuration of the alkene shown, where C-left carries top –Br and bottom –Cl, and C-right carries top –CHO and bottom –CH₂OH.",
    "svgId": "ez_cip_alkene",
    "options": [
      "(E) because –CH₂OH has higher molar mass than –CHO",
      "(Z) because higher-priority –Br (Z=35 > 17) and higher-priority –CHO [(O,O,H) > (O,H,H)] both lie on the top side",
      "(E) because –CH₂OH outranks –CHO by having three single bonds",
      "Cannot use E/Z because all four groups are different"
    ],
    "correctIndex": 1,
    "hints": [
      "Apply Cahn–Ingold–Prelog (CIP) atomic number rules independently to C-left and C-right—never use total group molar mass!",
      "Left C: Br (Z=35) > Cl (Z=17) (top). Right C: –CH=O counts as C bonded to (O, O, H) via duplicate atom rule, beating –CH₂OH which is C bonded to (O, H, H) (top)."
    ],
    "solution": "(Z) configuration. Top-left –Br beats –Cl, and top-right –CHO [(O,O,H)] beats –CH₂OH [(O,H,H)]. Both #1 priority groups sit on the same (top) face (Zusammen = Z).",
    "ncertTag": "Stereochemistry — CIP Duplicate-Atom E/Z Trap"
  },
  {
    "id": "isom-003",
    "phase": 1,
    "module": "Basic Isomerism",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Why are BOTH meso-tartaric acid and racemic (±)-tartaric acid optically inactive, yet only one can be resolved into optically active fractions?",
    "svgId": "tartaric_fischer",
    "options": [
      "Meso has no chiral centers, while racemic has two chiral centers",
      "Meso is a single achiral molecule (internal compensation via σ mirror plane, non-resolvable), whereas racemic (±) is a 1:1 mixture of enantiomers (external compensation, resolvable)",
      "Both can be resolved using a chiral amine base",
      "Meso rotates light at low temperatures whereas racemic never does"
    ],
    "correctIndex": 1,
    "hints": [
      "Compare cancellation WITHIN one molecule (2R, 3S mirror halves) against cancellation BETWEEN two separate molecules (50% 2R,3R + 50% 2S,3S).",
      "Resolution separates different molecules in a mixture; a meso compound is already a single pure achiral species."
    ],
    "solution": "Meso-tartaric acid possesses two chiral centers (2R,3S) with an internal mirror plane σ (internal compensation → single pure achiral compound, non-resolvable). Racemic (±) is an equimolar external mixture and is resolvable.",
    "ncertTag": "Class 12 NCERT — Internal vs External Compensation Trap"
  },
  {
    "id": "isom-004",
    "phase": 1,
    "module": "Basic Isomerism",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Which statement accurately describes penta-2,3-diene (CH₃–CH=C=CH–CH₃)?",
    "svgId": "cumulene_allene",
    "options": [
      "It is planar and shows cis/trans geometrical isomerism",
      "It is achiral because it contains zero asymmetric sp³ carbon atoms",
      "It is chiral (optically active enantiomers exist) because an even number of cumulated double bonds holds terminal groups in perpendicular planes lacking σ and i",
      "It exists as a meso compound"
    ],
    "correctIndex": 2,
    "hints": [
      "Examine the central sp carbon of C=C=C: its two π-bonds use mutually perpendicular p_x and p_y orbitals!",
      "Because the left (CH₃, H) plane lies at 90° to the right (CH₃, H) plane and each end has two different groups (CH₃ ≠ H), the molecule has no plane or center of symmetry."
    ],
    "solution": "Penta-2,3-diene is axially chiral and resolvable into d/l enantiomers (no GI). Even-numbered cumulenes (a≠b)C=C=C(a≠b) have orthogonal terminal planes with neither σ nor i.",
    "ncertTag": "JEE Main Stereochemistry — Chiral Allene Without Chiral Center"
  },
  {
    "id": "isom-005",
    "phase": 1,
    "module": "Basic Isomerism",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "What is the total number of stereoisomers of 2,3-dichlorobutane (CH₃–CHCl–CHCl–CH₃)?",
    "svgId": "tartaric_fischer",
    "options": [
      "4 (two pairs of enantiomers)",
      "3 (one d/l enantiomeric pair + one optically inactive meso isomer)",
      "2 (only cis and trans)",
      "1 (completely achiral)"
    ],
    "correctIndex": 1,
    "hints": [
      "Do NOT blindly apply 2ⁿ = 2² = 4 without checking whether the molecule has symmetrical ends!",
      "(2R,3S) and (2S,3R) are superimposable due to the internal mirror plane between C-2 and C-3, collapsing into a single meso stereoisomer."
    ],
    "solution": "3 stereoisomers total: optically active (2R,3R), its enantiomer (2S,3S), and the single achiral meso-(2R,3S) stereoisomer. Symmetrical n = 2 gives 2^(2−1) + 2^(0) = 3.",
    "ncertTag": "Stereochemistry — Symmetrical 2ⁿ Stereoisomer Count Trap"
  },

  // =========================================================================
  // PHASE 1 — MODULE 7: Biomolecules (NCERT) (5 Items)
  // =========================================================================
  {
    "id": "bio-001",
    "phase": 1,
    "module": "Biomolecules (NCERT)",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Which statement correctly contrasts Sucrose with Maltose and Lactose?",
    "svgId": "disaccharide_comparison",
    "options": [
      "All three are non-reducing disaccharides",
      "Sucrose is a reducing sugar because it contains fructose",
      "Sucrose is NON-reducing and shows NO mutarotation because C-1 of α-D-glucose links directly to C-2 of β-D-fructose, locking both anomeric carbons",
      "Maltose is non-reducing while sucrose and lactose are reducing"
    ],
    "correctIndex": 2,
    "hints": [
      "Check whether a free hemiacetal or hemiketal –OH remains at an anomeric carbon in each disaccharide.",
      "In sucrose, BOTH reducing centers (glucose C-1 and fructose C-2) are consumed in the glycosidic oxygen bridge; maltose (α-1,4) and lactose (β-1,4) keep one free C-1 hemiacetal."
    ],
    "solution": "Sucrose links C1(α-D-glucose) to C2(β-D-fructose), leaving zero free hemiacetal/hemiketal groups—making it non-reducing and unable to mutarotate, unlike maltose and lactose.",
    "ncertTag": "Class 12 NCERT Ch. 10 — Sucrose Non-Reducing Anomeric Lock"
  },
  {
    "id": "bio-002",
    "phase": 1,
    "module": "Biomolecules (NCERT)",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "According to NCERT, which experimental observation directly proved that D-glucose does NOT exist predominantly as an open-chain free aldehyde?",
    "svgId": "glucose_reagent_map",
    "options": [
      "It fails to reduce Tollens' reagent and Fehling's solution",
      "Despite having an aldehyde group, D-glucose does NOT give Schiff's test and does NOT form a hydrogensulfite addition product with NaHSO₃",
      "It does not react with HI on prolonged heating",
      "It forms n-hexane instead of cyclohexane with Br₂/H₂O"
    ],
    "correctIndex": 1,
    "hints": [
      "Recall that D-glucose DOES reduce Tollens'/Fehling's (in alkaline medium, trace open-chain shifts equilibrium) and gives n-hexane with HI.",
      "Weak reversible reagents that cannot pull open the stable 6-membered C1–O–C5 pyranose hemiacetal ring—specifically Schiff's reagent, 2,4-DNP, and NaHSO₃—give NEGATIVE tests!"
    ],
    "solution": "D-Glucose fails Schiff's test, 2,4-DNP test, and NaHSO₃ addition (and glucose pentaacetate fails NH₂OH), proving the –CHO group is locked in a cyclic C1–C5 hemiacetal ring.",
    "ncertTag": "Class 12 NCERT Biomolecules — Cyclic Structure Proof of Glucose"
  },
  {
    "id": "bio-003",
    "phase": 1,
    "module": "Biomolecules (NCERT)",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "Identify products (X) and (Y) when D-glucose reacts separately with mild Br₂/H₂O → (X) and with conc. HNO₃ → (Y):",
    "svgId": "glucose_reagent_map",
    "options": [
      "(X) = Saccharic acid, (Y) = Gluconic acid",
      "(X) = Gluconic acid (monocarboxylic), (Y) = Saccharic acid (dicarboxylic)",
      "(X) = n-Hexane, (Y) = Gluconic acid",
      "(X) = Sorbitol, (Y) = Glucuronic acid"
    ],
    "correctIndex": 1,
    "hints": [
      "Bromine water is a mild selective oxidant that oxidizes –CHO without touching alcohols.",
      "Nitric acid is a strong oxidant that oxidizes BOTH the C-1 aldehyde and the primary C-6 –CH₂OH group (confirming the presence of one 1° –OH group)."
    ],
    "solution": "(X) = Gluconic acid (C-1 –CHO → –COOH) and (Y) = Saccharic acid (both C-1 –CHO and C-6 –CH₂OH oxidized to –COOH).",
    "ncertTag": "Class 12 NCERT — Glucose Oxidation Diagnostic Pair"
  },
  {
    "id": "bio-004",
    "phase": 1,
    "module": "Biomolecules (NCERT)",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Natural fruit sugar is designated D-(−)-fructose. What do 'D' and '(−)' rigorously signify?",
    "svgId": "fischer_dl_glyceraldehyde",
    "options": [
      "'D' means dextrorotatory in water while '(−)' means levorotatory in ethanol",
      "'D' means the C-5 (bottom-most chiral center) –OH lies on the right in Fischer projection (relative to D-glyceraldehyde), while '(−)' independently indicates experimental levorotation",
      "'D' means (R) absolute configuration at C-3 and '(−)' means non-reducing",
      "It is a misprint because all D-sugars must be (+)"
    ],
    "correctIndex": 1,
    "hints": [
      "Never confuse capital D / L (relative structural configuration) with (+) / (−) or d / l (measured polarimeter optical rotation)!",
      "Capital D inspects ONLY whether –OH on the highest-numbered chiral carbon (C-5 in hexoses) sits on the right side of the Fischer projection."
    ],
    "solution": "Capital 'D' denotes relative configuration at C-5 (–OH on the right in Fischer projection, matching D-(+)-glyceraldehyde). '(−)' is the experimentally measured levorotation (-92.4°), totally independent of D/L.",
    "ncertTag": "NCERT Biomolecules — D/L vs (+)/(−) Notation Trap"
  },
  {
    "id": "bio-005",
    "phase": 1,
    "module": "Biomolecules (NCERT)",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "Which pair of structural differences accurately distinguishes double-stranded DNA from RNA?",
    "svgId": "dna_rna_basepair",
    "options": [
      "DNA contains D-ribose and Uracil; RNA contains 2-deoxy-D-ribose and Thymine",
      "DNA contains β-D-2-deoxyribose (no C2'–OH) and Thymine (A=T, G≡C); RNA contains β-D-ribose (C2'–OH present) and Uracil",
      "DNA lacks purine bases while RNA lacks pyrimidine bases",
      "DNA contains α-D-glucose phosphate backbone whereas RNA uses ribose"
    ],
    "correctIndex": 1,
    "hints": [
      "Check the C-2' position of the pentose sugar in 'Deoxy-ribonucleic acid' versus 'Ribonucleic acid'.",
      "Recall which pyrimidine base (5-methyluracil = Thymine vs Uracil) pairs with Adenine in DNA vs RNA."
    ],
    "solution": "DNA uses β-D-2-deoxyribose (missing –OH at C-2') and bases A, G, C, Thymine (A=T with 2 H-bonds, G≡C with 3 H-bonds). RNA uses β-D-ribose and Uracil instead of Thymine.",
    "ncertTag": "Class 12 NCERT Ch. 10 — Nucleic Acid Sugar & Base Trap"
  },

  // =========================================================================
  // PHASE 1 — MODULE 8: Purification & POC Basics (5 Items)
  // =========================================================================
  {
    "id": "poc-001",
    "phase": 1,
    "module": "Purification & POC Basics",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "For which of the four nitrogenous compounds shown CAN nitrogen be quantitatively estimated by Kjeldahl's method?",
    "svgId": "kjeldahl_substrates",
    "options": [
      "All four: (I), (II), (III), and (IV)",
      "Only (I) Aniline (fails for –NO₂, –N=N– azo, and ring-N in Pyridine)",
      "(I) Aniline and (IV) Pyridine",
      "(II) Nitrobenzene and (III) Azobenzene"
    ],
    "correctIndex": 1,
    "hints": [
      "Kjeldahl's method requires conc. H₂SO₄ digestion to convert all nitrogen quantitatively into ammonium sulfate (NH₄)₂SO₄.",
      "NCERT explicit exception rule: Nitro (–NO₂), azo/diazo (–N=N–), and nitrogen inside an aromatic ring (pyridine, quinoline) do NOT convert to (NH₄)₂SO₄!"
    ],
    "solution": "Only (I) Aniline succeeds. Kjeldahl's method fails for nitrobenzene (–NO₂), azobenzene (–N=N–), and pyridine (ring N); those require Dumas' N₂-gas method.",
    "ncertTag": "Class 11 NCERT POC — Classic Kjeldahl Failure Trap"
  },
  {
    "id": "poc-002",
    "phase": 1,
    "module": "Purification & POC Basics",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Why does (I) Hydrazine (H₂N–NH₂) fail to give Prussian blue in Lassaigne's nitrogen test, while (II) Thiourea (H₂N–CS–NH₂) gives a blood-red color with Fe³⁺?",
    "svgId": "lassaigne_substrates",
    "options": [
      "Hydrazine is insoluble in water while thiourea is soluble",
      "Hydrazine lacks Carbon (cannot form NaCN → no [Fe(CN)₆]⁴⁻), while thiourea contains C + N + S together, forming NaSCN → blood-red [Fe(SCN)]²⁺",
      "Hydrazine forms NaSCN instead of NaCN",
      "Hydrazine contains sp² nitrogen that resists molten sodium"
    ],
    "correctIndex": 1,
    "hints": [
      "Look at the formula of cyanide ion (CN⁻) required for Prussian blue Fe₄[Fe(CN)₆]₃: it needs BOTH Carbon and Nitrogen!",
      "Hydrazine (N₂H₄) has zero carbon atoms; thiourea has C, N, and S, fusing into thiocyanate (SCN⁻) which forms blood-red [Fe(SCN)]²⁺ with Fe³⁺."
    ],
    "solution": "Lassaigne's Prussian blue test requires Na + C + N → NaCN; carbon-free hydrazine (NH₂NH₂) cannot form CN⁻ (unless starch/carbon is added). Thiourea forms NaSCN → blood-red [Fe(SCN)]²⁺.",
    "ncertTag": "NCERT POC — Lassaigne Carbon-Free False Negative & SCN⁻ Trap"
  },
  {
    "id": "poc-003",
    "phase": 1,
    "module": "Purification & POC Basics",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "Before adding AgNO₃ to Lassaigne's Sodium Fusion Extract (SFE) to test for halogens, why MUST the extract be acidified and boiled with conc. HNO₃?",
    "svgId": "mc_lassaigne_sfe",
    "options": [
      "To oxidize halide ions (Cl⁻, Br⁻, I⁻) into free X₂ gases",
      "To decompose NaCN and Na₂S and expel them as volatile HCN↑ and H₂S↑, preventing false white AgCN↓ and black Ag₂S↓ precipitates",
      "To convert covalent C–Cl bonds into ionic Cl⁻",
      "To neutralize excess AgNO₃"
    ],
    "correctIndex": 1,
    "hints": [
      "Ask what else besides X⁻ is swimming in the SFE if the organic sample also contained N or S!",
      "Both CN⁻ and S²⁻ react with Ag⁺ to form insoluble precipitates (AgCN↓ white, Ag₂S↓ black) unless expelled first as HCN↑ and H₂S↑ by boiling with conc. HNO₃."
    ],
    "solution": "Boiling SFE with conc. HNO₃ drives off CN⁻ as HCN↑ and S²⁻ as H₂S↑; otherwise Ag⁺ would precipitate white AgCN or black Ag₂S and mimic/mask silver halides.",
    "ncertTag": "Class 11 NCERT POC — AgNO₃ Halide Test HNO₃ Boil Step"
  },
  {
    "id": "poc-004",
    "phase": 1,
    "module": "Purification & POC Basics",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "A 1:1 mixture of o-nitrophenol and p-nitrophenol is separated cleanly by steam distillation. Which isomer distills over with steam and why?",
    "svgId": "steam_distill_phenols",
    "options": [
      "p-Nitrophenol, because its zero dipole moment increases volatility",
      "o-Nitrophenol, because intramolecular H-bonding keeps it as discrete steam-volatile monomers while p-nitrophenol associates via intermolecular H-bonding",
      "p-Nitrophenol, because intramolecular H-bonding raises boiling point of o-nitrophenol",
      "Both co-distill equally because they have identical molecular mass"
    ],
    "correctIndex": 1,
    "hints": [
      "Compare chelated 6-membered ring H-bonding WITHIN one o-nitrophenol molecule against chain H-bonding BETWEEN neighboring p-nitrophenol molecules.",
      "Intermolecular association glues p-nitrophenol molecules together (high bp, stays in flask); self-satisfied o-nitrophenol has weak neighbor attraction and vaporizes with steam."
    ],
    "solution": "o-Nitrophenol is steam-volatile: intramolecular H-bonding prevents association with neighbors. p-Nitrophenol forms strong intermolecular H-bond networks and remains behind.",
    "ncertTag": "NCERT Alcohols/Phenols & POC — Steam Distillation Classic"
  },
  {
    "id": "poc-005",
    "phase": 1,
    "module": "Purification & POC Basics",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "When fusing thiourea (H₂N–CS–NH₂) in Lassaigne's test, what happens if a large EXCESS of sodium metal is used instead of a moderate amount?",
    "svgId": "lassaigne_substrates",
    "options": [
      "The blood-red [Fe(SCN)]²⁺ color becomes ten times darker",
      "Excess Na decomposes NaSCN into NaCN + Na₂S, eliminating the blood-red SCN⁻ color and allowing separate CN⁻ and S²⁻ tests",
      "Sulfur evaporates as SO₂ gas",
      "Sodium forms explosive NaN₃ azide"
    ],
    "correctIndex": 1,
    "hints": [
      "Write the reaction of sodium thiocyanate (NaSCN) with 2 extra equivalents of molten sodium metal!",
      "NaSCN + 2 Na → NaCN + Na₂S: breaking SCN⁻ apart removes thiocyanate ion so blood-red [Fe(SCN)]²⁺ no longer masks Prussian blue!"
    ],
    "solution": "Excess molten Na cleaves thiocyanate (NaSCN + 2 Na → NaCN + Na₂S). Consequently, the blood-red [Fe(SCN)]²⁺ test vanishes and distinct CN⁻ / S²⁻ ions are formed.",
    "ncertTag": "Class 11 NCERT POC — Excess Sodium Effect on NaSCN"
  },

  // =========================================================================
  // PHASE 2 — MODULE 9: Hydrocarbons (3 Items)
  // =========================================================================
  {
    "id": "p2-hydro-001",
    "phase": 2,
    "module": "Hydrocarbons",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Predict the major products when 3-methylbut-1-ene, (CH₃)₂CH–CH=CH₂, reacts with (A) HBr in dark vs. (B) HBr / benzoyl peroxide (R₂O₂):",
    "svgId": "alkene_hbr_substrates",
    "options": [
      "(A) 2-Bromo-3-methylbutane; (B) 1-Bromo-3-methylbutane",
      "(A) 2-Bromo-2-methylbutane (via 1,2-hydride shift); (B) 1-Bromo-3-methylbutane (no radical rearrangement)",
      "(A) 2-Bromo-2-methylbutane; (B) 2-Bromo-3-methylbutane",
      "(A) 1-Bromo-3-methylbutane; (B) 2-Bromo-2-methylbutane"
    ],
    "correctIndex": 1,
    "hints": [
      "In dark ionic HBr addition, protonation forms a 2° carbocation adjacent to a 3° –CH(CH₃)₂ carbon—check for a 1,2-hydride shift!",
      "In HBr / R₂O₂, Br• adds directly to C-1 to give a 2° free radical, and carbon free radicals do NOT undergo 1,2-hydride shifts."
    ],
    "solution": "(A) Dark HBr forms 2° carbocation → rapid 1,2-H⁻ shift to 3° carbocation → 2-bromo-2-methylbutane. (B) Peroxide Br• radical path proceeds without rearrangement → 1-bromo-3-methylbutane.",
    "ncertTag": "JEE Main Classic — Carbocation Hydride Shift vs Kharasch Radical"
  },
  {
    "id": "p2-hydro-002",
    "phase": 2,
    "module": "Hydrocarbons",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "What is the major product when Propene (CH₃–CH=CH₂) is treated with HCl in the presence of benzoyl peroxide (PhCO–O–O–COPh)?",
    "svgId": "alkene_hbr_substrates",
    "options": [
      "1-Chloropropane (anti-Markovnikov peroxide product)",
      "2-Chloropropane (Markovnikov product, because HCl does NOT show the peroxide effect)",
      "1,2-Dichloropropane",
      "Allyl chloride"
    ],
    "correctIndex": 1,
    "hints": [
      "Stop before picking 1-chloropropane! Check which hydrogen halides actually have two exothermic chain-propagation steps with R₂O₂.",
      "The strong H–Cl bond (430 kJ/mol) makes R• + H–Cl → R–H + Cl• endothermic, breaking the radical chain—so HCl + peroxide reverts to normal ionic Markovnikov addition!"
    ],
    "solution": "2-Chloropropane. Kharasch anti-Markovnikov peroxide addition occurs ONLY with HBr. With HCl (and HI), one radical propagation step is endothermic, so ionic Markovnikov addition dominates.",
    "ncertTag": "Class 11 NCERT Hydrocarbons — HCl Peroxide Exception Trap"
  },
  {
    "id": "p2-hydro-003",
    "phase": 2,
    "module": "Hydrocarbons",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "Identify products of Path A (but-2-yne + H₂ / Pd-CaCO₃ Lindlar's catalyst) and Path B (but-2-yne + Na / liquid NH₃):",
    "svgId": "alkyne_stereored",
    "options": [
      "Path A = trans-but-2-ene; Path B = cis-but-2-ene",
      "Path A = cis-but-2-ene (syn addition); Path B = trans-but-2-ene (anti radical-anion addition)",
      "Both give n-butane",
      "Both give trans-but-2-ene because trans is thermodynamically more stable"
    ],
    "correctIndex": 1,
    "hints": [
      "Catalytic hydrogenation on a solid poisoned Pd metal surface delivers both H atoms from the SAME face (syn).",
      "Dissolving sodium in liquid NH₃ generates a vinylic radical-anion intermediate that adopts the less sterically crowded trans geometry before protonation."
    ],
    "solution": "Path A (Lindlar poisoned Pd) delivers syn H₂ → cis-but-2-ene. Path B (Birch Na / liq. NH₃) proceeds via a trans-configured radical anion → trans-but-2-ene.",
    "ncertTag": "NCERT Alkynes — Stereoselective Syn vs Anti Reduction"
  },

  // =========================================================================
  // PHASE 2 — MODULE 10: Haloalkanes & Haloarenes (3 Items)
  // =========================================================================
  {
    "id": "p2-halo-001",
    "phase": 2,
    "module": "Haloalkanes & Haloarenes",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Contrast the major organic products when 2-bromobutane reacts with (A) aqueous KOH vs. (B) alcoholic KOH, Δ:",
    "svgId": "haloalkane_koh_kcn",
    "options": [
      "(A) But-2-ene; (B) Butan-2-ol",
      "(A) Butan-2-ol (nucleophilic substitution); (B) But-2-ene (E2 Saytzeff β-elimination)",
      "(A) Butan-2-ol; (B) But-1-ene",
      "Both give But-2-ene because 2° halides only eliminate"
    ],
    "correctIndex": 1,
    "hints": [
      "Compare the active species in water (hydrated OH⁻, moderate nucleophile, weaker base) versus hot ethanol (alkoxide RO⁻, strong base + heat favoring ΔS > 0 elimination).",
      "In E2 elimination with unhindered ethoxide base, Saytzeff's rule favors the more substituted internal alkene (but-2-ene over but-1-ene)."
    ],
    "solution": "(A) aq. KOH provides solvated OH⁻ nucleophile → substitution to butan-2-ol. (B) alc. KOH + Δ generates strong EtO⁻ base → E2 elimination to Saytzeff major product but-2-ene.",
    "ncertTag": "Class 12 NCERT Ch. 6 — aq. KOH vs alc. KOH Discriminator"
  },
  {
    "id": "p2-halo-002",
    "phase": 2,
    "module": "Haloalkanes & Haloarenes",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Bromoethane reacts with KCN to give (X) and with AgCN to give (Y). Identify (X) and (Y) and the electronic reason:",
    "svgId": "haloalkane_koh_kcn",
    "options": [
      "(X) = Ethyl isocyanide, (Y) = Propanenitrile",
      "(X) = Propanenitrile (CH₃CH₂CN, ionic CN⁻ forms stronger C–C bond); (Y) = Ethyl isocyanide (CH₃CH₂NC, covalent Ag–C forces N lone-pair attack)",
      "Both give Propanenitrile because CN⁻ only attacks via carbon",
      "(X) = Propanoic acid, (Y) = Ethanamine"
    ],
    "correctIndex": 1,
    "hints": [
      "Cyanide [⁻C≡N:] is an ambident nucleophile; compare ionic K⁺CN⁻ against predominantly covalent Ag–C≡N:.",
      "Free CN⁻ attacks through carbon because a C–C bond is thermodynamically stronger than C–N; when Ag remains covalently bound to C, only nitrogen's lone pair is free to attack!"
    ],
    "solution": "(X) = Propanenitrile (KCN is ionic → C-attack forms stronger C–C bond). (Y) = Ethyl isocyanide (AgCN is covalent → Ag blocks C, forcing N-attack to R–NC).",
    "ncertTag": "Class 12 NCERT — Ambident Nucleophile KCN vs AgCN Trap"
  },
  {
    "id": "p2-halo-003",
    "phase": 2,
    "module": "Haloalkanes & Haloarenes",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "Which factor does NOT contribute to the extreme unreactivity of chlorobenzene toward ordinary SN1 and SN2 nucleophilic substitution?",
    "svgId": "c_cl_bond_lengths",
    "options": [
      "Partial double-bond character of C–Cl due to +M lone-pair resonance",
      "sp² hybridized carbon holds the C–Cl bonding pair more tightly than sp³ carbon",
      "Instability of phenyl cation (blocks SN1) and ring steric/electronic shield against backside attack (blocks SN2)",
      "Strong +I electron-donating effect of the phenyl ring pushing Cl⁻ out"
    ],
    "correctIndex": 3,
    "hints": [
      "Recall NCERT's four reasons why haloarenes resist nucleophilic substitution.",
      "A phenyl group is −I (sp² carbons withdraw σ-electrons), NOT +I—and all the first three options are exact NCERT reasons for C–Cl inertness!"
    ],
    "solution": "Phenyl exerts −I (not +I). Chlorobenzene resists SN1/SN2 due to: (1) +M partial double-bond C=Cl⁺ character, (2) sp² C electronegativity, (3) unstable phenyl cation, and (4) π-cloud repulsion + blocked backside.",
    "ncertTag": "Class 12 NCERT Ch. 6 — Haloarene Nucleophilic Inertness"
  },

  // =========================================================================
  // PHASE 2 — MODULE 11: Alcohols, Phenols & Ethers (3 Items)
  // =========================================================================
  {
    "id": "p2-alc-001",
    "phase": 2,
    "module": "Alcohols, Phenols & Ethers",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "What are the products when tert-butyl methyl ether, (CH₃)₃C–O–CH₃, is cleaved with 1 equivalent of anhydrous HI?",
    "svgId": "ether_phenol_reagents",
    "options": [
      "(CH₃)₃C–OH  +  CH₃–I (via SN2 on unhindered methyl)",
      "(CH₃)₃C–I  +  CH₃–OH (via SN1 formation of stable 3° tert-butyl carbocation)",
      "(CH₃)₂C=CH₂  +  CH₃–I  +  H₂O",
      "No reaction without concentrated H₂SO₄"
    ],
    "correctIndex": 1,
    "hints": [
      "Standard 1°/2° ethers cleave by SN2 (I⁻ hits smaller group), BUT check whether one alkyl group here is 3° (or benzylic)!",
      "Once oxygen protonates to (CH₃)₃C–O⁺(H)–CH₃, unimolecular C–O heterolysis instantaneously forms the stable 3° (CH₃)₃C⁺ carbocation (SN1), which traps I⁻!"
    ],
    "solution": "(CH₃)₃C–I + CH₃OH. Presence of a 3° (or benzylic) group switches HI ether cleavage from SN2 to SN1: protonated ether expels CH₃OH to form stable (CH₃)₃C⁺, captured by I⁻.",
    "ncertTag": "Class 12 NCERT Ch. 7 — #1 JEE Main HI Ether Cleavage Trap"
  },
  {
    "id": "p2-alc-002",
    "phase": 2,
    "module": "Alcohols, Phenols & Ethers",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Heating Anisole (C₆H₅–O–CH₃) with HI yields exclusively:",
    "svgId": "ether_phenol_reagents",
    "options": [
      "Iodobenzene (C₆H₅I) + Methanol (CH₃OH)",
      "Phenol (C₆H₅OH) + Iodomethane (CH₃I)",
      "Iodobenzene + Iodomethane + H₂O",
      "o-Iodoanisole"
    ],
    "correctIndex": 1,
    "hints": [
      "Compare the bond strength of C(aryl, sp²)–O versus C(methyl, sp³)–O in protonated Ph–O⁺(H)–CH₃.",
      "Oxygen lone-pair resonance gives Ph–O partial double-bond character (and phenyl cation cannot form), so I⁻ attacks the methyl carbon via SN2!"
    ],
    "solution": "Phenol + CH₃I (never iodobenzene!). The sp² C(aryl)–O bond is strengthened by partial double-bond character and resists both SN1 and SN2 cleavage, forcing SN2 attack on –CH₃.",
    "ncertTag": "Class 12 NCERT Ch. 7 — Anisole + HI Cleavage Rule"
  },
  {
    "id": "p2-alc-003",
    "phase": 2,
    "module": "Alcohols, Phenols & Ethers",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "Contrast the major products of Phenol treated with (A) Br₂ / H₂O (bromine water) vs. (B) Br₂ in CS₂ at 273 K:",
    "svgId": "ether_phenol_reagents",
    "options": [
      "(A) p-Bromophenol; (B) 2,4,6-Tribromophenol",
      "(A) 2,4,6-Tribromophenol (white ppt); (B) p-Bromophenol (major monobromo)",
      "Both require anhydrous FeBr₃ catalyst to react",
      "(A) m-Bromophenol; (B) o-Bromophenol"
    ],
    "correctIndex": 1,
    "hints": [
      "Evaluate how a polar protic solvent (H₂O) affects partial ionization of PhOH ⇌ PhO⁻ + H⁺ and polarization of Br–Br.",
      "Phenoxide (–O⁻) is so intensely +M activating in water that all three o/o'/p positions brominate instantly; non-polar CS₂ suppresses ionization to stop at monobromination."
    ],
    "solution": "(A) Br₂/H₂O produces a white precipitate of 2,4,6-tribromophenol via hyper-reactive phenoxide + polarized Br₂. (B) Non-polar CS₂ at 273 K restricts activation to give p-bromophenol major.",
    "ncertTag": "Class 12 NCERT Ch. 7 — Phenol Bromination Solvent Switch"
  },

  // =========================================================================
  // PHASE 2 — MODULE 12: Aldehydes, Ketones & Carboxylic Acids (3 Items)
  // =========================================================================
  {
    "id": "p2-carb-001",
    "phase": 2,
    "module": "Aldehydes, Ketones & Carboxylic Acids",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Ethyl 4-oxopentanoate (CH₃–CO–CH₂–CH₂–COOEt) is treated gently with NaBH₄ in ethanol (followed by neutral workup) vs. excess LiAlH₄ (then H₃O⁺). Compare the products:",
    "svgId": "ketoester_benzaldehyde",
    "options": [
      "Both reduce only the ester group to give 4-oxopentan-1-ol",
      "NaBH₄ selectively reduces ONLY the ketone to ethyl 4-hydroxypentanoate (sparing –COOEt), whereas LiAlH₄ reduces BOTH ketone and ester to pentane-1,4-diol",
      "Both reduce ketone and ester to pentane-1,4-diol",
      "NaBH₄ reduces –COOEt while LiAlH₄ reduces >C=O"
    ],
    "correctIndex": 1,
    "hints": [
      "Compare the electrophilicity of a ketone (>C=O) against a resonance-stabilized ester (–CO–OEt, +M from ethoxy oxygen).",
      "Mild NaBH₄ attacks aldehydes, ketones, and acid chlorides ONLY—it cannot reduce esters, carboxylic acids, or amides, whereas powerful LiAlH₄ reduces both."
    ],
    "solution": "NaBH₄ is chemoselective for the more electrophilic ketone, leaving –COOEt untouched (ethyl 4-hydroxypentanoate). LiAlH₄ reduces both ketone and ester to pentane-1,4-diol.",
    "ncertTag": "JEE Main Reagent Discriminator — NaBH₄ vs LiAlH₄"
  },
  {
    "id": "p2-carb-002",
    "phase": 2,
    "module": "Aldehydes, Ketones & Carboxylic Acids",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "How does Benzaldehyde (C₆H₅–CHO) respond to (1) Tollens' reagent, (2) Fehling's solution, and (3) Iodoform test (I₂/NaOH)?",
    "svgId": "ketoester_benzaldehyde",
    "options": [
      "Tollens (+), Fehling (+), Iodoform (−)",
      "Tollens (+) silver mirror, Fehling (−) NO red Cu₂O ppt, Iodoform (−)",
      "Tollens (−), Fehling (−), Iodoform (+)",
      "Tollens (+), Fehling (−), Iodoform (+)"
    ],
    "correctIndex": 1,
    "hints": [
      "All aldehydes (aliphatic AND aromatic) reduce ammoniacal Ag⁺ (Tollens), BUT check whether milder Cu²⁺ (Fehling's) can oxidize aromatic aldehydes!",
      "Aromatic aldehydes (Ar–CHO) FAIL Fehling's/Benedict's test, and benzaldehyde lacks a CH₃–C(=O)– unit so Iodoform is also negative."
    ],
    "solution": "Tollens (+), Fehling (−), Iodoform (−). Ag(NH₃)₂⁺ oxidizes benzaldehyde to benzoate + Ag mirror, but Fehling's Cu²⁺ is too mild for conjugated aromatic aldehydes.",
    "ncertTag": "Class 12 NCERT Ch. 8 — Aromatic Aldehyde Fehling Failure Trap"
  },
  {
    "id": "p2-carb-003",
    "phase": 2,
    "module": "Aldehydes, Ketones & Carboxylic Acids",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Which pair of compounds BOTH give a yellow CHI₃↓ precipitate upon warming with I₂ and aqueous NaOH (Iodoform test)?",
    "svgId": "ketoester_benzaldehyde",
    "options": [
      "Pentan-3-one and Acetophenone",
      "Ethanol (CH₃CH₂OH) and Acetophenone (C₆H₅COCH₃)",
      "Methanol (CH₃OH) and Ethanal (CH₃CHO)",
      "Benzophenone (PhCOPh) and Propan-2-ol"
    ],
    "correctIndex": 1,
    "hints": [
      "Iodoform requires either a methyl carbonyl [CH₃–C(=O)–R/H] or a secondary methyl carbinol [CH₃–CH(OH)–R/H] that I₂ oxidizes into one!",
      "When R = H in CH₃–CH(OH)–H, the molecule is Ethanol (the ONLY primary alcohol that gives a positive iodoform test; methanol fails!)."
    ],
    "solution": "Ethanol (oxidized in situ to CH₃CHO) and Acetophenone (Ph–CO–CH₃) both give yellow CHI₃↓. Pentan-3-one, methanol, and benzophenone lack the required CH₃CO– / CH₃CH(OH)– unit.",
    "ncertTag": "NCERT Carbonyls — Iodoform Structural Requirement Trap"
  },

  // =========================================================================
  // PHASE 2 — MODULE 13: Amines (2 Items)
  // =========================================================================
  {
    "id": "p2-amine-001",
    "phase": 2,
    "module": "Amines",
    "type": "mcq_concept",
    "isTrap": false,
    "prompt": "Among (I) Aniline, (II) N-Methylaniline, and (III) Ethanamine, which give the foul-smelling Carbylamine (isocyanide) test upon heating with CHCl₃ and alcoholic KOH?",
    "svgId": "amine_reagent_substrates",
    "options": [
      "Only (III) Ethanamine (aliphatic 1° only)",
      "Both (I) Aniline and (III) Ethanamine (ALL 1° amines, aliphatic & aromatic), while 2° (II) fails",
      "(I) and (II) (aromatic amines only)",
      "All three (I), (II), and (III)"
    ],
    "correctIndex": 1,
    "hints": [
      "Converting –NH₂ into –N⁺≡C⁻ requires stripping TWO N–H protons from the same nitrogen atom via :CCl₂ insertion.",
      "Carbylamine works for BOTH aliphatic and aromatic primary (1°) amines; secondary (2°) and tertiary (3°) amines cannot form R–NC."
    ],
    "solution": "(I) Aniline and (III) Ethanamine both give foul-smelling isocyanides (Ph–NC and Et–NC). Secondary amine N-methylaniline (II) has only one N–H and gives a negative test.",
    "ncertTag": "Class 12 NCERT Ch. 9 — Carbylamine 1° Amine Filter"
  },
  {
    "id": "p2-amine-002",
    "phase": 2,
    "module": "Amines",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Why is Gabriel Phthalimide Synthesis ideal for preparing pure Ethanamine (CH₃CH₂NH₂) yet FAILS completely to prepare Aniline (C₆H₅NH₂)?",
    "svgId": "amine_reagent_substrates",
    "options": [
      "Aniline decomposes during alkaline hydrolysis of N-phenylphthalimide",
      "Potassium phthalimide anion must displace X⁻ via SN2, and aryl halides (C₆H₅–X) do not undergo nucleophilic substitution at sp² carbon under ordinary conditions",
      "Phthalimide is less acidic than aniline",
      "Aniline polymerizes with KOH"
    ],
    "correctIndex": 1,
    "hints": [
      "Trace Step 2 of Gabriel synthesis: [Phthalimide]⁻K⁺ + R–X → N-Alkylphthalimide via nucleophilic substitution.",
      "To make aniline, R–X would have to be chlorobenzene or bromobenzene—which refuses SN2 backside attack due to partial C=X double-bond character!"
    ],
    "solution": "Gabriel synthesis depends on SN2 alkylation of phthalimide anion with R–X. Aryl halides (Ar–X) resist SN2 displacement at their resonance-strengthened sp² C–X bond, blocking aniline formation.",
    "ncertTag": "Class 12 NCERT Ch. 9 — Gabriel Phthalimide Aryl Limitation"
  },

  // =========================================================================
  // PHASE 2 — MODULE 14: Named Reactions (2 Items)
  // =========================================================================
  {
    "id": "p2-named-001",
    "phase": 2,
    "module": "Named Reactions",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "In the Cross-Cannizzaro reaction of Benzaldehyde (Ph–CHO) + Formaldehyde (H–CHO) + conc. 50% NaOH, what are the exclusive major products and why?",
    "svgId": "named_rxn_substrates",
    "options": [
      "Sodium benzoate (PhCOONa) + Methanol (CH₃OH)",
      "Benzyl alcohol (PhCH₂OH) + Sodium formate (HCOONa), because OH⁻ attacks unhindered, maximally δ+ HCHO first to make it the hydride donor",
      "An equal 1:1:1:1 statistical mixture of all four alcohol and salt products",
      "Cinnamaldehyde via Cross-Aldol condensation"
    ],
    "correctIndex": 1,
    "hints": [
      "Neither PhCHO nor HCHO has an α-hydrogen (no Aldol!). Compare which carbonyl carbon is MORE electrophilic and LESS sterically hindered toward initial OH⁻ attack.",
      "HCHO lacks Ph's +M donation and steric bulk, so OH⁻ rapidly converts HCHO into H₂C(OH)O⁻, which transfers H⁻ to PhCHO (reducing PhCHO → PhCH₂OH and oxidizing HCHO → HCOONa)."
    ],
    "solution": "PhCH₂OH + HCOONa exclusively. Formaldehyde is least hindered and most electrophilic, capturing OH⁻ first to form the hydride-donating dianion/anion that reduces PhCHO.",
    "ncertTag": "JEE Main Classic — Cross-Cannizzaro Formaldehyde Oxidation Rule"
  },
  {
    "id": "p2-named-002",
    "phase": 2,
    "module": "Named Reactions",
    "type": "mcq_concept",
    "isTrap": true,
    "prompt": "Identify (1) the attacking electrophile in Reimer-Tiemann formylation of phenol (CHCl₃ / aq. NaOH) and (2) the stereochemical outcome at migrating chiral R* in Hoffmann Bromamide degradation (R*–CONH₂ + Br₂ / 4 NaOH → R*–NH₂):",
    "svgId": "mc_cannizzaro_reimer",
    "options": [
      "(1) ⁺CCl₃ carbocation; (2) Racemization via free R*⁺",
      "(1) Neutral singlet dichlorocarbene (:CCl₂, incomplete 6e⁻ octet); (2) 100% Retention of configuration at R* (concerted intramolecular migration)",
      "(1) :CHCl₂ radical; (2) Walden inversion at R*",
      "(1) Formyl cation (⁺CHO); (2) Retention of configuration"
    ],
    "correctIndex": 1,
    "hints": [
      "In Reimer-Tiemann, OH⁻ deprotonates CHCl₃ to ⁻CCl₃, which α-eliminates Cl⁻ to leave a neutral 6-valence-electron carbon species.",
      "In Hoffmann Bromamide, R* migrates from C to N simultaneously as Br⁻ departs to form isocyanate (R*–N=C=O) without ever breaking free as a planar carbocation or radical!"
    ],
    "solution": "(1) Singlet dichlorocarbene (:CCl₂) is the neutral 6-electron electrophile attacking phenoxide at ortho. (2) Hoffmann Bromamide undergoes concerted 1,2-shift to R*–N=C=O with 100% retention of chirality and loss of 1 carbon.",
    "ncertTag": "JEE Main Mechanisms — Reimer-Tiemann :CCl₂ & Hoffmann Retention"
  }
];

export default CURRICULUM_ITEMS;
