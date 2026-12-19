/* Shared content utilities: escaping, tables, Arabic explanation toggles, code blocks. */

/* wrap raw tables in lesson HTML so wide tables scroll sideways instead of clipping */
function wrapTables(h){
  return h.replace(/<table\b[^>]*>/g, function(m){ return '<p class="matlab-table-hint" hidden dir="rtl" lang="ar">↔ اسحب الجدول يمين أو يسار عشان تشوف باقي الأعمدة.</p><div class="cs-wrap">' + m; }).replace(/<\/table>/g, '</table></div>').replace(/<code>([^<]{30,})<\/code>/g, '<code class="code-long">$1</code>');
}
function markScrollable(){
  document.querySelectorAll('.cs-wrap').forEach(function(w){ var wide = w.scrollWidth > w.clientWidth + 4; w.classList.toggle('scrollable', wide); var hint = w.previousElementSibling; if (hint && hint.classList.contains('matlab-table-hint')) { hint.hidden = !wide; if (wide) { w.tabIndex = 0; w.setAttribute('role','region'); w.setAttribute('aria-label','جدول قابل للتمرير أفقياً'); } else { w.removeAttribute('tabindex'); w.removeAttribute('role'); w.removeAttribute('aria-label'); } } });
}
window.addEventListener('resize', markScrollable);
function esc(s){ var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
function modById(id){ return MODULES.find(function(m){ return m.id === id; }); }
function qCount(m){ return m.loaded || m.mock ? m.questions.length : M37CourseMeta.matlabQuestions(m.id); }
function lessonReady(m){ return (m.lesson && m.lesson.length > 0) || !!m.lessonHtml || (!m.loaded && M37CourseMeta.matlabQuestions(m.id)>0); }
function moduleHasContent(m){ return lessonReady(m) || qCount(m) > 0; }
function modulePct(m, p){
  var parts = 0, done = 0;
  var sets = Math.ceil(qCount(m) / 10);
  parts++; if (p.read[m.id]) done++;
  for (var s = 0; s < sets; s++){ parts++; if (practiceDone(p, m.id + '-' + s)) done++; }
  parts++; if (p.examBest[m.id] != null) done += Math.max(0, Math.min(100, p.examBest[m.id])) / 100;
  return Math.round(done / parts * 100);
}
function overallPct(p){
  var t = 0, n = 0;
  MODULES.forEach(function(m){ if (matlabLectureLock(m.id) || !moduleHasContent(m)) return; t += modulePct(m, p); n++; });
  return n ? Math.round(t / n) : 0;
}
function shuffle(arr){
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function arToggle(id){
  return '<button class="ar-toggle" type="button" data-ar="' + id + '">الشرح بالعربي</button>';
}
function bindArToggles(){
  document.querySelectorAll('.ar-toggle').forEach(function(b){
    b.addEventListener('click', function(){
      var el = document.getElementById(b.getAttribute('data-ar'));
      if (el) el.classList.toggle('show');
    });
  });
}

/* ---------- code blocks: copy button + light highlighting ---------- */
/* inline `code` spans in question/option text -> styled <code> (input already escaped) */
function fmtInline(txt){
  return esc(txt).replace(/`([^`\n]+)`/g, function(m, g){ return g.length > 30 ? '<code class="code-long">' + g + '</code>' : '<code>' + g + '</code>'; });
}
function highlightCode(txt){
  var s = esc(txt);
  s = s.replace(/(%[^\n]*)/g, '<span class="tok-c">$1</span>');
  s = s.replace(/(&#39;[^&\n]*?&#39;|'[^'\n]*?')/g, '<span class="tok-s">$1</span>');
  return s;
}
function enhanceCodeBlocks(){
  document.querySelectorAll('.code:not([data-done])').forEach(function(el){
    el.setAttribute('data-done', '1');
    var rawCode = el.textContent;
    var isMatlab = !!el.closest('[data-subject="matlab"]');
    el.innerHTML = highlightCode(rawCode);
    var btn = document.createElement('button');
    btn.className = 'copy-btn'; btn.type = 'button'; btn.textContent = isMatlab ? 'نسخ' : 'Copy';
    btn.addEventListener('click', function(){
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(rawCode).then(function(){
        btn.textContent = isMatlab ? 'تم النسخ ✓' : 'Copied ✓';
        setTimeout(function(){ btn.textContent = isMatlab ? 'نسخ' : 'Copy'; }, 1500);
      }).catch(function(){ btn.textContent = isMatlab ? 'تعذّر النسخ' : 'Copy failed'; });
    });
    el.appendChild(btn);
  });
}
function afterRender(){
  bindArToggles(); enhanceCodeBlocks();
}
