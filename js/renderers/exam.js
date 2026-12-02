/* Exam renderer: quiz center, practice sets, full module exams with timer + review. */
/* ---------- quiz center ---------- */
function quizCenterView(){
  var p = prog();
  var rows = MODULES.map(function(m){
    var qs = qCount(m);
    if (!qs){
      return '<a class="card soon"><h3>Module ' + m.id + ': ' + esc(m.title) + '</h3>' +
        '<span class="badge wait">⏳ Coming soon</span><div class="desc">The 50-question bank arrives with the lecture.</div></a>';
    }
    var best = (p.examBest[m.id] != null) ? ' · best quiz ' + p.examBest[m.id] + '%' : '';
    var nSets = Math.ceil(qs/10);
    var done = 0, target = 0, found = false;
    for (var s = 0; s < nSets; s++){
      if (practiceDone(p, m.id + '-' + s)) done++;
      else if (!found){ target = s; found = true; }
    }
    /* card starts a quiz: the module's first unfinished practice set (set 0 when all are done) */
    return '<a class="card" href="#/matlab/practice/' + m.id + '/' + target + '"><h3>Module ' + m.id + ': ' + esc(m.title) + '</h3>' +
      '<div class="desc">' + qs + ' questions · ' + done + '/' + nSets + ' practice sets done' + best + '</div></a>';
  }).join('');
  return '<nav class="back"><a href="#/matlab">← Dashboard</a></nav>' +
    '<section><h2>Quiz Center</h2>' +
    '<p>Per module: <strong>practice sets</strong> of 10 questions with instant Arabic explanation, and a <strong>full timed quiz</strong> of 50 questions drawn at random from the module bank, with a detailed report. Question and option order shuffle on every attempt.</p></section>' +
    '<div class="grid">' + rows + '</div>';
}

