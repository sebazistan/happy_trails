/* Happy Trails. Published without its comments; the source has them. */
window.HappyTrailsPace = (function () {
  "use strict";
  const DEFAULTS = {
    wordsPerMinute: 200,
    leastOnACard:   4200,
    mostOnACard:    42000,
    leastOnASlide:  3400,
    mostOnAVideo:   14000,
  };
  function plan(card, given) {
    if (!card) return null;
    const S = Object.assign({}, DEFAULTS, given || {});
    const words = Array.prototype.reduce.call(
      card.querySelectorAll(".tm-textpages p"),
      (n, para) => n + (para.textContent.trim().match(/\S+/g) || []).length, 0);
    const slides = Array.prototype.slice.call(card.querySelectorAll(".tm-slide"));
    const pages = Math.max(1, card.pageCount || 1);
    const look = slides.reduce((sum, slide) => {
      const film = slide.querySelector("video");
      const runs = film && isFinite(film.duration) ? film.duration * 1000 : 0;
      return sum + Math.max(S.leastOnASlide, Math.min(S.mostOnAVideo, runs));
    }, 0);
    const read = Math.min(S.mostOnACard,
                 Math.max(S.leastOnACard, words / S.wordsPerMinute * 60000));
    const dwell = Math.max(read, look, S.leastOnACard);
    return {
      pages: pages,
      slides: slides.length,
      dwell: dwell,
    };
  }
  function moments(count, dwell) {
    if (count < 2) return [];
    const out = [];
    for (let j = 1; j < count; j++) out.push({ j: j, at: j * dwell / count });
    return out;
  }
  function clock() {
    const jobs = [];
    let held = false, waiting = null;
    const now = () => (window.performance ? performance.now() : Date.now());
    function arm(job) {
      if (held || job.timer) return;
      job.from = now();
      job.timer = setTimeout(() => {
        const i = jobs.indexOf(job); if (i >= 0) jobs.splice(i, 1);
        job.timer = 0;
        job.fn();
      }, Math.max(0, job.left));
    }
    function forget(job) {
      const i = jobs.indexOf(job); if (i >= 0) jobs.splice(i, 1);
      if (job.timer) clearTimeout(job.timer);
      job.timer = 0;
    }
    function at(ms, fn) {
      const job = { left: Math.max(0, ms), fn: fn, timer: 0, from: 0 };
      jobs.push(job);
      arm(job);
      return job;
    }
    function wait(ms) {
      return new Promise(done => {
        const job = at(ms, () => { waiting = null; done(); });
        waiting = { job: job, done: done };
      });
    }
    function cut() {
      if (!waiting) return;
      const w = waiting;
      waiting = null;
      forget(w.job);
      w.done();
    }
    return {
      at: at,
      wait: wait,
      cut: cut,
      clear: function () { jobs.slice().forEach(forget); },
      pause: function () {
        if (held) return;
        held = true;
        const t = now();
        jobs.forEach(job => {
          if (!job.timer) return;
          clearTimeout(job.timer);
          job.timer = 0;
          job.left -= t - job.from;
        });
      },
      resume: function () {
        if (!held) return;
        held = false;
        jobs.slice().forEach(arm);
      },
    };
  }
  return { plan: plan, moments: moments, clock: clock, DEFAULTS: DEFAULTS };
})();
