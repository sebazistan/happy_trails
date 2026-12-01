/* Happy Trails. Published without its comments; the source has them. */
window.HappyTrailsHello = function (opts) {
  "use strict";
  opts = opts || {};
  const WORDS = Object.assign({
    kicker:  "Every multi-use trail in the GTA",
    title:   "Welcome to Happy Trails",
    body:    "Drag to move the map, scroll to zoom. Green is a trail you can " +
             "ride today; purple is one that ought to exist. Click a waypoint " +
             "to see what is there.",
    go:      "Continue",
    goLabel: "Close this and go to the map",
    hold:    "Hold this open",
    unhold:  "Let it carry on",
  }, opts.words || {});
  const SETTINGS = Object.assign({
    stay:      9200,
    leave:     380,
    remember:  "happy-trails:hello:1",
    host:      null,
  }, opts.settings || {});
  const STILL = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function beenHere() {
    try { return window.localStorage.getItem(SETTINGS.remember) === "1"; }
    catch (e) { return false; }
  }
  function rememberIt() {
    try { window.localStorage.setItem(SETTINGS.remember, "1"); }
    catch (e) {   }
  }
  if (beenHere()) return null;
  const veil = document.createElement("div");
  veil.id = "ht-hello";
  veil.setAttribute("role", "dialog");
  veil.setAttribute("aria-modal", "true");
  veil.setAttribute("aria-labelledby", "ht-helloTitle");
  veil.innerHTML =
    '<div class="ht-helloBox">' +
      '<div class="ht-helloArt" aria-hidden="true">' +
        '<span class="ht-blob is-1"></span><span class="ht-blob is-2"></span>' +
        '<span class="ht-blob is-3"></span><span class="ht-blob is-4"></span>' +
      '</div>' +
      '<svg class="ht-helloEdge" aria-hidden="true" focusable="false">' +
        '<rect class="ht-helloRun" pathLength="1"></rect>' +
      '</svg>' +
      '<div class="ht-helloText">' +
        '<div class="ht-helloKicker"></div>' +
        '<h2 id="ht-helloTitle"></h2>' +
        '<p></p>' +
        '<div class="ht-helloRow">' +
          '<button class="ht-helloHold" type="button">' +
            '<svg class="ht-helloHoldStop" viewBox="0 0 24 24" aria-hidden="true">' +
              '<rect x="6" y="5" width="4.4" height="14" rx="1.4"/>' +
              '<rect x="13.6" y="5" width="4.4" height="14" rx="1.4"/></svg>' +
            '<svg class="ht-helloHoldGo" viewBox="0 0 24 24" aria-hidden="true">' +
              '<path d="M8 5.2v13.6L19 12z"/></svg>' +
          '</button>' +
          '<button class="ht-helloGo" type="button"></button>' +
        '</div>' +
      '</div>' +
    '</div>';
  const box = veil.querySelector(".ht-helloBox");
  box.setAttribute("tabindex", "-1");
  const edge = veil.querySelector(".ht-helloEdge");
  const run = veil.querySelector(".ht-helloRun");
  const go = veil.querySelector(".ht-helloGo");
  const holdBtn = veil.querySelector(".ht-helloHold");
  veil.querySelector(".ht-helloKicker").textContent = WORDS.kicker;
  veil.querySelector("#ht-helloTitle").textContent = WORDS.title;
  veil.querySelector(".ht-helloText p").textContent = WORDS.body;
  go.textContent = WORDS.go;
  go.setAttribute("aria-label", WORDS.goLabel);
  veil.style.setProperty("--hello-draw", SETTINGS.stay + "ms");
  veil.style.setProperty("--hello-leave", SETTINGS.leave + "ms");
  (SETTINGS.host || document.body).appendChild(veil);
  function cutTheEdge() {
    const wide = box.offsetWidth, tall = box.offsetHeight;
    if (!wide || !tall) return;
    const look = getComputedStyle(box);
    const thick = parseFloat(getComputedStyle(run).strokeWidth) || 2;
    const rim = parseFloat(look.borderTopWidth) || 0;
    const round = parseFloat(look.borderTopLeftRadius) || 22;
    edge.style.left = edge.style.top = (-rim) + "px";
    edge.style.width = wide + "px";
    edge.style.height = tall + "px";
    edge.setAttribute("viewBox", "0 0 " + wide + " " + tall);
    run.setAttribute("x", thick / 2);
    run.setAttribute("y", thick / 2);
    run.setAttribute("width", Math.max(0, wide - thick));
    run.setAttribute("height", Math.max(0, tall - thick));
    run.setAttribute("rx", Math.max(0, round - thick / 2));
  }
  let left = false;
  function leave() {
    if (left) return;
    left = true;
    rememberIt();
    veil.classList.add("is-going");
    clearTimeout(stillTimer);
    window.removeEventListener("resize", cutTheEdge);
    if (watching) watching.disconnect();
    document.removeEventListener("keydown", onKey, true);
    setTimeout(() => {
      if (veil.parentNode) veil.parentNode.removeChild(veil);
      if (opts.onClose) opts.onClose();
    }, SETTINGS.leave + 60);
  }
  function onKey(e) {
    if (e.key === "Escape") { e.stopPropagation(); leave(); }
  }
  let held = false, stillTimer = 0, stillFrom = 0, stillLeft = SETTINGS.stay;
  function holdIt(on) {
    if (left || held === on) return;
    held = on;
    veil.classList.toggle("is-held", held);
    holdBtn.title = held ? WORDS.unhold : WORDS.hold;
    holdBtn.setAttribute("aria-label", holdBtn.title);
    holdBtn.setAttribute("aria-pressed", held ? "true" : "false");
    if (!STILL) return;
    if (held) {
      clearTimeout(stillTimer);
      stillLeft -= Date.now() - stillFrom;
    } else {
      stillFrom = Date.now();
      stillTimer = setTimeout(leave, Math.max(0, stillLeft));
    }
  }
  holdBtn.title = WORDS.hold;
  holdBtn.setAttribute("aria-label", WORDS.hold);
  holdBtn.setAttribute("aria-pressed", "false");
  go.addEventListener("click", leave);
  holdBtn.addEventListener("click", e => { e.stopPropagation(); holdIt(!held); });
  veil.addEventListener("click", e => { if (e.target === veil) leave(); });
  document.addEventListener("keydown", onKey, true);
  window.addEventListener("resize", cutTheEdge, { passive: true });
  run.addEventListener("animationend", leave);
  if (STILL) {
    veil.classList.add("is-still");
    stillFrom = Date.now();
    stillTimer = setTimeout(leave, SETTINGS.stay);
  }
  cutTheEdge();
  let watching = null;
  if (typeof ResizeObserver === "function") {
    watching = new ResizeObserver(() => cutTheEdge());
    watching.observe(box);
  } else if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(cutTheEdge);
  }
  requestAnimationFrame(() => {
    cutTheEdge();
    veil.classList.add("is-here");
    try { box.focus({ preventScroll: true }); } catch (e) { box.focus(); }
  });
  return { close: leave, node: veil };
};
