const bgMusic = document.getElementById("bg-music");
const jumpSound = document.getElementById("jump-sound");
const collisionSound = document.getElementById("collision-sound");
const musicBtn = document.getElementById("music-btn");
const sfxBtn = document.getElementById("sfx-btn");

let musicOn = false;
let sfxOn = true;

function updateToggle(btn, on) {
  btn.classList.toggle("active", on);
  btn.setAttribute("aria-pressed", String(on));
  btn.dataset.state = on ? "on" : "off";
}

export function initAudio() {
  bgMusic.volume = 0.35;
  jumpSound.volume = 0.6;
  collisionSound.volume = 0.7;

  musicBtn.addEventListener("click", () => {
    musicOn = !musicOn;
    updateToggle(musicBtn, musicOn);
    if (musicOn) {
      bgMusic.play().catch(() => {
        musicOn = false;
        updateToggle(musicBtn, false);
      });
    } else {
      bgMusic.pause();
    }
  });

  sfxBtn.addEventListener("click", () => {
    sfxOn = !sfxOn;
    updateToggle(sfxBtn, sfxOn);
  });
}

export function playJumpSound() {
  if (!sfxOn) return;
  jumpSound.currentTime = 0;
  jumpSound.play().catch(() => {});
}

export function playCollisionSound() {
  if (!sfxOn) return;
  collisionSound.currentTime = 0;
  collisionSound.play().catch(() => {});
}

export function pauseMusic() {
  if (musicOn) bgMusic.pause();
}

export function resumeMusic() {
  if (musicOn) bgMusic.play().catch(() => {});
}

export function isMusicOn() {
  return musicOn;
}
