(function () {
  "use strict";
  var form = document.getElementById("icf-form");
  if (!form) return;
  var btn = document.getElementById("icf-submit");
  var ENDPOINT = "https://formsubmit.co/ajax/7523d99546d4bc6ca07393780e5f72aa";
  var busy = false;
  function show(state) {
    var msgs = form.querySelectorAll("[data-state]");
    for (var i = 0; i < msgs.length; i++) msgs[i].hidden = msgs[i].getAttribute("data-state") !== state;
  }
  function val(n) { var el = form.elements[n]; return ((el && el.value) || "").trim(); }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (val("website") || val("_honey")) return; // spamval: echte bezoekers zien deze velden niet
    if (busy) return;
    busy = true; show(""); btn.textContent = "Bezig met verzenden…"; btn.disabled = true;
    var body = {
      _subject: "Aanvraag via ICARFY: " + val("onderwerp"),
      Onderwerp: val("onderwerp"),
      "Budget of aantal wagens": val("budget"),
      Situatie: val("situatie"),
      Naam: val("naam"),
      Contact: val("contact"),
      _template: "table"
    };
    if (val("contact").indexOf("@") > -1) body._replyto = val("contact");
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(body)
    }).then(function (res) {
      if (!res.ok) throw new Error("status " + res.status);
      return res.json().catch(function () { return {}; });
    }).then(function (data) {
      if (data && (data.success === false || data.success === "false")) throw new Error(data.message || "niet verzonden");
      form.reset(); show("ok");
    }).catch(function () { show("err"); })
      .then(function () { busy = false; btn.disabled = false; btn.textContent = "Verstuur aanvraag"; });
  });
})();
