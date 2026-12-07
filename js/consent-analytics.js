/* Cookie banner for Smart Tire Picks.
   gtag.js loads from each page head (Consent Mode v2, advanced). This file does not inject it.
   Stored choice key: stp_analytics_consent ("yes" or "no"). Ads storage stays denied. */
(function () {
  var KEY = "stp_analytics_consent";

  function applyChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (x) {}
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", { analytics_storage: v === "yes" ? "granted" : "denied" });
    }
  }

  function showBanner() {
    if (document.getElementById("stp-consent-banner")) return;
    var b = document.createElement("div");
    b.id = "stp-consent-banner";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Analytics consent");
    b.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;background:#fff;border:1px solid #ccc;border-radius:8px;padding:12px 14px;box-shadow:0 2px 12px rgba(0,0,0,.15);font:14px/1.4 system-ui,sans-serif;max-width:640px;margin:0 auto";
    b.innerHTML = 'May we use Google Analytics cookies to understand how visitors use this site? <a href="/privacy/#google-analytics">Privacy Policy</a> <span style="display:inline-flex;gap:8px;margin-left:8px"><button type="button" data-v="yes">Accept</button><button type="button" data-v="no">Reject</button></span>';
    b.addEventListener("click", function (e) {
      var v = e.target.getAttribute && e.target.getAttribute("data-v");
      if (v !== "yes" && v !== "no") return;
      applyChoice(v);
      b.remove();
    });
    document.body.appendChild(b);
  }

  function wireCookieSettings() {
    var link = null;
    var anchors = document.querySelectorAll("a");
    for (var i = 0; i < anchors.length; i++) {
      var label = (anchors[i].textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
      if (label === "cookie settings") { link = anchors[i]; break; }
    }
    if (!link) {
      var host = document.querySelector(".footer-links");
      if (!host) return;
      link = document.createElement("a");
      link.href = "#cookie-settings";
      link.textContent = "Cookie settings";
      host.appendChild(document.createTextNode(" \u00b7 "));
      host.appendChild(link);
    }
    if (link.getAttribute("data-stp-cookie-settings") === "1") return;
    link.setAttribute("data-stp-cookie-settings", "1");
    link.addEventListener("click", function (e) {
      e.preventDefault();
      showBanner();
    });
  }

  function start() {
    wireCookieSettings();
    var c = null;
    try { c = localStorage.getItem(KEY); } catch (e) {}
    if (c !== "yes" && c !== "no") showBanner();
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
