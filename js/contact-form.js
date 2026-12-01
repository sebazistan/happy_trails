/* Happy Trails. Published without its comments; the source has them. */
(function () {
  "use strict";
  var SETTINGS = {
    to:       "sebazistan@gmail.com",
    subject:  "Happy Trails — a note from {name}",
    postTo:   "https://api.web3forms.com/submit",
    accessKey: "ac6ce238-e144-412d-ad53-b119a99b03e5",
    waitMs:   1200,
    saidMs:   4000
  };
  var WORDS = {
    opening:  "Opening your mail app…",
    noMail:   "If nothing opened, your browser has no mail app set up — " +
              "copy the message and send it from wherever you write mail.",
    copy:     "Copy the message",
    copied:   "Copied — paste it into a new message to " + SETTINGS.to,
    failed:   "That did not work. Write to " + SETTINGS.to + " instead.",
    sent:     "Thank you — your message is on its way.",
    sending:  "Sending…",
    tick:     "Please tick the box to show you are not a robot, then send again."
  };
  var form = document.querySelector(".pt-contact");
  if (!form) return;
  var say = form.querySelector(".pt-formSay");
  var copyBtn = form.querySelector(".pt-formCopy");
  var send = form.querySelector(".pt-send");
  var said;
  function field(name) {
    var el = form.querySelector("[name=" + name + "]");
    return el ? el.value.trim() : "";
  }
  function theMessage() {
    return field("message") + "\n\n— " + field("name") +
           "\n" + field("email") + "\n";
  }
  function theSubject() {
    return SETTINGS.subject.replace("{name}", field("name") || "a reader");
  }
  function tell(words, how) {
    if (!say) return;
    say.textContent = words;
    say.className = "pt-formSay is-on" + (how ? " " + how : "");
  }
  function copyIt() {
    var text = "To: " + SETTINGS.to + "\nSubject: " + theSubject() +
               "\n\n" + theMessage();
    var done = function () {
      tell(WORDS.copied, "is-good");
      clearTimeout(said);
      said = setTimeout(function () { tell(WORDS.noMail); }, SETTINGS.saidMs);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, older);
      return;
    }
    older();
    function older() {
      var box = document.createElement("textarea");
      box.value = text;
      box.setAttribute("readonly", "");
      box.style.cssText = "position:absolute;left:-9999px;top:0";
      document.body.appendChild(box);
      box.select();
      try { document.execCommand("copy"); done(); }
      catch (e) { tell(WORDS.failed, "is-bad"); }
      document.body.removeChild(box);
    }
  }
  if (copyBtn) copyBtn.addEventListener("click", copyIt);
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.checkValidity && !form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (SETTINGS.postTo) {
      postIt();
      return;
    }
    tell(WORDS.opening);
    window.location.href = "mailto:" + encodeURIComponent(SETTINGS.to) +
      "?subject=" + encodeURIComponent(theSubject()) +
      "&body=" + encodeURIComponent(theMessage());
    clearTimeout(said);
    said = setTimeout(function () {
      tell(WORDS.noMail);
      if (copyBtn) copyBtn.hidden = false;
    }, SETTINGS.waitMs);
  });
  function postIt() {
    var drawn = form.querySelector(".h-captcha iframe");
    var answer = form.querySelector("[name='h-captcha-response']");
    if (drawn && !(answer && answer.value)) { tell(WORDS.tick, "is-bad"); return; }
    tell(WORDS.sending);
    if (send) send.disabled = true;
    var body = new FormData(form);
    body.append("access_key", SETTINGS.accessKey);
    body.append("subject", theSubject());
    body.append("from_name", "Happy Trails contact form");
    fetch(SETTINGS.postTo, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: body
    }).then(function (r) {
      return r.json().then(function (data) {
        if (!r.ok || data.success === false) throw new Error(data.message || r.status);
      });
    }).then(function () {
      form.reset();
      tell(WORDS.sent, "is-good");
    }).catch(function () {
      tell(WORDS.failed, "is-bad");
      if (copyBtn) copyBtn.hidden = false;
    }).then(function () {
      if (send) send.disabled = false;
    });
  }
})();
