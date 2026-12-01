/* Happy Trails. Published without its comments; the source has them. */
window.HappyTrailsCards = function (opts) {
  "use strict";
  const CARD_WORDS = {
    closeCard:     "Close",
    growCard:      "See this waypoint bigger",
    shrinkCard:    "Back to the map",
    waypoint:      "Waypoint",
    outOf:         "of",
    elevation:     "Elevation",
    fromStart:     "From start",
    metres:        "m",
    km:            "km",
    mapLink:       "Google maps",
    photoMissing:  "photo placeholder",
    videoMissing:  "video unavailable",
    beforeLabel:   "Before",
    afterLabel:    "After",
    compareHandle: "Drag to compare",
    previousPicture: "Previous picture",
    nextPicture:     "Next picture",
    pictureWord:     "Picture",
    previousPage:    "Back up the text",
    nextPage:        "Further down the text",
    cost:          "Cost",
    priority:      "Priority",
    level_low:     "Low",
    level_medium:  "Medium",
    level_high:    "High",
    peekGo:        "Open",
    peekGoLong:    "Open this waypoint",
    openOnTrail:   "Open card on trail page",
    copyLink:      "Copy location",
    copyLinkLong:  "Copy a link to this waypoint",
    copied:        "Copied",
  };
  const CARD_SETTINGS = {
    captionFadeMs:      180,
    cardCanGrow:        true,
    peekGrowMs:         380,
    cardFitsWindow:     true,
    cardGrowFadeMs:     130,
    cardGrowMs:         260,
    cardGrowsAbove:     620,
    cardGrowsFrom:      1100,
    cardMinLines:       3,
    pageSwipe:          30,
    cardsCanBeClosed:   true,
    compareClickToMove: true,
    compareStartsAt:    50,
    compareStep:        4,
    iconFolder:         "icons/",
    mediaFolder:        "",
    mediaLoop:          true,
    pageLongText:       true,
    placeholderHue:     24,
    placeholderHueStep: 14,
    videoAutoplay:      true,
    videoControls:      false,
    videoLoop:          true,
    videoMuted:         true,
    videoPreload:       "metadata",
    videoPreloadCards:  1,
    videoPreloadFront:  true,
    videoSpinner:       true,
    picturesAhead:      -1,
  };
  const SETTINGS = Object.assign({}, CARD_SETTINGS, opts.settings || {});
  const WORDS    = Object.assign({}, CARD_WORDS, opts.words || {});
  const stops    = opts.stops;
  const host     = opts.host;
  const veil     = opts.veil;
  const haveHeights = !!opts.haveHeights;
  const perMetre    = opts.perMetre || 0;
  const numbering   = opts.numbering !== false;
  const front    = opts.front   || (() => -1);
  const onClose  = opts.onClose || function () {};
  const onOpen   = opts.onOpen  || function () {};
  const onBig    = opts.onBig   || function () {};
  const wake     = opts.wake    || function () {};
  const onAMeteredLine = opts.onAMeteredLine || (() => false);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  function standInPhoto(i) {
    const hue = SETTINGS.placeholderHue + i * SETTINGS.placeholderHueStep;
    const art =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">' +
      '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="hsl(' + hue + ',22%,34%)"/>' +
      '<stop offset="1" stop-color="hsl(' + (hue + 18) + ',20%,15%)"/></linearGradient></defs>' +
      '<rect width="640" height="480" fill="url(#s)"/>' +
      '<circle cx="512" cy="112" r="34" fill="hsl(' + (hue + 30) + ',45%,78%)" opacity=".26"/>' +
      '<g transform="translate(0,120)">' +
      '<path d="M0 268 L118 172 L196 236 L292 132 L404 250 L470 200 L640 296 L640 360 L0 360 Z" fill="hsl(' + hue + ',18%,12%)" opacity=".85"/>' +
      '<path d="M0 300 L96 246 L214 300 L330 232 L456 302 L560 258 L640 318 L640 360 L0 360 Z" fill="hsl(' + hue + ',16%,8%)"/>' +
      '<path d="M292 132 L252 176 L292 168 L318 190 L340 158 Z" fill="#eceff1" opacity=".7"/>' +
      '</g></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(art);
  }
  const VIDEO_FILE = /\.(mp4|webm|ogv|mov)(\?|#|$)/i;
  function mediaPath(name) {
    if (typeof name !== "string" || !name) return name;
    if (/^(https?:|data:|blob:|\/)/i.test(name)) return name;
    return encodeURI(SETTINGS.mediaFolder + name);
  }
  function slidesFor(stop, i) {
    let given = stop.media || stop.photo || null;
    if (given && !Array.isArray(given)) given = [given];
    if (!given || !given.length) return [{ src: standInPhoto(i), kind: "placeholder" }];
    return given.map(entry => {
      if (entry && entry.before && entry.after && stop.kind !== "wishful") {
        entry = { src: entry.before, caption: entry.caption || "" };
      }
      if (entry && entry.before && entry.after) {
        return { kind: "compare", caption: entry.caption || "",
                 before: mediaPath(entry.before), after: mediaPath(entry.after),
                 beforeLabel: entry.beforeLabel || WORDS.beforeLabel,
                 afterLabel:  entry.afterLabel  || WORDS.afterLabel };
      }
      const src  = mediaPath(typeof entry === "string" ? entry : entry.src);
      const kind = (entry && entry.kind) || (VIDEO_FILE.test(src) ? "video" : "image");
      return { src: src, kind: kind, caption: (entry && entry.caption) || "" };
    });
  }
  const captionRuler = document.createElement("canvas").getContext("2d");
  function holdRoomForTheLongestCaption(card) {
    const box = card.querySelector(".tm-inner .tm-slideCaption");
    const written = (card.captions || []).filter(Boolean);
    if (!box || written.length < 2) return;
    const style = getComputedStyle(box);
    captionRuler.font = style.fontStyle + " " + style.fontWeight + " " +
                        style.fontSize + " " + style.fontFamily;
    let widest = 0;
    written.forEach(t => {
      widest = Math.max(widest, captionRuler.measureText(t).width);
    });
    card.style.setProperty("--caption-room", Math.ceil(widest + 2) + "px");
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      document.querySelectorAll(".tm-card").forEach(holdRoomForTheLongestCaption);
    });
  }
  function plainText(html) {
    const holder = document.createElement("div");
    holder.innerHTML = html || "";
    return holder.textContent.trim();
  }
  function inAttribute(text) {
    return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }
  function describe(m, k, n, stop) {
    const own = plainText(m.alt || m.caption);
    return inAttribute(own || plainText(stop.title) +
      (n > 1 ? ", " + WORDS.pictureWord.toLowerCase() + " " + (k + 1) + " / " + n : ""));
  }
  const holdPictures = SETTINGS.picturesAhead >= 0;
  const addressOf = file => (holdPictures ? 'data-src="' : 'src="') + file + '"';
  function slideHtml(m, k, n, stop) {
    const says = describe(m, k, n, stop);
    if (m.kind === "compare") {
      return '<div class="tm-slide"><div class="tm-compare" style="--split:' +
             SETTINGS.compareStartsAt + '%">' +
             '<img class="tm-after" alt="' + says + ", " + inAttribute(WORDS.afterLabel) +
             '" ' + addressOf(m.after) + '>' +
             '<img class="tm-before" alt="' + says + ", " + inAttribute(WORDS.beforeLabel) +
             '" ' + addressOf(m.before) + '>' +
             '<span class="tm-compare-label is-before">' + m.beforeLabel + "</span>" +
             '<span class="tm-compare-label is-after">' + m.afterLabel + "</span>" +
             '<div class="tm-compare-handle" tabindex="0" role="slider"' +
             ' aria-label="' + WORDS.compareHandle + '" aria-valuemin="0" aria-valuemax="100"' +
             ' aria-valuenow="' + SETTINGS.compareStartsAt + '"><span>&lsaquo;&rsaquo;</span></div>' +
             "</div></div>";
    }
    if (m.kind === "video") {
      return '<div class="tm-slide"><video aria-label="' + says + '" src="' + m.src +
             '" playsinline preload="' +
             SETTINGS.videoPreload + '"' +
             (SETTINGS.videoMuted ? " muted" : "") +
             (SETTINGS.videoLoop ? " loop" : "") +
             (SETTINGS.videoControls ? " controls" : "") + "></video>" +
             (SETTINGS.videoSpinner ? '<div class="tm-spinner" aria-hidden="true"></div>' : "") +
             "</div>";
    }
    return '<div class="tm-slide"><img alt="' + (m.kind === "placeholder" ? "" : says) +
           '" loading="lazy" decoding="async" ' +
           (m.kind === "placeholder" ? 'src="' + m.src + '"' : addressOf(m.src)) + '>' +
           (m.kind === "placeholder" ? '<span class="tm-caption">' + WORDS.photoMissing + "</span>" : "") +
           "</div>";
  }
  const LEVELS = { low: 1, medium: 2, high: 3 };
  function judgementRow(s) {
    if (s.kind !== "wishful") return "";
    const bits = [];
    const one = (what, level) => {
      if (!LEVELS[level]) return;
      bits.push('<span class="tm-judge is-' + what + ' is-' + level + '">' +
        '<img src="' + SETTINGS.iconFolder + what + "-" + level + '.svg" alt="" ' +
        'width="48" height="48" data-life="' +
        (what === "cost" ? "coin" : "dial") + '">' +
        '<span class="tm-judgeText"><small>' + WORDS[what] + "</small><b>" +
        WORDS["level_" + level] + "</b></span></span>");
    };
    one("cost", s.cost);
    one("priority", s.priority);
    return bits.length ? '<div class="tm-judgement">' + bits.join("") + "</div>" : "";
  }
  function paragraphsFor(stop) {
    const given = Array.isArray(stop.text) ? stop.text : String(stop.text || "").split(/\n\s*\n/);
    return given.filter(t => String(t).trim()).map(t => "<p>" + t + "</p>").join("");
  }
  const cards = stops.map((s, i) => {
    const facts = [];
    if (haveHeights) facts.push('<div class="tm-fact"><small>' + WORDS.elevation + "</small>" + Math.round(s.metres) + " " + WORDS.metres + "</div>");
    if (perMetre)    facts.push('<div class="tm-fact"><small>' + WORDS.fromStart + "</small>" + (s.distance * perMetre / 1000).toFixed(1) + " " + WORDS.km + "</div>");
    facts.push(judgementRow(s));
    if (s.mapLink) facts.push(
      '<a class="tm-mapLink" href="' + s.mapLink + '" target="_blank" rel="noopener">' +
      WORDS.mapLink + "</a>");
    if (s.goTo) facts.push(
      '<a class="tm-goTo" href="' + s.goTo + '">' +
      (s.goToLabel || WORDS.openOnTrail) +
      '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M5 12h13M12 5l7 7-7 7"/></svg></a>');
    if (s.share) facts.push(
      '<button class="tm-copy" type="button" data-share="' + s.share + '" ' +
      'title="' + WORDS.copyLinkLong + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M10 13.5a4 4 0 0 0 5.7.4l3-3a4 4 0 0 0-5.7-5.7l-1.7 1.7"/>' +
      '<path d="M14 10.5a4 4 0 0 0-5.7-.4l-3 3a4 4 0 0 0 5.7 5.7l1.7-1.7"/></svg>' +
      '<span>' + WORDS.copyLink + '</span></button>');
    const slides = slidesFor(s, i);
    const many = slides.length > 1;
    const card = document.createElement("article");
    card.className = "tm-card" + (s.kind === "wishful" ? " tm-wishful" : "");
    card.innerHTML =
      (SETTINGS.cardsCanBeClosed
        ? '<button class="tm-close" type="button" title="' + WORDS.closeCard +
          '" aria-label="' + WORDS.closeCard + '">&times;</button>'
        : "") +
      (SETTINGS.cardCanGrow
        ? '<button class="tm-grow" type="button" aria-pressed="false" title="' +
          WORDS.growCard + '" aria-label="' + WORDS.growCard + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" ' +
          'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path class="tm-growIcon" d="M9 3H3v6M15 3h6v6M9 21H3v-6M15 21h6v-6"/>' +
          '<path class="tm-shrinkIcon" d="M3 9h6V3M21 9h-6V3M3 15h6v6M21 15h-6v6"/>' +
          "</svg></button>"
        : "") +
      '<div class="tm-media">' +
        '<div class="tm-track">' + slides.map((m, k) => slideHtml(m, k, slides.length, s)).join("") + "</div>" +
        '<div class="tm-stamp">' +
          '<div class="tm-count">' +
          (numbering
            ? WORDS.waypoint + " " + String(i + 1).padStart(2, "0") +
              " <span>" + WORDS.outOf + " " + String(stops.length).padStart(2, "0") + "</span>"
            : (s.stamp || s.trailName || "")) +
          "</div>" +
        "</div>" +
        '<div class="tm-peek">' +
          '<div class="tm-peekTitle">' + s.title + "</div>" +
          '<button class="tm-peekGo" type="button">' +
            '<span>' + WORDS.peekGo + "</span>" +
            '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" ' +
            'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M5 9l7 7 7-7"/></svg>' +
          "</button>" +
        "</div>" +
        '<div class="tm-slideCaption"></div>' +
        (many
          ? '<button class="tm-media-arrow is-prev" type="button" title="' + WORDS.previousPicture +
            '" aria-label="' + WORDS.previousPicture + '">&lsaquo;</button>' +
            '<button class="tm-media-arrow is-next" type="button" title="' + WORDS.nextPicture +
            '" aria-label="' + WORDS.nextPicture + '">&rsaquo;</button>' +
            '<div class="tm-dots">' +
            slides.map((m, k) => '<button class="tm-dot' + (k ? "" : " is-on") +
                                 '" type="button" data-slide="' + k + '" aria-label="' +
                                 WORDS.pictureWord + " " + (k + 1) + " / " + slides.length +
                                 '"' + (k ? "" : ' aria-current="true"') + '></button>').join("") +
            "</div>"
          : "") +
      "</div>" +
      '<div class="tm-innerWrap"><div class="tm-inner">' +
        '<div class="tm-titleRow">' +
          '<div class="tm-slideCaption"></div>' +
          "<h2>" + s.title + "</h2>" +
        "</div>" +
        '<div class="tm-textwindow"><div class="tm-textpages">' + paragraphsFor(s) + "</div>" +
        '<div class="tm-pageDots" aria-hidden="true"></div></div>' +
        '<div class="tm-pager">' +
          '<button class="tm-prevpage" type="button" title="' + WORDS.previousPage +
          '" aria-label="' + WORDS.previousPage + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" ' +
          'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M5 15l7-7 7 7"/></svg></button>' +
          '<button class="tm-nextpage" type="button" title="' + WORDS.nextPage +
          '" aria-label="' + WORDS.nextPage + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" ' +
          'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M5 9l7 7 7-7"/></svg></button>' +
        "</div>" +
        (facts.filter(Boolean).length
          ? '<div class="tm-facts">' + facts.filter(Boolean).join("") + "</div>" : "") +
      "</div></div>";
    host.appendChild(card);
    card.captions = slides.map(m => m.caption || "");
    card.querySelectorAll(".tm-slideCaption")
        .forEach(box => { box.textContent = card.captions[0] || ""; });
    holdRoomForTheLongestCaption(card);
    const peekGo = card.querySelector(".tm-peekGo");
    if (peekGo) {
      peekGo.title = WORDS.peekGoLong;
      peekGo.setAttribute("aria-label", WORDS.peekGoLong + ": " + s.title);
      peekGo.addEventListener("click", e => {
        e.stopPropagation();
        e.preventDefault();
        grow(card);
      });
    }
    card.slideAt = 0;
    card.pageAt = 0;
    card.pageCount = 1;
    card.pageHeight = 0;
    const copy = card.querySelector(".tm-copy");
    if (copy) copy.addEventListener("click", () => {
      const say = copy.querySelector("span");
      const was = say.dataset.was || say.textContent;
      say.dataset.was = was;
      const done = () => {
        say.textContent = WORDS.copied;
        copy.classList.add("is-done");
        clearTimeout(copy.saidIt);
        copy.saidIt = setTimeout(() => {
          say.textContent = was;
          copy.classList.remove("is-done");
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copy.dataset.share).then(done, () => {});
      }
    });
    if (SETTINGS.cardsCanBeClosed) {
      card.querySelector(".tm-close").addEventListener("click", () => onClose(i));
    }
    if (SETTINGS.cardCanGrow) {
      card.querySelector(".tm-grow").addEventListener("click", () => setBig(!bigOn, i));
    }
    if (many) {
      card.querySelector(".is-prev").addEventListener("click", () => showSlide(card, card.slideAt - 1));
      card.querySelector(".is-next").addEventListener("click", () => showSlide(card, card.slideAt + 1));
      card.querySelectorAll(".tm-dot").forEach(dot =>
        dot.addEventListener("click", () => showSlide(card, +dot.dataset.slide)));
    }
    card.querySelectorAll(".tm-compare").forEach(wireCompare);
    catchMissingFiles(card, i);
    wireBuffering(card);
    card.querySelector(".tm-prevpage").addEventListener("click", () => showPage(card, card.pageAt - 1));
    card.querySelector(".tm-nextpage").addEventListener("click", () => showPage(card, card.pageAt + 1));
    swipePages(card);
    return card;
  });
  function wireBuffering(card) {
    if (!SETTINGS.videoSpinner) return;
    card.querySelectorAll(".tm-slide video").forEach(video => {
      const slide = video.closest(".tm-slide");
      const waiting = () => slide.classList.add("is-buffering");
      const ready   = () => slide.classList.remove("is-buffering");
      ["waiting", "stalled", "loadstart"].forEach(e => video.addEventListener(e, waiting));
      ["playing", "canplay", "canplaythrough", "suspend", "error"]
        .forEach(e => video.addEventListener(e, ready));
      if (video.readyState >= 3) ready();
    });
  }
  function catchMissingFiles(card, i) {
    card.querySelectorAll("img").forEach(img => {
      img.addEventListener("error", () => {
        img.src = standInPhoto(i);
        const slide = img.closest(".tm-slide");
        if (slide && !slide.querySelector(".tm-caption")) {
          const note = document.createElement("span");
          note.className = "tm-caption";
          note.textContent = WORDS.photoMissing;
          slide.appendChild(note);
        }
      }, { once: true });
    });
    card.querySelectorAll("video").forEach(video => {
      video.addEventListener("error", () => {
        const slide = video.closest(".tm-slide");
        if (!slide) return;
        slide.innerHTML = '<img alt="" src="' + standInPhoto(i) + '">' +
                          '<span class="tm-caption">' + WORDS.videoMissing + "</span>";
      }, { once: true });
    });
  }
  function wireCompare(box) {
    const handle = box.querySelector(".tm-compare-handle");
    let lastPointer = "mouse";
    function setSplit(percent) {
      const at = clamp(percent, 0, 100);
      box.style.setProperty("--split", at + "%");
      handle.setAttribute("aria-valuenow", Math.round(at));
      box.splitAt = at;
    }
    function splitFrom(event) {
      const r = box.getBoundingClientRect();
      return ((event.clientX - r.left) / (r.width || 1)) * 100;
    }
    let dragging = false;
    box.addEventListener("pointerdown", e => { lastPointer = e.pointerType || "mouse"; });
    handle.addEventListener("pointerdown", e => {
      dragging = true;
      handle.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    handle.addEventListener("pointermove", e => { if (dragging) setSplit(splitFrom(e)); });
    const letGo = e => {
      dragging = false;
      try { handle.releasePointerCapture(e.pointerId); } catch (err) {}
    };
    handle.addEventListener("pointerup", letGo);
    handle.addEventListener("pointercancel", letGo);
    if (SETTINGS.compareClickToMove) {
      box.addEventListener("click", e => {
        if (lastPointer === "touch" || e.target.closest(".tm-compare-handle")) return;
        setSplit(splitFrom(e));
      });
    }
    handle.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft")  { setSplit(box.splitAt - SETTINGS.compareStep); e.preventDefault(); }
      if (e.key === "ArrowRight") { setSplit(box.splitAt + SETTINGS.compareStep); e.preventDefault(); }
    });
    setSplit(SETTINGS.compareStartsAt);
  }
  function showSlide(card, want) {
    const slides = card.querySelectorAll(".tm-slide").length;
    const at = SETTINGS.mediaLoop
      ? (want % slides + slides) % slides
      : clamp(want, 0, slides - 1);
    card.slideAt = at;
    card.querySelector(".tm-track").style.transform = "translateX(" + (-at * 100) + "%)";
    showCaption(card, at);
    card.querySelectorAll(".tm-dot").forEach((dot, k) => {
      dot.classList.toggle("is-on", k === at);
      if (k === at) dot.setAttribute("aria-current", "true"); else dot.removeAttribute("aria-current");
    });
    if (!SETTINGS.mediaLoop) {
      const prev = card.querySelector(".is-prev"), next = card.querySelector(".is-next");
      if (prev) prev.disabled = at === 0;
      if (next) next.disabled = at === slides - 1;
    }
    playTheRightVideo();
  }
  function showCaption(card, at) {
    const boxes = card.querySelectorAll(".tm-slideCaption");
    if (!boxes.length) return;
    const want = (card.captions && card.captions[at]) || "";
    if (boxes[0].textContent === want) return;
    clearTimeout(card.captionTimer);
    boxes.forEach(box => box.classList.add("tm-fading"));
    card.captionTimer = setTimeout(() => {
      boxes.forEach(box => {
        box.textContent = want;
        box.classList.remove("tm-fading");
      });
    }, SETTINGS.captionFadeMs);
  }
  function playTheRightVideo() {
    bringPictures();
    cards.forEach((card, i) => {
      const showing = i === front() && parseFloat(card.style.opacity || 0) > 0.05;
      card.querySelectorAll(".tm-slide").forEach((slide, k) => {
        const video = slide.querySelector("video");
        if (!video) return;
        if (SETTINGS.videoPreloadFront && !onAMeteredLine() && video.preload !== "auto" &&
            Math.abs(i - front()) <= SETTINGS.videoPreloadCards) {
          video.preload = "auto";
        }
        if (showing && k === card.slideAt && SETTINGS.videoAutoplay) {
          const started = video.play();
          if (started && started.catch) started.catch(() => {});
        } else {
          video.pause();
        }
      });
    });
  }
  let picturesFrom = 0;
  function bringPictures() {
    if (!holdPictures) return;
    if (front() >= 0) picturesFrom = front();
    cards.forEach((card, i) => {
      if (card.picturesIn || Math.abs(i - picturesFrom) > SETTINGS.picturesAhead) return;
      card.picturesIn = true;
      card.querySelectorAll("img[data-src]").forEach(img => {
        img.loading = "eager";
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
      });
    });
  }
  bringPictures();
  function roomForCard() {
    return host.clientHeight;
  }
  function roomBesideThePicture(card, win) {
    const inner = card.querySelector(".tm-inner");
    const box = getComputedStyle(inner);
    let taken = 0;
    Array.prototype.forEach.call(inner.children, kid => {
      if (kid === win) return;
      const edges = getComputedStyle(kid);
      taken += kid.getBoundingClientRect().height +
               parseFloat(edges.marginTop) + parseFloat(edges.marginBottom);
    });
    return inner.clientHeight - parseFloat(box.paddingTop) -
           parseFloat(box.paddingBottom) - taken;
  }
  function measurePages(card) {
    const win   = card.querySelector(".tm-textwindow");
    const pages = card.querySelector(".tm-textpages");
    const pager = card.querySelector(".tm-pager");
    const first = pages.querySelector("p");
    if (!first) return;
    if (getComputedStyle(card).visibility === "hidden") {
      card.needsMeasuring = true;
      return;
    }
    card.needsMeasuring = false;
    const lineHeight = parseFloat(getComputedStyle(first).lineHeight) || 20;
    const wanted = parseFloat(getComputedStyle(card).getPropertyValue("--card-text-lines")) || 6;
    let lines = wanted;
    if (host.classList.contains("is-big")) {
      const hadPager = pager.classList.contains("is-on");
      pager.classList.add("is-on");
      win.style.height = "0px";
      const spare = roomBesideThePicture(card, win);
      pager.classList.toggle("is-on", hadPager);
      lines = clamp(Math.floor(spare / lineHeight), SETTINGS.cardMinLines, wanted);
    } else if (SETTINGS.cardFitsWindow) {
      const hadPager = pager.classList.contains("is-on");
      pager.classList.add("is-on");
      win.style.height = "0px";
      const everythingElse = card.getBoundingClientRect().height;
      pager.classList.toggle("is-on", hadPager);
      const spare = roomForCard() - everythingElse;
      lines = clamp(Math.floor(spare / lineHeight), SETTINGS.cardMinLines, wanted);
    }
    const pageHeight = Math.round(lineHeight * Math.max(1, lines));
    const fullHeight = pages.scrollHeight;
    card.pageHeight = pageHeight;
    card.pageCount = SETTINGS.pageLongText
      ? Math.max(1, Math.ceil(fullHeight / pageHeight))
      : 1;
    win.style.height = Math.min(fullHeight, pageHeight) + "px";
    card.pageAt = Math.min(card.pageAt, card.pageCount - 1);
    pager.classList.toggle("is-on", card.pageCount > 1);
    showPage(card, card.pageAt);
  }
  function grow(card) {
    if (!card.classList.contains("is-peek")) return;
    card.classList.remove("is-peek");
    card.classList.add("is-grown");
    setTimeout(() => {
      measurePages(card);
      card.dispatchEvent(new CustomEvent("card:grew", { bubbles: true }));
    }, SETTINGS.peekGrowMs);
  }
  function peek(card, on) {
    if (!card) return;
    card.classList.toggle("is-peek", !!on);
    if (on) card.classList.remove("is-grown");
  }
  function showPage(card, want) {
    const at = clamp(want, 0, card.pageCount - 1);
    card.pageAt = at;
    card.querySelector(".tm-textpages").style.transform = "translateY(" + (-at * card.pageHeight) + "px)";
    card.querySelector(".tm-prevpage").disabled = at === 0;
    card.querySelector(".tm-nextpage").disabled = at >= card.pageCount - 1;
    const win = card.querySelector(".tm-textwindow");
    win.classList.toggle("is-paged", card.pageCount > 1);
    win.classList.toggle("has-more", at < card.pageCount - 1);
    const dots = win.querySelector(".tm-pageDots");
    if (dots.childElementCount !== card.pageCount) {
      dots.innerHTML = card.pageCount > 1 ? new Array(card.pageCount + 1).join("<i></i>") : "";
    }
    Array.prototype.forEach.call(dots.children, (dot, n) => dot.classList.toggle("is-on", n === at));
  }
  function swipePages(card) {
    const win = card.querySelector(".tm-textwindow");
    let from = null;
    win.addEventListener("touchstart", e => {
      from = card.pageCount > 1 && e.touches.length === 1 ? e.touches[0].clientY : null;
    }, { passive: true });
    win.addEventListener("touchend", e => {
      if (from === null) return;
      const moved = e.changedTouches[0].clientY - from;
      from = null;
      if (Math.abs(moved) >= SETTINGS.pageSwipe) showPage(card, card.pageAt + (moved < 0 ? 1 : -1));
    }, { passive: true });
  }
  cards.forEach(measurePages);
  addEventListener("resize", () => cards.forEach(measurePages));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => cards.forEach(measurePages));
  }
  const veilBox = veil;
  const GLIDE_EASE = "cubic-bezier(.22,.61,.36,1)";
  let bigOn = false, bigAt = -1, changing = 0, gliding = 0;
  const roomToGrow = () =>
    SETTINGS.cardCanGrow &&
    window.innerWidth  >= SETTINGS.cardGrowsFrom &&
    window.innerHeight >= SETTINGS.cardGrowsAbove;
  const wantsStillness = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function hushVideo(card) {
    const playing = [];
    if (!card) return playing;
    card.querySelectorAll("video").forEach(video => {
      if (!video.paused && !video.ended) { playing.push(video); video.pause(); }
    });
    return playing;
  }
  let measuringRest = 0;
  function lateMeasure(except) {
    clearTimeout(measuringRest);
    const rest = cards.filter(c => c !== except);
    const idle = window.requestIdleCallback ||
                 (fn => setTimeout(() => fn({ timeRemaining: () => 8 }), 60));
    measuringRest = setTimeout(() => {
      const next = () => idle(deadline => {
        let did = 0;
        while (rest.length && (did < 4 || deadline.timeRemaining() > 4)) {
          measurePages(rest.shift());
          did++;
          if (did >= 8) break;
        }
        if (rest.length) next();
      });
      next();
    }, SETTINGS.cardGrowMs);
  }
  function glide(card, from, to) {
    const s = card.style;
    const mine = ["position", "margin", "transform", "left", "top",
                  "width", "height", "transition"];
    const letGo = () => mine.forEach(p => s.removeProperty(p));
    const held = hushVideo(card);
    letGo();
    s.transition = "none";
    s.position = "fixed"; s.margin = "0"; s.transform = "none";
    s.left = from.left + "px"; s.top = from.top + "px";
    s.width = from.width + "px"; s.height = from.height + "px";
    void card.offsetWidth;
    s.transition = ["left", "top", "width", "height"]
      .map(p => p + " " + SETTINGS.cardGrowMs + "ms " + GLIDE_EASE).join(", ");
    s.left = to.left + "px"; s.top = to.top + "px";
    s.width = to.width + "px"; s.height = to.height + "px";
    clearTimeout(gliding);
    setTimeout(() => card.classList.remove("is-changing"),
               Math.round(SETTINGS.cardGrowMs * 0.6));
    gliding = setTimeout(() => {
      letGo();
      if (held.length) playTheRightVideo();
      wake();
    }, SETTINGS.cardGrowMs);
  }
  function setBig(on, i, quiet) {
    if (typeof i !== "number" || i < 0) i = bigAt >= 0 ? bigAt : front();
    const card = cards[i];
    if (!card || on === bigOn) return;
    if (on && !roomToGrow()) return;
    bigOn = on;
    bigAt = on ? i : -1;
    veilBox.classList.toggle("is-on", on);
    onBig(on, i);
    if (on) onOpen(i);
    const button = card.querySelector(".tm-grow");
    if (button) {
      button.setAttribute("aria-pressed", on ? "true" : "false");
      button.title = on ? WORDS.shrinkCard : WORDS.growCard;
      button.setAttribute("aria-label", button.title);
    }
    if (quiet || wantsStillness()) {
      host.classList.toggle("is-big", on);
      card.classList.remove("is-changing");
      cards.forEach(measurePages);
      wake();
      return;
    }
    card.classList.add("is-changing");
    clearTimeout(changing);
    changing = setTimeout(() => {
      const from = card.getBoundingClientRect();
      host.classList.toggle("is-big", on);
      measurePages(card);
      const to = card.getBoundingClientRect();
      glide(card, from, to);
      lateMeasure(card);
      wake();
    }, SETTINGS.cardGrowFadeMs);
  }
  return {
    cards:      cards,
    setBig:     setBig,
    isBig:      () => bigOn,
    roomToGrow: roomToGrow,
    measureOne: measurePages,
    showSlide:  showSlide,
    showPage:   showPage,
    playTheRightVideo: playTheRightVideo,
    peek:       peek,
  };
};
