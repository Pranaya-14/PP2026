
// ======================================
// HERO VINYL + KOI SCROLL ROTATION
// ======================================

const hero = document.querySelector(".hero");
const artwork = document.querySelector(".rotating-artwork");

if (hero && artwork) {
  let animationFrame = false;

  function updateRotation() {
    const heroStart = hero.getBoundingClientRect().top + window.scrollY;
    const heroHeight = hero.offsetHeight;

    // Calculate how far the visitor has scrolled through the hero
    const progress = Math.min(
      Math.max((window.scrollY - heroStart) / heroHeight, 0),
      1
    );

    // Rotate one complete turn as the visitor scrolls through the hero
    const rotation = progress * 100;

    artwork.style.setProperty("--hero-rotation", `${rotation}deg`);

    animationFrame = false;
  }

  function handleScroll() {
    if (!animationFrame) {
      window.requestAnimationFrame(updateRotation);
      animationFrame = true;
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", updateRotation);

  updateRotation();
}
