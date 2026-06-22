(function () {
  "use strict";

  const catalog = window.COURSE_CATALOG;
  if (!catalog) {
    return;
  }

  const DETAIL_BACKGROUNDS = {
    "fundamental-fine-art": {
      color: "detail-bg-hands-color.png",
      sketch: "detail-bg-folk-sketches.png",
    },
    "western-art": {
      color: "hero-carousel-oil-still-life.png",
      sketch: "category-western-sketch.png",
    },
    "cultural-art": {
      color: "hero-carousel-folk-madhubani-warli.png",
      sketch: "detail-bg-folk-sketches.png",
    },
    "traditional-art": {
      color: "category-traditional-tanjore.png",
      sketch: "detail-bg-folk-sketches.png",
    },
  };

  const GRAPHITE_CHARCOAL_SHOWCASE = {
    fit: "contain",
    images: [
      {
        src: "graphite-charcoal-carousel-1.png",
        alt: "Graphite and charcoal study of a steaming coffee cup",
      },
      {
        src: "graphite-charcoal-carousel-2.png",
        alt: "Graphite and charcoal drawing of a leopard resting on a branch",
      },
      {
        src: "graphite-charcoal-carousel-3.png",
        alt: "Graphite and charcoal tonal drawing showcase",
      },
    ],
  };

  const ACRYLIC_PAINTING_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "acrylic-painting-carousel-1.png",
        alt: "Acrylic painting of hands holding a bowl of golden liquid",
      },
      {
        src: "acrylic-painting-carousel-2.png",
        alt: "Acrylic painting of hands playing an acoustic guitar",
      },
      {
        src: "acrylic-painting-carousel-3.png",
        alt: "Acrylic painting of two hands clasped together",
      },
    ],
  };

  const OIL_PAINTING_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "oil-painting-carousel-1.png",
        alt: "Oil painting of an artist palette with brushes and colourful paint",
      },
      {
        src: "oil-painting-carousel-2.png",
        alt: "Collection of paintbrushes in a paint-splattered mug on an artist workbench",
      },
    ],
  };

  const JUNIOR_FINE_ART_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "junior-fine-art-carousel-1.png",
        alt: "Folk art illustration of children learning in a classroom with their teacher",
      },
      {
        src: "junior-fine-art-carousel-2.png",
        alt: "Colourful drawing of children riding on a decorated yellow school bus",
      },
      {
        src: "junior-fine-art-carousel-3.png",
        alt: "Painting of joyful children celebrating together at a classroom desk",
      },
    ],
  };

  const PASTEL_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "pastel-carousel-1.png",
        alt: "Pastel painting of a woman seated at a café table in bold, expressive colour",
      },
      {
        src: "pastel-carousel-2.png",
        alt: "Rows of professional Gallery oil pastels arranged by colour in a studio set",
      },
      {
        src: "pastel-carousel-3.png",
        alt: "Top view of colourful soft pastel sticks arranged in vibrant rows",
      },
    ],
  };

  const WATERCOLOUR_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "watercolour-carousel-1.png",
        alt: "Watercolour still life of ceramic vases with dried foliage in warm earthy tones",
      },
      {
        src: "watercolour-carousel-2.png",
        alt: "Watercolour landscape of rustic cottages among green trees and meadow flowers",
      },
      {
        src: "watercolour-carousel-3.png",
        alt: "Watercolour painting of three orange pumpkins with soft highlights and shadows",
      },
    ],
  };

  const MADHUBANI_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "madhubani-carousel-1.png",
        alt: "Madhubani folk painting of a peacock with an ornate fanned tail surrounded by birds and flowers",
      },
      {
        src: "madhubani-carousel-2.png",
        alt: "Madhubani tree of life painting with birds, animals, and traditional figures beneath a decorated border",
      },
      {
        src: "madhubani-carousel-3.png",
        alt: "Madhubani folk art of a stylised fish with lotus motifs and geometric border patterns",
      },
    ],
  };

  const PATTACHITRA_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "pattachitra-carousel-1.png",
        alt: "Pattachitra painting of Krishna and Radha seated beneath a canopy with lotus pond and animals",
      },
      {
        src: "pattachitra-carousel-2.png",
        alt: "Pattachitra portrait of a woman in traditional dress playing a veena against a floral background",
      },
      {
        src: "pattachitra-carousel-3.png",
        alt: "Pattachitra painting of a classical dancer in ornate costume framed by a decorative border",
      },
    ],
  };

  const GOND_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "gond-carousel-1.png",
        alt: "Gond folk painting of colourful patterned birds gathered beneath a decorative tree",
      },
      {
        src: "gond-carousel-2.png",
        alt: "Gond art of a patterned cow and calf with a stylised tree growing from the mother’s back",
      },
      {
        src: "gond-carousel-3.png",
        alt: "Gond painting of deer beneath a flowering tree with intricate dot and line patterns",
      },
    ],
  };

  const KALAMKARI_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "kalamkari-carousel-1.png",
        alt: "Kalamkari folk textile pattern of decorated cows on a deep red background",
      },
      {
        src: "kalamkari-carousel-2.png",
        alt: "Kalamkari painting of Krishna playing the flute to cows beneath stylised trees",
      },
      {
        src: "kalamkari-carousel-3.png",
        alt: "Kalamkari illustration of two traditional figures in ornate dress and jewellery",
      },
    ],
  };

  const MURAL_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "mural-carousel-1.png",
        alt: "Kerala mural painting of Radha and Krishna with flute and lotus amid stylised clouds",
      },
      {
        src: "mural-carousel-2.png",
        alt: "Traditional mural of Krishna playing the flute surrounded by cows and a peacock",
      },
      {
        src: "mural-carousel-3.png",
        alt: "Kerala mural of young Ganesha and Murugan seated together on a warm golden background",
      },
    ],
  };

  const CHERIYAL_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "cheriyal-carousel-1.png",
        alt: "Cheriyal scroll painting of women grinding grain in a vibrant rural village scene",
      },
      {
        src: "cheriyal-carousel-2.png",
        alt: "Cheriyal folk art of women at a stone grinder beside a well and village house",
      },
      {
        src: "cheriyal-carousel-3.png",
        alt: "Cheriyal scroll panel of a woman offering to a musician seated on a decorated bull",
      },
    ],
  };

  const LIPPAN_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "lippan-carousel-1.png",
        alt: "Collection of colourful Lippan mud-and-mirror panels in white square frames",
      },
      {
        src: "lippan-carousel-2.png",
        alt: "White Lippan relief work with mirror-inlaid half-mandala and geometric border",
      },
      {
        src: "lippan-carousel-3.png?v=20260622",
        alt: "Terracotta Lippan mural with central mandala, peacocks, and mirror embellishments",
      },
    ],
  };

  const POSTER_COLOR_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "poster-color-carousel-1.png",
        alt: "Vibrant poster colour painting of floral and organic motifs in bold outlined columns",
      },
      {
        src: "poster-color-carousel-2.png",
        alt: "Abstract poster colour study of colourful concentric circles on a bright yellow ground",
      },
      {
        src: "poster-color-carousel-3.png",
        alt: "Open jars of vivid poster paints arranged in blue, green, orange, red, and purple",
      },
    ],
  };

  const TANJORE_SHOWCASE = {
    fit: "cover",
    images: [
      {
        src: "tanjore-carousel-1.png",
        alt: "Tanjore painting of Lord Ganesha writing, with gold foil work and stone embellishments",
      },
      {
        src: "tanjore-carousel-2.png",
        alt: "Tanjore painting of Goddess Annapurna seated with ladle and bowl in ornate gold relief",
      },
      {
        src: "tanjore-carousel-3.png",
        alt: "Tanjore panels of decorated elephants and a cow with calf in gold relief frames",
      },
    ],
  };

  const FREE_HAND_DRAWING_SHOWCASE = {
    fit: "contain",
    images: [
      {
        src: "free-hand-drawing-carousel-1.png",
        alt: "Pencil sketch of a hand holding a pencil ready to draw",
      },
      {
        src: "free-hand-drawing-carousel-2.png",
        alt: "Pencil drawing of a hand sketching fluttering pages in an open book",
      },
      {
        src: "free-hand-drawing-carousel-3.png",
        alt: "Pencil study of a hand drawing a star on paper",
      },
    ],
  };

  const COURSE_SHOWCASE = {
    "graphite-charcoal-basics": GRAPHITE_CHARCOAL_SHOWCASE,
    "graphite-charcoal-intermediate": GRAPHITE_CHARCOAL_SHOWCASE,
    "graphite-charcoal-advanced": GRAPHITE_CHARCOAL_SHOWCASE,
    "acrylic-basics": ACRYLIC_PAINTING_SHOWCASE,
    "acrylic-intermediate": ACRYLIC_PAINTING_SHOWCASE,
    "acrylic-advanced": ACRYLIC_PAINTING_SHOWCASE,
    "oil-basics": OIL_PAINTING_SHOWCASE,
    "oil-intermediate": OIL_PAINTING_SHOWCASE,
    "oil-advanced": OIL_PAINTING_SHOWCASE,
    "junior-fine-art-level-1": JUNIOR_FINE_ART_SHOWCASE,
    "junior-fine-art-level-2": JUNIOR_FINE_ART_SHOWCASE,
    "junior-fine-art-level-3": JUNIOR_FINE_ART_SHOWCASE,
    "pastel-basics": PASTEL_SHOWCASE,
    "pastel-intermediate": PASTEL_SHOWCASE,
    "pastel-advanced": PASTEL_SHOWCASE,
    "watercolour-basics": WATERCOLOUR_SHOWCASE,
    "watercolour-intermediate": WATERCOLOUR_SHOWCASE,
    "watercolour-advanced": WATERCOLOUR_SHOWCASE,
    "folk-madhubani": MADHUBANI_SHOWCASE,
    "folk-pattachitra": PATTACHITRA_SHOWCASE,
    "folk-gond": GOND_SHOWCASE,
    "folk-kalamkari": KALAMKARI_SHOWCASE,
    "folk-mural": MURAL_SHOWCASE,
    "folk-cheriyal": CHERIYAL_SHOWCASE,
    "folk-lippan": LIPPAN_SHOWCASE,
    "poster-gouache-techniques": POSTER_COLOR_SHOWCASE,
    "tanjore-painting": TANJORE_SHOWCASE,
    "free-hand-drawing": FREE_HAND_DRAWING_SHOWCASE,
  };

  const getParam = (key) => new URLSearchParams(window.location.search).get(key);

  const getCategory = (id) => catalog.categories.find((c) => c.id === id);

  const getCourse = (id) => catalog.courses.find((c) => c.id === id);

  const getCoursesByCategory = (categoryId) =>
    catalog.courses.filter((c) => c.categoryId === categoryId);

  const setText = (el, text) => {
    if (el) {
      el.textContent = text;
    }
  };

  const courseGoIcon = `
    <span class="category-course-go" aria-hidden="true">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5.5" stroke="currentColor" stroke-width="1.2"/>
        <path d="M10.25 8.25 L14.75 12 L10.25 15.75" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>`;

  const getCourseIconMarkup = (courseId) => {
    if (typeof window.getCourseIcon === "function") {
      return window.getCourseIcon(courseId);
    }
    return "";
  };

  const renderShowcaseCarousel = (course, showcase) => {
    const root = document.getElementById("course-detail-root");
    const visual = document.getElementById("course-detail-visual");
    const carousel = document.getElementById("course-detail-carousel");
    const background = document.getElementById("course-detail-bg");

    if (!root || !visual || !carousel || !showcase || !showcase.images || !showcase.images.length) {
      return;
    }

    root.classList.add("course-detail-page--showcase");
    root.classList.add(
      showcase.fit === "cover" ? "course-detail-page--showcase-cover" : "course-detail-page--showcase-contain"
    );

    if (background) {
      background.hidden = true;
    }

    visual.removeAttribute("hidden");
    carousel.removeAttribute("aria-hidden");
    carousel.setAttribute("aria-label", `${course.name} artwork showcase`);

    const banners = showcase.images
      .map(
        (image, index) =>
          `<img src="../assets/${image.src}" alt="${image.alt}" class="hero-banner${index === 0 ? " is-active" : ""}" width="640" height="800" decoding="async" />`
      )
      .join("");

    const dots = showcase.images
      .map(
        (_, index) =>
          `<button class="carousel-dot${index === 0 ? " is-active" : ""}" type="button" aria-label="Show image ${index + 1}"></button>`
      )
      .join("");

    carousel.classList.add("hero-carousel--slide");
    carousel.innerHTML = `${banners}<div class="carousel-dots" aria-label="Choose artwork">${dots}</div>`;

    initCourseDetailCarousel(carousel);
  };

  const initCourseDetailCarousel = (carousel) => {
    const carouselImages = Array.from(carousel.querySelectorAll(".hero-banner"));
    const carouselDots = Array.from(carousel.querySelectorAll(".carousel-dot"));
    const slideDuration = 700;

    if (carouselImages.length < 2) {
      return;
    }

    let activeSlide = 0;
    let carouselTimer;
    let isAnimating = false;

    const showSlide = (index) => {
      const nextIndex = (index + carouselImages.length) % carouselImages.length;

      if (nextIndex === activeSlide || isAnimating) {
        return;
      }

      isAnimating = true;

      const current = carouselImages[activeSlide];
      const next = carouselImages[nextIndex];

      current.classList.remove("is-active");
      current.classList.add("is-leaving");
      next.classList.add("is-active");

      carouselDots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === nextIndex);
      });

      window.setTimeout(() => {
        current.classList.remove("is-leaving");
        isAnimating = false;
      }, slideDuration);

      activeSlide = nextIndex;
    };

    const startCarousel = () => {
      window.clearInterval(carouselTimer);
      carouselTimer = window.setInterval(() => {
        showSlide(activeSlide + 1);
      }, 4200);
    };

    carouselDots.forEach((dot, dotIndex) => {
      dot.addEventListener("click", () => {
        showSlide(dotIndex);
        startCarousel();
      });
    });

    startCarousel();
  };

  const renderCourseRow = (course) => `
    <a class="category-course-row" href="detail.html?id=${course.id}">
      <span class="category-course-seal category-course-seal--icon" aria-hidden="true">
        ${getCourseIconMarkup(course.id)}
      </span>
      <span class="category-course-name">${course.name}</span>
      ${courseGoIcon}
    </a>`;

  const renderCourseGrid = (courses) => `
    <ul class="category-course-list category-course-list--grid">
      ${courses.map((course) => `<li>${renderCourseRow(course)}</li>`).join("")}
    </ul>`;

  const renderBreadcrumb = (container, items) => {
    if (!container) {
      return;
    }

    container.innerHTML = items
      .map((item, index) => {
        const isLast = index === items.length - 1;
        if (isLast || !item.href) {
          return `<span class="course-crumb${isLast ? " is-current" : ""}"${isLast ? ' aria-current="page"' : ""}>${item.label}</span>`;
        }
        return `<a class="course-crumb" href="${item.href}">${item.label}</a>`;
      })
      .join('<span class="course-crumb-sep" aria-hidden="true">/</span>');
  };

  const renderCategoryPage = () => {
    const categoryId = getParam("id");
    const category = getCategory(categoryId);
    const root = document.getElementById("course-category-root");

    if (!category || !root) {
      if (root) {
        root.innerHTML =
          '<p class="course-empty">Course catalogue entry not found. <a href="../courses.html">Return to course catalogue</a>.</p>';
      }
      return;
    }

    document.title = `${category.name} | Course Catalogue`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", category.summary);
    }

    setText(document.getElementById("category-title"), category.name);
    setText(document.getElementById("category-summary"), category.summary);
    setText(document.getElementById("category-tagline"), category.tagline || "");

    const shell = document.getElementById("category-shell");
    if (shell) {
      shell.dataset.category = categoryId;
    }

    const illustration = document.getElementById("category-illustration");
    if (illustration && category.illustration) {
      illustration.src = `../assets/${category.illustration}`;
      illustration.alt = `${category.name} course catalogue illustration`;
      illustration.classList.toggle("category-hero-art--mono", Boolean(category.illustrationMono));
    }

    renderBreadcrumb(document.getElementById("course-breadcrumb"), [
      { label: "Course Catalogue", href: "../courses.html" },
      { label: category.name },
    ]);

    const courses = getCoursesByCategory(categoryId);
    const list = document.getElementById("category-course-list");

    if (list) {
      list.innerHTML = renderCourseGrid(courses);
    }
  };

  const renderDetailPage = () => {
    const courseId = getParam("id");
    const course = getCourse(courseId);
    const root = document.getElementById("course-detail-root");

    if (!course || !root) {
      if (root) {
        root.innerHTML =
          '<p class="course-empty">Course not found. <a href="../courses.html">Return to courses</a>.</p>';
      }
      return;
    }

    const category = getCategory(course.categoryId);
    const categoryName = category ? category.name : "Course Catalogue";

    document.title = `${course.name} | FRACTALs-FOLKs & ARTs`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", course.description);
    }

    const panel = document.getElementById("course-detail-panel");
    if (panel) {
      panel.dataset.category = course.categoryId;
    }

    setText(document.getElementById("detail-title"), course.name);
    setText(document.getElementById("detail-age"), course.ageGroup);
    setText(document.getElementById("detail-duration"), course.duration);
    setText(document.getElementById("detail-description"), course.description);

    const categoryLink = document.getElementById("detail-category-link");
    if (categoryLink) {
      categoryLink.textContent = "Course Catalogue";
      categoryLink.href = `category.html?id=${course.categoryId}`;
      categoryLink.setAttribute("aria-label", `Course Catalogue: ${categoryName}`);
    }

    const backLink = document.getElementById("detail-back-link");
    if (backLink) {
      backLink.href = `category.html?id=${course.categoryId}`;
      backLink.textContent = "Back to Course Catalogue";
    }

    const backgrounds = DETAIL_BACKGROUNDS[course.categoryId] || DETAIL_BACKGROUNDS["fundamental-fine-art"];
    const bgColor = document.getElementById("detail-bg-color");
    const bgSketch = document.getElementById("detail-bg-sketch");
    const showcase = COURSE_SHOWCASE[course.id];

    if (showcase) {
      renderShowcaseCarousel(course, showcase);
    } else if (bgColor && backgrounds.color) {
      bgColor.src = `../assets/${backgrounds.color}`;
    }

    if (!showcase && bgSketch && backgrounds.sketch) {
      bgSketch.src = `../assets/${backgrounds.sketch}`;
    }

    renderBreadcrumb(document.getElementById("course-breadcrumb"), [
      { label: "Course Catalogue", href: "../courses.html" },
      { label: categoryName, href: `category.html?id=${course.categoryId}` },
      { label: course.name },
    ]);
  };

  const HUB_CARD_CONFIG = {
    "fundamental-fine-art": {
      className: "fundamental",
      image: "category-fundamental-sketch.png",
      mono: true,
    },
    "western-art": {
      className: "western",
      image: "hero-carousel-oil-still-life.png",
    },
    "cultural-art": {
      className: "cultural",
      image: "hero-carousel-folk-madhubani-warli.png",
    },
    "traditional-art": {
      className: "traditional",
      image: "category-traditional-tanjore.png",
    },
  };

  const hubGoIcon = `
    <span class="course-hub-go" aria-hidden="true">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5.5" stroke="currentColor" stroke-width="1.2"/>
        <path d="M10.25 8.25 L14.75 12 L10.25 15.75" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>`;

  const renderHubCategoryCard = (category) => {
    const config = HUB_CARD_CONFIG[category.id] || {
      className: category.id,
      image: category.illustration,
    };
    const monoClass = config.mono ? " course-hub-card-bg--mono" : "";

    return `
      <a class="course-hub-card course-hub-card--${config.className}" href="courses/category.html?id=${category.id}">
        <span class="course-hub-card-bg${monoClass}" style="background-image: url('assets/${config.image}')"></span>
        <span class="course-hub-content">
          <span class="course-hub-name">${category.name}</span>
          <span class="course-hub-desc">${category.summary}</span>
        </span>
        ${hubGoIcon}
      </a>`;
  };

  const renderHubPage = () => {
    const root = document.getElementById("course-hub-root");
    if (!root) {
      return;
    }

    root.innerHTML = catalog.categories.map(renderHubCategoryCard).join("");
  };

  const page = document.body.dataset.coursePage;
  if (page === "hub") {
    renderHubPage();
  } else if (page === "category") {
    renderCategoryPage();
  } else if (page === "detail") {
    renderDetailPage();
  }
})();
