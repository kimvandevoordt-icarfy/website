/* Cookietoestemming + Google Tag Manager (GTM-MGW2XTQK).
   Google Tag Manager wordt pas geladen nadat de bezoeker op "Accepteren" klikt.
   De keuze wordt 6 maanden bewaard in localStorage en kan gewijzigd worden via
   een knop met het attribuut data-cookie-settings. */
(function () {
  "use strict";
  var GTM_ID = "GTM-MGW2XTQK";
  var KEY = "icf-consent";
  var MAX_AGE = 1000 * 60 * 60 * 24 * 182; // ~6 maanden
  var loaded = false;
  var banner = null;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function getChoice() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || "null");
      if (c && (c.v === "granted" || c.v === "denied") && Date.now() - c.t < MAX_AGE) return c.v;
    } catch (e) {}
    return null;
  }
  function saveChoice(v) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  function loadGtm() {
    if (loaded) return;
    loaded = true;
    gtag("consent", "update", { analytics_storage: "granted" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    document.head.appendChild(s);
  }

  function clearGaCookies() {
    var host = location.hostname;
    var domains = ["", host, "." + host, "." + host.replace(/^www\./, "")];
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name === "_ga" || name.indexOf("_ga_") === 0 || name === "_gid" || name.indexOf("_gat") === 0) {
        domains.forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
        });
      }
    });
  }

  function choose(v) {
    var wasLoaded = loaded;
    saveChoice(v);
    hideBanner();
    if (v === "granted") {
      loadGtm();
    } else {
      clearGaCookies();
      if (wasLoaded) location.reload(); // Analytics stopt pas echt na herladen
    }
  }

  function buildBanner() {
    var el = document.createElement("div");
    el.className = "icf-cookie";
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", "Cookietoestemming");
    el.innerHTML =
      '<p class="icf-cookie-txt">Mag ik met Google Analytics cookies plaatsen om te meten hoe deze website gebruikt wordt? ' +
      'Dat helpt me de site te verbeteren. Meer info in mijn <a href="#privacy">privacyverklaring</a>.</p>' +
      '<div class="icf-cookie-btns">' +
      '<button type="button" class="btn btn-secondary" data-choice="denied">Weigeren</button>' +
      '<button type="button" class="btn btn-primary" data-choice="granted">Accepteren</button>' +
      "</div>";
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-choice]");
      if (b) choose(b.getAttribute("data-choice"));
    });
    document.body.appendChild(el);
    return el;
  }
  function showBanner() {
    if (!banner) banner = buildBanner();
    banner.hidden = false;
  }
  function hideBanner() { if (banner) banner.hidden = true; }

  // Standaard: alles geweigerd tot de bezoeker kiest (Google Consent Mode v2).
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied"
  });
  gtag("js", new Date());

  var choice = getChoice();
  if (choice === "granted") loadGtm();

  function init() {
    if (!choice) showBanner();
    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-cookie-settings]");
      if (t) { e.preventDefault(); showBanner(); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
