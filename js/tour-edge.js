/* Happy Trails. Published without its comments; the source has them. */
window.HappyTrailsEdge = (function () {
  "use strict";
  const SETTINGS = {
    running:  "is-timing",
    holding:  "is-held",
    share:    1,
    leastMs:  1200,
  };
  const marked = new Set();
  function edgeFor(card) {
    let svg = card.querySelector(":scope > .tm-edge");
    if (svg) return svg;
    const NS = "http://www.w3.org/2000/svg";
    svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "tm-edge");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const run = document.createElementNS(NS, "rect");
    run.setAttribute("class", "tm-edgeRun");
    run.setAttribute("pathLength", "1");
    svg.appendChild(run);
    card.insertBefore(svg, card.firstChild);
    return svg;
  }
  function cut(card) {
    const svg = edgeFor(card);
    const run = svg.firstChild;
    const w = card.clientWidth, h = card.clientHeight;
    if (!w || !h) return false;
    const look = getComputedStyle(card);
    const thick = parseFloat(getComputedStyle(run).strokeWidth) || 2;
    const rim = parseFloat(look.borderTopWidth) || 0;
    const round = (parseFloat(look.borderTopLeftRadius) || 16) - rim;
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    run.setAttribute("x", thick / 2);
    run.setAttribute("y", thick / 2);
    run.setAttribute("width", Math.max(0, w - thick));
    run.setAttribute("height", Math.max(0, h - thick));
    run.setAttribute("rx", Math.max(0, round - thick / 2));
    return true;
  }
  let watcher = null;
  function watch(card) {
    if (!window.ResizeObserver) return;
    if (!watcher) {
      watcher = new ResizeObserver(entries => {
        entries.forEach(entry => {
          if (marked.has(entry.target)) cut(entry.target);
        });
      });
    }
    watcher.observe(card);
  }
  function draw(card, ms) {
    if (!card || !(ms > SETTINGS.leastMs)) return;
    const took = Math.round(ms * SETTINGS.share);
    if (!cut(card)) return;
    marked.add(card);
    watch(card);
    card.style.setProperty("--edge-draw", took + "ms");
    card.classList.remove(SETTINGS.running, SETTINGS.holding);
    void card.offsetWidth;
    card.classList.add(SETTINGS.running);
  }
  function hold(on) {
    marked.forEach(card => card.classList.toggle(SETTINGS.holding, !!on));
  }
  function clear(card) {
    const list = card ? [card] : Array.from(marked);
    list.forEach(one => {
      one.classList.remove(SETTINGS.running, SETTINGS.holding);
      marked.delete(one);
      if (watcher) watcher.unobserve(one);
    });
  }
  return { draw: draw, hold: hold, clear: clear, SETTINGS: SETTINGS };
})();
