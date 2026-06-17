(function () {
  "use strict";

  const page = document.querySelector(".about-journal-page");
  if (!page) {
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sketchbook = document.querySelector(".about-sketchbook");
  const typewriterEl = document.getElementById("about-typewriter");
  const cursor = document.getElementById("about-typewriter-cursor");
  const pencilSfx = document.getElementById("about-pencil-sfx");
  const studioAccent = document.querySelector(".about-studio-accent");
  const entries = Array.from(document.querySelectorAll(".about-journal-entry"));
  const revealBlocks = Array.from(document.querySelectorAll(".about-reveal"));
  const fullTitle = typewriterEl?.dataset.text || "About";

  const wait = (ms) =>
    new Promise((resolve) => {
      window.setTimeout(resolve, ms);
    });

  const playPencilPlaceholder = () => {
    if (!pencilSfx || pencilSfx.dataset.played === "true") {
      return;
    }
    pencilSfx.dataset.played = "true";
    /* Optional SFX: add src="assets/sfx/pencil-writing.mp3" when audio asset is available */
  };

  const revealAmbient = () => {
    revealBlocks.forEach((block, index) => {
      window.setTimeout(() => {
        block.classList.add("is-visible");
      }, reducedMotion ? 0 : 180 + index * 140);
    });
  };

  const revealEntries = () => {
    entries.forEach((entry, index) => {
      window.setTimeout(() => {
        entry.classList.add("is-turned");
        if (index === 2) {
          studioAccent?.classList.add("is-visible");
        }
      }, reducedMotion ? 0 : index * 420);
    });
  };

  const runTypewriter = async () => {
    if (!typewriterEl) {
      revealEntries();
      return;
    }

    if (reducedMotion) {
      typewriterEl.textContent = fullTitle;
      cursor?.classList.add("is-done");
      revealEntries();
      return;
    }

    playPencilPlaceholder();
    await wait(500);

    for (let index = 0; index <= fullTitle.length; index += 1) {
      typewriterEl.textContent = fullTitle.slice(0, index);
      const delay = index === 0 ? 0 : 48 + Math.floor(Math.random() * 28);
      await wait(delay);
    }

    cursor?.classList.add("is-done");
    await wait(320);
    revealEntries();
  };

  const bindEntryInteractions = () => {
    entries.forEach((entry) => {
      entry.addEventListener("mouseenter", () => {
        entry.classList.add("is-sketching");
      });
      entry.addEventListener("mouseleave", () => {
        entry.classList.remove("is-sketching");
      });
      entry.addEventListener("focus", () => {
        entry.classList.add("is-sketching");
      });
      entry.addEventListener("blur", () => {
        entry.classList.remove("is-sketching");
      });
    });
  };

  window.requestAnimationFrame(() => {
    sketchbook?.classList.add("is-open");
    revealAmbient();
    bindEntryInteractions();
    window.setTimeout(runTypewriter, reducedMotion ? 120 : 680);
  });
})();
