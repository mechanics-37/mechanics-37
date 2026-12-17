/* Content renderer: subject dashboard, module pages, mark-as-read. */
function dashboardView(){
  var p = prog(), ov = overallPct(p);
  var rows = MODULES.map(function(m){
    if (!moduleHasContent(m)){
      return '<div class="progress-row"><span class="lbl" style="color:var(--muted)">Module ' + m.id + ': ' + esc(m.title.split(':')[0]) + '</span>' +
        '<span class="soon-note" dir="rtl" lang="ar">لسه ما اترفع ليها محتوى</span></div>';
    }
    var pct = modulePct(m, p);
    return '<div class="progress-row"><span class="lbl">Module ' + m.id + ': ' + esc(m.title.split(':')[0]) + '</span>' +
      '<span class="p-bar"><div style="width:' + pct + '%"></div></span><span class="pct">' + pct + '%</span></div>';
  }).join('');
  var cards = MODULES.map(function(m){
    var ready = lessonReady(m), qs = qCount(m);
    if (!ready && !qs){
      return '<a class="card soon" href="#/matlab/module/' + m.id + '"><h3>Module ' + m.id + ': ' + esc(m.title) + '</h3>' +
        '<span class="badge wait">⏳ Coming soon</span>' +
        '<div class="desc">' + esc(m.desc) + '</div></a>';
    }
    return '<a class="card" href="#/matlab/module/' + m.id + '"><h3>Module ' + m.id + ': ' + esc(m.title) + '</h3>' +
      '<span class="badge ' + (ready ? 'ready' : 'wait') + '">' + (ready ? 'Lesson ready' : 'Awaiting lesson') + '</span>' +
      '<span class="badge ' + (qs >= 50 ? 'ready' : 'wait') + '">' + qs + ' questions</span>' +
      '<div class="desc">' + esc(m.desc) + '</div></a>';
  }).join('');
  return '<div class="intro"><h1><span class="tick"></span>MATLAB &amp; Symbolic Math Hub</h1>' +
    '<p class="sub">Computer Applications — Mechanics 37 · ' + MODULES.filter(moduleHasContent).length + ' of 7 modules live</p></div>' +
    '<section><h2>Course Progress Tracker</h2>' +
    '<div class="progress-row"><span class="lbl"><strong>Overall</strong></span><span class="p-bar"><div style="width:' + ov + '%"></div></span><span class="pct">' + ov + '%</span></div>' +
    rows +
    '<p class="note">Progress is saved on this device: lesson reading, practice sets, and the full quiz — for each module that has content.</p></section>' +
    '<div class="grid">' + cards + '</div>';
}

function moduleView(m){
  var p = prog();
  var readBadge = p.read[m.id] ? '<span class="badge ready">Lesson read ✓</span>' : '';
  var examBest = (p.examBest[m.id] != null) ? '<span class="badge ready">Best quiz: ' + p.examBest[m.id] + '%</span>' : '';
  var attempt = p.examAttempt[m.id];
  var resumeNote = (attempt && Date.now() < attempt.endsAt && (!m.blueprint || attempt.revision === m.blueprint.revision)) ? '<p style="margin-top:8px"><a href="#/matlab/exam/' + m.id + '">▶ Resume your in-progress quiz</a></p>' : '';
  var lessonHtml;
  if (m.lessonHtml){ lessonHtml = '<div class="ar lesson-body" dir="rtl" lang="ar">' + wrapTables(m.lessonHtml) + '</div>'; }
  else if (lessonReady(m)){
    lessonHtml = m.lesson.map(function(b){
      if (b.t === 'h') return '<h3>' + esc(b.x) + '</h3>';
      if (b.t === 'p') return '<p>' + esc(b.x) + '</p>';
      if (b.t === 'code') return '<div class="code">' + esc(b.x) + '</div>';
      if (b.t === 'ul') return '<ul>' + b.x.map(function(i){ return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
      if (b.t === 'ar') return '<div class="ar ar-box" id="ar-' + b.id + '" dir="rtl" lang="ar">' + esc(b.x) + '</div>' + arToggle('ar-' + b.id);
      return '';
    }).join('');
  } else {
    lessonHtml = '<div class="q-banner">⏳ Coming soon — the lecture content lands here as soon as it is sent.</div>';
  }
  return '<nav class="back"><a href="#/matlab">← Dashboard</a></nav>' +
    '<section><h2>Module ' + m.id + ': ' + esc(m.title) + '</h2>' +
    '<p><span class="badge wait">' + esc(m.lecture) + '</span>' + readBadge + examBest + '</p>' +
    '<p>' + esc(m.desc) + '</p>' +
    '<div class="ar ar-box" id="ar-mod-' + m.id + '" dir="rtl" lang="ar">' + esc(m.ar) + '</div>' + arToggle('ar-mod-' + m.id) +
    (m.blueprint ? '<div class="m5-module-actions" style="margin-top:14px"><button type="button" class="btn ghost" id="m5-open-lesson" lang="ar" dir="rtl">اقرأ الشرح الكامل</button>' : '<div style="margin-top:14px">') +
    (qCount(m) ? '<a class="btn" href="#/matlab/practice/' + m.id + '">Practice Sets (' + Math.ceil(qCount(m)/10) + ' × 10)</a>' +
                 '<a class="btn ghost" href="#/matlab/exam/' + m.id + '">Full Module Quiz (50 questions)</a>'
               : '<span class="note">Quizzes unlock when the question bank is filled (50 questions per module).</span>') +
    '</div>' + resumeNote + '</section>' +
    (m.blueprint ? '<section id="m5-lesson" tabindex="-1"><h2>Lesson</h2>' : '<section><h2>Lesson</h2>') + lessonHtml +
    (lessonReady(m) ? markReadHtml(m) : '') + '</section>' + flashcardsHtml(m);
}
function markReadHtml(m){
  var p = prog();
  if (p.read[m.id]) return '<p class="note" style="margin-top:10px">✓ Marked as read.</p>';
  return '<button class="btn ghost" id="mark-read" type="button" style="margin-top:10px">Mark lesson as read</button>';
}
function bindMarkRead(m){
  var jump = document.getElementById('m5-open-lesson');
  if (jump) jump.addEventListener('click', function(){
    var lesson = document.getElementById('m5-lesson');
    if (lesson) { lesson.scrollIntoView({block:'start'}); lesson.focus({preventScroll:true}); }
  });
  var b = document.getElementById('mark-read');
  if (!b) return;
  b.addEventListener('click', function(){
    var p = prog(); p.read[m.id] = true; saveProg(p);
    /* update in place — no re-render, keeps the scroll position */
    var note = document.createElement('p');
    note.className = 'note'; note.style.marginTop = '10px'; note.textContent = '✓ Marked as read.';
    b.replaceWith(note);
  });
}
