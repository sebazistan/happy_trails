/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
  const SETTINGS = {
    showing:      0.35,
    dialFrom:     180,
    dialFarEnd:   true,
    past:         16,
    back:         8,
    rest:         4,
    last:         1.5,
    coinMs:       620,
    dialMs:       1300,
    stagger:      90,
    cardsThatPlay: ".wt-card",
    staggerMost:  4,
    seenAt:       0.9,
    waitMost:     150,
  };
  const STILL = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (STILL) return;
  const files = new Map();
  function svgFor(src) {
    const known = window.HappyTrailsDials;
    const name = String(src || "").split("/").pop().split("?")[0];
    if (known && known[name]) return Promise.resolve(known[name]);
    if (!files.has(src)) {
      files.set(src, fetch(src)
        .then(r => (r.ok ? r.text() : Promise.reject(new Error(r.status))))
        .catch(() => null));
    }
    return files.get(src);
  }
  function beDial(img) {
    if (img.dataset.lifeOn) return;
    img.dataset.lifeOn = "1";
    svgFor(img.getAttribute("src")).then(text => {
      if (!text) return;
      const holder = document.createElement("span");
      holder.innerHTML = text;
      const svg = holder.querySelector("svg");
      if (!svg) return;
      svg.setAttribute("class", "ht-dial");
      svg.setAttribute("aria-hidden", "true");
      if (img.hasAttribute("width")) svg.setAttribute("width", img.getAttribute("width"));
      if (img.hasAttribute("height")) svg.setAttribute("height", img.getAttribute("height"));
      const needle = svg.querySelector(".ht-needle");
      if (needle) {
        const hub = (needle.dataset.hub || "24 31").split(/[ ,]+/);
        const angle = parseFloat(needle.dataset.angle);
        if (isFinite(angle)) {
          const from = SETTINGS.dialFarEnd && angle > 90 ? 0 : SETTINGS.dialFrom;
          const swing = -(from - angle);
          const way = swing < 0 ? 1 : -1;
          needle.lifeSwing = [swing, way * SETTINGS.past, -way * SETTINGS.back,
                              way * SETTINGS.rest, -way * SETTINGS.last, 0];
          needle.lifeHub = [parseFloat(hub[0]), parseFloat(hub[1])];
        }
      }
      img.replaceWith(svg);
      watch(svg);
      play(svg, 0);
    });
  }
  function seen(node) {
    let n = node, out = 1;
    while (n && n.nodeType === 1) {
      const s = getComputedStyle(n);
      if (s.visibility === "hidden" || s.display === "none") return 0;
      const o = parseFloat(s.opacity);
      if (isFinite(o)) out *= o;
      if (out < 0.02) return 0;
      n = n.parentElement;
    }
    return out;
  }
  function play(node, wait) {
    const dial = node.classList.contains("ht-dial");
    const on = dial ? "is-swinging" : "is-turning";
    if (node.classList.contains(on) || node.dataset.lifeWaiting) return;
    const go = () => {
      node.classList.remove(on);
      void node.getBoundingClientRect();
      node.classList.add(on);
      if (dial) swingNeedle(node);
      setTimeout(() => node.classList.remove(on),
                 (dial ? SETTINGS.dialMs : SETTINGS.coinMs) + 120);
    };
    const whenSeen = () => {
      node.dataset.lifeWaiting = "1";
      let frames = 0;
      const look = () => {
        if (!node.isConnected) { delete node.dataset.lifeWaiting; return; }
        if (seen(node) >= SETTINGS.seenAt || ++frames > SETTINGS.waitMost) {
          delete node.dataset.lifeWaiting;
          go();
          return;
        }
        requestAnimationFrame(look);
      };
      requestAnimationFrame(look);
    };
    if (wait) setTimeout(whenSeen, wait); else whenSeen();
  }
  const SWING_AT = [0, 0.42, 0.60, 0.75, 0.88, 1];
  const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function swingNeedle(svg) {
    const needle = svg.querySelector(".ht-needle");
    if (!needle || !needle.lifeSwing) return;
    const angles = needle.lifeSwing, hub = needle.lifeHub;
    cancelAnimationFrame(needle.lifeFrame);
    const began = performance.now();
    const frame = now => {
      const f = Math.min(1, (now - began) / SETTINGS.dialMs);
      let leg = 0;
      while (leg < SWING_AT.length - 2 && f > SWING_AT[leg + 1]) leg++;
      const t = (f - SWING_AT[leg]) / (SWING_AT[leg + 1] - SWING_AT[leg]);
      const a = angles[leg] + (angles[leg + 1] - angles[leg]) * easeInOut(Math.max(0, Math.min(1, t)));
      needle.setAttribute("transform", "rotate(" + a.toFixed(2) + " " + hub[0] + " " + hub[1] + ")");
      if (f < 1) needle.lifeFrame = requestAnimationFrame(frame);
      else needle.removeAttribute("transform");
    };
    frame(began);
  }
  let watcher = null;
  function watch(node) {
    if (!node.dataset.lifeHover) {
      node.dataset.lifeHover = "1";
      node.addEventListener("pointerenter", () => play(node, 0));
    }
    if (!window.IntersectionObserver) { play(node, 0); return; }
    if (!watcher) {
      watcher = new IntersectionObserver(entries => {
        let nth = 0;
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          play(entry.target,
               Math.min(nth++, SETTINGS.staggerMost) * SETTINGS.stagger);
        });
      }, { threshold: SETTINGS.showing });
    }
    watcher.observe(node);
  }
  function sweep(root) {
    const found = ((root && root.querySelectorAll) ? root : document)
      .querySelectorAll('[data-life="coin"], [data-life="dial"]');
    found.forEach(node => {
      if (node.dataset.life === "dial") beDial(node);
      else if (!node.dataset.lifeOn) { node.dataset.lifeOn = "1"; watch(node); }
    });
  }
  function replay(root) {
    if (!root) return;
    sweep(root);
    let nth = 0;
    root.querySelectorAll('[data-life="coin"], svg.ht-dial').forEach(node => {
      play(node, Math.min(nth++, SETTINGS.staggerMost) * SETTINGS.stagger);
    });
  }
  window.HappyTrailsIconLife = { replay: replay };
  const CARDS_THAT_PLAY = SETTINGS.cardsThatPlay;
  document.addEventListener("pointerover", e => {
    if (e.pointerType === "touch") return;
    const card = e.target.closest && e.target.closest(CARDS_THAT_PLAY);
    if (!card) return;
    if (e.relatedTarget && card.contains(e.relatedTarget)) return;
    let nth = 0;
    card.querySelectorAll('[data-life="coin"], svg.ht-dial').forEach(node =>
      play(node, Math.min(nth++, SETTINGS.staggerMost) * SETTINGS.stagger));
  });
  function begin() {
    sweep(document);
    if (!window.MutationObserver) return;
    let due = 0;
    new MutationObserver(() => {
      clearTimeout(due);
      due = setTimeout(() => sweep(document), 60);
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", begin);
  } else {
    begin();
  }
})();
