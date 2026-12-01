/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
  const SETTINGS = {
    worthKeeping: 0.08,
    worthOffering: 0.1,
    offerFor:     12000,
    deafFor:      900,
    keepEvery:    1200,
    forgetAfter:  30,
    newWord:      "New",
    markAtMost:   6,
    trailKey:     "happy-trails:where:1",
    wishKey:      "happy-trails:wishful-seen:1",
  };
  function read(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function write(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) {   }
  }
  const ARRIVED_ON = location.hash;
  const BOOK_ON_ARRIVAL = (function () {
    try { return JSON.parse(read("happy-trails:where:1") || "{}") || {}; }
    catch (e) { return {}; }
  })();
  function rememberTheTrail() {
    const TRAIL = window.TRAIL;
    if (!TRAIL || !TRAIL.where || !TRAIL.goToFraction) return;
    const mine = location.pathname;
    const all = () => {
      try { return JSON.parse(read(SETTINGS.trailKey) || "{}") || {}; }
      catch (e) { return {}; }
    };
    let due = 0;
    function keep() {
      const at = TRAIL.where();
      const book = all();
      if (at < SETTINGS.worthKeeping) delete book[mine];
      else book[mine] = { at: Math.round(at * 1000) / 1000, on: Date.now() };
      write(SETTINGS.trailKey, JSON.stringify(book));
    }
    addEventListener("scroll", () => {
      clearTimeout(due);
      due = setTimeout(keep, SETTINGS.keepEvery);
    }, { passive: true });
    addEventListener("pagehide", keep);
    if (ARRIVED_ON) return;
    if (TRAIL.where() > SETTINGS.worthOffering) return;
    const was = BOOK_ON_ARRIVAL[mine];
    if (!was || !was.at || was.at < SETTINGS.worthOffering) return;
    if (Date.now() - (was.on || 0) > SETTINGS.forgetAfter * 864e5) return;
    const W = TRAIL.WORDS || {};
    const chip = document.createElement("div");
    chip.className = "tm-resume";
    chip.setAttribute("role", "status");
    chip.innerHTML =
      "<span></span>" +
      '<button class="is-go" type="button"></button>' +
      '<button class="is-no" type="button"></button>';
    chip.querySelector("span").textContent =
      (W.resumeTitle || "Carry on where you left off?");
    chip.querySelector(".is-go").textContent = W.resumeGo || "Resume";
    chip.querySelector(".is-no").textContent = W.resumeNo || "Start again";
    document.body.appendChild(chip);
    requestAnimationFrame(() => chip.classList.add("is-on"));
    let going = 0;
    const away = () => {
      clearTimeout(going);
      chip.classList.remove("is-on");
      setTimeout(() => { if (chip.parentNode) chip.parentNode.removeChild(chip); }, 300);
    };
    chip.querySelector(".is-go").addEventListener("click", () => {
      TRAIL.goToFraction(was.at);
      away();
    });
    chip.querySelector(".is-no").addEventListener("click", () => {
      const book = all();
      delete book[mine];
      write(SETTINGS.trailKey, JSON.stringify(book));
      away();
    });
    going = setTimeout(away, SETTINGS.offerFor);
    setTimeout(() => {
      addEventListener("wheel", away, { passive: true, once: true });
      addEventListener("touchstart", away, { passive: true, once: true });
    }, SETTINGS.deafFor);
  }
  function markWhatIsNew() {
    const cards = Array.prototype.slice.call(document.querySelectorAll(".wt-card"));
    if (!cards.length) return;
    const nameOf = card => {
      const link = card.querySelector(".wt-open");
      return link ? link.getAttribute("href") : null;
    };
    const here = cards.map(nameOf).filter(Boolean);
    if (!here.length) return;
    let before = null;
    try { before = JSON.parse(read(SETTINGS.wishKey) || "null"); }
    catch (e) { before = null; }
    write(SETTINGS.wishKey, JSON.stringify(here));
    if (!Array.isArray(before) || !before.length) return;
    const seen = new Set(before);
    const fresh = cards.filter(card => {
      const name = nameOf(card);
      return name && !seen.has(name);
    });
    if (!fresh.length || fresh.length > SETTINGS.markAtMost) return;
    fresh.forEach(card => {
      const flag = document.createElement("span");
      flag.className = "wt-new";
      flag.textContent = SETTINGS.newWord;
      card.appendChild(flag);
    });
  }
  let started = false;
  function begin() {
    if (started) return;
    const onATrail = document.body.classList.contains("page-trail");
    if (onATrail && !window.TRAIL) return;
    started = true;
    if (onATrail) rememberTheTrail();
    markWhatIsNew();
  }
  document.addEventListener("trail:ready", begin);
  window.addEventListener("load", () => setTimeout(begin, 0));
})();
