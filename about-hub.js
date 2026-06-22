(function () {
  "use strict";

  const grid = document.querySelector(".about-hub-grid");
  if (!grid) {
    return;
  }

  const cards = Array.from(grid.querySelectorAll(".about-hub-card"));
  if (!cards.length) {
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const REVEAL_DURATION_MS = 720;
  const PAUSE_BETWEEN_MS = 90;
  let revealed = false;

  const revealAll = () => {
    cards.forEach((card) => card.classList.add("is-revealed"));
  };

  const revealNext = (index) => {
    if (index >= cards.length) {
      return;
    }

    const card = cards[index];
    let finished = false;

    const advance = () => {
      if (finished) {
        return;
      }
      finished = true;
      card.removeEventListener("transitionend", onTransitionEnd);
      window.setTimeout(() => revealNext(index + 1), PAUSE_BETWEEN_MS);
    };

    const onTransitionEnd = (event) => {
      if (event.target !== card || event.propertyName !== "transform") {
        return;
      }
      advance();
    };

    card.addEventListener("transitionend", onTransitionEnd);
    card.classList.add("is-revealed");
    window.setTimeout(advance, REVEAL_DURATION_MS + 40);
  };

  const startReveal = () => {
    if (revealed) {
      return;
    }
    revealed = true;

    if (reducedMotion) {
      revealAll();
      return;
    }

    revealNext(0);
  };

  if (reducedMotion) {
    revealAll();
    return;
  }

  if (!("IntersectionObserver" in window)) {
    startReveal();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startReveal();
          observer.disconnect();
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -4% 0px",
    }
  );

  observer.observe(grid);
})();
