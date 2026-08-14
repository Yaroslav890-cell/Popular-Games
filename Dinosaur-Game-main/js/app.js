(() => {
  "use strict";

  const GAME_CONFIG = {
    groundRatio: 0.45,
    jumpHeight: 76,
    jumpDuration: 580,
    jumpMoveMultiplier: 1.55,
    pixelsPerSpeedUnit: 3.8,
    initialSpeed: 0.85,
    maxSpeed: 2.8,
    speedIncrement: 0.0006,
    initialSpawnMs: 2800,
    minSpawnMs: 1400,
    minObstacleGap: 360,
    startGraceMs: 2500,
    scoreTickMs: 100,
    collisionClearancePx: 14,
    maxDeltaMs: 32,
  };

  const STORAGE_KEY = "neon-dino-stats";

  function loadStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { highScore: 0, totalRuns: 0, ...JSON.parse(raw) } : { highScore: 0, totalRuns: 0 };
    } catch {
      return { highScore: 0, totalRuns: 0 };
    }
  }

  function saveStats(stats) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch { /* ignore */ }
  }

  function recordRun(score) {
    const stats = loadStats();
    stats.totalRuns += 1;
    if (score > stats.highScore) stats.highScore = score;
    saveStats(stats);
    return stats;
  }

  let musicOn = false;
  let sfxOn = true;
  let bgMusic, jumpSound, collisionSound, musicBtn, sfxBtn;

  function initAudio() {
    bgMusic = document.getElementById("bg-music");
    jumpSound = document.getElementById("jump-sound");
    collisionSound = document.getElementById("collision-sound");
    musicBtn = document.getElementById("music-btn");
    sfxBtn = document.getElementById("sfx-btn");

    if (!bgMusic || !musicBtn || !sfxBtn) return;

    bgMusic.volume = 0.35;
    jumpSound.volume = 0.6;
    collisionSound.volume = 0.7;

    musicBtn.addEventListener("click", () => {
      musicOn = !musicOn;
      musicBtn.classList.toggle("active", musicOn);
      musicBtn.setAttribute("aria-pressed", String(musicOn));
      if (musicOn) {
        bgMusic.play().catch(() => {
          musicOn = false;
          musicBtn.classList.remove("active");
        });
      } else {
        bgMusic.pause();
      }
    });

    sfxBtn.addEventListener("click", () => {
      sfxOn = !sfxOn;
      sfxBtn.classList.toggle("active", sfxOn);
      sfxBtn.setAttribute("aria-pressed", String(sfxOn));
    });
  }

  function playJumpSound() {
    if (!sfxOn || !jumpSound) return;
    jumpSound.currentTime = 0;
    jumpSound.play().catch(() => {});
  }

  function playCollisionSound() {
    if (!sfxOn || !collisionSound) return;
    collisionSound.currentTime = 0;
    collisionSound.play().catch(() => {});
  }

  function pauseMusic() {
    if (musicOn && bgMusic) bgMusic.pause();
  }

  function resumeMusic() {
    if (musicOn && bgMusic) bgMusic.play().catch(() => {});
  }

  function initParticles() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let particles = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createParticle() {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
        hue: Math.random() > 0.5 ? 190 : 330,
      };
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${p.opacity})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    particles = Array.from({ length: 80 }, createParticle);
    draw();
    window.addEventListener("resize", () => {
      resize();
      particles = Array.from({ length: 80 }, createParticle);
    });
  }

  function createUI() {
    const els = {
      introScreen: document.getElementById("intro-screen"),
      gameScreen: document.getElementById("game-screen"),
      pauseOverlay: document.getElementById("pause-overlay"),
      gameoverOverlay: document.getElementById("gameover-overlay"),
      countdownEl: document.getElementById("countdown"),
      countdownText: document.getElementById("countdown-text"),
      scoreEl: document.getElementById("score"),
      hudHighScoreEl: document.getElementById("hud-high-score"),
      introHighScoreEl: document.getElementById("intro-high-score"),
      introTotalRunsEl: document.getElementById("intro-total-runs"),
      speedFillEl: document.getElementById("speed-fill"),
      speedLevelEl: document.getElementById("speed-level"),
      finalScoreEl: document.getElementById("final-score"),
      finalBestEl: document.getElementById("final-best"),
      finalDistanceEl: document.getElementById("final-distance"),
      newRecordBadge: document.getElementById("new-record-badge"),
    };

    function refreshIntroStats() {
      const stats = loadStats();
      if (els.introHighScoreEl) els.introHighScoreEl.textContent = stats.highScore;
      if (els.introTotalRunsEl) els.introTotalRunsEl.textContent = stats.totalRuns;
    }

    return {
      refreshIntroStats,
      showIntro() {
        refreshIntroStats();
        els.introScreen?.classList.add("active");
        els.gameScreen?.classList.remove("active");
        if (els.pauseOverlay) els.pauseOverlay.hidden = true;
        if (els.gameoverOverlay) els.gameoverOverlay.hidden = true;
      },
      showGame() {
        els.introScreen?.classList.remove("active");
        els.gameScreen?.classList.add("active");
      },
      updateScore(score) {
        if (els.scoreEl) els.scoreEl.textContent = score;
      },
      updateHighScore(highScore) {
        if (els.hudHighScoreEl) els.hudHighScoreEl.textContent = highScore;
      },
      updateSpeed(speed, level) {
        const pct = Math.min(100, ((speed - 0.85) / 1.95) * 100);
        if (els.speedFillEl) els.speedFillEl.style.width = `${Math.max(10, pct)}%`;
        if (els.speedLevelEl) els.speedLevelEl.textContent = level;
      },
      showPause() {
        if (els.pauseOverlay) els.pauseOverlay.hidden = false;
      },
      hidePause() {
        if (els.pauseOverlay) els.pauseOverlay.hidden = true;
      },
      showGameOver({ score, highScore, distance, isNewRecord }) {
        if (els.finalScoreEl) els.finalScoreEl.textContent = score;
        if (els.finalBestEl) els.finalBestEl.textContent = highScore;
        if (els.finalDistanceEl) els.finalDistanceEl.textContent = `${distance}m`;
        if (els.newRecordBadge) {
          els.newRecordBadge.hidden = !isNewRecord;
          els.newRecordBadge.style.display = isNewRecord ? "inline-block" : "none";
        }
        if (els.gameoverOverlay) els.gameoverOverlay.hidden = false;
      },
      hideGameOver() {
        if (els.gameoverOverlay) els.gameoverOverlay.hidden = true;
        if (els.newRecordBadge) {
          els.newRecordBadge.hidden = true;
          els.newRecordBadge.style.display = "none";
        }
      },
      flashArena() {
        const flash = document.getElementById("game-flash");
        flash?.classList.add("active");
        setTimeout(() => flash?.classList.remove("active"), 150);
      },
      shakeArena() {
        const arena = document.getElementById("game-arena");
        if (!arena) return;
        arena.classList.remove("shake");
        void arena.offsetWidth;
        arena.classList.add("shake");
      },
      runCountdown() {
        return new Promise((resolve) => {
          if (!els.countdownEl || !els.countdownText) {
            resolve();
            return;
          }
          els.countdownEl.hidden = false;
          const sequence = ["3", "2", "1", "GO!"];
          let i = 0;
          function tick() {
            els.countdownText.textContent = sequence[i];
            els.countdownText.style.animation = "none";
            void els.countdownText.offsetWidth;
            els.countdownText.style.animation = "";
            i += 1;
            if (i < sequence.length) {
              setTimeout(tick, 700);
            } else {
              setTimeout(() => {
                els.countdownEl.hidden = true;
                resolve();
              }, 500);
            }
          }
          tick();
        });
      },
    };
  }

  function createGame(ui) {
    const arena = document.getElementById("game-arena");
    const dino = document.getElementById("dino");
    const obstacleLayer = document.getElementById("obstacle-layer");
    const cloudsLayer = document.getElementById("clouds-layer");
    const mountainsLayer = document.getElementById("mountains-layer");
    const groundTrack = document.getElementById("ground-track");

    let state = "idle";
    let score = 0;
    let distance = 0;
    let speed = GAME_CONFIG.initialSpeed;
    let spawnTimer = 0;
    let spawnInterval = GAME_CONFIG.initialSpawnMs;
    let scoreTimer = null;
    let rafId = null;
    let lastTime = 0;
    let isJumping = false;
    let jumpStart = 0;
    let jumpY = 0;
    let obstacles = [];
    let speedLevel = 1;
    let scrollOffset = 0;
    let runStartTime = 0;

    function getLayout() {
      const w = arena.offsetWidth;
      const mobile = w < 768;
      return {
        arenaW: w,
        groundY: arena.offsetHeight * (1 - GAME_CONFIG.groundRatio),
        dinoLeft: mobile ? 50 : 80,
        dinoW: mobile ? 70 : 90,
        dinoH: mobile ? 70 : 90,
        obsW: mobile ? 55 : 70,
        obsH: mobile ? 65 : 80,
        obsTallW: mobile ? 50 : 60,
        obsTallH: mobile ? 90 : 110,
      };
    }

    function easeJump(t) {
      return Math.sin(t * Math.PI);
    }

    function updateParallax(deltaPx) {
      scrollOffset = (scrollOffset + deltaPx) % 10000;
      const cloudShift = -(scrollOffset * 0.18) % 400;
      const mountainShift = -(scrollOffset * 0.42) % 600;
      const groundShift = -(scrollOffset * 1) % 48;

      if (cloudsLayer) {
        cloudsLayer.style.transform = `translate3d(${cloudShift}px, 0, 0)`;
      }
      if (mountainsLayer) {
        mountainsLayer.style.transform = `translate3d(${mountainShift}px, 0, 0)`;
      }
      if (groundTrack) {
        groundTrack.style.backgroundPosition = `${groundShift}px 0, 0 0`;
      }
    }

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
        GAME_CONFIG.initialSpawnMs - score * 3.5
      );
      speedLevel = Math.floor(1 + (speed - GAME_CONFIG.initialSpeed) / 0.35);
      ui.updateSpeed(parseFloat(speed.toFixed(1)), speedLevel);
    }

    function canSpawn(layout) {
      if (obstacles.length === 0) return true;
      const rightmostX = Math.max(...obstacles.map((o) => o.x));
      return rightmostX <= layout.arenaW - GAME_CONFIG.minObstacleGap;
    }

    function spawnObstacle(layout) {
      if (!canSpawn(layout)) return;

      const isTall = Math.random() < 0.12 && speedLevel >= 5;
      const el = document.createElement("div");
      el.className = isTall ? "obstacle obstacle--tall" : "obstacle";
      const w = isTall ? layout.obsTallW : layout.obsW;
      const h = isTall ? layout.obsTallH : layout.obsH;
      if (isTall) {
        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
      }
      const x = layout.arenaW + 40;
      el.style.transform = `translate3d(${x}px, 0, 0)`;
      obstacleLayer.appendChild(el);
      obstacles.push({ el, x, w, h, isTall });
    }

    function checkCollision(obs) {
      const dinoRect = dino.getBoundingClientRect();
      const obsRect = obs.el.getBoundingClientRect();

      // Horizontal — tight body overlap only when obstacle reaches the dino
      const dinoL = dinoRect.left + dinoRect.width * 0.32;
      const dinoR = dinoRect.right - dinoRect.width * 0.14;
      const obsL = obsRect.left + obsRect.width * 0.12;
      const obsR = obsRect.right - obsRect.width * 0.08;

      if (dinoR <= obsL || dinoL >= obsR) return false;

      // Vertical — crash only when dino feet touch the cactus (Chrome-style)
      const dinoFeet = dinoRect.bottom - dinoRect.height * 0.06;
      const obsTop = obsRect.top + obsRect.height * 0.1;

      if (dinoFeet <= obsTop - GAME_CONFIG.collisionClearancePx) return false;

      // Never collide while clearly airborne over the obstacle
      if (isJumping && jumpY < -20) return false;

      return true;
    }

    function updateDinoTransform(timestamp) {
      const runBob = state === "running" && !isJumping
        ? Math.sin(timestamp * 0.012) * 2.5
        : 0;

      if (isJumping) {
        dino.style.transform = `translate3d(0, ${jumpY + runBob}px, 0)`;
      } else {
        dino.style.transform = `translate3d(0, ${runBob}px, 0)`;
      }
    }

    function jump() {
      if (state !== "running" || isJumping) return;
      isJumping = true;
      jumpStart = performance.now();
      playJumpSound();
    }

    function updateJump(timestamp) {
      if (!isJumping) {
        jumpY = 0;
        return;
      }
      const elapsed = timestamp - jumpStart;
      const progress = Math.min(1, elapsed / GAME_CONFIG.jumpDuration);
      jumpY = -easeJump(progress) * GAME_CONFIG.jumpHeight;
      if (progress >= 1) isJumping = false;
    }

    function gameLoop(timestamp) {
      if (state !== "running") return;

      const rawDelta = lastTime ? timestamp - lastTime : 16.67;
      const delta = Math.min(rawDelta, GAME_CONFIG.maxDeltaMs);
      lastTime = timestamp;

      updateJump(timestamp);
      updateDinoTransform(timestamp);

      const airBoost = isJumping ? GAME_CONFIG.jumpMoveMultiplier : 1;
      const movePx = speed * GAME_CONFIG.pixelsPerSpeedUnit * (delta / 16.67) * airBoost;
      updateParallax(movePx);

      spawnTimer += delta;
      const layout = getLayout();
      const inGracePeriod = timestamp - runStartTime < GAME_CONFIG.startGraceMs;

      if (!inGracePeriod && spawnTimer >= spawnInterval && canSpawn(layout)) {
        spawnObstacle(layout);
        spawnTimer -= spawnInterval;
      }

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];
        obs.x -= movePx;
        obs.el.style.transform = `translate3d(${obs.x}px, 0, 0)`;

        if (checkCollision(obs)) {
          endGame();
          return;
        }

        if (obs.x + obs.w < -20) {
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

    function resetScroll() {
      scrollOffset = 0;
      if (cloudsLayer) cloudsLayer.style.transform = "translate3d(0, 0, 0)";
      if (mountainsLayer) mountainsLayer.style.transform = "translate3d(0, 0, 0)";
      if (groundTrack) groundTrack.style.backgroundPosition = "0 0, 0 0";
    }

    function resetState() {
      score = 0;
      distance = 0;
      speed = GAME_CONFIG.initialSpeed;
      spawnTimer = 0;
      spawnInterval = GAME_CONFIG.initialSpawnMs;
      speedLevel = 1;
      isJumping = false;
      jumpY = 0;
      lastTime = 0;
      ui.updateScore(0);
      ui.updateSpeed(speed, speedLevel);
      applyTheme();
      clearObstacles();
      resetScroll();
      dino.style.transform = "translate3d(0, 0, 0)";
    }

    function endGame() {
      state = "crashed";
      cancelAnimationFrame(rafId);
      clearInterval(scoreTimer);
      ui.flashArena();
      ui.shakeArena();
      playCollisionSound();
      const previousBest = loadStats().highScore;
      const stats = recordRun(score);
      ui.updateHighScore(stats.highScore);
      ui.showGameOver({
        score,
        highScore: stats.highScore,
        distance,
        isNewRecord: score > previousBest && score > 0,
      });
    }

    function startLoop() {
      state = "running";
      lastTime = 0;
      runStartTime = performance.now();
      ui.updateHighScore(loadStats().highScore);
      scoreTimer = setInterval(() => {
        if (state !== "running") return;
        score += 1;
        distance += 1;
        ui.updateScore(score);
        applyTheme();
      }, GAME_CONFIG.scoreTickMs);
      rafId = requestAnimationFrame(gameLoop);
    }

    function stopLoop() {
      cancelAnimationFrame(rafId);
      clearInterval(scoreTimer);
    }

    return {
      jump,
      beginRun() {
        ui.hideGameOver();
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
        scoreTimer = setInterval(() => {
          if (state !== "running") return;
          score += 1;
          distance += 1;
          ui.updateScore(score);
          applyTheme();
        }, GAME_CONFIG.scoreTickMs);
        rafId = requestAnimationFrame(gameLoop);
      },
      isRunning: () => state === "running",
      isPaused: () => state === "paused",
      isActive: () => state === "running" || state === "paused",
      shutdown() {
        state = "idle";
        stopLoop();
        resetState();
      },
    };
  }

  function boot() {
    const ui = createUI();
    const game = createGame(ui);
    let busy = false;

    function bind(id, handler) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", handler);
    }

    async function startRun() {
      if (busy) return;
      busy = true;
      try {
        ui.showGame();
        await ui.runCountdown();
        game.beginRun();
      } finally {
        busy = false;
      }
    }

    bind("start-btn", startRun);
    bind("retry-btn", async () => {
      if (busy) return;
      busy = true;
      try {
        ui.hidePause();
        ui.hideGameOver();
        await ui.runCountdown();
        game.beginRun();
      } finally {
        busy = false;
      }
    });

    bind("pause-btn", () => {
      if (game.isRunning()) {
        game.pause();
        ui.showPause();
      } else if (game.isPaused()) {
        game.resume();
        ui.hidePause();
      }
    });

    bind("resume-btn", () => {
      game.resume();
      ui.hidePause();
    });

    const goMenu = () => {
      game.shutdown();
      ui.hidePause();
      ui.hideGameOver();
      ui.showIntro();
    };

    bind("menu-btn", goMenu);
    bind("pause-menu-btn", goMenu);
    bind("gameover-menu-btn", goMenu);
    bind("mobile-jump-btn", () => game.jump());

    document.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "ArrowUp") {
        e.preventDefault();
        if (game.isRunning()) game.jump();
      }
      if ((e.key === "p" || e.key === "P" || e.key === "Escape") && game.isActive()) {
        const pauseBtn = document.getElementById("pause-btn");
        pauseBtn?.click();
      }
      if (e.key === "Enter" && !game.isActive()) {
        const intro = document.getElementById("intro-screen");
        if (intro?.classList.contains("active")) startRun();
      }
    });

    initParticles();
    initAudio();
    ui.refreshIntroStats();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
