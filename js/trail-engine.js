/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
var PAGE = window.TRAIL_PAGE;
if (!PAGE || !PAGE.WAYPOINTS) {
  document.title = "Trail page not set up";
  document.body.innerHTML =
    '<div style="font:16px/1.6 system-ui;max-width:44rem;margin:14vh auto;padding:0 6vw;color:#ddd">' +
    "<h1 style=\"font-size:20px\">This trail page has no waypoints</h1>" +
    "<p>trail-engine.js expects the page to set <code>window.TRAIL_PAGE = " +
    "{ SETTINGS, WORDS, WAYPOINTS }</code> in a &lt;script&gt; BEFORE it loads " +
    "this file. See the top of trail-engine.js for the four parts of a trail " +
    "page.</p></div>";
  return;
}
const DEFAULTS = {
  version: "7.4",
  artwork: "inline",
  mapSize: null,
  paperSetsBackdrop: true,
  paperShape: "#background rect, #background path, #background polygon",
  trailLength: 10.2,
  metresPerPixel: null,
  routeFrom: "artwork",
  routeName: "#route",
  branchLines: '[id^="wishful_route"], [id^="wishful-route"], [id^="route-wish"]',
  branchSnap: 30,
  heightMarkJump: 40,
  markerStray: 25,
  sayWhatItRead: true,
  routePath: "",
  routeArtboard: null,
  reverseRoute: false,
  hideDrawnRoute: true,
  lockPageHeight: true,
  bigResizePx: 140,
  pageHeight: 1250,
  followLag: 0.13,
  zoomWalking: 1.25,
  zoomWalkingPhone: 0.82,
  zoomOutAtStart: false,
  noPullBackOnAPhone: true,
  phoneWidth:   860,
  zoomOutAtEnd: true,
  pinShrinkOnPullBack: 0.45,
  keepInsideEdges: true,
  tagFadeOnPullBack: 1.6,
  overviewFit: 0.92,
  zoomEase: "smoother",
  zoomGeometric: true,
  blurAtStart: 0,
  blurAtEnd:   0,
  raisePointOnPhone: 0.16,
  openingHold: 0.132,
  openingLeavesBy: 0.71,
  cardsArriveWith: 0.45,
  openingScrollsAway: true,
  openingTravel: 1.15,
  openingFadesToo: 0.35,
  zoomInOver: 0.15,
  zoomOutOver: 0.26,
  closingHold: 0.08,
  closingFadeShare: 0.55,
  showClosingScreen: false,
  flattenOnPhone: true,
  flattenWidth: 3600,
  flattenMostPixels: 16000000,
  flattenLeastSharp: 1,
  flattenAfterMs: 400,
  trailWidth: 9,
  trailOutlineExtra: 5,
  trailAheadWidth: 0.55,
  trailAheadDot: 0.2,
  trailAheadGap: 2.4,
  pointSpacing: 5,
  cardVisibleFor: 0.075,
  cardVisibleForPhone: 0.036,
  cardLead: 0.02,
  cardLeadPhone: 0.012,
  cardFade: 0.012,
  cardFadePhone: 0.008,
  cardCloseMs: 220,
  cardSwapMs: 520,
  cardShove: 132,
  cardShoveBack: 0.94,
  cardsCanBeClosed: true,
  cardCanGrow: true,
  cardGrowsFrom: 1100,
  cardGrowsAbove: 620,
  cardGrowFadeMs: 130,
  cardGrowMs: 260,
  arriveFadeMs: 240,
  goOnUntil:     0.12,
  goOnWhileWalking: true,
  goOnIdleMs:    2200,
  goOnWalkEnds:  0.95,
  goOnClearance: 10,
  peekCards:     true,
  peekOnAPhone:  true,
  peekWithAutoLoadOff: true,
  zoomOnTrail:   true,
  zoomOutSteps:  2,
  zoomStep:      1.6,
  zoomEaseMs:    260,
  zoomEasePower: 3,
  furnitureFollowsZoomOut:        0,
  furnitureFollowsZoomOutOnPhone: 0.7,
  zoomWheel:     true,
  untangleWhenOut: true,
  untangleGap:   3,
  zoomHidesUnderCard: true,
  arriveTravel:  true,
  arriveHoldMs:  780,
  arriveTravelMs: 2200,
  arriveGiveUpMs: 7000,
  bigOnArrival: "wishful",
  cardsReopenOnClick: true,
  mediaLoop: true,
  videoAutoplay: true,
  videoLoop: true,
  videoMuted: true,
  videoControls: false,
  videoPreload: "metadata",
  videoPreloadFront: true,
  videoPreloadCards: 1,
  videoPreloadOnlyOnFastLines: true,
  picturesAhead: 2,
  slowConnections: ["slow-2g", "2g", "3g"],
  videoSpinner: true,
  compareStartsAt: 50,
  compareClickToMove: true,
  compareStep: 4,
  pageLongText: true,
  cardFitsWindow: true,
  cardMinLines: 3,
  captionFadeMs: 180,
  iconFolder: "icons/",
  legendFolder: "",
  railBelowCardsOnPhone: true,
  autoLoadSwitch: true,
  showAutoplay: true,
  autoplay: {},
  showStepper: true,
  stepperSmooth: true,
  hushWhilePassing: true,
  hushOverPx:    700,
  travelCheck:   60,
  arrivedWithin: 3,
  travelLeast:   180,
  travelStill:   3,
  travelMost:    2600,
  linkToStops: true,
  linkNameEveryMs: 250,
  linkArriveAfterMs: 260,
  showLegend: true,
  showLayers: true,
  openPanelAtStart: null,
  trailKind: "built",
  crossings: true,
  crossingMark: "#link-",
  trailImage: "",
  mapFile: "",
  wishfulLayer: "#wishful",
  wishfulOn: false,
  satelliteOn: false,
  satelliteImage: null,
  satelliteHides: "#topo",
  showCompass: true,
  drawWaypoints: true,
  waypointSize: 26,
  waypointRing: 0,
  waypointRingWish: 0,
  showWaypointLabels: true,
  showWaypointDots: false,
  heightMarks: "h-",
  heightMarkClear: 0.005,
  heightMarkStray: 0.04,
  smoothElevation: 14,
  profileDetail: 260,
  coordinateReader: true,
  mediaFolder: "",
  signedElevation: true,
  cardRiseBy: 18,
  firstCardEnters: true,
  cardReadyAt:   0.96,
  cardLiveAbove: 0.05,
  settleCards:   true,
  settleAfterMs: 1800,
  settleMs:      800,
  leaders: true,
  leadersOnPhone: true,
  leaderInAt: 0.96,
  leaderOutAt: 0.92,
  leaderDrawMs: 420,
  leaderOutMs: 260,
  leaderOutLead: 0.65,
  leaderShortest: 14,
  leaderBelow: 11,
  leaderClear: 3,
  leaderStick: true,
  leaderStickSlack: 40,
  leaderStickStill: 7,
  leaderGone: 0.18,
  leaderDrop: 84,
  leaderLeave: "slant",
  leaderTrailLook: 60,
  leaderGap: 0,
  leaderCorner: 26,
  leaderDash: 6,
  leaderDashGap: 11,
  leaderMarchMs: 2400,
  wishfulFadeMs: 260,
  frontTie: 0.02,
  arrivalPing: true,
  compassSway: 22,
  compassTurns: true,
  compassTurnEase: "smooth",
  lookAhead: true,
  lookAheadBy: 0.05,
  frameAcrossX: 0.34,
  frameAcrossY: 0.50,
  frameDownX: 0.40,
  frameDownY: 0.33,
  frameEaseMs: 900,
  holdEdgesFrom:  0.015,
  holdEdgesUntil: 0.085,
  stackWithin: 260,
  stackMax: 1,
  stackFade: 0.62,
  cardFoldBelow: 0.01,
  placeholderHue: 24,
  placeholderHueStep: 14
};
const DEFAULT_WORDS = {
  browserTab:    null,
  cornerKicker:  "Type: Railpath &nbsp;·&nbsp; Length: 10.2 km",
  cornerTitle:   "The Beltline",
  bar: {
    brand:     "Happy Trails",
    brandHref: "index.html",
    links: [
      { label: "Map",     href: "index.html",         here: false },
      { label: "Trails",  href: "trails.html",  here: true  },
      { label: "Wishful", href: "wishful.html", here: false },
      { label: "About",   href: "about.html",   here: false },
      { label: "Contact", href: "contact.html", here: false },
      { label: "Buy me a coffee", short: "Coffee",
        href: "https://buymeacoffee.com/sebazistan", here: false,
        newTab: true, kind: "coffee" }
    ]
  },
  trailLinks: [
    { label: "Main map",     href: "index.html",  icon: "back" },
    { label: "Download",     href: "",            icon: "download", download: true },
    { label: "Wikipedia",    href: "",            icon: "external", newTab: true },
    { label: "Google maps",  href: "",            icon: "external", newTab: true }
  ],
  openingKicker: "10.2 km · Toronto",
  openingTitle:  "The Beltline, end to end",
  openingBody:   "A mixed-use trail along the path of the former Toronto Belt Line Railway, which ran for about seventy years. Scroll to walk it from the west end to the Brickworks — the map moves under you, and each stop arrives as you reach it.",
  openingHint:   "Scroll to begin",
  scrollOn:      "Scroll for more",
  previousStop:  "Previous waypoint",
  nextStop:      "Next waypoint",
  playTour:      "Play the trail",
  stopTour:      "Stop playing",
  tourEscape:    "Press Esc to leave autoplay",
  tourAt:        "{n} of {of}",
  tourBack:      "Previous waypoint",
  tourOn:        "Next waypoint",
  stepAt:        "{n} / {of}",
  stepAtLabel:   "Waypoint {n} of {of}",
  tourHold:      "Pause the tour",
  tourGoOn:      "Carry on",
  tourHeld:      "Paused — press play to carry on",
  graphLabel:    "Position along the trail",
  level:         "level",
  zoomIn:        "Zoom back in",
  zoomOut:       "Zoom out",
  zoomFit:       "Back to the walk's own view",
  copyLink:      "Copy location",
  copied:        "Link copied",
  resumeTitle:   "Carry on where you left off?",
  resumeGo:      "Resume",
  resumeNo:      "Start again",
  turnPhone:     "Turn your phone upright",
  turnPhoneWhy:  "This trail is walked by scrolling, and there is not enough "
               + "room to show the map and a waypoint at once on a screen this "
               + "shallow.",
  closingTitle:  "Brickworks",
  closingBody:   "Ten kilometres from the rail yards in the west to the Brickworks in the Don Valley. The gaps at Allan Rd and Marlee Ave are the two that would do the most good if they were closed.",
  distance:      "Distance",
  elevation:     "Elevation",
  cost:          "Cost",
  priority:      "Priority",
  level_low:     "Low",
  level_medium:  "Medium",
  level_high:    "High",
  ascent:        "Ascent",
  netChange:     "Net change",
  complete:      "Complete",
  highPoint:     "High point",
  totalDistance: "Distance",
  closeCard:     "Close",
  arriving:      "Finding this waypoint",
  growCard:      "See this waypoint bigger",
  shrinkCard:    "Back to the map",
  openCard:      "Open this waypoint",
  waypoint:      "Waypoint",
  outOf:         "of",
  fromStart:     "From start",
  mapLink:       "Google maps",
  photoMissing:  "photo placeholder",
  videoMissing:  "video unavailable",
  north:         "N",
  northLabel:    "The arrow points north",
  beforeLabel:     "Before",
  afterLabel:      "After",
  compareHandle:   "Drag to compare",
  previousPicture: "Previous picture",
  nextPicture:     "Next picture",
  previousPage:    "Previous",
  nextPage:        "Continue reading",
  legendName:   "Legend",
  legendTitle:  "Legend",
  legendNote:   "",
  legend: [
    { swatch: "trails",             label: "Trail" },
    { swatch: "crosswalk",          label: "Crosswalk / junction" },
    { swatch: "tunnel",             label: "Bridge / tunnel crossing" },
    { swatch: "barrier",            label: "Barrier" },
    { swatch: "unpaved",            label: "Unpaved trail" },
    { swatch: "under-construction", label: "Under construction" },
    { swatch: "wishful",            label: "Wishful thinking" },
    { swatch: "lanes",              label: "Bike lane" },
    { swatch: "road-connection",    label: "Road connection" },
    { swatch: "dangerous",          label: "Dangerous connection" },
    { swatch: "stairs",             label: "Stairs" },
    { swatch: "roads",              label: "Road" },
    { swatch: "highway",            label: "Highway" },
    { swatch: "rail",               label: "Railway" },
    { swatch: "river",              label: "River" },
    { swatch: "golf",               label: "Golf course" },
    { swatch: "waypoint",           label: "Waypoint" },
    { swatch: "waypoint-wishful",   label: "Wishful waypoint" }
  ],
  layersName:   "Layers",
  layersTitle:  "Layers",
  layersNote:   "Switch parts of the map on and off.",
  layerWishful:      "Wishful thinking",
  layerAutoLoad:     "Waypoint auto-load",
  layerAutoLoadOn:   "Full cards open as you reach each stop",
  layerAutoLoadOff:  "Small cards as you walk \u2014 tap a stop for the full one",
  layerWishfulNote:  "Stops that are proposed rather than built",
  layerWishfulLocked:"This whole trail is proposed",
  layerSatellite:      "Satellite view",
  layerSatelliteNote:  "Aerial imagery in place of the drawn map",
  closePanel:   "Close",
  readerTitle:   "Read coordinates",
  readerHelp:    "Click the map to record a point. <kbd>Z</kbd> undo · <kbd>C</kbd> clear · <kbd>E</kbd> or <kbd>Esc</kbd> to close. Numbers are in the map's own units — paste them into a waypoint below.",
  km:            "km", metres: "m", percent: "%", units: "u"
};
function withDefaults(given, fallback) {
  const out = {};
  for (const k in fallback) out[k] = fallback[k];
  for (const k in given)    out[k] = given[k];
  return out;
}
var SETTINGS  = withDefaults(PAGE.SETTINGS || {}, DEFAULTS);
var WORDS     = withDefaults(PAGE.WORDS    || {}, DEFAULT_WORDS);
var WAYPOINTS = PAGE.WAYPOINTS || [];
function buildThePage() {
  var artwork = document.getElementById("tm-artwork");
  var stage = document.createElement("div");
  stage.innerHTML = INTERFACE;
  while (stage.firstChild) document.body.insertBefore(stage.firstChild, artwork);
  document.body.classList.add("page-trail");
  if (location.hash.length > 1) {
    var cover = document.getElementById("tm-loading");
    if (cover) cover.classList.add("is-on");
    setTimeout(uncover, SETTINGS.arriveGiveUpMs);
  }
  if (SETTINGS.trailKind === "wishful") document.body.classList.add("trail-wishful");
}
var INTERFACE = "\n<!-- the site's navigation bar; words in WORDS.bar -->\n<header id=\"tm-bar\">\n  <a id=\"tm-barBrand\" href=\"#\"></a>\n  <nav id=\"tm-barNav\"></nav>\n</header>\n\n<!-- the map and everything drawn on it -->\n<div id=\"tm-stage\">\n  <!-- THE LENS: the reader's own zoom, a second transform on this wrapper, separate from the walk's on tm-world -->\n  <div id=\"tm-lens\">\n  <div id=\"tm-world\">\n    <!-- the artwork is inserted here when the page loads -->\n    <svg id=\"tm-trail\" xmlns=\"http://www.w3.org/2000/svg\">\n      <path id=\"tm-trailOutline\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n      <path id=\"tm-trailAhead\"   fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n      <path id=\"tm-trailWalked\"  fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n    </svg>\n    <div id=\"tm-labels\"></div>\n  </div>\n  </div>\n</div>\n\n<!-- THE ZOOM CONTROLS: out from the walk's view and back, never in past it -->\n<div id=\"tm-zoom\">\n  <button class=\"tm-zoomBtn\" id=\"tm-zoomIn\" type=\"button\">\n    <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7.5\"/><path d=\"M21 21l-4.35-4.35M8 11h6M11 8v6\" stroke-linecap=\"round\"/></svg>\n  </button>\n  <button class=\"tm-zoomBtn\" id=\"tm-zoomOut\" type=\"button\">\n    <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7.5\"/><path d=\"M21 21l-4.35-4.35M8 11h6\" stroke-linecap=\"round\"/></svg>\n  </button>\n  <button class=\"tm-zoomBtn\" id=\"tm-zoomFit\" type=\"button\"><span class=\"tm-11\">FIT</span></button>\n</div>\n\n<div id=\"tm-shade\"></div>\n\n<!-- the interface that sits over the map -->\n<div id=\"tm-ui\">\n\n  <header id=\"tm-topbar\">\n    <div id=\"tm-brand\">\n      <div class=\"tm-kicker\" id=\"tm-cornerKicker\"></div>\n      <h1 id=\"tm-cornerTitle\"></h1>\n      <!-- filled in from WORDS.trailLinks; empty if none of them has an href -->\n      <div id=\"tm-links\"></div>\n    </div>\n    <div id=\"tm-topright\">\n      <span id=\"tm-version\"></span>\n    </div>\n  </header>\n\n  <!-- THE LEFT RAIL: compass and the two panel buttons, pinned; one panel swaps its contents -->\n  <div id=\"tm-rail\">\n  <div id=\"tm-compass\" role=\"img\">\n    <!-- the arrow fills its 24x24 box -->\n    <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 1.5 L20 22 L12 17.4 L4 22 Z\"/></svg>\n    <span id=\"tm-north\"></span>\n  </div>\n\n    <button class=\"tm-railBtn\" id=\"tm-legendBtn\" type=\"button\" aria-expanded=\"false\"\n            aria-controls=\"tm-panel\">\n      <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\"\n           stroke-width=\"1.9\" stroke-linecap=\"round\">\n        <path d=\"M4 7h3M4 12h3M4 17h3M11 7h9M11 12h9M11 17h9\"/>\n      </svg>\n      <span class=\"tm-railName\"></span>\n    </button>\n\n    <button class=\"tm-railBtn\" id=\"tm-layersBtn\" type=\"button\" aria-expanded=\"false\"\n            aria-controls=\"tm-panel\">\n      <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\"\n           stroke-width=\"1.9\" stroke-linejoin=\"round\">\n        <path d=\"M12 3 21 8l-9 5-9-5 9-5Z\"/><path d=\"M3 13l9 5 9-5\"/>\n      </svg>\n      <span class=\"tm-railName\"></span>\n    </button>\n  </div>\n\n  <!-- the one panel both buttons open -->\n  <aside id=\"tm-panel\" hidden>\n    <header id=\"tm-panelTop\">\n      <h2 id=\"tm-panelTitle\"></h2>\n      <button class=\"tm-close\" id=\"tm-panelClose\" type=\"button\">&times;</button>\n    </header>\n    <div id=\"tm-panelNote\"></div>\n    <div id=\"tm-panelBody\"></div>\n  </aside>\n\n  <!-- the veil behind an expanded card; clicking it puts the card back -->\n  <div id=\"tm-cardveil\"></div>\n\n  <!-- the card-to-waypoint line, drawn in screen coordinates -->\n  <svg id=\"tm-leaders\" aria-hidden=\"true\">\n    <defs>\n      <!-- faint at both ends, full across the middle; colour set once in the stylesheet -->\n      <linearGradient id=\"tm-leaderFade\" gradientUnits=\"userSpaceOnUse\">\n        <stop class=\"tm-leaderEnd\"  offset=\"0\"/>\n        <stop class=\"tm-leaderMid\"  offset=\"0.2\"/>\n        <stop class=\"tm-leaderMid\"  offset=\"0.8\"/>\n        <stop class=\"tm-leaderEnd\"  offset=\"1\"/>\n      </linearGradient>\n    </defs>\n    <path id=\"tm-leaderLine\" fill=\"none\"/>\n  </svg>\n\n  <div id=\"tm-cards\" role=\"main\"></div>\n\n  <div id=\"tm-readouts\">\n    <div id=\"tm-numbers\">\n      <div class=\"tm-readout\" id=\"tm-boxDistance\"><small></small><b id=\"tm-valDistance\">0</b></div>\n      <div class=\"tm-readout\" id=\"tm-boxElevation\"><small></small><b id=\"tm-valElevation\">0</b></div>\n      <div class=\"tm-readout tm-optional\" id=\"tm-boxAscent\"><small></small><b id=\"tm-valAscent\">0</b></div>\n      <div class=\"tm-gap\"></div>\n      <div class=\"tm-readout\" id=\"tm-boxComplete\"><small></small><b id=\"tm-valComplete\">0</b></div>\n    </div>\n    <div id=\"tm-profile\"></div>\n  </div>\n\n  <section id=\"tm-opening\">\n    <!-- one .tm-box shared by the opening and closing screens -->\n    <div class=\"tm-box\">\n      <div class=\"tm-kicker\" id=\"tm-openingKicker\"></div>\n      <h2 id=\"tm-openingTitle\"></h2>\n      <p id=\"tm-openingBody\"></p>\n      <div id=\"tm-hint\">\n        <span id=\"tm-openingHint\"></span>\n        <span class=\"tm-bob\"><svg width=\"20\" height=\"26\" viewBox=\"0 0 20 26\" fill=\"none\" stroke=\"currentColor\"\n             stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 3v18M4 15l6 6 6-6\"/></svg></span>\n      </div>\n    </div>\n  </section>\n\n  <section id=\"tm-closing\">\n    <div class=\"tm-box\">\n      <h2 id=\"tm-closingTitle\"></h2>\n      <p id=\"tm-closingBody\"></p>\n      <div class=\"tm-row\">\n        <div class=\"tm-readout\"><small id=\"tm-closingLabel1\"></small><b id=\"tm-closingTotal\">\u2014</b></div>\n        <div class=\"tm-readout\"><small id=\"tm-closingLabel2\"></small><b id=\"tm-closingAscent\">\u2014</b></div>\n        <div class=\"tm-readout\"><small id=\"tm-closingLabel3\"></small><b id=\"tm-closingHigh\">\u2014</b></div>\n      </div>\n    </div>\n  </section>\n</div>\n\n<!-- shown only on a phone held on its side (see the orientation media query) -->\n<div id=\"tm-turn\">\n  <div class=\"tm-box\">\n    <!-- a phone stood upright, with an arrow turning it that way -->\n    <svg width=\"52\" height=\"52\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\"\n         stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n      <rect x=\"11\" y=\"10\" width=\"10\" height=\"18\" rx=\"2.5\"/>\n      <line x1=\"14.4\" y1=\"25\" x2=\"17.6\" y2=\"25\"/>\n      <path d=\"M5.5 13.5 A11.5 11.5 0 0 1 26.5 13.5\"/>\n      <polyline points=\"9.6,9.6 5.5,13.6 1.6,9.4\"/>\n    </svg>\n    <h2 id=\"tm-turnTitle\"></h2>\n    <p id=\"tm-turnWhy\"></p>\n  </div>\n</div>\n\n<!-- a line at the foot saying the page goes on; gone once the walk starts -->\n<div id=\"tm-goOn\" aria-hidden=\"true\">\n  <span id=\"tm-goOnWord\"></span>\n  <span class=\"tm-bob\"><svg viewBox=\"0 0 20 26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"\n       stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 3v18M4 15l6 6 6-6\"/></svg></span>\n</div>\n\n<div id=\"tm-scroller\"></div>\n\n<!-- optional helper: press E to read coordinates off the map -->\n<div id=\"tm-reader\">\n  <div id=\"tm-coords\">\u2014</div>\n  <div id=\"tm-readerPanel\">\n    <h3 id=\"tm-readerTitle\"></h3>\n    <p id=\"tm-readerHelp\"></p>\n    <textarea id=\"tm-readerOut\" aria-labelledby=\"tm-readerTitle\" spellcheck=\"false\" readonly></textarea>\n    <div id=\"tm-readerButtons\">\n      <button class=\"tm-button\" id=\"tm-copyButton\" type=\"button\">Copy</button>\n      <button class=\"tm-button\" id=\"tm-clearButton\" type=\"button\">Clear</button>\n    </div>\n  </div>\n</div>\n\n<!-- cover shown while the page finds the waypoint named in the address -->\n<div id=\"tm-loading\">\n  <div class=\"tm-loadRing\"></div>\n  <p id=\"tm-loadingWord\"></p>\n</div>\n\n<div id=\"tm-problem\"><p id=\"tm-problemText\"></p></div>";
const el         = name => document.getElementById("tm-" + name);
const clamp      = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const mix        = (a, b, t) => a + (b - a) * t;
const ramp       = (from, to, x) => { const t = clamp((x - from) / (to - from), 0, 1); return t * t * (3 - 2 * t); };
const slide = (from, to, x, shape) => {
  const t = clamp((x - from) / (to - from), 0, 1);
  if (shape === "linear")   return t;
  if (shape === "smoother") return t * t * t * (t * (t * 6 - 15) + 10);
  return t * t * (3 - 2 * t);
};
const mixZoom = (a, b, t) => SETTINGS.zoomGeometric ? a * Math.pow(b / a, t) : mix(a, b, t);
const isPhone    = () => window.innerWidth <= SETTINGS.phoneWidth;
const isHandheld = () => isPhone() ||
  !!(window.matchMedia &&
     window.matchMedia("(pointer: coarse) and (hover: none)").matches);
