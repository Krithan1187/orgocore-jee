/* ==========================================================================
   OrgoCore JEE — Confidence-Weighted SM-2 & Hypercorrection Engine
   ========================================================================== */

export const DAY_MS = 24 * 60 * 60 * 1000;
const TEN_MIN_MS = 10 * 60 * 1000;

export function getCardSm2(state, itemId) {
  return (
    state.sm2[itemId] || {
      reps: 0,
      ef: 2.5,
      intervalDays: 0,
      dueAt: 0,
      lastGrade: null,
      lastConfidence: null,
      lastCorrect: null,
      lastReviewedAt: 0
    }
  );
}

/**
 * Computes candidate SM-2 schedule results for all 4 buttons (Again, Hard, Good, Easy).
 * When Confident Wrong (Certain + Incorrect) triggers hypercorrection, next review is
 * strictly capped to 1 day (plus immediate session re-queue).
 */
export function computeSm2Options(prevCard, isConfidentWrong = false) {
  const prevReps = Number(prevCard.reps) || 0;
  const prevEf = Math.max(1.3, Number(prevCard.ef) || 2.5);
  const prevIvl = Math.max(0, Number(prevCard.intervalDays) || 0);

  if (isConfidentWrong) {
    const trapEf = +(Math.max(1.3, prevEf - 0.25)).toFixed(2);
    return {
      Again: { reps: 0, ef: trapEf, intervalDays: 1, label: '1d (Trap)' },
      Hard: { reps: 0, ef: trapEf, intervalDays: 1, label: '1d (Trap)' },
      Good: { reps: 0, ef: trapEf, intervalDays: 1, label: '1d (Trap)' },
      Easy: { reps: 0, ef: trapEf, intervalDays: 1, label: '1d (Trap)' }
    };
  }

  const againEf = +(Math.max(1.3, prevEf - 0.2)).toFixed(2);
  const hardEf = +(Math.max(1.3, prevEf - 0.15)).toFixed(2);
  const goodEf = +prevEf.toFixed(2);
  const easyEf = +(prevEf + 0.15).toFixed(2);

  const hardIvl = prevIvl <= 1 ? 1 : Math.max(1, Math.round(prevIvl * 1.2));
  const goodReps = prevReps + 1;
  const goodIvl =
    goodReps === 1 ? 1 : goodReps === 2 ? 3 : Math.max(4, Math.round(prevIvl * goodEf));

  const easyReps = prevReps + 1;
  const easyIvl =
    easyReps === 1 ? 4 : easyReps === 2 ? 7 : Math.max(5, Math.round(prevIvl * easyEf * 1.3));

  return {
    Again: { reps: 0, ef: againEf, intervalDays: 0, label: '<1d' },
    Hard: { reps: Math.max(1, prevReps), ef: hardEf, intervalDays: hardIvl, label: `${hardIvl}d` },
    Good: { reps: goodReps, ef: goodEf, intervalDays: goodIvl, label: `${goodIvl}d` },
    Easy: { reps: easyReps, ef: easyEf, intervalDays: easyIvl, label: `${easyIvl}d` }
  };
}

export function recommendSm2Grade({ isCorrect, confidence, hintsUsed, prevReps }) {
  if (!isCorrect) return 'Again';
  if (confidence === 'Guess' || hintsUsed >= 2) return 'Hard';
  if (confidence === 'Shaky' || hintsUsed === 1) return 'Good';
  return prevReps >= 1 ? 'Easy' : 'Good';
}

/**
 * Evaluates a user's answer + confidence tag immediately upon Reveal.
 * Immediately persists Confident-Wrong traps and 1-day SM-2 schedule so even an
 * abrupt browser reload never loses a High-Priority Trap.
 */
