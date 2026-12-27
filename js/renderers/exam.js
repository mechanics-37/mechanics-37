/* Exam renderer: quiz center, practice sets, full module exams with timer + review. */
/* ---------- quiz center ---------- */
function quizCenterView(){
  var p=prog(), ar=M37UI.digits;
  var rows=MODULES.map(function(m){
    var lock=matlabLectureLock(m.id), qs=qCount(m), module='#/matlab/module/'+m.id;
    var heading='<h3 class="matlab-lecture-heading">'+matlabLectureTitle(m)+'</h3>';
    if(lock||!qs)return '<a class="card soon site-lock" href="'+module+'">'+heading+'<span class="badge wait">'+(lock?'غير متاحة':'قريباً')+'</span><div class="desc">'+(lock?lock.note+'.':'بنك الأسئلة بيتاح مع الشرح.')+'</div></a>';
    var nSets=Math.ceil(qs/10), done=0, next=-1;
    for(var i=0;i<nSets;i++)if(practiceDone(p,m.id+'-'+i))done++;else if(next<0)next=i;
    var best=p.examBest[m.id]!=null?' · أفضل نتيجة '+M37UI.pct(p.examBest[m.id]):'';
    return '<article class="site-quiz-row"><a class="card" href="'+module+'">'+heading+'<div class="desc">'+M37UI.questions(qs)+' · أكملت '+ar(done)+' من '+M37UI.groups(nSets)+best+'</div></a>'+
      '<div class="site-quiz-links"><a class="btn ghost" href="#/matlab/practice/'+m.id+'">مجموعات التدريب</a>'+
      (done&&next>=0?'<a class="btn ghost" href="#/matlab/practice/'+m.id+'/'+next+'">استأنف المجموعة '+ar(next+1)+'</a>':'')+
      (qs>=50?'<a class="btn ghost" href="#/matlab/exam/'+m.id+'">اختبار الوحدة</a>':'')+'</div></article>';
  }).join('');
  var l7=matlabLectureLock(7);
  function examEntry(href,label,ghost){
    if(!l7)return '<a class="btn'+(ghost?' ghost':'')+'" href="'+href+'">'+label+'</a>';
    return '<button class="btn m37-locked site-lock" type="button" disabled aria-disabled="true">'+label+' · غير متاح</button>';
  }
  return '<div class="site-quiz-entry" dir="rtl" lang="ar"><nav class="back matlab-quiz-back"><a href="#/matlab">لوحة المقرر</a></nav>'+
    M37UI.hero('مركز الاختبارات','MATLAB','','في كل وحدة مجموعات تدريب من ١٠ أسئلة مع شرح بعد كل إجابة، واختبار موقّت من ٥٠ سؤال مع المراجعة بعد التسليم.')+
    '<section class="matlab-quiz-actions"><h2>اختبارات وتدريبات المقرر</h2><div class="site-quiz-links">'+examEntry('#/matlab/mock','الاختبار الشامل (٥٠ سؤال)')+' '+
    examEntry('#/matlab/block-names','تدريب أسماء البلوكات',true)+'</div>'+
    (l7?'<p class="note">الاختبار الشامل وتدريب أسماء البلوكات بيفتحوا مع المحاضرة ٧. '+l7.note+'.</p>':'')+'</section><div class="grid">'+rows+'</div></div>';
}

