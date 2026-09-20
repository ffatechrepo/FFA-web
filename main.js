(function () {
  "use strict";

  const year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const enrollSelect = document.getElementById("enroll-course-select");
  if (enrollSelect) {
    const categories =
      (window.COURSE_CATALOG && window.COURSE_CATALOG.categories) ||
      (window.FFA_DATABASE && window.FFA_DATABASE.categories) ||
      [];

    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category.name;
      option.textContent = category.name;
      enrollSelect.appendChild(option);
    });
  }

  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      navMenu.classList.toggle("is-open", !open);
      navToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  const homeCarousel = document.querySelector(".hero .hero-carousel");
  const carouselImages = homeCarousel
    ? Array.from(homeCarousel.querySelectorAll(".hero-banner"))
    : [];
  const carouselDots = homeCarousel
    ? Array.from(homeCarousel.querySelectorAll(".carousel-dot"))
    : [];
  let activeSlide = 0;
  let carouselTimer;

  const showSlide = (index) => {
    activeSlide = (index + carouselImages.length) % carouselImages.length;
    carouselImages.forEach((image, imageIndex) => {
      image.classList.toggle("is-active", imageIndex === activeSlide);
    });
    carouselDots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === activeSlide);
    });
  };

  const startCarousel = () => {
    carouselTimer = window.setInterval(() => {
      showSlide(activeSlide + 1);
    }, 4200);
  };

  if (carouselImages.length > 1) {
    carouselDots.forEach((dot, dotIndex) => {
      dot.addEventListener("click", () => {
        window.clearInterval(carouselTimer);
        showSlide(dotIndex);
        startCarousel();
      });
    });

    startCarousel();
  }

  const form = document.querySelector(".contact-form");
  const formNote = document.querySelector(".form-note");
  const googleSubmitFrame = document.querySelector(".google-submit-frame");
  let enquirySubmitted = false;

  if (form && formNote && googleSubmitFrame) {
    const attachHiddenField = (entryId, value) => {
      if (!entryId) {
        return;
      }

      const fieldName = "entry." + entryId;
      const existing = form.querySelector('input[name="' + fieldName + '"]');

      if (existing) {
        existing.value = value;
        return;
      }

      const input = document.createElement("input");
      input.type = "hidden";
      input.name = fieldName;
      input.value = value;
      form.appendChild(input);
    };

    form.addEventListener("submit", () => {
      const hidden = window.ENQUIRY_FORM_HIDDEN;

      if (hidden) {
        attachHiddenField(hidden.enrollmentStatus.entryId, hidden.enrollmentStatus.value);
        attachHiddenField(hidden.modeOfEnquiry.entryId, hidden.modeOfEnquiry.value);
      }

      enquirySubmitted = true;
      formNote.hidden = false;
      formNote.textContent = "Submitting your enquiry...";
    });

    googleSubmitFrame.addEventListener("load", () => {
      if (!enquirySubmitted) {
        return;
      }

      form.reset();
      formNote.hidden = false;
      formNote.textContent = "Thank you. Your enquiry has been submitted successfully.";
      enquirySubmitted = false;
    });
  }
    /* ===========================
     Events Filter
  =========================== */

 /*  const filterButtons = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");

if (filterButtons.length && eventCards.length) {

  // Apply the active filter on page load
  const activeButton = document.querySelector(".filter-btn.active");

  if (activeButton) {
    const defaultFilter = activeButton.dataset.filter;

    eventCards.forEach((card) => {
      if (card.dataset.category === defaultFilter) {
        card.classList.remove("is-hidden");
      } else {
        card.classList.add("is-hidden");
      }
    });
  }

  filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      eventCards.forEach((card) => {

        if (card.dataset.category === filter) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }

      });

    });

  });

} */
/* ===========================
   Events Filter
=========================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");

if (filterButtons.length && eventCards.length) {

  // Apply default active filter on page load
  const defaultButton = document.querySelector(".filter-btn.active");

  if (defaultButton) {
    const defaultFilter = defaultButton.dataset.filter;

    eventCards.forEach((card) => {
      if (card.dataset.category === defaultFilter) {
        card.classList.remove("is-hidden");
      } else {
        card.classList.add("is-hidden");
      }
    });
  }

  filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const filter = button.dataset.filter;

      // Active Button
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      // Fade Out
      eventCards.forEach((card) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
      });

      setTimeout(() => {

        // Show/Hide Cards
        eventCards.forEach((card) => {

          if (card.dataset.category === filter) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }

        });

        // Fade In
        requestAnimationFrame(() => {

          eventCards.forEach((card) => {

            if (!card.classList.contains("is-hidden")) {
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }

          });

        });

      }, 250);

    });

  });

}

})();
