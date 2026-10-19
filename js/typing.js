/* Typewriter headline animation */
(() => {
  const element = document.querySelector(".typing");
  if (!element) return;

  const words = ["Web Developer", "Frontend Developer", "PHP Developer", "UI Designer"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    element.textContent = words[0];
    return;
  }

  let wordIndex = 0, charIndex = 0, deleting = false;
  const typeEffect = () => {
    const word = words[wordIndex];
    element.textContent = word.substring(0, charIndex);

    if (!deleting && charIndex < word.length) {
      charIndex++;
      window.setTimeout(typeEffect, 95);
    } else if (!deleting) {
      deleting = true;
      window.setTimeout(typeEffect, 1300);
    } else if (charIndex > 0) {
      charIndex--;
      window.setTimeout(typeEffect, 45);
    } else {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      window.setTimeout(typeEffect, 250);
    }
  };
  typeEffect();
})();
