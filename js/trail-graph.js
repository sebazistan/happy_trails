/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
  const SETTINGS = {
    reach:      26,
    nameLift:   14,
    slack:      3,
    settle:     220,
    slopeOver:  0.006,
    slopeShow:  0.5,
    steepAt:    9,
    steepMost:  1.0,
    steepCurve: 2.6,
    colourStops: 48,
  };
  let wired = false;
  function begin() {
    if (wired) return;
    const TRAIL = window.TRAIL;
    const graph = document.getElementById("tm-profile");
    if (!TRAIL || !graph || !TRAIL.stops || !TRAIL.goToFraction) return;
    if (graph.style.display === "none") return;
    const dots = Array.prototype.slice.call(graph.querySelectorAll(".tm-wpdot"));
    if (!dots.length) return;
    dots.forEach((dot, i) => { dot.dataset.stop = i; });
    const name = document.createElement("button");
    name.type = "button";
    name.className = "tm-wpname";
    name.setAttribute("aria-hidden", "true");
    name.tabIndex = -1;
    graph.appendChild(name);
    let at = -1;
    function show(i) {
      if (i === at) return;
      if (at >= 0 && dots[at]) dots[at].classList.remove("is-near");
      at = i;
      if (i < 0) { name.classList.remove("is-on"); return; }
      const dot = dots[i];
      dot.classList.add("is-near");
      name.textContent = TRAIL.stops[i].title;
      name.style.left = dot.style.left;
      name.style.top = "calc(" + dot.style.top + " - " + SETTINGS.nameLift + "px)";
      name.classList.add("is-on");
    }
    function nearest(x) {
      const box = graph.getBoundingClientRect();
      let best = -1, gap = SETTINGS.reach;
      dots.forEach((dot, i) => {
        if (dot.hidden || dot.style.display === "none") return;
        if (!dot.offsetParent) return;
        const mid = box.left + (parseFloat(dot.style.left) / 100) * box.width;
        const off = Math.abs(x - mid);
        if (off < gap) { gap = off; best = i; }
      });
      return best;
    }
    let dragging = false, began = 0, moved = false, letGo = 0;
    const whereIn = x => {
      const box = graph.getBoundingClientRect();
      return box.width ? Math.min(1, Math.max(0, (x - box.left) / box.width)) : 0;
    };
    graph.addEventListener("pointerdown", e => {
      if (e.target === name) return;
      if (e.button != null && e.button !== 0) return;
      dragging = true; moved = false; began = e.clientX;
      clearTimeout(letGo);
      graph.setPointerCapture && graph.setPointerCapture(e.pointerId);
      graph.classList.add("is-dragging");
      e.preventDefault();
    });
    graph.addEventListener("pointermove", e => {
      if (!dragging) { show(nearest(e.clientX)); return; }
      if (!moved && Math.abs(e.clientX - began) < SETTINGS.slack) return;
      if (!moved) { moved = true; TRAIL.scrubbing(true); graph.classList.add("is-reading"); }
      const f = whereIn(e.clientX);
      TRAIL.goToFraction(f);
      saySlope(f);
    });
    function release(e) {
      if (!dragging) return;
      dragging = false;
      graph.classList.remove("is-dragging");
      graph.classList.remove("is-reading");
      if (moved) {
        letGo = setTimeout(() => TRAIL.scrubbing(false), SETTINGS.settle);
      } else if (e && at >= 0) {
        if (TRAIL.byHand) TRAIL.byHand();
        TRAIL.goToStop(at, true);
      }
      moved = false;
    }
    graph.addEventListener("pointerup", release);
    graph.addEventListener("pointercancel", release);
    graph.addEventListener("pointerleave", () => {
      show(-1);
      release(null);
    });
    name.addEventListener("click", e => {
      e.stopPropagation();
      if (TRAIL.byHand) TRAIL.byHand();
      if (at >= 0) TRAIL.goToStop(at, true);
    });
    function colourByGround() {
      if (!SETTINGS.steepAt || !TRAIL.metresAt || !TRAIL.perMetre) return;
      const svg = graph.querySelector("svg");
      const whole = graph.querySelector(".tm-whole");
      if (!svg || !whole) return;
      const d = whole.getAttribute("d") || "";
      const n = (d.replace(/[ML]/g, " ").trim().split(/\s+/).length) / 2;
      if (n < 4) return;
      if (!whole.dataset.calmInk) whole.dataset.calmInk = getComputedStyle(whole).stroke;
      const calm = whole.dataset.calmInk;
      const warm = getComputedStyle(graph).getPropertyValue("--steep-ink").trim()
                   || "rgb(232,80,58)";
      const rgb = text => {
        const t = String(text).trim();
        const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);
        if (hex) {
          const h = hex[1].length === 3 ? hex[1].replace(/./g, c => c + c) : hex[1];
          return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
        }
        const m = t.match(/-?[\d.]+/g);
        return m && m.length >= 3 ? m.slice(0, 3).map(Number) : [255, 255, 255];
      };
      const a = rgb(calm), b = rgb(warm);
      const between = t => "rgb(" + a.map((v, i) =>
        Math.round(v + (b[i] - v) * t)).join(",") + ")";
      const across = (TRAIL.length / (n - 1)) * TRAIL.perMetre;
      const steps = Math.min(SETTINGS.colourStops, n - 1);
      const svgNS = "http://www.w3.org/2000/svg";
      let defs = svg.querySelector("defs");
      if (!defs) { defs = document.createElementNS(svgNS, "defs"); svg.insertBefore(defs, svg.firstChild); }
      const was = defs.querySelector("#tm-groundFade");
      if (was) was.remove();
      const grad = document.createElementNS(svgNS, "linearGradient");
      grad.setAttribute("id", "tm-groundFade");
      grad.setAttribute("x1", "0"); grad.setAttribute("y1", "0");
      grad.setAttribute("x2", "1"); grad.setAttribute("y2", "0");
      for (let k = 0; k <= steps; k++) {
        const at = k / steps;
        const w = 1 / (steps * 2);
        const up = TRAIL.metresAt(Math.min(1, at + w)) - TRAIL.metresAt(Math.max(0, at - w));
        const run = across * (n - 1) * Math.min(1, at + w) - across * (n - 1) * Math.max(0, at - w);
        const grade = run ? Math.abs(up / run * 100) : 0;
        let t = Math.max(0, Math.min(1, grade / SETTINGS.steepAt));
        t = Math.pow(t, SETTINGS.steepCurve);
        const stop = document.createElementNS(svgNS, "stop");
        stop.setAttribute("offset", at.toFixed(4));
        stop.setAttribute("stop-color", between(t * SETTINGS.steepMost));
        grad.appendChild(stop);
      }
      defs.appendChild(grad);
      whole.style.stroke = "url(#tm-groundFade)";
    }
    colourByGround();
    const slope = document.createElement("div");
    slope.className = "tm-slope";
    slope.setAttribute("aria-hidden", "true");
    graph.appendChild(slope);
    function saySlope(f) {
      if (!TRAIL.metresAt || !TRAIL.perMetre) return;
      const half = SETTINGS.slopeOver / 2;
      const a = Math.max(0, f - half), b = Math.min(1, f + half);
      const across = (b - a) * TRAIL.length * TRAIL.perMetre;
      const up = TRAIL.metresAt(b) - TRAIL.metresAt(a);
      const grade = across ? up / across * 100 : 0;
      slope.textContent = Math.abs(grade) < SETTINGS.slopeShow
        ? (TRAIL.WORDS.level || "level")
        : (grade > 0 ? "+" : "\u2212") + Math.abs(grade).toFixed(1) + "%";
      slope.classList.toggle("is-up", grade >= SETTINGS.slopeShow);
      slope.classList.toggle("is-down", grade <= -SETTINGS.slopeShow);
      slope.style.left = (f * 100).toFixed(2) + "%";
    }
    graph.tabIndex = 0;
    graph.setAttribute("role", "slider");
    graph.setAttribute("aria-label", TRAIL.WORDS.graphLabel || "Position along the trail");
    graph.addEventListener("keydown", e => {
      const live = TRAIL.liveStops();
      if (!live.length) return;
      const here = live.indexOf(TRAIL.nearestStop().at);
      let want = null;
      if (e.key === "ArrowLeft"  || e.key === "ArrowDown") want = live[Math.max(0, here - 1)];
      else if (e.key === "ArrowRight" || e.key === "ArrowUp") want = live[Math.min(live.length - 1, here + 1)];
      else if (e.key === "Home") want = live[0];
      else if (e.key === "End")  want = live[live.length - 1];
      else return;
      e.preventDefault();
      if (TRAIL.byHand) TRAIL.byHand();
      if (want !== undefined) TRAIL.goToStop(want, true);
    });
    wired = true;
    graph.classList.add("is-live");
  }
  document.addEventListener("trail:ready", begin);
  window.addEventListener("load", () => setTimeout(begin, 0));
})();
