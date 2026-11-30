/* Batch home renderer: hero, finals countdown, subject search, subject grid (from registry). */
/* Saved-progress % for one open subject, supplied by the subject's own data file (M37_SUBJECT_*.progress).
   Subjects without the hook render no bar; nothing here is hardcoded per subject. */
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
  var AR0 = "٠١٢٣٤٥٦٧٨٩";
  function toArN(n){ return String(n).replace(/[0-9]/g, function(d){ return AR0[+d]; }); }
  var reg = window.M37_REGISTRY;
  var openSubs = reg.openSubjects();
  var featCards = openSubs.map(function(feat){
    var pct = subjectProgressPct(feat.id);
    var bar = (pct == null) ? '' :
      '<div class="feat-prog"><span class="lbl">التقدّم</span>' +
      '<span class="p-bar"><div style="width:' + pct + '%"></div></span>' +
      '<span class="pct">' + toArN(pct) + '٪</span></div>';
    return `
    <article class="featured">
      <div class="featured-main">
        <h3>${feat.title}</h3>
        <div class="en latin" dir="ltr" style="text-align:right">${feat.en}</div>
        <p class="desc">${feat.desc}</p>
        ${bar}
        <a class="btn btn-dark" href="#/${feat.id}">${feat.cta}
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m0 0 6-6m-6 6 6 6"/></svg>
        </a>
      </div>
    </article>`;
  }).join('');
  var featHtml = featCards ? `
  <!-- ===== Featured: open subjects (from the registry) ===== -->
  <section aria-labelledby="feat-title">
    <div class="sec-head">
      <div>
        <h2 class="sec-title"><span class="tick"></span><span id="feat-title">المتاح الآن</span></h2>
      </div>
    </div>

    <div class="feat-grid">${featCards}</div>
  </section>` : '';
  return `

  <!-- ===== Hero ===== -->
  <div class="hero" id="countdown">
    <div class="hero-in">
      <div>
        <div class="hero-id">
          <span class="hero-mark">
            <img src="" data-emblem alt="شعار دفعة ميكانيكا ٣٧ — الرقم ٣٧ بالفضي والذهبي" />
          </span>
          <div class="hero-lockup">
            <div class="latin" dir="ltr"><span class="sust">SUST</span> <span class="pipe">|</span> <span class="mech">MECHANICS</span></div>
            <div class="ar">دفعة ٣٧ · هندسة ميكانيكية · جامعة السودان</div>
          </div>
        </div>
        <h1>كل مواد السمستر،<br />في مكان واحد — <span class="hl">من غير لفّ ودوران.</span></h1>
        <p class="lead">مواد السمستر الثمانية وعدّاد الفاينل — في مكان واحد.</p>
        <div class="hero-actions">
          <a class="btn btn-gold" href="#/matlab">افتح مادة ماتلاب
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m0 0 6-6m-6 6 6 6"/></svg>
          </a>
          <a class="btn btn-ghost" href="#subjects">تصفّح المواد
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16m0 0 6-6m-6 6-6-6"/></svg>
          </a>
        </div>
      </div>

      <div class="count-card" role="timer" aria-label="العد التنازلي للفاينل">
        <div class="count-label">
          <span>المتبقّي على الفاينل</span>
          <span class="date">السبت ٢٣ يناير ٢٠٢٧</span>
        </div>
        <div class="count-grid">
          <div class="count-cell"><div class="count-num" id="cd-days">٥٤</div><div class="count-unit">يوم</div></div>
          <div class="count-cell"><div class="count-num" id="cd-hours">٠٠</div><div class="count-unit">ساعة</div></div>
          <div class="count-cell"><div class="count-num" id="cd-mins">٠٠</div><div class="count-unit">دقيقة</div></div>
          <div class="count-cell"><div class="count-num" id="cd-secs">٠٠</div><div class="count-unit">ثانية</div></div>
        </div>
      </div>
    </div>
  </div>

  <!-- ===== Stats ===== -->
  <div class="stats" aria-label="أرقام السمستر">
    <div class="stat"><div class="stat-num" id="stat-days">٥٤</div><div class="stat-lbl">يوماً على الفاينل</div></div>
    <div class="stat"><div class="stat-num">${toArN(openSubs.length)} من ${toArN(reg.subjects.length)}</div><div class="stat-lbl">مواد جاهزة</div></div>
  </div>

  ${featHtml}

  <!-- ===== Subjects: name-only cards for the seven upcoming subjects ===== -->
  <section id="subjects" aria-labelledby="subjects-title">
    <div class="sec-head">
      <div>
        <h2 class="sec-title"><span class="tick steel"></span><span id="subjects-title">مواد السمستر — قريباً</span></h2>
      </div>
    </div>

    <div class="tools">
      <label class="search">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
        <input id="search" type="search" placeholder="ابحث عن مادة… مثال: اهتزازات أو Vibrations" aria-label="ابحث عن مادة" />
      </label>
    </div>

    <div class="grid" id="grid">
    </div>

    <div class="empty" id="empty-state">
      <b>ما لقينا مادة بالاسم ده</b>
      جرّب اسماً تانياً — بالعربي أو الإنجليزي.
      <span class="matlab-hint" id="matlab-hint">لو قصدك ماتلاب، هي المادة المتاحة الآن: <a href="#/matlab">افتح مادة ماتلاب</a></span>
    </div>
  </section>

`;
}
function homeCards(){
  var cards = window.M37_REGISTRY.subjects.filter(function(s){ return !s.open; }).map(function(s){
    return '<article class="card" data-name="' + s.dataName + '">' +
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
  "use strict";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function toAr(n, pad){
    var s = String(n);
    if (pad && s.length < 2) s = "0" + s;
    return s.replace(/[0-9]/g, function(d){ return AR[+d]; });
  }

  /* ---- Countdown to finals: Sat 23 Jan 2027, 08:00 Khartoum (UTC+2) ---- */
  var target = new Date("2027-01-23T08:00:00+02:00").getTime();
  var elD = document.getElementById("cd-days"),
      elH = document.getElementById("cd-hours"),
      elM = document.getElementById("cd-mins"),
      elS = document.getElementById("cd-secs"),
      elStat = document.getElementById("stat-days");
  function tick(){
    var diff = target - Date.now();
    if (diff < 0) diff = 0;
    var d = Math.floor(diff / 86400000),
        h = Math.floor(diff % 86400000 / 3600000),
        m = Math.floor(diff % 3600000 / 60000),
        s = Math.floor(diff % 60000 / 1000);
    elD.textContent = toAr(d);
    elH.textContent = toAr(h, true);
    elM.textContent = toAr(m, true);
    elS.textContent = toAr(s, true);
    if (elStat) elStat.textContent = toAr(d);
  }
  tick();
  window.M37HomeTimer = setInterval(tick, 1000);

  /* ---- Subjects search by name (header search stays in sync) ---- */
  var input = document.getElementById("search"),
      hInput = document.getElementById("header-search"),
      cards = Array.prototype.slice.call(document.querySelectorAll("#grid .card")),
      empty = document.getElementById("empty-state"),
      hint = document.getElementById("matlab-hint");

  function apply(){
    var q = (input.value || "").trim().toLowerCase();
    var visible = 0;
    cards.forEach(function(card){
      var show = (!q || card.getAttribute("data-name").toLowerCase().indexOf(q) !== -1);
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });
    empty.classList.toggle("show", visible === 0);
    var isMatlab = /ماتلاب|matlab|تطبيقات الحاسوب|computer/.test(q);
    hint.classList.toggle("show", visible === 0 && isMatlab);
  }
  input.addEventListener("input", function(){ hInput.value = input.value; apply(); });
  hInput.addEventListener("input", function(){ input.value = hInput.value; apply(); });
  hInput.addEventListener("keydown", function(e){
    if (e.key === "Enter"){
      e.preventDefault();
      document.getElementById("subjects").scrollIntoView({behavior:"smooth"});
    }
  });

}