export function recordRevealOutcome(state, item, { selectedIndex, confidence, hintsUsed, timedOut = false }) {
  const isCorrect = !timedOut && selectedIndex === item.correctIndex;
  const isConfidentWrong = !isCorrect && confidence === 'Certain';
  const prevCard = getCardSm2(state, item.id);
  const options = computeSm2Options(prevCard, isConfidentWrong);
  const recommendedGrade = recommendSm2Grade({
    isCorrect,
    confidence,
    hintsUsed,
    prevReps: prevCard.reps
  });

  const now = Date.now();
  state.stats.totalAnswered = (Number(state.stats.totalAnswered) || 0) + 1;

  if (isConfidentWrong) {
    state.stats.confidentWrongsTriggered = (Number(state.stats.confidentWrongsTriggered) || 0) + 1;
    const existingTrap = state.trapVault[item.id] || {
      addedAt: now,
      confidentWrongCount: 0,
      wrongCount: 0
    };
    state.trapVault[item.id] = {
      ...existingTrap,
      updatedAt: now,
      confidentWrongCount: (Number(existingTrap.confidentWrongCount) || 0) + 1,
      wrongCount: (Number(existingTrap.wrongCount) || 0) + 1,
      lastConfidence: 'Certain',
      lastSelectedIndex: selectedIndex,
      isHighPriority: true,
      resolved: false
    };

    // Immediately enforce 1-day SM-2 schedule for Confident Wrong
    const trapSched = options.Again;
    state.sm2[item.id] = {
      reps: 0,
      ef: trapSched.ef,
      intervalDays: 1,
      dueAt: now + DAY_MS,
      lastGrade: 'Again',
      lastConfidence: 'Certain',
      lastCorrect: false,
      lastReviewedAt: now
    };
  } else if (!isCorrect && item.isTrap) {
    // Log missed reference traps softly as non-confident wrong if not already present
    const existingTrap = state.trapVault[item.id];
    if (existingTrap) {
      existingTrap.updatedAt = now;
      existingTrap.wrongCount = (Number(existingTrap.wrongCount) || 0) + 1;
      existingTrap.lastConfidence = confidence || 'TimedOut';
      existingTrap.resolved = false;
    }
  } else if (isCorrect && confidence === 'Certain' && hintsUsed === 0 && state.trapVault[item.id]) {
    state.trapVault[item.id].lastMasteredAt = now;
  }

  return {
    isCorrect,
    isConfidentWrong,
    timedOut,
    recommendedGrade,
    sm2Options: options
  };
}

/**
 * Commits the user-chosen (or Enter-confirmed recommended) SM-2 grade when advancing.
 */
export function commitSm2Grade(state, itemId, grade, sm2Options, { isCorrect, confidence }) {
  const chosen = sm2Options[grade] || sm2Options.Good;
  const now = Date.now();
  const dueAt = chosen.intervalDays === 0 ? now + TEN_MIN_MS : now + chosen.intervalDays * DAY_MS;

  state.sm2[itemId] = {
    reps: chosen.reps,
    ef: chosen.ef,
    intervalDays: chosen.intervalDays,
    dueAt,
    lastGrade: grade,
    lastConfidence: confidence,
    lastCorrect: isCorrect,
    lastReviewedAt: now
  };
}

export function getDueItems(curriculum, state, now = Date.now()) {
  const due = [];
  for (const item of curriculum) {
    const card = state.sm2[item.id];
    if (card && card.dueAt > 0 && card.dueAt <= now) {
      due.push({ item, card });
    }
  }
  due.sort((a, b) => {
    const aTrap = state.trapVault[a.item.id]?.isHighPriority ? 1 : 0;
    const bTrap = state.trapVault[b.item.id]?.isHighPriority ? 1 : 0;
    if (aTrap !== bTrap) return bTrap - aTrap;
    return a.card.dueAt - b.card.dueAt;
  });
  return due.map((entry) => entry.item);
}

