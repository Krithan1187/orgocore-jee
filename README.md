# OrgoCore JEE

Distraction-free, offline-first Progressive Web App (PWA) designed to take a JEE Main student from 0% Organic Chemistry to an exam-ready foundation using cognitive psychology mechanics.

## Core Mechanics

- **Two-Phase Curriculum Toggle**:
  - **Phase 1: Foundation Sprint (Default Active)** — IUPAC Nomenclature, sequential GOC Spine (Electronic Effects → Intermediate Stability → Acidity & Basicity → Aromaticity), Basic Isomerism, Biomolecules (NCERT), and Purification/POC Basics.
  - **Phase 2: Reaction Engine (Previewable / Unlockable)** — Hydrocarbons, Haloalkanes & Haloarenes, Alcohols/Phenols/Ethers, Aldehydes/Ketones/Carboxylic Acids, Amines, and Named Reactions.
- **Prerequisite Mastery Gate**: Sequential GOC unlocking at `>= 80%` (4/5) accuracy on 5-question checks, with an **Override Prerequisite Locks** toggle in Settings.
- **Electron-Flow First Micro-Cards**: 1-sentence physical rules paired with theme-aware inline SVGs (`δ+`, `δ−`, curved arrows, orbital overlap) and top JEE Main exam traps.
- **3-Tier Hint Ladder**: Progressive **Hint 1 (Principle)** → **Hint 2 (Key Step)** → **Intuitive Reveal**.
- **Confidence-Weighted SM-2 & Hypercorrection**: `Guess` / `Shaky` / `Certain` tagging before reveal; **Confident Wrong** (`Certain` + Incorrect) flags a High-Priority Trap, immediately re-queues in the active session, enforces a 1-day SM-2 interval, and logs to the **Trap & Exception Vault**.
- **Interleaved Reagent & Trap Discriminator**: Rapid-fire 10-question drill with a 45-second per-question timer cap.
- **Offline Sync**: Versioned `localStorage` persistence (`orgocore_jee_v1`) with one-click JSON Backup Export/Import.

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
│   ├── modules.js                  # Phase 1 & Phase 2 Dependency Tree metadata
│   ├── svgs.js                     # Self-contained inline chemical SVG registry
│   ├── microcards.js               # 24 Electron-Flow First concept cards
│   └── curriculum.js               # 64 verified JEE Main / NCERT items
├── js/
│   ├── storage.js                  # orgocore_jee_v1 localStorage & JSON sync
│   ├── sm2.js                      # Confidence-Weighted SM-2 & Trap Vault scheduler
│   ├── sprint.js                   # Finite Sprint, 45s Discriminator & keyboard engine
│   └── app.js                      # UI orchestrator & Service Worker registration
└── scripts/
    └── validate-curriculum.mjs     # Automated schema, SVG & SM-2 integrity check
```

## Local Development & Validation

Zero npm build step or external dependencies required:

```bash
# Validate curriculum schema, inline SVGs, and SM-2 assertions
node scripts/validate-curriculum.mjs

# Serve locally
python3 -m http.server 4173
# or: npx serve .
```

## Deploy to Vercel

- **Option A (Vercel CLI)**: Unzip and run `npx vercel --prod` from the project root (`Framework Preset: Other`, `Build Command: None`, `Output Directory: .`).
- **Option B (GitHub → Vercel)**: Push this repository to GitHub and import into Vercel with default static settings (`vercel.json` configures Service Worker and Manifest headers automatically).
