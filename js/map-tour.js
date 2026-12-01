/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
  const DEFAULTS = {
    speed:         3,
    closeness:     1.55,
    restsAt:       [0.34, 0.42],
    restsAtPhone:  [0.5, 0.3],
    phoneWidth:    860,
    shuffle:       true,
    flyMs:         1500,
    betweenCards:  520,
    settleFirst:   520,
    growWait:      460,
  };
  let wired = false;
  function begin() {
    if (wired) return;
    const HT = window.HT && window.HT.tour;
    if (!HT || !window.HappyTrailsPace) return;
    const button = document.getElementById("ht-play");
    if (!button) return;
    wired = true;
    const asked = Object.assign({}, window.HappyTrailsPace.DEFAULTS, DEFAULTS,
                                HT.settings.mapTour || {});
    const S = {};
    const pace = asked.speed || 1;
    for (const k in asked) {
      S[k] = (typeof asked[k] === "number" && k !== "speed" && k !== "wordsPerMinute"
              && k !== "closeness" && k !== "phoneWidth")
           ? asked[k] / pace : asked[k];
    }
    const WORDS = HT.words;
    const row = document.getElementById("ht-stepper");
    const back = document.getElementById("ht-stepBack");
    const on = document.getElementById("ht-stepOn");
    const count = document.getElementById("ht-stepCount");
    if (!row || !back || !on || !count) return;
    button.title = WORDS.playTour || "Tour the network";
    button.setAttribute("aria-label", button.title);
    back.title = WORDS.tourBack || "Previous";
    back.setAttribute("aria-label", back.title);
    on.title = WORDS.tourOn || "Next";
    on.setAttribute("aria-label", on.title);
    const stopBtn = document.getElementById("ht-stop");
    if (!stopBtn) return;
    stopBtn.title = WORDS.stopTour || "Stop the tour";
    stopBtn.setAttribute("aria-label", stopBtn.title);
    const note = document.createElement("div");
    note.className = "tm-tourNote";
    note.id = "ht-tourNote";
    note.setAttribute("role", "status");
    const how = document.createElement("span");
    how.textContent = WORDS.tourEscape || "Press Esc to leave the tour";
    note.appendChild(how);
    let running = false, tween = 0, jump = 0, held = false;
    const clock = window.HappyTrailsPace.clock();
    const later = (fn, ms) => clock.at(ms, fn);
    const clearAll = () => clock.clear();
    const hold = ms => (running ? clock.wait(ms) : Promise.resolve());
    function holdTour(state) {
      if (!running || held === !!state) return;
      held = !!state;
      if (held) clock.pause(); else clock.resume();
      if (window.HappyTrailsEdge) window.HappyTrailsEdge.hold(held);
      button.classList.toggle("is-on", !held);
      button.setAttribute("aria-pressed", held ? "false" : "true");
      button.title = held ? (WORDS.tourGoOn || "Carry on")
                          : (WORDS.tourHold || "Pause the tour");
      button.setAttribute("aria-label", button.title);
      how.textContent = held
        ? (WORDS.tourHeld || "Paused — press play to carry on")
        : (WORDS.tourEscape || "Press Esc to leave the tour");
    }
    stopBtn.addEventListener("click", e => { e.stopPropagation(); stop(); });
    function toggle() {
      if (!running) start();
      else holdTour(!held);
    }
    function step(by) {
      if (!running) return;
      jump = by;
      clearAll();
      clock.cut();
    }
    let at = -1;
    function sayWhere() {
      const live = HT.liveFeatures();
      const k = live.indexOf(at);
      if (k < 0) { count.classList.remove("is-said"); return; }
      count.hidden = false;
      count.textContent = (WORDS.tourAt || "{n} / {of}")
        .replace("{n}", k + 1).replace("{of}", live.length);
      count.classList.add("is-said");
    }
    async function hop(by) {
      const live = HT.liveFeatures();
      if (!live.length) return;
      const open = HT.openAt ? HT.openAt() : -1;
      let k = live.indexOf(open >= 0 ? open : at);
      if (k < 0) k = by > 0 ? -1 : live.length;
      k = Math.max(0, Math.min(live.length - 1, k + by));
      at = live[k];
      sayWhere();
      await HT.putAway(true);
      await flyTo(HT.features()[at], true);
      HT.show(at);
    }
    const arrow = by => e => {
      e.stopPropagation();
      if (running) step(by); else hop(by);
    };
    back.addEventListener("click", arrow(-1));
    on.addEventListener("click", arrow(1));
    document.addEventListener("click", e => {
      if (running) return;
      if (!e.target.closest || !e.target.closest(".ht-feat")) return;
      requestAnimationFrame(() => { at = HT.openAt ? HT.openAt() : -1; sayWhere(); });
    });
    sayWhere();
    const still = () => window.matchMedia &&
                        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function flyTo(f, always) {
      return new Promise(done => {
        if (!running && !always) { done(); return; }
        const narrow = window.innerWidth <= S.phoneWidth;
        const rests = narrow ? S.restsAtPhone : S.restsAt;
        const box = HT.stage();
        const hold = { x: box.width * rests[0], y: box.height * rests[1] };
        const want = HT.fitScale() * HT.featuredFrom() * S.closeness;
        const from = { x: HT.view.x, y: HT.view.y, scale: HT.view.scale };
        const wasOn = { x: (hold.x - from.x) / from.scale,
                        y: (hold.y - from.y) / from.scale };
        const place = (mx, my, scale) => {
          const at = { x: hold.x - mx * scale, y: hold.y - my * scale, scale: scale };
          HT.settle(at);
          HT.jumpTo(at);
        };
        if (still()) { place(f.x, f.y, want); done(); return; }
        const began = performance.now();
        const step = now => {
          if (!running && !always) { done(); return; }
          const t = Math.min(1, (now - began) / S.flyMs);
          const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          place(wasOn.x + (f.x - wasOn.x) * e,
                wasOn.y + (f.y - wasOn.y) * e,
                from.scale * Math.pow(want / from.scale, e));
          if (t < 1) tween = requestAnimationFrame(step); else done();
        };
        tween = requestAnimationFrame(step);
      });
    }
    let wantBig = false;
    async function showCard(i) {
      HT.show(i);
      await hold(S.settleFirst);
      if (!running) return;
      const card = HT.deck().cards[i];
      if (!card) return;
      const deck = HT.deck();
      if (wantBig && deck.isBig && !deck.isBig() && deck.setBig) {
        deck.setBig(true, i);
        await hold(S.growWait);
        if (!running) return;
      }
      HT.deck().measureOne(card);
      const it = window.HappyTrailsPace.plan(card, S);
      if (!it) return;
      HT.deck().showPage(card, 0);
      HT.deck().showSlide(card, 0);
      if (window.HappyTrailsEdge) window.HappyTrailsEdge.draw(card, it.dwell);
      const turn = (howMany, move) => {
        window.HappyTrailsPace.moments(howMany, it.dwell).forEach(m => {
          later(() => { if (running) move(m.j); }, m.at);
        });
      };
      turn(it.pages, j => HT.deck().showPage(card, j));
      turn(it.slides, j => HT.deck().showSlide(card, j));
      await hold(it.dwell);
      if (HT.deck().isBig) wantBig = HT.deck().isBig();
      if (window.HappyTrailsEdge) window.HappyTrailsEdge.clear(card);
    }
    function shuffled(list) {
      const out = list.slice();
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = out[i]; out[i] = out[j]; out[j] = t;
      }
      return out;
    }
    async function fly() {
      const live = S.shuffle ? shuffled(HT.liveFeatures()) : HT.liveFeatures();
      if (!live.length) { stop(); return; }
      let n = 0;
      while (n < live.length) {
        if (!running) return;
        jump = 0;
        const i = live[n];
        at = i;
        count.hidden = false;
        count.textContent = (WORDS.tourAt || "{n} / {of}")
          .replace("{n}", n + 1).replace("{of}", live.length);
        count.classList.add("is-said");
        await flyTo(HT.features()[i]);
        if (!running) return;
        if (!jump) await showCard(i);
        if (!running) return;
        await HT.putAway(true);
        if (!running) return;
        if (!jump) await hold(S.betweenCards);
        n = jump ? Math.max(0, Math.min(live.length - 1, n + jump)) : n + 1;
      }
      if (running) stop();
    }
    function start() {
      if (running) return;
      running = true;
      button.classList.add("is-on");
      button.setAttribute("aria-pressed", "true");
      button.title = WORDS.tourHold || "Pause the tour";
      button.setAttribute("aria-label", button.title);
      stopBtn.title = WORDS.stopTour || "Stop the tour";
      stopBtn.setAttribute("aria-label", stopBtn.title);
      row.classList.add("is-touring");
      row.appendChild(note);
      requestAnimationFrame(() => note.classList.add("is-on"));
      fly();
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
      button.title = WORDS.playTour || "Tour the network";
      button.setAttribute("aria-label", button.title);
      note.classList.remove("is-on");
      setTimeout(() => {
        if (note.parentNode) note.parentNode.removeChild(note);
        row.classList.remove("is-touring");
      }, 260);
      HT.putAway();
      sayWhere();
    }
    button.addEventListener("click", e => {
      e.stopPropagation();
      toggle();
    });
    document.addEventListener("trail:handover", () => { if (running) stop(); });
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
      if (running && e.key === "Escape") { e.stopPropagation(); stop(); }
    }, true);
    if (/(^|[?&])play($|[=&])/.test(location.search)) setTimeout(start, 1200);
  }
  document.addEventListener("map:ready", begin);
  window.addEventListener("load", () => setTimeout(begin, 0));
})();
