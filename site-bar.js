// Adds a "Back to Dr. Ben Sclodnick's website" bar to the top of any page that includes:
//   <script src="../site-bar.js" defer></script>
// Edit the text or colours here and every tool updates at once.
(function () {
  var LABEL = "\u2190 Back to Dr. Ben Sclodnick\u2019s website";
  var HOME = "/"; // the homepage of the site

  var css =
    "#site-bar{display:flex;align-items:center;padding:10px 16px;background:#f3f1ec;" +
    "border-bottom:1px solid #e1ded6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;}" +
    "#site-bar a{display:inline-block;font-size:14px;line-height:1.2;font-weight:600;color:#7A003C;text-decoration:none;" +
    "border:1px solid #7A003C;border-radius:999px;padding:6px 14px;background:#fff;transition:background .15s,color .15s;}" +
    "#site-bar a:hover,#site-bar a:focus-visible{background:#7A003C;color:#fff;}" +
    "@media print{#site-bar{display:none !important;}}";

  function add() {
    if (document.getElementById("site-bar")) return;
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var bar = document.createElement("nav");
    bar.id = "site-bar";
    bar.setAttribute("aria-label", "Site");
    var a = document.createElement("a");
    a.href = HOME;
    a.textContent = LABEL;
    a.addEventListener("click", function () {
      if (typeof window.trackEvent === "function") {
        window.trackEvent("site-bar/back" + location.pathname.replace(/\/$/, ""), "Back-to-website button (" + location.pathname + ")");
      }
    });
    bar.appendChild(a);
    document.body.insertBefore(bar, document.body.firstChild);

    // Stretch the bar edge to edge and up to the very top, whatever padding or
    // centred column the page's own layout uses.
    function fit() {
      var cs = getComputedStyle(document.body);
      var padTop = parseFloat(cs.paddingTop) || 0;
      var contentLeft = document.body.getBoundingClientRect().left + (parseFloat(cs.paddingLeft) || 0);
      bar.style.marginTop = -padTop + "px";
      bar.style.marginBottom = padTop + "px";
      bar.style.marginLeft = -contentLeft + "px";
      bar.style.width = document.documentElement.clientWidth + "px";
      bar.style.boxSizing = "border-box";
    }
    fit();
    window.addEventListener("resize", fit);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add);
  else add();
})();
