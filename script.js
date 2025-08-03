const countdownContainer = document.getElementById("countdown-container");
const revealContainer = document.getElementById("reveal-container");
const timer = document.getElementById("timer");

const revealTime = new Date("2025-09-06T17:00:00Z"); // 6 PM UK = 5 PM UTC

function updateCountdown() {
  const now = new Date();
  const diff = revealTime - now;

  if (diff <= 0) {
    countdownContainer.classList.add("hidden");
    revealContainer.classList.remove("hidden");
    launchConfetti();
    return;
  }

  const hours = Math.floor(diff / 1000 / 60 / 60);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  timer.textContent = \`\${String(hours).padStart(2, '0')}:\${String(minutes).padStart(2, '0')}:\${String(seconds).padStart(2, '0')}\`;
}

function launchConfetti() {
  const duration = 10 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

updateCountdown();
setInterval(updateCountdown, 1000);