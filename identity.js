/* Mechanics 37 — shared identity behavior: light/dark theme toggle.
   Works for static pages and for pages that re-render their header (SPAs):
   the click is delegated and M37Theme.sync() re-syncs the icon after a render. */
(function(){
  "use strict";
  var root = document.documentElement;
  function isDark(){
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function sync(){
    var b = document.getElementById("theme-toggle");
    if (!b) return;
    var d = isDark();
    var sun = b.querySelector(".ic-sun"), moon = b.querySelector(".ic-moon");
    if (sun) sun.style.display = d ? "block" : "none";
    if (moon) moon.style.display = d ? "none" : "block";
    b.setAttribute("aria-pressed", d ? "true" : "false");
  }
  document.addEventListener("click", function(e){
    var b = e.target && e.target.closest ? e.target.closest("#theme-toggle") : null;
    if (!b) return;
    root.setAttribute("data-theme", isDark() ? "light" : "dark");
    sync();
  });
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", sync);
  window.M37Theme = { sync: sync };
  if (document.readyState !== "loading") sync();
  else document.addEventListener("DOMContentLoaded", sync);
})();
