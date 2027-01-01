/* Conservative consent gate for Smart Tire Picks.
   - No gtag.js / adsbygoogle.js / Cloudflare insights beacon until Accept
   - Consent Mode v2 defaults denied when the tag is loaded
   - Equal Accept / Reject, Cookie settings withdraw link, Sec-GPC treated as Reject
   - page_location stripped of query string and hash
   IDs kept: GA4 G-EKQFLYCHHG, AdSense ca-pub-5681559774142917, CF beacon token below.
   Feature flags (optional window.STP_LEGAL): LEGAL_HOLD_ADS=true keeps AdSense unloaded even after Accept.
*/
(function () {
  var GA_ID = "G-EKQFLYCHHG";
  var ADSENSE_CLIENT = "ca-pub-5681559774142917";
  var CF_BEACON_TOKEN = "7ba062bee5a448f985d3f68ae13cc4ae";
  var KEY = "stp_analytics_consent";
  var LEGAL = (typeof window !== "undefined" && window.STP_LEGAL) || {};
  var HOLD_ADS = LEGAL.LEGAL_HOLD_ADS === true || LEGAL.LEGAL_HOLD_ADS === "true";

  var TRACKING_HOST_RE = /(googletagmanager|google-analytics|googleadservices|doubleclick|pagead2\.googlesyndication|fundingchoicesmessages|adsbygoogle|cloudflareinsights)/i;

  function deniedConsent() {
    return {
      ad_storage: "denied",
      analytics_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    };
  }

  function grantedConsent() {
    return {
      ad_storage: "granted",
      analytics_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted"
    };
  }

  function cleanLocation() {
    try {
      return window.location.origin + window.location.pathname;
    } catch (e) {
      return undefined;
    }
  }

  function gpcReject() {
    try {
      if (navigator.globalPrivacyControl === true) return true;
    } catch (e) {}
    return false;
  }

  function getChoice() {
    if (gpcReject()) return "no";
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function setChoice(v) {
    try {
      localStorage.setItem(KEY, v);
    } catch (e) {}
  }

  function ensureGtagStub() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
  }

  function loadGa() {
    if (!GA_ID || window.__stp_ga_loaded) return;
    window.__stp_ga_loaded = true;
    ensureGtagStub();
    window.gtag("consent", "default", Object.assign({ wait_for_update: 500 }, deniedConsent()));
    window.gtag("consent", "update", grantedConsent());
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      send_page_view: true,
      page_location: cleanLocation()
    });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }

  function loadAds() {
    if (HOLD_ADS || !ADSENSE_CLIENT || window.__stp_ads_loaded) return;
    window.__stp_ads_loaded = true;
    // No Google-certified CMP in this repo: force non-personalized ads only.
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.requestNonPersonalizedAds = 1;
    var s = document.createElement("script");
    s.async = true;
    s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(ADSENSE_CLIENT);
    document.head.appendChild(s);
  }

  function loadCfBeacon() {
    if (!CF_BEACON_TOKEN || window.__stp_cf_loaded) return;
    window.__stp_cf_loaded = true;
    var s = document.createElement("script");
    s.type = "module";
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_BEACON_TOKEN }));
    document.body.appendChild(s);
  }

  function loadNonessential() {
    loadGa();
    loadAds();
    loadCfBeacon();
  }

  function denyUpdateIfLoaded() {
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", deniedConsent());
    }
  }

  function removeBanner() {
    var el = document.getElementById("stp-consent-banner");
    if (el) el.remove();
  }

  function showBanner() {
    if (document.getElementById("stp-consent-banner")) return;
    var b = document.createElement("div");
    b.id = "stp-consent-banner";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-modal", "false");
    b.setAttribute("aria-label", "Cookie and analytics consent");
    b.style.cssText =
      "position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;background:#fff;color:#111;border:1px solid #777;border-radius:8px;padding:14px 16px;box-shadow:0 2px 12px rgba(0,0,0,.15);font:15px/1.45 system-ui,sans-serif;max-width:680px;margin:0 auto";
    b.innerHTML =
      '<p style="margin:0 0 10px">We use optional analytics and advertising scripts only after you Accept. Reject keeps them off. See the <a href="/privacy/">Privacy Policy</a>.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
      '<button type="button" data-v="yes" style="min-width:7rem;padding:.55rem 1rem;font:inherit;cursor:pointer">Accept</button>' +
      '<button type="button" data-v="no" style="min-width:7rem;padding:.55rem 1rem;font:inherit;cursor:pointer">Reject</button>' +
      "</div>";
    b.addEventListener("click", function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute("data-v");
      if (!v) return;
      applyChoice(v);
    });
    document.body.appendChild(b);
  }

  function applyChoice(v) {
    if (gpcReject()) v = "no";
    setChoice(v);
    removeBanner();
    if (v === "yes") loadNonessential();
    else denyUpdateIfLoaded();
  }

  function wireCookieSettings() {
    function openSettings(ev) {
      if (ev) ev.preventDefault();
      showBanner();
    }
    var footers = document.querySelectorAll(".footer-links");
    for (var i = 0; i < footers.length; i++) {
      var existing = null;
      var links = footers[i].querySelectorAll("a");
      for (var j = 0; j < links.length; j++) {
        if (/cookie settings/i.test(links[j].textContent || "")) {
          existing = links[j];
          break;
        }
      }
      if (existing) {
        existing.addEventListener("click", openSettings);
      } else {
        var sep = document.createTextNode(" · ");
        var a = document.createElement("a");
        a.href = "#cookie-settings";
        a.textContent = "Cookie settings";
        a.addEventListener("click", openSettings);
        footers[i].appendChild(sep);
        footers[i].appendChild(a);
      }
    }
  }

  function stripInlineBeacons() {
    var nodes = document.querySelectorAll('script[src*="cloudflareinsights.com/beacon"], script[data-cf-beacon]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].remove();
    }
  }

  function boot() {
    stripInlineBeacons();
    wireCookieSettings();
    var c = getChoice();
    if (c === "yes" && !gpcReject()) {
      loadNonessential();
      return;
    }
    if (c === "no" || gpcReject()) {
      if (gpcReject()) setChoice("no");
      return;
    }
    showBanner();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  // Expose for tests
  window.__stpConsent = {
    key: KEY,
    trackingHostRe: TRACKING_HOST_RE,
    getChoice: getChoice,
    applyChoice: applyChoice,
    showBanner: showBanner
  };
})();
