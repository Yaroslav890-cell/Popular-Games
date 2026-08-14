import { loadStats } from "./storage.js";

const introScreen = document.getElementById("intro-screen");
const gameScreen = document.getElementById("game-screen");
const pauseOverlay = document.getElementById("pause-overlay");
const gameoverOverlay = document.getElementById("gameover-overlay");
const countdownEl = document.getElementById("countdown");
const countdownText = document.getElementById("countdown-text");

const scoreEl = document.getElementById("score");
const hudHighScoreEl = document.getElementById("hud-high-score");
const introHighScoreEl = document.getElementById("intro-high-score");
const introTotalRunsEl = document.getElementById("intro-total-runs");
const speedFillEl = document.getElementById("speed-fill");
const speedLevelEl = document.getElementById("speed-level");

const finalScoreEl = document.getElementById("final-score");
const finalBestEl = document.getElementById("final-best");
const finalDistanceEl = document.getElementById("final-distance");
const newRecordBadge = document.getElementById("new-record-badge");

export function refreshIntroStats() {
  const stats = loadStats();
  introHighScoreEl.textContent = stats.highScore;
  introTotalRunsEl.textContent = stats.totalRuns;
}

export function showIntro() {
  refreshIntroStats();
  introScreen.classList.add("active");
  gameScreen.classList.remove("active");
  hidePause();
  hideGameOver();
}

export function showGame() {
  introScreen.classList.remove("active");
  gameScreen.classList.add("active");
}

export function updateScore(score) {
  scoreEl.textContent = score;
}

export function updateHighScoreDisplay(highScore) {
  hudHighScoreEl.textContent = highScore;
}

export function updateSpeed(speed, level) {
  const pct = Math.min(100, ((speed - 6) / 12) * 100);
  speedFillEl.style.width = `${Math.max(10, pct)}%`;
  speedLevelEl.textContent = level;
}

export function showPause() {
  pauseOverlay.hidden = false;
}

export function hidePause() {
  pauseOverlay.hidden = true;
}

export function showGameOver({ score, highScore, distance, isNewRecord }) {
  finalScoreEl.textContent = score;
  finalBestEl.textContent = highScore;
  finalDistanceEl.textContent = `${distance}m`;
  newRecordBadge.hidden = !isNewRecord;
  gameoverOverlay.hidden = false;
}

export function hideGameOver() {
  gameoverOverlay.hidden = true;
  newRecordBadge.hidden = true;
}

export function flashArena() {
  const flash = document.getElementById("game-flash");
  flash.classList.add("active");
  setTimeout(() => flash.classList.remove("active"), 150);
}

export function shakeArena() {
  const arena = document.getElementById("game-arena");
  arena.classList.remove("shake");
  void arena.offsetWidth;
  arena.classList.add("shake");
}

export function runCountdown() {
  return new Promise((resolve) => {
    countdownEl.hidden = false;
    const sequence = ["3", "2", "1", "GO!"];
    let i = 0;

    function tick() {
      countdownText.textContent = sequence[i];
      countdownText.style.animation = "none";
      void countdownText.offsetWidth;
      countdownText.style.animation = "";

      i += 1;
      if (i < sequence.length) {
        setTimeout(tick, 700);
      } else {
        setTimeout(() => {
          countdownEl.hidden = true;
          resolve();
        }, 500);
      }
    }

    tick();
  });
}

export function bindUI({ onStart, onPause, onResume, onMenu, onRetry, onJump }) {
  document.getElementById("start-btn").addEventListener("click", onStart);
  document.getElementById("pause-btn").addEventListener("click", onPause);
  document.getElementById("menu-btn").addEventListener("click", onMenu);
  document.getElementById("resume-btn").addEventListener("click", onResume);
  document.getElementById("pause-menu-btn").addEventListener("click", onMenu);
  document.getElementById("retry-btn").addEventListener("click", onRetry);
  document.getElementById("gameover-menu-btn").addEventListener("click", onMenu);
  document.getElementById("mobile-jump-btn").addEventListener("click", onJump);
}