/* ---------- practice ---------- */
function practiceHomeView(m){
  var p = prog();
  var nSets = Math.ceil(qCount(m)/10);
  var cards = [];
  for (var s = 0; s < nSets; s++){
    var sc = practiceScore(p, m.id + '-' + s);
    var done = practiceDone(p, m.id + '-' + s);
    cards.push('<a class="card" href="#/matlab/practice/' + m.id + '/' + s + '"><h3>المجموعة ' + M37UI.digits(s+1) + '</h3>' + (m.setTitles ? '<div class="desc"><strong>' + esc(m.setTitles[s]) + '</strong></div>' : '') +
      '<div class="desc">١٠ أسئلة · شرح بعد الإجابة' + (sc ? ' · أفضل نتيجة ' + M37UI.ratio(sc.score,sc.total) : (done ? ' · ✓ اكتملت' : '')) + '</div></a>');
  }
  var sets = cards.join('');
  return '<nav class="back"><a href="#/matlab/module/' + m.id + '">الوحدة ' + M37UI.digits(m.id) + '</a></nav>' +
    '<section dir="rtl" lang="ar"><h2>مجموعات التدريب · الوحدة ' + M37UI.digits(m.id) + '</h2><div class="grid">' + sets + '</div></section>';
}
function runPractice(m, setIdx){
  var qs = m.questions.slice(setIdx*10, setIdx*10+10);
  if (qs.length < 10){
    return '<nav class="back"><a href="#/matlab/practice/' + m.id + '">مجموعات التدريب</a></nav>' +
      '<section dir="rtl" lang="ar"><h2>المجموعة ' + M37UI.digits(setIdx+1) + '</h2><div class="q-banner">المجموعة بتفتح بعد اكتمال بنك الوحدة.</div></section>';
  }
  return '<nav class="back"><a href="#/matlab/practice/' + m.id + '">مجموعات التدريب</a></nav>' +
    '<section' + (m.setTitles ? ' class="m5-practice"' : '') + '><h2 dir="rtl" lang="ar">الوحدة ' + m.id + ' · التدريب ' + M37UI.digits(setIdx+1) + '</h2>' + (m.setTitles ? '<p>' + esc(m.setTitles[setIdx]) + '</p>' : '') +
    '<div class="q-progress" id="q-progress" dir="rtl" lang="ar"></div><div class="p-bar" style="margin-bottom:16px"><div id="q-bar"></div></div>' +
    '<div id="q-body"></div></section>';
}
function practiceEngine(m, setIdx){
  var qs = m.questions.slice(setIdx*10, setIdx*10+10);
  if (qs.length < 10) return;
  var nSets = Math.ceil(qCount(m)/10);
  var next = setIdx + 1 < nSets ? {href:'#/matlab/practice/' + m.id + '/' + (setIdx+1), label:'المجموعة التالية'}
    : (qCount(m) >= 50 ? {href:'#/matlab/exam/' + m.id, label:'اختبار الوحدة ' + M37UI.digits(m.id)} : null);
  runQuestionList(qs, function(score, wrong){
    var p = prog();
    var key = m.id + '-' + setIdx;
    var prev = practiceScore(p, key);
    p.practice[key] = {done: true, score: (prev && prev.score > score) ? prev.score : score, total: qs.length};
    saveProg(p);
  }, {back: '#/matlab/practice/' + m.id, backLabel: 'الرجوع للمجموعات', mid: m.id, fullReview: !!m.setTitles, next: next});
}
/* Shared practice runner with option shuffle, marks, and redo-wrong. */
function runQuestionList(origQs, onFinish, ctx){
  var qs = shuffle(origQs), firstRun = qs;
  var i = 0, score = 0, answered = false, wrong = [], picks = [];
  var body = document.getElementById('q-body'), prog = document.getElementById('q-progress'), bar = document.getElementById('q-bar');
  function render(focusQuestion){
    answered = false;
    var q = qs[i];
    prog.textContent = 'السؤال ' + M37UI.digits(i+1) + ' من ' + M37UI.digits(qs.length);
    bar.style.width = (i / qs.length * 100) + '%';
    var order = shuffle(q.options.map(function(_, j){ return j; }));
    var h = '<div class="cat-tag">' + esc(MATLAB_CATS_AR[q.cat] || q.cat) + '</div><div class="q-question"' + (ctx.fullReview ? ' tabindex="-1"' : '') + '>' + fmtInline(q.q) + '</div>';
    if (q.diagram) h += q.diagram;
    if (q.code) h += '<div class="code">' + esc(q.code) + '</div>';
    if (q.typed) h += '<form class="matlab-type-form">' + matlabTypedField(i) + '<button class="btn" type="submit">تحقّق</button></form>';
    else h += '<div id="opts">' + order.map(function(orig){
      return '<button class="q-opt" type="button" data-orig="' + orig + '">' + fmtInline(q.options[orig]) + '</button>';
    }).join('') + '</div>';
    h += '<div class="ar ar-box" id="ar-q" dir="rtl" lang="ar"></div><div id="q-foot"></div>';
    body.innerHTML = h;
    enhanceCodeBlocks();
    body.querySelectorAll('.q-opt').forEach(function(b){
      b.addEventListener('click', function(){ pick(parseInt(b.getAttribute('data-orig'), 10)); });
    });
    if (q.typed) body.querySelector('form').addEventListener('submit',function(e){
      e.preventDefault(); var input = e.currentTarget.querySelector('input');
      if (input.value.trim()) pick(input.value.trim()); else input.focus();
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
    var q = qs[i], ok = matlabIsCorrect(q, origIdx);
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
    if (q.typed){
      body.querySelectorAll('form input, form button').forEach(function(el){el.disabled = true;});
      var model = document.createElement('p'); model.className = 'matlab-type-result'; model.setAttribute('role','status');
      model.textContent = (ok ? '✓ ' : '✗ ') + q.model; model.lang = 'en'; model.dir = 'ltr'; foot.appendChild(model);
    }
    var nb = document.createElement('button');
    nb.className = 'btn'; nb.style.marginTop = '10px';
    nb.textContent = (i + 1 < qs.length) ? 'السؤال التالي' : 'إنهاء التدريب';
    nb.addEventListener('click', function(){ if (i + 1 < qs.length){ i++; render(true); } else finish(); });
    foot.appendChild(nb);
  }
  function finish(){
    bar.style.width = '100%';
    if (qs === firstRun) onFinish(score, wrong);
    var acts = [];
    if (ctx.next) acts.push({href: ctx.next.href, label: ctx.next.label});
    if (wrong.length) acts.push({label: 'أعِد الأسئلة التي أخطأت فيها (' + M37UI.digits(wrong.length) + ')', ghost: true, attrs: 'id="redo-wrong"'});
    if (ctx.fullReview) acts.push({label: 'راجع الإجابات', ghost: true, attrs: 'id="jump-to-set-review"'});
    acts.push({href: ctx.back, label: ctx.backLabel, link: true});
    acts.push({href: '#/matlab/module/' + ctx.mid, label: 'صفحة الوحدة', link: true});
    var h = '<div class="q-result"><div class="q-score">' + M37UI.ratio(score,qs.length) + '</div>' +
      '<p>' + M37UI.pct(Math.round(score / qs.length * 100)) + '</p>' + M37UI.resultActions(acts) + '</div>';
    if (ctx.fullReview) {
      prog.textContent = 'اكتمل التدريب';
      h += '<h3 dir="rtl" lang="ar" style="text-align:right">مراجعة إجاباتك</h3><div class="q-review" id="set-review" tabindex="-1">' + qs.map(function(q, j){
        var picked = picks[j], ok = matlabIsCorrect(q, picked);
        return '<div class="item"><strong style="color:var(--' + (ok ? 'ok' : 'bad') + ')">' + (ok ? '✓ صحيح' : '✗ غلط') + '</strong> · <strong>' + M37UI.digits(j+1) + '. ' + fmtInline(q.q) + '</strong>' +
          (q.diagram || '') + (q.code ? '<div class="code">' + esc(q.code) + '</div>' : '') +
          '<div>إجابتك: ' + (q.typed ? '<bdi>' + esc(picked) + '</bdi>' : fmtInline(q.options[picked])) + '</div>' +
          (ok ? '' : '<div>الصحيح: ' + (q.typed ? '<bdi>' + esc(q.model) + '</bdi>' : fmtInline(q.options[q.answer])) + '</div>') +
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

/* Block icon recall and grouped course mock. Icons are original study drawings. */
function matlabIcon(mark, detail, hasIn, hasOut){
  return '<svg class="matlab-block-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 76" role="img" aria-label="' + esc(detail) + '">' +
    '<path d="' + (hasIn ? 'M4 38H39 ' : '') + (hasOut ? 'M137 38H172' : '') + '" fill="none" stroke="#26241f" stroke-width="2"/>' +
    '<rect x="39" y="8" width="98" height="60" rx="2" fill="#fffefa" stroke="#26241f" stroke-width="2"/>' + mark + '</svg>';
}
function matlabIconText(body, y, size){return '<text x="88" y="' + y + '" text-anchor="middle" fill="#26241f" font-size="' + size + '">' + body + '</text>';}
function matlabIconPath(d){ return '<path d="' + d + '" fill="none" stroke="#26241f" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'; }
function matlabBlockBank(){
  var m = [
    ['Integrator',['integrator','continuous integrator'],matlabIconText('1/s',46,24),'A block with one input, one output, and the mark 1 over s.',true,true,'1/s بيمثّل التكامل في مجال لابلاس مع شرط ابتدائي صفري.'],
    ['Derivative',['derivative','continuous derivative'],matlabIconText('du/dt',45,21),'A block with one input, one output, and the mark d u over d t.',true,true,'العلامة du/dt معناها مشتقة الدخل بالنسبة للزمن.'],
    ['State-Space',['state space','state-space'],matlabIconText('ẋ = Ax + Bu',32,13)+matlabIconText('y = Cx + Du',53,13),'Two equations: x dot equals A x plus B u, and y equals C x plus D u.',true,true,'الأيقونة بتعرض معادلة الحالة ومعادلة الخرج.'],
    ['Transfer Fcn',['transfer fcn','transfer function'],matlabIconText('num(s)',32,16)+matlabIconPath('M58 39H118')+matlabIconText('den(s)',56,16),'The numerator polynomial in s is drawn above the denominator polynomial in s.',true,true,'البلوك بيمثّل نسبة كثيرة حدود البسط إلى كثيرة حدود المقام.'],
    ['Sum',['sum','add'],matlabIconPath('M54 27H68 M61 20V34 M54 50H68 M81 38H114'), 'Two ports marked plus and minus feed a single output.',false,true,'إشارات المنافذ بتحدّد الجمع والطرح.'],
    ['Product',['product','multiply'],matlabIconText('×',48,31),'A rectangular block marked with a multiplication cross, with inputs and one output.',true,true,'علامة الضرب بتحدّد البلوك البجمع المدخلات بالضرب، ما بالجمع.'],
    ['Sine Wave',['sine wave','sinewave'],matlabIconPath('M53 39C66 13 75 13 88 39S110 65 123 39'),'A continuous smooth wave with one crest and trough and no input port.',false,true,'المنحنى الناعم الدوري هنا بيرمز لمصدر الموجة الجيبية.'],
    ['Step',['step'],matlabIconPath('M54 52H88V25H122'),'An output icon with a low flat line, one vertical jump, and a high flat line.',false,true,'خط ثابت وبعدو قفزة واحدة ثم مستوى ثابت جديد.'],
    ['Scope',['scope'], '<rect x="57" y="19" width="62" height="37" rx="5" fill="none" stroke="#26241f" stroke-width="2"/>','There is an input but no output; the icon is a blank rounded oscilloscope screen.',true,false,'الأيقونة الشبيهة بالشاشة بتمثّل عرض شكل الإشارة عبر الزمن.'],
    ['Constant',['constant'],matlabIconText('5',47,27),'A source with no input and the fixed number 5 at the center.',false,true,'الرقم الثابت جوه الأيقونة بيشير لقيمة الخرج الثابتة.']
  ];
  return m.map(function(row){
    var icon = matlabIcon(row[2],row[3],row[4],row[5]);
    if (row[0] === 'Sum') icon = icon.replace('<path d="M137', '<path d="M4 27H39 M4 50H39" stroke="#26241f" stroke-width="2"/><path d="M137');
    if (row[0] === 'Product') icon = icon.replace('M4 38H39','M4 27H39 M4 50H39');
    return {q:'Type the Simulink block name shown by this icon.', typed:row[1], model:row[0], options:[], diagram:icon, cat:'block', mockPart:'block', ar:row[6]};
  });
}
function matlabMock(){
  /* All questions stay in three fixed sections; within each, order is shuffled. */
  var tf = MODULES[6].questions.filter(function(q){return q.cat === 'tf';});
  var lists = [[42,63,98],[23,37,73],[24,66,89],[27,63,71],[12,65,83],[37,44,93],[8,9,10,17,18,19,30,39,49,64,79,89]];
  var mcq = lists.flatMap(function(rows, i){return rows.map(function(pos){return MODULES[i].questions[pos-1];});});
  function tag(q,k){return Object.assign({},q,{mockPart:k});}
  var questions = tf.map(function(q){return tag(q,'tf');}).concat(matlabBlockBank(),mcq.map(function(q){return tag(q,'mcq');}));
  if (tf.length !== 10 || mcq.length !== 30 || mcq.some(function(q){return q.options.length !== 4;})) return null;
  return {id:'mock', mock:true, examRevision:'course-mock-v1', questions:questions};
}
var MATLAB_MOCK_PARTS = {tf:'True or False', block:'Name the Block', mcq:'Multiple Choice'};
function matlabIsCorrect(q, value){
  // Accept one optional standalone 'block' suffix, then compare the full name.
  function normalize(s){return s.toLowerCase().trim().replace(/\s+block$/,'').replace(/[\s_-]+/g,'');}
  return q.typed ? typeof value === 'string' && q.typed.some(function(a){return normalize(a) === normalize(value);}) : value === q.answer;
}
function matlabTypedField(i){
  return '<label class="matlab-type-label">Block name<input class="matlab-type-input" type="text" name="eq' + i + '" dir="ltr" maxlength="64" autocomplete="off" autocapitalize="off" spellcheck="false"></label>';
}
function matlabBlockPracticeView(){
  return '<nav class="back"><a href="#/matlab/module/7">المحاضرة ٧</a> · <a href="#/matlab/quiz">مركز الاختبارات</a></nav>' +
    '<section><h2 dir="rtl" lang="ar">كتابة أسماء بلوكات Simulink · محاضرة ٧</h2><p dir="rtl" lang="ar">اكتب اسم كل بلوك بالإنجليزي من غير اختيارات. بعد كل إجابة بتشوف الاسم والشرح.</p>' +
    '<div id="q-progress" class="q-progress" dir="rtl"></div><div class="p-bar" style="margin-bottom:16px"><div id="q-bar"></div></div><div id="q-body"></div></section>';
}
function matlabBlockPracticeEngine(){
  runQuestionList(matlabBlockBank(),function(){},{back:'#/matlab/quiz', backLabel:'مركز الاختبارات', mid:7, fullReview:true});
}

/* ---------- full module exam ---------- */
function matlabTimedSettings(m){
  return {
    key:'matlab:'+m.id, size:50, minutes:EXAM_MINUTES,
    title:m.mock?'اختبار شامل · MATLAB وSimulink':'اختبار الوحدة '+M37TimedExam.ar(m.id),
    back:m.mock?'#/matlab/quiz':'#/matlab/module/'+m.id,
    backLabel:m.mock?'مركز الاختبارات':'صفحة الوحدة '+M37TimedExam.ar(m.id),
    extra:m.mock?'١٠ صح وخطأ، ١٠ كتابة اسم بلوك، و٣٠ اختيار من متعدد. اكتب أسماء البلوكات بالإنجليزي.':'',
    load:function(){return prog().examAttempt[m.id];},
    valid:function(a){return (a.revision||null)===matlabExamRevision(m)&&M37TimedExam.validDraw(a,m.questions.length,50,function(i){return m.questions[i].options.length;});},
    create:function(){return newAttempt(m);},
    save:function(a){var p=prog();p.examAttempt[m.id]=a;return saveProg(p);},
    finish:function(pct){var p=prog();if(p.examBest[m.id]==null||pct>p.examBest[m.id])p.examBest[m.id]=pct;delete p.examAttempt[m.id];return saveProg(p);},
    item:function(i){var q=m.questions[i];return {...q,explanation:q.ar};},
    correct:matlabIsCorrect,text:fmtInline,
    subtitle:function(q){return m.mock?'<p class="cat-tag" dir="ltr" lang="en">'+esc(MATLAB_MOCK_PARTS[q.mockPart]||'')+'</p>':'';},
    category:function(q){return m.mock?q.mockPart:q.cat;},
    reportTitle:'النتيجة حسب نوع السؤال',
    categoryName:function(k){return (m.mock?MATLAB_MOCK_PARTS[k]:MATLAB_CATS_AR[k])||k;},
    categoryOrder:function(keys){return keys;}
  };
}
function examView(m){
  if(qCount(m)<50)return '<nav class="back"><a href="#/matlab/module/'+m.id+'">الوحدة '+m.id+'</a></nav><section dir="rtl" lang="ar"><h2>اختبار الوحدة '+m.id+'</h2><div class="q-banner">الاختبار بيفتح بعد توفر 50 سؤال. بنك الوحدة الآن: '+qCount(m)+'/50.</div></section>';
  return M37TimedExam.shell(matlabTimedSettings(m));
}
function examEngine(m){if(qCount(m)>=50)M37TimedExam.mount(matlabTimedSettings(m));}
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
  if (m.mock) return Object.keys(MATLAB_MOCK_PARTS).flatMap(function(k){
    return shuffle(m.questions.map(function(q,i){return q.mockPart===k ? i : -1;}).filter(function(i){return i>=0;}));
  });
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
