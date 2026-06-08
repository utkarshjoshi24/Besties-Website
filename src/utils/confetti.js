import confetti from "canvas-confetti";

/**
 * Triggers a standard celebratory confetti burst from the center of the viewport
 */
export const triggerConfettiBurst = () => {
  if (typeof window === "undefined") return;
  confetti({
    particleCount: 80,
    spread: 80,
    origin: { y: 0.6 },
    colors: ["#ff6b6b", "#e77a8a", "#fdd73b", "#ae2f34"],
    ticks: 200,
  });
};

/**
 * Triggers continuous side-cannon confetti simulation for major accomplishments
 */
export const triggerSideConfetti = () => {
  if (typeof window === "undefined") return;
  const duration = 2.5 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.8 },
      colors: ["#ff6b6b", "#e77a8a", "#fdd73b"],
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.8 },
      colors: ["#ff6b6b", "#e77a8a", "#fdd73b"],
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  }());
};
