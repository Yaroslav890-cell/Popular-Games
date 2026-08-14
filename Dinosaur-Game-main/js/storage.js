const STORAGE_KEY = "neon-dino-stats";

const defaults = { highScore: 0, totalRuns: 0 };

export function loadStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : { ...defaults };
  } catch {
    return { ...defaults };
  }
}

export function saveStats(stats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    /* storage unavailable */
  }
}

export function recordRun(score) {
  const stats = loadStats();
  stats.totalRuns += 1;
  if (score > stats.highScore) {
    stats.highScore = score;
  }
  saveStats(stats);
  return stats;
}
