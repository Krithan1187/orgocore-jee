# OrgoCore JEE

Distraction-free, offline-first Progressive Web App (PWA) designed to take a student from **0% Organic Chemistry** to **JEE Main mastery** using peer-reviewed Chemistry Education Research (Cognitive Load Theory, Representational Competence, Contrasting Cases, Backward-Faded Worked Examples, Error Analysis, and Confidence-Weighted SM-2).

## 4-Stage Progressive Pedagogical Architecture

1. **Stage A — Inline Tap-to-Decode Chemistry Glossary (`data/glossary.js`)**:
   - 42 plain-English definitions paired with concrete molecular examples (`σ/π`, `sp³/sp²/sp`, `δ+/δ−`, `Cα`, `α-H`, `SIR`, `|ΔH_hydrog|`, `Hückel 4n+2`, `pKₐ`, etc.).
   - Dotted glossary terms across lessons, guided steps, prompts, hints, and solutions open a non-intrusive definition popover on tap.
2. **Stage B — Visual Contrasting-Case Lessons (`data/lessons.js`)**:
   - Side-by-side inline SVGs contrasting two nearly identical molecules differing by **one structural feature**.
   - **Beginner (`From 0%`) vs. Fast Revision (`JEE Trap Summary`) Mode Switch** (Expertise Reversal Effect).
   - **1-Tap Self-Explanation Micro-Check** gating `Next Lesson` in Beginner mode.
3. **Stage C — Backward-Faded Worked Examples & Spot-the-Flaw (`data/faded.js`)**:
   - 3 sequential levels per core skill using the **GOC Hierarchy Checklist** (`1. Source/Sink & Orbitals → 2. Aromaticity > Resonance > Hyperconjugation > Inductive > Sterics → 3. Charge Stability`):
     - **Level 1 (Full Worked Example — I Do)**
     - **Level 2 (Faded Step 3 Completion — We Do)**
     - **Level 3 ("Spot the Flaw" Student Error Analysis — Critique)**
   - Completing 1 triad (`L1 → L2 → L3`) unlocks the module's Mastery Check.
4. **Stage D — Prerequisite Mastery Gate, Finite Sprints & Hypercorrection (`data/curriculum.js`)**:
   - Sequential GOC Spine (`GOC 0 → GOC 1 → GOC 2 → GOC 3 → GOC 4`) unlocking at `≥ 80%` (`4/5`) accuracy, with an **Override Prerequisite Locks** toggle in Settings.
   - **3-Tier Hint Ladder**, **Confidence-Weighted SM-2** (`Guess / Shaky / Certain`), **Confident-Wrong Hypercorrection** (`Trap & Exception Vault` + immediate session re-queue + 1-day review), and **45s/Q Interleaved Reagent & Trap Discriminator**.
   - Backward-compatible offline `localStorage` persistence (`orgocore_jee_v1`) with JSON Export/Import backup.

## Deep Curriculum Coverage

- **Phase 1: Foundation Sprint (Default Active)** — `GOC 0: Organic Language & Orbitals` (8 lessons, 6 guided items, 15 graded questions), `GOC 1: Electronic Effects` (8 lessons, 6 guided items, 20 graded questions), `GOC 2: Intermediate Stability`, `GOC 3: Acidity & Basicity`, `GOC 4: Aromaticity`, `IUPAC Nomenclature`, `Basic Isomerism`, `Biomolecules (NCERT)`, and `Purification & POC Basics`.
- **Phase 2: Reaction Engine (Previewable / Unlockable)** — `Hydrocarbons`, `Haloalkanes & Haloarenes`, `Alcohols, Phenols & Ethers`, `Aldehydes, Ketones & Carboxylic Acids`, `Amines`, and `Named Reactions`.
- **Totals**: 42 glossary terms · 37 contrasting-case lessons · 51 faded/error-analysis items · 92 verified JEE Main / NCERT questions · 92 theme-aware inline SVGs.

## Project Structure

```text
├── index.html                      # Single-page PWA shell
├── manifest.json                   # Web App Manifest
├── sw.js                           # Offline-first cache Service Worker
├── vercel.json                     # Static Vercel headers config
├── assets/
│   └── icon.svg                    # Vector app icon
├── css/
│   └── styles.css                  # Dark/Light Vanilla CSS design system
├── data/
│   ├── glossary.js                 # 42 Tap-to-Decode glossary entries & highlighter
│   ├── modules.js                  # Phase 1 & Phase 2 Dependency Tree (GOC 0 -> GOC 4)
│   ├── svgs.js                     # 92 self-contained theme-aware inline chemical SVGs
│   ├── lessons.js                  # 37 Visual Contrasting-Case lessons + self-checks
│   ├── faded.js                    # 51 Level 1–3 Backward-Faded & Spot-the-Flaw items
│   ├── microcards.js               # Legacy revision card registry
│   └── curriculum.js               # 92 graded JEE Main / NCERT practice questions
├── js/
│   ├── storage.js                  # orgocore_jee_v1 localStorage & JSON sync
│   ├── sm2.js                      # Confidence-Weighted SM-2 & Trap Vault scheduler
│   ├── sprint.js                   # Finite Sprint, 45s Discriminator & keyboard engine
│   └── app.js                      # 4-Stage UI orchestrator & Service Worker setup
└── scripts/
    └── validate-curriculum.mjs     # Automated glossary, lesson, faded, SVG & SM-2 suite
```

## Local Development & Validation

Zero npm build step or external dependencies required:

```bash
# Validate glossary, lessons, faded examples, curriculum schema, SVGs, and SM-2 logic
node scripts/validate-curriculum.mjs

# Serve locally
python3 -m http.server 4173
```