export function buildDailyReviewDeck(curriculum, state, limit = 10) {
  const now = Date.now();
  const strictlyDue = getDueItems(curriculum, state, now);
  if (strictlyDue.length >= limit) {
    return { items: strictlyDue.slice(0, limit), isEarlyReview: false };
  }

  const pickedIds = new Set(strictlyDue.map((i) => i.id));
  const deck = [...strictlyDue];

  // Next priority: active Confident-Wrong Trap Vault items (e.g., 1-day scheduled traps)
  const trapItems = curriculum
    .filter((i) => !pickedIds.has(i.id) && state.trapVault[i.id] && !state.trapVault[i.id].resolved)
    .sort((a, b) => (state.trapVault[b.id].confidentWrongCount || 0) - (state.trapVault[a.id].confidentWrongCount || 0));

  for (const item of trapItems) {
    if (deck.length >= limit) break;
    pickedIds.add(item.id);
    deck.push(item);
  }

  // Next priority: reviewed SM-2 items with shortest dueAt
  const upcoming = curriculum
    .filter((i) => !pickedIds.has(i.id) && state.sm2[i.id])
    .sort((a, b) => (state.sm2[a.id].dueAt || 0) - (state.sm2[b.id].dueAt || 0));

  for (const item of upcoming) {
    if (deck.length >= limit) break;
    pickedIds.add(item.id);
    deck.push(item);
  }

  // Fallback for brand-new user: high-yield Phase 1 GOC & IUPAC traps
  for (const item of curriculum) {
    if (deck.length >= limit) break;
    if (!pickedIds.has(item.id) && item.phase === 1) {
      pickedIds.add(item.id);
      deck.push(item);
    }
  }

  return {
    items: deck.slice(0, limit),
    isEarlyReview: strictlyDue.length === 0
  };
}

/**
 * Builds the 10-question Interleaved "Reagent & Trap Discriminator" deck,
 * deliberately juxtaposing near-identical Phase 1 & Phase 2 JEE Main traps.
 */
export function buildDiscriminatorDeck(curriculum, state, limit = 10) {
  const signatureTrapIds = [
    'goc-elec-001', // -I vs +M in halogens
    'goc-acid-004', // Ortho-effect / SIR in nitrobenzoic acids
    'goc-acid-002', // Aqueous ethylamine basicity (2-3-1)
    'goc-acid-003', // Aqueous methylamine basicity (2-1-3)
    'p2-halo-001',  // aq. KOH vs alc. KOH
    'p2-hydro-001', // HBr vs HBr/R2O2 + hydride shift
    'p2-hydro-002', // HCl + R2O2 Markovnikov trap
    'p2-carb-001',  // NaBH4 vs LiAlH4 chemoselectivity
    'bio-004',      // D/L vs (+)/(-) optical rotation
    'bio-001',      // Reducing vs non-reducing sugars (Sucrose)
    'p2-alc-001',   // t-BuOMe + HI SN1 cleavage trap
    'p2-halo-002',  // KCN vs AgCN ambident trap
    'p2-carb-002',  // Benzaldehyde Tollens (+) vs Fehling (-)
    'goc-inter-002' // CCl3- vs CF3- 3d-orbital trap
  ];

  const itemMap = new Map(curriculum.map((i) => [i.id, i]));
  const candidates = [];
  const seen = new Set();

  // Prioritize any user Confident-Wrong traps first
  for (const item of curriculum) {
    if (state.trapVault[item.id] && !state.trapVault[item.id].resolved) {
      candidates.push(item);
      seen.add(item.id);
    }
  }

  // Add signature interleaved discriminator pairs
  for (const id of signatureTrapIds) {
    const item = itemMap.get(id);
    if (item && !seen.has(id)) {
      candidates.push(item);
      seen.add(id);
    }
  }

  // Fill remaining trap pool
  for (const item of curriculum) {
    if (item.isTrap && !seen.has(item.id)) {
      candidates.push(item);
      seen.add(item.id);
    }
  }

  // Deterministic-friendly light interleave across modules so consecutive cards contrast
  const pool = candidates.slice(0, 14);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, limit);
}
