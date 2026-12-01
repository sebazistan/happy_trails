/* Happy Trails. Published without its comments; the source has them. */
window.HappyTrailsComingSoon = function (canvas) {
  "use strict";
  const SETTINGS = {
    cell:            30,
    cellPhone:       22,
    corner:          14,
    cornerSteps:     6,
    pen:             0.66,
    maxLines:        22,
    startEvery:      0.35,
    startTries:      10,
    straightness:    0.88,
    turnBoth:        0.5,
    sameWay:         0.18,
    edgeMargin:      1.2,
    diagLeg:         [2, 4],
    stubLeast:       2.0,
    leastSteps:      5,
    stubRush:        3.5,
    giveUp:          3,
    afterTurn:       0.4,
    wakeCells:       5,
    wakeMost:        0.26,
    wakeEase:        14,
    wakeGrow:        6,
    wakeReach:       1.45,
    wakeKeep:        0.45,
    wakeSquare:      0.55,
    wakeShy:         0.6,
    plantEvery:      0.09,
    plantTries:      24,
    crowdFrom:       18,
    crowdRush:       0.35,
    crowdMost:       7,
    linkReach:       12,
    linkLeast:       4,
    linkFresh:       6,
    linkStraight:    0.8,
    linkSquare:      0.5,
    linkArrive:      1.2,
    linkDots:        true,
    wantGolf:        3,
    golfEvery:       3.2,
    golfCells:       [2, 4],
    golfLife:        [10, 18],
    golfFade:        0.9,
    golfClear:       0.55,
    dotJunction:    13,
    dotBridge:      12,
    dotPinch:       12.5,
    dotPop:          0.34,
    dotOvershoot:    1.3,
    crossOver:       0.75,
    redEvery:        [4, 9],
    redAtOnce:       3,
    redLife:         [5, 7],
    wishEvery:       [18, 34],
    wishRush:        2.4,
    kinds: {
      trail:   { want: 7, speed: 58, maxLen: 1000, steps: 46, leg: [5, 12],
                 fork: 0.30, forks: 2, apart: 1, hold: 0, plantable: true,
                 width: 16, casing: 26, solid: true },
      wish:    { want: 0, speed: 68, maxLen: 460, steps: 20, leg: [4, 8],
                 fork: 0, forks: 0, apart: 2, hold: 0, plantable: true,
                 width: 16, casing: 26, solid: true },
      lane:    { want: 2, speed: 74, maxLen: 420, steps: 26, leg: [4, 9],
                 fork: 0, forks: 0, apart: 2, hold: 0, plantable: true,
                 width: 8, casing: 0, solid: false },
      unpaved: { want: 1, speed: 52, maxLen: 820, steps: 40, leg: [4, 10],
                 fork: 0.18, forks: 1, apart: 1, hold: 0, plantable: true,
                 width: 16, casing: 26, solid: true },
      construction:
               { want: 1, speed: 66, maxLen: 640, steps: 32, leg: [4, 9],
                 fork: 0, forks: 0, apart: 1, hold: 0, plantable: true,
                 width: 16, casing: 0, solid: true },
      link:    { want: 2, speed: 96, maxLen: 520, steps: 22, leg: [3, 8],
                 fork: 0, forks: 0, apart: 2, hold: 3.5, seeks: true,
                 width: 8, casing: 0, solid: false },
      danger:  { want: 1, speed: 96, maxLen: 520, steps: 22, leg: [3, 8],
                 fork: 0, forks: 0, apart: 2, hold: 3.5, seeks: true,
                 width: 8, casing: 0, solid: false },
      highway: { want: 2, speed: 52, maxLen: 1600, steps: 56, leg: [8, 16],
                 fork: 0, forks: 0, apart: 2, hold: 1.5, straight: 0.95,
                 crossed: true,
                 width: 16, casing: 0, mark: 2, solid: false },
      rail:    { want: 2, speed: 46, maxLen: 1500, steps: 56, leg: [8, 16],
                 fork: 0, forks: 0, apart: 2, hold: 1.5, straight: 0.95,
                 crossed: true,
                 width: 16, casing: 0, mark: 2, tie: 8, solid: false },
      river:   { want: 1, speed: 44, maxLen: 1300, steps: 44, leg: [3, 7],
                 fork: 0, forks: 0, apart: 2, hold: 2.5, straight: 0.55,
                 crossed: true, alwaysOver: true, diag: [3, 7],
                 width: 14, casing: 26, solid: false },
    },
    dashHighway:   [9.14, 18.28],
    dashRail:      [2, 12],
    dotLane:       [0, 17],
    dotBuilding:   [0, 20.78],
    ink: {
      backdrop:    "#1e1e1e",
      trail:       "#4ecf4e",
      trailCasing: "#181a18",
      wish:        "#cc6fff",
      wishCasing:  "#1d1420",
      junction:    "#ffffff",
      bridge:      "#a9ff9c",
      pinch:       "#ff3600",
      lane:        "#4ecf4e",
      unpaved:     "#678c5f",
      building:    "#4ecf4e",
      link:        "#bdbdbd",
      danger:      "#ff3600",
      road:        "#878787",
      highwayLine: "#b2a66b",
      railLine:    "#a8a8a8",
      railTie:     "#a8a8a8",
      riverCore:   "#82afb8",
      riverBank:   "#454a43",
      golf:        "#c25d5d",
    },
    maxStep:       0.05,
    settleFrames:  1400,
    roomAt:        [1400, 560],
    roomLeast:     0.70,
  };
  if (!canvas || !canvas.getContext) return null;
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return null;
  const K = SETTINGS.kinds;
  const INK = SETTINGS.ink;
  const pen = SETTINGS.pen;
  for (const name in K) {
    const k = K[name];
    k.px     = k.width  * pen;
    k.pxCase = (k.casing || 0) * pen;
    k.pxMark = (k.mark   || 0) * pen;
    k.pxTie  = (k.tie    || 0) * pen;
    k.forget = (k.apart || 1) * 2 + 3;
  }
  const DASH = {
    highway: SETTINGS.dashHighway.map(v => v * pen),
    rail:    SETTINGS.dashRail.map(v => v * pen),
    lane:    SETTINGS.dotLane.map(v => v * pen),
    building: SETTINGS.dotBuilding.map(v => v * pen),
  };
  const DOT = {
    junction: SETTINGS.dotJunction * pen / 2,
    bridge:   SETTINGS.dotBridge   * pen / 2,
    pinch:    SETTINGS.dotPinch    * pen / 2,
  };
  const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1],
                [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const turn = (d, by) => (d + by + 8) % 8;
  const pick = list => list[(Math.random() * list.length) | 0];
  const between = (a, b) => a + Math.random() * (b - a);
  const jitter = (v, much) => v * (1 - much + Math.random() * much * 2);
  let lines = [], golf = [], reds = [];
  let taken = new Map();
  let busy = new Map();
  let spread = new Map();
  let W = 0, H = 0, cell = SETTINGS.cell, room = 1, reach = 1;
  let sinceLine = 0, sinceGolf = 0, tillRed = 0, tillWish = 0, clock = 0;
  let running = false, frame = 0, lastAt = 0, visible = true, onScreen = true;
  let wantX = 0, wantY = 0, wakeX = 0, wakeY = 0, wake = 0, wakeOn = false;
  const stillWanted = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wantedOf = n => Math.max(1, Math.round(n * room));
  function measure() {
    const box = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(320, Math.round(box.width));
    H = Math.max(180, Math.round(box.height));
    canvas.width  = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    cell = W < 620 ? SETTINGS.cellPhone : SETTINGS.cell;
    const was = SETTINGS.roomAt;
    room  = Math.max(SETTINGS.roomLeast,
                     Math.min(1.1, Math.sqrt((W * H) / (was[0] * was[1]))));
    reach = Math.max(SETTINGS.roomLeast,
                     Math.min(1.1, Math.hypot(W, H) / Math.hypot(was[0], was[1])));
  }
  const HALF = () => cell / 2;
  const key = (x, y) => Math.round(x / HALF()) + "," + Math.round(y / HALF());
  const claimed = (x, y) => taken.has(key(x, y));
  const edgeOf = (ax, ay, bx, by, dir) =>
        key((ax + bx) / 2, (ay + by) / 2) + "/" + (dir % 4);
  function claim(line, at, ground, edges) {
    for (let i = 0; i < ground.length; i++) {
      taken.set(ground[i], (taken.get(ground[i]) || 0) + 1);
    }
    for (let i = 0; i < edges.length; i++) {
      busy.set(edges[i], (busy.get(edges[i]) || 0) + 1);
    }
    line.claims.push({ at: at, ground: ground, edges: edges });
  }
  function release(c) {
    for (let i = 0; i < c.ground.length; i++) {
      const n = (taken.get(c.ground[i]) || 0) - 1;
      if (n > 0) taken.set(c.ground[i], n); else taken.delete(c.ground[i]);
    }
    for (let i = 0; i < c.edges.length; i++) {
      const n = (busy.get(c.edges[i]) || 0) - 1;
      if (n > 0) busy.set(c.edges[i], n); else busy.delete(c.edges[i]);
    }
  }
  function dropClaims(line, upTo) {
    while (line.claims.length && line.claims[0].at < upTo) {
      release(line.claims.shift());
    }
  }
  const coarse = (x, y) => Math.round(x / cell) + "," + Math.round(y / cell);
  function stamp(line, at, x, y) {
    const k = line.kind + "|" + coarse(x, y);
    spread.set(k, (spread.get(k) || 0) + 1);
    line.marks.push({ at: at, k: k });
    line.near.set(k, (line.near.get(k) || 0) + 1);
    line.recent.push(k);
    while (line.recent.length > K[line.kind].forget) {
      forget(line, line.recent.shift());
    }
  }
  function forget(line, k) {
    const n = (line.near.get(k) || 0) - 1;
    if (n > 0) line.near.set(k, n); else line.near.delete(k);
  }
  function unstamp(line, upTo) {
    while (line.marks.length && line.marks[0].at < upTo) {
      const k = line.marks.shift().k;
      const n = (spread.get(k) || 0) - 1;
      if (n > 0) spread.set(k, n); else spread.delete(k);
    }
  }
  function crowded(kind, x, y, self) {
    const a = K[kind].apart;
    if (!a) return false;
    const cx = Math.round(x / cell), cy = Math.round(y / cell);
    for (let dx = -a; dx <= a; dx++) {
      for (let dy = -a; dy <= a; dy++) {
        const k = kind + "|" + (cx + dx) + "," + (cy + dy);
        const n = spread.get(k);
        if (!n) continue;
        if (!self || n > (self.near.get(k) || 0)) return true;
      }
    }
    return false;
  }
  function wakeBite(x, y) {
    if (wake <= 1) return 0;
    const reach = wake * SETTINGS.wakeReach;
    const off = Math.hypot(x - wakeX, y - wakeY);
    return off >= reach ? 0 : 1 - off / reach;
  }
  const inside = (x, y) => {
    const m = cell * SETTINGS.edgeMargin;
    return x >= m && y >= m && x <= W - m && y <= H - m;
  };
  function open(kind, x, y, fromX, fromY, self, dir) {
    if (!inside(x, y)) return false;
    if (dir >= 0 && busy.has(edgeOf(fromX, fromY, x, y, dir))) return false;
    const mx = (x + fromX) / 2, my = (y + fromY) / 2;
    for (let i = 0; i < golf.length; i++) {
      const g = golf[i];
      if (g.alpha < 0.3) continue;
      const pad = cell * SETTINGS.golfClear;
      const x0 = g.x - pad, x1 = g.x + g.side + pad;
      const y0 = g.y - pad, y1 = g.y + g.side + pad;
      for (let t = 0; t <= 4; t++) {
        const px = fromX + (x - fromX) * t / 4;
        const py = fromY + (y - fromY) * t / 4;
        if (px > x0 && px < x1 && py > y0 && py < y1) return false;
      }
    }
    if (K[kind].solid && (claimed(x, y) || claimed(mx, my))) return false;
    if (crowded(kind, x, y, self || null)) return false;
    return true;
  }
  function newLine(kind, x, y, dir, parent) {
    const k = K[kind];
    const line = {
      kind: kind, grid: [{ x: x, y: y }], pts: [], run: [],
      head: 0, tail: 0, dir: dir, steps: 0,
      legLeft: Math.round(between(k.leg[0], k.leg[1])),
      speed: jitter(k.speed, 0.2) * (0.8 + reach * 0.2),
      maxLen: jitter(k.maxLen, 0.25) * reach,
      maxSteps: Math.round(k.steps * (0.7 + reach * 0.3)),
      tailRush: kind === "wish" ? SETTINGS.wishRush : 1,
      hold: k.hold || 0,
      growing: true, forks: 0, dots: [], cross: [], claims: [],
      target: null, spin: 0, pushed: 0, born: clock, retired: false,
      near: parent ? parent.near : new Map(), marks: [], recent: [],
    };
    claim(line, 0, k.solid ? [key(x, y)] : [], []);
    stamp(line, 0, x, y);
    rebuild(line);
    return line;
  }
  function rebuild(line) {
    const g = line.grid, pts = [];
    const r = Math.min(SETTINGS.corner, cell * 0.45);
    for (let i = 0; i < g.length; i++) {
      if (i === 0 || i === g.length - 1) { pts.push(g[i]); continue; }
      const a = g[i - 1], b = g[i], c = g[i + 1];
      const inLen  = Math.hypot(b.x - a.x, b.y - a.y);
      const outLen = Math.hypot(c.x - b.x, c.y - b.y);
      if (!inLen || !outLen) { pts.push(b); continue; }
      const ix = (b.x - a.x) / inLen,  iy = (b.y - a.y) / inLen;
      const ox = (c.x - b.x) / outLen, oy = (c.y - b.y) / outLen;
      if (Math.abs(ix - ox) < 1e-9 && Math.abs(iy - oy) < 1e-9) { pts.push(b); continue; }
      const ri = Math.min(r, inLen * 0.45), ro = Math.min(r, outLen * 0.45);
      const p0 = { x: b.x - ix * ri, y: b.y - iy * ri };
      const p2 = { x: b.x + ox * ro, y: b.y + oy * ro };
      const angle = Math.acos(Math.max(-1, Math.min(1, ix * ox + iy * oy)));
      const steps = Math.max(2, Math.round(SETTINGS.cornerSteps *
                                           angle / (Math.PI / 2)));
      for (let k = 0; k <= steps; k++) {
        const t = k / steps, u = 1 - t;
        pts.push({ x: u * u * p0.x + 2 * u * t * b.x + t * t * p2.x,
                   y: u * u * p0.y + 2 * u * t * b.y + t * t * p2.y });
      }
    }
    const run = [0];
    for (let i = 1; i < pts.length; i++) {
      run.push(run[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x,
                                       pts[i].y - pts[i - 1].y));
    }
    line.pts = pts; line.run = run;
  }
  const ends = line => line.run.length ? line.run[line.run.length - 1] : 0;
  const walkable = line => K[line.kind].solid && line.kind !== "wish";
  function legFor(line, dir) {
    const k = K[line.kind];
    const span = (dir % 2) ? (k.diag || SETTINGS.diagLeg) : k.leg;
    return Math.round(between(span[0], span[1]));
  }
  function nextWay(line) {
    const k = K[line.kind];
    const keeps = k.straight !== undefined ? k.straight : SETTINGS.straightness;
    let hand;
    if (line.spin && Math.random() > SETTINGS.sameWay) hand = -line.spin;
    else hand = Math.random() < SETTINGS.turnBoth ? 1 : -1;
    line.spin = hand;
    const square = line.dir % 2 === 0;
    if (square) return turn(line.dir, (Math.random() < keeps ? 2 : 1) * hand);
    return turn(line.dir, (Math.random() < keeps ? 1 : 2) * hand);
  }
  function extend(line) {
    const k = K[line.kind];
    if (line.steps >= line.maxSteps) { stopGrowing(line); return false; }
    const at = line.grid[line.grid.length - 1];
    const here = ends(line);
    let go = null;
    if (k.seeks && line.target) {
      const gap = Math.hypot(line.target.x - at.x, line.target.y - at.y);
      if (gap <= cell * SETTINGS.linkArrive) { arrive(line, here); return false; }
      let best = Infinity;
      const ways = [0, 2, -2, 1, -1];
      for (let t = 0; t < ways.length; t++) {
        const d = turn(line.dir, ways[t]);
        const s = DIRS[d];
        const nx = at.x + s[0] * cell, ny = at.y + s[1] * cell;
        if (!open(line.kind, nx, ny, at.x, at.y, line, d)) continue;
        let want = Math.hypot(line.target.x - nx, line.target.y - ny);
        if (ways[t] === 0) want -= cell * SETTINGS.linkStraight;
        if (d % 2) want += cell * SETTINGS.linkSquare;
        if (want < best) { best = want; go = d; }
      }
      if (go === null) { stopGrowing(line); return false; }
    } else {
      if (line.legLeft <= 0) {
        line.dir = nextWay(line);
        line.legLeft = legFor(line, line.dir);
        if (k.fork && Math.random() < k.fork && line.forks < (k.forks || 1) &&
            lines.length < wantedOf(SETTINGS.maxLines)) {
          const away = turn(line.dir, Math.random() < 0.5 ? 2 : -2);
          const s = DIRS[away];
          if (open(line.kind, at.x + s[0] * cell, at.y + s[1] * cell,
                   at.x, at.y, line, away)) {
            lines.push(newLine(line.kind, at.x, at.y, away, line));
            line.forks++;
            line.dots.push({ at: here, born: clock, ink: INK.junction,
                             r: DOT.junction });
          }
        }
      }
      if (wakeBite(at.x, at.y) > 0) {
        let furthest = -Infinity;
        const ways = [0, 2, -2, 1, -1];
        for (let t = 0; t < ways.length; t++) {
          const d = turn(line.dir, ways[t]);
          const st = DIRS[d];
          const nx = at.x + st[0] * cell, ny = at.y + st[1] * cell;
          if (!open(line.kind, nx, ny, at.x, at.y, line, d)) continue;
          let off = Math.hypot(nx - wakeX, ny - wakeY);
          if (ways[t] === 0) off += cell * SETTINGS.wakeKeep;
          if (d % 2) off -= cell * SETTINGS.wakeSquare;
          if (off > furthest) { furthest = off; go = d; }
        }
        if (go !== null) {
          line.pushed = 0;
          line.legLeft = (go % 2) ? legFor(line, go)
                                  : Math.max(line.legLeft, 2);
          if (go !== line.dir) line.spin = 0;
        }
      }
      const ahead = DIRS[line.dir];
      if (go !== null) {
      } else if (open(line.kind, at.x + ahead[0] * cell, at.y + ahead[1] * cell,
               at.x, at.y, line, line.dir)) {
        go = line.dir;
        line.pushed = 0;
      } else {
        if (++line.pushed > SETTINGS.giveUp) { stopGrowing(line); return false; }
        let bestRoom = -Infinity;
        const away = [2, -2, 1, -1];
        const peek = Math.max(3, k.leg[0]);
        for (let t = 0; t < away.length; t++) {
          const d = turn(line.dir, away[t]);
          const s = DIRS[d];
          const nx = at.x + s[0] * cell, ny = at.y + s[1] * cell;
          if (!open(line.kind, nx, ny, at.x, at.y, line, d)) continue;
          const fx = at.x + s[0] * cell * peek, fy = at.y + s[1] * cell * peek;
          let spare = Math.min(fx, fy, W - fx, H - fy);
          if (wake > 1) {
            spare += (Math.hypot(fx - wakeX, fy - wakeY) -
                      Math.hypot(at.x - wakeX, at.y - wakeY)) * SETTINGS.wakeShy;
          }
          if (d % 2 === 0) spare += cell * 2;
          if (line.spin && Math.sign(away[t]) === line.spin) spare -= cell * 3;
          if (spare > bestRoom) { bestRoom = spare; go = d; line.spin = Math.sign(away[t]); }
        }
        if (go === null) { stopGrowing(line); return false; }
        line.legLeft = (go % 2) ? legFor(line, go)
                                : Math.max(2, Math.round(k.leg[0] * SETTINGS.afterTurn));
      }
    }
    const s = DIRS[go];
    const nx = at.x + s[0] * cell, ny = at.y + s[1] * cell;
    line.dir = go;
    line.grid.push({ x: nx, y: ny });
    line.steps++;
    line.legLeft--;
    rebuild(line);
    stamp(line, ends(line), nx, ny);
    claim(line, ends(line),
          k.solid ? [key(nx, ny), key((nx + at.x) / 2, (ny + at.y) / 2)] : [],
          [edgeOf(at.x, at.y, nx, ny, go)]);
    if (K[line.kind].solid) {
      lookForCrossings(line, at, { x: nx, y: ny }, here);
    }
    return true;
  }
  function stopGrowing(line) {
    line.growing = false;
    if (line.steps < SETTINGS.leastSteps) {
      line.hold = 0;
      line.tailRush = SETTINGS.stubRush;
    }
  }
  function arrive(line, here) {
    stopGrowing(line);
    if (SETTINGS.linkDots) {
      line.dots.push({ at: here, born: clock, ink: INK.junction,
                       r: DOT.junction });
    }
  }
  function lookForCrossings(line, a, b, atA) {
    for (let i = 0; i < lines.length; i++) {
      const other = lines[i];
      if (other === line || !K[other.kind].crossed) continue;
      const pts = other.pts, run = other.run;
      for (let q = 1; q < pts.length; q++) {
        if (run[q] < other.tail || run[q - 1] > other.head) continue;
        const hit = meet(a, b, pts[q - 1], pts[q]);
        if (!hit) continue;
        line.cross.push({
          at: atA + Math.hypot(hit.x - a.x, hit.y - a.y),
          x: hit.x, y: hit.y, born: clock,
          over: K[other.kind].alwaysOver ? true
                                         : Math.random() < SETTINGS.crossOver,
        });
      }
    }
  }
  function meet(p1, p2, p3, p4) {
    const d = (p2.x - p1.x) * (p4.y - p3.y) - (p2.y - p1.y) * (p4.x - p3.x);
    if (!d) return null;
    const t = ((p3.x - p1.x) * (p4.y - p3.y) - (p3.y - p1.y) * (p4.x - p3.x)) / d;
    const u = ((p3.x - p1.x) * (p2.y - p1.y) - (p3.y - p1.y) * (p2.x - p1.x)) / d;
    if (t < 0 || t > 1 || u < 0 || u > 1) return null;
    return { x: p1.x + (p2.x - p1.x) * t, y: p1.y + (p2.y - p1.y) * t };
  }
  function startOne() {
    if (lines.length >= wantedOf(SETTINGS.maxLines)) return;
    const count = kind => {
      let n = 0;
      for (let i = 0; i < lines.length; i++) if (lines[i].kind === kind) n++;
      return n;
    };
    const want = [];
    for (const name in K) {
      if (K[name].want && count(name) < wantedOf(K[name].want)) want.push(name);
    }
    if (!want.length) return;
    const kind = pick(want);
    if (K[kind].seeks) placeLink(kind); else place(kind);
  }
  function place(kind) {
    const m = cell * SETTINGS.edgeMargin;
    let best = null, bestRoom = -1;
    for (let go = 0; go < SETTINGS.startTries; go++) {
      const x = Math.round(between(m, W - m) / cell) * cell;
      const y = Math.round(between(m, H - m) / cell) * cell;
      if (!open(kind, x, y, x, y, null, -1)) continue;
      if (wakeBite(x, y) > 0) continue;
      let near = Infinity;
      for (let i = 0; i < lines.length; i++) {
        const g = lines[i].grid;
        for (let q = 0; q < g.length; q += 2) {
          const d = (g[q].x - x) * (g[q].x - x) + (g[q].y - y) * (g[q].y - y);
          if (d < near) near = d;
        }
      }
      if (near > bestRoom) { bestRoom = near; best = { x: x, y: y }; }
    }
    if (!best) return null;
    const line = newLine(kind, best.x, best.y, ((Math.random() * 4) | 0) * 2, null);
    lines.push(line);
    return line;
  }
  function spotOnATrail(notThis) {
    const able = [];
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      if (walkable(l) && l !== notThis && l.head - l.tail > cell * 4) {
        able.push(l);
      }
    }
    if (!able.length) return null;
    const line = pick(able);
    const from = Math.max(line.tail + cell, line.head - cell * SETTINGS.linkFresh);
    const p = pointAt(line, between(from, line.head - cell));
    if (!p) return null;
    return { line: line,
             x: Math.round(p.x / cell) * cell,
             y: Math.round(p.y / cell) * cell };
  }
  function placeLink(kind) {
    const from = spotOnATrail(null);
    if (!from) return null;
    const to = spotOnATrail(from.line);
    if (!to) return null;
    const span = Math.hypot(to.x - from.x, to.y - from.y);
    if (span < cell * SETTINGS.linkLeast || span > cell * SETTINGS.linkReach) {
      return null;
    }
    if (crowded(kind, from.x, from.y, null)) return null;
    let dir = -1, best = Infinity;
    for (let i = 0; i < 8; i += 2) {
      const s = DIRS[i];
      const nx = from.x + s[0] * cell, ny = from.y + s[1] * cell;
      if (!open(kind, nx, ny, from.x, from.y, null, i)) continue;
      const q = Math.hypot(to.x - nx, to.y - ny);
      if (q < best) { best = q; dir = i; }
    }
    if (dir < 0) return null;
    const line = newLine(kind, from.x, from.y, dir, null);
    line.target = { x: to.x, y: to.y };
    if (SETTINGS.linkDots) {
      line.dots.push({ at: 0, born: clock, ink: INK.junction, r: DOT.junction });
    }
    lines.push(line);
    return line;
  }
  const PLANTS = Object.keys(K).filter(name => K[name].plantable);
  function plant(x, y) {
    const kind = pick(PLANTS);
    const cx = Math.round(x / cell) * cell, cy = Math.round(y / cell) * cell;
    for (let go = 0; go < SETTINGS.plantTries; go++) {
      const ring = Math.ceil(Math.sqrt(go));
      const px = cx + Math.round(between(-ring, ring)) * cell;
      const py = cy + Math.round(between(-ring, ring)) * cell;
      if (!open(kind, px, py, px, py, null, -1)) continue;
      makeRoom();
      lines.push(newLine(kind, px, py, ((Math.random() * 4) | 0) * 2, null));
      return true;
    }
    return false;
  }
  function makeRoom() {
    if (lines.length < SETTINGS.crowdFrom + SETTINGS.crowdMost) return;
    let oldest = null;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.retired) continue;
      if (!oldest || line.born < oldest.born) oldest = line;
    }
    if (!oldest) return;
    oldest.retired = true;
    if (oldest.growing) stopGrowing(oldest);
    oldest.hold = 0;
    oldest.tailRush = Math.max(oldest.tailRush, SETTINGS.stubRush);
  }
  function hurrying() {
    const over = lines.length - SETTINGS.crowdFrom;
    return over <= 0 ? 1 : 1 + over * SETTINGS.crowdRush;
  }
  function addGolf() {
    if (golf.length >= wantedOf(SETTINGS.wantGolf)) return;
    const m = cell * SETTINGS.edgeMargin;
    const side = Math.round(between(SETTINGS.golfCells[0],
                                    SETTINGS.golfCells[1])) * cell;
    for (let go = 0; go < 14; go++) {
      const x = Math.round(between(m, W - m - side) / cell) * cell;
      const y = Math.round(between(m, H - m - side) / cell) * cell;
      let clear = true;
      if (wake > 1 &&
          Math.hypot(x + side / 2 - wakeX, y + side / 2 - wakeY) < wake + side) {
        continue;
      }
      for (let i = 0; i < golf.length; i++) {
        const g = golf[i];
        if (x < g.x + g.side + cell && g.x < x + side + cell &&
            y < g.y + g.side + cell && g.y < y + side + cell) { clear = false; break; }
      }
      if (clear) clear = nothingIn(x - cell * 0.7, y - cell * 0.7,
                                   side + cell * 1.4, side + cell * 1.4);
      if (!clear) continue;
      golf.push({ x: x, y: y, side: side, alpha: 0, age: 0,
                  life: between(SETTINGS.golfLife[0], SETTINGS.golfLife[1]) });
      return;
    }
  }
  function nothingIn(x, y, w, h) {
    const hit = (px, py) => px > x && px < x + w && py > y && py < y + h;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const pts = line.pts, run = line.run;
      for (let q = 0; q < pts.length; q++) {
        if (run[q] < line.tail || run[q] > line.head) continue;
        if (hit(pts[q].x, pts[q].y)) return false;
        if (q && hit((pts[q].x + pts[q - 1].x) / 2,
                     (pts[q].y + pts[q - 1].y) / 2)) return false;
      }
    }
    return true;
  }
  function addRed() {
    if (reds.length >= SETTINGS.redAtOnce) return;
    const able = lines.filter(l => walkable(l) && l.head - l.tail > cell * 3);
    if (!able.length) return;
    const line = pick(able);
    reds.push({ line: line, at: between(line.tail + cell, line.head - cell),
                born: clock, life: between(SETTINGS.redLife[0], SETTINGS.redLife[1]) });
  }
  function addWish() {
    for (let i = 0; i < lines.length; i++) if (lines[i].kind === "wish") return;
    place("wish");
  }
  function advance(dt) {
    clock += dt;
    const follows = 1 - Math.exp(-SETTINGS.wakeEase * dt);
    wakeX += (wantX - wakeX) * follows;
    wakeY += (wantY - wakeY) * follows;
    const wants = wakeOn ? Math.min(SETTINGS.wakeCells * cell,
                                    Math.min(W, H) * SETTINGS.wakeMost) : 0;
    wake += (wants - wake) * (1 - Math.exp(-SETTINGS.wakeGrow * dt));
    sinceLine += dt;
    if (sinceLine > SETTINGS.startEvery) { sinceLine = 0; startOne(); }
    sinceGolf += dt;
    if (sinceGolf > SETTINGS.golfEvery) { sinceGolf = 0; addGolf(); }
    tillRed -= dt;
    if (tillRed <= 0) {
      tillRed = between(SETTINGS.redEvery[0], SETTINGS.redEvery[1]);
      addRed();
    }
    tillWish -= dt;
    if (tillWish <= 0) {
      tillWish = between(SETTINGS.wishEvery[0], SETTINGS.wishEvery[1]);
      addWish();
    }
    for (let i = golf.length - 1; i >= 0; i--) {
      const g = golf[i];
      g.age += dt;
      const going = g.age > g.life;
      g.alpha += (going ? -dt : dt) / SETTINGS.golfFade;
      if (g.alpha > 1) g.alpha = 1;
      if (g.alpha <= 0 && going) golf.splice(i, 1);
    }
    const rush = hurrying();
    for (let i = lines.length - 1; i >= 0; i--) {
      const line = lines[i];
      if (line.growing) {
        line.head += line.speed * dt;
        let guard = 0;
        while (line.head > ends(line) && line.growing && guard++ < 20) extend(line);
        if (line.head > ends(line)) line.head = ends(line);
      }
      if (!line.growing && line.hold > 0) {
        line.hold -= dt;
      } else if (!line.growing || ends(line) - line.tail > line.maxLen) {
        line.tail += line.speed * dt * (line.growing ? 1 : line.tailRush) * rush;
      }
      dropClaims(line, line.tail);
      unstamp(line, line.tail);
      while (line.dots.length && line.dots[0].at < line.tail) line.dots.shift();
      while (line.cross.length && line.cross[0].at < line.tail) line.cross.shift();
      if (!line.growing && line.hold <= 0 && line.tail >= line.head) {
        dropClaims(line, Infinity);
        unstamp(line, Infinity);
        while (line.recent.length) forget(line, line.recent.shift());
        lines.splice(i, 1);
      }
    }
    for (let i = reds.length - 1; i >= 0; i--) {
      const r = reds[i];
      if (clock - r.born > r.life || lines.indexOf(r.line) < 0 ||
          r.at < r.line.tail || r.at > r.line.head) reds.splice(i, 1);
    }
  }
  function trace(line, from, to) {
    const pts = line.pts, run = line.run;
    let started = false;
    ctx.beginPath();
    for (let k = 1; k < pts.length; k++) {
      const a = run[k - 1], b = run[k];
      if (b <= from || a >= to) continue;
      const span = b - a || 1;
      const t0 = (Math.max(a, from) - a) / span;
      const t1 = (Math.min(b, to) - a) / span;
      const p = pts[k - 1], q = pts[k];
      if (!started) {
        ctx.moveTo(p.x + (q.x - p.x) * t0, p.y + (q.y - p.y) * t0);
        started = true;
      }
      ctx.lineTo(p.x + (q.x - p.x) * t1, p.y + (q.y - p.y) * t1);
    }
    return started;
  }
  function showing(line) {
    const least = cell * SETTINGS.stubLeast;
    const len = line.head - line.tail;
    return len >= least ? 1 : Math.max(0, len / least);
  }
  function strokeKind(kind, colour, width, dash) {
    if (!(width > 0)) return;
    ctx.strokeStyle = colour;
    ctx.lineWidth = width;
    ctx.setLineDash(dash || []);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.kind !== kind) continue;
      const showy = showing(line);
      if (showy <= 0.02) continue;
      ctx.globalAlpha = showy;
      if (trace(line, line.tail, line.head)) ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.setLineDash([]);
  }
  function pointAt(line, at) {
    const run = line.run, pts = line.pts;
    for (let k = 1; k < run.length; k++) {
      if (run[k] < at) continue;
      const span = run[k] - run[k - 1] || 1;
      const t = (at - run[k - 1]) / span;
      const p = pts[k - 1], q = pts[k];
      return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t };
    }
    return null;
  }
  function popped(born) {
    const t = (clock - born) / SETTINGS.dotPop;
    if (t >= 1) return 1;
    if (t <= 0) return 0;
    const e = 1 - Math.pow(1 - t, 3);
    return e * (1 + (SETTINGS.dotOvershoot - 1) * Math.sin(Math.PI * t));
  }
  function dot(x, y, r, colour) {
    if (r <= 0.2) return;
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  function paint() {
    ctx.fillStyle = INK.backdrop;
    ctx.fillRect(0, 0, W, H);
    strokeKind("river", INK.riverBank, K.river.pxCase);
    strokeKind("river", INK.riverCore, K.river.px);
    for (let i = 0; i < golf.length; i++) {
      const g = golf[i];
      ctx.globalAlpha = Math.max(0, Math.min(1, g.alpha));
      ctx.fillStyle = INK.golf;
      ctx.fillRect(g.x, g.y, g.side, g.side);
      ctx.globalAlpha = 1;
    }
    strokeKind("rail", INK.road, K.rail.px);
    strokeKind("rail", INK.railLine, K.rail.pxMark);
    strokeKind("rail", INK.railTie, K.rail.pxTie, DASH.rail);
    strokeKind("highway", INK.road, K.highway.px);
    strokeKind("highway", INK.highwayLine, K.highway.pxMark, DASH.highway);
    strokeKind("lane", INK.lane, K.lane.px, DASH.lane);
    strokeKind("link", INK.link, K.link.px);
    strokeKind("danger", INK.danger, K.danger.px);
    strokeKind("trail",   INK.trailCasing, K.trail.pxCase);
    strokeKind("unpaved", INK.trailCasing, K.unpaved.pxCase);
    strokeKind("wish",    INK.wishCasing,  K.wish.pxCase);
    strokeKind("trail",   INK.trail,   K.trail.px);
    strokeKind("unpaved", INK.unpaved, K.unpaved.px);
    strokeKind("construction", INK.building, K.construction.px, DASH.building);
    strokeKind("wish",    INK.wish,    K.wish.px);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const showy = showing(line);
      for (let d = 0; d < line.dots.length; d++) {
        const it = line.dots[d];
        if (it.at < line.tail || it.at > line.head) continue;
        const p = pointAt(line, it.at);
        if (p) dot(p.x, p.y, it.r * popped(it.born) * showy, it.ink);
      }
      for (let c = 0; c < line.cross.length; c++) {
        const x = line.cross[c];
        if (!x.over || x.at < line.tail || x.at > line.head) continue;
        dot(x.x, x.y, DOT.bridge * popped(x.born) * showy, INK.bridge);
      }
    }
    for (let i = 0; i < reds.length; i++) {
      const r = reds[i];
      const p = pointAt(r.line, r.at);
      if (p) dot(p.x, p.y, DOT.pinch * popped(r.born), INK.pinch);
    }
  }
  function step(at) {
    if (!running) return;
    const dt = Math.min(SETTINGS.maxStep, (at - lastAt) / 1000 || 0.016);
    lastAt = at;
    advance(dt);
    paint();
    frame = requestAnimationFrame(step);
  }
  function start() {
    if (running || stillWanted) return;
    running = true;
    lastAt = performance.now();
    frame = requestAnimationFrame(step);
  }
  function stop() {
    running = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }
  const shouldRun = () => visible && onScreen;
  const settle = () => { if (shouldRun()) start(); else stop(); };
  function seed() {
    lines = []; golf = []; reds = [];
    taken = new Map(); busy = new Map(); spread = new Map();
    sinceLine = SETTINGS.startEvery; sinceGolf = SETTINGS.golfEvery;
    tillRed = 0.5; tillWish = 3; clock = 0;
    wake = 0; wakeOn = false;
    for (let i = 0; i < SETTINGS.settleFrames; i++) advance(1 / 60);
    paint();
  }
  measure();
  seed();
  document.addEventListener("visibilitychange", () => {
    visible = !document.hidden; settle();
  });
  if (window.IntersectionObserver) {
    new IntersectionObserver(entries => {
      onScreen = entries[0].isIntersecting; settle();
    }, { threshold: 0.02 }).observe(canvas);
  }
  if (!stillWanted) {
    const here = e => {
      if (!wakeOn) { wakeX = e.offsetX; wakeY = e.offsetY; }
      wantX = e.offsetX; wantY = e.offsetY;
      wakeOn = true;
    };
    canvas.addEventListener("pointermove", here, { passive: true });
    canvas.addEventListener("pointerdown", here, { passive: true });
    let planted = -Infinity;
    canvas.addEventListener("pointerdown", e => {
      if (clock - planted < SETTINGS.plantEvery) return;
      planted = clock;
      plant(e.offsetX, e.offsetY);
      if (!running) { advance(1 / 60); paint(); }
    }, { passive: true });
    const gone = () => { wakeOn = false; };
    canvas.addEventListener("pointerleave", gone, { passive: true });
    canvas.addEventListener("pointercancel", gone, { passive: true });
    window.addEventListener("blur", gone, { passive: true });
  }
  let resizing = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizing);
    resizing = setTimeout(() => { measure(); seed(); }, 180);
  });
  if (stillWanted) paint(); else settle();
  return { start: start, stop: stop, settings: SETTINGS };
};
