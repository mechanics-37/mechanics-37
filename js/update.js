/* Mechanics 37 - auto-update: a returning visitor always gets the newest build.
   version.json is fetched with cache:'no-store' on every load and whenever the tab
   regains focus. If it names a different version than the one baked into this page
   (window.M37_VERSION), the page reloads ONCE through a cache-busting ?u= URL.
   Exam attempts and all progress live in localStorage (see js/state.js), so the
   reload loses nothing. Vibrations keeps a separate cache for its podcasts and the player shell. */
(function(){
  "use strict";
  var KEY = "m37:update-reload";
  function check(){
    fetch("version.json", {cache: "no-store"}).then(function(r){ return r.ok ? r.json() : null; }).then(function(j){
      if (!j || !j.version || !window.M37_VERSION) return;
      if (j.version === window.M37_VERSION){
        try{ sessionStorage.removeItem(KEY); }catch(e){}
        return;
      }
      var tried = null;
      try{ tried = sessionStorage.getItem(KEY); }catch(e){}
      if (tried === j.version) return; /* already reloaded for this version: never loop */
      try{ sessionStorage.setItem(KEY, j.version); }catch(e){}
      location.replace(location.pathname + "?u=" + encodeURIComponent(j.version) + location.hash);
    }).catch(function(){});
  }
  check();
  document.addEventListener("visibilitychange", function(){ if (document.visibilityState === "visible") check(); });
  window.addEventListener("focus", check);
  window.addEventListener("pageshow", function(e){ if (e.persisted) check(); });
})();
