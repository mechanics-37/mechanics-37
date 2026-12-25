/* Mechanics 37 - SPA shell: theme, shared header/footer, hash router (#/subject-id/section-id).
   Tabs are generated from each subject's sections array - nothing is hardcoded per subject. */
(function(){
"use strict";

/* ---------- theme (persisted) ---------- */
var root = document.documentElement;
function isDark(){
  var t = root.getAttribute('data-theme');
  if (t) return t === 'dark';
  var saved = M37Store.getTheme();
  if (saved) return saved === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}
function syncThemeBtn(){
  var b = document.getElementById('theme-toggle');
  if (!b) return;
  var d = isDark();
  var sun = b.querySelector('.ic-sun'), moon = b.querySelector('.ic-moon');
  if (sun) sun.style.display = d ? 'block' : 'none';
  if (moon) moon.style.display = d ? 'none' : 'block';
  b.setAttribute('aria-pressed', d ? 'true' : 'false');
}
document.addEventListener('click', function(e){
  var b = e.target && e.target.closest ? e.target.closest('#theme-toggle') : null;
  if (!b) return;
  var d = !isDark();
  root.setAttribute('data-theme', d ? 'dark' : 'light');
  M37Store.setTheme(d ? 'dark' : 'light');
  syncThemeBtn();
});
if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncThemeBtn);
(function initTheme(){
  var saved = M37Store.getTheme();
  if (saved) root.setAttribute('data-theme', saved);
})();

/* ---------- emblem hydration (single shared copy in js/assets.js) ---------- */
function hydrateEmblems(scope){
  (scope || document).querySelectorAll('img[data-emblem]').forEach(function(img){
    img.src = window.M37_EMBLEM;
  });
}

var THEME_BTN = '<button class="theme-btn" id="theme-toggle" type="button" aria-label="تبديل الوضع الفاتح والداكن" aria-pressed="false"><svg class="ic-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="ic-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:none"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M19.4 4.6l-1.8 1.8M6.4 17.6l-1.8 1.8"/></svg><span class="theme-mobile-label" aria-hidden="true" lang="ar">المظهر</span></button>';

function brandHtml(sub, heat){
  return '<a class="brand" href="#/" aria-label="صفحة ميكانيكا ٣٧"><span class="brand-emblem"><img src="" data-emblem alt="شعار دفعة ميكانيكا ٣٧"></span>' +
    '<span><span class="brand-name">صفحة ميكانيكا ٣٧</span><br>' +
    '<span class="brand-sub"><span class="latin">SUST <span class="sep">|</span> MECHANICS</span>' + (heat ? '<span class="brand-context"> · ' + sub + '</span>' : ' · ' + sub) + '</span></span></a>';
}

var MOBILE_MENU = '<button class="mobile-nav-btn" type="button" aria-expanded="false" aria-controls="mobile-nav-panel" lang="ar"><span aria-hidden="true">☰</span> القائمة</button>';
function headerPanel(html){return MOBILE_MENU+'<div class="mobile-nav-panel" id="mobile-nav-panel">'+html+'</div>';}

/* ---------- home header ---------- */
function homeHeaderHtml(){
  return '<div class="wrap topbar-in">' +
    brandHtml('مواد السمستر في مكان واحد',true) +
    '<span class="count-badge" id="count-badge" role="status"></span>' +
    THEME_BTN +
  '</div>';
}

/* ---------- subject header: tabs generated from subject.sections ---------- */
function subjectHeaderHtml(subj){
  var heat=subj.id==='heat-mass-transfer', isMatlab=subj.id==='matlab', compact=heat||isMatlab||subj.id==='engineering-design-2'||subj.id==='engineering-economics'||subj.id==='vibrations';
  var ddMenu = '';
  var tabs = subj.sections.map(function(sec){
    if (sec.type === 'modules'){
      var items = (subj.modules || []).map(function(m){
        if (isMatlab) return '<a href="#/' + subj.id + '/module/' + m.id + '">' + ( typeof matlabLectureTitle === 'function' ? matlabLectureTitle(m) : esc(m.navLabel || m.title)) + '</a>';
        return '<a href="#/' + subj.id + '/module/' + m.id + '"' + (m.navLabel ? ' dir="rtl" lang="ar"' : '') + '>' + esc(m.navLabel || ('الوحدة ' + M37UI.digits(m.id) + ': ' + m.title)) + '</a>';
      }).join('');
      /* menu lives outside the scrolling nav strip: overflow-x on the strip would clip it on mobile */
      ddMenu = '<span class="dd-menu" id="dd-menu" role="menu">' + items + '</span>';
      return '<span class="dd"><button class="dd-btn" id="dd-btn" type="button" aria-haspopup="true" aria-expanded="false">' + esc(sec.title) + ' ▾</button></span>';
    }
    var href = (sec.id === 'dashboard') ? '#/' + subj.id : '#/' + subj.id + '/' + sec.id;
    if(isMatlab&&sec.id==='block-names'){
      var lock=matlabLectureLock(7);
      return '<a href="'+href+'" class="site-block-entry'+(lock?' is-locked':'')+'">أسماء البلوكات<span class="site-nav-lock"'+(lock?'':' hidden')+'>غير متاح</span></a>';
    }
    return '<a href="' + href + '">' + esc(sec.title) + '</a>';
  }).join('');
  var nav='<nav class="topnav" lang="ar" aria-label="التنقّل في المقرر">'+tabs+'<a href="#/">اللوحة الرئيسية</a></nav>'+ddMenu+THEME_BTN;
  return '<div class="wrap topbar-in">' +
    brandHtml(esc(subj.title),compact) +
    (compact ? headerPanel(nav) : nav) +
  '</div>';
}

var chromeListeners;
function bindLegacyDropdown(){
  var b = document.getElementById('dd-btn'), m = document.getElementById('dd-menu');
  if (!b) return;
  var listeners={signal:chromeListeners.signal};
  b.addEventListener('click', function(e){
    e.stopPropagation();
    var open = m.classList.toggle('open');
    if (open && window.matchMedia('(min-width:1161px)').matches){
      /* desktop: anchor the menu exactly under its button (it no longer lives inside .dd) */
      var hr = head.getBoundingClientRect(), br = b.getBoundingClientRect();
      m.style.top = (br.bottom - hr.top) + 'px';
      m.style.insetInlineStart = (getComputedStyle(m).direction === 'rtl') ? (hr.right - br.right) + 'px' : (br.left - hr.left) + 'px';
    } else {
      m.style.top = ''; m.style.insetInlineStart = '';
    }
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  },listeners);
  document.addEventListener('click', function(){ m.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); },listeners);
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape'){ m.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.focus(); }
  },listeners);
}

