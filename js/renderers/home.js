/* Batch home renderer: finals countdown badge, subject sections (from registry). */
function trackTag(s){
  var t = window.M37_REGISTRY.tracks.filter(function(x){ return x.id === s.track; })[0];
  if (!t) return '';
  var label = (t.id === 'general') ? 'عامة' : t.title;
  return '<span class="track-tag">' + label + '</span>';
}
function subjectProgressBars(s){
  var rows = M37CourseMeta.progress(s.id);
  return rows.map(function(row){
    if (row.pct == null) return '';
    var label = String(row.label).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];});
    var pct = Math.max(0, Math.min(100, Math.round(row.pct)));
    return '<span class="feat-prog"><span class="prog-lbl">' + label + '</span><span class="p-bar" aria-hidden="true"><span class="p-fill" style="width:' + pct + '%"></span></span><span class="pct" dir="ltr">' + M37UI.pct(pct) + '</span></span>';
  }).join('');
}
function openCardHtml(s){
  var bar = subjectProgressBars(s);
  return '<a class="open-card" href="#/' + s.id + '">' +
    trackTag(s) +
    '<h3>' + s.title + '</h3>' +
    '<div class="en latin" dir="ltr" style="text-align:right">' + s.en + '</div>' +
    '<p class="desc">' + s.desc + '</p>' + bar +
    '<span class="enter">ادخل المادة ←</span></a>';
}
function soonCardHtml(s){
  return '<article class="card soon-card site-lock" data-name="' + s.dataName + '">' +
    '<div class="card-top"><span class="icon-box">' + s.icon + '</span>' +
    '<span class="card-tags">' + trackTag(s) + '<span class="status soon">قريباً</span></span></div>' +
    '<h3>' + s.title + '</h3>' +
    '<div class="en latin" dir="ltr" style="text-align:right">' + s.en + '</div>' +
    '<div class="soon-note">لم يُنشر محتوى هذا المقرر بعد</div></article>';
}
function trackPickHtml(){
  var reg = window.M37_REGISTRY;
  var tr = M37Store.getTrack();
  if (!tr){
    return '<section class="track-pick" aria-labelledby="pick-title">' +
      '<h2 id="pick-title">اختر تخصصك</h2>' +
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
/* Optional home-screen help. No install dialog without a visitor click. */
var homeInstallPrompt = null, homeInstallHidden = false, homeInstallBusy = false, homeInstallStepsOpen = false;
var HOME_INSTALL_KEY = 'm37:ui:install-hint:v1';
function homeInstallPlatform(){
  var ua = navigator.userAgent || '';
  if(/iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(navigator.platform || '') && navigator.maxTouchPoints > 1)) return 'ios';
  return /Android/i.test(ua) ? 'android' : 'desktop';
}
function homeInstallStandalone(){
  return navigator.standalone === true || !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
}
function homeInstallDismissed(){
  try{ return homeInstallHidden || sessionStorage.getItem(HOME_INSTALL_KEY) === '1'; }
  catch(e){ return homeInstallHidden; }
}
function homeInstallHtml(){
  var platform = homeInstallPlatform();
  if(homeInstallStandalone() || homeInstallDismissed()) return '';
  var apple = platform === 'ios';
  var android = platform === 'android';
  var nativeButton = !!homeInstallPrompt && !homeInstallBusy;
  var steps = apple
    ? '<p>في <bdi lang="en">Safari</bdi> اضغط «مشاركة» (أيقونة المربّع والسهم الطالع). لو ما ظاهرة، افتح قائمة الصفحة واختار «مشاركة».</p><p>انزل في قائمة المشاركة لحد «إضافة إلى الشاشة الرئيسية». فعّل «فتح كتطبيق ويب» لو ظهر، وبعدها اضغط «إضافة».</p>'
    : android
      ? '<p>في <bdi lang="en">Chrome</bdi> اضغط قائمة الثلاث نقاط جنب شريط العنوان، ثم «التثبيت وإنشاء اختصار»، وبعدها «تثبيت».</p><p>في الإصدارات الأقدم، اختار «إضافة إلى الشاشة الرئيسية». لو ظهر «إنشاء اختصار»، اختارو واضغط «إضافة».</p>'
      : '<p>على الكمبيوتر، في <bdi lang="en">Chrome</bdi> من القائمة اختار «حفظ ومشاركة» ثم «تثبيت الصفحة كتطبيق»، أو اضغط رمز التثبيت جنب شريط العنوان لو ظهر.</p><p>في <bdi lang="en">Safari</bdi> على <bdi lang="en">Mac</bdi> بنظام <bdi lang="en">macOS Sonoma</bdi> أو أحدث، اختار <bdi lang="en">File</bdi> ثم <bdi lang="en">Add to Dock</bdi>.</p>';
  return '<aside class="home-install-hint" aria-labelledby="home-install-title">' +
    '<h2 id="home-install-title">ثبّت موقع الدفعة في الشاشة الرئيسية</h2>' +
    '<div class="home-install-actions">' + (nativeButton ? '<button type="button" class="home-install-native" data-install-action="prompt">ثبّت الموقع</button>' : '') +
    '<button type="button" class="home-install-toggle" data-install-action="steps" aria-controls="home-install-steps" aria-label="' + (apple ? 'خطوات الآيفون' : 'خطوات التثبيت اليدوي') + '" aria-expanded="' + homeInstallStepsOpen + '">' + (apple ? 'خطوات الآيفون' : 'الخطوات') + '</button>' +
    '<button type="button" data-install-action="dismiss" aria-label="إخفاء تنبيه التثبيت">إخفاء</button></div>' +
    '<div id="home-install-steps" class="home-install-steps"' + (homeInstallStepsOpen ? '' : ' hidden') + '>' + steps + '</div></aside>';
}
function homeInstallSlot(){ return '<div id="home-install-slot">' + homeInstallHtml() + '</div>'; }
function refreshHomeInstall(){
  var slot = document.getElementById('home-install-slot');
  if(!slot) return;
  var focused = slot.contains(document.activeElement) && document.activeElement.getAttribute('data-install-action');
  slot.innerHTML = homeInstallHtml();
  if(focused){
    var target = slot.querySelector('[data-install-action="'+focused+'"]') || slot.querySelector('button') || document.querySelector('#home-root button, #home-root .open-card');
    if(target) target.focus({preventScroll:true});
  }
}
function dismissHomeInstall(){
  homeInstallHidden = true;
  try{ sessionStorage.setItem(HOME_INSTALL_KEY,'1'); }catch(e){}
  refreshHomeInstall();
}
function askHomeInstall(){
  if(homeInstallBusy || !homeInstallPrompt) return;
  var event = homeInstallPrompt;
  homeInstallPrompt = null;
  homeInstallBusy = true;
  function done(choice){
    homeInstallBusy = false;
    if(choice && choice.outcome==='accepted') dismissHomeInstall();
    else refreshHomeInstall();
  }
  try{ Promise.resolve(event.prompt()).then(function(choice){return choice || event.userChoice;}).then(done,function(){done(null);}); }
  catch(e){ done(null); }
}
window.addEventListener('beforeinstallprompt', function(e){
  e.preventDefault();
  homeInstallPrompt = e;
  refreshHomeInstall();
});
window.addEventListener('appinstalled', function(){ homeInstallPrompt = null; dismissHomeInstall(); });

var HOME_LAYOUT_KEY = 'm37:ui:home-course-layout:v1';
function homeCourseLayout(){
  try{
    var saved = localStorage.getItem(HOME_LAYOUT_KEY);
    return saved === 'grid' || saved === 'column' ? saved : 'responsive';
  }catch(e){ return 'responsive'; }
}
function homeLayoutControls(){
  var layout = homeCourseLayout();
  return '<div class="home-layout-toggle" role="group" aria-label="طريقة عرض كروت المواد">' +
    (layout === 'responsive' ? '<span class="home-layout-auto">حسب الشاشة</span>' : '') +
    '<button type="button" data-home-layout="grid" aria-pressed="' + (layout === 'grid') + '">شبكة</button>' +
    '<button type="button" data-home-layout="column" aria-pressed="' + (layout === 'column') + '">عمود واحد</button></div>';
}
function setHomeCourseLayout(value){
  var layout = value === 'column' ? 'column' : 'grid';
  try{ localStorage.setItem(HOME_LAYOUT_KEY, layout); }catch(e){}
  var root = document.getElementById('home-root');
  if(!root) return;
  root.classList.toggle('course-layout-column', layout === 'column');
  root.classList.toggle('course-layout-grid', layout === 'grid');
  var autoLabel = root.querySelector('.home-layout-auto');
  if(autoLabel) autoLabel.hidden = true;
  root.querySelectorAll('[data-home-layout]').forEach(function(button){
    button.setAttribute('aria-pressed', String(button.getAttribute('data-home-layout') === layout));
  });
}

function homeView(){
  var reg = window.M37_REGISTRY;
  var tr = M37Store.getTrack();
  var layout = homeCourseLayout();
  var layoutClass = layout === 'column' ? ' course-layout-column' : layout === 'grid' ? ' course-layout-grid' : '';
  if (!tr) return '<div id="home-root" class="home-layout-root' + layoutClass + '">' + trackPickHtml() + homeInstallSlot() + '</div>';
  var subs = reg.subjects.filter(function(s){ return s.track === 'general' || s.track === tr; });
  var open = subs.filter(function(s){ return s.open; });
  var soon = subs.filter(function(s){ return !s.open; });
  var openSec = open.length ? '<section aria-labelledby="feat-title">' +
    '<div class="sec-head"><div><h2 class="sec-title"><span class="tick"></span><span id="feat-title">المتاح الآن</span></h2></div>' + homeLayoutControls() + '</div>' +
    '<div class="grid">' + open.map(openCardHtml).join('') + '</div></section>' : '';
  var soonSec = soon.length ? '<div class="divider" id="subjects-title"><span class="tick steel"></span><span class="divider-label">قريباً · قيد التجهيز</span></div>' +
    (open.length ? '' : homeLayoutControls()) + '<section aria-labelledby="subjects-title"><div class="grid">' + soon.map(soonCardHtml).join('') + '</div></section>' : '';
  return '<div id="home-root" class="home-layout-root' + layoutClass + '">' + trackPickHtml() + homeInstallSlot() + openSec + soonSec + '</div>';
}
function bindTrack(){
  var root = document.getElementById('home-root');
  if (!root || root.__bound) return;
  root.__bound = true;
  root.addEventListener('click', function(e){
    var t0 = e.target;
    var install = t0 && t0.closest ? t0.closest('[data-install-action]') : null;
    if(install){
      var installAction = install.getAttribute('data-install-action');
      if(installAction==='prompt') askHomeInstall();
      else if(installAction==='steps'){ homeInstallStepsOpen = !homeInstallStepsOpen; refreshHomeInstall(); }
      else dismissHomeInstall();
      return;
    }
    var layout = t0 && t0.closest ? t0.closest('[data-home-layout]') : null;
    if (layout){ setHomeCourseLayout(layout.getAttribute('data-home-layout')); return; }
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
  var alternateDay = new Date(2027, 2, 14);
  function updateBadge(){
    var b = document.getElementById("count-badge");
    if (!b) return;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var days = Math.round((finalDay - today) / 86400000);
    if (days < 0) days = 0;
    var alternateDays = Math.max(0, Math.round((alternateDay - today) / 86400000));
    if (b.getAttribute("data-days") === String(days) &&
        b.getAttribute("data-alternate-days") === String(alternateDays)) return;
    b.setAttribute("data-days", String(days));
    b.setAttribute("data-alternate-days", String(alternateDays));
    b.setAttribute("aria-label", "الفاينل بعد " + toAr(days) + " يوماً");
    /* The number sits in a small reel: uses the existing glitch to show the alternate date count (visual only). */
    b.innerHTML = '<span aria-hidden="true">الفاينل بعد </span>' +
      '<span class="cd-num" aria-hidden="true"><span class="cd-reel">' +
      '<i>' + toAr(days) + '</i><i>' + toAr(alternateDays) + '</i>' +
      '</span></span><span aria-hidden="true"> يوماً</span>';
  }
  updateBadge();
  if (window.__countTimer) clearInterval(window.__countTimer);
  window.__countTimer = setInterval(updateBadge, 900000);
  if (!window.__countVisHook){
    window.__countVisHook = true;
    document.addEventListener("visibilitychange", function(){ if (!document.hidden) updateBadge(); });
  }


}
