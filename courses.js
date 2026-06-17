(function () {
  "use strict";

  const catalog = window.COURSE_CATALOG;
  if (!catalog) {
    return;
  }

  const GRAPHITE_CHARCOAL_BACKGROUNDS = {
    color: "detail-graphite-charcoal-leopard.png",
    sketch: "detail-graphite-charcoal-coffee.png",
  };

  const COURSE_DETAIL_BACKGROUNDS = {
    "graphite-charcoal-basics": GRAPHITE_CHARCOAL_BACKGROUNDS,
    "graphite-charcoal-intermediate": GRAPHITE_CHARCOAL_BACKGROUNDS,
    "graphite-charcoal-advanced": GRAPHITE_CHARCOAL_BACKGROUNDS,
  };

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

    const isGraphiteCharcoal = course.id.startsWith("graphite-charcoal-");
    if (isGraphiteCharcoal) {
      root.classList.add("course-detail-page--graphite-charcoal");
    }

    const backgrounds =
      COURSE_DETAIL_BACKGROUNDS[course.id] ||
      DETAIL_BACKGROUNDS[course.categoryId] ||
      DETAIL_BACKGROUNDS["fundamental-fine-art"];
    const bgColor = document.getElementById("detail-bg-color");
    const bgSketch = document.getElementById("detail-bg-sketch");
    if (bgColor && backgrounds.color) {
      bgColor.src = `../assets/${backgrounds.color}`;
    }
    if (bgSketch && backgrounds.sketch) {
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