function bindDropdown(){
  if(chromeListeners) chromeListeners.abort();
  chromeListeners=new AbortController();
  var listeners={signal:chromeListeners.signal};
  var toggle=head.querySelector('.mobile-nav-btn'), panel=head.querySelector('.mobile-nav-panel');
  if (!toggle) return bindLegacyDropdown();
  var b=head.querySelector('#dd-btn'), m=head.querySelector('#dd-menu');
  function closeModules(){if(b){m.classList.remove('open');b.setAttribute('aria-expanded','false');}}
  function closePanel(){toggle.setAttribute('aria-expanded','false');closeModules();}
  toggle.addEventListener('click',function(){
    if(toggle.getAttribute('aria-expanded')==='true') closePanel();
    else toggle.setAttribute('aria-expanded','true');
  },listeners);
  if(b) b.addEventListener('click', function(){
    var open=m.classList.toggle('open');
    if(open && window.matchMedia('(min-width:1161px)').matches){
      var hr=head.getBoundingClientRect(), br=b.getBoundingClientRect();
      m.style.top=(br.bottom-hr.top)+'px';
      m.style.insetInlineStart=(getComputedStyle(m).direction==='rtl' ? hr.right-br.right : br.left-hr.left)+'px';
    }else{
      m.style.top='';m.style.insetInlineStart='';
    }
    b.setAttribute('aria-expanded',String(open));
  },listeners);
  document.addEventListener('click',function(e){
    if(!head.contains(e.target) || panel.contains(e.target) && e.target.closest('a')) closePanel();
    else if(b && !b.contains(e.target) && !m.contains(e.target)) closeModules();
  },listeners);
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape') return;
    if(b && m.classList.contains('open')){closeModules();b.focus();}
    else if(toggle.getAttribute('aria-expanded')==='true'){closePanel();toggle.focus();}
  },listeners);
}

/* ---------- shared chrome helpers ---------- */
var head = document.getElementById('site-head');
var app = document.getElementById('app');
var HOME_TITLE = 'صفحة ميكانيكا ٣٧ | SUST Mechanics — Batch 37';

