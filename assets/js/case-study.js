(function () {
  var article = document.querySelector(".case-read");
  if (!article) return;

  var fill = document.getElementById("read-progress-fill");
  var bar = document.getElementById("read-progress");
  var main = document.querySelector(".read-main");

  function updateProgress() {
    if (!fill || !main) return;
    var rect = main.getBoundingClientRect();
    var scrolled = -rect.top;
    var total = Math.max(main.offsetHeight - window.innerHeight, 1);
    var amount = Math.min(100, Math.max(0, Math.round((scrolled / total) * 100)));
    fill.style.width = amount + "%";
    bar.setAttribute("aria-valuenow", String(amount));
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".read-toc a"));
  var sections = tocLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function updateToc() {
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 120) current = section;
    });
    tocLinks.forEach(function (link) {
      var active = current && link.getAttribute("href") === "#" + current.id;
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", updateToc, { passive: true });
  updateToc();

  var trackEl = document.getElementById("journey-track");
  document.querySelectorAll(".journey-nav").forEach(function (button) {
    button.addEventListener("click", function () {
      if (!trackEl) return;
      var dir = Number(button.getAttribute("data-dir")) || 1;
      trackEl.scrollBy({ left: dir * (trackEl.clientWidth * 0.8), behavior: "smooth" });
    });
  });

  var dialog = document.getElementById("lightbox");
  var dialogImage = document.getElementById("lightbox-image");
  var reduceMotion = document.documentElement.classList.contains("reduce-motion") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = Array.prototype.slice.call(document.querySelectorAll(".ba-open")).filter(function (item) {
    if (reduceMotion) {
      if (item.closest(".ladder-layout")) return true;
      return !item.closest(".hold-sticky");
    }
    return !item.closest(".hold-grid");
  });
  var lightboxIndex = 0;
  var lastFocus = null;

  function showLightbox(index) {
    if (!dialog || !items.length) return;
    lightboxIndex = (index + items.length) % items.length;
    var item = items[lightboxIndex];
    dialogImage.src = item.getAttribute("data-full");
    dialogImage.alt = item.getAttribute("data-alt") || "";
    if (!dialog.open) {
      lastFocus = document.activeElement;
      dialog.showModal();
      document.getElementById("lightbox-close").focus();
    }
  }

  function closeLightbox() {
    if (!dialog || !dialog.open) return;
    dialog.close();
    dialogImage.src = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  items.forEach(function (item, index) {
    if (!item.getAttribute("aria-label")) {
      item.setAttribute("aria-label", "Open screenshot: " + (item.getAttribute("data-alt") || ""));
    }
    item.addEventListener("click", function () {
      showLightbox(index);
    });
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", function () {
    showLightbox(lightboxIndex - 1);
  });
  document.getElementById("lightbox-next").addEventListener("click", function () {
    showLightbox(lightboxIndex + 1);
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) closeLightbox();
  });

  document.addEventListener("keydown", function (event) {
    if (!dialog.open) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showLightbox(lightboxIndex - 1);
    if (event.key === "ArrowRight") showLightbox(lightboxIndex + 1);
  });

  var storyId = document.body.getAttribute("data-story") || "";

  function track(name) {
    var detail = { id: storyId };
    if (window.plausible) window.plausible(name, { props: detail });
    if (window.va) window.va("event", { name: name, data: detail });
  }

  document.querySelectorAll("[data-track]").forEach(function (link) {
    link.addEventListener("click", function () {
      track(link.getAttribute("data-track"));
    });
  });

  var fab = document.getElementById("play-fab");
  var playCard = document.getElementById("play-card");
  if (fab) {
    var cardVisible = true;
    function updateFab() {
      var show = window.scrollY > 40 && !cardVisible;
      fab.classList.toggle("is-visible", show);
      if (show) fab.removeAttribute("tabindex");
      else fab.setAttribute("tabindex", "-1");
    }
    if (playCard && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        cardVisible = entries[0].isIntersecting;
        updateFab();
      }, { threshold: 0.15 }).observe(playCard);
    } else {
      cardVisible = false;
    }
    window.addEventListener("scroll", updateFab, { passive: true });
    updateFab();
  }

  var holdPhone = document.getElementById("hold-phone");
  var holdOpen = document.getElementById("hold-open");
  var holdSteps = Array.prototype.slice.call(document.querySelectorAll(".hold-step"));
  if (holdPhone && holdSteps.length && !reduceMotion && "IntersectionObserver" in window) {
    var currentHold = holdPhone.getAttribute("src");
    function showHoldStep(step) {
      var src = step.getAttribute("data-src");
      var alt = step.getAttribute("data-alt") || "";
      if (!src || src === currentHold) return;
      currentHold = src;
      holdPhone.src = src;
      holdPhone.alt = alt;
      if (holdOpen) {
        holdOpen.setAttribute("data-full", src);
        holdOpen.setAttribute("data-alt", alt);
      }
    }
    function pickHoldStep() {
      var mid = window.innerHeight * 0.42;
      var best = null;
      var bestDist = Infinity;
      holdSteps.forEach(function (step) {
        var rect = step.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        var center = (rect.top + rect.bottom) / 2;
        var dist = Math.abs(center - mid);
        if (dist < bestDist) {
          best = step;
          bestDist = dist;
        }
      });
      if (best) showHoldStep(best);
    }
    var holdObserver = new IntersectionObserver(pickHoldStep, {
      rootMargin: "-35% 0px -50% 0px",
      threshold: [0, 0.5, 1]
    });
    holdSteps.forEach(function (step) { holdObserver.observe(step); });
    var holdTick = false;
    window.addEventListener("scroll", function () {
      if (holdTick) return;
      holdTick = true;
      requestAnimationFrame(function () {
        holdTick = false;
        pickHoldStep();
      });
    }, { passive: true });
    pickHoldStep();
  }

  var ladderSteps = Array.prototype.slice.call(document.querySelectorAll(".ladder-layout .hold-step"));
  if (ladderSteps.length && !reduceMotion && "IntersectionObserver" in window) {
    function pickLadder() {
      var mid = window.innerHeight * 0.42;
      var best = null;
      var bestDist = Infinity;
      ladderSteps.forEach(function (step) {
        var rect = step.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        var center = (rect.top + rect.bottom) / 2;
        var dist = Math.abs(center - mid);
        if (dist < bestDist) {
          best = step;
          bestDist = dist;
        }
      });
      ladderSteps.forEach(function (step) {
        step.classList.toggle("is-current", step === best);
      });
    }
    var ladderObserver = new IntersectionObserver(pickLadder, {
      rootMargin: "-30% 0px -45% 0px",
      threshold: [0, 0.25, 0.5, 1]
    });
    ladderSteps.forEach(function (step) { ladderObserver.observe(step); });
    var ladderTick = false;
    window.addEventListener("scroll", function () {
      if (ladderTick) return;
      ladderTick = true;
      requestAnimationFrame(function () {
        ladderTick = false;
        pickLadder();
      });
    }, { passive: true });
    pickLadder();
  }
})();