/* ---------- practice ---------- */
function practiceHomeView(m){
  var p = prog();
  var nSets = Math.ceil(qCount(m)/10);
  var cards = [];
  for (var s = 0; s < nSets; s++){
    var sc = practiceScore(p, m.id + '-' + s);
    var done = practiceDone(p, m.id + '-' + s);
    cards.push('<a class="card" href="#/matlab/practice/' + m.id + '/' + s + '"><h3>Set ' + (s+1) + '</h3>' +
      '<div class="desc">10 questions · instant feedback' + (sc ? ' · best ' + sc.score + '/' + sc.total : (done ? ' · ✓ done' : '')) + '</div></a>');
  }
  var sets = cards.join('');
  return '<nav class="back"><a href="#/matlab/module/' + m.id + '">← Module ' + m.id + '</a></nav>' +
    '<section><h2>Practice Sets — Module ' + m.id + '</h2><div class="grid">' + sets + '</div></section>';
}
function runPractice(m, setIdx){
  var qs = m.questions.slice(setIdx*10, setIdx*10+10);
  if (qs.length < 10){
    return '<nav class="back"><a href="#/matlab/practice/' + m.id + '">← Practice sets</a></nav>' +
      '<section><h2>Set ' + (setIdx+1) + '</h2><div class="q-banner">This set unlocks when the module question bank is filled.</div></section>';
  }
  return '<nav class="back"><a href="#/matlab/practice/' + m.id + '">← Practice sets</a></nav>' +
    '<section><h2>Module ' + m.id + ' — Practice Set ' + (setIdx+1) + '</h2>' +
    '<div class="q-progress" id="q-progress"></div><div class="p-bar" style="margin-bottom:16px"><div id="q-bar"></div></div>' +
    '<div id="q-body"></div></section>';
}
function practiceEngine(m, setIdx){
  var qs = m.questions.slice(setIdx*10, setIdx*10+10);
  if (qs.length < 10) return;
  runQuestionList(qs, function(score, wrong){
    var p = prog();
    var key = m.id + '-' + setIdx;
    var prev = practiceScore(p, key);
    p.practice[key] = {done: true, score: (prev && prev.score > score) ? prev.score : score, total: qs.length};
    saveProg(p);
  }, {back: '#/matlab/practice/' + m.id, backLabel: 'Back to sets', mid: m.id});
}
/* Shared practice runner with option shuffle, marks, and redo-wrong. */
function runQuestionList(origQs, onFinish, ctx){
  var qs = origQs;
  var i = 0, score = 0, answered = false, wrong = [];
  var body = document.getElementById('q-body'), prog = document.getElementById('q-progress'), bar = document.getElementById('q-bar');
  function render(){
    answered = false;
    var q = qs[i];
    prog.textContent = 'Question ' + (i+1) + ' of ' + qs.length;
    bar.style.width = (i / qs.length * 100) + '%';
    var order = shuffle(q.options.map(function(_, j){ return j; }));
    var h = '<div class="cat-tag">' + esc(CATS[q.cat] || q.cat) + '</div><div class="q-question">' + fmtInline(q.q) + '</div>';
    if (q.code) h += '<div class="code">' + esc(q.code) + '</div>';
    h += '<div id="opts">' + order.map(function(orig){
      return '<button class="q-opt" type="button" data-orig="' + orig + '">' + fmtInline(q.options[orig]) + '</button>';
    }).join('') + '</div>';
    h += '<div class="ar ar-box" id="ar-q" dir="rtl" lang="ar"></div><div id="q-foot"></div>';
    body.innerHTML = h;
    enhanceCodeBlocks();
    body.querySelectorAll('.q-opt').forEach(function(b){
      b.addEventListener('click', function(){ pick(parseInt(b.getAttribute('data-orig'), 10)); });
    });
  }
  function pick(origIdx){
    if (answered) return; answered = true;
    var q = qs[i], ok = origIdx === q.answer;
    if (ok) score++; else wrong.push(q);
    body.querySelectorAll('.q-opt').forEach(function(b){
      b.disabled = true;
      var o = parseInt(b.getAttribute('data-orig'), 10);
      if (o === q.answer) b.classList.add('correct');
      else if (o === origIdx) b.classList.add('wrong');
    });
    if (q.ar){ var ab = document.getElementById('ar-q'); ab.textContent = q.ar; ab.classList.add('show'); }
    var foot = document.getElementById('q-foot');
    var nb = document.createElement('button');
    nb.className = 'btn'; nb.style.marginTop = '10px';
    nb.textContent = (i + 1 < qs.length) ? 'Next question' : 'Finish';
    nb.addEventListener('click', function(){ if (i + 1 < qs.length){ i++; render(); } else finish(); });
    foot.appendChild(nb);
  }
  function finish(){
    bar.style.width = '100%';
    onFinish(score, wrong);
    var h = '<div class="q-result"><div class="q-score">' + score + ' / ' + qs.length + '</div>' +
      '<p>' + Math.round(score / qs.length * 100) + '%</p><div style="margin-top:10px">';
    if (wrong.length) h += '<button class="btn" id="redo-wrong" type="button">Redo the ' + wrong.length + ' you missed</button> ';
    h += '<a class="btn ghost" href="' + ctx.back + '">' + ctx.backLabel + '</a> <a class="btn ghost" href="#/matlab/module/' + ctx.mid + '">Module page</a></div></div>';
    body.innerHTML = h;
    var rb = document.getElementById('redo-wrong');
    if (rb) rb.addEventListener('click', function(){ qs = wrong.slice(); wrong = []; i = 0; score = 0; render(); });
  }
  render();
}