function setChrome(mode, subj){
  head.className = 'topbar ' + mode + (subj?.id==='heat-mass-transfer' ? ' hmt2-chrome' : '');
  app.className = 'wrap ' + mode;
  if (subj) {head.dataset.subject = subj.id; app.dataset.subject = subj.id;}
  else {delete head.dataset.subject; delete app.dataset.subject;}
  head.innerHTML = (mode === 'm37home') ? homeHeaderHtml() : subjectHeaderHtml(subj);
  hydrateEmblems(head);
  syncThemeBtn();
  bindDropdown();
}

function go(html, t){
  app.innerHTML = html;
  document.title = t ? t + ' | Mechanics 37' : HOME_TITLE;
  window.scrollTo({top:0,left:0,behavior:'instant'});
  markScrollable();
}

/* ---------- home route ---------- */
function goHome(){
  setChrome('m37home');
  document.documentElement.lang = 'ar';
  document.documentElement.dir = 'rtl';
  go(homeView());
  document.title = HOME_TITLE;
  hydrateEmblems(app);
  initHome();
}

/* ---------- subject routing ---------- */
function routeSubject(subj, parts){
  setChrome('m37hub', subj);
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
  if (typeof subj.render === 'function'){
    /* a subject may draw its own views (parts = route segments after the subject id) */
    var out = subj.render(parts);
    if (out){ go(out.html, out.title); if(out.mount)out.mount(chromeListeners.signal); return; }
    location.replace('#/' + subj.id); return;
  }
  var sec = parts[0] || 'dashboard';
  if(subj.id === 'matlab'){
    var lockedId = sec === 'block-names' || sec === 'mock' ? 7 :
      /^(module|practice|exam)$/.test(sec) ? parseInt(parts[1], 10) : 0;
    var lockedModule = matlabLectureLock(lockedId) && modById(lockedId);
    if(lockedModule){
      var lockTitle = sec === 'block-names' ? 'تدريب أسماء البلوكات · محاضرة ٧' : sec === 'mock' ? 'الاختبار الشامل' : matlabLectureTitle(lockedModule);
      var lockMessage = sec === 'mock' ? 'يتاح الاختبار مع المحاضرة ٧ يوم الأحد ٢٧ ديسمبر ٢٠٢٦' : '';
      go(matlabLockView(lockedId, lockTitle, lockMessage,sec==='mock'||sec==='block-names'), lockedModule.navLabel);
      afterRender(); return;
    }
  }
  if (sec === 'dashboard'){ go(dashboardView(), 'لوحة المقرر'); afterRender(); return; }
  if (sec === 'module' && parts[1]){
    var m = modById(parseInt(parts[1], 10));
    if (m){ go(moduleView(m), m.navLabel || m.title); afterRender(); bindMarkRead(m); bindFlashcards(); return; }
  }
  if (sec === 'quiz'){ go(quizCenterView(), 'مركز الاختبارات'); afterRender(); return; }
  if (sec === 'practice' && parts[1]){
    var m2 = modById(parseInt(parts[1], 10));
    if (m2){
      if (parts[2] != null){ go(runPractice(m2, parseInt(parts[2], 10)), 'التدريب ' + (parseInt(parts[2], 10)+1) + ' · الوحدة ' + m2.id); afterRender(); practiceEngine(m2, parseInt(parts[2], 10)); }
      else { go(practiceHomeView(m2), 'تدريبات الوحدة ' + m2.id); afterRender(); }
      return;
    }
  }
  if (sec === 'block-names'){ go(matlabBlockPracticeView(), 'كتابة أسماء البلوكات'); afterRender(); matlabBlockPracticeEngine(); return; }
  if (sec === 'mock'){
    var mock = matlabMock();
    if (mock) { go(examView(mock), 'اختبار شامل'); afterRender(); examEngine(mock); }
    else { go(quizCenterView(), 'مركز الاختبارات'); afterRender(); }
    return;
  }
  if (sec === 'exam' && parts[1]){
    var m3 = modById(parseInt(parts[1], 10));
    if (m3){ go(examView(m3), 'اختبار الوحدة ' + m3.id); afterRender(); examEngine(m3); return; }
  }
  if (sec === 'cheatsheet'){ go(cheatsheetView(), 'ملخص الأوامر'); afterRender(); bindCheatsheet(); return; }
  var secDef = subj.sections.find(function(s){ return s.id === sec; });
  if (secDef && secDef.type === 'custom'){ go(customToolView(subj, secDef), secDef.title); afterRender(); mountCustomTool(subj, secDef); return; }
  location.replace('#/' + subj.id);
}

