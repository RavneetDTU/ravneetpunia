(function () {
  var stage = document.getElementById("stage");
  if (!stage) return;

  var visual = document.getElementById("visual");
  var bubble = document.getElementById("bubble");
  var stageLabel = document.getElementById("stage-label");
  var avatar = document.getElementById("avatar");
  var counter = document.getElementById("counter");
  var tag = document.getElementById("tag");
  var fill = document.getElementById("progress-fill");
  var progress = document.getElementById("progress");
  var prevBtn = document.getElementById("prev");
  var nextBtn = document.getElementById("next");
  var tldrBtn = document.getElementById("tldr");
  var soundBtn = document.getElementById("sound");
  var params = new URLSearchParams(location.search);
  var storyId = params.get("id") || "digilocker";
  var story = null;
  var frames = [];
  var index = 0;
  var busy = false;
  var started = false;
  var completed = false;
  var touchX = null;
  var swiped = false;
  var soundOn = false;

  function reduceMotion() {
    return document.documentElement.classList.contains("reduce-motion");
  }

  function track(name, extra) {
    var detail = Object.assign({ id: storyId }, extra || {});
    if (window.plausible) window.plausible(name, { props: detail });
    if (window.va) window.va("event", { name: name, data: detail });
  }

  function setHash() {
    history.replaceState(null, "", "?id=" + encodeURIComponent(storyId) + "#" + (index + 1));
  }

  function paintVisual(frame) {
    var current = visual.querySelector("video");
    if (current) current.pause();
    soundBtn.hidden = true;
    var visualData = frame.visual || {};
    var quiz = frame.quiz || (visualData.type === "quiz" ? visualData : null);

    if (quiz && quiz.question) {
      var options = quiz.options || [];
      visual.innerHTML =
        '<div class="quiz"><p>' + escapeHtml(quiz.question) + "</p>" +
        options.map(function (option, optionIndex) {
          return '<button type="button" data-option="' + optionIndex + '">' + escapeHtml(option) + "</button>";
        }).join("") +
        '<p class="explain" hidden></p></div>';
      visual.querySelectorAll("[data-option]").forEach(function (button) {
        button.addEventListener("click", function (event) {
          event.stopPropagation();
          var chosen = Number(button.getAttribute("data-option"));
          var correct = Number(quiz.answer);
          visual.querySelectorAll("[data-option]").forEach(function (optionButton) {
            var value = Number(optionButton.getAttribute("data-option"));
            optionButton.classList.toggle("is-right", value === correct);
            optionButton.classList.toggle("is-wrong", value === chosen && value !== correct);
            optionButton.disabled = true;
          });
          var explain = visual.querySelector(".explain");
          if (quiz.explain) {
            explain.hidden = false;
            explain.textContent = quiz.explain;
          }
        });
      });
      return;
    }

    if (visualData.type === "video" && visualData.src) {
      visual.innerHTML = '<video muted playsinline autoplay loop src="' + escapeHtml(visualData.src) + '"></video>';
      var video = visual.querySelector("video");
      video.muted = !soundOn;
      video.play().catch(function () {});
      soundBtn.hidden = false;
      soundBtn.textContent = soundOn ? "Sound on" : "Sound off";
      return;
    }

    if (visualData.src) {
      visual.innerHTML = '<img src="' + escapeHtml(visualData.src) + '" alt="' + escapeHtml(visualData.alt || "") + '" />';
      return;
    }

    visual.textContent = visualData.alt || "Main visual: screenshot, wireframe, chart or short video";
  }

  function paint() {
    var frame = frames[index];
    stageLabel.textContent = frame.stage || "";
    bubble.textContent = frame.text || "";
    counter.textContent = (index + 1) + " / " + frames.length;
    var amount = Math.round(((index + 1) / frames.length) * 100);
    fill.style.width = amount + "%";
    progress.setAttribute("aria-valuenow", String(index + 1));
    progress.setAttribute("aria-valuemax", String(frames.length));
    progress.setAttribute("aria-valuetext", (index + 1) + " of " + frames.length);
    paintVisual(frame);
    avatar.innerHTML = "Avatar";
    if (frame.pose) {
      var image = new Image();
      image.alt = "Ravneet, " + frame.pose;
      image.src = "/assets/img/avatar/" + frame.pose + ".png";
      image.onload = function () {
        if (frames[index] === frame) avatar.replaceChildren(image);
      };
    }
    prevBtn.disabled = index === 0;
    var last = index === frames.length - 1;
    nextBtn.textContent = last ? "Back to all case studies" : "→";
    nextBtn.classList.toggle("is-exit", last);
    nextBtn.setAttribute("aria-label", last ? "Back to all case studies" : "Next frame");
    for (var ahead = 1; ahead <= 2; ahead += 1) {
      var upcoming = frames[index + ahead];
      if (upcoming && upcoming.visual && upcoming.visual.src) {
        var preload = new Image();
        preload.src = upcoming.visual.src;
      }
    }
    if (!started) {
      started = true;
      track("story_start");
    }
    track("frame_view", { index: index });
    if (last && !completed) {
      completed = true;
      track("story_complete");
    }
  }

  function go(delta) {
    if (delta > 0 && index === frames.length - 1) {
      location.href = "/#cases";
      return;
    }
    var nextIndex = index + delta;
    if (nextIndex < 0 || nextIndex >= frames.length || busy) return;
    busy = true;
    stage.dataset.dir = delta > 0 ? "next" : "back";
    stage.classList.add("is-changing");
    window.setTimeout(function () {
      index = nextIndex;
      paint();
      setHash();
      stage.classList.remove("is-changing");
      busy = false;
    }, reduceMotion() ? 0 : 180);
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  prevBtn.addEventListener("click", function () { go(-1); });
  nextBtn.addEventListener("click", function () { go(1); });
  tldrBtn.addEventListener("click", function () {
    track("tldr_click", { index: index });
    var target = Math.min(Math.max(story.outcomeFrame || 0, 0), frames.length - 1);
    if (target === index) return;
    index = target;
    paint();
    setHash();
  });
  soundBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    soundOn = !soundOn;
    var video = visual.querySelector("video");
    if (video) video.muted = !soundOn;
    soundBtn.textContent = soundOn ? "Sound on" : "Sound off";
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  });

  stage.addEventListener("click", function (event) {
    if (swiped) {
      swiped = false;
      return;
    }
    if (event.target.closest("button, a, video")) return;
    var bounds = stage.getBoundingClientRect();
    var ratio = (event.clientX - bounds.left) / bounds.width;
    go(ratio >= 0.4 ? 1 : -1);
  });

  stage.addEventListener("touchstart", function (event) {
    touchX = event.changedTouches[0].clientX;
  }, { passive: true });

  stage.addEventListener("touchend", function (event) {
    if (touchX == null) return;
    var delta = event.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(delta) < 40) return;
    swiped = true;
    go(delta < 0 ? 1 : -1);
  }, { passive: true });

  fetch("/content/stories/" + encodeURIComponent(storyId) + ".json")
    .then(function (response) {
      if (!response.ok) throw new Error("story");
      return response.json();
    })
    .then(function (data) {
      story = data;
      frames = data.frames || [];
      if (!frames.length) throw new Error("empty");
      tag.textContent = (data.title || storyId) + " · " + (data.tag || "");
      document.title = (data.title || "Case study") + " — Ravneet";
      var requested = parseInt(location.hash.replace("#", ""), 10);
      index = Number.isFinite(requested) ? requested - 1 : 0;
      if (index < 0 || index >= frames.length) index = 0;
      paint();
      setHash();
    })
    .catch(function () {
      bubble.textContent = "This case study isn't ready yet.";
      stageLabel.textContent = "";
      nextBtn.disabled = true;
      prevBtn.disabled = true;
      tldrBtn.disabled = true;
    });
})();
