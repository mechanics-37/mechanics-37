/* Mechanics 37 - unified localStorage manager.
   Keys are namespaced m37:<scope>. The pre-SPA hub key (m37-matlab-hub-v1) is migrated
   on first load so existing read marks, practice results and exam attempts survive. */
var M37Store = (function(){
  var HUB_KEY = 'm37:matlab:hub';
  var LEGACY_HUB_KEY = 'm37-matlab-hub-v1';
  var THEME_KEY = 'm37:ui:theme';
  var TRACK_KEY = 'm37:ui:track';
  function get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } }
  function set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } }
  (function migrate(){
    try{
      if (localStorage.getItem(HUB_KEY) == null && localStorage.getItem(LEGACY_HUB_KEY) != null){
        localStorage.setItem(HUB_KEY, localStorage.getItem(LEGACY_HUB_KEY));
      }
    }catch(e){}
  })();
  return {
    loadProg: function(){ return get(HUB_KEY) || {}; },
    saveProg: function(p){ return set(HUB_KEY, p); },
    getTheme: function(){ try{ return localStorage.getItem(THEME_KEY); }catch(e){ return null; } },
    setTheme: function(t){ try{ localStorage.setItem(THEME_KEY, t); }catch(e){} },
    getTrack: function(){ try{ var t = localStorage.getItem(TRACK_KEY); return (t === 'power' || t === 'production') ? t : null; }catch(e){ return null; } },
    setTrack: function(t){ try{ if (t) localStorage.setItem(TRACK_KEY, t); else localStorage.removeItem(TRACK_KEY); }catch(e){} }
  };
})();
function loadProg(){ return M37Store.loadProg(); }
function saveProg(p){ return M37Store.saveProg(p); }
function prog(){ var p = loadProg(); p.read = p.read || {}; p.practice = p.practice || {}; p.examBest = p.examBest || {}; p.examAttempt = p.examAttempt || {}; return p; }
function practiceDone(p, key){ var v = p.practice[key]; return v === true || (v && v.done); }
function practiceScore(p, key){ var v = p.practice[key]; return (v && v.score != null) ? v : null; }
