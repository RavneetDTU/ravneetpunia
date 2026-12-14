(function () {
  var media = window.matchMedia("(prefers-reduced-motion: reduce)");

  function applyMotion() {
    document.documentElement.classList.toggle("reduce-motion", media.matches);
  }

  applyMotion();
  if (media.addEventListener) media.addEventListener("change", applyMotion);

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  var grid = document.getElementById("case-grid");
  if (grid) {
    fetch("/content/cases.json")
      .then(function (response) {
        if (!response.ok) throw new Error("cases");
        return response.json();
      })
      .then(function (data) {
        var cases = data.cases || [];
        if (!cases.length) return;
        grid.innerHTML = cases.map(function (item) {
          var live = item.status === "live";
          var cover = item.cover
            ? '<img src="' + escapeHtml(item.cover) + '" alt="' + escapeHtml(item.product || "") + '" />'
            : "<span>Cover image</span>";
          var badge = item.badge
            ? '<span class="case-badge">' + escapeHtml(item.badge) + "</span>"
            : "";
          var cta = item.cta || (live ? "Read the case study →" : "Coming soon");
          var href = item.href || "";
          var body =
            '<div class="case-cover">' + cover + badge + "</div>" +
            '<div class="case-body">' +
              '<div class="case-meta">' +
                '<span class="mono case-tag">' + escapeHtml(item.problem || "") + "</span>" +
                '<span class="status-pill">' + escapeHtml(item.statusLabel || (live ? "Live" : "Coming soon")) + "</span>" +
              "</div>" +
              '<h3 class="case-name">' + escapeHtml(item.product || "") + "</h3>" +
              '<p class="case-goal">' + escapeHtml(item.goal || "") + "</p>" +
              '<p class="case-cta">' + escapeHtml(cta) + "</p>" +
            "</div>";
          if (live && href) {
            return '<a class="case" href="' + escapeHtml(href) + '">' + body + "</a>";
          }
          return '<article class="case is-soon">' + body + "</article>";
        }).join("");
      })
      .catch(function () {});
  }

  var numbers = document.querySelectorAll("[data-count]");
  if (!numbers.length || media.matches) return;

  var seen = new WeakSet();
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting || seen.has(entry.target)) return;
      seen.add(entry.target);
      observer.unobserve(entry.target);
      countUp(entry.target);
    });
  }, { threshold: 0.6 });

  numbers.forEach(function (node) { observer.observe(node); });

  function countUp(node) {
    var target = parseFloat(node.getAttribute("data-count"));
    var decimals = parseInt(node.getAttribute("data-decimals") || "0", 10);
    var suffix = node.getAttribute("data-suffix") || "";
    var start = performance.now();
    var duration = 900;

    function frame(now) {
      var progress = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }
})();
