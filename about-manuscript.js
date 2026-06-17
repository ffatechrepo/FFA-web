(function () {
  "use strict";

  const page = document.querySelector(".about-manuscript-page");
  if (!page) {
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const composition = document.getElementById("about-ms-composition");
  const panel = document.getElementById("about-ms-panel");
  const reveals = Array.from(document.querySelectorAll(".about-ms-reveal"));
  const carousel = document.getElementById("about-ms-carousel");
  const viewport = document.getElementById("about-ms-carousel-viewport");
  const track = document.getElementById("about-ms-carousel-track");
  const dots = Array.from(document.querySelectorAll(".about-ms-carousel-dot"));
  const prevBtn = document.querySelector(".about-ms-carousel-btn--prev");
  const nextBtn = document.querySelector(".about-ms-carousel-btn--next");

  const SLIDE_COUNT = 5;
  const LOOP_MS = 38000;

  let marqueeAnim = null;
  let loopDistance = 0;
  let isPaused = false;
  let activeDot = 0;
  let dotTimer = null;

  const wait = (ms) =>
    new Promise((resolve) => {
      window.setTimeout(resolve, ms);
    });

  const getOriginalSlides = () =>
    track
      ? Array.from(track.querySelectorAll(".about-ms-carousel-slide:not(.about-ms-carousel-slide--clone)"))
      : [];

  const getSlideInstances = (index) =>
    track
      ? Array.from(track.querySelectorAll(`.about-ms-carousel-slide[data-slide="${index}"]`))
      : [];

  const ensureLoopClones = () => {
    if (!track) {
      return;
    }

    track.querySelectorAll(".about-ms-carousel-slide--clone").forEach((clone) => clone.remove());

    if (reducedMotion) {
      return;
    }

    getOriginalSlides().forEach((slide) => {
      const clone = slide.cloneNode(true);
      clone.classList.add("about-ms-carousel-slide--clone");
      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("tabindex", "-1");
      clone.removeAttribute("id");
      const href = slide.getAttribute("href");
      if (href) {
        clone.setAttribute("href", href);
      }
      track.appendChild(clone);
    });
  };

  const measureLoop = () => {
    loopDistance = track ? track.scrollWidth / 2 : 0;
  };

  const setActiveDot = (index) => {
    activeDot = ((index % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT;

    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === activeDot;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
  };

  const setCenteredSlide = (index) => {
    getOriginalSlides().forEach((slide, slideIndex) => {
      slide.classList.toggle("is-centered", slideIndex === index);
    });
  };

  const getLoopProgress = () => {
    if (!marqueeAnim) {
      return 0;
    }

    return ((marqueeAnim.currentTime % LOOP_MS) + LOOP_MS) % LOOP_MS / LOOP_MS;
  };

  const syncDotFromAnimation = () => {
    const index = Math.round(getLoopProgress() * SLIDE_COUNT) % SLIDE_COUNT;
    setActiveDot(index);
    if (isPaused) {
      setCenteredSlide(index);
    }
  };

  const startInfiniteLoop = () => {
    if (reducedMotion || !track) {
      return;
    }

    ensureLoopClones();
    measureLoop();

    if (!loopDistance) {
      return;
    }

    if (marqueeAnim) {
      marqueeAnim.cancel();
    }

    track.style.transform = "";

    marqueeAnim = track.animate(
      [
        { transform: `translateX(-${loopDistance}px)` },
        { transform: "translateX(0)" }
      ],
      {
        duration: LOOP_MS,
        iterations: Infinity,
        easing: "linear"
      }
    );

    if (dotTimer) {
      window.clearInterval(dotTimer);
    }

    dotTimer = window.setInterval(() => {
      if (!isPaused) {
        syncDotFromAnimation();
      }
    }, 350);
  };

  const pauseAutoplay = () => {
    isPaused = true;
    marqueeAnim?.pause();
    carousel?.classList.add("is-paused");
    syncDotFromAnimation();
  };

  const resumeAutoplay = () => {
    isPaused = false;
    marqueeAnim?.play();
    carousel?.classList.remove("is-paused");
    getOriginalSlides().forEach((slide) => slide.classList.remove("is-centered"));
  };

  const goToSlide = (index) => {
    if (!marqueeAnim) {
      setActiveDot(index);
      return;
    }

    const step = LOOP_MS / SLIDE_COUNT;
    marqueeAnim.currentTime = index * step;
    setActiveDot(index);
    setCenteredSlide(index);
  };

  const nudgeSlide = (direction) => {
    if (!marqueeAnim) {
      return;
    }

    const step = LOOP_MS / SLIDE_COUNT;
    let nextTime = marqueeAnim.currentTime + direction * step;
    nextTime = ((nextTime % LOOP_MS) + LOOP_MS) % LOOP_MS;
    marqueeAnim.currentTime = nextTime;
    setActiveDot(Math.round(nextTime / step) % SLIDE_COUNT);
  };

  const getSlideHref = (slide) => {
    if (!slide) {
      return null;
    }

    const href = slide.getAttribute("href");
    if (href) {
      return href;
    }

    const index = slide.dataset.slide;
    if (index === undefined) {
      return null;
    }

    const original = track?.querySelector(
      `.about-ms-carousel-slide[data-slide="${index}"]:not(.about-ms-carousel-slide--clone)`
    );

    return original ? original.getAttribute("href") : null;
  };

  const getSlideAtPoint = (x, y) => {
    if (!track) {
      return null;
    }

    const slides = Array.from(track.querySelectorAll(".about-ms-carousel-slide"));
    return (
      slides.find((slide) => {
        const rect = slide.getBoundingClientRect();
        return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
      }) || null
    );
  };

  const navigateToSlide = (slide) => {
    const href = getSlideHref(slide);
    if (href) {
      window.location.href = href;
    }
  };

  const bindSlideInteractions = () => {
    getOriginalSlides().forEach((slide) => {
      slide.addEventListener("mouseenter", () => slide.classList.add("is-illuminated"));
      slide.addEventListener("mouseleave", () => slide.classList.remove("is-illuminated"));
      slide.addEventListener("focus", () => slide.classList.add("is-illuminated"));
      slide.addEventListener("blur", () => slide.classList.remove("is-illuminated"));
    });

    track?.addEventListener("pointerdown", (event) => {
      const slide = event.target.closest(".about-ms-carousel-slide") || getSlideAtPoint(event.clientX, event.clientY);
      if (!slide) {
        return;
      }

      pauseAutoplay();
    });

    track?.addEventListener("click", (event) => {
      const slide = event.target.closest(".about-ms-carousel-slide") || getSlideAtPoint(event.clientX, event.clientY);
      if (!slide) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      navigateToSlide(slide);
    });
  };

  const bindCarouselControls = () => {
    prevBtn?.addEventListener("click", () => {
      nudgeSlide(-1);
    });

    nextBtn?.addEventListener("click", () => {
      nudgeSlide(1);
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const index = Number(dot.dataset.index);
        if (Number.isNaN(index)) {
          return;
        }

        goToSlide(index);
      });
    });

    carousel?.addEventListener("mouseenter", pauseAutoplay);
    carousel?.addEventListener("mouseleave", resumeAutoplay);

    window.addEventListener("resize", () => {
      if (reducedMotion || !track) {
        return;
      }

      const progress = getLoopProgress();
      const paused = isPaused;
      startInfiniteLoop();

      if (marqueeAnim) {
        marqueeAnim.currentTime = progress * LOOP_MS;
        if (paused) {
          marqueeAnim.pause();
        }
        syncDotFromAnimation();
      }
    });
  };

  const runManuscriptReveal = async () => {
    composition?.classList.add("is-open");
    panel?.classList.add("is-unfurled");

    if (reducedMotion) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      setActiveDot(0);
      setCenteredSlide(0);
      return;
    }

    await wait(280);

    reveals.forEach((el, index) => {
      window.setTimeout(() => {
        el.classList.add("is-visible");
      }, index * 140);
    });
  };

  const initCarousel = async () => {
    if (document.fonts?.ready) {
      await document.fonts.ready.catch(() => {});
    }

    await wait(120);
    ensureLoopClones();
    measureLoop();

    if (!loopDistance) {
      await wait(200);
      measureLoop();
    }

    startInfiniteLoop();
    setActiveDot(0);
  };

  window.requestAnimationFrame(() => {
    bindSlideInteractions();
    bindCarouselControls();

    runManuscriptReveal().then(() => {
      window.requestAnimationFrame(() => {
        initCarousel();
      });
    });
  });
})();
