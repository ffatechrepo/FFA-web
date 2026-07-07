/* Premium monochrome line-art icons — stroke 1.4, viewBox 32×32 */
(function () {
  "use strict";

  const S = 'stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"';
  const F = (d, o) => `<path d="${d}" fill="currentColor" opacity="${o || 0.2}" />`;

  window.COURSE_ICON_IMAGES = {
    "junior-fine-art-level-1": "course-icon-junior-fine-art-level-1.png",
    "junior-fine-art-level-2": "course-icon-junior-fine-art-level-2.png",
    "junior-fine-art-level-3": "course-icon-junior-fine-art-level-3.png",
    "poster-gouache-techniques": "course-icon-poster-gouache-techniques.png",
    "graphite-charcoal-basics": "course-icon-graphite-charcoal-basics.png",
    "graphite-charcoal-intermediate": "course-icon-graphite-charcoal-intermediate.png",
    "graphite-charcoal-advanced": "course-icon-graphite-charcoal-advanced.png",
    "colour-pencil-art": "course-icon-colour-pencil-art.png",
    "free-hand-drawing": "course-icon-free-hand-drawing.png",
    "pastel-basics": "course-icon-pastel-basics.png",
    "pastel-intermediate": "course-icon-pastel-intermediate.png",
    "pastel-advanced": "course-icon-pastel-advanced.png",
    "acrylic-basics": "course-icon-acrylic-basics.png",
    "acrylic-intermediate": "course-icon-acrylic-intermediate.png",
    "acrylic-advanced": "course-icon-acrylic-advanced.png",
    "oil-basics": "course-icon-oil-basics.png",
    "oil-intermediate": "course-icon-oil-intermediate.png",
    "oil-advanced": "course-icon-oil-advanced.png",
    "watercolour-basics": "course-icon-watercolour-basics.png",
    "watercolour-intermediate": "course-icon-watercolour-intermediate.png",
    "watercolour-advanced": "course-icon-watercolour-advanced.png",
    "folk-madhubani": "madhubani-carousel-1.png",
    "folk-pattachitra": "pattachitra-carousel-1.png",
    "folk-gond": "gond-carousel-1.png",
    "folk-mural": "mural-carousel-1.png",
    "folk-kalamkari": "kalamkari-carousel-1.png",
    "folk-lippan": "lippan-carousel-1.png",
    "folk-cheriyal": "cheriyal-carousel-1.png",
    "tanjore-painting": "course-icon-tanjore-painting.png",
  };

  const courseIconImage = (file, assetPrefix) =>
    `<img src="${assetPrefix}${file}" alt="" width="42" height="42" class="course-icon-img" loading="lazy" />`;

  window.COURSE_ICONS = {
    /* Fundamental Fine Art */
    "junior-fine-art-level-1": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8 24 L16 8 L24 24 Z" ${S}/>
      <path d="M11 24 L16 14 L21 24" ${S}/>
      <path d="M10 26 L22 26" ${S}/>
      <path d="M16 20 L16 26" ${S}/>
      <path d="M21 11 L27 9" ${S}/>
      <path d="M27 9 L28 8 L29 9 L28 10 Z" fill="currentColor"/>
    </svg>`,

    "junior-fine-art-level-2": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="9" y="9" width="14" height="11" rx="1" ${S}/>
      <path d="M11 18 L14 13 L17 16 L20 12 L23 15" ${S}/>
      <path d="M13 20 L19 20" ${S}/>
      <path d="M8 24 L24 24" ${S}/>
      <path d="M16 20 L16 24" ${S}/>
      <path d="M21 10 L26 8" ${S}/>
      <path d="M26 8 L28 6" ${S}/>
      <path d="M12 20 L14 18 L16 19 L18 17 L20 18" ${S}/>
    </svg>`,

    "junior-fine-art-level-3": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="8" width="16" height="12" rx="1" ${S}/>
      <path d="M10 17 L13 12 L16 14 L19 10 L22 13 L24 11" ${S}/>
      <circle cx="14" cy="15" r="1.5" ${S}/>
      <path d="M11 19 L13 17 L15 18 L17 16 L19 17 L21 15" ${S}/>
      <path d="M8 24 L24 24" ${S}/>
      <path d="M16 20 L16 24" ${S}/>
      <path d="M20 9 L25 7" ${S}/>
      <path d="M25 7 L27 5" ${S}/>
    </svg>`,

    "poster-gouache-techniques": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="7" y="7" width="9" height="16" rx="1.5" ${S}/>
      <path d="M10 7 L13 5 L16 7" ${S}/>
      <rect x="18" y="10" width="8" height="10" rx="1" ${S}/>
      ${F("M19 12 H25 V18 H19 Z", 0.18)}
      <path d="M20 22 L27 25" ${S}/>
      <path d="M27 25 L27 20 L24 20" ${S}/>
      <path d="M9 12 C10 14 12 14 13 12" ${S}/>
    </svg>`,

    /* Graphite & Charcoal */
    "graphite-charcoal-basics": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M9 25 L20 9" ${S}/>
      <path d="M20 9 L23 6 L24 7 L21 10 Z" fill="currentColor"/>
      <rect x="20" y="14" width="3" height="12" rx="1" transform="rotate(15 21.5 20)" ${S}/>
      <path d="M21 26 L24 28 L20 28 Z" fill="currentColor" opacity="0.55"/>
      <path d="M7 26 L11 28 L9 24 Z" fill="currentColor" opacity="0.35"/>
    </svg>`,

    "graphite-charcoal-intermediate": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="13" cy="17" r="6" ${S}/>
      ${F("M9 17 A4 4 0 0 1 17 17 Z", 0.28)}
      <rect x="19" y="13" width="7" height="7" transform="rotate(8 22.5 16.5)" ${S}/>
      ${F("M21 15 L25 18 L21 21 Z", 0.22)}
      <path d="M6 26 L26 26" ${S}/>
    </svg>`,

    "graphite-charcoal-advanced": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="16" cy="15" rx="7" ry="9" ${S}/>
      <path d="M12 12 C14 10 18 10 20 12" ${S}/>
      <path d="M13 15 C14 17 18 17 19 15" ${S}/>
      <path d="M14 20 C15 21 17 21 18 20" ${S}/>
      ${F("M9 10 C11 8 21 8 23 10 V26 H9 Z", 0.32)}
      <path d="M9 10 C11 8 21 8 23 10 V26 H9 Z" ${S}/>
    </svg>`,

    "colour-pencil-art": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="7" y="10" width="3.5" height="13" rx="1.5" transform="rotate(-12 8.75 16.5)" ${S}/>
      <rect x="12" y="8" width="3.5" height="15" rx="1.5" ${S}/>
      <rect x="17" y="9" width="3.5" height="14" rx="1.5" transform="rotate(10 18.75 16)" ${S}/>
      <rect x="22" y="11" width="3.5" height="12" rx="1.5" transform="rotate(18 23.75 17)" ${S}/>
      <path d="M8 24 C12 22 20 22 24 24" ${S}/>
    </svg>`,

    "free-hand-drawing": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M7 18 C9 12 14 9 20 10 C24 11 27 15 25 19 C23 22 17 23 12 21 C9 20 7 19 7 18 Z" ${S}/>
      <path d="M20 10 C22 13 23 17 21 20" ${S}/>
      ${F("M22 20 C24 19 26 20 27 22 L25 24 C23 25 21 24 20 22 Z", 0.15)}
      <path d="M22 20 C24 19 26 20 27 22 L25 24 C23 25 21 24 20 22 Z" ${S}/>
      <path d="M6 14 C8 12 10 11 13 10" ${S} stroke-dasharray="2.5 2"/>
    </svg>`,

    /* Pastel */
    "pastel-basics": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="9" width="4" height="14" rx="2" transform="rotate(-18 10 16)" ${S}/>
      <rect x="14" y="8" width="4" height="15" rx="2" transform="rotate(0 16 15.5)" ${S}/>
      <rect x="20" y="9" width="4" height="14" rx="2" transform="rotate(16 22 16)" ${S}/>
      <path d="M7 24 C10 22 14 22 17 24" ${S}/>
    </svg>`,

    "pastel-intermediate": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="10" width="18" height="13" rx="1.5" ${S}/>
      ${F("M8 20 C11 14 15 12 20 14 C22 17 19 22 14 23 C10 23 8 21 8 20 Z", 0.2)}
      <path d="M8 20 C11 14 15 12 20 14 C22 17 19 22 14 23 C10 23 8 21 8 20 Z" ${S}/>
      <path d="M22 8 L25 6 L26 14 L23 15 Z" ${S}/>
      <path d="M25 6 C26 9 27 12 26 14" ${S}/>
    </svg>`,

    "pastel-advanced": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="7" y="7" width="18" height="16" rx="1" ${S}/>
      <path d="M9 19 L12 14 L15 17 L18 11 L21 15 L24 10" ${S}/>
      ${F("M9 21 H23 V22 H9 Z", 0.15)}
      <path d="M10 21 L22 21" ${S}/>
      <rect x="6" y="6" width="20" height="2" rx="0.5" fill="currentColor" opacity="0.25"/>
    </svg>`,

    /* Acrylic */
    "acrylic-basics": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M11 8 V18 C11 20.5 18 20.5 18 18 V8 Z" ${S}/>
      <path d="M10 8 H19 L17 5 H12 Z" ${S}/>
      <path d="M21 18 L27 22" ${S}/>
      <path d="M27 22 L27 17 L24 17" ${S}/>
      <circle cx="14.5" cy="13" r="2" ${S}/>
    </svg>`,

    "acrylic-intermediate": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M14 8 L14 22 L8 24" ${S}/>
      <rect x="14" y="9" width="12" height="10" rx="1" ${S}/>
      <path d="M16 16 L19 12 L22 15 L25 11" ${S}/>
      ${F("M16 16 L19 12 L22 15 L25 11 L25 17 L16 17 Z", 0.18)}
      <path d="M26 9 L26 7 L28 7" ${S}/>
    </svg>`,

    "acrylic-advanced": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="7" y="8" width="18" height="14" rx="1.5" ${S}/>
      <path d="M9 18 L12 14 L14 17 L17 12 L20 16 L23 11 L25 14" ${S}/>
      <path d="M20 20 L24 24 L22 24 L18 20" ${S}/>
      <path d="M18 20 L22 24" ${S}/>
      <path d="M10 20 L22 20" ${S} opacity="0.4"/>
    </svg>`,

    /* Watercolour */
    "watercolour-basics": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M20 10 C22 10 23 12 22 14 L18 22 C17 23 15 23 14 22 L10 14 C9 12 10 10 12 10 Z" ${S}/>
      <path d="M14 18 C16 20 18 20 20 18" ${S}/>
      ${F("M8 14 C10 16 11 18 10 20 C9 22 7 23 6 21 C5 19 6 16 8 14 Z", 0.22)}
      <path d="M8 14 C10 16 11 18 10 20 C9 22 7 23 6 21 C5 19 6 16 8 14 Z" ${S}/>
      <path d="M24 8 C26 10 27 13 25 15" ${S}/>
      <path d="M25 15 C27 17 28 19 26 21" ${S}/>
    </svg>`,

    "watercolour-intermediate": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="7" y="9" width="18" height="14" rx="1" ${S}/>
      <path d="M8 14 H24" ${S}/>
      <path d="M8 17 H24" ${S}/>
      <path d="M8 20 H24" ${S}/>
      ${F("M8 14 H24 V17 H8 Z", 0.12)}
      ${F("M8 17 H24 V20 H8 Z", 0.2)}
      ${F("M8 20 H24 V22 H8 Z", 0.28)}
      <path d="M22 7 L25 5 L26 10" ${S}/>
    </svg>`,

    "watercolour-advanced": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 7 C18 9 20 12 19 16 C18 20 14 24 12 22 C10 20 11 15 13 12 C14 10 15 8 16 7 Z" ${S}/>
      <path d="M16 10 L16 20" ${S}/>
      <path d="M13 14 C15 13 17 13 19 14" ${S}/>
      <path d="M12 17 C14 16 18 16 20 17" ${S}/>
      <path d="M13 20 C15 19 17 19 19 20" ${S}/>
    </svg>`,

    /* Oil */
    "oil-basics": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="11" cy="19" rx="7" ry="5" ${S}/>
      <circle cx="9" cy="17" r="1.2" fill="currentColor" opacity="0.35"/>
      <circle cx="12" cy="19" r="1.2" fill="currentColor" opacity="0.35"/>
      <circle cx="14" cy="17" r="1.2" fill="currentColor" opacity="0.35"/>
      <rect x="18" y="10" width="10" height="12" rx="1" ${S}/>
      <path d="M20 16 L24 13 L26 16 L22 18 Z" ${S}/>
    </svg>`,

    "oil-intermediate": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 8 L12 24 L7 26" ${S}/>
      <rect x="12" y="9" width="14" height="11" rx="1" ${S}/>
      <ellipse cx="19" cy="16" rx="3" ry="2" ${S}/>
      <path d="M17 18 L21 18" ${S}/>
      <path d="M16 14 L22 14" ${S}/>
      <circle cx="20" cy="13" r="1.5" ${S}/>
    </svg>`,

    "oil-advanced": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="6" width="20" height="20" rx="2" ${S}/>
      <rect x="8" y="8" width="16" height="16" rx="1" ${S}/>
      <ellipse cx="16" cy="14" rx="4" ry="5" ${S}/>
      <path d="M13 12 C14 10 18 10 19 12" ${S}/>
      <path d="M14 16 C15 17 17 17 18 16" ${S}/>
      <path d="M6 6 L8 4 M26 6 L24 4 M6 26 L8 28 M26 26 L24 28" ${S}/>
    </svg>`,

    /* Cultural Folk */
    "folk-madhubani": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6 16 C9 13 12 12 16 13 C20 14 24 13 26 16 C24 19 20 21 16 20 C12 19 8 18 6 16 Z" ${S}/>
      <path d="M8 16 H24" ${S}/>
      <path d="M16 13 V20" ${S}/>
      <path d="M10 17 C12 19 14 19 16 18 C18 19 20 19 22 17" ${S}/>
      <path d="M26 16 L29 15 L28 17 Z" fill="currentColor"/>
      <circle cx="12" cy="15" r="0.7" fill="currentColor"/>
      <circle cx="20" cy="15" r="0.7" fill="currentColor"/>
      <path d="M11 14 L13 12 M19 14 L21 12" ${S}/>
    </svg>`,

    "folk-pattachitra": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="9" y="5" width="14" height="22" rx="1" ${S}/>
      <circle cx="16" cy="12" r="4" ${S}/>
      <path d="M14 10 C15 9 17 9 18 10" ${S}/>
      <path d="M14 14 C16 15 18 14 18 14" ${S}/>
      <path d="M12 18 L20 18" ${S}/>
      <path d="M13 21 L19 21" ${S}/>
      <path d="M9 5 L9 27 M23 5 L23 27" ${S}/>
      <path d="M7 8 L9 5 M25 8 L23 5" ${S}/>
    </svg>`,

    "folk-gond": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10 21 L12 14 L16 11 L20 14 L22 21 L18 24 H14 Z" ${S}/>
      <path d="M16 11 L16 7" ${S}/>
      <path d="M14 7 C15 6 17 6 18 7" ${S}/>
      <circle cx="13" cy="16" r="0.7" fill="currentColor"/><circle cx="15" cy="14" r="0.7" fill="currentColor"/><circle cx="17" cy="14" r="0.7" fill="currentColor"/><circle cx="19" cy="16" r="0.7" fill="currentColor"/>
      <circle cx="14" cy="19" r="0.7" fill="currentColor"/><circle cx="16" cy="18" r="0.7" fill="currentColor"/><circle cx="18" cy="19" r="0.7" fill="currentColor"/>
      <circle cx="12" cy="18" r="0.6" fill="currentColor"/><circle cx="20" cy="18" r="0.6" fill="currentColor"/>
    </svg>`,

    "folk-mural": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 10 C5 10 16 6 27 10 V24 H5 Z" ${S}/>
      <path d="M8 12 C12 11 20 11 24 12" ${S}/>
      <circle cx="16" cy="17" r="3" ${S}/>
      <path d="M14 16 L16 14 L18 16 L16 19 Z" ${S}/>
      <path d="M10 22 H22" ${S}/>
      <path d="M26 20 L29 23" ${S}/>
      <rect x="27" y="18" width="3" height="6" rx="0.5" ${S}/>
    </svg>`,

    "folk-kalamkari": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="5" y="8" width="22" height="16" rx="1" ${S}/>
      <path d="M8 12 C12 10 16 10 20 12 C24 14 24 18 20 20 C16 22 12 22 8 20 C6 18 6 14 8 12 Z" ${S}/>
      <path d="M12 16 C14 14 18 14 20 16" ${S}/>
      <path d="M22 6 L26 24" ${S}/>
      <path d="M26 6 C27 8 28 10 27 12" ${S}/>
      <circle cx="14" cy="16" r="1.5" ${S}/>
    </svg>`,

    "folk-lippan": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="16" cy="16" r="9" ${S}/>
      <circle cx="16" cy="16" r="4" ${S}/>
      <circle cx="16" cy="10" r="1.2" fill="currentColor" opacity="0.5"/>
      <circle cx="12" cy="13" r="1" fill="currentColor" opacity="0.5"/>
      <circle cx="20" cy="13" r="1" fill="currentColor" opacity="0.5"/>
      <circle cx="11" cy="18" r="1" fill="currentColor" opacity="0.5"/>
      <circle cx="21" cy="18" r="1" fill="currentColor" opacity="0.5"/>
      <circle cx="16" cy="22" r="1.2" fill="currentColor" opacity="0.5"/>
      <path d="M16 7 L16 5 M16 25 L16 27 M7 16 L5 16 M25 16 L27 16" ${S}/>
    </svg>`,

    "folk-cheriyal": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="5" y="9" width="22" height="14" rx="1" ${S}/>
      <path d="M11 9 V23 M16 9 V23 M21 9 V23" ${S}/>
      <circle cx="8.5" cy="15" r="2" ${S}/>
      <circle cx="13.5" cy="15" r="2" ${S}/>
      <circle cx="18.5" cy="15" r="2" ${S}/>
      <path d="M7 19 H10 M12 19 H15 M17 19 H20" ${S}/>
      <path d="M5 9 L4 7 M27 9 L28 7" ${S}/>
    </svg>`,

    /* Traditional */
    "tanjore-painting": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8 8 H24 V24 H8 Z" ${S}/>
      <path d="M6 8 C6 6 10 5 16 5 C22 5 26 6 26 8" ${S}/>
      <circle cx="16" cy="15" r="5" ${S}/>
      <circle cx="16" cy="15" r="2.5" ${S}/>
      <path d="M16 10 V20 M11 15 H21" ${S}/>
      <path d="M10 8 L10 6 M22 8 L22 6" ${S}/>
      <path d="M13 24 L13 26 M19 24 L19 26" ${S}/>
      <circle cx="12" cy="12" r="0.8" fill="currentColor" opacity="0.4"/>
      <circle cx="20" cy="12" r="0.8" fill="currentColor" opacity="0.4"/>
      <circle cx="12" cy="18" r="0.8" fill="currentColor" opacity="0.4"/>
      <circle cx="20" cy="18" r="0.8" fill="currentColor" opacity="0.4"/>
    </svg>`,

    default: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="8" width="16" height="12" rx="1" ${S}/>
      <path d="M8 24 L16 8 L24 24" ${S}/>
      <path d="M16 20 L16 24" ${S}/>
    </svg>`,
  };

  window.getCourseIcon = function (courseId, assetPrefix) {
    const imageFile = window.COURSE_ICON_IMAGES[courseId];
    if (imageFile) {
      return courseIconImage(imageFile, assetPrefix || "../assets/");
    }
    return window.COURSE_ICONS[courseId] || window.COURSE_ICONS.default;
  };
})();
