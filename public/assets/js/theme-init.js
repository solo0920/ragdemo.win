/* =========================================================
   RAGDEMO.WIN — apply saved visual style before first paint
   ========================================================= */

(function () {
  "use strict";

  var allowed = [
    "apple",
    "meta",
    "nvidia",
    "tesla",
    "ibm",
    "oracle",
    "stripe",
    "shopify",
    "spotify",
    "uber"
  ];
  var fallback = "nvidia";

  try {
    var saved = window.localStorage.getItem("ragdemo-style");
    document.documentElement.setAttribute(
      "data-style",
      saved && allowed.indexOf(saved) !== -1 ? saved : fallback
    );
  } catch (error) {
    /* Storage can be unavailable on file:// or in private modes. */
    document.documentElement.setAttribute("data-style", fallback);
  }
})();
