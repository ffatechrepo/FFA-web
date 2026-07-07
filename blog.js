(function () {
  "use strict";

  const site = window.BLOG_SITE;
  if (!site) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const page = document.body.dataset.blogPage;

  const getPillarBySlug = (slug) => site.pillars.find((pillar) => pillar.slug === slug);

  const findPost = (slug) => {
    for (const pillar of site.pillars) {
      const post = pillar.posts.find((entry) => entry.slug === slug);
      if (post) {
        return { pillar, post };
      }
    }
    return null;
  };

  const assetPrefix = page === "hub" ? "assets/" : "../assets/";
  const blogPrefix = page === "hub" ? "blog/" : "./";
  const rootPrefix = page === "hub" ? "" : "../";

  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const badgeIcons = {
    fundamental:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><circle cx="8.5" cy="10" r="1.2" fill="currentColor"/><circle cx="12" cy="8" r="1.2" fill="currentColor"/><circle cx="15.5" cy="11" r="1.2" fill="currentColor"/></svg>',
    western:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20 L16 4"/><path d="M16 4 L20 4 L20 8"/></svg>',
    cultural:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4 C9 8 7 11 7 14 C7 17 9 19 12 19 C15 19 17 17 17 14 C17 11 15 8 12 4 Z"/></svg>',
    traditional:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3 L14 9 L20 9 L15.5 13 L17 19 L12 15.5 L7 19 L8.5 13 L4 9 L10 9 Z"/></svg>',
  };

  const renderHubCard = (pillar) => `
      <article class="blog-category-card blog-category-card--${pillar.theme}">
        <div class="blog-category-card-visual">
          <img src="${assetPrefix}${pillar.image}" alt="" width="156" height="156" loading="lazy" />
          <span class="blog-category-card-badge" aria-hidden="true">${badgeIcons[pillar.theme] || ""}</span>
        </div>
        <div class="blog-category-card-body">
          <h4 class="blog-category-card-title">${escapeHtml(pillar.categoryName)}</h4>
          <p class="blog-category-card-desc">${escapeHtml(pillar.cardDescription)}</p>
          <a class="blog-category-card-cta" href="${blogPrefix}pillar.html?slug=${pillar.slug}">
            Explore <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>`;

  const renderHub = () => {
    const grid = document.getElementById("blog-categories-grid");
    if (!grid) {
      return;
    }

    grid.innerHTML = site.pillars.map(renderHubCard).join("");
  };

  const homeCrumbIcon =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 10.5 L12 3 L21 10.5"/><path d="M5 9.5 V20 H19 V9.5"/><path d="M9 20 V14 H15 V20"/></svg>';

  const getCourseById = (courseId) => {
    const catalog = window.COURSE_CATALOG;
    if (!catalog || !courseId) {
      return null;
    }
    return catalog.courses.find((course) => course.id === courseId) || null;
  };

  const shortenText = (text, max = 108) => {
    if (!text) {
      return "";
    }

    const trimmed = String(text).trim();
    const sentence = trimmed.match(/^[^.!?]+[.!?]?/)?.[0] || trimmed;

    if (sentence.length <= max) {
      return sentence;
    }

    return `${sentence.slice(0, max - 1).trim()}…`;
  };

  const highlightIcons = {
    courses:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 6.5 H20"/><path d="M4 12 H20"/><path d="M4 17.5 H14"/></svg>',
    levels:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 18 L10 8 L14 13 L20 5"/><path d="M4 20 H20"/></svg>',
    pace:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8 V12 L15 14"/></svg>',
    certificate:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="4" width="14" height="11" rx="1.5"/><path d="M8 19 L12 16 L16 19"/></svg>',
  };

  const folkCourseLevels = {
    "folk-madhubani": "beginner",
    "folk-gond": "beginner",
    "folk-lippan": "beginner",
    "folk-pattachitra": "intermediate",
    "folk-kalamkari": "intermediate",
    "folk-cheriyal": "intermediate",
    "folk-mural": "advanced",
  };

  const getCourseLevel = (courseId) => {
    if (folkCourseLevels[courseId]) {
      return folkCourseLevels[courseId];
    }
    if (/basics|level-1|poster-gouache/.test(courseId)) {
      return "beginner";
    }
    if (/advanced|level-3/.test(courseId)) {
      return "advanced";
    }
    if (/intermediate|level-2|colour-pencil|free-hand/.test(courseId)) {
      return "intermediate";
    }
    return "beginner";
  };

  const levelLabels = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
  };

  const renderHighlightIcon = (item) => {
    if (item.icon) {
      return `<img src="${assetPrefix}${item.icon}" alt="" width="40" height="40" class="blog-pillar-highlight-img" loading="lazy" />`;
    }
    return highlightIcons[item.key] || "";
  };

  const renderExploreCard = (post) => {
    const course = getCourseById(post.courseId);
    const description = course ? shortenText(course.description) : "";
    const icon =
      typeof window.getCourseIcon === "function" ? window.getCourseIcon(post.courseId, assetPrefix) : "";

    return `
      <a class="blog-explore-card" href="${blogPrefix}post.html?slug=${post.slug}">
        <span class="blog-explore-icon" aria-hidden="true">${icon}</span>
        <div class="blog-explore-copy">
          <h4 class="blog-explore-title">${escapeHtml(post.title)}</h4>
          <p class="blog-explore-desc">${escapeHtml(description)}</p>
        </div>
        <span class="blog-explore-arrow" aria-hidden="true">→</span>
      </a>`;
  };

  const renderDetailedCourseCard = (post, pillar) => {
    const course = getCourseById(post.courseId);
    const description = course ? shortenText(course.description, 118) : "";
    const level = getCourseLevel(post.courseId);
    const icon =
      typeof window.getCourseIcon === "function" ? window.getCourseIcon(post.courseId, assetPrefix) : "";
    const showLevels = pillar?.showCourseLevels !== false;
    const titleNearIcon = pillar?.theme === "cultural";
    const levelMarkup = showLevels
      ? `<span class="blog-course-card-level blog-course-card-level--${level}">${levelLabels[level]}</span>`
      : "";
    const titleMarkup = `<h4 class="blog-course-card-title${titleNearIcon ? " blog-course-card-title--with-icon" : ""}">${escapeHtml(post.title)}</h4>`;

    return `
      <a class="blog-course-card" href="${blogPrefix}post.html?slug=${post.slug}">
        <div class="blog-course-card-top">
          <span class="blog-course-card-icon" aria-hidden="true">${icon}</span>
          ${levelMarkup}
          ${titleNearIcon ? titleMarkup : ""}
        </div>
        ${titleNearIcon ? "" : titleMarkup}
        <p class="blog-course-card-desc">${escapeHtml(description)}</p>
        <span class="blog-course-card-more">Read more <span aria-hidden="true">→</span></span>
      </a>`;
  };

  const renderBreadcrumb = (items) =>
    items
      .map((item, index) => {
        const isLast = index === items.length - 1;
        const sep =
          index === 0
            ? ""
            : '<span class="blog-crumb-sep" aria-hidden="true">/</span>';

        if (item.home) {
          return `${sep}<a class="blog-crumb blog-crumb-home" href="${item.href}" aria-label="Home">${homeCrumbIcon}</a>`;
        }

        if (isLast || !item.href) {
          return `${sep}<span class="blog-crumb is-current" aria-current="page">${escapeHtml(item.label)}</span>`;
        }

        return `${sep}<a class="blog-crumb" href="${item.href}">${escapeHtml(item.label)}</a>`;
      })
      .join("");

  const renderPillar = () => {
    const root = document.getElementById("blog-pillar-root");
    const slug = params.get("slug");
    const pillar = getPillarBySlug(slug);

    if (!root) {
      return;
    }

    if (!pillar) {
      root.innerHTML =
        '<div class="container"><p class="blog-empty-inline">Category not found. <a href="../blog.html">Back to blog</a></p></div>';
      return;
    }

    document.title = `${pillar.categoryName} | Blog | FRACTALs-FOLKs & ARTs`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", pillar.cardDescription);
    }

    root.classList.add(`blog-pillar-page--${pillar.theme}`);

    const breadcrumb = document.getElementById("blog-breadcrumb");
    if (breadcrumb) {
      breadcrumb.innerHTML = renderBreadcrumb([
        { home: true, href: `${rootPrefix}index.html` },
        { label: "Blog", href: `${rootPrefix}blog.html` },
        { label: pillar.categoryName },
      ]);
    }

    const heroImage = document.getElementById("blog-pillar-image");
    if (heroImage) {
      heroImage.src = `${assetPrefix}${pillar.image}`;
      heroImage.alt = `${pillar.categoryName} blog`;
    }

    const decorImage = document.getElementById("blog-pillar-decor");
    if (decorImage && pillar.heroDecor) {
      decorImage.src = `${assetPrefix}${pillar.heroDecor}`;
      decorImage.alt = "";
    }

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = text;
      }
    };

    setText("blog-pillar-title", pillar.categoryName);
    setText("blog-pillar-lead", pillar.cardDescription);

    const highlights = document.getElementById("blog-pillar-highlights");
    if (highlights) {
      const items = Array.isArray(pillar.heroHighlights) ? pillar.heroHighlights : [];

      if (items.length) {
        const visiblePosts = pillar.posts.filter((post) => !post.optional);
        highlights.hidden = false;
        highlights.innerHTML = items
          .map((item) => {
            const label =
              item.key === "courses"
                ? `${visiblePosts.length} Course${visiblePosts.length === 1 ? "" : "s"}`
                : item.key === "traditions"
                  ? `${visiblePosts.length} Folk Tradition${visiblePosts.length === 1 ? "" : "s"}`
                  : item.label;
            return `
              <li class="blog-pillar-highlight">
                <span class="blog-pillar-highlight-icon${item.icon ? " blog-pillar-highlight-icon--image" : ""}">${renderHighlightIcon(item)}</span>
                <span class="blog-pillar-highlight-label">${escapeHtml(label)}</span>
              </li>`;
          })
          .join("");
      } else {
        highlights.hidden = true;
        highlights.innerHTML = "";
      }
    }

    const hubArticle = pillar.hubArticle || {
      title: pillar.categoryName,
      excerpt: pillar.cardDescription,
      image: pillar.image,
      paragraphs: [],
    };

    const featuredImage = document.getElementById("blog-featured-image");
    if (featuredImage) {
      featuredImage.src = `${assetPrefix}${hubArticle.image || pillar.image}`;
      featuredImage.alt = hubArticle.title || pillar.categoryName;
    }

    setText("blog-featured-title", hubArticle.title || pillar.categoryName);
    setText("blog-featured-excerpt", hubArticle.excerpt || pillar.cardDescription);

    const featuredLink = document.getElementById("blog-featured-link");
    if (featuredLink) {
      featuredLink.href = `${blogPrefix}hub.html?slug=${pillar.slug}`;
    }

    const featuredDecor = document.getElementById("blog-featured-decor");
    const featuredIconWrap = document.getElementById("blog-featured-icon");
    const featuredCard = document.getElementById("blog-featured-card");
    if (featuredCard && featuredDecor && featuredIconWrap) {
      if (pillar.featuredDecor) {
        featuredDecor.src = `${assetPrefix}${pillar.featuredDecor}`;
        featuredIconWrap.hidden = false;
        featuredCard.classList.add("blog-featured-card--with-decor");
      } else {
        featuredDecor.removeAttribute("src");
        featuredIconWrap.hidden = true;
        featuredCard.classList.remove("blog-featured-card--with-decor");
      }
    }

    const exploreTitle = document.getElementById("blog-explore-title");
    if (exploreTitle) {
      exploreTitle.textContent = pillar.exploreHeading || "Explore courses";
    }

    const exploreSubtitle = document.getElementById("blog-explore-subtitle");
    if (exploreSubtitle) {
      if (pillar.exploreSubtitle) {
        exploreSubtitle.hidden = false;
        exploreSubtitle.textContent = pillar.exploreSubtitle;
      } else {
        exploreSubtitle.hidden = true;
        exploreSubtitle.textContent = "";
      }
    }

    const postList = document.getElementById("blog-pillar-posts");
    if (postList) {
      const renderCard =
        pillar.courseCardStyle === "detailed"
          ? (post) => renderDetailedCourseCard(post, pillar)
          : renderExploreCard;
      postList.classList.toggle("blog-explore-grid--detailed", pillar.courseCardStyle === "detailed");
      postList.innerHTML = pillar.posts
        .filter((post) => !post.optional)
        .map(renderCard)
        .join("");
    }
    if (pillar.slug === "tanjore-painting-classical-gold-art") {
      postList.style.display = "flex";
      postList.style.justifyContent = "center";
  }

    const courseLink = document.getElementById("blog-pillar-course-link");
    if (courseLink) {
      courseLink.href = `${rootPrefix}courses/category.html?id=${pillar.id}`;
      courseLink.innerHTML = `Explore ${escapeHtml(pillar.categoryName)} courses <span class="blog-pillar-course-btn-arrow" aria-hidden="true">→</span>`;
    }
  };

  const renderHubArticle = () => {
    const root = document.getElementById("blog-hub-article-root");
    const slug = params.get("slug");
    const pillar = getPillarBySlug(slug);

    if (!root) {
      return;
    }

    if (!pillar) {
      root.innerHTML =
        '<div class="container"><p class="blog-empty-inline">Article not found. <a href="../blog.html">Back to blog</a></p></div>';
      return;
    }

    const hubArticle = pillar.hubArticle || {
      title: pillar.categoryName,
      excerpt: pillar.cardDescription,
      image: pillar.image,
      paragraphs: [],
    };

    document.title = `${hubArticle.title} | Blog | FRACTALs-FOLKs & ARTs`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", hubArticle.excerpt || pillar.cardDescription);
    }

    root.classList.add(`blog-pillar-page--${pillar.theme}`);

    const breadcrumb = document.getElementById("blog-breadcrumb");
    if (breadcrumb) {
      breadcrumb.innerHTML = renderBreadcrumb([
        { home: true, href: `${rootPrefix}index.html` },
        { label: "Blog", href: `${rootPrefix}blog.html` },
        { label: pillar.categoryName, href: `${blogPrefix}pillar.html?slug=${pillar.slug}` },
        { label: hubArticle.title },
      ]);
    }

    const heroImage = document.getElementById("blog-hub-hero-image");
    if (heroImage) {
      heroImage.src = `${assetPrefix}${hubArticle.articleImage || hubArticle.image || pillar.image}`;
      heroImage.alt = hubArticle.title;
    }

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = text;
      }
    };

    setText("blog-hub-article-title", hubArticle.title);

    const body = document.getElementById("blog-hub-article-body");
    if (body) {
      const paragraphs = Array.isArray(hubArticle.paragraphs)
        ? hubArticle.paragraphs.filter(Boolean)
        : [];

      if (paragraphs.length) {
        body.innerHTML = paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
        body.classList.remove("blog-hub-article-body--empty");
      } else {
        body.innerHTML =
          "<p class=\"blog-hub-article-placeholder\">Full article coming soon. Explore individual courses below while we prepare this guide.</p>";
        body.classList.add("blog-hub-article-body--empty");
      }
    }

    const pillarLink = document.getElementById("blog-hub-pillar-link");
    if (pillarLink) {
      pillarLink.href = `${blogPrefix}pillar.html?slug=${pillar.slug}`;
      pillarLink.textContent = `Back to ${pillar.categoryName}`;
    }

    const courseLink = document.getElementById("blog-hub-course-link");
    if (courseLink) {
      courseLink.href = `${rootPrefix}courses/category.html?id=${pillar.id}`;
      courseLink.textContent = `View ${pillar.categoryName} courses`;
    }
  };

  const renderPost = () => {
    const root = document.getElementById("blog-post-root");
    const slug = params.get("slug");
    const match = findPost(slug);

    if (!root) {
      return;
    }

    if (!match) {
      root.innerHTML =
        '<div class="container"><p class="blog-empty-inline">Article not found. <a href="../blog.html">Back to blog</a></p></div>';
      return;
    }

    const { pillar, post } = match;

    document.title = `${post.title} | Blog | FRACTALs-FOLKs & ARTs`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", post.title);
    }

    root.classList.add(`blog-post-page--${pillar.theme}`);

    const breadcrumb = document.getElementById("blog-breadcrumb");
    if (breadcrumb) {
      breadcrumb.innerHTML = `
        <a class="blog-crumb" href="../blog.html">Blog</a>
        <span class="blog-crumb-sep" aria-hidden="true">/</span>
        <a class="blog-crumb" href="${blogPrefix}pillar.html?slug=${pillar.slug}">${escapeHtml(pillar.categoryName)}</a>
        <span class="blog-crumb-sep" aria-hidden="true">/</span>
        <span class="blog-crumb is-current" aria-current="page">${escapeHtml(post.title)}</span>`;
    }

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = text;
      }
    };

    setText("blog-post-title", post.title);

    const categoryLink = document.getElementById("blog-post-category-link");
    if (categoryLink) {
      categoryLink.href = `${blogPrefix}pillar.html?slug=${pillar.slug}`;
      categoryLink.textContent = `Back to ${pillar.categoryName}`;
    }

    const courseLink = document.getElementById("blog-post-course-link");
    if (courseLink) {
      courseLink.href = `${rootPrefix}courses/detail.html?id=${post.courseId}`;
    }

    const intro = document.getElementById("blog-post-intro");
    if (intro) {
      intro.innerHTML = "<p>Full article coming soon.</p>";
    }
  };

  if (page === "hub") {
    renderHub();
  } else if (page === "pillar") {
    renderPillar();
  } else if (page === "hub-article") {
    renderHubArticle();
  } else if (page === "post") {
    renderPost();
  }
})();
