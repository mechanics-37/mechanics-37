/* Batch home renderer: finals countdown badge, subject sections (from registry). */
/* Saved-progress % for one open subject, supplied by the subject's own data file
   (M37_SUBJECT_*.progress hook). Subjects without the hook render no bar;
   nothing here is hardcoded per subject. */
function subjectProgressPct(id){
  var d = window['M37_SUBJECT_' + String(id).toUpperCase().replace(/[^A-Z0-9]/g, '_')];
  if (d && typeof d.progress === 'function'){
    try{
      var v = d.progress();
      if (typeof v === 'number' && isFinite(v)) return Math.max(0, Math.min(100, Math.round(v)));
    }catch(e){}
  }
  return null;
}
function trackTag(s){
  var t = window.M37_REGISTRY.tracks.filter(function(x){ return x.id === s.track; })[0];
  if (!t) return '';
  var label = (t.id === 'general') ? 'عامة' : t.title;
  return '<span class="track-tag">' + label + '</span>';
}
function openCardHtml(s){
  var pct = subjectProgressPct(s.id);
  var bar = (pct == null) ? '' : '<span class="feat-prog"><span class="prog-lbl">التقدّم</span><span class="p-bar"><span class="p-fill" style="width:' + pct + '%"></span></span><span class="pct">' + pct + '%</span></span>';
  return '<a class="open-card" href="#/' + s.id + '">' +
    trackTag(s) +
    '<h3>' + s.title + '</h3>' +
    '<div class="en latin" dir="ltr" style="text-align:right">' + s.en + '</div>' +
    '<p class="desc">' + s.desc + '</p>' + bar +
    '<span class="enter">ادخل المادة ←</span></a>';
}
function soonCardHtml(s){
  return '<article class="card soon-card" data-name="' + s.dataName + '">' +
    '<div class="card-top"><span class="icon-box">' + s.icon + '</span>' +
    '<span class="card-tags">' + trackTag(s) + '<span class="status soon">قريباً</span></span></div>' +
    '<h3>' + s.title + '</h3>' +
    '<div class="en latin" dir="ltr" style="text-align:right">' + s.en + '</div>' +
    '<div class="soon-note">لسه ما اترفع ليها محتوى</div></article>';
}
function trackPickHtml(){
  var reg = window.M37_REGISTRY;
  var tr = M37Store.getTrack();
  if (!tr){
    return '<section class="track-pick" aria-labelledby="pick-title">' +
      '<h2 id="pick-title">اختار تخصصك</h2>' +
      '<div class="track-btns">' +
        reg.tracks.filter(function(t){ return t.id !== 'general'; }).map(function(t){
          return '<button type="button" class="track-btn" data-track="' + t.id + '"><span class="tb-ar">' + t.title + '</span><span class="tb-en latin" dir="ltr">' + t.en + '</span></button>';
        }).join('') +
      '</div></section>';
  }
  var cur = reg.tracks.filter(function(t){ return t.id === tr; })[0];
  return '<div class="track-bar"><span>التخصص: <strong>' + cur.title + '</strong></span>' +
    '<div class="track-menu">' +
      '<button type="button" class="track-dots" aria-expanded="false" aria-label="خيارات التخصص">⋯</button>' +
      '<div class="track-menu-pop" hidden>' +
        '<button type="button" class="track-change" data-track="">تغيير التخصص</button>' +
      '</div>' +
    '</div></div>';
}
function homeView(){
  var reg = window.M37_REGISTRY;
  var tr = M37Store.getTrack();
  if (!tr) return '<div id="home-root">' + trackPickHtml() + '</div>';
  var subs = reg.subjects.filter(function(s){ return s.track === 'general' || s.track === tr; });
  var open = subs.filter(function(s){ return s.open; });
  var soon = subs.filter(function(s){ return !s.open; });
  var openSec = open.length ? '<section aria-labelledby="feat-title">' +
    '<div class="sec-head"><div><h2 class="sec-title"><span class="tick"></span><span id="feat-title">المتاح الآن</span></h2></div></div>' +
    open.map(openCardHtml).join('') + '</section>' : '';
  var soonSec = soon.length ? '<div class="divider" id="subjects-title"><span class="tick steel"></span><span class="divider-label">قريباً · قيد التجهيز</span></div>' +
    '<section aria-labelledby="subjects-title"><div class="grid">' + soon.map(soonCardHtml).join('') + '</div></section>' : '';
  return '<div id="home-root">' + trackPickHtml() + openSec + soonSec + '</div>';
}
function bindTrack(){
  var root = document.getElementById('home-root');
  if (!root || root.__bound) return;
  root.__bound = true;
  root.addEventListener('click', function(e){
    var t0 = e.target;
    var dots = t0 && t0.closest ? t0.closest('.track-dots') : null;
    if (dots){
      var pop = dots.parentElement.querySelector('.track-menu-pop');
      if (pop){
        var show = pop.hasAttribute('hidden');
        if (show) pop.removeAttribute('hidden'); else pop.setAttribute('hidden', '');
        dots.setAttribute('aria-expanded', show ? 'true' : 'false');
      }
      return;
    }
    var openPop = root.querySelector('.track-menu-pop:not([hidden])');
    if (openPop) openPop.setAttribute('hidden', '');
    var b = t0 && t0.closest ? t0.closest('[data-track]') : null;
    if (!b) return;
    var t = b.getAttribute('data-track');
    M37Store.setTrack(t || null);
    var app = document.getElementById('app');
    app.innerHTML = homeView();
    bindTrack();
    window.scrollTo(0, 0);
  });
}
function initHome(){
  bindTrack();
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function toAr(n, pad){
    var s = String(n);
    if (pad && s.length < 2) s = "0" + s;
    return s.replace(/[0-9]/g, function(d){ return AR[+d]; });
  }

  /* ---- Finals countdown badge (top bar): whole-day count, refreshed while the app stays open ---- */
  var finalDay = new Date(2027, 0, 23);
  function updateBadge(){
    var b = document.getElementById("count-badge");
    if (!b) return;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var days = Math.round((finalDay - today) / 86400000);
    if (days < 0) days = 0;
    b.textContent = "الفاينل بعد " + toAr(days) + " يوماً";
  }
  updateBadge();
  if (window.__countTimer) clearInterval(window.__countTimer);
  window.__countTimer = setInterval(updateBadge, 900000);
  if (!window.__countVisHook){
    window.__countVisHook = true;
    document.addEventListener("visibilitychange", function(){ if (!document.hidden) updateBadge(); });
  }


}

