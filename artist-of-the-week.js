(function () {
  "use strict";

  var DATA_PATH = "assets/artist-of-the-week.json";
  var FLIP_DURATION = 1500;
  var FLIP_EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

  var book = document.querySelector("[data-artist-week-book]");
  var bookStage = document.querySelector("[data-artist-week-book-stage]");
  var sheetTop = document.querySelector("[data-artist-week-sheet-top]");
  var sheetUnder = document.querySelector("[data-artist-week-sheet-under]");
  var prevBtn = document.querySelector("[data-artist-week-prev]");
  var nextBtn = document.querySelector("[data-artist-week-next]");
  var progress = document.querySelector("[data-artist-week-progress]");
  var subtitle = document.querySelector("[data-artist-week-subtitle]");

  var artists = [];
  var currentIndex = 0;
  var isFlipping = false;
  var controlsBound = false;
  var imageVersion = String(Date.now());

  function freshDataUrl(path) {
    if (!path) {
      return "";
    }
    var separator = path.indexOf("?") === -1 ? "?" : "&";
    return path + separator + "t=" + Date.now();
  }

  function cacheBust(path) {
    if (!path) {
      return "";
    }
    var separator = path.indexOf("?") === -1 ? "?" : "&";
    return path + separator + "v=" + imageVersion;
  }

  function artistImageUrl(path) {
    return cacheBust(path || "assets/artist-of-the-week-1.jpg");
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeArtists(data) {
    if (data && Array.isArray(data.artists) && data.artists.length) {
      return data.artists.slice(0, 5);
    }

    if (data && data.artist) {
      return [data.artist];
    }

    return [];
  }

  function buildArtistSheetHtml(artist) {
    if (!artist) {
      return "";
    }

    var educator = artist.educator || {};
    var educatorTitle = educator.title ? ", " + escapeHtml(educator.title) : "";
    var imagePath = artist.image || "assets/artist-of-the-week-1.jpg";
    var imageAlt = artist.featuredImageAlt || ("Featured artwork by " + (artist.name || "Artist of the Week"));

    return (
      '<div class="artist-week-details-card artist-week-book-page">' +
        '<figure class="artist-week-portrait-card artist-week-featured-card">' +
          '<span class="artist-week-tape artist-week-tape--portrait" aria-hidden="true"></span>' +
          '<span class="artist-week-pin artist-week-pin--portrait" aria-hidden="true"></span>' +
          '<img class="artist-week-portrait artist-week-featured" src="' +
          escapeHtml(artistImageUrl(imagePath)) +
          '" alt="' +
          escapeHtml(imageAlt) +
          '" width="560" height="560" loading="eager" decoding="async" />' +
        "</figure>" +
        '<div class="artist-week-details-copy">' +
          '<span class="artist-week-tape artist-week-tape--details" aria-hidden="true"></span>' +
          '<span class="artist-week-pin artist-week-pin--details" aria-hidden="true"></span>' +
          "<h2 class=\"artist-week-name\">" +
          escapeHtml(artist.name || "") +
          "</h2>" +
          '<dl class="artist-week-meta">' +
            '<div class="artist-week-meta-row">' +
              "<dt>Discipline</dt>" +
              "<dd>" +
              escapeHtml(artist.discipline || "") +
              "</dd>" +
            "</div>" +
            '<div class="artist-week-meta-row">' +
              "<dt>Week &amp; Year</dt>" +
              "<dd>" +
              escapeHtml(artist.weekLabel || "") +
              "</dd>" +
            "</div>" +
          "</dl>" +
          '<blockquote class="artist-week-note">' +
            "<p>" +
            escapeHtml(artist.quote || "") +
            "</p>" +
            "<footer><cite>" +
            escapeHtml(educator.name || "") +
            "</cite>" +
            educatorTitle +
            "</footer>" +
          "</blockquote>" +
        "</div>" +
      "</div>"
    );
  }

  function isMobileBookLayout() {
    return window.matchMedia("(max-width: 900px)").matches;
  }

  function measureArtistPageHeight(artist) {
    if (!bookStage || !artist) {
      return 0;
    }

    var measureRoot = document.createElement("div");
    measureRoot.innerHTML = buildArtistSheetHtml(artist);
    var page = measureRoot.firstElementChild;

    if (!page) {
      return 0;
    }

    page.style.cssText =
      "position:absolute;left:-9999px;top:0;width:" +
      bookStage.offsetWidth +
      "px;visibility:hidden;pointer-events:none;height:auto;transform:none;";
    document.body.appendChild(page);
    var height = page.offsetHeight;
    document.body.removeChild(page);
    return height;
  }

  function preloadArtistImages() {
    artists.forEach(function (artist) {
      if (!artist || !artist.image) {
        return;
      }

      var img = new Image();
      img.decoding = "async";
      img.src = artistImageUrl(artist.image);
    });
  }

  function resetSheetStyles(sheet) {
    if (!sheet) {
      return;
    }

    sheet.classList.remove("is-flipping-forward", "is-flipping-backward", "is-previous");
    sheet.style.transition = "none";
    sheet.style.transform = "rotateY(0deg)";
  }

  function moveSheetContent(fromSheet, toSheet) {
    if (!fromSheet || !toSheet) {
      return;
    }

    while (toSheet.firstChild) {
      toSheet.removeChild(toSheet.firstChild);
    }

    while (fromSheet.firstChild) {
      toSheet.appendChild(fromSheet.firstChild);
    }
  }

  function settleForwardFlip(nextIndex) {
    currentIndex = nextIndex;

    if (bookStage && isMobileBookLayout()) {
      bookStage.classList.add("is-settling");
    }

    moveSheetContent(sheetUnder, sheetTop);
    sheetUnder.innerHTML = "";
    resetSheetStyles(sheetTop);
    resetSheetStyles(sheetUnder);

    if (sheetUnder) {
      sheetUnder.hidden = true;
    }

    isFlipping = false;
    updateProgress();

    runFlipFrame(function () {
      if (bookStage) {
        bookStage.classList.remove("is-settling");
      }
      resetBookStageLayout();
    });
  }

  function settleBackwardFlip(nextIndex) {
    currentIndex = nextIndex;

    if (bookStage && isMobileBookLayout()) {
      bookStage.classList.add("is-settling");
    }

    resetSheetStyles(sheetTop);

    if (sheetUnder) {
      sheetUnder.innerHTML = "";
      sheetUnder.hidden = true;
      resetSheetStyles(sheetUnder);
    }

    isFlipping = false;
    updateProgress();

    runFlipFrame(function () {
      if (bookStage) {
        bookStage.classList.remove("is-settling");
      }
      resetBookStageLayout();
    });
  }

  function prepareMobileFlip(nextIndex) {
    if (!isMobileBookLayout() || !bookStage) {
      return;
    }

    var height = Math.max(
      sheetTop ? sheetTop.offsetHeight : 0,
      measureArtistPageHeight(artists[nextIndex])
    );

    if (height > 0) {
      bookStage.style.height = height + "px";
    }

    bookStage.classList.add("is-flipping");
  }

  function resetBookStageLayout() {
    if (!bookStage) {
      return;
    }

    bookStage.classList.remove("is-flipping");
    bookStage.style.height = "";
  }

  function updateProgress() {
    if (!progress || !artists.length) {
      return;
    }

    progress.textContent = "Artist " + (currentIndex + 1) + " of " + artists.length;

    if (prevBtn) {
      prevBtn.disabled = currentIndex === 0 || isFlipping;
    }

    if (nextBtn) {
      nextBtn.disabled = currentIndex === artists.length - 1 || isFlipping;
    }
  }

  function showCurrentArtist() {
    var artist = artists[currentIndex];

    if (!sheetTop || !artist) {
      return;
    }

    sheetTop.innerHTML = buildArtistSheetHtml(artist);
    resetSheetStyles(sheetTop);

    if (sheetUnder) {
      sheetUnder.innerHTML = "";
      sheetUnder.hidden = true;
      resetSheetStyles(sheetUnder);
    }

    resetBookStageLayout();
    updateProgress();
  }

  function runFlipFrame(callback) {
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(callback);
    });
  }

  function waitForTransition(element) {
    return new Promise(function (resolve) {
      var done = false;

      function finish() {
        if (done) {
          return;
        }
        done = true;
        element.removeEventListener("transitionend", onEnd);
        resolve();
      }

      function onEnd(event) {
        if (event.target === element && event.propertyName === "transform") {
          finish();
        }
      }

      element.addEventListener("transitionend", onEnd);
      window.setTimeout(finish, FLIP_DURATION + 120);
    });
  }

  function flipToIndex(nextIndex) {
    if (isFlipping || nextIndex === currentIndex || !sheetTop || !sheetUnder) {
      return;
    }

    if (nextIndex < 0 || nextIndex >= artists.length) {
      return;
    }

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      currentIndex = nextIndex;
      showCurrentArtist();
      return;
    }

    isFlipping = true;
    updateProgress();
    prepareMobileFlip(nextIndex);

    var isForward = nextIndex > currentIndex;

    if (isForward) {
      sheetUnder.innerHTML = buildArtistSheetHtml(artists[nextIndex]);
      sheetUnder.hidden = false;
      resetSheetStyles(sheetUnder);

      sheetTop.classList.remove("is-flipping-backward", "is-previous");
      sheetTop.style.transition = "transform " + FLIP_DURATION + "ms " + FLIP_EASING;
      sheetTop.style.transform = "rotateY(0deg)";

      runFlipFrame(function () {
        sheetTop.classList.add("is-flipping-forward");
        sheetTop.style.transform = "rotateY(-180deg)";
      });

      waitForTransition(sheetTop).then(function () {
        settleForwardFlip(nextIndex);
      });
      return;
    }

    sheetUnder.innerHTML = buildArtistSheetHtml(artists[currentIndex]);
    sheetUnder.hidden = false;
    resetSheetStyles(sheetUnder);

    sheetTop.style.transition = "none";
    sheetTop.innerHTML = buildArtistSheetHtml(artists[nextIndex]);
    sheetTop.classList.remove("is-flipping-forward");
    sheetTop.classList.add("is-previous");
    sheetTop.style.transform = "rotateY(-180deg)";
    sheetTop.offsetHeight;

    runFlipFrame(function () {
      sheetTop.style.transition = "transform " + FLIP_DURATION + "ms " + FLIP_EASING;
      sheetTop.classList.add("is-flipping-backward");
      sheetTop.style.transform = "rotateY(0deg)";
    });

    waitForTransition(sheetTop).then(function () {
      settleBackwardFlip(nextIndex);
    });
  }

  function bindControls() {
    if (controlsBound) {
      return;
    }

    controlsBound = true;
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        flipToIndex(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        flipToIndex(currentIndex + 1);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (!book || isFlipping) {
        return;
      }

      if (event.key === "ArrowLeft") {
        flipToIndex(currentIndex - 1);
      }

      if (event.key === "ArrowRight") {
        flipToIndex(currentIndex + 1);
      }
    });
  }

  function applyArtistData(data) {
    if (data && data.updatedAt) {
      imageVersion = String(data.updatedAt);
    }

    if (subtitle && data && data.pageSubtitle) {
      subtitle.textContent = data.pageSubtitle;
    }

    artists = normalizeArtists(data);

    if (!artists.length || !book || !sheetTop) {
      if (book) {
        book.hidden = true;
      }
      return;
    }

    book.hidden = false;
    currentIndex = 0;
    preloadArtistImages();
    showCurrentArtist();
    bindControls();
  }

  function loadArtistData() {
    var url = freshDataUrl(DATA_PATH);

    return fetch(url, { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Artist of the Week data could not be loaded.");
        }
        return response.json();
      })
      .then(applyArtistData)
      .catch(function (error) {
        console.warn(error.message);
      });
  }

  loadArtistData();
})();
