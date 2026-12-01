/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
const SETTINGS = {
  version:      "1.1",
  provider:     "",
  domain:       "happytrailstoronto.com",
  plausibleHost:"https://plausible.io",
  goatcounter:  "https://YOURCODE.goatcounter.com/count",
  cloudflare:   "",
  respectDoNotTrack: true,
  depthMarks:   [25, 50, 75, 100],
  depthEvery:   400
};
const refused = SETTINGS.respectDoNotTrack && (
  navigator.doNotTrack === "1" || window.doNotTrack === "1" ||
  navigator.msDoNotTrack === "1" || navigator.globalPrivacyControl === true);
if (!SETTINGS.provider || refused) return;
function script(src, attrs) {
  const s = document.createElement("script");
  s.src = src; s.defer = true;
  Object.keys(attrs || {}).forEach(k => s.setAttribute(k, attrs[k]));
  document.head.appendChild(s);
  return s;
}
if (SETTINGS.provider === "plausible") {
  window.plausible = window.plausible || function () {
    (window.plausible.q = window.plausible.q || []).push(arguments);
  };
  script(SETTINGS.plausibleHost + "/js/script.manual.js",
         { "data-domain": SETTINGS.domain });
  if (window.plausible) window.plausible("pageview");
} else if (SETTINGS.provider === "goatcounter") {
  script("https://gc.zgo.at/count.js", { "data-goatcounter": SETTINGS.goatcounter });
} else if (SETTINGS.provider === "cloudflare") {
  script("https://static.cloudflareinsights.com/beacon.min.js",
         { "data-cf-beacon": JSON.stringify({ token: SETTINGS.cloudflare }) });
}
function mark(name) {
  try {
    if (window.plausible) { window.plausible(name); return; }
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: location.pathname + "#" + name,
                                 title: name, event: true });
    }
  } catch (e) {   }
}
if (document.body.classList.contains("page-trail")) {
  const left = SETTINGS.depthMarks.slice();
  const trail = (location.pathname.split("/").pop() || "trail").replace(/\.html$/, "");
  let due = 0;
  addEventListener("scroll", function () {
    const now = Date.now();
    if (now < due || !left.length) return;
    due = now + SETTINGS.depthEvery;
    const height = document.documentElement.scrollHeight - innerHeight;
    const how = height > 0 ? Math.round((scrollY / height) * 100) : 100;
    while (left.length && how >= left[0]) mark("depth " + trail + " " + left.shift() + "%");
  }, { passive: true });
}
})();
