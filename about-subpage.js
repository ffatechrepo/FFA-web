(function () {
  "use strict";

  const section = document.querySelector(".about-detail-section");
  if (!section) {
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) {
    section.classList.add("is-ready");
    return;
  }

  window.requestAnimationFrame(() => {
    section.classList.add("is-ready");
  });
})();
