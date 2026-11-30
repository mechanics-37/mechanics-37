/* Batch home renderer: finals countdown badge, subject sections (from registry). */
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

    ${openSubs.map(function(s){ return `
    <a class="open-card" href="#/${s.id}">
      <h3>${s.title}</h3>
      <div class="en latin" dir="ltr" style="text-align:right">${s.en}</div>
      <p class="desc">${s.desc}</p>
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

  /* ---- Finals countdown badge (top bar): days only, computed once on load ---- */
  var target = new Date("2027-01-23T08:00:00+02:00").getTime();
  var badge = document.getElementById("count-badge");
  if (badge){
    var diff = target - Date.now();
    if (diff < 0) diff = 0;
    badge.textContent = "الفاينل بعد " + toAr(Math.floor(diff / 86400000)) + " يوماً";
  }


}