/* ---------- router ---------- */
var routeVersion=0;
function route(){
  var token=++routeVersion;
  window.M37TimedExam?.stop();
  var h = location.hash.replace(/^#\/?/, '');
  /* Preserve links from the original Vibrations lesson and unit indexes. */
  var vibLegacy=h.match(/^lesson-([1-6])-([1-9]\d*)(\/.*)?$/) || h.match(/^unit-([1-6])$/);
  if(vibLegacy){
    location.replace('#/vibrations/'+(vibLegacy[2]?'lesson/'+vibLegacy[1]+'/'+vibLegacy[2]+(vibLegacy[3]||''):'module/'+vibLegacy[1]));
    return;
  }
  /* legacy hub hashes from the pre-SPA site */
  var legacy = h.match(/^(m|practice|exam|quiz|cheatsheet)(\/|$)(.*)$/);
  if (legacy){
    var rest = legacy[3] ? '/' + legacy[3] : '';
    var mapped = (legacy[1] === 'm' ? 'module' : legacy[1]) + rest;
    location.replace('#/matlab/' + mapped);
    return;
  }
  var parts = h.split('/').filter(function(x){ return x; });
  if (!parts.length){ goHome(); return; }
  var entry = window.M37_REGISTRY.byId(parts[0]);
  if (!entry || !entry.open){ location.replace('#/'); return; }
  function showSubject(){
    if(token!==routeVersion)return;
    var data=window['M37_SUBJECT_'+entry.id.toUpperCase().replace(/-/g,'_')];
    if(!data||!data.sections){showLoadError();return;}
    try{
      if(entry.id==='matlab')hydrateMatlabContent();
      routeSubject(Object.assign({},entry,data),parts.slice(1));
    }catch(err){
      console.error('Course view could not start',err);
      showLoadError();
    }
  }
  function showLoadError(){
    if(token!==routeVersion)return;
    go('<section dir="rtl" lang="ar"><p role="alert">تعذّر تحميل المقرر. تحقّق من الاتصال وأعد المحاولة.</p><button class="btn" type="button" id="retry-course-load">أعد المحاولة</button> <a href="#/">اللوحة الرئيسية</a></section>',entry.title);
    document.getElementById('retry-course-load').addEventListener('click',route,{once:true});
  }
  var sections=parts.slice(1);
  if(M37CourseLoader.ready(entry.id,sections)){showSubject();return;}
  document.documentElement.lang='ar';document.documentElement.dir='rtl';
  setChrome('m37home');
  go('<section dir="rtl" lang="ar"><h1>'+esc(entry.title)+'</h1><p role="status">جارٍ تحميل المقرر…</p></section>',entry.title);
  M37CourseLoader.load(entry.id,sections).then(showSubject,showLoadError);
}

/* same-page in-app links (href equals current hash) fire no hashchange - re-run the router so they still work (e.g. exam-result Retake) */
document.addEventListener('click', function(e){
  var a = e.target && e.target.closest ? e.target.closest('a[href^="#/"]') : null;
  if (a && a.getAttribute('href') === location.hash){ e.preventDefault(); route(); }
});
window.addEventListener('hashchange', route);
var releaseTimer, releaseMark;
function checkMatlabReleases(){
  clearTimeout(releaseTimer);
  var pending = [6,7].map(matlabLectureLock).filter(Boolean);
  var marker = pending.length;
  if(releaseMark!==undefined && marker!==releaseMark && /^#?\/?$/.test(location.hash)){goHome();}
  if(releaseMark!==undefined && marker!==releaseMark && app.dataset.subject==='matlab'){
    var block=head.querySelector('.site-block-entry');if(block){var locked=!!matlabLectureLock(7);block.classList.toggle('is-locked',locked);block.querySelector('.site-nav-lock').hidden=!locked;}
    var section = location.hash.split('/')[2] || 'dashboard';
    var trainerHome = section==='trainer' && app.querySelector('#trHome:not(.tr-hidden)');
    if(trainerHome || /^(dashboard|quiz|cheatsheet)$/.test(section) || app.querySelector('.matlab-locked-page')) route();
  }
  releaseMark = marker;
  if(pending.length) releaseTimer = setTimeout(checkMatlabReleases, Math.min(2147483647,Math.max(0,pending[0].at-Date.now())));
}
window.addEventListener('pageshow', checkMatlabReleases);
document.addEventListener('visibilitychange', function(){ if(!document.hidden) checkMatlabReleases(); });
route();
checkMatlabReleases();
})();


