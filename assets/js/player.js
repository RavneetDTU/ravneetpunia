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
  var readLink = document.getElementById("read-instead");
  var disclaimer = document.getElementById("disclaimer");
  var params = new URLSearchParams(location.search);
  var storyId = params.get("id") || "digilocker";
  var preview = params.get("preview") === "1";
  var story = null;
  var frames = [];
  var index = 0;
  var busy = false;
  var started = false;
  var completed = false;
  var touchX = null;
  var swiped = false;
  var soundOn = false;
  var quizAnswered = {};
  var showingBefore = false;
  var holdTimer = null;
  var holding = false;

  function reduceMotion() {
    return document.documentElement.classList.contains("reduce-motion");
  }

  function track(name, extra) {
    var detail = Object.assign({ id: storyId }, extra || {});
    if (window.plausible) window.plausible(name, { props: detail });
    if (window.va) window.va("event", { name: name, data: detail });
  }

  function queryString() {
    var query = "?id=" + encodeURIComponent(storyId);
    if (preview) query += "&preview=1";
    return query;
  }

  function setHash() {
    history.replaceState(null, "", queryString() + "#" + (index + 1));
  }

  function mediaUrl(src) {
    if (!src) return "";
    if (/^https?:\/\//.test(src) || src.charAt(0) === "/") return src;
    return ((story && story.img) || "") + src;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function isQuiz(frame) {
    var visualData = (frame && frame.visual) || {};
    return visualData.type === "quiz" || (frame && frame.quiz);
  }

  function quizData(frame) {
    return frame.quiz || ((frame.visual && frame.visual.type === "quiz") ? frame.visual : null);
  }

  function quizLocked() {
    return isQuiz(frames[index]) && quizAnswered[index] == null;
  }

  function isPhoneShot(src) {
    return /\/(before|after)\//.test(src) || /^(before|after)\//.test(src);
  }

  function outcomeIndex() {
    var stageName = story && story.outcomeStage;
    if (stageName) {
      for (var i = 0; i < frames.length; i += 1) {
        if (frames[i].stage === stageName) return i;
      }
    }
    return Math.min(Math.max(story.outcomeFrame || 0, 0), Math.max(frames.length - 1, 0));
  }

  var STAGE_TONES = {
    Blocker: "is-blocker",
    Finding: "is-blocker",
    Redesign: "is-redesign",
    Idea: "is-redesign",
    Steelman: "is-steelman",
    Decision: "is-steelman"
  };

  function updateReadLink() {
    if (!readLink || !story || !story.readUrl) {
      if (readLink) readLink.hidden = true;
      return;
    }
    readLink.hidden = false;
    var href = story.readUrl;
    var stageName = frames[index] && frames[index].stage;
    var anchors = story.readAnchors || { Redesign: "#section-8" };
    if (stageName && anchors[stageName]) href += anchors[stageName];
    readLink.setAttribute("href", href);
  }

  function setAvatar(pose) {
    avatar.classList.add("is-fallback");
    avatar.textContent = "R";
    if (!pose) return;
    var wanted = pose;
    function trySrc(src, next) {
      var image = new Image();
      image.alt = "Ravneet, " + wanted;
      image.onload = function () {
        if (!frames[index] || frames[index].pose !== wanted) return;
        avatar.classList.remove("is-fallback");
        avatar.replaceChildren(image);
      };
      image.onerror = function () {
        if (next) next();
      };
      image.src = src;
    }
    trySrc("/assets/img/avatar/" + pose + ".webp", function () {
      trySrc("/assets/img/avatar/neutral.webp", null);
    });
  }

  function renderImage(src, alt, beforeSrc) {
    var url = mediaUrl(src);
    var phone = isPhoneShot(src) || isPhoneShot(url);
    var wrapClass = "visual-shot" + (phone ? " is-phone-shot" : "");
    var img = '<img class="visual-main" src="' + escapeHtml(url) + '" alt="' + escapeHtml(alt || "") + '" />';
    var inner = phone
      ? '<div class="phone-frame phone-frame--player">' + img + "</div>"
      : img;
    var before = beforeSrc
      ? '<button type="button" class="before-thumb" aria-pressed="false" aria-label="Show the before screenshot"><img src="' +
        escapeHtml(mediaUrl(beforeSrc)) +
        '" alt="" /><span>Before</span></button>'
      : "";
    var label = beforeSrc ? '<span class="swap-label">After</span>' : "";
    visual.classList.toggle("is-phone", phone);
    visual.innerHTML = '<div class="' + wrapClass + '">' + label + inner + before + "</div>";
    showingBefore = false;
    var mainImage = visual.querySelector(".visual-main");
    if (mainImage) {
      mainImage.addEventListener("error", function () {
        var box = document.createElement("div");
        box.className = "shot-missing";
        box.setAttribute("role", "img");
        box.setAttribute("aria-label", "Screenshot coming soon");
        box.textContent = "Screenshot coming soon";
        var frame = mainImage.closest(".phone-frame");
        if (frame) frame.replaceWith(box);
        else mainImage.replaceWith(box);
      });
    }
    bindBeforeThumb(url, alt || "", beforeSrc);
  }

  function setShownImage(src, alt, isBefore) {
    var main = visual.querySelector(".visual-main");
    var label = visual.querySelector(".swap-label");
    var thumb = visual.querySelector(".before-thumb");
    if (main) {
      main.src = mediaUrl(src);
      main.alt = alt || "";
    }
    if (label) label.textContent = isBefore ? "Before" : "After";
    if (thumb) thumb.setAttribute("aria-pressed", isBefore ? "true" : "false");
    showingBefore = isBefore;
  }

  function bindBeforeThumb(afterSrc, afterAlt, beforeSrc) {
    var thumb = visual.querySelector(".before-thumb");
    if (!thumb || !beforeSrc) return;
    var beforeAlt = "Before: previous version of this screen";
    var skipClick = false;

    function showBefore() {
      setShownImage(beforeSrc, beforeAlt, true);
    }

    function showAfter() {
      setShownImage(afterSrc, afterAlt, false);
    }

    thumb.addEventListener("click", function (event) {
      event.stopPropagation();
      if (skipClick) {
        skipClick = false;
        return;
      }
      if (showingBefore) showAfter();
      else showBefore();
    });

    function startHold(event) {
      event.stopPropagation();
      holding = false;
      holdTimer = window.setTimeout(function () {
        holding = true;
        showBefore();
      }, 180);
    }

    function endHold(event) {
      event.stopPropagation();
      window.clearTimeout(holdTimer);
      if (holding) {
        showAfter();
        skipClick = true;
        holding = false;
      }
    }

    thumb.addEventListener("pointerdown", startHold);
    thumb.addEventListener("pointerup", endHold);
    thumb.addEventListener("pointerleave", endHold);
    thumb.addEventListener("pointercancel", endHold);
  }

  function paintQuiz(frame) {
    var quiz = quizData(frame);
    var options = quiz.options || [];
    bubble.textContent = quiz.question || "";
    visual.classList.remove("is-phone");
    visual.innerHTML =
      '<div class="quiz">' +
      options
        .map(function (option, optionIndex) {
          return (
            '<button type="button" data-option="' +
            optionIndex +
            '">' +
            escapeHtml(option) +
            "</button>"
          );
        })
        .join("") +
      '<p class="explain" hidden></p></div>';

    visual.querySelectorAll("[data-option]").forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.stopPropagation();
        chooseQuiz(Number(button.getAttribute("data-option")));
      });
    });

    if (quizAnswered[index] != null) chooseQuiz(quizAnswered[index], true);
  }

  function chooseQuiz(chosen, restoring) {
    var frame = frames[index];
    var quiz = quizData(frame);
    if (!quiz) return;
    var correct = Number(quiz.answer);
    quizAnswered[index] = chosen;
    visual.querySelectorAll("[data-option]").forEach(function (optionButton) {
      var value = Number(optionButton.getAttribute("data-option"));
      optionButton.classList.toggle("is-right", value === correct);
      optionButton.classList.toggle("is-wrong", value === chosen && value !== correct);
      optionButton.disabled = true;
    });
    var explain = visual.querySelector(".explain");
    if (explain && quiz.explain) {
      explain.hidden = false;
      explain.textContent = quiz.explain;
    }
    if (!restoring) updateNextState();
  }

  function paintVisual(frame) {
    var current = visual.querySelector("video");
    if (current) current.pause();
    soundBtn.hidden = true;
    var visualData = frame.visual || {};

    if (isQuiz(frame)) {
      paintQuiz(frame);
      return;
    }

    if (visualData.type === "video" && visualData.src) {
      visual.classList.remove("is-phone");
      visual.innerHTML = '<video muted playsinline autoplay loop src="' + escapeHtml(mediaUrl(visualData.src)) + '"></video>';
      var video = visual.querySelector("video");
      video.muted = !soundOn;
      video.play().catch(function () {});
      soundBtn.hidden = false;
      soundBtn.textContent = soundOn ? "Sound on" : "Sound off";
      return;
    }

    if (visualData.src) {
      renderImage(visualData.src, visualData.alt || "", visualData.before);
      return;
    }

    visual.classList.remove("is-phone");
    visual.textContent = visualData.alt || "Main visual: screenshot, wireframe, chart or short video";
  }

  function stageClass(name) {
    stageLabel.className = "mono stage-label";
    var tone = STAGE_TONES[name];
    if (tone) stageLabel.classList.add("stage-pill", tone);
  }

  function updateNextState() {
    var frame = frames[index];
    var last = index === frames.length - 1;
    var locked = quizLocked();
    nextBtn.disabled = locked;
    if (frame.cta) {
      nextBtn.textContent = frame.cta.label;
      nextBtn.classList.add("is-cta", "is-exit");
      nextBtn.setAttribute("aria-label", frame.cta.label);
    } else {
      nextBtn.textContent = last ? "Back to all case studies" : "→";
      nextBtn.classList.toggle("is-exit", last);
      nextBtn.classList.remove("is-cta");
      nextBtn.setAttribute("aria-label", last ? "Back to all case studies" : "Next frame");
    }
  }

  function paint() {
    var frame = frames[index];
    stageLabel.textContent = frame.stage || "";
    stageClass(frame.stage);
    if (!isQuiz(frame)) bubble.textContent = frame.text || "";
    counter.textContent = (index + 1) + " / " + frames.length;
    var amount = Math.round(((index + 1) / frames.length) * 100);
    fill.style.width = amount + "%";
    progress.setAttribute("aria-valuenow", String(index + 1));
    progress.setAttribute("aria-valuemax", String(frames.length));
    progress.setAttribute("aria-valuetext", (index + 1) + " of " + frames.length);
    paintVisual(frame);
    setAvatar(frame.pose);
    prevBtn.disabled = index === 0;
    updateNextState();
    updateReadLink();
    if (disclaimer) {
      if (story && story.disclaimer) disclaimer.textContent = story.disclaimer;
      disclaimer.hidden = index !== frames.length - 1;
    }
    for (var ahead = 1; ahead <= 2; ahead += 1) {
      var upcoming = frames[index + ahead];
      if (upcoming && upcoming.visual && upcoming.visual.src) {
        var preload = new Image();
        preload.src = mediaUrl(upcoming.visual.src);
      }
      if (upcoming && upcoming.visual && upcoming.visual.before) {
        var preloadBefore = new Image();
        preloadBefore.src = mediaUrl(upcoming.visual.before);
      }
    }
    if (!started) {
      started = true;
      track("story_start");
    }
    track("frame_view", { index: index });
    if (index === frames.length - 1 && !completed) {
      completed = true;
      track("story_complete");
    }
  }

  function followCta(frame) {
    if (!frame || !frame.cta || !frame.cta.href) return false;
    if (story && story.readUrl && frame.cta.href.indexOf(story.readUrl) !== -1) {
      track("play_to_read_click", { index: index });
    }
    location.href = frame.cta.href;
    return true;
  }

  function go(delta) {
    if (delta > 0 && quizLocked()) return;
    var frame = frames[index];
    if (delta > 0 && frame && frame.cta) {
      followCta(frame);
      return;
    }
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

  prevBtn.addEventListener("click", function () { go(-1); });
  nextBtn.addEventListener("click", function () { go(1); });
  tldrBtn.addEventListener("click", function () {
    track("tldr_click", { index: index });
    var target = outcomeIndex();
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

  if (readLink) {
    readLink.addEventListener("click", function () {
      track("play_to_read_click", { index: index });
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
    if (event.key >= "1" && event.key <= "3" && isQuiz(frames[index]) && quizAnswered[index] == null) {
      var option = visual.querySelector('[data-option="' + (Number(event.key) - 1) + '"]');
      if (option) option.click();
    }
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
      frames = (data.frames || []).filter(function (frame) {
        return preview || !frame.draft;
      });
      if (!frames.length) throw new Error("empty");
      tag.textContent = (data.title || storyId) + " · " + (data.tag || "");
      document.title = (data.title || "Case study") + " — Ravneet";
      function indexFromHash() {
        var requested = parseInt(String(location.hash || "").replace("#", ""), 10);
        if (!Number.isFinite(requested)) return 0;
        var nextIndex = requested - 1;
        if (nextIndex < 0 || nextIndex >= frames.length) return 0;
        return nextIndex;
      }

      index = indexFromHash();
      paint();
      setHash();
      window.addEventListener("hashchange", function () {
        var nextIndex = indexFromHash();
        if (nextIndex === index) return;
        index = nextIndex;
        paint();
      });
    })
    .catch(function () {
      bubble.textContent = "This case study isn't ready yet.";
      stageLabel.textContent = "";
      nextBtn.disabled = true;
      prevBtn.disabled = true;
      tldrBtn.disabled = true;
    });
})();
