/* Mechanics 37 offline: one site worker keeps pages, courses, quizzes and images on the device.
   Registration carries the release version (?v=), so every publish installs a fresh worker with
   its own cache; js/update.js still reloads the open page once when a new release is live, which
   is the only reload a visitor ever sees. Nothing here asks the visitor to do anything. */
var M37Offline = (function(){
  'use strict';
  var readyPromise = null;
  function askToFill(registration){
    var target = navigator.serviceWorker.controller || (registration && registration.active);
    if (!target) return;
    try { target.postMessage({type: 'm37:warm'}); } catch (_) {}
  }
  function start(){
    if (readyPromise) return readyPromise;
    readyPromise = new Promise(function(resolve){
      if (!('serviceWorker' in navigator)) { resolve(false); return; }
      var root = new URL('./', document.baseURI);
      var worker = new URL('sw.js', root);
      if (window.M37_VERSION) worker.searchParams.set('v', window.M37_VERSION);
      var settled = false;
      var timer = setTimeout(function(){ finish(!!navigator.serviceWorker.controller); }, 8000);
      function finish(ok){
        if (settled) return;
        settled = true; clearTimeout(timer);
        resolve(!!ok);
      }
      navigator.serviceWorker.addEventListener('controllerchange', function(){ finish(true); });
      if (navigator.serviceWorker.controller) finish(true);
      navigator.serviceWorker.register(worker.href, {scope: root.href, updateViaCache: 'none'}).then(function(registration){
        if (registration.active) finish(true);
        // Fill the rest of the site after the page is usable, never before it.
        function later(){ setTimeout(function(){ askToFill(registration); }, 1500); }
        if (document.readyState === 'complete') later();
        else window.addEventListener('load', later, {once: true});
      }, function(){ finish(false); });
    });
    return readyPromise;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  return {ready: start};
})();
