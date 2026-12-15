export const STORAGE_KEY = 'orgocore_jee_v1';

export function createDefaultState() {
  return {
    version: 1,
    app: 'OrgoCore JEE',
    updatedAt: Date.now(),
    settings: {
      theme: 'dark',
      activePhase: 1,
      overrideLock: false,
      lessonMode: 'beginner' // 'beginner' | 'revision'
    },
    lessonsProgress: {}, // { [lessonId]: true }
    fadedProgress: {},   // { [fadedId]: true }
    mastery: {},
    sm2: {},
    trapVault: {},
    stats: {
      sprintsCompleted: 0,
      totalAnswered: 0,
      confidentWrongsTriggered: 0
    }
  };
}

function sanitizeLoadedState(raw) {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;

  if (raw.settings && typeof raw.settings === 'object') {
    base.settings.theme = raw.settings.theme === 'light' ? 'light' : 'dark';
    base.settings.activePhase = raw.settings.activePhase === 2 ? 2 : 1;
    base.settings.overrideLock = Boolean(raw.settings.overrideLock);
    base.settings.lessonMode = raw.settings.lessonMode === 'revision' ? 'revision' : 'beginner';
  }

  if (raw.lessonsProgress && typeof raw.lessonsProgress === 'object' && !Array.isArray(raw.lessonsProgress)) {
    base.lessonsProgress = { ...raw.lessonsProgress };
  }

  if (raw.fadedProgress && typeof raw.fadedProgress === 'object' && !Array.isArray(raw.fadedProgress)) {
    base.fadedProgress = { ...raw.fadedProgress };
  }

  if (raw.mastery && typeof raw.mastery === 'object' && !Array.isArray(raw.mastery)) {
    base.mastery = { ...raw.mastery };
  }

  if (raw.sm2 && typeof raw.sm2 === 'object' && !Array.isArray(raw.sm2)) {
    base.sm2 = { ...raw.sm2 };
  }

  if (raw.trapVault && typeof raw.trapVault === 'object' && !Array.isArray(raw.trapVault)) {
    base.trapVault = { ...raw.trapVault };
  }

  if (raw.stats && typeof raw.stats === 'object') {
    base.stats.sprintsCompleted = Number(raw.stats.sprintsCompleted) || 0;
    base.stats.totalAnswered = Number(raw.stats.totalAnswered) || 0;
    base.stats.confidentWrongsTriggered = Number(raw.stats.confidentWrongsTriggered) || 0;
  }

  base.updatedAt = Number(raw.updatedAt) || Date.now();
  return base;
}

export function loadState() {
  try {
    const rawText = window.localStorage.getItem(STORAGE_KEY);
    if (!rawText) {
      const fresh = createDefaultState();
      saveState(fresh);
      return fresh;
    }
    const parsed = JSON.parse(rawText);
    return sanitizeLoadedState(parsed);
  } catch (err) {
    console.warn('OrgoCore JEE: Could not parse stored state, initializing fresh state.', err);
    return createDefaultState();
  }
}

export function saveState(state) {
  state.updatedAt = Date.now();
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('OrgoCore JEE: Failed writing state to localStorage.', err);
  }
  return state;
}

export function serializeBackup(state) {
  return JSON.stringify(
    {
      ...state,
      exportedAt: new Date().toISOString(),
      storageKey: STORAGE_KEY
    },
    null,
    2
  );
}

export function downloadBackupFile(state) {
  const json = serializeBackup(state);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const a = document.createElement('a');
  a.href = url;
  a.download = `orgocore_jee_v1_backup_${dateStamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return json;
}

export function importBackupFromJson(jsonText) {
  if (!jsonText || typeof jsonText !== 'string' || !jsonText.trim()) {
    return { ok: false, error: 'Backup payload is empty.' };
  }
  try {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'Invalid JSON backup object.' };
    }
    if (parsed.version !== 1 || (!parsed.settings && !parsed.mastery && !parsed.sm2 && !parsed.trapVault)) {
      return {
        ok: false,
        error: 'Unrecognized backup format. Expected an orgocore_jee_v1 backup file.'
      };
    }
    const restored = sanitizeLoadedState(parsed);
    saveState(restored);
    return { ok: true, state: restored };
  } catch (err) {
    return { ok: false, error: `Invalid JSON syntax: ${err.message}` };
  }
}

export function resetAllProgress(currentTheme = 'dark') {
  const fresh = createDefaultState();
  fresh.settings.theme = currentTheme;
  saveState(fresh);
  return fresh;
}
