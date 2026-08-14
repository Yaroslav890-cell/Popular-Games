import { GAME_CONFIG } from "./config.js";
import { playJumpSound, playCollisionSound, pauseMusic, resumeMusic } from "./audio.js";
import { recordRun, loadStats } from "./storage.js";
import {
  updateScore,
  updateHighScoreDisplay,
  updateSpeed,
  showGameOver,
  hideGameOver,
  flashArena,
  shakeArena,
} from "./ui.js";

export function createGame() {
  const arena = document.getElementById("game-arena");
  const dino = document.getElementById("dino");
  const obstacleLayer = document.getElementById("obstacle-layer");

  let state = "idle";
  let score = 0;
  let distance = 0;
  let speed = GAME_CONFIG.initialSpeed;
  let spawnTimer = 0;
  let lastSpawn = 0;
  let spawnInterval = GAME_CONFIG.initialSpawnMs;
  let scoreTimer = null;
  let rafId = null;
  let lastTime = 0;
  let isJumping = false;
  let jumpStart = 0;
  let jumpY = 0;
  let obstacles = [];
  let speedLevel = 1;

  const dinoHitbox = () => {
    const rect = arena.getBoundingClientRect();
    const scale = rect.width / arena.offsetWidth || 1;
    const pad = GAME_CONFIG.hitboxShrink * scale;
    const left = rect.left + (GAME_CONFIG.dinoLeft + pad) * scale;
    const bottom = rect.bottom - arena.offsetHeight * GAME_CONFIG.groundRatio * scale;
    const w = (GAME_CONFIG.dinoWidth - pad * 2) * scale;
    const h = (GAME_CONFIG.dinoHeight - pad * 2) * scale;
    return { left, right: left + w, top: bottom - h, bottom };
  };

  function getTheme(scoreVal) {
    const cycle = scoreVal % 150;
    if (cycle < 50) return "day-theme";
    if (cycle < 100) return "dawn-theme";
    return "night-theme";
  }

  function applyTheme() {
    arena.classList.remove("day-theme", "night-theme", "dawn-theme");
    arena.classList.add(getTheme(score));
  }

  function updateDifficulty() {
    speed = Math.min(GAME_CONFIG.maxSpeed, speed + GAME_CONFIG.speedIncrement);
    spawnInterval = Math.max(
      GAME_CONFIG.minSpawnMs,
      GAME_CONFIG.initialSpawnMs - score * 4
    );
    speedLevel = Math.floor(1 + (speed - GAME_CONFIG.initialSpeed) / 1.2);
    updateSpeed(speed.toFixed(1), speedLevel);
  }

  function spawnObstacle() {
    const isTall = Math.random() < 0.2 && speedLevel >= 3;
    const el = document.createElement("div");
    el.className = isTall ? "obstacle obstacle--tall" : "obstacle";
    const arenaW = arena.offsetWidth;
    el.style.left = `${arenaW + 20}px`;
    obstacleLayer.appendChild(el);
    obstacles.push({ el, x: arenaW + 20, passed: false, isTall });
  }

  function checkCollision(obs) {
    const dino = dinoHitbox();
    const rect = obs.el.getBoundingClientRect();
    const pad = GAME_CONFIG.collisionPadding;

    return (
      dino.right - pad > rect.left + pad &&
      dino.left + pad < rect.right - pad &&
      dino.bottom - pad > rect.top + pad
    );
  }

  function jump() {
    if (state !== "running" || isJumping) return;
    isJumping = true;
    jumpStart = performance.now();
    jumpY = 0;
    dino.classList.remove("running");
    dino.classList.add("jumping");
    playJumpSound();
  }

  function updateJump(now) {
    if (!isJumping) {
      dino.style.transform = "translateY(0)";
      if (state === "running") {
        dino.classList.add("running");
        dino.classList.remove("jumping");
      }
      return;
    }

    const elapsed = now - jumpStart;
    const progress = Math.min(1, elapsed / GAME_CONFIG.jumpDuration);

    if (progress < 0.5) {
      jumpY = -GAME_CONFIG.jumpHeight * (progress / 0.5);
    } else {
      jumpY = -GAME_CONFIG.jumpHeight * (1 - (progress - 0.5) / 0.5);
    }

    dino.style.transform = `translateY(${jumpY}px)`;

    if (progress >= 1) {
      isJumping = false;
      jumpY = 0;
    }
  }

  function gameLoop(timestamp) {
    if (state !== "running") return;

    const delta = lastTime ? timestamp - lastTime : 16;
    lastTime = timestamp;

    updateJump(timestamp);

    spawnTimer += delta;
    if (spawnTimer - lastSpawn >= spawnInterval) {
      spawnObstacle();
      lastSpawn = spawnTimer;
    }

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      obs.x -= speed * (delta / 16);
      obs.el.style.left = `${obs.x}px`;

      if (checkCollision(obs)) {
        endGame();
        return;
      }

      if (!obs.passed && obs.x + 70 < GAME_CONFIG.dinoLeft) {
        obs.passed = true;
      }

      if (obs.x < -100) {
        obs.el.remove();
        obstacles.splice(i, 1);
      }
    }

    updateDifficulty();
    rafId = requestAnimationFrame(gameLoop);
  }

  function clearObstacles() {
    obstacles.forEach((o) => o.el.remove());
    obstacles = [];
  }

  function resetState() {
    score = 0;
    distance = 0;
    speed = GAME_CONFIG.initialSpeed;
    spawnTimer = 0;
    lastSpawn = 0;
    spawnInterval = GAME_CONFIG.initialSpawnMs;
    speedLevel = 1;
    isJumping = false;
    jumpY = 0;
    lastTime = 0;

    updateScore(0);
    updateSpeed(speed, speedLevel);
    applyTheme();
    clearObstacles();

    dino.style.transform = "translateY(0)";
    dino.classList.remove("jumping");
  }

  function endGame() {
    state = "crashed";
    cancelAnimationFrame(rafId);
    clearInterval(scoreTimer);

    flashArena();
    shakeArena();
    playCollisionSound();
    dino.classList.remove("running");

    const previousBest = loadStats().highScore;
    const stats = recordRun(score);
    const isNewRecord = score > previousBest;

    updateHighScoreDisplay(stats.highScore);
    showGameOver({
      score,
      highScore: stats.highScore,
      distance,
      isNewRecord,
    });
  }

  function startLoop() {
    state = "running";
    dino.classList.add("running");
    lastTime = 0;

    const stats = loadStats();
    updateHighScoreDisplay(stats.highScore);

    scoreTimer = setInterval(() => {
      if (state !== "running") return;
      score += 1;
      distance += 1;
      updateScore(score);
      applyTheme();
    }, GAME_CONFIG.scoreTickMs);

    rafId = requestAnimationFrame(gameLoop);
  }

  function stopLoop() {
    cancelAnimationFrame(rafId);
    clearInterval(scoreTimer);
    dino.classList.remove("running");
  }

  return {
    jump,

    beginRun() {
      hideGameOver();
      resetState();
      startLoop();
    },

    pause() {
      if (state !== "running") return;
      state = "paused";
      stopLoop();
      pauseMusic();
    },

    resume() {
      if (state !== "paused") return;
      state = "running";
      lastTime = 0;
      resumeMusic();
      dino.classList.add("running");
      scoreTimer = setInterval(() => {
        if (state !== "running") return;
        score += 1;
        distance += 1;
        updateScore(score);
        applyTheme();
      }, GAME_CONFIG.scoreTickMs);
      rafId = requestAnimationFrame(gameLoop);
    },

    isRunning() {
      return state === "running";
    },

    isPaused() {
      return state === "paused";
    },

    isActive() {
      return state === "running" || state === "paused";
    },

    shutdown() {
      state = "idle";
      stopLoop();
      resetState();
    },
  };
}
