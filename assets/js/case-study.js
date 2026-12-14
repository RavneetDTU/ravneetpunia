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
  var items = Array.prototype.slice.call(document.querySelectorAll(".ba-open"));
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
})();
