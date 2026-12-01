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
function homeView(){
  var reg = window.M37_REGISTRY;
  var openSubs = reg.openSubjects();
  var openHtml = openSubs.length ? `
  <!-- ===== Available now: one link-card per open subject (the whole card is the link) ===== -->
  <section aria-labelledby="feat-title">
    <div class="sec-head">
      <div>
        <h2 class="sec-title"><span class="tick"></span><span id="feat-title">المتاح الآن</span></h2>
      </div>
    </div>

    ${openSubs.map(function(s){ var pct = subjectProgressPct(s.id); var bar = (pct == null) ? '' : '<span class="feat-prog"><span class="prog-lbl">التقدّم</span><span class="p-bar"><span class="p-fill" style="width:' + pct + '%"></span></span><span class="pct">' + pct + '%</span></span>'; return `
    <a class="open-card" href="#/${s.id}">
      <h3>${s.title}</h3>
      <div class="en latin" dir="ltr" style="text-align:right">${s.en}</div>
      <p class="desc">${s.desc}</p>
      ${bar}
      <span class="enter">ادخل المادة ←</span>
    </a>`; }).join('')}
  </section>` : '';
  return `

  ${openHtml}

  <!-- ===== Divider + coming-soon subjects ===== -->
  <div class="divider" id="subjects-title"><span class="tick steel"></span><span class="divider-label">قريباً · قيد التجهيز</span></div>
  <section aria-labelledby="subjects-title">

    <div class="grid" id="grid">
    </div>

  </section>

`;
}
function homeCards(){
  var cards = window.M37_REGISTRY.subjects.filter(function(s){ return !s.open; }).map(function(s){
    return '<article class="card soon-card" data-name="' + s.dataName + '">' +
      '<div class="card-top"><span class="icon-box">' + s.icon + '</span>' +
      '<span class="status soon">قريباً</span></div>' +
      '<h3>' + s.title + '</h3>' +
      '<div class="en latin" dir="ltr" style="text-align:right">' + s.en + '</div>' +
      '<div class="soon-note">لسه ما اترفع ليها محتوى</div></article>';
  }).join('');
  var g = document.getElementById('grid');
  if (g) g.innerHTML = cards;
}
function initHome(){
  homeCards();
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