/* ---------- full module exam ---------- */
function examView(m){
  if (qCount(m) < 50){
    return '<nav class="back"><a href="#/matlab/module/' + m.id + '">← Module ' + m.id + '</a></nav>' +
      '<section><h2>Full Module Quiz — Module ' + m.id + '</h2>' +
      '<div class="q-banner">The full quiz unlocks when all 50 questions of this module are in. Current bank: ' + qCount(m) + '/50.</div></section>';
  }
  return '<nav class="back"><a href="#/matlab/module/' + m.id + '">← Module ' + m.id + '</a></nav>' +
    '<section class="exam-sec"><h2>Full Module Quiz — Module ' + m.id + '</h2>' +
    '<div class="q-banner">50 questions drawn at random from the full bank of ' + qCount(m) + ', ' + EXAM_MINUTES + ' minutes, shuffled every attempt. Your answers and the timer are saved as you go — if you leave, come back to the same attempt. No feedback until the report.</div>' +
    '<div class="qstrip" id="qstrip" aria-label="Question navigator"></div>' +
    '<div id="exam-body"></div>' +
    '<div class="exam-bar"><span class="timer" id="timer"></span>' +
    '<span id="answered-count" style="color:var(--muted);font-size:.9rem"></span>' +
    '<button class="btn" id="exam-submit" type="button" style="margin-inline-start:auto">Submit quiz</button></div></section>';
}
var examTimer = null;
function newAttempt(m){
  var order = shuffle(m.questions.map(function(_, i){ return i; })).slice(0, 50);
  var optOrder = {};
  order.forEach(function(qi){ optOrder[qi] = shuffle(m.questions[qi].options.map(function(_, j){ return j; })); });
  return {order: order, optOrder: optOrder, answers: {}, flags: {}, bank: m.questions.length, endsAt: Date.now() + EXAM_MINUTES * 60000};
}
function examEngine(m){
  var qs = m.questions;
  if (qs.length < 50) return;
  var p = prog();
  var attempt = p.examAttempt[m.id];
  if (!attempt || !attempt.order || attempt.order.length !== 50 || attempt.bank !== m.questions.length) attempt = null;
  var expiredOnLoad = attempt && Date.now() >= attempt.endsAt;
  if (!attempt) { attempt = newAttempt(m); }
  var submitted = false;

  function saveAttempt(){
    var pp = prog(); pp.examAttempt[m.id] = attempt; saveProg(pp);
  }
  function clearAttempt(){
    var pp = prog(); delete pp.examAttempt[m.id]; saveProg(pp);
  }
  function answeredCount(){ return Object.keys(attempt.answers).length; }

  var body = document.getElementById('exam-body');
  body.innerHTML = attempt.order.map(function(qi, pos){
    var q = qs[qi];
    var h = '<div class="exam-q" id="eq' + pos + '" style="border-top:1px solid var(--line);padding:12px 0">' +
      '<div class="cat-tag">' + esc(CATS[q.cat] || q.cat) + '</div>' +
      '<fieldset><legend>' + (pos+1) + '. ' + fmtInline(q.q) +
      '<button class="flag-btn" type="button" data-pos="' + pos + '">⚑ review later</button></legend>';
    if (q.code) h += '<div class="code">' + esc(q.code) + '</div>';
    h += attempt.optOrder[qi].map(function(orig){
      return '<label style="display:block;margin-bottom:4px;cursor:pointer"><input type="radio" name="eq' + pos + '" value="' + orig + '"> ' + fmtInline(q.options[orig]) + '</label>';
    }).join('');
    return h + '</fieldset></div>';
  }).join('');
  enhanceCodeBlocks();

  /* restore saved answers + flags */
  Object.keys(attempt.answers).forEach(function(pos){
    var inp = body.querySelector('input[name="eq' + pos + '"][value="' + attempt.answers[pos] + '"]');
    if (inp) inp.checked = true;
  });
  Object.keys(attempt.flags).forEach(function(pos){
    if (attempt.flags[pos]){
      var fb = body.querySelector('.flag-btn[data-pos="' + pos + '"]');
      if (fb) fb.classList.add('on');
    }
  });

  var strip = document.getElementById('qstrip');
  /* keep the sticky strip flush under the real header height */
  function syncHeaderHeight(){
    var hd = document.getElementById('site-head');
    if (hd) document.documentElement.style.setProperty('--hdr', hd.offsetHeight + 'px');
  }
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);
  function renderStrip(){
    strip.innerHTML = attempt.order.map(function(qi, pos){
      var cls = (attempt.answers[pos] != null ? 'ans' : '') + (attempt.flags[pos] ? ' flag' : '');
      return '<button type="button" class="' + cls.trim() + '" data-pos="' + pos + '">' + (pos+1) + '</button>';
    }).join('');
    strip.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        var el = document.getElementById('eq' + b.getAttribute('data-pos'));
        if (!el) return;
        var hd = document.getElementById('site-head');
        var y = el.getBoundingClientRect().top + window.pageYOffset - (hd ? hd.offsetHeight : 0) - strip.offsetHeight - 12;
        window.scrollTo({top: Math.max(0, y), behavior: 'smooth'});
      });
    });
    document.getElementById('answered-count').textContent = 'Answered ' + answeredCount() + ' of 50';
  }
  renderStrip();

  body.addEventListener('change', function(e){
    var nm = e.target.name;
    if (nm && nm.indexOf('eq') === 0){
      attempt.answers[parseInt(nm.slice(2), 10)] = parseInt(e.target.value, 10);
      saveAttempt(); renderStrip();
    }
  });
  body.addEventListener('click', function(e){
    var fb = e.target.closest('.flag-btn');
    if (!fb) return;
    var pos = fb.getAttribute('data-pos');
    attempt.flags[pos] = !attempt.flags[pos];
    if (!attempt.flags[pos]) delete attempt.flags[pos];
    fb.classList.toggle('on');
    saveAttempt(); renderStrip();
  });

  var tEl = document.getElementById('timer');
  function tick(){
    var remaining = Math.max(0, Math.round((attempt.endsAt - Date.now()) / 1000));
    var mm = Math.floor(remaining/60), ss = remaining%60;
    tEl.textContent = '⏱ ' + mm + ':' + (ss < 10 ? '0' : '') + ss;
    if (remaining <= 0){ clearInterval(examTimer); submit(true); }
  }
  examTimer = setInterval(tick, 1000); tick();

  function submit(auto){
    if (submitted) return;
    var n = answeredCount();
    if (!auto && n < 50){
      if (!window.confirm('You answered ' + n + ' of 50. Submit anyway?')) return;
    }
    submitted = true;
    clearInterval(examTimer);
    var score = 0, perCat = {};
    attempt.order.forEach(function(qi, pos){
      var q = qs[qi], ok = attempt.answers[pos] === q.answer;
      if (ok) score++;
      var c = q.cat; perCat[c] = perCat[c] || {n:0, ok:0};
      perCat[c].n++; if (ok) perCat[c].ok++;
    });
    var pct = Math.round(score / 50 * 100);
    var pp = prog();
    if (pp.examBest[m.id] == null || pct > pp.examBest[m.id]) pp.examBest[m.id] = pct;
    delete pp.examAttempt[m.id]; saveProg(pp);

    var catRows = Object.keys(perCat).map(function(c){
      return '<div class="progress-row"><span class="lbl">' + esc(CATS[c] || c) + '</span>' +
        '<span class="p-bar"><div style="width:' + Math.round(perCat[c].ok/perCat[c].n*100) + '%"></div></span>' +
        '<span class="pct">' + perCat[c].ok + '/' + perCat[c].n + '</span></div>';
    }).join('');
    var reviewHtml = attempt.order.map(function(qi, pos){
      var q = qs[qi];
      var yours = attempt.answers[pos];
      var ok = yours === q.answer;
      var opts = q.options.map(function(o, j){
        var mark = '';
        if (j === q.answer) mark = ' <strong style="color:var(--ok)">✓ correct</strong>';
        else if (j === yours) mark = ' <strong style="color:var(--bad)">✗ your answer</strong>';
        return '<div style="margin-inline-start:14px">' + fmtInline(o) + mark + '</div>';
      }).join('');
      return '<div class="item"><strong>' + (ok ? '✓' : '✗') + ' ' + (pos+1) + '. ' + fmtInline(q.q) + '</strong>' +
        (q.code ? '<div class="code">' + esc(q.code) + '</div>' : '') + opts +
        (yours == null ? '<div style="margin-inline-start:14px;color:var(--warn)">— not answered</div>' : '') +
        (q.ar ? '<div class="ar" dir="rtl" lang="ar" style="color:var(--muted);margin-top:4px">' + esc(q.ar) + '</div>' : '') +
        '</div>';
    }).join('');
    document.querySelector('.exam-bar').style.display = 'none';
    strip.style.display = 'none';
    body.innerHTML = '<div class="q-result"><div class="q-score">' + score + ' / 50</div><p>' + pct + '%</p>' +
      '<p>' + (pct >= 80 ? 'Excellent.' : pct >= 50 ? 'Good — review below.' : 'Go back through the lesson, then retake.') + '</p></div>' +
      '<h3 style="text-align:left">Report by topic</h3>' + catRows +
      '<h3 style="text-align:left;margin-top:14px">Full review (all 50)</h3><div class="q-review">' + reviewHtml + '</div>' +
      '<div style="margin-top:14px"><a class="btn" href="#/matlab/exam/' + m.id + '">Retake (shuffled)</a> <a class="btn ghost" href="#/matlab/module/' + m.id + '">Module page</a></div>';
    enhanceCodeBlocks();
    window.scrollTo(0, 0);
  }
  document.getElementById('exam-submit').addEventListener('click', function(){ submit(false); });
  if (expiredOnLoad) submit(true);
  else saveAttempt();
}


