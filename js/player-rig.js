/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
  var SETTINGS = {
    fallbackHeight: 40,
    fallbackTall: 1.7,
    fallbackGear: 3.0,
    parkAt: -99999
  };
  var SVG = "http://www.w3.org/2000/svg";
  var DEG = 180 / Math.PI;
  var bench = null;
  function onTheBench(node) {
    if (!bench) {
      bench = document.createElement("div");
      bench.setAttribute("aria-hidden", "true");
      bench.style.cssText = "position:absolute;left:" + SETTINGS.parkAt +
        "px;top:0;width:1px;height:1px;overflow:visible;pointer-events:none";
      document.body.appendChild(bench);
    }
    bench.appendChild(node);
  }
  function middleOf(node) {
    var b = node.getBBox();
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  }
  function player(name, opts) {
    var lib = window.HappyTrailsPlayers;
    if (!lib || !lib.art || !lib.art[name]) return null;
    opts = opts || {};
    var rig = (lib.rigs && lib.rigs[name]) || {};
    var holder = document.createElementNS(SVG, "svg");
    var tmp = document.createElement("div");
    tmp.innerHTML = lib.art[name];
    var src = tmp.querySelector("svg");
    if (!src) return null;
    holder.setAttribute("viewBox", src.getAttribute("viewBox") || "0 0 100 100");
    holder.setAttribute("class", "pl pl-" + name);
    holder.setAttribute("aria-hidden", "true");
    holder.style.overflow = "visible";
    while (src.firstChild) holder.appendChild(src.firstChild);
    onTheBench(holder);
    var find = function (id) { return holder.querySelector('[id="' + id + '"]'); };
    var pivots = {};
    Array.prototype.forEach.call(holder.querySelectorAll('[id^="pivot-"]'), function (n) {
      pivots[n.id.slice(6)] = middleOf(n);
      n.parentNode.removeChild(n);
    });
    var pivotBox = find("pivots");
    if (pivotBox) pivotBox.parentNode.removeChild(pivotBox);
    var anchorDot = find("anchor");
    var anchor = { x: 0, y: 0 };
    if (anchorDot) {
      anchor = middleOf(anchorDot);
      anchorDot.parentNode.removeChild(anchorDot);
    }
    var groundLine = find("ground");
    var groundY = 0;
    if (groundLine) {
      groundY = middleOf(groundLine).y;
      groundLine.parentNode.removeChild(groundLine);
    }
    var whole = holder.getBBox();
    var drawnTall = Math.max(1, groundY - whole.y);
    var height = opts.height || rig.height || SETTINGS.fallbackHeight;
    var scale = height / drawnTall;
    var perMetre = height / (rig.tall || SETTINGS.fallbackTall);
    var parts = {};
    function partFor(key, how) {
      if (parts[key]) {
        if (how && !parts[key].how) parts[key].how = how;
        return parts[key];
      }
      var node = find("part-" + key);
      if (!node) return null;
      var box = node.getBBox();
      return (parts[key] = {
        node: node,
        how: how || {},
        pivot: pivots[key] || { x: box.x + box.width / 2, y: box.y + box.height / 2 },
        radius: Math.max(box.width, box.height) / 2
      });
    }
    var moving = [];
    Object.keys(rig.parts || {}).forEach(function (key) {
      var part = partFor(key, rig.parts[key]);
      if (part) moving.push(part);
    });
    var frames = {};
    Object.keys(rig.frames || {}).forEach(function (set) {
      frames[set] = Array.prototype.slice.call(
        holder.querySelectorAll('[id^="frame-' + set + '-"]'))
        .sort(function (a, b) {
          return parseInt(a.id.split("-").pop(), 10) - parseInt(b.id.split("-").pop(), 10);
        });
    });
    function setUpTheLeg(part) {
      var how = part.how.crank;
      var hub = pivots["crank"], reach = pivots["crank-reach"];
      var shin = partFor(how.shin);
      if (!hub || !reach || !shin) return null;
      var R = Math.hypot(reach.x - hub.x, reach.y - hub.y);
      var phase = (how.phase || 0) / DEG;
      var footHome = { x: hub.x + Math.cos(phase) * R, y: hub.y + Math.sin(phase) * R };
      var leg = {
        hub: hub, R: R, phase: phase, shin: shin,
        gear: how.gear || SETTINGS.fallbackGear,
        wheel: partFor(how.wheel),
        hip: part.pivot,
        knee: shin.pivot,
        thighLen: Math.hypot(shin.pivot.x - part.pivot.x, shin.pivot.y - part.pivot.y),
        shinLen: Math.hypot(footHome.x - shin.pivot.x, footHome.y - shin.pivot.y)
      };
      leg.down = { x: hub.x - R * 0.8, y: groundY };
      leg.canPutDown = !!how.foot;
      leg.thighHome = Math.atan2(leg.knee.y - leg.hip.y, leg.knee.x - leg.hip.x);
      leg.shinHome = Math.atan2(footHome.y - leg.knee.y, footHome.x - leg.knee.x);
      leg.bend = 1;
      var tryIt = kneeFor(leg, footHome);
      if (Math.hypot(tryIt.x - leg.knee.x, tryIt.y - leg.knee.y) > 0.5) leg.bend = -1;
      var furthest = Math.hypot(hub.x - leg.hip.x, hub.y - leg.hip.y) + R;
      if (furthest > leg.thighLen + leg.shinLen && window.console) {
        console.warn("player-rig: " + name + "'s " + how.shin.replace("shin", "leg") +
          " cannot reach the pedal — it needs to span " + furthest.toFixed(1) +
          " and the thigh and shin come to " + (leg.thighLen + leg.shinLen).toFixed(1) +
          ". Lengthen the leg in the drawing, or lower the saddle.");
      }
      return leg;
    }
    function kneeFor(leg, foot) {
      var dx = foot.x - leg.hip.x, dy = foot.y - leg.hip.y;
      var d = Math.min(Math.hypot(dx, dy) || 0.001, leg.thighLen + leg.shinLen - 0.01);
      var along = (d * d + leg.thighLen * leg.thighLen - leg.shinLen * leg.shinLen) / (2 * d);
      var off = Math.sqrt(Math.max(0, leg.thighLen * leg.thighLen - along * along)) * leg.bend;
      var ux = dx / d, uy = dy / d;
      return { x: leg.hip.x + ux * along - uy * off,
               y: leg.hip.y + uy * along + ux * off };
    }
    function turn(part, deg) {
      part.node.setAttribute("transform", "rotate(" + deg.toFixed(2) + " " +
        part.pivot.x.toFixed(2) + " " + part.pivot.y.toFixed(2) + ")");
    }
    var down = 0;
    function footDown(amount) {
      down = Math.max(0, Math.min(1, amount || 0));
      return down;
    }
    function moveTo(px) {
      var units = px / scale;
      var metres = px / perMetre;
      moving.forEach(function (part) {
        var how = part.how;
        if (how.spin) {
          turn(part, (units / part.radius) * DEG);
        } else if (how.crank) {
          var leg = part.leg || (part.leg = setUpTheLeg(part));
          if (!leg) return;
          var wheelTurn = units / ((leg.wheel && leg.wheel.radius) || part.radius);
          var a = wheelTurn / leg.gear + leg.phase;
          var foot = { x: leg.hub.x + Math.cos(a) * leg.R,
                       y: leg.hub.y + Math.sin(a) * leg.R };
          if (leg.canPutDown && down > 0.001) {
            foot = { x: foot.x + (leg.down.x - foot.x) * down,
                     y: foot.y + (leg.down.y - foot.y) * down };
          }
          var knee = kneeFor(leg, foot);
          var thighBy = Math.atan2(knee.y - leg.hip.y, knee.x - leg.hip.x) - leg.thighHome;
          turn(part, thighBy * DEG);
          var shinBy = Math.atan2(foot.y - knee.y, foot.x - knee.x) - leg.shinHome;
          turn(leg.shin, (shinBy - thighBy) * DEG);
        } else if (how.swing) {
          turn(part, Math.sin(metres / how.swing.per * Math.PI * 2) * how.swing.by);
        } else if (how.bob) {
          var up = Math.sin(metres / how.bob.per * Math.PI * 2) * how.bob.by / scale;
          part.node.setAttribute("transform", "translate(0 " + up.toFixed(2) + ")");
        }
      });
      Object.keys(frames).forEach(function (set) {
        var list = frames[set];
        if (!list.length) return;
        var k = Math.floor(Math.abs(metres) / rig.frames[set].every) % list.length;
        for (var i = 0; i < list.length; i++) list[i].style.display = i === k ? "" : "none";
      });
    }
    moveTo(0);
    return {
      el: holder,
      name: name,
      scale: scale,
      perMetre: perMetre,
      anchor: anchor,
      height: height,
      width: whole.width * scale,
      box: whole,
      moveTo: moveTo,
      footDown: footDown
    };
  }
  window.HappyTrailsRig = { settings: SETTINGS, player: player };
})();
