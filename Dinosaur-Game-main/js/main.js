import { initParticles } from "./particles.js";
import { initAudio } from "./audio.js";
import { createGame } from "./game.js";
import {
  refreshIntroStats,
  showIntro,
  showGame,
  showPause,
  hidePause,
  runCountdown,
  bindUI,
} from "./ui.js";

const game = createGame();
let keyLocked = false;

function handleJump() {
  game.jump();
}

function handlePauseToggle() {
  if (game.isRunning()) {
    game.pause();
    showPause();
  } else if (game.isPaused()) {
    game.resume();
    hidePause();
  }
}

async function handleStart() {
  if (keyLocked) return;
  keyLocked = true;

  showGame();
  await runCountdown();
  game.beginRun();

  keyLocked = false;
}

async function handleRetry() {
  if (keyLocked) return;
  keyLocked = true;

  hidePause();
  await runCountdown();
  game.beginRun();

  keyLocked = false;
}

function handleMenu() {
  game.shutdown();
  hidePause();
  showIntro();
}

function bindKeyboard() {
  document.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "ArrowUp") {
      e.preventDefault();
      if (game.isRunning()) handleJump();
    }

    if (e.key === "p" || e.key === "P" || e.key === "Escape") {
      if (game.isActive()) handlePauseToggle();
    }
  });
}

initParticles();
initAudio();
refreshIntroStats();

bindUI({
  onStart: handleStart,
  onPause: handlePauseToggle,
  onResume: () => {
    game.resume();
    hidePause();
  },
  onMenu: handleMenu,
  onRetry: handleRetry,
  onJump: handleJump,
});

bindKeyboard();
