// Site-wide usage counts with GoatCounter (https://www.goatcounter.com):
// free for personal sites, no cookies, no personal data, so no consent banner.
//
// To turn counting on:
//   1. Sign up at goatcounter.com and choose a code, e.g. "sclodnick".
//      Your dashboard will then be at https://sclodnick.goatcounter.com
//   2. Type that code between the quotes below and commit.
// Leave it empty ("") to turn counting off everywhere.
var GOATCOUNTER_CODE = "bsclod";

(function () {
  // Pages call trackEvent("name") to count a button press or similar.
  // Events show up in the dashboard next to page views.
  window.trackEvent = function (name, title) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: name, title: title || name, event: true });
      }
    } catch (e) { /* counting should never break a page */ }
  };

  if (!GOATCOUNTER_CODE) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");
  document.head.appendChild(s);
})();
