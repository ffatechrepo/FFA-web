(function () {
  "use strict";

  const section = document.querySelector(".about-subpage-section");
  if (!section) {
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TYPE_SPEED = 18;
  const BLOCK_PAUSE = 260;

  const wait = (ms) =>
    new Promise((resolve) => {
      window.setTimeout(resolve, ms);
    });

  const straightenBrandHyphens = (element) => {
    if (!element || !element.textContent.includes("FRACTALs-FOLKs")) {
      return;
    }

    element.innerHTML = element.textContent.replace(
      /FRACTALs-FOLKs/g,
      'FRACTALs<span class="brand-hyphen">-</span>FOLKs'
    );
  };

  const straightenBrandHyphensIn = (selector) => {
    section.querySelectorAll(selector).forEach(straightenBrandHyphens);
  };

  const fadeIn = async (element, delay = 0) => {
    if (!element) {
      return;
    }

    await wait(delay);
    element.classList.remove("about-subpage-fade-prep");
    element.classList.add("about-subpage-fade-visible");
    await wait(400);
  };

  const typeText = async (element, speed = TYPE_SPEED) => {
    if (!element) {
      return;
    }

    const fullText = element.textContent.trim();
    if (!fullText) {
      return;
    }

    element.textContent = "";
    element.classList.remove("about-subpage-fade-prep");
    element.classList.add("about-subpage-typewriter", "about-subpage-fade-visible");

    for (let index = 0; index < fullText.length; index += 1) {
      element.textContent = fullText.slice(0, index + 1);
      await wait(speed);
    }

    element.classList.remove("about-subpage-typewriter");
    element.classList.add("about-subpage-typed");
    straightenBrandHyphens(element);
    await wait(BLOCK_PAUSE);
  };

  const staggerIn = async (elements, gap = 140) => {
    for (const element of elements) {
      await fadeIn(element);
      await wait(gap);
    }
  };

  const markFadePrep = (selector) => {
    section.querySelectorAll(selector).forEach((element) => {
      element.classList.add("about-subpage-fade-prep");
    });
  };

  const getHeroTexts = () => {
    const kicker = section.querySelector(".about-subpage-kicker") || section.querySelector(".author-kicker");
    const pageTitle = section.querySelector(".about-subpage-title");
    const authorTitle = section.querySelector(".author-profile h3");
    const items = [];

    if (kicker) {
      items.push(kicker);
    }

    if (pageTitle) {
      items.push(pageTitle);
    } else if (authorTitle) {
      items.push(authorTitle);
    }

    return items;
  };

  const getBodyTexts = () => {
    const items = [
      ...section.querySelectorAll(".about-subpage-panel .about-grid > p"),
      ...section.querySelectorAll(".author-profile > p")
    ];

    return items.filter((element, index, list) => list.indexOf(element) === index);
  };

  const runReveal = async () => {
    if (reducedMotion) {
      straightenBrandHyphensIn(".about-subpage-title, .about-breadcrumb .course-crumb, .about-subpage-panel .about-grid > p, .author-profile > p");
      section.classList.remove("is-reveal-pending");
      section.classList.add("is-reveal-complete");
      return;
    }

    section.classList.add("is-reveal-active");

    markFadePrep(".about-subpage-shell");
    markFadePrep(".about-breadcrumb");
    markFadePrep(".about-subpage-medallion-wrap");
    markFadePrep(".about-subpage-deco--tr");
    markFadePrep(".about-subpage-divider");
    markFadePrep(".about-subpage-themes");
    markFadePrep(".about-subpage-panel");
    markFadePrep(".author-highlights span");

    getHeroTexts().forEach((element) => element.classList.add("about-subpage-fade-prep"));
    getBodyTexts().forEach((element) => element.classList.add("about-subpage-fade-prep"));

    section.classList.remove("is-reveal-pending");

    straightenBrandHyphensIn(".about-breadcrumb .course-crumb");

    await fadeIn(section.querySelector(".about-subpage-shell"));
    await fadeIn(section.querySelector(".about-breadcrumb"), 60);
    await fadeIn(section.querySelector(".about-subpage-medallion-wrap"), 60);
    await fadeIn(section.querySelector(".about-subpage-deco--tr"), 40);

    for (const element of getHeroTexts()) {
      const speed = element.matches("h1, h3") ? 20 : 16;
      await typeText(element, speed);
    }

    await fadeIn(section.querySelector(".about-subpage-divider"), 50);

    await fadeIn(section.querySelector(".about-subpage-themes"), 60);
    await fadeIn(section.querySelector(".about-subpage-panel"), 80);

    for (const element of getBodyTexts()) {
      await typeText(element, TYPE_SPEED);
    }

    await staggerIn(Array.from(section.querySelectorAll(".author-highlights span")), 110);

    section.classList.remove("is-reveal-active");
    section.classList.add("is-reveal-complete");
  };

  window.requestAnimationFrame(() => {
    runReveal();
  });
})();
