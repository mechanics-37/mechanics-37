/* Exam renderer: quiz center, practice sets, full module exams with timer + review. */
/* ---------- quiz center ---------- */
function quizCenterView(){
  var p = prog();
  var rows = MODULES.map(function(m){
    var qs = qCount(m);
    if (!qs){
      return '<a class="card soon"><h3 dir="rtl">' + esc(m.navLabel) + '</h3>' +
        '<span class="badge wait">⏳ قريباً</span><div class="desc">بنك الأسئلة بيتاح مع الشرح.</div></a>';
    }
    var best = (p.examBest[m.id] != null) ? ' · أفضل نتيجة ' + p.examBest[m.id] + '%' : '';
    var nSets = Math.ceil(qs/10);
    var done = 0, target = 0, found = false;
    for (var s = 0; s < nSets; s++){
      if (practiceDone(p, m.id + '-' + s)) done++;
      else if (!found){ target = s; found = true; }
    }
    /* card starts a quiz: the module's first unfinished practice set (set 0 when all are done) */
    return '<a class="card" href="#/matlab/practice/' + m.id + '/' + target + '"><h3 dir="rtl">' + esc(m.navLabel) + '</h3>' +
      '<div class="desc" dir="rtl">' + qs + ' سؤال · ' + done + '/' + nSets + ' مجموعات مكتملة' + best + '</div></a>';
  }).join('');
  return '<nav class="back"><a href="#/matlab">لوحة المقرر</a></nav>' +
    '<section dir="rtl" lang="ar"><h2>مركز الاختبارات</h2>' +
    '<p>في كل وحدة <strong>مجموعات تدريب</strong>، كل مجموعة فيها 10 أسئلة مع شرح بعد الإجابة، و<strong>اختبار موقّت</strong> من 50 سؤال من بنك الوحدة مع تقرير بعد التسليم. ترتيب الأسئلة والخيارات بيتغيّر مع كل محاولة.</p></section>' +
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
    cards.push('<a class="card" href="#/matlab/practice/' + m.id + '/' + s + '"><h3>المجموعة ' + (s+1) + '</h3>' + (m.setTitles ? '<div class="desc"><strong>' + esc(m.setTitles[s]) + '</strong></div>' : '') +
      '<div class="desc">10 أسئلة · شرح بعد الإجابة' + (sc ? ' · أفضل نتيجة ' + sc.score + '/' + sc.total : (done ? ' · ✓ اكتملت' : '')) + '</div></a>');
  }
  var sets = cards.join('');
  return '<nav class="back"><a href="#/matlab/module/' + m.id + '">الوحدة ' + m.id + '</a></nav>' +
    '<section dir="rtl" lang="ar"><h2>مجموعات التدريب · الوحدة ' + m.id + '</h2><div class="grid">' + sets + '</div></section>';
}
function runPractice(m, setIdx){
  var qs = m.questions.slice(setIdx*10, setIdx*10+10);
  if (qs.length < 10){
    return '<nav class="back"><a href="#/matlab/practice/' + m.id + '">مجموعات التدريب</a></nav>' +
      '<section dir="rtl" lang="ar"><h2>المجموعة ' + (setIdx+1) + '</h2><div class="q-banner">المجموعة بتفتح بعد اكتمال بنك الوحدة.</div></section>';
  }
  return '<nav class="back"><a href="#/matlab/practice/' + m.id + '">مجموعات التدريب</a></nav>' +
    '<section' + (m.setTitles ? ' class="m5-practice"' : '') + '><h2 dir="rtl" lang="ar">الوحدة ' + m.id + ' · التدريب ' + (setIdx+1) + '</h2>' + (m.setTitles ? '<p>' + esc(m.setTitles[setIdx]) + '</p>' : '') +
    '<div class="q-progress" id="q-progress" dir="rtl" lang="ar"></div><div class="p-bar" style="margin-bottom:16px"><div id="q-bar"></div></div>' +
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
  }, {back: '#/matlab/practice/' + m.id, backLabel: 'الرجوع للمجموعات', mid: m.id, fullReview: !!m.setTitles});
}
/* Shared practice runner with option shuffle, marks, and redo-wrong. */
function runQuestionList(origQs, onFinish, ctx){
  var qs = shuffle(origQs), firstRun = qs;
  var i = 0, score = 0, answered = false, wrong = [], picks = [];
  var body = document.getElementById('q-body'), prog = document.getElementById('q-progress'), bar = document.getElementById('q-bar');
  function render(focusQuestion){
    answered = false;
    var q = qs[i];
    prog.textContent = 'السؤال ' + (i+1) + ' من ' + qs.length;
    bar.style.width = (i / qs.length * 100) + '%';
    var order = shuffle(q.options.map(function(_, j){ return j; }));
    var h = '<div class="cat-tag">' + esc(MATLAB_CATS_AR[q.cat] || q.cat) + '</div><div class="q-question"' + (ctx.fullReview ? ' tabindex="-1"' : '') + '>' + fmtInline(q.q) + '</div>';
    if (q.diagram) h += q.diagram;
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
    if (focusQuestion && ctx.fullReview){
      var heading = body.querySelector('.q-question'), header = document.getElementById('site-head');
      heading.style.scrollMarginTop = ((header ? header.offsetHeight : 0) + 12) + 'px';
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function pick(origIdx){
    if (answered) return; answered = true;
    var q = qs[i], ok = origIdx === q.answer;
    if (ok) score++; else wrong.push(q);
    if (ctx.fullReview) picks.push(origIdx);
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
    nb.textContent = (i + 1 < qs.length) ? 'السؤال التالي' : 'إنهاء التدريب';
    nb.addEventListener('click', function(){ if (i + 1 < qs.length){ i++; render(true); } else finish(); });
    foot.appendChild(nb);
  }
  function finish(){
    bar.style.width = '100%';
    if (qs === firstRun) onFinish(score, wrong);
    var h = '<div class="q-result"><div class="q-score">' + score + ' / ' + qs.length + '</div>' +
      '<p>' + Math.round(score / qs.length * 100) + '%</p><div class="q-result-actions" style="margin-top:10px">';
    if (wrong.length) h += '<button class="btn" id="redo-wrong" type="button">أعِد الأسئلة الغلط (' + wrong.length + ')</button> ';
    if (ctx.fullReview) h += '<button class="btn ghost" id="jump-to-set-review" type="button">راجع الإجابات</button> ';
    h += '<a class="btn ghost" href="' + ctx.back + '">' + ctx.backLabel + '</a> <a class="btn ghost" href="#/matlab/module/' + ctx.mid + '">صفحة الوحدة</a></div></div>';
    if (ctx.fullReview) {
      prog.textContent = 'اكتمل التدريب';
      h += '<h3 dir="rtl" lang="ar" style="text-align:right">مراجعة إجاباتك</h3><div class="q-review" id="set-review" tabindex="-1">' + qs.map(function(q, j){
        var picked = picks[j], ok = picked === q.answer;
        return '<div class="item"><strong style="color:var(--' + (ok ? 'ok' : 'bad') + ')">' + (ok ? '✓ صحيح' : '✗ غلط') + '</strong> · <strong>' + (j+1) + '. ' + fmtInline(q.q) + '</strong>' +
          (q.diagram || '') + (q.code ? '<div class="code">' + esc(q.code) + '</div>' : '') +
          '<div>إجابتك: ' + fmtInline(q.options[picked]) + '</div>' +
          (ok ? '' : '<div>الصحيح: ' + fmtInline(q.options[q.answer]) + '</div>') +
          '<p class="ar" dir="rtl" lang="ar">' + esc(q.ar) + '</p></div>';
      }).join('') + '</div>';
    }
    body.innerHTML = h;
    if (ctx.fullReview) {
      enhanceCodeBlocks(); window.scrollTo(0, 0);
      document.getElementById('jump-to-set-review').addEventListener('click', function(){ var review = document.getElementById('set-review'); review.scrollIntoView({block:'start'}); review.focus({preventScroll:true}); });
    }
    var rb = document.getElementById('redo-wrong');
    if (rb) rb.addEventListener('click', function(){ qs = shuffle(wrong); wrong = []; picks = []; i = 0; score = 0; render(true); });
  }
  render();
}

/* ---------- full module exam ---------- */
function examView(m){
  if (qCount(m) < 50){
    return '<nav class="back"><a href="#/matlab/module/' + m.id + '">الوحدة ' + m.id + '</a></nav>' +
      '<section dir="rtl" lang="ar"><h2 dir="rtl" lang="ar">اختبار الوحدة ' + m.id + '</h2>' +
      '<div class="q-banner">الاختبار بيفتح بعد توفر 50 سؤال. بنك الوحدة الآن: ' + qCount(m) + '/50.</div></section>';
  }
  return '<nav class="back"><a href="#/matlab/module/' + m.id + '">الوحدة ' + m.id + '</a></nav>' +
    '<section class="exam-sec' + (m.setTitles ? ' m5-practice' : '') + '"><h2 dir="rtl" lang="ar">اختبار الوحدة ' + m.id + '</h2>' +
    '<div class="q-banner" dir="rtl" lang="ar"><strong>⏱ مؤقت الـ60 دقيقة بيبدأ فور فتح الاختبار.</strong> لو عندك محاولة جارية، بتكمل بالوقت المتبقي. ' +
      'الاختبار 50 سؤال، وترتيب الأسئلة والخيارات بيتغيّر. الإجابات والوقت بيتحفظوا في الجهاز ده، وبتشوف التصحيح بعد التسليم.</div>' +
    '<div class="qstrip" id="qstrip" aria-label="التنقل بين أسئلة الاختبار"></div>' +
    '<div id="exam-body"></div>' +
    '<div class="exam-bar" dir="rtl" lang="ar"><span class="timer" id="timer" dir="ltr" aria-label="الوقت المتبقي"></span>' +
    '<span id="answered-count" style="color:var(--muted);font-size:.9rem"></span>' +
    '<button class="btn" id="exam-submit" type="button" style="margin-inline-start:auto">سلّم الاختبار</button></div></section>';
}
var examTimer = null;
/* Each seed uses five questions per topic, fixed cognitive and T/F counts, chart
   coverage, and conflict masks. Randomise candidates before constraint search. */
function blueprintOrder(bank, bp){
  var types = Object.keys(bp.track), shapes = Object.keys(bp.charts);
  var mask = Object.create(null);
  bp.exclude.forEach(function(g, n){ g.forEach(function(id){ mask[id] = (mask[id] || 0) | (1 << n); }); });
  var bins = [], K = bp.perSet, totalGroups = bank.length / 10;
  for (var g = 0; g < totalGroups; g++){
    var allowed = [], start = g * 10;
    (function add(begin, ids, bits, tf, tracks, diagrams){
      if (ids.length === K){ allowed.push({ids: ids, tf: tf, t: tracks, d: diagrams, bits: bits}); return; }
      for (var n = begin; n <= start + 10 - (K - ids.length); n++){
        var q = bank[n], group = mask[q.id] || 0, ti = types.indexOf(q.track), di = shapes.indexOf(q.diagramKind);
        if ((bits & group) || ti < 0) continue;
        var t = tracks.slice(), d = diagrams.slice(); t[ti]++;
        if (di >= 0) d[di]++;
        add(n + 1, ids.concat(n), bits | group, tf + (q.cat === 'tf' ? 1 : 0), t, d);
      }
    })(start, [], 0, 0, types.map(function(){return 0;}), shapes.map(function(){return 0;}));
    if (!allowed.length) return null;
    bins.push(shuffle(allowed));
  }
  /* Hardest coverage first; suffix minima/maxima prune impossible paths. */
  bins.sort(function(a,b){
    function priority(cs){return cs.reduce(function(v,c){return Math.max(v,c.d[1]*100+c.d[0]*10+c.d[2]);},0);}
    return priority(b)-priority(a);
  });
  var stats = bins.map(function(cs){
    var values = cs.map(function(c){return [c.tf].concat(c.t,c.d);});
    return {min:values[0].map(function(_,j){return Math.min.apply(null, values.map(function(v){return v[j];}));}),
      max:values[0].map(function(_,j){return Math.max.apply(null, values.map(function(v){return v[j];}));})};
  });
  var targets = [bp.tf].concat(types.map(function(k){return bp.track[k];}),shapes.map(function(k){return bp.charts[k];}));
  var exact = 1 + types.length, impossible = new Set();
  var mn = [targets.map(function(){return 0;})], mx = [mn[0]];
  for (var s = bins.length - 1; s >= 0; s--){
    mn.unshift(mn[0].map(function(v,j){return v+stats[s].min[j];}));
    mx.unshift(mx[0].map(function(v,j){return v+stats[s].max[j];}));
  }
  function search(depth, left, bits){
    for (var j = 0; j < left.length; j++){
      if (left[j] > mx[depth][j] || (j < exact && left[j] < mn[depth][j])) return null;
    }
    if (depth === bins.length) return [];
    var key = depth + ':' + left.join(',') + ':' + bits;
    if (impossible.has(key)) return null;
    var cs = bins[depth];
    for (var n = 0; n < cs.length; n++){
      var c = cs[n]; if (bits & c.bits) continue;
      var v = [c.tf].concat(c.t,c.d);
      var remaining = left.map(function(x,j){return j < exact ? x-v[j] : Math.max(0,x-v[j]);});
      var chosen = search(depth+1,remaining,bits|c.bits);
      if (chosen) return c.ids.concat(chosen);
    }
    impossible.add(key);
    return null;
  }
  var ids = search(0, targets, 0);
  return ids ? shuffle(ids) : null;
}

function matlabExamRevision(m){ return m.examRevision || (m.blueprint ? m.blueprint.revision : null); }
function moduleExamOrder(m){
  if (m.blueprint?.forms?.length) return shuffle(shuffle(m.blueprint.forms)[0]);
  if (m.blueprint) return blueprintOrder(m.questions, m.blueprint);
  var order = shuffle(m.questions.map(function(_, i){ return i; }));
  var quota = m.examTopicQuota;
  if (!quota) return order.slice(0, 50);
  var topic = [], other = [];
  order.forEach(function(i){ (m.questions[i].examTopic === quota.topic ? topic : other).push(i); });
  var low = Math.max(quota.min, 50 - other.length), high = Math.min(quota.max, topic.length);
  if (high < low) return null;
  var take = low + Math.floor(Math.random() * (high - low + 1));
  return shuffle(topic.slice(0, take).concat(other.slice(0, 50 - take)));
}
function newAttempt(m){
  var order = moduleExamOrder(m);
  if (!order) return null;
  var optOrder = {};
  order.forEach(function(qi){ optOrder[qi] = shuffle(m.questions[qi].options.map(function(_, j){ return j; })); });
  return {order: order, optOrder: optOrder, answers: {}, flags: {}, bank: m.questions.length, revision: matlabExamRevision(m), endsAt: Date.now() + EXAM_MINUTES * 60000};
}
function examEngine(m){
  var qs = m.questions;
  if (qs.length < 50) return;
  var p = prog();
  var attempt = p.examAttempt[m.id];
  var changedBank = attempt && (attempt.bank !== qs.length || (attempt.revision || null) !== matlabExamRevision(m));
  if (!attempt || !attempt.order || attempt.order.length !== 50 || attempt.bank !== m.questions.length || changedBank) attempt = null;
  var expiredOnLoad = attempt && Date.now() >= attempt.endsAt;
  if (!attempt) { attempt = newAttempt(m); }
  if (!attempt){ document.getElementById('exam-body').textContent = 'تعذّر تجهيز نموذج الاختبار. نتائجك السابقة ما اتغيّرت.'; document.querySelector('.exam-bar').hidden = true; return; }
  if (changedBank) { var alert = document.createElement('p'); alert.className = 'q-banner'; alert.dir = 'rtl'; alert.lang = 'ar'; alert.textContent = 'بنك الأسئلة اتحدّث. دي محاولة جديدة؛ نتائجك المكتملة ما اتغيّرت.'; document.querySelector('.exam-sec .q-banner').after(alert); }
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
      '<div class="cat-tag">' + esc(MATLAB_CATS_AR[q.cat] || q.cat) + '</div>' +
      '<fieldset><legend>' + (pos+1) + '. ' + fmtInline(q.q) +
      '<button class="flag-btn" lang="ar" type="button" data-pos="' + pos + '">⚑ راجع لاحقاً</button></legend>';
    if (q.diagram) h += q.diagram;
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
    document.getElementById('answered-count').textContent = 'جاوبت ' + answeredCount() + ' من 50';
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
      if (!window.confirm('جاوبت على ' + n + ' من 50 سؤال. تسلّم الاختبار؟')) return;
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
      return '<div class="progress-row"><span class="lbl">' + esc(MATLAB_CATS_AR[c] || c) + '</span>' +
        '<span class="p-bar"><div style="width:' + Math.round(perCat[c].ok/perCat[c].n*100) + '%"></div></span>' +
        '<span class="pct">' + perCat[c].ok + '/' + perCat[c].n + '</span></div>';
    }).join('');
    var reviewHtml = attempt.order.map(function(qi, pos){
      var q = qs[qi];
      var yours = attempt.answers[pos];
      var ok = yours === q.answer;
      var reviewOrder = attempt.optOrder[qi];
      var opts = reviewOrder.map(function(j){
        var o=q.options[j];
        var mark = '';
        if (j === q.answer) mark = ' <strong style="color:var(--ok)">✓ صحيح</strong>';
        else if (j === yours) mark = ' <strong style="color:var(--bad)">✗ إجابتك</strong>';
        return '<div style="margin-inline-start:14px">' + fmtInline(o) + mark + '</div>';
      }).join('');
      return '<div class="item"><strong>' + (ok ? '✓' : '✗') + ' ' + (pos+1) + '. ' + fmtInline(q.q) + '</strong>' +
        (q.diagram || '') + (q.code ? '<div class="code">' + esc(q.code) + '</div>' : '') + opts +
        (yours == null ? '<div style="margin-inline-start:14px;color:var(--warn)">ما جاوبت</div>' : '') +
        (q.ar ? '<div class="ar" dir="rtl" lang="ar" style="color:var(--muted);margin-top:4px">' + esc(q.ar) + '</div>' : '') +
        '</div>';
    }).join('');
    document.querySelector('.exam-bar').style.display = 'none';
    strip.style.display = 'none';
    body.innerHTML = '<div class="q-result"><div class="q-score">' + score + ' / 50</div><p>' + pct + '%</p>' +
      '<p>' + (pct >= 80 ? 'ممتاز.' : pct >= 50 ? 'كويس، راجع إجاباتك تحت.' : 'ارجع للشرح وبعدها جرّب تاني.') + '</p></div>' +
      '<h3 dir="rtl" lang="ar" style="text-align:right">النتيجة حسب نوع السؤال</h3>' + catRows +
      '<h3 dir="rtl" lang="ar" style="text-align:right;margin-top:14px">مراجعة كل الأسئلة (50)</h3><div class="q-review">' + reviewHtml + '</div>' +
      '<div style="margin-top:14px"><a class="btn" href="#/matlab/exam/' + m.id + '">أعد الاختبار</a> <a class="btn ghost" href="#/matlab/module/' + m.id + '">صفحة الوحدة</a></div>';
    document.querySelector('.exam-sec .q-banner').hidden = true;
    enhanceCodeBlocks();
    window.scrollTo(0, 0);
  }
  document.getElementById('exam-submit').addEventListener('click', function(){ submit(false); });
  if (expiredOnLoad) submit(true);
  else saveAttempt();
}


