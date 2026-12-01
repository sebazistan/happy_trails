/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
  const DEFAULTS = {
    speed:          2,
    scrollSpeed:    240,
    leastTravel:    900,
    mostTravel:     5200,
    betweenCards:   520,
    settleFirst:    420,
    growWait:      460,
    lookAhead:      true,
    linkWord:       "play",
  };
  let wired = false;
  function begin() {
    if (wired) return;
    const TRAIL = window.TRAIL;
    if (!TRAIL || !TRAIL.deck || !TRAIL.stops || !TRAIL.pageAtStop) return;
    if (!window.HappyTrailsPace) return;
    const button = document.getElementById("tm-play");
    if (!button) return;
    wired = true;
    const asked = Object.assign({}, window.HappyTrailsPace.DEFAULTS, DEFAULTS,
                                (TRAIL.SETTINGS && TRAIL.SETTINGS.autoplay) || {});
    const RATES = { scrollSpeed: 1 };
    const KEEP = { speed: 1, wordsPerMinute: 1 };
    const SETTINGS = {};
    const pace = asked.speed || 1;
    for (const k in asked) {
      if (typeof asked[k] !== "number" || KEEP[k]) SETTINGS[k] = asked[k];
      else if (RATES[k]) SETTINGS[k] = asked[k] * pace;
      else SETTINGS[k] = asked[k] / pace;
    }
    const WORDS = TRAIL.WORDS || {};
    const deck = TRAIL.deck;
    const still = () => window.matchMedia &&
                        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const note = document.createElement("div");
    note.className = "tm-tourNote";
    note.id = "tm-tourNote";
    note.setAttribute("role", "status");
    const row = document.getElementById("tm-stepper");
    const rowBack = document.getElementById("tm-stepBack");
    const rowOn = document.getElementById("tm-stepOn");
    const joinsTheRow = !!(row && rowBack && rowOn);
    const stopBtn = document.createElement("button");
    stopBtn.type = "button";
    stopBtn.className = "tm-step tm-stop";
    stopBtn.id = "tm-stop";
    stopBtn.title = WORDS.stopTour || "Stop the tour";
    stopBtn.setAttribute("aria-label", stopBtn.title);
    stopBtn.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">' +
        '<rect x="6.6" y="6.6" width="10.8" height="10.8" rx="2"/></svg>';
    if (joinsTheRow) row.insertBefore(stopBtn, rowOn.nextSibling);
    let back = null, on = null, count = null;
    if (!joinsTheRow) {
      const arrow = (way, d, label) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tm-tourStep is-" + way;
        b.title = label; b.setAttribute("aria-label", label);
        b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" ' +
          'stroke="currentColor" stroke-width="2.4" stroke-linecap="round" ' +
          'stroke-linejoin="round"><path d="' + d + '"/></svg>';
        return b;
      };
      back = arrow("back", "M15 5 8 12l7 7", WORDS.tourBack || "Previous");
      on = arrow("on", "M9 5l7 7-7 7", WORDS.tourOn || "Next");
      count = document.createElement("b");
      note.appendChild(back);
      note.appendChild(count);
      note.appendChild(on);
    }
    const how = document.createElement("span");
    how.textContent = WORDS.tourEscape || "Press Esc to leave autoplay";
    note.appendChild(how);
    function sayWhere(n, of) {
      if (!count) return;
      count.hidden = !of;
      count.textContent = of ? (WORDS.tourAt || "{n} of {of}")
                                 .replace("{n}", n).replace("{of}", of) : "";
    }
    let running = false, tween = 0, jump = 0, held = false;
    const clock = window.HappyTrailsPace.clock();
    const later = (fn, ms) => clock.at(ms, fn);
    const clearAll = () => clock.clear();
    const hold = ms => (running ? clock.wait(ms) : Promise.resolve());
    function holdTour(on) {
      if (!running || held === !!on) return;
      held = !!on;
      if (held) clock.pause(); else clock.resume();
      if (window.HappyTrailsEdge) window.HappyTrailsEdge.hold(held);
      button.classList.toggle("is-on", !held);
      button.setAttribute("aria-pressed", held ? "false" : "true");
      button.title = held ? (WORDS.tourGoOn || "Carry on")
                          : (WORDS.tourHold || "Pause the tour");
      button.setAttribute("aria-label", button.title);
      how.textContent = held
        ? (WORDS.tourHeld || "Paused — press play to carry on")
        : (WORDS.tourEscape || "Press Esc to leave autoplay");
    }
    stopBtn.addEventListener("click", e => { e.stopPropagation(); stop(); });
    function toggle() {
      if (!running) start(false);
      else holdTour(!held);
    }
    function step(by) {
      if (!running) return;
      jump = by;
      clearAll();
      clock.cut();
    }
    if (back) back.addEventListener("click", e => { e.stopPropagation(); step(-1); });
    if (on) on.addEventListener("click", e => { e.stopPropagation(); step(1); });
    if (joinsTheRow) {
      document.addEventListener("click", e => {
        if (!running) return;
        const hit = e.target.closest && e.target.closest("#tm-stepBack, #tm-stepOn");
        if (!hit || hit.disabled) return;
        e.stopPropagation();
        e.preventDefault();
        step(hit.id === "tm-stepBack" ? -1 : 1);
      }, true);
    }
    function glideTo(y) {
      return new Promise(done => {
        const from = window.scrollY;
        const gap = Math.round(y) - from;
        if (!running || !gap) { done(); return; }
        if (still()) { window.scrollTo(0, from + gap); done(); return; }
        const ms = Math.max(SETTINGS.leastTravel,
                   Math.min(SETTINGS.mostTravel,
                            Math.abs(gap) / SETTINGS.scrollSpeed * 1000));
        const began = performance.now();
        const step = now => {
          if (!running) { done(); return; }
          const t = Math.min(1, (now - began) / ms);
          const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          window.scrollTo(0, Math.round(from + gap * e));
          if (t < 1) tween = requestAnimationFrame(step); else done();
        };
        tween = requestAnimationFrame(step);
      });
    }
    function fetchAhead(i) {
      if (!SETTINGS.lookAhead) return;
      if (TRAIL.onAMeteredLine && TRAIL.onAMeteredLine()) return;
      const card = deck.cards[i];
      if (!card || card.fetchedAhead) return;
      card.fetchedAhead = true;
      card.querySelectorAll("img[src]").forEach(img => {
        const ahead = new Image();
        ahead.decoding = "async";
        ahead.src = img.getAttribute("src");
      });
    }
    function readCard(i) {
      const card = deck.cards[i];
      if (!card) return null;
      if (deck.measureOne) deck.measureOne(card);
      const plan = window.HappyTrailsPace &&
                   window.HappyTrailsPace.plan(card, SETTINGS);
      return plan ? Object.assign({ card: card }, plan) : null;
    }
    let wantBig = false;
    async function showCard(i) {
      TRAIL.openCard(i, true);
      await hold(SETTINGS.settleFirst);
      if (!running) return;
      if (wantBig && deck.isBig && !deck.isBig() && deck.setBig) {
        deck.setBig(true, i);
        await hold(SETTINGS.growWait);
        if (!running) return;
      }
      const it = readCard(i);
      if (!it) return;
      if (deck.showPage) deck.showPage(it.card, 0);
      if (deck.showSlide) deck.showSlide(it.card, 0);
      if (window.HappyTrailsEdge) window.HappyTrailsEdge.draw(it.card, it.dwell);
      const turn = (count, move) => {
        window.HappyTrailsPace.moments(count, it.dwell).forEach(m => {
          later(() => { if (running) move(m.j); }, m.at);
        });
      };
      turn(it.pages, j => deck.showPage(it.card, j));
      turn(it.slides, j => deck.showSlide(it.card, j));
      await hold(it.dwell);
      if (deck.isBig) wantBig = deck.isBig();
      if (window.HappyTrailsEdge) window.HappyTrailsEdge.clear(it.card);
    }
    async function walk(fromTheTop) {
      const live = TRAIL.liveStops();
      if (!live.length) { stop(); return; }
      const here = TRAIL.nearestStop();
      let from = fromTheTop ? 0 : Math.max(0, live.indexOf(here.at));
      let n = from;
      while (n < live.length) {
        if (!running) return;
        jump = 0;
        const i = live[n];
        sayWhere(n + 1, live.length);
        if (back) back.disabled = n <= 0;
        await glideTo(TRAIL.pageAtStop(i));
        if (!running) return;
        if (live[n + 1] !== undefined) fetchAhead(live[n + 1]);
        if (!jump) await showCard(i);
        if (!running) return;
        if (TRAIL.putAway) await TRAIL.putAway(i, true); else TRAIL.closeCard(i);
        if (!running) return;
        if (!jump) await hold(SETTINGS.betweenCards);
        n = jump ? Math.max(0, Math.min(live.length - 1, n + jump)) : n + 1;
      }
      if (running) stop();
    }
    function start(fromTheTop) {
      if (running) return;
      running = true;
      if (TRAIL.autoLoad && !TRAIL.isAutoLoad()) TRAIL.autoLoad(true);
      button.classList.add("is-on");
      button.setAttribute("aria-pressed", "true");
      button.title = WORDS.tourHold || "Pause the tour";
      button.setAttribute("aria-label", button.title);
      stopBtn.title = WORDS.stopTour || "Stop the tour";
      stopBtn.setAttribute("aria-label", stopBtn.title);
      (joinsTheRow ? row : document.body).appendChild(note);
      requestAnimationFrame(() => note.classList.add("is-on"));
      document.body.classList.add("tm-touring");
      if (row) row.classList.add("is-touring");
      walk(fromTheTop);
    }
    function stop() {
      if (!running) return;
      holdTour(false);
      running = false;
      wantBig = false;
      clearAll();
      if (tween) cancelAnimationFrame(tween);
      tween = 0;
      if (window.HappyTrailsEdge) window.HappyTrailsEdge.clear();
      button.classList.remove("is-on");
      button.setAttribute("aria-pressed", "false");
      button.title = WORDS.playTour || "Play the trail";
      button.setAttribute("aria-label", button.title);
      note.classList.remove("is-on");
      setTimeout(() => {
        if (note.parentNode) note.parentNode.removeChild(note);
        if (row) row.classList.remove("is-touring");
      }, 260);
      document.body.classList.remove("tm-touring");
      if (TRAIL.putAwayAll) TRAIL.putAwayAll(); else TRAIL.closeAllCards();
    }
    button.addEventListener("click", toggle);
    const asks = new RegExp("(^|[?&])" + SETTINGS.linkWord + "($|[=&])");
    if (asks.test(location.search)) setTimeout(() => start(true), 900);
    const typing = e => {
      const n = e.target;
      return !!n && (n.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName));
    };
    document.addEventListener("keydown", e => {
      if (typing(e)) return;
      if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        e.stopPropagation();
        toggle();
        return;
      }
      if (!running) return;
      if (e.key === "Escape") { e.stopPropagation(); stop(); return; }
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"]
          .indexOf(e.key) >= 0) stop();
    }, true);
    window.addEventListener("wheel", () => { if (running) stop(); }, { passive: true });
    window.addEventListener("touchstart", () => { if (running) stop(); }, { passive: true });
    document.addEventListener("trail:handover", () => { if (running) stop(); });
  }
  document.addEventListener("trail:ready", begin);
  window.addEventListener("load", () => setTimeout(begin, 0));
})();
