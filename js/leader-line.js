/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
  var SETTINGS = {
    leaderInAt: 0.96,
    leaderOutAt: 0.92,
    leaderGone: 0.18,
    leaderDrawMs: 420,
    leaderOutMs: 260,
    leaderOutLead: 0.65,
    leaderBelow: 11,
    leaderClear: 3,
    leaderDrop: 54,
    leaderGap: 0,
    leaderShortest: 14,
    leaderCardLeast: 20,
    leaderCorner: 26,
    leaderDash: 6,
    leaderDashGap: 11,
    leaderMarchMs: 2400,
    leaderMask: 12,
    leaderMaxStep: 100,
    leaderStick: true,
    leaderStickSlack: 40,
    leaderStickStill: 7
  };
  var clamp = function (v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; };
  function leader(opts) {
    var holder = opts.holder;
    var line = opts.line;
    var fade = opts.fade || null;
    var S = {};
    Object.keys(SETTINGS).forEach(function (k) { S[k] = SETTINGS[k]; });
    Object.keys(opts.settings || {}).forEach(function (k) {
      if (opts.settings[k] !== undefined) S[k] = opts.settings[k];
    });
    var held = { key: null, side: -1, along: 0.5, box: null };
    var lineFor = null;
    var progress = 0, forced = false, lastAt = 0, moving = false;
    var calm = !!(window.matchMedia &&
                  window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var drawMs = calm ? 1 : S.leaderDrawMs;
    var outMs  = calm ? 1 : S.leaderOutMs;
    var NS = "http://www.w3.org/2000/svg";
    var curtain = null;
    (function () {
      var svg = line.ownerSVGElement;
      if (!svg) return;
      var defs = svg.querySelector("defs");
      if (!defs) { defs = document.createElementNS(NS, "defs"); svg.insertBefore(defs, svg.firstChild); }
      var mask = document.createElementNS(NS, "mask");
      mask.setAttribute("id", "tm-leaderReveal");
      mask.setAttribute("maskUnits", "userSpaceOnUse");
      mask.setAttribute("x", "-20000"); mask.setAttribute("y", "-20000");
      mask.setAttribute("width", "40000"); mask.setAttribute("height", "40000");
      curtain = document.createElementNS(NS, "path");
      curtain.setAttribute("fill", "none");
      curtain.setAttribute("stroke", "#fff");
      curtain.setAttribute("stroke-width", String(S.leaderMask));
      curtain.setAttribute("stroke-linecap", "butt");
      curtain.setAttribute("pathLength", "1");
      curtain.setAttribute("stroke-dasharray", "1 2");
      curtain.setAttribute("stroke-dashoffset", "1");
      mask.appendChild(curtain);
      defs.appendChild(mask);
      line.setAttribute("mask", "url(#tm-leaderReveal)");
    })();
    var ease = function (t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };
    function circleOf(ring) {
      var pin = ring.querySelector && ring.querySelector(".tm-pin, .tm-dot");
      var box = (pin || ring).getBoundingClientRect();
      return box.height ? box : null;
    }
    function hide() {
      progress = 0; moving = false;
      held.key = null; held.side = -1; held.box = null;
      if (curtain) curtain.setAttribute("stroke-dashoffset", "1");
      holder.classList.remove("is-on");
    }
    function draw(what) {
      var ring = what && what.ring;
      var card = what && what.card;
      var key = what ? what.key : null;
      var shown = what ? what.shown : 0;
      var now = performance.now();
      var dt = lastAt ? clamp(now - lastAt, 0, S.leaderMaxStep) : 16.7;
      lastAt = now;
      if ((what && what.hidden) || !ring || !card ||
          !(ring.getClientRects && ring.getClientRects().length)) {
        lineFor = null; forced = false; hide(); return;
      }
      if (key !== lineFor) { lineFor = key; forced = false; hide(); }
      if (shown < S.leaderGone) forced = false;
      var wanted = !forced && shown >= (progress > 0 ? S.leaderOutAt : S.leaderInAt);
      progress = clamp(progress + (wanted ? dt / drawMs : -dt / outMs), 0, 1);
      var cap = clamp((shown - S.leaderGone) / Math.max(0.01, S.leaderOutAt - S.leaderGone), 0, 1);
      if (progress > cap) progress = cap;
      moving = wanted ? progress < 1 : progress > 0;
      if (!(progress > 0)) { hide(); return; }
      var mine = holder.getBoundingClientRect();
      var box = card.getBoundingClientRect();
      if (!box.width || box.height < S.leaderCardLeast) { holder.classList.remove("is-on"); return; }
      var round = circleOf(ring);
      var anchor = round || ring.getBoundingClientRect();
      var across = round ? Math.max(round.width, round.height) : 0;
      var outside = round ? across / 2 + S.leaderClear : S.leaderBelow;
      var middle = { x: anchor.left + anchor.width / 2 - mine.left,
                     y: anchor.top + anchor.height / 2 - mine.top };
      var g = S.leaderGap;
      var L = box.left - mine.left, R = box.right - mine.left;
      var T = box.top - mine.top, B = box.bottom - mine.top;
      var dropTo = clamp(middle.y + S.leaderDrop, T + 24, B - 24);
      var sides = [
        { x: L - g, y: dropTo },
        { x: R + g, y: dropTo },
        { x: clamp(middle.x, L + 24, R - 24), y: T - g },
        { x: clamp(middle.x, L + 24, R - 24), y: B + g }
      ];
      var side = 0, best = Infinity;
      sides.forEach(function (q, n) {
        var d = (q.x - middle.x) * (q.x - middle.x) +
                (q.y - middle.y) * (q.y - middle.y);
        if (d < best) { best = d; side = n; }
      });
      function cardHasNotMoved() {
        var was = held.box;
        if (!was) return false;
        var near = S.leaderStickStill;
        return Math.abs(was.x - L) < near && Math.abs(was.y - T) < near &&
               Math.abs(was.w - (R - L)) < near && Math.abs(was.h - (B - T)) < near;
      }
      function stillHolds(which) {
        var slack = S.leaderStickSlack;
        var midX = (L + R) / 2, midY = (T + B) / 2;
        if (which === 0) return middle.x < midX + slack;
        if (which === 1) return middle.x > midX - slack;
        if (which === 2) return middle.y < midY + slack;
        return middle.y > midY - slack;
      }
      if (!S.leaderStick) {
        held.side = -1;
      } else if (held.key === key && held.side >= 0 && stillHolds(held.side) &&
                 cardHasNotMoved()) {
        side = held.side;
      } else {
        held.key = key;
        held.side = side;
        held.along = side > 1
          ? (sides[side].x - L) / Math.max(1, R - L)
          : (sides[side].y - T) / Math.max(1, B - T);
        held.box = { x: L, y: T, w: R - L, h: B - T };
      }
      var to = held.side < 0 ? sides[side]
        : side > 1 ? { x: L + held.along * (R - L), y: side === 2 ? T - g : B + g }
                   : { x: side === 0 ? L - g : R + g, y: T + held.along * (B - T) };
      var clearY = Math.max(S.leaderBelow, outside);
      var way = to.y < middle.y ? -1 : 1;
      var from = { x: middle.x, y: middle.y + way * clearY };
      var beyond = (to.y - from.y) * way > 2;
      var corner = (side <= 1 && beyond) ? { x: from.x, y: to.y }
                                         : { x: to.x,   y: from.y };
      var under = from.x > L && from.x < R && from.y > T && from.y < B;
      var hugging = Math.hypot(to.x - middle.x, to.y - middle.y) < outside;
      var run = Math.hypot(to.x - from.x, to.y - from.y);
      if (under || hugging || run < S.leaderShortest) {
        holder.classList.remove("is-on");
        return;
      }
      var at = function (q) { return q.x.toFixed(1) + " " + q.y.toFixed(1); };
      var legA = Math.hypot(corner.x - from.x, corner.y - from.y);
      var legB = Math.hypot(to.x - corner.x, to.y - corner.y);
      var r = Math.min(S.leaderCorner, legA / 2, legB / 2);
      var d;
      if (r < 1) {
        d = "M" + at(from) + " L" + at(to);
      } else {
        var into = { x: corner.x + (from.x - corner.x) / legA * r,
                     y: corner.y + (from.y - corner.y) / legA * r };
        var outOf = { x: corner.x + (to.x - corner.x) / legB * r,
                      y: corner.y + (to.y - corner.y) / legB * r };
        d = "M" + at(from) + " L" + at(into) +
            " Q" + at(corner) + " " + at(outOf) +
            " L" + at(to);
      }
      if (line.getAttribute("d") !== d) {
        line.setAttribute("d", d);
        if (curtain) curtain.setAttribute("d", d);
      }
      if (fade) {
        fade.setAttribute("x1", from.x.toFixed(1));
        fade.setAttribute("y1", from.y.toFixed(1));
        fade.setAttribute("x2", to.x.toFixed(1));
        fade.setAttribute("y2", to.y.toFixed(1));
      }
      var cycle = S.leaderDash + S.leaderDashGap;
      line.style.strokeDasharray = S.leaderDash + " " + S.leaderDashGap;
      line.style.setProperty("--leader-cycle", cycle + "px");
      line.style.setProperty("--leader-march", S.leaderMarchMs + "ms");
      if (curtain) curtain.setAttribute("stroke-dashoffset", (1 - ease(progress)).toFixed(4));
      if (what.wishful !== undefined) {
        holder.classList.toggle("is-wishful", !!what.wishful);
      }
      holder.classList.add("is-on");
    }
    function busy() { return moving; }
    function drawn() { return progress > 0; }
    function retract(lead) {
      return new Promise(function (resolve) {
        if (!(progress > 0)) { resolve(); return; }
        forced = true;
        var share = lead === undefined ? 1 : clamp(lead, 0, 1);
        setTimeout(resolve, Math.round(outMs * progress * share));
      });
    }
    function cancel() { forced = false; }
    return { draw: draw, busy: busy, drawn: drawn, retract: retract,
             cancel: cancel };
  }
  window.HappyTrailsLeader = leader;
})();