const saidBefore = Object.create(null);
function say(name, value, unit) {
  if (saidBefore[name] === value) return;
  saidBefore[name] = value;
  const box = el(name);
  let num = box.firstChild;
  if (!num || num.nodeType !== 3 || !box.querySelector("i")) {
    box.textContent = "";
    num = document.createTextNode("");
    const tag = document.createElement("i");
    tag.textContent = unit;
    box.appendChild(num);
    box.appendChild(tag);
  }
  num.nodeValue = value;
}
function nameTheClimb() {
  const name = downhillTrail ? WORDS.netChange : WORDS.ascent;
  const box  = el("boxAscent");
  if (box) box.querySelector("small").textContent = name;
  const closing = el("closingLabel2");
  if (closing) closing.textContent = name;
}
function onAMeteredLine() {
  if (!SETTINGS.videoPreloadOnlyOnFastLines) return false;
  const line = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (!line) return false;
  if (line.saveData) return true;
  return SETTINGS.slowConnections.indexOf(line.effectiveType) !== -1;
}
const signed = n => {
  const r = Math.round(n);
  return r > 0 ? "+" + r : r < 0 ? "\u2212" + Math.abs(r) : "0";
};
const stageW = () => el("stage").clientWidth;
const stageH = () => el("stage").clientHeight;
const stillWanted = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SVG_NS     = "http://www.w3.org/2000/svg";
let mapSvg = null;
let mapW = 0, mapH = 0;
let path = [];
let along = [];
let routeLength = 0;
let stops = [];
let northMarks = [];
let haveHeights = false;
let totalClimb = 0, highest = 0;
let downhillTrail = false;
let climbedTo = [];
let wishfulOn   = true;
let autoLoadOn  = true;
let wishfulArt  = [];
let crossingsWishful = [];
let crossingChips = [];
let stepperNeedsRefresh = null;
let satelliteOn = false;
let satelliteOk = true;
let applyLayers = () => {};
let lensAt = 1;
let lensWant = 1, lensFrom = 1, lensSince = 0;
let chipShrink = 1;
let riderScale = 1;
let lastUntangledOut = false;
let buildPanels = () => {};
const onALiveLayer = stop => !(stop.kind === "wishful" && !wishfulOn);
function giveUp(message) {
  el("problem").classList.add("tm-open");
  el("problemText").innerHTML = message;
  uncover();
}
function takesInput(node, live) {
  if (node && node.inert === live) node.inert = !live;
}
function uncover() {
  const cover = el("loading");
  if (!cover || !cover.classList.contains("is-on")) return;
  cover.classList.add("is-going");
  setTimeout(() => cover.classList.remove("is-on", "is-going"),
             SETTINGS.arriveFadeMs);
}
function buildStepper() {
  if (!SETTINGS.showStepper) return;
  const box = document.createElement("div");
  box.id = "tm-stepper";
  box.innerHTML =
    '<button class="tm-step" id="tm-stepBack" type="button" aria-label="' +
      WORDS.previousStop + '" title="' + WORDS.previousStop + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"' +
      ' stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M15 5 8 12l7 7"/></svg></button>' +
    (SETTINGS.showAutoplay ?
      '<button class="tm-step tm-play" id="tm-play" type="button" ' +
        'aria-pressed="false" aria-label="' + WORDS.playTour + '" title="' +
        WORDS.playTour + '">' +
        '<svg class="tm-playGo" viewBox="0 0 24 24" aria-hidden="true" ' +
        'fill="currentColor"><path d="M8 5.2v13.6L19 12z"/></svg>' +
        '<svg class="tm-playPause" viewBox="0 0 24 24" aria-hidden="true" ' +
        'fill="currentColor"><rect x="6" y="5" width="4.4" height="14" rx="1.4"/>' +
        '<rect x="13.6" y="5" width="4.4" height="14" rx="1.4"/></svg>' +
        '</button>' : "") +
    '<button class="tm-step" id="tm-stepOn" type="button" aria-label="' +
      WORDS.nextStop + '" title="' + WORDS.nextStop + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"' +
      ' stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M9 5l7 7-7 7"/></svg></button>' +
    '<span id="tm-stepCount" role="status"></span>';
  const readouts = el("readouts");
  readouts.parentNode.insertBefore(box, readouts);
}
function writeWords() {
  if (WORDS.browserTab) document.title = WORDS.browserTab;
  const set = (id, text) => { const n = el(id); if (n) n.innerHTML = text; };
  set("cornerKicker",  WORDS.cornerKicker);
  set("cornerTitle",   WORDS.cornerTitle);
  set("openingKicker", WORDS.openingKicker);
  set("openingTitle",  WORDS.openingTitle);
  set("openingBody",   WORDS.openingBody);
  set("openingHint",   WORDS.openingHint);
  set("goOnWord",      WORDS.scrollOn);
  if (SETTINGS.trailImage) {
    const box = el("opening").querySelector(".tm-box");
    box.classList.add("tm-hasImage");
    box.style.setProperty("--opening-image", 'url("' + SETTINGS.trailImage + '")');
  }
  set("loadingWord",   WORDS.arriving);
  set("turnTitle",     WORDS.turnPhone);
  set("turnWhy",       WORDS.turnPhoneWhy);
  set("closingTitle",  WORDS.closingTitle);
  set("closingBody",   WORDS.closingBody);
  set("closingLabel1", WORDS.totalDistance);
  set("closingLabel2", WORDS.ascent);
  set("closingLabel3", WORDS.highPoint);
  set("readerTitle",   WORDS.readerTitle);
  set("readerHelp",    WORDS.readerHelp);
  set("version",       "v" + SETTINGS.version);
  writeBar();
  writeTrailLinks();
  set("north",         WORDS.north);
  el("compass").setAttribute("aria-label", WORDS.northLabel);
  el("compass").hidden = !SETTINGS.showCompass;
  el("boxDistance").querySelector("small").textContent  = WORDS.distance;
  el("boxElevation").querySelector("small").textContent = WORDS.elevation;
  el("boxAscent").querySelector("small").textContent    = WORDS.ascent;
  el("boxComplete").querySelector("small").textContent  = WORDS.complete;
}
function writeBar() {
  const brand = el("barBrand");
  brand.textContent = WORDS.bar.brand;
  brand.href = WORDS.bar.brandHref;
  el("barNav").innerHTML = WORDS.bar.links.map(link =>
    '<a href="' + link.href + '"' +
    (link.here ? ' class="tm-here" aria-current="page"' : '') +
    (link.kind ? ' class="tm-' + link.kind + '"' : '') +
    (link.newTab ? ' target="_blank" rel="noopener"' : '') + '>' +
    (link.short ? '<span class="nav-full">' + link.label + '</span>' +
               '<span class="nav-short">' + link.short + '</span>'
             : link.label) +
    '</a>').join("");
}
const ICONS = {
  back:     '<path d="M15 5 8 12l7 7"/>',
  download: '<path d="M12 4v10"/><path d="M8 11l4 4 4-4"/><path d="M5 19h14"/>',
  external: '<path d="M14 5h5v5"/><path d="M19 5l-8 8"/>' +
            '<path d="M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/>'
};
const icon = name => !ICONS[name] ? "" :
  '<svg class="tm-linkIcon" viewBox="0 0 24 24" aria-hidden="true" fill="none"' +
  ' stroke="currentColor" stroke-width="2" stroke-linecap="round"' +
  ' stroke-linejoin="round">' + ICONS[name] + '</svg>';
