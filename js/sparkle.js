/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
  var SETTINGS = {
    presses:      5,
    withinMs:     2000,
    showMs:       5000,
    fadeMs:       600,
    letterLagMs:  70,
    confetti:     240,
    emitMs:       3200,
    gravity:      0.00045,
    drag:         0.0009,
    burstSpeed:   1.1,
    spreadDeg:    38,
    pieceMin:     6,
    pieceMax:     13,
    colours: ["#ce1126", "#007a3d", "#ffffff", "#111111", "#f5b82e", "#e8537a"],
    reducedMs:    3000
  };
  var CODES = [70, 82, 69, 69, 32, 80, 65, 76, 69, 83, 84, 73, 78, 69, 33];
  var compass = document.getElementById("ht-compass");
  if (!compass) return;
  var stamps = [];
  var showing = false;
  compass.addEventListener("click", function () {
    var now = Date.now();
    stamps = stamps.filter(function (t) { return now - t < SETTINGS.withinMs; });
    stamps.push(now);
    if (stamps.length < SETTINGS.presses || showing) return;
    stamps = [];
    show();
  });
  function build() {
    var stage = document.createElement("div");
    stage.className = "sp-stage";
    stage.setAttribute("aria-hidden", "true");
    var words = String.fromCharCode.apply(null, CODES).split(" ");
    var n = 0;
    words.forEach(function (word) {
      var line = document.createElement("div");
      line.className = "sp-word";
      word.split("").forEach(function (ch) {
        var span = document.createElement("span");
        span.className = "sp-letter";
        span.textContent = ch;
        span.style.setProperty("--sp-hue", SETTINGS.colours[n % 4]);
        span.style.animationDelay = (n * SETTINGS.letterLagMs) + "ms";
        line.appendChild(span);
        n++;
      });
      stage.appendChild(line);
    });
    return stage;
  }
  function confettiOn(canvas, endAt) {
    var ctx = canvas.getContext("2d");
    var scale = window.devicePixelRatio || 1;
    var w = 0, h = 0;
    function size() {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * scale; canvas.height = h * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    }
    size();
    window.addEventListener("resize", size);
    var pieces = [], born = 0, start = performance.now(), last = start, raf = 0;
    function launch(i) {
      var fromLeft = i % 2 === 0;
      var aim = (fromLeft ? -60 : -120) +
                (Math.random() - 0.5) * 2 * SETTINGS.spreadDeg;
      var speed = SETTINGS.burstSpeed * (0.55 + Math.random() * 0.6);
      var rad = aim * Math.PI / 180;
      pieces.push({
        x: fromLeft ? 0 : w, y: h,
        vx: Math.cos(rad) * speed, vy: Math.sin(rad) * speed,
        size: SETTINGS.pieceMin + Math.random() * (SETTINGS.pieceMax - SETTINGS.pieceMin),
        colour: SETTINGS.colours[Math.floor(Math.random() * SETTINGS.colours.length)],
        spin: Math.random() * 6.28, spinBy: (Math.random() - 0.5) * 0.02,
        flip: Math.random() * 6.28, flipBy: 0.004 + Math.random() * 0.008
      });
    }
    function frame(now) {
      var dt = Math.min(48, now - last); last = now;
      var due = Math.min(SETTINGS.confetti,
                         Math.floor(SETTINGS.confetti * (now - start) / SETTINGS.emitMs));
      while (born < due) launch(born++);
      ctx.clearRect(0, 0, w, h);
      pieces.forEach(function (p) {
        p.vy += SETTINGS.gravity * dt;
        p.vx -= p.vx * SETTINGS.drag * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.spin += p.spinBy * dt; p.flip += p.flipBy * dt;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin);
        ctx.scale(1, Math.cos(p.flip));
        ctx.fillStyle = p.colour;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      });
      if (now < endAt) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return function stop() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }
  function show() {
    showing = true;
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var stage = build();
    var stopConfetti = function () {};
    if (still) {
      stage.classList.add("is-still");
    } else {
      var canvas = document.createElement("canvas");
      canvas.className = "sp-confetti";
      stage.appendChild(canvas);
      stopConfetti = confettiOn(canvas, performance.now() + SETTINGS.showMs);
    }
    document.body.appendChild(stage);
    requestAnimationFrame(function () { stage.classList.add("is-on"); });
    var holdMs = still ? SETTINGS.reducedMs : SETTINGS.showMs;
    setTimeout(function () { stage.classList.remove("is-on"); }, holdMs);
    setTimeout(function () {
      stopConfetti();
      if (stage.parentNode) stage.parentNode.removeChild(stage);
      showing = false;
    }, holdMs + SETTINGS.fadeMs);
  }
})();
