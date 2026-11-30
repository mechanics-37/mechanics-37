/* Batch home renderer: hero, finals countdown, subject search, subject grid (from registry). */
function homeView(){
  var AR0 = "٠١٢٣٤٥٦٧٨٩";
  function toArN(n){ return String(n).replace(/[0-9]/g, function(d){ return AR0[+d]; }); }
  var reg = window.M37_REGISTRY;
  var openSubs = reg.openSubjects();
  var feat = openSubs[0] || null;
  var featHtml = feat ? `
  <!-- ===== Featured: the open subject (from the registry) ===== -->
  <section aria-labelledby="feat-title">
    <div class="sec-head">
      <div>
        <h2 class="sec-title"><span class="tick"></span><span id="feat-title">المتاح الآن</span></h2>
      </div>
    </div>

    <article class="featured">
      <div class="featured-main">
        <h3>${feat.title}</h3>
        <div class="en latin" dir="ltr" style="text-align:right">${feat.en}</div>
        <p class="desc">${feat.desc}</p>
        <a class="btn btn-dark" href="#/${feat.id}" style="margin-top:20px">${feat.cta}
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m0 0 6-6m-6 6 6 6"/></svg>
        </a>
      </div>
    </article>
  </section>` : '';
  return `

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

  /* ---- Finals countdown badge (top bar): days only, computed once on load ---- */
  var target = new Date("2027-01-23T08:00:00+02:00").getTime();
  var badge = document.getElementById("count-badge");
  if (badge){
    var diff = target - Date.now();
    if (diff < 0) diff = 0;
    badge.textContent = "الفاينل بعد " + toAr(Math.floor(diff / 86400000)) + " يوماً";
  }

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