function writeTrailLinks() {
  const links = WORDS.trailLinks.map(link => {
    if (link && link.icon === "download" && !link.href) {
      return Object.assign({}, link, { href: SETTINGS.mapFile || "" });
    }
    return link;
  });
  const wanted = links.filter(link => link && link.href);
  el("links").innerHTML = wanted.map(link =>
    '<a class="tm-link-' + (link.icon || "plain") + '" href="' + link.href + '"' +
    ' title="' + link.label + '"' +
    (link.download ? ' download' : '') +
    (link.newTab ? ' target="_blank" rel="noopener"' : '') +
    '>' + (link.icon === "back" ? icon("back") : "") + link.label +
    (link.icon && link.icon !== "back" ? icon(link.icon) : "") + '</a>').join("");
  if (!wanted.length) document.documentElement.style.setProperty("--title-links", "0px");
}
function loadArtwork(next) {
  if (SETTINGS.artwork === "inline") {
    const source = el("artwork");
    const svg = source && source.content.querySelector("svg");
    if (!svg) return giveUp(
      "There is no artwork in the <code>&lt;template id=\"tm-artwork\"&gt;</code> block " +
      "at the bottom of this file. Paste your Illustrator SVG in there, or point " +
      "<code>SETTINGS.artwork</code> at an image file.");
    return useSvg(svg.cloneNode(true), next);
  }
  if (/\.svgz?$/i.test(SETTINGS.artwork)) return giveUp(
    "<code>SETTINGS.artwork</code> can't be a separate SVG file — browsers refuse to " +
    "read one off the local disk, so the route inside it would be unreadable.<br><br>" +
    "Open <code>" + SETTINGS.artwork + "</code> in a text editor, copy the whole " +
    "<code>&lt;svg&gt;…&lt;/svg&gt;</code>, and paste it into the " +
    "<code>&lt;template id=\"tm-artwork\"&gt;</code> block at the bottom of this file. " +
    "Then set <code>artwork: \"inline\"</code>.");
  const probe = new Image();
  probe.onload = () => {
    mapW = (SETTINGS.mapSize && SETTINGS.mapSize[0]) || probe.naturalWidth;
    mapH = (SETTINGS.mapSize && SETTINGS.mapSize[1]) || probe.naturalHeight;
    const img = document.createElement("img");
    img.src = SETTINGS.artwork;
    img.alt = "";
    img.style.width = mapW + "px";
    img.style.height = mapH + "px";
    el("world").insertBefore(img, el("trail"));
    next();
  };
  probe.onerror = () => giveUp("Couldn't load <code>" + SETTINGS.artwork + "</code>. Check the filename and that it sits beside this page.");
  probe.src = SETTINGS.artwork;
}
function useSvg(svg, next) {
  const box = (svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
  mapW = (SETTINGS.mapSize && SETTINGS.mapSize[0]) || (box.length === 4 ? box[2] : parseFloat(svg.getAttribute("width")))  || 1000;
  mapH = (SETTINGS.mapSize && SETTINGS.mapSize[1]) || (box.length === 4 ? box[3] : parseFloat(svg.getAttribute("height"))) || 1000;
  svg.setAttribute("width", mapW);
  svg.setAttribute("height", mapH);
  if (box.length !== 4) svg.setAttribute("viewBox", "0 0 " + mapW + " " + mapH);
  svg.removeAttribute("style");
  svg.id = "tm-mapArtwork";
  wishfulArt = [];
  [SETTINGS.wishfulLayer, SETTINGS.branchLines].forEach(pick => {
    if (!pick) return;
    svg.querySelectorAll(pick).forEach(node => {
      if (wishfulArt.indexOf(node) < 0) wishfulArt.push(node);
    });
  });
  el("world").insertBefore(svg, el("trail"));
  mapSvg = svg;
  if (SETTINGS.paperSetsBackdrop) {
    const paper = svg.querySelector(SETTINGS.paperShape);
    const colour = paper ? getComputedStyle(paper).fill : "";
    if (/^rgb/.test(colour)) document.body.style.setProperty("--backdrop", colour);
  }
  if (SETTINGS.satelliteImage) {
    const photo = document.createElement("img");
    photo.id = "tm-satellite";
    photo.alt = "";
    photo.src = SETTINGS.satelliteImage;
    photo.style.width  = mapW + "px";
    photo.style.height = mapH + "px";
    photo.addEventListener("error", () => {
      console.warn('The satellite picture "' + SETTINGS.satelliteImage +
                   '" did not load, so that layer has been removed.');
      photo.remove();
      satelliteOk = false;
      buildPanels();
    });
    el("world").insertBefore(photo, svg);
  }
  next();
}
function walkPath(pathNode, root, spacing) {
  const length = pathNode.getTotalLength();
  if (!length) return [];
  const rootAt = root.getScreenCTM(), pathAt = pathNode.getScreenCTM();
  const toMap = (rootAt && pathAt) ? rootAt.inverse().multiply(pathAt) : root.createSVGMatrix();
  const dot = root.createSVGPoint();
  const steps = Math.max(2, Math.ceil(length / spacing));
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const p = pathNode.getPointAtLength(length * i / steps);
    dot.x = p.x; dot.y = p.y;
    const q = dot.matrixTransform(toMap);
    out.push({ x: q.x, y: q.y, metres: 0 });
  }
  return out;
}
function buildRoute() {
  if (SETTINGS.routeFrom === "artwork") {
    if (!mapSvg) { giveUp("<code>routeFrom: \"artwork\"</code> needs SVG artwork. With a flat image, use <code>\"paste\"</code> instead."); return false; }
    const line = mapSvg.querySelector(SETTINGS.routeName);
    if (!line) { giveUp(
      "No route in the artwork called <code>" + SETTINGS.routeName + "</code>.<br><br>" +
      "In Illustrator, name the trail path <b>route</b> in the Layers panel and export " +
      "SVG with <b>Object IDs → Layer Names</b>. Or change <code>SETTINGS.routeName</code> " +
      "to whatever it is actually called."); return false; }
    if (typeof line.getTotalLength !== "function") { giveUp(
      "<code>" + SETTINGS.routeName + "</code> is a <code>&lt;" + line.tagName.toLowerCase() +
      "&gt;</code>, not a line. Point <code>routeName</code> at the path itself, not the " +
      "layer holding it."); return false; }
    path = walkPath(line, mapSvg, SETTINGS.pointSpacing);
    if (SETTINGS.hideDrawnRoute) line.style.display = "none";
  } else {
    if (!SETTINGS.routePath) { giveUp("<code>routeFrom</code> is <code>\"paste\"</code> but <code>routePath</code> is empty."); return false; }
    const board = SETTINGS.routeArtboard || [mapW, mapH];
    const holder = document.createElementNS(SVG_NS, "svg");
    holder.setAttribute("viewBox", "0 0 " + board[0] + " " + board[1]);
    holder.setAttribute("width", mapW);
    holder.setAttribute("height", mapH);
    holder.setAttribute("preserveAspectRatio", "none");
    Object.assign(holder.style, { position: "absolute", top: 0, left: 0, opacity: 0, pointerEvents: "none" });
    const line = document.createElementNS(SVG_NS, "path");
    line.setAttribute("d", SETTINGS.routePath);
    holder.appendChild(line);
    el("world").appendChild(holder);
    path = walkPath(line, holder, SETTINGS.pointSpacing * (board[0] / mapW));
    holder.remove();
  }
  if (path.length < 2) { giveUp("The route came out empty. Check that it is one continuous line."); return false; }
  if (SETTINGS.reverseRoute) path.reverse();
  along = [0];
  for (let i = 1; i < path.length; i++)
    along.push(along[i - 1] + Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y));
  routeLength = along[along.length - 1];
  return true;
}
let branches = [];
function walkOneLine(node) {
  const pts = walkPath(node, mapSvg, SETTINGS.pointSpacing);
  if (pts.length < 2) return null;
  const run = [0];
  for (let i = 1; i < pts.length; i++)
    run.push(run[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return { path: pts, along: run, length: run[run.length - 1] };
}
function closestOn(line, x, y) {
  let best = 0, gap = Infinity;
  for (let i = 0; i < line.path.length; i++) {
    const d = (line.path[i].x - x) ** 2 + (line.path[i].y - y) ** 2;
    if (d < gap) { gap = d; best = i; }
  }
  return { off: Math.sqrt(gap), at: line.along[best] / (line.length || 1), index: best };
}
function buildBranches() {
  branches = [];
  if (!mapSvg || !SETTINGS.branchLines) return;
  const found = Array.prototype.slice.call(mapSvg.querySelectorAll(SETTINGS.branchLines))
    .filter(n => typeof n.getTotalLength === "function");
  if (!found.length) return;
  const mainLine = { id: "route", path: path, along: along, length: routeLength };
  const done = [mainLine];
  let waiting = found.map(node => {
    const line = walkOneLine(node);
    return line && Object.assign(line, { id: node.id || "(unnamed)", node: node });
  }).filter(Boolean);
  while (waiting.length) {
    let pick = null;
    waiting.forEach(line => {
      [0, 1].forEach(end => {
        const p = line.path[end ? line.path.length - 1 : 0];
        done.forEach(known => {
          const near = closestOn(known, p.x, p.y);
          if (!pick || near.off < pick.off)
            pick = { line: line, end: end, onto: known, at: near.at, off: near.off };
        });
      });
    });
    const far = pick.line.path[pick.end ? 0 : pick.line.path.length - 1];
    let other = null;
    done.forEach(known => {
      const near = closestOn(known, far.x, far.y);
      if (!other || near.off < other.off)
        other = { onto: known, at: near.at, off: near.off };
    });
    pick.line.joins  = { onto: pick.onto, at: pick.at, off: pick.off, end: pick.end };
    pick.line.rejoins = other.off <= SETTINGS.branchSnap ? other : null;
    if (pick.off > SETTINGS.branchSnap) {
      console.warn('The proposed line "' + pick.line.id + '" does not touch anything — ' +
        'its nearest end is ' + Math.round(pick.off) + ' units from ' + pick.joins.onto.id +
        '. Its waypoints will be placed at that end anyway. Move it closer to the ' +
        'line it leaves, or check it is meant to be a separate route.');
    }
    done.push(pick.line);
    branches.push(pick.line);
    waiting = waiting.filter(l => l !== pick.line);
  }
  if (SETTINGS.sayWhatItRead) branches.forEach(b => console.info(
    'proposed line "' + b.id + '" joins ' + b.joins.onto.id + ' at ' +
    b.joins.at.toFixed(3) + ' (' + b.joins.off.toFixed(1) + ' off)' +
    (b.rejoins ? ', rejoins ' + b.rejoins.onto.id + ' at ' + b.rejoins.at.toFixed(3)
               : ' — and stops')));
}
function ontoTheRoute(line, at, depth) {
  if (!line || line.id === "route" || (depth || 0) > 8) return at;
  const j = line.joins;
  if (!j) return at;
  if (j.end === 1) at = 1 - at;
  const from = ontoTheRoute(j.onto, j.at, (depth || 0) + 1);
  if (!line.rejoins) return from;
  const to = ontoTheRoute(line.rejoins.onto, line.rejoins.at, (depth || 0) + 1);
  return from + (to - from) * at;
}
function lineUnder(x, y) {
  let best = { line: null, off: Infinity, at: 0 }, second = Infinity;
  const mainLine = { id: "route", path: path, along: along, length: routeLength };
  [mainLine].concat(branches).forEach(line => {
    const near = closestOn(line, x, y);
    if (near.off < best.off) { second = best.off; best = { line: line, off: near.off, at: near.at }; }
    else if (near.off < second) second = near.off;
  });
  best.margin = second - best.off;
  return best;
}
function pointAt(distance) {
  distance = clamp(distance, 0, routeLength);
  let lo = 0, hi = along.length - 1;
  while (lo < hi - 1) { const mid = (lo + hi) >> 1; if (along[mid] <= distance) lo = mid; else hi = mid; }
  const a = path[lo], b = path[hi];
  const t = (distance - along[lo]) / ((along[hi] - along[lo]) || 1);
  return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), metres: mix(a.metres, b.metres, t), index: lo };
}
function nearestPoint(x, y) {
  let best = 0, bestGap = Infinity;
  for (let i = 0; i < path.length; i++) {
    const gap = (path[i].x - x) ** 2 + (path[i].y - y) ** 2;
    if (gap < bestGap) { bestGap = gap; best = i; }
  }
  return best;
}
function centreOf(node) {
  const b = node.getBBox();
  const dot = mapSvg.createSVGPoint();
  dot.x = b.x + b.width / 2;
  dot.y = b.y + b.height / 2;
  const rootAt = mapSvg.getScreenCTM(), nodeAt = node.getScreenCTM();
  return dot.matrixTransform((rootAt && nodeAt)
    ? rootAt.inverse().multiply(nodeAt) : mapSvg.createSVGMatrix());
}
function readHeightMarks() {
  const prefix = SETTINGS.heightMarks;
  if (!prefix || !mapSvg) return [];
  const found = [];
  mapSvg.querySelectorAll('[id^="' + prefix + '"]').forEach(node => {
    node.style.visibility = "hidden";
    const called = (node.dataset && node.dataset.name) || node.id;
    const said = /^(-?\d+(?:\.\d+)?)/.exec(called.slice(prefix.length));
    if (!said) return;
    const spot = centreOf(node);
    const i = nearestPoint(spot.x, spot.y);
    const off = Math.hypot(path[i].x - spot.x, path[i].y - spot.y) / routeLength;
    if (off > SETTINGS.heightMarkStray) {
      console.warn('height mark "' + node.id + '" is a long way off the route ('
                   + Math.round(off * 100) + '% of its length) — it is being '
                   + 'read at the nearest point anyway');
    }
    found.push({ at: along[i] / routeLength, metres: parseFloat(said[1]) });
  });
  found.sort((a, b) => a.at - b.at);
  found.forEach((m, i) => {
    const before = found[i - 1], after = found[i + 1];
    if (!before || !after) {
      const only = before || after;
      if (only && Math.abs(m.metres - only.metres) > SETTINGS.heightMarkJump * 2)
        console.warn("The height mark at " + (m.at * 100).toFixed(0) + "% of the route reads " +
          m.metres + " m, next to one of " + only.metres + " m. If that is not a real cliff, " +
          "check whether two marks in the drawing share a name: Illustrator renames the " +
          "second, and h-30 becomes h-301, which reads as three hundred and one metres. " +
          "A letter on the end — h-30b — cannot be misread.");
      return;
    }
    const between = (before.metres + after.metres) / 2;
    const swing = Math.abs(m.metres - between);
    if (swing > SETTINGS.heightMarkJump && swing > Math.abs(before.metres - after.metres) * 2)
      console.warn("The height mark at " + (m.at * 100).toFixed(0) + "% of the route reads " +
        m.metres + " m, between neighbours of " + before.metres + " m and " + after.metres +
        " m. If that is not a real cliff it is probably a typo — or two marks in the " +
        "drawing share a name and Illustrator renamed one of them.");
  });
  return found;
}
function placeWaypoints() {
  const placed = [];
  WAYPOINTS.forEach(w => {
    let distance = null;
    let node = null;
    let onLine = null;
    let alongLine = 0;
    let spot = null;
    if (w.marker && mapSvg) {
      node = mapSvg.querySelector(w.marker);
      if (node) { const q = centreOf(node); spot = { x: q.x, y: q.y }; }
      else console.warn('waypoint marker "' + w.marker +
                        '" is not in the artwork — skipping "' + w.title + '"');
    }
    if (typeof w.along === "number") {
      distance = clamp(w.along, 0, 1) * routeLength;
    } else {
      if (!spot && Array.isArray(w.at)) spot = { x: w.at[0], y: w.at[1] };
      if (!spot) return;
      const mine = lineUnder(spot.x, spot.y);
      onLine = mine.line;
      alongLine = mine.at;
      if (mine.off > SETTINGS.markerStray) console.warn(
        'The waypoint circle for "' + w.title + '" is ' + Math.round(mine.off) +
        ' units from any line. It has been placed on ' + mine.line.id + ' anyway.');
      if (mine.margin < mine.off * 2 && mine.margin < SETTINGS.markerStray) console.warn(
        'The waypoint circle for "' + w.title + '" is ' + mine.off.toFixed(1) +
        ' units from ' + mine.line.id + ' and only ' + (mine.off + mine.margin).toFixed(1) +
        ' from the next line along. Nudge it so it is clearly on one of them.');
      distance = clamp(ontoTheRoute(onLine, alongLine, 0), 0, 1) * routeLength;
    }
    const here = pointAt(distance);
    placed.push({
      title: w.title, text: w.text, metres: w.metres,
      north: typeof w.north === "number" ? w.north : null,
      slug: w.slug || slugify(w.title),
      kind: w.kind || "real",
      cost: w.cost || "", priority: w.priority || "",
      mapLink: w.mapLink || "",
      media: w.media || w.photo || null,
      marker: node,
      x: spot ? spot.x : here.x, y: spot ? spot.y : here.y,
      offRoute: !!(onLine && onLine.id !== "route"),
      onLine: onLine ? onLine.id : "route", alongLine: alongLine,
      distance: distance, fraction: distance / routeLength
    });
  });
  placed.sort((a, b) => a.fraction - b.fraction);
  return placed;
}
function northMarksOf(placed) {
  const marks = [];
  placed.forEach(s => {
    if (s.north === null) return;
    const last = marks[marks.length - 1];
    const turn = last ? last.turn + ((((s.north - last.turn) % 360) + 540) % 360 - 180) : s.north;
    marks.push({ at: s.distance, turn: turn });
  });
  return marks;
}
function northAt(distance) {
  const m = northMarks;
  if (!m.length) return 0;
  if (distance <= m[0].at) return m[0].turn;
  for (let i = 1; i < m.length; i++) {
    if (distance > m[i].at) continue;
    if (m[i].at <= m[i - 1].at) return m[i].turn;
    return mix(m[i - 1].turn, m[i].turn,
               slide(m[i - 1].at, m[i].at, distance, SETTINGS.compassTurnEase));
  }
  return m[m.length - 1].turn;
}
function slugify(text) {
  return String(text || "").toLowerCase()
    .replace(/[\u2018\u2019']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "stop";
}
function buildHeights() {
  const typed = stops.filter(s => typeof s.metres === "number")
                     .map(s => ({ at: s.fraction, metres: s.metres }));
  const marks = readHeightMarks().filter(m =>
    !typed.some(s => Math.abs(s.at - m.at) < SETTINGS.heightMarkClear));
  const known = typed.concat(marks).sort((a, b) => a.at - b.at);
  if (known.length < 2) return;
  path.forEach((p, i) => {
    const t = along[i] / routeLength;
    if (t <= known[0].at)                      { p.metres = known[0].metres; return; }
    if (t >= known[known.length - 1].at)       { p.metres = known[known.length - 1].metres; return; }
    for (let k = 0; k < known.length - 1; k++) {
      if (t <= known[k + 1].at) {
        const f = (t - known[k].at) / ((known[k + 1].at - known[k].at) || 1);
        p.metres = mix(known[k].metres, known[k + 1].metres, f);
        return;
      }
    }
  });
  const span = Math.round(SETTINGS.smoothElevation);
  if (span > 1) {
    const raw = path.map(p => p.metres);
    for (let i = 0; i < path.length; i++) {
      let sum = 0, n = 0;
      for (let k = i - span; k <= i + span; k++) {
        if (k < 0 || k >= raw.length) continue;
        sum += raw[k]; n++;
      }
      path[i].metres = sum / n;
    }
  }
  if (span > 1) {
    const drift = known.map(k => ({
      at: k.at,
      off: k.metres - pointAt(k.at * routeLength).metres
    }));
    path.forEach((p, j) => {
      const t = along[j] / routeLength;
      let off = drift[drift.length - 1].off;
      if (t <= drift[0].at) off = drift[0].off;
      else for (let k = 0; k < drift.length - 1; k++) {
        if (t <= drift[k + 1].at) {
          off = mix(drift[k].off, drift[k + 1].off,
                    (t - drift[k].at) / ((drift[k + 1].at - drift[k].at) || 1));
          break;
        }
      }
      p.metres += off;
    });
  }
  haveHeights = true;
  downhillTrail = SETTINGS.signedElevation &&
                  path[path.length - 1].metres < path[0].metres;
  climbedTo = new Array(path.length);
  climbedTo[0] = 0;
  for (let i = 1; i < path.length; i++) {
    const rise = path[i].metres - path[i - 1].metres;
    if (rise > 0) totalClimb += rise;
    climbedTo[i] = totalClimb;
    highest = Math.max(highest, path[i].metres);
  }
  stops.forEach(s => { if (typeof s.metres !== "number") s.metres = pointAt(s.distance).metres; });
}
function start() {
  const world = el("world");
  world.style.width  = mapW + "px";
  world.style.height = mapH + "px";
  el("trail").setAttribute("viewBox", "0 0 " + mapW + " " + mapH);
  el("trail").setAttribute("width", mapW);
  el("trail").setAttribute("height", mapH);
  if (!buildRoute()) return;
  buildBranches();
  stops = placeWaypoints();
  northMarks = northMarksOf(stops);
  buildHeights();
  const perMetre = SETTINGS.trailLength
    ? (SETTINGS.trailLength * 1000) / routeLength
    : SETTINGS.metresPerPixel;
  const realLength = perMetre ? routeLength * perMetre : null;
  if (perMetre) console.info(
    "Trail scale: the route measures " + Math.round(routeLength) + " map units; at " +
    perMetre.toFixed(3) + " m per unit that is " + (realLength / 1000).toFixed(2) + " km" +
    (SETTINGS.trailLength ? " (from SETTINGS.trailLength)" : " (from SETTINGS.metresPerPixel)"));
  const shape = "M" + path.map(p => p.x.toFixed(1) + " " + p.y.toFixed(1)).join(" L");
  ["trailOutline", "trailAhead", "trailWalked"].forEach(id => el(id).setAttribute("d", shape));
  el("trailOutline").style.stroke = "var(--trail-outline)";
  el("trailAhead").style.stroke   = "var(--trail-ahead)";
  el("trailWalked").style.stroke  = "var(--trail-walked)";
  const drawLength = el("trailWalked").getTotalLength();
  const chips = [];
  function addChip(id, inner) {
    const node = document.createElement("div");
    node.className = "tm-label";
    if (id) node.id = "tm-" + id;
    node.innerHTML = inner;
    el("labels").appendChild(node);
    return node;
  }
  document.documentElement.style.setProperty("--marker-size", SETTINGS.waypointSize + "px");
  if (SETTINGS.waypointRing)
    document.documentElement.style.setProperty("--marker-ring", SETTINGS.waypointRing + "px");
  if (SETTINGS.waypointRingWish)
    document.documentElement.style.setProperty("--marker-ring-wish", SETTINGS.waypointRingWish + "px");
  if (SETTINGS.showWaypointLabels || SETTINGS.drawWaypoints) {
    const wire = (node, s, i) => {
      if (s.kind === "wishful") node.classList.add("tm-wishful");
      node.style.left = s.x + "px";
      node.style.top  = s.y + "px";
      if (SETTINGS.cardsReopenOnClick) {
        node.title = WORDS.openCard;
        node.classList.add("tm-clickable");
        node.addEventListener("click", () => { byHand(); tapCard(i); });
      }
      chips.push(node);
    };
    stops.forEach((s, i) => {
      const chip = addChip("",
        (SETTINGS.drawWaypoints ? '<div class="tm-pin"></div>' : "") +
        (SETTINGS.showWaypointDots && !SETTINGS.drawWaypoints ? '<div class="tm-dot"></div>' : ""));
      chip.classList.add("tm-ringOnly");
      wire(chip, s, i);
      s.chip = chip;
    });
    if (SETTINGS.showWaypointLabels) stops.forEach((s, i) => {
      const tag = addChip("", '<div class="tm-tag">' + s.title + "</div>");
      tag.classList.add("tm-nameOnly");
      wire(tag, s, i);
      s.tag = tag;
    });
  }
  const walker = addChip("walker", '<div class="tm-ring"></div><div class="tm-dot"></div>');
  (PAGE.CROSSINGS || []).forEach((cross, n) => {
    if (!SETTINGS.crossings) return;
    const mark = mapSvg && mapSvg.querySelector(SETTINGS.crossingMark + (n + 1));
    if (!mark) {
      console.warn('The crossing "' + cross.label + '" has no ' +
                   SETTINGS.crossingMark + (n + 1) + " circle in the artwork, " +
                   "so it has not been placed.");
      return;
    }
    const wishful = cross.kind === "wishful";
    const box = mark.getBBox();
    const node = addChip("", '<a class="tm-cross' + (wishful ? " is-wishful" : "") +
      '" href="' + cross.href + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"' +
      ' stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M9 7H6a4 4 0 0 0 0 8h3"/><path d="M15 7h3a4 4 0 0 1 0 8h-3"/>' +
      '<path d="M8 11h8"/></svg>' +
      '<span>' + cross.label + "</span></a>");
    node.classList.add("tm-crossing");
    if (wishful) {
      node.classList.add("tm-wishfulCross");
      crossingsWishful.push(node);
    }
    node.style.left = (box.x + box.width / 2) + "px";
    node.style.top  = (box.y + box.height / 2) + "px";
    chips.push(node);
    crossingChips.push({ node, mapX: box.x + box.width / 2, mapY: box.y + box.height / 2 });
  });
  let openPanel = null;
  const anyWishful = stops.some(s => s.kind === "wishful");
  const wishfulLocked = SETTINGS.trailKind === "wishful";
  const panelFor = {
    legend: { title: WORDS.legendTitle, note: WORDS.legendNote, body: legendRows },
    layers: { title: WORDS.layersTitle, note: WORDS.layersNote, body: layerSwitches }
  };
  function legendRows() {
    return '<ul class="tm-legend">' + WORDS.legend.map(row =>
      '<li><img class="tm-sw" alt="" src="' + (SETTINGS.legendFolder || SETTINGS.iconFolder) + row.swatch +
      '.svg" data-swatch="' + row.swatch + '"><span>' + row.label +
      "</span></li>").join("") + "</ul>";
  }
  el("panelBody").addEventListener("error", e => {
    const img = e.target;
    if (!img.classList || !img.classList.contains("tm-sw")) return;
    img.style.visibility = "hidden";
    console.warn('Legend icon "' + img.dataset.swatch + '" did not load from "' +
      img.getAttribute("src") + '".\n  Check that the legend folder really sits' +
      ' beside this page. On Windows, "Extract All" on a zip whose contents are' +
      ' already inside a folder gives you legend\\legend\\ — one level too deep.');
  }, true);
  function layerSwitches() {
    const rows = [];
    if (anyWishful) rows.push(switchRow("wishful", WORDS.layerWishful,
                                        wishfulLocked ? WORDS.layerWishfulLocked
                                                      : WORDS.layerWishfulNote,
                                        wishfulOn, wishfulLocked));
    if (SETTINGS.autoLoadSwitch)
      rows.push(switchRow("autoload", WORDS.layerAutoLoad,
                          autoLoadOn ? WORDS.layerAutoLoadOn : WORDS.layerAutoLoadOff,
                          autoLoadOn));
    if (SETTINGS.satelliteImage && satelliteOk)
      rows.push(switchRow("satellite", WORDS.layerSatellite,
                          WORDS.layerSatelliteNote, satelliteOn));
    return '<div class="tm-switches">' + rows.join("") + "</div>";
  }
  function switchRow(name, label, note, on, locked) {
    return '<button class="tm-switch' + (on ? " is-on" : "") +
           (locked ? " is-locked" : "") + '" type="button" ' +
           (locked ? "disabled " : "") +
           'data-layer="' + name + '" role="switch" aria-checked="' + on + '">' +
           '<span class="tm-track"><span class="tm-knobby"></span></span>' +
           '<span class="tm-switchText"><b>' + label + "</b><small>" + note +
           "</small></span></button>";
  }
  buildPanels = function () {
    if (!openPanel) return;
    const p = panelFor[openPanel];
    el("panelTitle").textContent = p.title;
    el("panelNote").textContent = p.note || "";
    el("panelNote").hidden = !p.note;
    el("panelBody").innerHTML = p.body();
  };
  function showPanel(which) {
    openPanel = (openPanel === which) ? null : which;
    if (openPanel) el("panel").hidden = false;
    el("panel").classList.toggle("is-open", !!openPanel);
    el("legendBtn").classList.toggle("is-on", openPanel === "legend");
    el("layersBtn").classList.toggle("is-on", openPanel === "layers");
    el("legendBtn").setAttribute("aria-expanded", openPanel === "legend");
    el("layersBtn").setAttribute("aria-expanded", openPanel === "layers");
    buildPanels();
  }
  applyLayers = function () {
    stops.forEach((s, i) => {
      if (s.kind !== "wishful") return;
      if (s.marker) s.marker.style.display = wishfulOn ? "" : "none";
      if (s.chip) s.chip.style.display = wishfulOn ? "" : "none";
      if (s.tag)  s.tag.style.display  = wishfulOn ? "" : "none";
    });
    document.querySelectorAll("#tm-profile .tm-wpdot.tm-wishful")
            .forEach(d => { d.style.display = wishfulOn ? "" : "none"; });
    crossingsWishful.forEach(node => {
      node.style.display = wishfulOn ? "" : "none";
    });
    wishfulArt.forEach(node => {
      if (wishfulOn) {
        node.style.display = "";
        node.classList.add("tm-fading");
        requestAnimationFrame(() => requestAnimationFrame(() =>
          node.classList.remove("tm-fading")));
      } else {
        node.classList.add("tm-fading");
        setTimeout(() => {
          if (!wishfulOn) node.style.display = "none";
        }, SETTINGS.wishfulFadeMs);
      }
    });
    if (stepperNeedsRefresh) stepperNeedsRefresh();
    const printed = mapSvg && SETTINGS.satelliteHides
                  ? mapSvg.querySelector(SETTINGS.satelliteHides) : null;
    const paper   = mapSvg ? mapSvg.querySelector("#background") : null;
    const showPhoto = satelliteOn && satelliteOk;
    if (printed) printed.style.display = showPhoto ? "none" : "";
    if (paper)   paper.style.display   = showPhoto ? "none" : "";
    const photo = el("satellite");
    if (photo) photo.style.display = showPhoto ? "" : "none";
    if (flatPicture) {
      const useFlat = !showPhoto;
      flatPicture.style.display = useFlat ? "" : "none";
      mapSvg.style.visibility   = useFlat ? "hidden" : "";
      switchedArt().forEach(node => { node.style.visibility = useFlat ? "visible" : ""; });
    }
    document.body.classList.toggle("tm-satellite", showPhoto);
    if (lensAt < 0.9995) untangleSoon();
  };
  function placeRail() {
    const rail = el("rail");
    if (!rail || !cards.length) return;
    rail.style.setProperty("--rail-drop", "0px");
    const here = rail.getBoundingClientRect();
    const column = el("cards").getBoundingClientRect();
    const overlaps = column.left < here.right && column.right > here.left;
    if (!SETTINGS.railBelowCardsOnPhone || !overlaps) {
      rail.style.removeProperty("--rail-drop");
      return;
    }
    if (shouldPeek()) {
      rail.style.removeProperty("--rail-drop");
      return;
    }
    let lowest = here.top;
    cards.forEach(card => {
      const box = card.getBoundingClientRect();
      if (box.height > 0 && box.top > lowest) lowest = box.top;
    });
    rail.style.setProperty("--rail-drop", Math.max(0, Math.round(lowest - here.top)) + "px");
  }
  let flatPicture = null;
  const switchedArt = () => wishfulArt.concat(stops
    .filter(s => s.kind === "wishful" && s.marker).map(s => s.marker));
  let flattening  = false;
  function flattenArtwork() {
    if (!SETTINGS.flattenOnPhone || !isPhone() || !mapSvg || flatPicture || flattening) return;
    const wouldBe = SETTINGS.flattenWidth * SETTINGS.flattenWidth * mapH / mapW;
    if (wouldBe > SETTINGS.flattenMostPixels) return;
    if (SETTINGS.flattenWidth / mapW < SETTINGS.flattenLeastSharp) return;
    flattening = true;
    const keepOut = [];
    const switched = switchedArt();
    mapSvg.querySelectorAll("[id]").forEach(node => {
      const look = getComputedStyle(node);
      if (switched.indexOf(node) >= 0 ||
          look.visibility === "hidden" || look.display === "none") {
        keepOut.push([node, node.style.display]);
      }
    });
    keepOut.forEach(([node]) => { node.style.display = "none"; });
    let source;
    try { source = new XMLSerializer().serializeToString(mapSvg); }
    catch (e) { source = null; }
    keepOut.forEach(([node, was]) => { node.style.display = was; });
    if (!source) return;
    const url = URL.createObjectURL(new Blob([source], { type: "image/svg+xml" }));
    const drawing = new Image();
    drawing.onload = () => {
      try {
        const wide = Math.max(1, Math.round(SETTINGS.flattenWidth));
        const tall = Math.max(1, Math.round(wide * mapH / mapW));
        const sheet = document.createElement("canvas");
        sheet.width = wide; sheet.height = tall;
        sheet.getContext("2d").drawImage(drawing, 0, 0, wide, tall);
        const flat = new Image();
        flat.onload = () => {
          flat.id = "tm-flatMap";
          flat.alt = "";
          flat.style.width  = mapW + "px";
          flat.style.height = mapH + "px";
          mapSvg.parentNode.insertBefore(flat, mapSvg);
          flatPicture = flat;
          applyLayers();
        };
        flat.src = sheet.toDataURL("image/webp", 0.9);
      } catch (e) {   }
      URL.revokeObjectURL(url);
    };
    drawing.onerror = () => URL.revokeObjectURL(url);
    drawing.src = url;
  }
  el("panel").addEventListener("transitionend", e => {
    if (e.target === el("panel") && e.propertyName === "opacity" && !openPanel) {
      el("panel").hidden = true;
    }
  });
  el("panelClose").addEventListener("click", () => showPanel(openPanel));
  el("legendBtn").addEventListener("click", () => showPanel("legend"));
  el("layersBtn").addEventListener("click", () => showPanel("layers"));
  el("panelBody").addEventListener("click", e => {
    const sw = e.target.closest(".tm-switch");
    if (!sw) return;
    byHand();
    if (sw.dataset.layer === "wishful")   wishfulOn = !wishfulOn;
    if (sw.dataset.layer === "satellite") satelliteOn = !satelliteOn;
    if (sw.dataset.layer === "autoload") {
      autoLoadOn = !autoLoadOn;
      reshapeTheCards();
      wake();
    }
    applyLayers();
    buildPanels();
    nudge();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && openPanel) showPanel(openPanel);
  });
  el("legendBtn").addEventListener("click", byHand);
  el("layersBtn").addEventListener("click", byHand);
  el("legendBtn").hidden = !SETTINGS.showLegend;
  el("layersBtn").hidden = !SETTINGS.showLayers ||
                           (!anyWishful && !SETTINGS.satelliteImage &&
                            !SETTINGS.autoLoadSwitch);
  el("legendBtn").querySelector(".tm-railName").textContent = WORDS.legendName;
  el("layersBtn").querySelector(".tm-railName").textContent = WORDS.layersName;
  el("legendBtn").title = WORDS.legendName;
  el("layersBtn").title = WORDS.layersName;
  el("panelClose").title = WORDS.closePanel;
  wishfulOn   = (SETTINGS.trailKind === "wishful") || SETTINGS.wishfulOn !== false;
  satelliteOn = SETTINGS.satelliteOn === true;
  applyLayers();
  if (SETTINGS.openPanelAtStart) showPanel(SETTINGS.openPanelAtStart);
  if (SETTINGS.cardsReopenOnClick) stops.forEach((s, i) => {
    if (!s.marker) return;
    s.marker.style.cursor = "pointer";
    s.marker.addEventListener("click", () => { byHand(); tapCard(i); });
  });
  let frontCard = -1, frontShowing = false;
  let iconsPlayedFor = -1;
  if (typeof window.HappyTrailsCards !== "function") {
    giveUp("This page needs <code>waypoint-card.js</code>, which is not "
           + "there. It sits beside <code>trail-engine.js</code> and holds "
           + "the waypoint cards; upload the two together.");
    return;
  }
  if (SETTINGS.linkToStops) {
    const page = location.origin + location.pathname;
    stops.forEach(s => { if (s.slug) s.share = page + "#" + s.slug; });
  }
  const deck = HappyTrailsCards({
    host:     el("cards"),
    veil:     el("cardveil"),
    stops:    stops,
    settings: SETTINGS,
    words:    WORDS,
    haveHeights: haveHeights,
    perMetre: perMetre,
    numbering: true,
    front:    () => frontCard,
    onClose:  i => { byHand(); putAway(i); },
    onOpen:   i => openCard(i),
    onBig:    on => {
      heldAt = window.scrollY;
      if (on) wanted = scrolled();
    },
    wake:     () => wake(),
    onAMeteredLine: onAMeteredLine,
  });
  el("cards").addEventListener("card:grew", () => wake());
  const cards       = deck.cards;
  if (window.ResizeObserver) {
    const watchSizes = new ResizeObserver(() => wake());
    watchSizes.observe(el("cards"));
    cards.forEach(card => watchSizes.observe(card));
  }
  el("cards").addEventListener("click", e => {
    const card = e.target.closest(".tm-card");
    if (!card || !card.classList.contains("is-behind")) return;
    const i = cards.indexOf(card);
    if (i < 0) return;
    e.preventDefault();
    e.stopPropagation();
    byHand();
    openCard(i, false, false);
  }, true);
  const playTheRightVideo = deck.playTheRightVideo;
  const setBig      = deck.setBig;
  const roomToGrow  = deck.roomToGrow;
  const bigOn = () => deck.isBig();
  let heldAt = 0;
  const cardState = stops.map(() => ({ shownness: 1, closed: false, held: false }));
  let leaderPen = null;
  let closeToken = 0, closePending = false;
  let cardsMoving = false;
  let frameX = 0.5, frameY = 0.5;
  let compassLean = 0;
  const compassBadge = el("compass");
  let scrubbing = false;
  let halfShownStop = -1, settleTimer = 0, settling = 0, lastTouchedAt = 0;
  const touched = () => {
    lastTouchedAt = performance.now();
    if (settling) { cancelAnimationFrame(settling); settling = 0; settleTimer = 0; }
  };
  ["wheel", "touchstart", "touchmove", "keydown", "pointerdown"].forEach(type =>
    addEventListener(type, touched, { passive: true, capture: true }));
  addEventListener("scroll", () => { if (!settling) lastTouchedAt = performance.now(); },
                   { passive: true });
  function settleOnto() {
    settleTimer = 0;
    if (halfShownStop < 0) return;
    const quietFor = performance.now() - lastTouchedAt;
    if (quietFor < SETTINGS.settleAfterMs) {
      settleTimer = setTimeout(settleOnto, SETTINGS.settleAfterMs - quietFor);
      return;
    }
    const from = window.scrollY;
    let i = halfShownStop, best = Infinity;
    liveStops().forEach(k => {
      const far = Math.abs(pageAtStop(k) - from);
      if (far < best) { best = far; i = k; }
    });
    const gap = pageAtStop(i) - from;
    if (Math.abs(gap) < 2) return;
    const still = window.matchMedia &&
                  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) { window.scrollTo(0, from + gap); return; }
    const began = performance.now();
    const step = now => {
      const f = Math.min(1, (now - began) / SETTINGS.settleMs);
      const e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
      window.scrollTo(0, Math.round(from + gap * e));
      if (f < 1) { settling = requestAnimationFrame(step); return; }
      settling = 0;
    };
    settling = requestAnimationFrame(step);
  }
  let arrivedAt = -1, heldFrom = -2;
  function byHand() { document.dispatchEvent(new CustomEvent("trail:handover")); }
  let swapping = null;
  function closeCard(i) {
    closePending = false;
    cardState[i].closed = true;
    cardState[i].held = false;
    if (deck && deck.cards[i]) deck.cards[i].classList.remove("is-grown");
    if (bigOn()) setBig(false, i, true);
    wake();
  }
  function shouldPeek() {
    if (!SETTINGS.peekCards || !deck || !deck.peek) return false;
    if (document.body.classList.contains("tm-touring")) return false;
    if (SETTINGS.peekWithAutoLoadOff && !autoLoadOn) return true;
    if (!SETTINGS.peekOnAPhone) return false;
    return !!(window.matchMedia &&
              window.matchMedia("(max-width: " + SETTINGS.phoneWidth + "px)").matches);
  }
  function reshapeTheCards() {
    if (!deck || !deck.peek) return;
    const small = shouldPeek();
    deck.cards.forEach(card => {
      if (card.classList.contains("is-grown")) return;
      deck.peek(card, small);
    });
  }
  function openCard(i, quietly, full) {
    closeToken++;
    closePending = false;
    if (leaderPen) leaderPen.cancel();
    const wasFront = frontCard;
    if (deck && deck.peek) {
      const small = shouldPeek();
      deck.cards.forEach((card, k) => {
        if (k === i && card.classList.contains("is-grown")) return;
        deck.peek(card, small);
      });
      if (full && small && deck.cards[i]) {
        deck.peek(deck.cards[i], false);
        deck.cards[i].classList.add("is-grown");
      }
    }
    heldFrom = arrivedAt;
    cardState.forEach((state, k) => {
      state.held = (k === i);
      if (k === i) state.closed = false;
    });
    wake();
    if (!quietly && wasFront >= 0 && wasFront !== i) swapping = { out: wasFront, in: i, at: 0 };
  }
  function tapCard(i) {
    const card = deck && deck.cards[i];
    const upNow = frontCard === i && !cardState[i].closed && !closePending;
    if (upNow && !(card && card.classList.contains("is-peek"))) putAway(i);
    else openCard(i, false, true);
  }
  function closeAllCards() {
    closePending = false;
    if (bigOn()) setBig(false, undefined, true);
    if (deck) deck.cards.forEach(card => card.classList.remove("is-grown"));
    cardState.forEach((state, i) => { state.held = false; state.closed = true; });
    wake();
  }
  function lineLeaves(full) {
    if (!leaderPen || !leaderPen.drawn()) return Promise.resolve();
    const gone = leaderPen.retract(full ? 1 : SETTINGS.leaderOutLead);
    wake();
    return gone;
  }
  function putAway(i, full) {
    const token = ++closeToken;
    closePending = true;
    return lineLeaves(full).then(() => { if (token === closeToken) closeCard(i); });
  }
  function putAwayAll(full) {
    const token = ++closeToken;
    closePending = true;
    return lineLeaves(full).then(() => { if (token === closeToken) closeAllCards(); });
  }
  const SCROLL_KEYS = [" ", "PageUp", "PageDown", "Home", "End",
                       "ArrowUp", "ArrowDown"];
  addEventListener("wheel", e => { if (bigOn()) e.preventDefault(); },
                   { passive: false });
  addEventListener("touchmove", e => { if (bigOn()) e.preventDefault(); },
                   { passive: false });
  addEventListener("keydown", e => {
    if (e.key !== "Escape" || bigOn()) return;
    if (openPanel) return;
    putAwayAll();
  });
  addEventListener("keydown", e => {
    if (!bigOn()) return;
    if (e.key === "Escape") { setBig(false); return; }
    const inTheCard = e.target && e.target.closest && e.target.closest(".tm-card");
    if (!inTheCard && SCROLL_KEYS.indexOf(e.key) >= 0) e.preventDefault();
  });
  addEventListener("scroll", () => {
    if (bigOn() && Math.abs(window.scrollY - heldAt) > 1) window.scrollTo(0, heldAt);
  }, { passive: true });
  el("cardveil").addEventListener("click", () => setBig(false));
  addEventListener("resize", () => { if (bigOn() && !roomToGrow()) setBig(false, -1, true); });
  const STEPS = SETTINGS.profileDetail, GRAPH_W = 1000, GRAPH_H = 100;
  const graphX = i => (i / (STEPS - 1)) * GRAPH_W;
  let heights = [], lowMark = 0, highMark = 1, walkedLine, cursorLine, cursorKnob;
  const graphY = m => GRAPH_H - ((m - lowMark) / ((highMark - lowMark) || 1)) * (GRAPH_H - 8) - 4;
  if (haveHeights) {
    for (let i = 0; i < STEPS; i++) heights.push(pointAt((i / (STEPS - 1)) * routeLength).metres);
    lowMark = Math.min.apply(null, heights);
    highMark = Math.max.apply(null, heights);
    let d = "M0 " + graphY(heights[0]);
    for (let i = 1; i < STEPS; i++) d += " L" + graphX(i) + " " + graphY(heights[i]);
    el("profile").innerHTML =
      '<svg viewBox="0 0 ' + GRAPH_W + " " + GRAPH_H + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<path class="tm-under" d="' + d + " L" + GRAPH_W + " " + GRAPH_H + " L0 " + GRAPH_H + ' Z"/>' +
      '<path class="tm-whole" d="' + d + '"/>' +
      '<path class="tm-walked" id="tm-graphWalked" d=""/>' +
      '<line class="tm-cursor" id="tm-graphCursor" x1="0" y1="0" x2="0" y2="' + GRAPH_H + '"/>' +
      '</svg>' +
      stops.filter(s => !s.offRoute).map(s =>
        '<div class="tm-wpdot' + (s.kind === "wishful" ? ' tm-wishful' : '') +
        '" title="' + s.title + '" style="left:' +
        (s.fraction * 100).toFixed(3) + '%;top:' +
        (graphY(s.metres) / GRAPH_H * 100).toFixed(3) + '%"></div>').join("") +
      '<div class="tm-knob" id="tm-graphKnob"></div>';
    walkedLine = el("graphWalked");
    cursorLine = el("graphCursor");
    cursorKnob = el("graphKnob");
  } else {
    el("profile").style.display = "none";
    el("boxElevation").style.display = "none";
    el("boxAscent").style.display = "none";
  }
  if (!perMetre) el("boxDistance").style.display = "none";
  let lockedTo = { w: 0, h: 0 };
  let scrollSpan = 0;
  function measureTheSpan() {
    scrollSpan = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }
  function lockTheScroll() {
    if (!SETTINGS.lockPageHeight) {
      document.documentElement.style.setProperty("--scroll-length", SETTINGS.pageHeight + "vh");
      requestAnimationFrame(measureTheSpan);
      return;
    }
    const w = window.innerWidth, h = window.innerHeight;
    const widthChanged  = w !== lockedTo.w;
    const heightJumped  = Math.abs(h - lockedTo.h) > SETTINGS.bigResizePx;
    if (!widthChanged && !heightJumped) return;
    lockedTo = { w: w, h: h };
    document.documentElement.style.setProperty(
      "--scroll-length", Math.round(h * SETTINGS.pageHeight / 100) + "px");
    requestAnimationFrame(measureTheSpan);
  }
  lockTheScroll();
  measureTheSpan();
  addEventListener("load", () => requestAnimationFrame(measureTheSpan));
  nameTheClimb();
  el("closingTotal").innerHTML  = perMetre ? (realLength / 1000).toFixed(1) + "<i>" + WORDS.km + "</i>"
                                           : Math.round(routeLength) + "<i>" + WORDS.units + "</i>";
  el("closingAscent").innerHTML = !haveHeights ? "—"
    : (downhillTrail ? signed(path[path.length - 1].metres - path[0].metres)
                     : Math.round(totalClimb)) + "<i>" + WORDS.metres + "</i>";
  el("closingHigh").innerHTML   = haveHeights ? Math.round(highest)    + "<i>" + WORDS.metres + "</i>" : "—";
  let wanted = 0, shown = 0, ticking = false, lastFrame = 0, reading = false;
  let bandUp = false;
  let named = -1, followTheWalk = () => {};
  let lastZoom  = -1;
  let graphUpTo = -1;
  let graphSoFar = "";
  const scrolled = () => (scrollSpan > 0 ? clamp(window.scrollY / scrollSpan, 0, 1) : 0);
  const wholeMapZoom = () =>
    Math.min(stageW() / mapW, stageH() / mapH) * SETTINGS.overviewFit;
  const swoopIn  = SETTINGS.zoomOutAtStart ? SETTINGS.zoomInOver  : 0;
  const pullOutHere = SETTINGS.zoomOutAtEnd &&
                      !(isHandheld() && SETTINGS.noPullBackOnAPhone);
  const swoopOut = pullOutHere ? SETTINGS.zoomOutOver : 0;
  const walkFrom = SETTINGS.openingHold + swoopIn;
  const walkTo   = walkFrom + 1;
  const pulledOut = walkTo + swoopOut;
  const pageSpan  = pulledOut + SETTINGS.closingHold;
  function draw(atPage, sinceLastFrame) {
    const down = atPage * pageSpan;
    const p = clamp(down - walkFrom, 0, 1);
    const flyIn  = SETTINGS.zoomOutAtStart
                 ? 1 - slide(SETTINGS.openingHold, walkFrom, down, SETTINGS.zoomEase) : 0;
    const flyOut = pullOutHere
                 ? slide(walkTo, pulledOut, down, SETTINGS.zoomEase) : 0;
    const here = Math.max(flyIn, flyOut);
    const spot = pointAt(p * routeLength);
    const walkZoom = isPhone() ? SETTINGS.zoomWalkingPhone : SETTINGS.zoomWalking;
    const zoom = mixZoom(walkZoom, wholeMapZoom(), here);
    if (SETTINGS.lookAhead) {
      const on = p * routeLength;
      const ahead = pointAt(Math.min(routeLength, on + routeLength * SETTINGS.lookAheadBy));
      const back  = pointAt(Math.max(0, on - routeLength * SETTINGS.lookAheadBy * 0.4));
      const dx = ahead.x - back.x, dy = ahead.y - back.y;
      const run = Math.hypot(dx, dy) || 1;
      const across = Math.abs(dx) / run;
      const wantX = mix(SETTINGS.frameDownX, SETTINGS.frameAcrossX, across);
      const wantY = mix(SETTINGS.frameDownY, SETTINGS.frameAcrossY, across);
      const step = Math.min(1, Math.max(1, sinceLastFrame) / Math.max(1, SETTINGS.frameEaseMs));
      frameX += (wantX - frameX) * step;
      frameY += (wantY - frameY) * step;
    } else {
      frameX = 0.5; frameY = 0.5;
    }
    const offX = (frameX - 0.5) * stageW();
    const offY = (frameY - 0.5) * stageH();
    let midX = mix(spot.x - offX / zoom, mapW / 2, here);
    let midY = mix(spot.y - offY / zoom, mapH / 2, here);
    const lift = isPhone()
               ? Math.round(stageH() * SETTINGS.raisePointOnPhone * (1 - here)) : 0;
    if (SETTINGS.keepInsideEdges) {
      const halfW  = stageW() / 2 / zoom;
      const above  = (stageH() / 2 - lift) / zoom;
      const below  = (stageH() / 2 + lift) / zoom;
      const wantX = midX, wantY = midY;
      midX = mapW * zoom >= stageW() ? clamp(midX, halfW, mapW - halfW) : mapW / 2;
      midY = mapH * zoom >= stageH() ? clamp(midY, above, mapH - below)
                                     : mapH / 2 - lift / zoom;
      const letGo = SETTINGS.holdEdgesUntil > 0
                  ? ramp(SETTINGS.holdEdgesFrom, SETTINGS.holdEdgesUntil, p) : 1;
      if (letGo > 0) { midX = mix(midX, wantX, letGo); midY = mix(midY, wantY, letGo); }
    }
    world.style.transform =
      "translate(" + (stageW() / 2) + "px," + (stageH() / 2 - lift) + "px)" +
      " scale(" + zoom + ") translate(" + (-midX) + "px," + (-midY) + "px)";
    for (let i = 0; i < crossingChips.length; i++) {
      const c = crossingChips[i];
      const sx = (1 - lensAt) * stageW() / 2 + lensAt * (stageW() / 2 + (c.mapX - midX) * zoom);
      const sy = (1 - lensAt) * stageH() / 2 + lensAt * (stageH() / 2 - lift + (c.mapY - midY) * zoom);
      takesInput(c.node, sx > 0 && sy > 0 && sx < stageW() && sy < stageH());
    }
    const seen = zoom * lensAt;
    const follow = isPhone() ? SETTINGS.furnitureFollowsZoomOutOnPhone
                             : SETTINGS.furnitureFollowsZoomOut;
    const drawnAt = zoom * Math.pow(lensAt, 1 - follow);
    if (seen !== lastZoom) {
      lastZoom = seen;
      el("trailOutline").style.strokeWidth = (SETTINGS.trailWidth + SETTINGS.trailOutlineExtra) / drawnAt;
      el("trailAhead").style.strokeWidth   = (SETTINGS.trailWidth * SETTINGS.trailAheadWidth) / drawnAt;
      el("trailWalked").style.strokeWidth  = SETTINGS.trailWidth / drawnAt;
      el("trailAhead").style.strokeDasharray = (SETTINGS.trailWidth * SETTINGS.trailAheadDot / drawnAt) +
                                         " " + (SETTINGS.trailWidth * SETTINGS.trailAheadGap / drawnAt);
      el("trailWalked").style.strokeDasharray = drawLength;
      chipShrink = 1 - here * SETTINGS.pinShrinkOnPullBack;
      riderScale = drawnAt / (chipShrink || 1);
      const hold = "scale(" + ((1 / drawnAt) * chipShrink) + ")";
      for (let i = 0; i < chips.length; i++) chips[i].style.transform = hold;
      walker.style.transform = hold;
      if (lensAt === lensWant && (lensAt < 0.9995 || lastUntangledOut)) { lastUntangledOut = lensAt < 0.9995; untangleSoon(); }
    }
    el("trailWalked").style.strokeDashoffset = drawLength * (1 - p);
    if (compassBadge) {
      if (SETTINGS.compassSway) {
        const leanTo = clamp((frameX - 0.5) * SETTINGS.compassSway, -3, 3);
        compassLean += (leanTo - compassLean) *
          Math.min(1, Math.max(1, sinceLastFrame) / 500);
      }
      const turn = SETTINGS.compassTurns ? northAt(p * routeLength) : 0;
      compassBadge.style.setProperty("--compass-turn", (turn + compassLean).toFixed(2) + "deg");
    }
    walker.style.left = spot.x + "px";
    walker.style.top  = spot.y + "px";
    walker.style.opacity = (1 - here * 0.65).toFixed(2);
    el("labels").style.setProperty("--tag-fade",
      Math.max(0, 1 - here * SETTINGS.tagFadeOnPullBack).toFixed(3));
    if (perMetre) say("valDistance", (p * realLength / 1000).toFixed(2), WORDS.km);
    say("valComplete", String(Math.round(p * 100)), WORDS.percent);
    if (haveHeights) {
      say("valElevation", String(Math.round(spot.metres)), WORDS.metres);
      say("valAscent",
          downhillTrail ? signed(spot.metres - path[0].metres)
                        : String(Math.round(climbedTo[spot.index] || 0)),
          WORDS.metres);
      const exact = p * (STEPS - 1), whole = Math.floor(exact);
      if (whole !== graphUpTo) {
        if (whole > graphUpTo && graphUpTo >= 0) {
          for (let i = graphUpTo + 1; i <= whole; i++)
            graphSoFar += " L" + graphX(i) + " " + graphY(heights[i]);
        } else {
          graphSoFar = "M0 " + graphY(heights[0]);
          for (let i = 1; i <= whole; i++)
            graphSoFar += " L" + graphX(i) + " " + graphY(heights[i]);
        }
        graphUpTo = whole;
      }
      walkedLine.setAttribute("d",
        graphSoFar + " L" + (exact / (STEPS - 1)) * GRAPH_W + " " + graphY(spot.metres));
      const cx = (exact / (STEPS - 1)) * GRAPH_W;
      cursorLine.setAttribute("x1", cx); cursorLine.setAttribute("x2", cx);
      cursorKnob.style.left = (cx / GRAPH_W * 100) + "%";
      cursorKnob.style.top  = (graphY(spot.metres) / GRAPH_H * 100) + "%";
    }
    let arriving = -1;
    const narrow    = isPhone();
    const staysFor  = narrow ? SETTINGS.cardVisibleForPhone : SETTINGS.cardVisibleFor;
    const arrivesAt = narrow ? SETTINGS.cardLeadPhone       : SETTINGS.cardLead;
    const fadeOver  = narrow ? SETTINGS.cardFadePhone       : SETTINGS.cardFade;
    const byScroll = stops.map((s, i) => {
      const from = s.fraction - arrivesAt;
      const to   = from + staysFor;
      const v = Math.min(ramp(from, from + fadeOver, p),
                         1 - ramp(to - fadeOver, to, p));
      if (v > 0.5) arriving = i;
      return v;
    });
    if (arriving >= 0 && arriving !== arrivedAt && !scrubbing && SETTINGS.arrivalPing) {
      walker.classList.remove("is-arriving");
      void walker.offsetWidth;
      walker.classList.add("is-arriving");
    }
    arrivedAt = arriving;
    if (arriving >= 0 && arriving !== heldFrom) {
      cardState.forEach((state, i) => { if (i !== arriving) state.held = false; });
      heldFrom = -2;
    }
    if (scrubbing) {
      for (let i = 0; i < byScroll.length; i++) byScroll[i] = 0;
      cardState.forEach(state => { state.held = false; state.shownness = 0; });
      arriving = -1;
    }
    cardsMoving = false;
    cardState.forEach((state, i) => {
      if (byScroll[i] === 0 && !state.held) state.closed = false;
      const wants = state.closed ? 0 : 1;
      if (state.shownness !== wants) {
        const step = Math.max(1, sinceLastFrame) / Math.max(1, SETTINGS.cardCloseMs);
        state.shownness = wants > state.shownness
          ? Math.min(wants, state.shownness + step)
          : Math.max(wants, state.shownness - step);
        if (state.shownness !== wants) cardsMoving = true;
      }
    });
    const veilGoneAt = SETTINGS.openingHold * SETTINGS.openingLeavesBy;
    const entrance = SETTINGS.firstCardEnters
                   ? ramp(veilGoneAt - fadeOver, veilGoneAt, down) : 1;
    const shownAt = cardState.map((state, i) =>
      onALiveLayer(stops[i])
        ? (state.held ? 1 : byScroll[i]) * state.shownness * entrance
        : 0);
    let front = -1, strongest = 0;
    cardState.forEach((state, i) => { if (state.held && shownAt[i] > 0) front = i; });
    if (front < 0) {
      shownAt.forEach((v, i) => { if (v > strongest) { strongest = v; front = i; } });
      if (front >= 0) {
        let closest = Math.abs(stops[front].fraction - p);
        shownAt.forEach((v, i) => {
          if (v < strongest - SETTINGS.frontTie) return;
          const gap = Math.abs(stops[i].fraction - p);
          if (gap < closest) { closest = gap; front = i; }
        });
      }
    }
    const halfShown = SETTINGS.settleCards && front >= 0 && !cardState[front].held &&
      cardState[front].shownness > 0.99 &&
      shownAt[front] > SETTINGS.cardLiveAbove && shownAt[front] < SETTINGS.cardReadyAt &&
      Math.abs(wanted - shown) < 0.0005 &&
      !scrubbing && !bigOn() && !settling &&
      !document.body.classList.contains("tm-touring");
    halfShownStop = halfShown ? front : -1;
    if (halfShown && !settleTimer) settleTimer = setTimeout(settleOnto, SETTINGS.settleAfterMs);
    else if (!halfShown && settleTimer && !settling) { clearTimeout(settleTimer); settleTimer = 0; }
    if (swapping) {
      swapping.at = Math.min(1, swapping.at +
                    Math.max(1, sinceLastFrame) / Math.max(1, SETTINGS.cardSwapMs));
      if (swapping.at >= 1) swapping = null; else cardsMoving = true;
    }
    const shoveAt = swapping
      ? (swapping.at < 0.5 ? 2 * swapping.at * swapping.at
                           : 1 - Math.pow(-2 * swapping.at + 2, 2) / 2)
      : 1;
    const hand = [];
    if (front >= 0) {
      const perFraction = scrollSpan > 0 ? scrollSpan / pageSpan : 0;
      const gapOk = perFraction > 0 ? SETTINGS.stackWithin / perFraction : 0;
      const live = [];
      for (let i = 0; i < stops.length; i++) if (onALiveLayer(stops[i])) live.push(i);
      const at = live.indexOf(front);
      if (at >= 0) {
        hand.push(front);
        for (let k = at + 1; k < live.length && hand.length < SETTINGS.stackMax; k++) {
          if (stops[live[k]].fraction - stops[live[k - 1]].fraction > gapOk) break;
          hand.push(live[k]);
        }
        let whole = hand.length, back = at;
        for (let k = at + 1; k < live.length; k++) {
          if (stops[live[k]].fraction - stops[live[k - 1]].fraction > gapOk) break;
          if (k >= at + SETTINGS.stackMax) whole++;
        }
        while (back > 0 &&
               stops[live[back]].fraction - stops[live[back - 1]].fraction <= gapOk) {
          back--; whole++;
        }
        hand.whole = whole;
        hand.mine = at - back + 1;
      }
    }
    const handAt = {};
    hand.forEach((i, n) => { handAt[i] = n; });
    const foldThem = deck && deck.peek ? shouldPeek() : null;
    cards.forEach((card, i) => {
      const deep = handAt[i];
      let v = i === front ? shownAt[i]
            : deep === undefined ? 0
            : shownAt[front] * Math.pow(SETTINGS.stackFade, deep);
      let shove = 0, shrink = 1;
      if (swapping) {
        if (i === swapping.out) {
          v = Math.max(v, 1 - shoveAt);
          shove = -shoveAt * SETTINGS.cardShove;
          shrink = 1 - (1 - SETTINGS.cardShoveBack) * shoveAt;
        } else if (i === swapping.in) {
          shove = (1 - shoveAt) * SETTINGS.cardShove;
        }
      }
      card.style.setProperty("--card-stack", deep === undefined ? 0 : deep);
      card.style.zIndex = deep === undefined ? 1 : (30 - deep);
      card.classList.toggle("is-stacked", deep !== undefined && hand.length > 1);
      card.classList.toggle("is-behind", deep !== undefined && deep > 0);
      if (deep !== undefined) card.dataset.stackAt = deep; else delete card.dataset.stackAt;
      if (i === front && hand.length > 1) {
        let badge = card.querySelector(".tm-stackAt");
        if (!badge) {
          badge = document.createElement("div");
          badge.className = "tm-stackAt";
          card.appendChild(badge);
        }
        const says = hand.mine + " of " + hand.whole + " here";
        if (badge.textContent !== says) badge.textContent = says;
      } else {
        const badge = card.querySelector(".tm-stackAt");
        if (badge) badge.remove();
      }
      card.style.setProperty("--card-shove", shove.toFixed(1));
      card.style.setProperty("--card-shrink", shrink.toFixed(4));
      const shown = v.toFixed(3);
      card.style.opacity = shown;
      const away = Number(shown) === 0;
      if (card.isAway !== away) {
        card.isAway = away;
        card.classList.toggle("is-away", away);
      }
      if (foldThem !== null && v <= SETTINGS.cardFoldBelow && !cardState[i].held &&
          card.classList.contains("is-peek") !== foldThem) {
        deck.peek(card, foldThem);
      }
      card.style.pointerEvents =
        (v > SETTINGS.cardLiveAbove || deep > 0) ? "auto" : "none";
      if (swapping && i === swapping.out) card.style.pointerEvents = "none";
      takesInput(card, card.style.pointerEvents === "auto");
      const rising = deep === undefined ? v : shownAt[front];
      const nudge = (1 - rising) * SETTINGS.cardRiseBy;
      card.style.setProperty("--card-nudge", nudge.toFixed(2));
    });
    drawTheLeader(front, shownAt[front] || 0);
    stops.forEach((s, i) => {
      const open = i === front && shownAt[i] > 0.5;
      if (s.chip) s.chip.classList.toggle("is-open", open);
      if (s.tag)  s.tag.classList.toggle("is-open", open);
    });
    const showingNow = front >= 0 && shownAt[front] > SETTINGS.cardLiveAbove;
    if (front !== frontCard || showingNow !== frontShowing) {
      frontCard = front;
      frontShowing = showingNow;
      playTheRightVideo();
    }
    if (front !== iconsPlayedFor) {
      if (front >= 0 && shownAt[front] >= SETTINGS.cardReadyAt) {
        iconsPlayedFor = front;
        if (window.HappyTrailsIconLife) {
          window.HappyTrailsIconLife.replay(cards[front]);
        }
      } else if (front < 0) {
        iconsPlayedFor = -1;
      }
    }
    const gone = ramp(0, SETTINGS.openingHold * SETTINGS.openingLeavesBy, down);
    const openFade = 1 - gone;
    const endFade  = ramp(pulledOut,
                          pulledOut + SETTINGS.closingHold * SETTINGS.closingFadeShare,
                          down);
    const closeFade = SETTINGS.showClosingScreen ? endFade : 0;
    const softness = openFade  * SETTINGS.blurAtStart +
                     closeFade * SETTINGS.blurAtEnd;
    const stage = el("stage");
    if (softness > 0.05) {
      stage.style.setProperty("--map-blur", softness.toFixed(2) + "px");
      stage.classList.add("tm-blurred");
    } else if (stage.classList.contains("tm-blurred")) {
      stage.classList.remove("tm-blurred");
    }
    const opening = el("opening");
    if (SETTINGS.openingScrollsAway) {
      opening.style.transform =
        "translate3d(0," + (-gone * SETTINGS.openingTravel * 100).toFixed(2) + "%,0)";
      opening.style.opacity = (1 - gone * SETTINGS.openingFadesToo).toFixed(3);
    } else {
      opening.style.transform = "";
      opening.style.opacity = openFade.toFixed(3);
    }
    const done = gone > 0.999;
    opening.style.visibility = done ? "hidden" : "visible";
    if (opening.isAway !== done) { opening.isAway = done; opening.classList.toggle("is-away", done); }
    opening.style.willChange = done ? "auto" : "transform, opacity";
    el("closing").style.opacity = closeFade.toFixed(3);
    el("closing").style.visibility = closeFade < 0.01 ? "hidden" : "visible";
    const started = ramp(SETTINGS.cardsArriveWith, 1, gone);
    el("cards").style.opacity = (1 - endFade).toFixed(3);
    const uiFade = (started * (1 - endFade)).toFixed(3);
    el("readouts").style.opacity = uiFade;
    takesInput(el("readouts"), +uiFade > 0.5);
    const goOn = el("goOn");
    if (goOn) goOn.classList.toggle("is-on", started < SETTINGS.goOnUntil);
    bandUp = +uiFade > 0.5;
    if (goOn) {
      goOn.classList.toggle("is-inBand", bandUp && SETTINGS.goOnWhileWalking);
      if (!bandUp || aCardFillsTheScreen()) goOn.classList.remove("is-walking");
    }
    const stepper = el("stepper");
    if (stepper) {
      stepper.style.opacity = uiFade;
      stepper.style.pointerEvents = +uiFade > 0.5 ? "auto" : "none";
      takesInput(stepper, +uiFade > 0.5);
    }
    const zoomBox = el("zoom");
    if (zoomBox) {
      const underACard = SETTINGS.zoomHidesUnderCard &&
                         cards.some(card => card.classList.contains("is-grown"));
      const zoomFade = underACard ? 0 : uiFade;
      zoomBox.style.opacity = zoomFade;
      zoomBox.style.pointerEvents = +zoomFade > 0.5 ? "auto" : "none";
      takesInput(zoomBox, +zoomFade > 0.5);
    }
    el("shade").style.opacity = (1 - endFade).toFixed(3);
    const rail = el("rail");
    if (rail) {
      rail.style.opacity = (1 - openFade).toFixed(3);
      rail.style.pointerEvents = openFade > 0.5 ? "none" : "";
      takesInput(el("legendBtn"), openFade <= 0.5);
      takesInput(el("layersBtn"), openFade <= 0.5);
    }
  }
  function frame(now) {
    const gap = Math.min(64, now - lastFrame || 16.7);
    lastFrame = now;
    const left = wanted - shown;
    if (Math.abs(left) < 0.00004 || stillWanted) shown = wanted;
    else shown += left * (1 - Math.pow(1 - SETTINGS.followLag, gap / 16.7));
    lensTick(now);
    draw(shown, gap);
    followTheWalk();
    if (shown !== wanted || cardsMoving || lensAt !== lensWant ||
        (leaderPen && leaderPen.busy())) requestAnimationFrame(frame);
    else ticking = false;
  }
  function wake() {
    if (!ticking) { ticking = true; lastFrame = 0; requestAnimationFrame(frame); }
  }
  function nudge() {
    if (reading) return;
    if (bigOn()) return;
    wanted = scrolled();
    wake();
  }
  addEventListener("scroll", nudge, { passive: true });
  addEventListener("resize", () => { lockTheScroll(); nudge(); });
  wanted = shown = scrolled();
  draw(shown, 0);
  nudge();
  placeRail();
  addEventListener("resize", placeRail);
  function liveStops() {
    return stops.map((s, i) => i).filter(i => onALiveLayer(stops[i]));
  }
  function drawTheLeader(i, shown) {
    const holder = el("leaders");
    if (!holder) return;
    if (!leaderPen) {
      if (typeof window.HappyTrailsLeader !== "function") return;
      leaderPen = window.HappyTrailsLeader({
        holder: holder, line: el("leaderLine"), fade: el("leaderFade"),
        settings: SETTINGS
      });
    }
    const stop = i >= 0 ? stops[i] : null;
    leaderPen.draw({
      ring:  stop ? (isPhone() && stop.tag && stop.tag.querySelector(".tm-tag") ||
                     stop.chip) : null,
      card:  i >= 0 ? cards[i] : null,
      key:   i,
      shown: shown,
      wishful: stop ? stop.kind === "wishful" : false,
      trail: stop && !isPhone() ? trailWaysAt(stop) : null,
      hidden: !SETTINGS.leaders || (isPhone() && !SETTINGS.leadersOnPhone) ||
              aCardFillsTheScreen()
    });
  }
  function trailWaysAt(stop) {
    if (stop.trailWays !== undefined) return stop.trailWays;
    const here = pointAt(stop.distance);
    let ways = null;
    if (Math.hypot(here.x - stop.x, here.y - stop.y) < 3) {
      ways = [-1, 1].map(sign => {
        const there = pointAt(stop.distance + sign * SETTINGS.leaderTrailLook);
        const dx = there.x - here.x, dy = there.y - here.y, n = Math.hypot(dx, dy);
        return n > 1 ? { x: dx / n, y: dy / n } : null;
      }).filter(Boolean);
    }
    stop.trailWays = ways;
    return ways;
  }
  function pageAtStop(i) {
    const at = (walkFrom + stops[i].fraction) / pageSpan;
    return Math.round(at * scrollSpan);
  }
  function pageAtFraction(f) {
    const at = (walkFrom + clamp(f, 0, 1)) / pageSpan;
    return Math.round(at * scrollSpan);
  }
  function goToFraction(f) {
    window.scrollTo(0, pageAtFraction(f));
  }
  function aCardFillsTheScreen() {
    if (bigOn()) return true;
    return window.innerWidth <= SETTINGS.phoneWidth &&
           cards.some(card => card.classList.contains("is-grown"));
  }
  (function keepSayingThereIsMore() {
    const goOn = el("goOn");
    if (!goOn || !SETTINGS.goOnWhileWalking) return;
    let waiting = 0;
    function placeIt() {
      const gap = document.querySelector("#tm-numbers .tm-gap");
      const row = el("numbers");
      if (!gap || !row) return false;
      const g = gap.getBoundingClientRect(), r = row.getBoundingClientRect();
      if (!r.height) return false;
      goOn.classList.remove("is-tight");
      if (goOn.offsetWidth + 2 * SETTINGS.goOnClearance > g.width) goOn.classList.add("is-tight");
      const half = goOn.offsetWidth / 2, clear = SETTINGS.goOnClearance;
      const lo = g.left + clear + half, hi = g.right - clear - half;
      const x = lo <= hi ? clamp(window.innerWidth / 2, lo, hi) : g.left + g.width / 2;
      goOn.style.setProperty("--go-on-x", Math.round(x) + "px");
      goOn.style.setProperty("--go-on-y",
        Math.round(window.innerHeight - (r.top + r.height / 2)) + "px");
      return true;
    }
    function offer() {
      const along = clamp(shown * pageSpan - walkFrom, 0, 1);
      const worthIt = bandUp && along < SETTINGS.goOnWalkEnds &&
                      !scrubbing && !aCardFillsTheScreen() &&
                      !document.body.classList.contains("tm-touring");
      if (worthIt && placeIt()) goOn.classList.add("is-walking");
    }
    function stillFor() {
      goOn.classList.remove("is-walking");
      clearTimeout(waiting);
      waiting = setTimeout(offer, SETTINGS.goOnIdleMs);
    }
    addEventListener("scroll", stillFor, { passive: true });
    addEventListener("resize", stillFor);
    stillFor();
  })();
  function nearestStop() {
    const p = clamp(shown * pageSpan - walkFrom, 0, 1);
    const live = liveStops();
    let best = -1, gap = Infinity;
    live.forEach(i => {
      const d = Math.abs(stops[i].fraction - p);
      if (d < gap) { gap = d; best = i; }
    });
    return { at: best, live: live };
  }
  function stepTo(direction) {
    const { at, live } = nearestStop();
    const here = live.indexOf(at);
    const want = live[here + direction];
    if (want === undefined) return;
    goToStop(want, SETTINGS.stepperSmooth);
  }
  function refreshStepper() {
    const back = el("stepBack"), on = el("stepOn");
    if (!back || !on) return;
    const { at, live } = nearestStop();
    const here = live.indexOf(at);
    back.disabled = here <= 0;
    on.disabled   = here < 0 || here >= live.length - 1;
    const count = el("stepCount");
    if (!count) return;
    if (here < 0 || live.length < 2) { count.hidden = true; return; }
    count.hidden = false;
    const put = t => String(t).replace("{n}", here + 1).replace("{of}", live.length);
    count.textContent = put(WORDS.stepAt || "{n} / {of}");
    count.setAttribute("aria-label", put(WORDS.stepAtLabel || "Waypoint {n} of {of}"));
  }
  if (SETTINGS.showStepper) {
    const back = el("stepBack"), on = el("stepOn");
    if (back) back.addEventListener("click", () => { byHand(); stepTo(-1); });
    if (on)   on.addEventListener("click", () => { byHand(); stepTo(1); });
    refreshStepper();
    addEventListener("scroll", refreshStepper, { passive: true });
    stepperNeedsRefresh = refreshStepper;
  }
  function stopNamed(name) {
    const want = String(name || "").replace(/^#/, "").toLowerCase();
    if (!want) return -1;
    return stops.findIndex(s => s.slug === want);
  }
  function nameInAddress(i) {
    if (!SETTINGS.linkToStops || i < 0 || !stops[i]) return;
    const want = "#" + stops[i].slug;
    if (location.hash === want) return;
    try { history.replaceState(null, "", want); } catch (e) {   }
  }
  function stopsPassed(i) {
    const here = nearestStop().at;
    if (here < 0 || here === i || !stops[i] || !stops[here]) return 0;
    const lo = Math.min(stops[here].fraction, stops[i].fraction);
    const hi = Math.max(stops[here].fraction, stops[i].fraction);
    return liveStops().filter(k => k !== here && k !== i &&
                              stops[k].fraction > lo && stops[k].fraction < hi).length;
  }
  let travelWatch = 0;
  function travelTo(target, arrive) {
    scrubbing = true;
    clearTimeout(travelWatch);
    const began = performance.now();
    let was = window.scrollY, still = 0, everMoved = false;
    const look = () => {
      const now = window.scrollY;
      const age = performance.now() - began;
      if (now !== was) { everMoved = true; still = 0; } else { still++; }
      was = now;
      const there = Math.abs(now - target) <= SETTINGS.arrivedWithin;
      const stopped = everMoved && age > SETTINGS.travelLeast &&
                      still >= SETTINGS.travelStill;
      if (there || stopped || age > SETTINGS.travelMost) {
        scrubbing = false;
        wake();
        if (arrive) arrive();
        return;
      }
      travelWatch = setTimeout(look, SETTINGS.travelCheck);
    };
    travelWatch = setTimeout(look, SETTINGS.travelCheck);
  }
  function goToStop(i, smooth) {
    if (i < 0 || !stops[i]) return false;
    if (stops[i].kind === "wishful" && !wishfulOn) {
      wishfulOn = true;
      applyLayers();
      if (buildPanels) buildPanels();
    }
    named = i;
    nameInAddress(i);
    const target0 = pageAtStop(i);
    const far = smooth && SETTINGS.hushWhilePassing &&
                (stopsPassed(i) > 0 ||
                 Math.abs(target0 - window.scrollY) > SETTINGS.hushOverPx);
    const target = target0;
    window.scrollTo({ top: target, behavior: smooth ? "smooth" : "auto" });
    if (far) travelTo(target, () => openCard(i));
    else openCard(i);
    return true;
  }
  if (SETTINGS.linkToStops) {
    const arrivedOn = location.hash;
    let settled = !arrivedOn;
    const askedForBig = /(?:^|[?&])big=1(?:&|$)/.test(location.search.slice(1));
    const shouldArriveBig = i =>
      SETTINGS.bigOnArrival === true || askedForBig ||
      (SETTINGS.bigOnArrival === "wishful" && stops[i] && stops[i].kind === "wishful");
    let travelling = 0;
    function travelThere(i, then) {
      const target = pageAtStop(i);
      const from = window.scrollY;
      const gap = target - from;
      const still = window.matchMedia &&
                    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!SETTINGS.arriveTravel || still || Math.abs(gap) < 8) {
        window.scrollTo(0, target);
        shown = wanted;
        draw(shown, 0);
        then();
        return;
      }
      scrubbing = true;
      wake();
      const began = performance.now();
      const step = now => {
        const f = Math.min(1, (now - began) / SETTINGS.arriveTravelMs);
        const e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
        window.scrollTo(0, Math.round(from + gap * e));
        if (f < 1) { travelling = requestAnimationFrame(step); return; }
        scrubbing = false;
        wake();
        then();
      };
      travelling = requestAnimationFrame(step);
    }
    const arriveAt = () => {
      const i = stopNamed(arrivedOn);
      if (i < 0) {
        settled = true;
        requestAnimationFrame(uncover);
        return;
      }
      named = i;
      nameInAddress(i);
      if (stops[i].kind === "wishful" && !wishfulOn) {
        wishfulOn = true;
        applyLayers();
        if (buildPanels) buildPanels();
      }
      requestAnimationFrame(() => {
        settled = true;
        setTimeout(() => travelThere(i, () => {
          openCard(i, false, true);
          if (shouldArriveBig(i)) setBig(true, i, true);
          uncover();
        }), SETTINGS.arriveHoldMs);
      });
    };
    if (arrivedOn) setTimeout(arriveAt, SETTINGS.linkArriveAfterMs);
    addEventListener("hashchange", () => {
      const i = stopNamed(location.hash);
      if (i < 0) return;
      const big = shouldArriveBig(i);
      goToStop(i, !big);
      if (big) setBig(true, i, true);
    });
    let nextLook = 0;
    followTheWalk = () => {
      if (!settled) return;
      const now = Date.now();
      if (now < nextLook) return;
      nextLook = now + SETTINGS.linkNameEveryMs;
      const { at } = nearestStop();
      if (at >= 0 && at !== named) { named = at; nameInAddress(at); }
    };
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeRail);
  setTimeout(flattenArtwork, SETTINGS.flattenAfterMs);
  addEventListener("resize", flattenArtwork);
  const lens = el("lens");
  const lensLeast = Math.pow(SETTINGS.zoomStep, -SETTINGS.zoomOutSteps);
  function lensApply() {
    if (!lens) return;
    const shiftX = (1 - lensAt) * stageW() / 2, shiftY = (1 - lensAt) * stageH() / 2;
    lens.style.transform = lensAt >= 0.9995
      ? ""
      : "translate(" + shiftX.toFixed(2) + "px," + shiftY.toFixed(2) + "px) " +
        "scale(" + lensAt.toFixed(4) + ")";
    const out = el("zoomOut"), fit = el("zoomFit"), into = el("zoomIn");
    wake();
    if (out)  out.disabled  = lensWant <= lensLeast + 0.0005;
    if (into) into.disabled = lensWant >= 0.9995;
    if (fit)  fit.disabled  = lensWant >= 0.9995;
  }
  function lensTick(now) {
    if (lensAt === lensWant) return;
    const t = clamp((now - lensSince) / SETTINGS.zoomEaseMs, 0, 1);
    const eased = 1 - Math.pow(1 - t, SETTINGS.zoomEasePower);
    lensAt = t >= 1 ? lensWant : lensFrom + (lensWant - lensFrom) * eased;
    lensApply();
  }
  function lensTo(want, ease) {
    if (!lens || !SETTINGS.zoomOnTrail) return;
    const now = clamp(want, lensLeast, 1);
    if (Math.abs(now - lensWant) < 0.0005) return;
    lensWant = now > 0.9995 ? 1 : now;
    if (ease) {
      lensFrom = lensAt;
      lensSince = performance.now();
    } else {
      lensAt = lensWant;
    }
    lensApply();
  }
  function lensStep(dir) {
    const rung = Math.log(lensWant) / Math.log(SETTINGS.zoomStep);
    const next = dir < 0 ? Math.floor(rung - 0.001) : Math.ceil(rung + 0.001);
    lensTo(Math.pow(SETTINGS.zoomStep, next), true);
  }
  function lensFit() { lensTo(1, true); }
  if (lens && SETTINGS.zoomOnTrail) {
    const into = el("zoomIn"), out = el("zoomOut"), fit = el("zoomFit");
    if (into) { into.title = WORDS.zoomIn; into.setAttribute("aria-label", WORDS.zoomIn);
                into.addEventListener("click", () => { byHand(); lensStep(+1); }); }
    if (out)  { out.title = WORDS.zoomOut; out.setAttribute("aria-label", WORDS.zoomOut);
                out.addEventListener("click", () => { byHand(); lensStep(-1); }); }
    if (fit)  { fit.title = WORDS.zoomFit; fit.setAttribute("aria-label", WORDS.zoomFit);
                fit.addEventListener("click", () => { byHand(); lensFit(); }); }
    const stage = el("stage");
    const fingers = new Map();
    let pinchWas = 0;
    const spread = () => {
      const f = Array.from(fingers.values());
      return Math.hypot(f[0].x - f[1].x, f[0].y - f[1].y);
    };
    stage.addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse") return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (fingers.size === 2) { pinchWas = spread(); byHand(); }
    });
    stage.addEventListener("pointermove", e => {
      if (!fingers.has(e.pointerId)) return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (fingers.size >= 2 && pinchWas > 0) {
        const now = spread();
        if (now > 0) { lensTo(lensWant * (now / pinchWas), false); pinchWas = now; }
        e.preventDefault();
      }
    });
    const letGo = e => {
      fingers.delete(e.pointerId);
      if (fingers.size < 2) pinchWas = 0;
    };
    stage.addEventListener("pointerup", letGo);
    stage.addEventListener("pointercancel", letGo);
    stage.addEventListener("pointerleave", letGo);
    if (SETTINGS.zoomWheel) {
      stage.addEventListener("wheel", e => {
        if (!e.ctrlKey) return;
        e.preventDefault();
        byHand();
        lensTo(lensWant * Math.exp(-e.deltaY / 180), false);
      }, { passive: false });
    }
    addEventListener("resize", lensApply);
    lensApply();
  }
  const TANGLE_CLASSES = ["is-left", "is-up", "is-down", "is-hushed"];
  let untangleDue = 0;
  function untangleSoon() {
    if (untangleDue) return;
    untangleDue = requestAnimationFrame(() => { untangleDue = 0; untangleChips(); });
  }
  function untangleChips() {
    if (!SETTINGS.untangleWhenOut) return;
    const out = lensAt < 0.9995;
    if (!out) {
      chips.forEach(c => c.classList.remove(...TANGLE_CLASSES));
      return;
    }
    const seen = lastZoom > 0 ? lastZoom : 1;
    const k = chipShrink;
    const gap = SETTINGS.untangleGap * k;
    const ringHalf = (SETTINGS.waypointSize / 2 + SETTINGS.untangleGap) * k;
    const live = chips.filter(c => c.offsetParent !== null);
    const place = chip => {
      const px = parseFloat(chip.style.left) || 0, py = parseFloat(chip.style.top) || 0;
      const ox = chip.offsetWidth / 2, oy = chip.offsetHeight / 2;
      return (u, v) => ({ x: seen * (px + ox) + k * (u - ox), y: seen * (py + oy) + k * (v - oy) });
    };
    const rings = live.filter(c => !c.classList.contains("tm-crossing"))
                      .map(c => ({ chip: c, at: place(c)(0, 0) }));
    const hits = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
    const order = live.slice().sort((a, b) =>
      (b.classList.contains("is-open") ? 1 : 0) - (a.classList.contains("is-open") ? 1 : 0));
    const taken = [];
    order.forEach(chip => {
      const words = chip.querySelector(".tm-tag, .tm-cross");
      if (!words) return;
      const isTag = words.classList.contains("tm-tag");
      const w = words.offsetWidth, h = words.offsetHeight;
      const top = words.offsetTop - (isTag ? h / 2 : 0);
      const at = place(chip);
      const home = at(words.offsetLeft, top);
      const box = { x: home.x, y: home.y, w: w * k, h: h * k };
      const ring = at(0, 0);
      const tries = [["", box]];
      if (isTag) tries.push(["is-left", { ...box, x: 2 * ring.x - (box.x + box.w) }]);
      tries.push(["is-up",   { ...box, y: box.y - box.h - gap }],
                 ["is-down", { ...box, y: box.y + box.h + gap }]);
      const clear = r => !taken.some(t => hits(r, t)) &&
        !rings.some(o => o.chip !== chip &&
          hits(r, { x: o.at.x - ringHalf, y: o.at.y - ringHalf, w: 2 * ringHalf, h: 2 * ringHalf }));
      const pick = tries.find(([, r]) => clear(r));
      chip.classList.remove(...TANGLE_CLASSES);
      if (pick) { if (pick[0]) chip.classList.add(pick[0]); taken.push(pick[1]); }
      else chip.classList.add("is-hushed");
    });
  }
  window.TRAIL = {
    version: SETTINGS.version, path, stops, SETTINGS, WORDS,
    length: routeLength, climb: totalClimb, highest, haveHeights,
    size: { width: mapW, height: mapH },
    where: () => clamp(shown * pageSpan - walkFrom, 0, 1),
    scrollAt: () => shown,
    stages: { pageSpan, walkFrom, walkTo, pulledOut },
    cardState, openCard, closeCard, draw,
    slugs: () => stops.map(s => s.slug), goToStop, stopNamed,
    deck,
    closeAllCards, tapCard,
    putAway, putAwayAll,
    autoLoad: on => {
      if (autoLoadOn === !!on) return;
      autoLoadOn = !!on;
      reshapeTheCards();
      applyLayers(); buildPanels(); wake();
    },
    isAutoLoad: () => autoLoadOn,
    closePanels: () => { if (openPanel) showPanel(openPanel); },
    goToFraction, pageAtFraction, pageAtStop,
    liveStops, nearestStop,
    onALiveLayer: s => onALiveLayer(s),
    scrubbing: on => { scrubbing = !!on; if (scrubbing) byHand(); wake(); },
    byHand,
    isScrubbing: () => scrubbing,
    front: () => frontCard,
    onAMeteredLine,
    metresAt: f => pointAt(clamp(f, 0, 1) * routeLength).metres,
    perMetre,
    zoomNow: () => (riderScale > 0 ? riderScale : 1),
    pointAtFraction: f => pointAt(clamp(f, 0, 1) * routeLength),
    trailWidth: () => SETTINGS.trailWidth,
    wake
  };
  const NOT_THE_MAP = ".tm-card, .tm-label, #tm-rail, #tm-panel, #tm-stepper," +
                      " #tm-readouts, #tm-reader, .tm-cross, .tm-tourNote";
  el("stage").addEventListener("click", e => {
    if (e.target.closest && e.target.closest(NOT_THE_MAP)) return;
    if (bigOn()) return;
    byHand();
    if (openPanel) { showPanel(openPanel); nudge(); return; }
    if (frontCard >= 0 && !cardState[frontCard].closed) { putAwayAll(); nudge(); }
  });
  document.dispatchEvent(new CustomEvent("trail:ready", { detail: window.TRAIL }));
  if (!SETTINGS.linkToStops || location.hash.length < 2) uncover();
  if (!SETTINGS.coordinateReader) return;
  let marks = [];
  const panel = el("reader");
  const mapPointOf = event => {
    const box = world.getBoundingClientRect();
    const zoom = box.width / mapW;
    return { x: Math.round((event.clientX - box.left) / zoom),
             y: Math.round((event.clientY - box.top) / zoom) };
  };
  function drawMarks() {
    let layer = el("readerMarks");
    if (!layer) {
      layer = document.createElementNS(SVG_NS, "svg");
      layer.id = "tm-readerMarks";
      layer.setAttribute("viewBox", "0 0 " + mapW + " " + mapH);
      Object.assign(layer.style, { position: "absolute", top: 0, left: 0,
        width: mapW + "px", height: mapH + "px", overflow: "visible" });
      world.appendChild(layer);
    }
    const zoom = world.getBoundingClientRect().width / mapW;
    layer.innerHTML = marks.map(m =>
      '<circle cx="' + m.x + '" cy="' + m.y + '" r="' + (6 / zoom) +
      '" fill="#0aa" stroke="#fff" stroke-width="' + (2 / zoom) + '"/>').join("");
    el("readerOut").value = marks.length
      ? marks.map(m => "at: [" + m.x + ", " + m.y + "],").join("\n")
      : "Click the map to read a position off it.";
  }
  function openReader(open) {
    reading = open;
    panel.classList.toggle("tm-open", open);
    document.body.classList.toggle("tm-reading", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      const zoom = wholeMapZoom();
      world.style.transform =
        "translate(" + (stageW() / 2) + "px," + (stageH() / 2) + "px)" +
        " scale(" + zoom + ") translate(" + (-mapW / 2) + "px," + (-mapH / 2) + "px)";
      drawMarks();
    } else {
      const layer = el("readerMarks");
      if (layer) layer.remove();
      nudge();
    }
  }
  panel.addEventListener("click", e => {
    if (e.target.closest("#tm-readerPanel")) return;
    marks.push(mapPointOf(e));
    drawMarks();
  });
  panel.addEventListener("mousemove", e => {
    if (e.target.closest("#tm-readerPanel")) return;
    const p = mapPointOf(e);
    el("coords").textContent = "x: " + p.x + "   y: " + p.y;
  });
  el("clearButton").addEventListener("click", () => { marks = []; drawMarks(); });
  el("copyButton").addEventListener("click", () => {
    const box = el("readerOut");
    box.removeAttribute("readonly");
    box.select();
    try { document.execCommand("copy"); } catch (e) {}
    if (navigator.clipboard) navigator.clipboard.writeText(box.value).catch(() => {});
    box.setAttribute("readonly", "");
    el("copyButton").textContent = "Copied";
    setTimeout(() => { el("copyButton").textContent = "Copy"; }, 1200);
  });
  addEventListener("keydown", e => {
    if (e.target.tagName === "TEXTAREA" && e.key !== "Escape") return;
    const key = e.key.toLowerCase();
    if (key === "e") openReader(!reading);
    else if (!reading) return;
    else if (e.key === "Escape") openReader(false);
    else if (key === "z") { marks.pop(); drawMarks(); }
    else if (key === "c") { marks = []; drawMarks(); }
  });
}
function begin() {
  writeWords();
  buildStepper();
  loadArtwork(start);
}
function startEverything() {
  buildThePage();
  begin();
}
if (document.readyState === "loading") addEventListener("DOMContentLoaded", startEverything);
else startEverything();
})();
