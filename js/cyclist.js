/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
  var S = {
    height:        57,
    sitOn:         0.5,
    flipAt:        0.12,
    flipAfterMs:   1100,
    flipAtOnce:    0.62,
    flipSoonMs:     260,
    flipHoldMs:    1600,
    flipShowMs:    260,
    stopAfterMs:   420,
    footDownMs:    260,
    stillBelow:    0.04,
    wheelieEvery: 10000,
    wheelieOdds:   0.012,
    wheelieOnStart: 0.62,
    wheelieAfterStop: 2600,
    wheelieMs:     980,
    wheelieDeg:    26,
    lookAhead:     0.004
  };
  function hire() {
    var rig = window.HappyTrailsRig;
    if (!rig) return null;
    return rig.player("cyclist", { height: S.height });
  }
  var LAYERS = ["cy-spin", "cy-flip", "cy-tip", "cy-sit"];
  function start() {
    var T = window.TRAIL;
    var walker = document.getElementById("tm-walker");
    var compass = document.getElementById("tm-compass");
    if (!T || !walker || !compass || !T.pointAtFraction) return;
    var bike = hire();
    if (!bike) return;
    var layers = {}, parent = walker;
    LAYERS.forEach(function (name) {
      var d = document.createElement("div");
      d.className = "cy-layer " + name;
      parent.appendChild(d);
      parent = layers[name] = d;
    });
    var spin = layers["cy-spin"], flip = layers["cy-flip"], tip = layers["cy-tip"];
    parent.appendChild(bike.el);
    var vb = (bike.el.getAttribute("viewBox") || "0 0 100 100").split(/[\s,]+/).map(Number);
    bike.el.setAttribute("width", vb[2]);
    bike.el.setAttribute("height", vb[3]);
    bike.el.style.width = vb[2] + "px";
    bike.el.style.height = vb[3] + "px";
    bike.el.style.left = ((vb[0] - bike.anchor.x) * bike.scale).toFixed(2) + "px";
    bike.el.style.top = ((vb[1] - bike.anchor.y) * bike.scale).toFixed(2) + "px";
    bike.el.style.transform = "scale(" + bike.scale.toFixed(5) + ")";
    document.documentElement.style.setProperty("--cy-turn", S.flipShowMs + "ms");
    var riding = false, ticking = false;
    var rolledSoFar = 0, lastAt = null, flipped = false, flippedAtMs = 0;
    var movedAt = 0, footDown = 1, wheelieAt = -99999, wheelieFrom = 0;
    var wasStopped = true, wrongSince = 0, hasRidden = false;
    var lastMs = 0;
    window.CYCLIST = {
      settings: S,
      riding: function () { return riding; },
      wheelie: function () { wheelieFrom = performance.now(); wheelieAt = wheelieFrom; },
      look: function () {
        return { rolled: rolledSoFar, flipped: flipped, foot: footDown,
                 scale: bike.scale, height: bike.height };
      },
      rider: function () { return bike; }
    };
    compass.classList.add("cy-hint");
    compass.addEventListener("click", function () {
      riding = !riding;
      walker.classList.toggle("is-riding", riding);
      compass.classList.toggle("is-riding", riding);
      if (riding) { lastAt = null; lastMs = 0; hasRidden = false; wake(); }
    });
    function wake() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    function frame(now) {
      if (!riding) { ticking = false; return; }
      var gap = lastMs ? Math.min(64, now - lastMs) : 16.7;
      lastMs = now;
      var at = T.where();
      var zoom = T.zoomNow();
      sitOnTheLine();
      if (lastAt === null) lastAt = at;
      var rolled = (at - lastAt) * T.length * zoom;
      lastAt = at;
      rolledSoFar += rolled;
      var speed = Math.abs(rolled);
      if (speed > S.stillBelow) movedAt = now;
      var stopped = now - movedAt > S.stopAfterMs;
      var wantFoot = stopped ? 1 : 0;
      var ease = Math.min(1, gap / S.footDownMs);
      footDown += (wantFoot - footDown) * ease;
      var a = T.pointAtFraction(Math.max(0, at - S.lookAhead));
      var b = T.pointAtFraction(Math.min(1, at + S.lookAhead));
      var hx = b.x - a.x, hy = b.y - a.y;
      var heading = (Math.abs(hx) + Math.abs(hy)) < 0.0001 ? 0
                  : Math.atan2(hy, hx) * 180 / Math.PI;
      var facing = Math.cos(heading * Math.PI / 180);
      var wantFlip = flipped ? facing < S.flipAt : facing < -S.flipAt;
      var wrongBy = flipped ? facing : -facing;
      if (wantFlip !== flipped) {
        if (!wrongSince) wrongSince = now;
        var waitFor = !hasRidden ? 0
                    : wrongBy > S.flipAtOnce ? S.flipSoonMs
                    : S.flipAfterMs;
        if (now - wrongSince >= waitFor &&
            (!hasRidden || now - flippedAtMs > S.flipHoldMs)) {
          var quietly = !hasRidden;
          flipped = wantFlip;
          flippedAtMs = now;
          wrongSince = 0;
          if (quietly) {
            flip.style.transition = "none";
            flip.style.transform = wantFlip ? "scaleX(-1)" : "scaleX(1)";
            void flip.offsetWidth;
            flip.style.transition = "";
          }
        }
      } else {
        wrongSince = 0;
      }
      if (!stopped && wasStopped &&
          now - wheelieAt > S.wheelieAfterStop &&
          Math.random() < S.wheelieOnStart) {
        wheelieAt = now; wheelieFrom = now;
      } else if (!stopped && now - wheelieAt > S.wheelieEvery &&
                 Math.random() < S.wheelieOdds) {
        wheelieAt = now; wheelieFrom = now;
      }
      wasStopped = stopped;
      var wheelieAge = (now - wheelieFrom) / S.wheelieMs;
      var lift = 0;
      if (wheelieAge >= 0 && wheelieAge <= 1) {
        var u = wheelieAge < 0.25 ? wheelieAge / 0.25
              : wheelieAge < 0.55 ? 1
              : 1 - (wheelieAge - 0.55) / 0.45;
        lift = S.wheelieDeg * (u * u * (3 - 2 * u));
      }
      var turn = flipped ? heading - 180 : heading;
      spin.style.transform = "rotate(" + turn.toFixed(2) + "deg)";
      flip.style.transform = flipped ? "scaleX(-1)" : "scaleX(1)";
      tip.style.transform = "rotate(" + (-lift).toFixed(2) + "deg)";
      bike.footDown(footDown);
      bike.moveTo(rolledSoFar);
      hasRidden = true;
      requestAnimationFrame(frame);
    }
    var sitAt = -1;
    function sitOnTheLine() {
      var outline = document.getElementById("tm-trailOutline");
      var toScreen = bike.el.getScreenCTM();
      if (!outline || !toScreen || !outline.getScreenCTM) return;
      var here = Math.hypot(toScreen.a, toScreen.b) / bike.scale;
      if (!here) return;
      if (Math.abs(here - sitAt) < sitAt * 0.02) return;
      var wide = parseFloat(getComputedStyle(outline).strokeWidth) *
                 outline.getScreenCTM().a;
      if (!wide) return;
      sitAt = here;
      layers["cy-sit"].style.transform =
        "translateY(" + (wide * S.sitOn / here).toFixed(2) + "px)";
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(start, 60); });
  } else {
    setTimeout(start, 60);
  }
})();
