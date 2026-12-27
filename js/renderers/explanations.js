/* Site identity helpers for Arabic UI. Technical content keeps its source language. */
var M37UI=(function(){
  function digits(value){return String(value).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}
  function qty(n,one,dual,many){n=Number(n);var last=n%100;return n===2?dual:digits(n)+' '+(last>=3&&last<=10?many:one);}
  function questions(n){return qty(n,'سؤال','سؤالين','أسئلة');}
  function groups(n){return qty(n,'مجموعة','مجموعتين','مجموعات');}
  function units(n){return qty(n,'وحدة','وحدتين','وحدات');}
  function lessons(n){return qty(n,'درس','درسين','دروس');}
  function hero(title,gloss,kicker,note,extra,english){
    return '<header class="intro hmc-hero site-hero" dir="rtl" lang="ar">'+(kicker?'<p class="hmc-kicker">'+esc(kicker)+'</p>':'')+
      '<h1'+(english?' lang="en" dir="ltr"':'')+'>'+esc(title)+'</h1>'+
      (gloss?'<p class="hmc-sub"><bdi dir="'+(english?'rtl':'ltr')+'" lang="'+(english?'ar':'en')+'">'+esc(gloss)+'</bdi></p>':'')+
      (note?'<p class="hmc-note">'+esc(note)+'</p>':'')+(extra||'')+'</header>';
  }
  function ratio(a,b){return '<bdi class="site-ratio" dir="rtl">'+digits(Number(a))+' من '+digits(Number(b))+'</bdi>';}
  function pct(n){return digits(Number(n))+'٪';}
  /* One result action row for every course: the primary action is the next step,
     the ghost actions repeat or open the review, and plain links step back. */
  function resultActions(items){
    return '<div class="result-actions">'+items.filter(Boolean).map(function(it){
      var cls='btn'+(it.ghost?' ghost':'')+(it.cls?' '+it.cls:'')+(it.link?' result-link':'');
      if(it.href)return '<a class="'+cls+'" href="'+it.href+'">'+it.label+'</a>';
      return '<button class="'+cls+'" type="button"'+(it.attrs?' '+it.attrs:'')+'>'+it.label+'</button>';
    }).join('')+'</div>';
  }
  return {digits:digits,questions:questions,groups:groups,units:units,lessons:lessons,hero:hero,ratio:ratio,pct:pct,resultActions:resultActions};
})();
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
    var manual, field;
    function showManual(){
      if(!manual){
        manual=document.createElement('div');manual.className='code-copy-manual';
        var label=document.createElement('label');
        label.textContent=isMatlab?'الكود محدد. انسخه بـ \u2066Ctrl+C\u2069 أو \u2066⌘C\u2069، أو استخدم خيار نسخ باللمس.':'The code is selected. Press Ctrl+C or ⌘C, or choose Copy on a touch screen.';
        label.dir=isMatlab?'rtl':'ltr';label.lang=isMatlab?'ar':'en';
        field=document.createElement('textarea');field.readOnly=true;field.dir='ltr';field.value=rawCode;
        label.appendChild(field);manual.appendChild(label);el.insertAdjacentElement('afterend',manual);
      }
      manual.hidden=false;field.focus();field.select();
    }
    btn.addEventListener('click', function(){
      if(!navigator.clipboard||!navigator.clipboard.writeText){showManual();return;}
      try{
        navigator.clipboard.writeText(rawCode).then(function(){
          if(manual)manual.hidden=true;
          btn.textContent=isMatlab?'تم النسخ ✓':'Copied ✓';
          setTimeout(function(){btn.textContent=isMatlab?'نسخ':'Copy';},1500);
        },showManual);
      }catch(_){showManual();}
    });
    el.appendChild(btn);
  });
}
function afterRender(){
  bindArToggles(); enhanceCodeBlocks();
}
