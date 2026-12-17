/* Heat and Mass Transfer II subject: module and lesson list, plus its own views (lesson page, practice page, full quiz), drawn through render(parts).
   Content lives in data/subjects/heat-mass-transfer/module<n>.js, each file setting window.M37_HMT2_CONTENT[n]. A module with no content file shows "coming soon". */
window.M37_SUBJECT_HEAT_MASS_TRANSFER = (function(){
  var MODS = [
    {id:1, title:"Boiling and Condensation", lecture:"Lecture 1",
     desc:"Evaporation versus boiling, the pool boiling curve and its regimes, boiling and condensation heat transfer correlations, flow boiling, and film and dropwise condensation.",
     ar:"الفرق بين التبخر والغليان، منحنى الغليان وأنماطه، علاقات انتقال الحرارة في الغليان والتكثيف، الغليان الجبري، والتكثيف الفيلمي والقطري.",
     arTitle:"الغليان والتكثيف",
     guide:"lecture-1.html",
     lessons:[{en:"Boiling versus Evaporation, and Classification of Boiling",ar:"الفرق بين التبخر والغليان، وتصنيف الغليان",cv:"تعريف الغليان والتبخر، الغليان الحر والجبري، والغليان تحت-المبرد والمشبع."},{en:"The Pool Boiling Curve and Its Regimes",ar:"منحنى الغليان الحر وأنماطه",cv:"الحمل الطبيعي، الغليان النووي، الانتقالي والفيلمي، وظاهرة الحرق."},{en:"Pool Boiling Heat Transfer Correlations",ar:"علاقات انتقال الحرارة في الغليان الحر",cv:"علاقة روزينو، الفيض الحرج، أقل فيض حراري، الغليان الفيلمي، وتحسين الأداء."},{en:"Flow Boiling",ar:"الغليان الجبري",cv:"الغليان الجبري الخارجي والداخلي، وأنماط الجريان ثنائي الطور داخل الأنابيب."},{en:"Film Condensation on a Vertical Plate",ar:"التكثيف الفيلمي على صفيحة رأسية",cv:"تحليل نسلت، رقم رينولدز للتكثيف، وعلاقات الأنماط الثلاثة."},{en:"Condensation on Other Geometries and Dropwise Condensation",ar:"التكثيف على الأشكال الأخرى والتكثيف بالقطرات",cv:"الصفيحة المائلة، الأنابيب الأفقية وحزم الأنابيب، والتكثيف بالقطرات."}]},
    {id:2, title:"Heat Exchangers", lecture:"Lecture 2",
     desc:"Classification of heat exchangers and their types, the overall heat transfer coefficient and fouling, and design calculation methodology.",
     ar:"تصنيف المبادلات الحرارية وأنواعها، معامل انتقال الحرارة الكلي والتلوث، ومنهجية حسابات التصميم.",
     arTitle:"المبادلات الحرارية",
     guide:"lecture-2.html", lessons:[]},
    {id:3, title:"Mass Transfer", lecture:"Lecture 3", arTitle:"انتقال الكتلة",
     // Lecture 3 PDF: pp. 2–9, 10–14, 15–18.
     lessons:[{en:"Mass Transfer and Examples",ar:"انتقال الكتلة وأمثلته"},{en:"Analogy Between Heat and Mass Transfer",ar:"التشابه بين انتقال الحرارة والكتلة"},{en:"Diffusion Mass Transfer and Mixture Composition",ar:"الانتشار وتركيب الخليط"}]},
    {id:4, title:"Convection Mass Transfer", lecture:"Lecture 4", arTitle:"انتقال الكتلة بالحمل",
     // Lecture 4 PDF: pp. 5–11, 12–15, 16–22, 23–30, 31–63.
     lessons:[{en:"Velocity, Thermal and Concentration Boundary Layers",ar:"طبقات الحدود: السرعة والحرارة والتركيز"},{en:"Physical Significance of the Dimensionless Parameters",ar:"المعنى الفيزيائي للأعداد اللابُعدية"},{en:"The Heat and Mass Transfer Analogy",ar:"التشابه بين انتقال الحرارة والكتلة"},{en:"Evaporative Cooling",ar:"التبريد التبخيري"},{en:"Mass Convection Relations",ar:"علاقات انتقال الكتلة بالحمل"}]}
  ];
  /* Module contract: verify outline headings in source order, including diagrams. A content file owns exp/quiz/extra and optional extension per lesson; practice questions carry concept/calculation kind tags. Bump the timed blueprint revision if its stable IDs or draw rules change. Keep existing progress keys, indexes, legacy scores and route URLs. */
  var LESSON_INDEX = ['Boiling vs. Evaporation','The Pool Boiling Curve','Pool Boiling Correlations','Flow Boiling','Vertical Plate Film Condensation','Other Geometries and Dropwise Condensation'];
  var LESSON_INDEX_AR = ['الغليان والتبخر','منحنى الغليان الحر','علاقات الغليان الحر','الغليان الجبري','التكثيف الفيلمي على صفيحة رأسية','أشكال أخرى والتكثيف بالقطرات'];
  var ROOT = '#/heat-mass-transfer';
  function moduleHref(m){ return ROOT + '/module/' + m.id; }
  function lessonHref(m, i){ return moduleHref(m) + '/lesson/' + (i + 1); }
  function arNum(n){ return String(n).replace(/\d/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function focusRoute(id){
    var hash = location.hash;
    requestAnimationFrame(function(){
      if (location.hash !== hash) return;
      if (!id){ window.scrollTo({top:0, behavior:'instant'}); return; }
      var el = document.getElementById(id);
      if (el) focusBelowHeader(el);
    });
  }
  var LEGACY_REV = 'lecture1-rewrite-1';
  var labels = {concept:'أسئلة الفهم', calculation:'المسائل الحسابية', quiz:'Original guided set', extra:'Original further guided set'};
  function countText(n){ return n + (n === 1 ? ' question' : ' questions'); }
  var SOON = '<span class="badge wait hmt2-status">قريباً</span>';
  var PKEY = 'm37:hmt2:progress';
  var PARTS = ['read', 'quiz', 'extra'];
  function loadP(){ try{ return JSON.parse(localStorage.getItem(PKEY)) || {}; }catch(e){ return {}; } }
  function saveP(p){ try{ localStorage.setItem(PKEY, JSON.stringify(p)); }catch(e){} }
  function hasContent(m){ return !!(window.M37_HMT2_CONTENT && window.M37_HMT2_CONTENT[m.id]); }
  function isDone(p, m, i, part){ return !!p[m.id + '-' + i + '-' + part]; }
  var AKEY = 'm37:hmt2:attempt';
  function blueprint(m){ return (window.M37_HMT2_BLUEPRINT || {})[m.id]; }
  function revision(m){ var b = blueprint(m); return b ? b.revision : 'unversioned'; }
  function currentKey(m, key){ return key + ':' + (/(?:quiz|extra)$/.test(key) ? LEGACY_REV : revision(m)); }
  function previousTimed(m, p){
    var old = [p['E' + m.id], p['E' + m.id + ':' + LEGACY_REV]].filter(function(x){ return x != null; });
    return old.length ? Math.max.apply(null, old) : null;
  }
  function setQuestions(c, part){
    if (!c) return [];
    if (part === 'quiz' || part === 'extra') return c[part];
    if (part !== 'concept' && part !== 'calculation') return [];
    return c.quiz.concat(c.extra, c.extension || []).filter(function(q){ return q.kind === part; });
  }
  function sections(m, i){
    var c = cont(m, i);
    return ['read'].concat(['concept','calculation'].filter(function(p){ return setQuestions(c, p).length; }));
  }
  function figure(q){
    var svg = q.figure && (window.M37_HMT2_FIGURES || {})[q.figure];
    return svg ? '<figure class="hmt2-figure" style="margin:12px 0;background:#fff;border:1px solid #b8c7cf;border-radius:6px"><div style="width:100%;line-height:0">' + svg + '</div><figcaption style="font-size:.82rem;padding:6px;color:#263645">Illustrative chart for this question</figcaption></figure>' : '';
  }
  function lessonBadge(m, p, i){
    var parts = sections(m, i), n = parts.filter(function(k){ return isDone(p, m, i, k); }).length;
    return {ok: n===parts.length, text: n + '/' + parts.length};
  }
  function scoreBadge(m, key, p){
    var newer = p[currentKey(m, key)], old = p[key], picked = newer || old;
    return picked ? '<span class="badge ready">' + (newer ? 'Best ' : 'Earlier bank: ') + picked.score + '/' + picked.total + '</span>' : '';
  }
  function modulePct(m, p){
    if (m.guide && m.id === 2){
      // Keep existing course progress and separately read the active guide's 21 activities.
      var earlier = Object.keys(p).filter(function(key){return /^2-[0-5]-read$/.test(key) && p[key];}).length / 6;
      var ids = ['storage','contact','fins','ports','local','mixed','shell','wall','ua','limiting','foul','temperature','ends','cmin','method','select','recovery'];
      var count = 0;
      try {
        var guide = JSON.parse(localStorage.getItem('m37:hmt2:lecture2:continuous:v1')) || {};
        count = ids.filter(function(id){return guide.checks && guide.checks[id];}).length +
          ['wall','balance','lmtd','ntu'].filter(function(id){return guide.problems && guide.problems[id];}).length;
      }catch(e){}
      return Math.round(Math.max(earlier, count / 21) * 100);
    }
    if (!hasContent(m)) return 0;
    var total = blueprint(m) ? 1 : 0, done = 0, older = 0, prior = previousTimed(m, p) || 0;
    m.lessons.forEach(function(l, i){
      var parts = sections(m, i); total += parts.length;
      parts.forEach(function(k){ if (isDone(p, m, i, k)) done++; });
      PARTS.forEach(function(k){ if (isDone(p, m, i, k)) older++; });
    });
    if (!blueprint(m)) return total ? Math.round(done / total * 100) : 0;
    done += Math.max(0, Math.min(100, p[currentKey(m, 'E' + m.id)] || 0)) / 100;
    older += Math.max(0, Math.min(100, prior)) / 100;
    return Math.max(Math.round(done / total * 100), Math.round(older / (m.lessons.length * PARTS.length + 1) * 100));
  }
  /* every module counts: a module with no content is 0%, so the course reaches 100% only when all are done */
  function overallPct(p){
    return Math.round(MODS.reduce(function(a, m){ return a + modulePct(m, p); }, 0) / MODS.length);
  }
  function shuf(arr){
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function norm(x){
    return x.tf ? {id: x.id, q: x.q, o: ['True', 'False'], a: x.a ? 0 : 1, w: x.w, tf: true}
                : {id: x.id, q: x.q, o: x.o, a: x.a, w: x.w, figure: x.figure, kind: x.kind};
  }
  function pool(m){
    var out = [];
    (window.M37_HMT2_CONTENT[m.id] || []).forEach(function(L, i){
      L.quiz.concat(L.extra, L.extension || []).forEach(function(x){ var n = norm(x); n.lesson = i; out.push(n); });
    });
    return out;
  }
  function doneBtn(m, i, part, label){
    var p = loadP();
    if (isDone(p, m, i, part)) return '<p class="note done-note" style="margin-top:10px">✓ Done.</p>';
    return '<button class="btn ghost hmt2-done" type="button" data-k="' + m.id + '-' + i + '-' + part + '" style="margin-top:10px">' + label + '</button>';
  }
  function refreshUI(mid){
    var m = byId(mid), p = loadP(), bar = document.getElementById('hmt2-modbar');
    if (!m) return;
    if (bar){ var pc = modulePct(m, p); bar.firstChild.style.width = pc + '%'; document.getElementById('hmt2-modpct').textContent = pc + '%'; }
    document.querySelectorAll('[data-lb]').forEach(function(el){
      var i = parseInt(el.getAttribute('data-lb'), 10);
      var badge = lessonBadge(m, p, i);
      el.textContent = (badge.ok ? '✓ ' : '') + badge.text;
      el.className = 'badge ' + (badge.ok ? 'ready' : 'wait');
    });
  }
  function expl(q){ return '<div class="ar hmt2-explanation" dir="rtl" lang="ar">' + q.w + '</div>'; }
  function revItem(q, yours, pos){
    var ok = yours === q.a;
    var opts = q.o.map(function(o, j){
      var mark = j === q.a ? ' <strong style="color:var(--ok)">✓ correct</strong>' : (j === yours ? ' <strong style="color:var(--bad)">✗ your answer</strong>' : '');
      return '<div style="margin-inline-start:14px">' + esc(o) + mark + '</div>';
    }).join('');
    return '<div class="item"><strong>' + (ok ? '✓' : '✗') + ' ' + (pos + 1) + '. ' + esc(q.q) + '</strong>' + figure(q) + opts +
      (yours == null ? '<div style="margin-inline-start:14px;color:var(--warn)">— not answered</div>' : '') +
      expl(q) + '</div>';
  }
  /* ----- lesson practice: worked reasoning immediately after a committed answer ----- */
  function runIntro(m, i, part){
    var c = cont(m, i), n = setQuestions(c, part).length, p = loadP(), key = 'S' + m.id + '-' + i + '-' + part;
    return '<div class="hmt2-run" data-m="' + m.id + '" data-l="' + i + '" data-part="' + part + '">' +
      '<p class="note">' + countText(n) + ' · four options each · untimed · worked solution after each answer' + (part === 'calculation' ? ' · have your lecture formulas and a calculator ready' : '') + ' ' + scoreBadge(m, key, p) + '</p>' +
      '<button class="btn hmt2-start" type="button">' + (p[currentKey(m, key)] ? 'Practice again' : 'Start') + '</button></div>';
  }
  function focusBelowHeader(el){
    var header = document.getElementById('site-head');
    el.tabIndex = -1;
    el.style.scrollMarginTop = ((header ? header.offsetHeight : 0) + 10) + 'px';
    el.focus({preventScroll:true}); el.scrollIntoView({block:'start', behavior:'instant'});
  }
  function runQuestion(box, st){
    var q = st.qs[st.i];
    var order = q.tf ? [0, 1] : shuf(q.o.map(function(_, j){ return j; }));
    st.answered = false;
    box.innerHTML = '<div class="q-progress">Question ' + (st.i + 1) + ' of ' + st.qs.length + '</div>' +
      '<div class="p-bar" style="margin-bottom:12px"><div style="width:' + (st.i / st.qs.length * 100) + '%"></div></div>' +
      (q.tf ? '<div class="cat-tag">True or False</div>' : '') +
      '<div class="q-question" style="font-size:1rem">' + esc(q.q) + '</div>' + figure(q) + '<div class="hmt2-opts">' +
      order.map(function(j){ return '<button class="q-opt" type="button" data-orig="' + j + '">' + esc(q.o[j]) + '</button>'; }).join('') +
      '</div><div class="hmt2-foot"></div>';
    focusBelowHeader(box.querySelector('.q-progress'));
  }
  function runFinish(box, st){
    var m = byId(st.m), key = st.m + '-' + st.l + '-' + st.part, p = loadP(), sk = currentKey(m, 'S' + key), prev = p[sk];
    if (!st.retry && (!prev || st.score > prev.score)) p[sk] = {score: st.score, total: st.qs.length};
    p[key] = true; saveP(p);
    box.innerHTML = '<div class="q-result"><div class="q-score">' + st.score + ' / ' + st.qs.length + '</div><p>' + Math.round(st.score / st.qs.length * 100) + '%</p><div style="margin-top:10px">' +
      (st.wrong.length ? '<button class="btn hmt2-redo" type="button">Redo the ' + st.wrong.length + ' you missed</button> ' : '') +
      '<button class="btn ghost hmt2-start" type="button">Start over</button></div></div>' +
      '<h3 style="text-align:left;margin-top:14px">Review</h3><div class="q-review">' + (st.log || []).map(function(e, n){ return revItem(e.q, e.pick, n); }).join('') + '</div>';
    refreshUI(st.m); focusBelowHeader(box.querySelector('.q-result'));
  }
  var runs = new WeakMap();
  /* ----- full timed module quiz ----- */
  var fqTimer = null;
  function getAttempts(){ try{ return JSON.parse(localStorage.getItem(AKEY)) || {}; }catch(e){ return {}; } }
  function putAttempt(mid, a){ var all = getAttempts(); if (a) all[mid] = a; else delete all[mid]; try{ localStorage.setItem(AKEY, JSON.stringify(all)); }catch(e){} }
  function examBank(m){
    var b = blueprint(m), list, byId = Object.create(null), seen = Object.create(null);
    if (!b || !b.groups.length || !hasContent(m)) return null;
    list = pool(m);
    if (!list.every(function(q){ if (!q.id || byId[q.id]) return false; byId[q.id] = q; return true; })) return null;
    if (!b.groups.every(function(group){ return group.length && group.every(function(id){
      if (!byId[id] || seen[id]) return false; seen[id] = true; return true;
    }); })) return null;
    return {meta: b, byId: byId};
  }
  function newAttempt(bank){
    var order = shuf(bank.meta.groups.map(function(group){ return shuf(group)[0]; })), optOrder = {};
    order.forEach(function(id){ var q = bank.byId[id]; optOrder[id] = q.tf ? [0, 1] : shuf(q.o.map(function(_, j){ return j; })); });
    return {revision: bank.meta.revision, order: order, optOrder: optOrder, answers: {}, flags: {}, endsAt: Date.now() + bank.meta.minutes * 60000};
  }
  function validAttempt(bank, a){
    if (!bank || !a || a.revision !== bank.meta.revision || !Array.isArray(a.order) || !a.optOrder || !a.answers || !a.flags || !Number.isFinite(a.endsAt)) return false;
    if (a.order.length !== bank.meta.groups.length || new Set(a.order).size !== a.order.length) return false;
    if (!bank.meta.groups.every(function(group){ return group.filter(function(id){ return a.order.indexOf(id) !== -1; }).length === 1; })) return false;
    return a.order.every(function(id, pos){
      var q = bank.byId[id], o = a.optOrder[id], pick = a.answers[pos];
      return q && Array.isArray(o) && o.length === q.o.length && new Set(o).size === o.length && o.every(function(i){ return Number.isInteger(i) && i >= 0 && i < q.o.length; }) && (pick == null || o.indexOf(pick) !== -1);
    }) && Object.keys(a.answers).every(function(pos){ return /^(0|[1-9]\d*)$/.test(pos) && +pos < a.order.length; });
  }
  function sampleScope(bank){
    var kinds = {concept:0, calculation:0}, lessons = new Set(), fixed = true;
    bank.meta.groups.forEach(function(group){
      var q = bank.byId[group[0]];
      if (!group.every(function(id){ var x = bank.byId[id]; return x.lesson === q.lesson && x.kind === q.kind; }) || !(q.kind in kinds)) fixed = false;
      else { kinds[q.kind]++; lessons.add(q.lesson); }
    });
    return arNum(bank.meta.groups.length) + ' سؤالاً · ' + arNum(bank.meta.minutes) + ' دقيقة' +
      (fixed ? ' · من ' + arNum(lessons.size) + ' دروس (' + arNum(kinds.concept) + ' فهم و' + arNum(kinds.calculation) + ' حسابية)' : '');
  }
  function fqView(m){
    var back = '<nav class="back hmt2-back" dir="rtl" lang="ar"><a href="' + moduleHref(m) + (hasContent(m) ? '/sample' : '') + '">→ رجوع للمحاضرة ' + arNum(m.id) + '</a></nav>', bank = examBank(m);
    if (!bank) return back + '<section dir="rtl" lang="ar"><h2>التدريب المؤقت</h2>' + SOON + '</section>';
    return back + '<section class="fq-sec"><h2 dir="rtl" lang="ar">عيّنة تدريب مؤقتة: المحاضرة ' + arNum(m.id) + '</h2>' +
      '<div class="q-banner" dir="rtl" lang="ar"><strong>' + sampleScope(bank) + '</strong><br>هذه عيّنة من البنك وليست كل الأسئلة. جهّز الآلة الحاسبة وعلاقات المحاضرة. تقدر تراجع اختياراتك قبل التسليم. التصحيح والحلول تظهر بعد التسليم أو انتهاء الوقت.</div>' +
      '<div class="qstrip" id="qstrip" aria-label="Question navigator" style="display:none"></div><div id="fq-body"></div>' +
      '<div class="fq-bar" style="display:none"><span class="timer" id="timer"></span><span id="answered-count" style="color:var(--muted);font-size:.9rem"></span>' +
      '<button class="btn" id="fq-submit" type="button" style="margin-inline-start:auto">Submit practice</button></div></section>';
  }
  function fqInit(m){
    if (fqTimer){ clearInterval(fqTimer); fqTimer = null; }
    var body = document.getElementById('fq-body'), bank = examBank(m);
    if (!body || !bank) return;
    var attempt = getAttempts()[m.id], bar = document.querySelector('.fq-bar'), submitButton = document.getElementById('fq-submit');
    var strip = document.getElementById('qstrip'), submitted = false, countTotal = bank.meta.groups.length;
    if (!validAttempt(bank, attempt)){
      strip.style.display = 'none'; bar.style.display = 'none';
      body.innerHTML = (attempt ? '<p class="note">Your unfinished attempt is from an earlier version of this question bank and cannot continue here. Completed progress and past scores are unchanged.</p>' : '') +
        '<button type="button" class="btn" id="hmt2-exam-start">' + (attempt ? 'Start with the revised questions' : 'Start timed practice') + '</button>';
      document.getElementById('hmt2-exam-start').onclick = function(){
        putAttempt(m.id, newAttempt(bank)); fqInit(m);
      };
      return;
    }
    var expiredOnLoad = Date.now() >= attempt.endsAt;
    strip.style.display = ''; bar.style.display = '';
    function save(){ putAttempt(m.id, attempt); }
    function count(){ return Object.keys(attempt.answers).length; }
    body.innerHTML = attempt.order.map(function(qi, pos){
      var q = bank.byId[qi];
      return '<div class="fq-q" id="eq' + pos + '" style="border-top:1px solid var(--line);padding:12px 0"><fieldset><legend>' + (pos + 1) + '. ' + esc(q.q) +
        '<button class="flag-btn" type="button" data-pos="' + pos + '">⚑ review later</button></legend>' + figure(q) +
        attempt.optOrder[qi].map(function(j){ return '<label style="display:block;margin-bottom:4px;cursor:pointer"><input type="radio" name="eq' + pos + '" value="' + j + '"> ' + esc(q.o[j]) + '</label>'; }).join('') +
        '</fieldset></div>';
    }).join('');
    Object.keys(attempt.answers).forEach(function(pos){
      var inp = body.querySelector('input[name="eq' + pos + '"][value="' + attempt.answers[pos] + '"]'); if (inp) inp.checked = true;
    });
    Object.keys(attempt.flags).forEach(function(pos){
      var fb = body.querySelector('.flag-btn[data-pos="' + pos + '"]'); if (fb && attempt.flags[pos]) fb.classList.add('on');
    });
    function hdr(){ var hd = document.getElementById('site-head'); if (hd) document.documentElement.style.setProperty('--hdr', hd.offsetHeight + 'px'); }
    hdr();
    function renderStrip(){
      strip.innerHTML = attempt.order.map(function(qi, pos){
        var cls = (attempt.answers[pos] != null ? 'ans' : '') + (attempt.flags[pos] ? ' flag' : '');
        return '<button type="button" class="' + cls.trim() + '" data-pos="' + pos + '">' + (pos + 1) + '</button>';
      }).join('');
      strip.querySelectorAll('button').forEach(function(b){
        b.addEventListener('click', function(){
          var el = document.getElementById('eq' + b.getAttribute('data-pos')); if (!el) return;
          var hd = document.getElementById('site-head');
          window.scrollTo({top: Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - (hd ? hd.offsetHeight : 0) - strip.offsetHeight - 12), behavior: 'smooth'});
        });
      });
      document.getElementById('answered-count').textContent = 'Answered ' + count() + ' of ' + countTotal;
    }
    renderStrip();
    body.onchange = function(e){
      var nm = e.target.name;
      if (nm && nm.indexOf('eq') === 0){ attempt.answers[parseInt(nm.slice(2), 10)] = parseInt(e.target.value, 10); save(); renderStrip(); }
    };
    body.onclick = function(e){
      var fb = e.target.closest('.flag-btn'); if (!fb) return;
      var pos = fb.getAttribute('data-pos');
      attempt.flags[pos] = !attempt.flags[pos]; if (!attempt.flags[pos]) delete attempt.flags[pos];
      fb.classList.toggle('on'); save(); renderStrip();
    };
    var tEl = document.getElementById('timer');
    function tick(){
      if (!document.getElementById('timer')){ clearInterval(fqTimer); fqTimer = null; return; }
      var r = Math.max(0, Math.round((attempt.endsAt - Date.now()) / 1000)), mm = Math.floor(r / 60), ss = r % 60;
      tEl.textContent = '⏱ ' + mm + ':' + (ss < 10 ? '0' : '') + ss;
      if (r <= 0){ clearInterval(fqTimer); fqTimer = null; submit(true); }
    }
    if (!expiredOnLoad) { fqTimer = setInterval(tick, 1000); tick(); }
    function submit(auto){
      if (submitted) return;
      var n = count();
      if (!auto && n < countTotal && !window.confirm('You answered ' + n + ' of ' + countTotal + '. Submit anyway?')) return;
      submitted = true; if (fqTimer){ clearInterval(fqTimer); fqTimer = null; }
      var score = 0, per = {};
      attempt.order.forEach(function(qi, pos){
        var q = bank.byId[qi], ok = attempt.answers[pos] === q.a;
        if (ok) score++;
        per[q.lesson] = per[q.lesson] || {n: 0, ok: 0}; per[q.lesson].n++; if (ok) per[q.lesson].ok++;
      });
      var pct = Math.round(score / countTotal * 100), p = loadP();
      var scoreKey = currentKey(m, 'E' + m.id);
      if (p[scoreKey] == null || pct > p[scoreKey]) p[scoreKey] = pct;
      saveP(p); putAttempt(m.id, null);
      var rows = Object.keys(per).sort().map(function(i){
        return '<div class="progress-row"><span class="lbl">Lesson ' + (parseInt(i, 10) + 1) + ': ' + esc(m.lessons[i].en) + '</span><span class="p-bar"><div style="width:' + Math.round(per[i].ok / per[i].n * 100) + '%"></div></span><span class="pct">' + per[i].ok + '/' + per[i].n + '</span></div>';
      }).join('');
      var review = attempt.order.map(function(qi, pos){ return revItem(bank.byId[qi], attempt.answers[pos], pos); }).join('');
      document.querySelector('.fq-bar').style.display = 'none'; strip.style.display = 'none';
      body.innerHTML = '<div class="q-result"><div class="q-score">' + score + ' / ' + countTotal + '</div><p>' + pct + '%</p><p>' + (pct >= 80 ? 'Excellent.' : pct >= 50 ? 'Good, review below.' : 'Go back through the lessons, then retake.') + '</p></div>' +
        '<h3 style="text-align:left">Report by lesson</h3>' + rows +
        '<h3 style="text-align:left;margin-top:14px">Full review (all ' + countTotal + ')</h3><div class="q-review">' + review + '</div>' +
        '<div style="margin-top:14px"><button class="btn" id="hmt2-retake" type="button">Retake (shuffled)</button> <a class="btn ghost" lang="ar" href="' + moduleHref(m) + '/sample">صفحة المحاضرة</a></div>';
      document.getElementById('hmt2-retake').onclick = function(){ fqInit(m); };
      window.scrollTo(0, 0);
    }
    submitButton.onclick = function(){ submit(false); };
    if (expiredOnLoad) submit(true); else save();
  }
  function statusMark(ok,unlocked){
    return '<span class="hmt2-story-state" data-result="'+(ok?'correct':'retry')+'"><span aria-hidden="true">'+(ok?'✓':'✕')+'</span> '+(ok?(unlocked?'اتفتحت':'صحيح'):'راجع إجابتك')+'</span>';
  }
  function selectStoryChoice(scope,selector,selected,ok){
    scope.querySelectorAll(selector).forEach(function(btn){
      var active=btn===selected;
      btn.setAttribute('aria-pressed',String(active));
      var mark=btn.querySelector('.hmt2-story-choice-state');
      if(mark){
        mark.innerHTML=active?statusMark(ok,false):'';
        mark.hidden=!active;
        if(active) btn.dataset.result=ok?'correct':'retry'; else delete btn.dataset.result;
      }
    });
  }
  function socraticUnlock(box,ok){
    var next=box.querySelector(':scope > .hmt2-story-unlock');
    if(!next) return;
    var label=box.querySelector(':scope > .hmt2-story-lock');
    if(!ok && !next.hidden){
      next.querySelectorAll('details[open]').forEach(function(d){d.open=false;});
      next.querySelectorAll('form').forEach(function(f){f.reset();});
      next.querySelectorAll('[role=status]').forEach(function(msg){msg.textContent=''; delete msg.dataset.result;});
      next.querySelectorAll('.hmt2-story-unlock').forEach(function(el){el.hidden=true;});
      next.querySelectorAll('.hmt2-story-lock').forEach(function(el){el.hidden=false;});
    }
    next.hidden=!ok; label.hidden=ok;
  }
  document.addEventListener('input',function(e){
    var f=e.target.closest('.hmt2-story-number');
    if(!f) return;
    var msg=f.querySelector('[role=status]');
    msg.textContent=''; delete msg.dataset.result; socraticUnlock(f.parentElement,false);
  });
  document.addEventListener('submit', function(e){
    var f=e.target;
    if(!f.matches('.hmt2-story-number')) return;
    e.preventDefault();
    var str=f.querySelector('input').value.trim().replace(/[٠-٩۰-۹]/g,function(ch){return ch.charCodeAt(0)&15;}).replace(/[٫,]/g,'.');
    var valid=/^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/.test(str);
    var ok=valid && Math.abs(Number(str)-Number(f.dataset.value))<=Number(f.dataset.tol);
    var msg=f.querySelector('[role=status]');
    msg.innerHTML=statusMark(ok,false)+(ok?'': ' '+storyInline(valid?f.dataset.retry:'اكتب رقم بس. الوحدة مكتوبة جنب الخانة.'));
    msg.dataset.result=ok?'correct':'retry';
    socraticUnlock(f.parentElement,ok);
  });
  document.addEventListener('click', function(e){
    var t = e.target; if (!t || !t.closest) return;
    var b = t.closest('.hmt2-done');
    if (b){
      var p = loadP(); p[b.getAttribute('data-k')] = true; saveP(p);
      var note = document.createElement('p'); note.className = 'note done-note'; note.style.marginTop = '10px'; note.textContent = b.closest('.hmt2-teaching') ? 'تمت القراءة ✓' : '✓ Done.';
      b.replaceWith(note); refreshUI(parseInt(b.getAttribute('data-k'), 10)); return;
    }
    var diagram=t.closest('.hmt2-story-diagram-choice');
    if(diagram){
      var d=diagram.closest('.hmt2-story-diagram-check'), msg=d.querySelector('[role=status]'), ok=diagram.dataset.diagramChoice==='2';
      selectStoryChoice(d,'.hmt2-story-diagram-choice',diagram,ok);
      msg.innerHTML=statusMark(ok,false)+' '+storyInline(diagram.dataset.diagramFeedback); msg.dataset.result=ok?'correct':'retry';
      socraticUnlock(d,ok); return;
    }
    var choice = t.closest('.hmt2-story-choice');
    if (choice){
      var practice=choice.closest('.hmt2-story-practice'), teaching=cont(byId(2),0).teaching, story=practice.closest('.hmt2-socratic')?teaching.socratic:teaching.story;
      var n=Number(choice.dataset.choice);
      if(!story.practice.options[n]) return;
      var ok=n===story.practice.correct, pilot=!!practice.closest('.hmt2-socratic');
      selectStoryChoice(practice,'.hmt2-story-choice',choice,ok);
      var feedback=practice.querySelector('.hmt2-story-feedback');
      if(pilot) feedback.innerHTML=statusMark(ok,false)+' '+storyInline(story.practice.options[n][1]);
      else feedback.textContent=story.practice.options[n][1];
      feedback.dataset.result=ok?'correct':'retry';
      return;
    }
    var box = t.closest('.hmt2-run'); if (!box) return;
    var st = runs.get(box);
    if (t.closest('.hmt2-start')){
      var mm = parseInt(box.getAttribute('data-m'), 10), l = parseInt(box.getAttribute('data-l'), 10), part = box.getAttribute('data-part');
      var qs = shuf(setQuestions(cont(byId(mm), l), part).map(norm));
      st = {m: mm, l: l, part: part, qs: qs, i: 0, score: 0, wrong: [], retry: false, log: []};
      runs.set(box, st); runQuestion(box, st); return;
    }
    if (!st) return;
    if (t.closest('.hmt2-redo')){ st.qs = st.wrong.slice(); st.wrong = []; st.i = 0; st.score = 0; st.retry = true; st.log = []; runQuestion(box, st); return; }
    var opt = t.closest('.q-opt');
    if (opt && !st.answered){
      st.answered = true;
      var q = st.qs[st.i], pick = parseInt(opt.getAttribute('data-orig'), 10), ok = pick === q.a;
      st.log.push({q: q, pick: pick}); if (ok) st.score++; else st.wrong.push(q);
      box.querySelectorAll('.q-opt').forEach(function(x){
        x.disabled = true; var o = parseInt(x.getAttribute('data-orig'), 10);
        if (o === q.a) x.classList.add('correct'); else if (o === pick) x.classList.add('wrong');
      });
      var nb = document.createElement('button'); nb.className = 'btn hmt2-next'; nb.type = 'button'; nb.style.marginTop = '10px';
      nb.textContent = (st.i + 1 < st.qs.length) ? 'Next question' : 'Finish';
      var foot = box.querySelector('.hmt2-foot');
      foot.innerHTML = '<div class="hmt2-feedback" tabindex="-1"><p class="hmt2-verdict ' + (ok ? 'is-correct' : 'is-wrong') + '">' + (ok ? '✓ Correct' : '✗ Not quite') + '</p>' +
        '<p><strong>Correct answer:</strong> ' + esc(q.o[q.a]) + '</p>' + expl(q) + '</div>';
      foot.appendChild(nb);
      focusBelowHeader(foot.querySelector('.hmt2-feedback')); return;
    }
    if (t.closest('.hmt2-next')){
      if (st.i + 1 < st.qs.length){ st.i++; runQuestion(box, st); } else runFinish(box, st);
    }
  });
  function byId(id){ return MODS.filter(function(m){ return m.id === id; })[0]; }
  function dashboard(){
    var cards = MODS.map(function(m){
      var ready = !!m.guide || hasContent(m);
      return '<li><a class="card hmt2-lecture-card' + (ready ? ' hmt2-active' : '') + '" dir="ltr" href="' + (m.guide || moduleHref(m)) + '">' +
        '<div class="hmt2-map-label">' + (ready ? '<span class="hmt2-cta">ابدأ المحاضرة ' + arNum(m.id) + '</span>' : '<span>المحاضرة ' + arNum(m.id) + '</span>' + SOON) + '</div>' +
        '<h3 lang="en">' + esc(m.title) + '</h3><span class="hmt2-card-ar" dir="rtl">' + esc(m.arTitle) + '</span>' +
        (ready ? '' : '<span class="hmt2-outline-cta" dir="rtl">محاور المحاضرة <span aria-hidden="true">‹</span></span>') + '</a></li>';
    }).join('');
    var p = loadP(), ov = overallPct(p);
    var rows = MODS.map(function(m){
      var pc = modulePct(m, p);
      return '<div class="progress-row"><span class="lbl">' + arNum(m.id) + '. ' + esc(m.arTitle) + '</span><span class="p-bar" aria-hidden="true"><div style="width:' + pc + '%"></div></span><span class="pct" dir="ltr">' + pc + '%</span></div>';
    }).join('');
    return '<div class="hmt2-structure" dir="rtl" lang="ar"><div class="intro hmt2-course-intro"><h1 lang="en" dir="ltr"><span class="tick"></span>Heat and Mass Transfer II</h1>' +
      '<p class="sub" dir="rtl">انتقال الحرارة والكتلة ٢</p></div>' +
      '<ol class="hmt2-map" aria-label="المحاضرات بالترتيب">' + cards + '</ol>' +
      '<section class="hmt2-course-progress"><h2 id="hmt2-course-progress">تقدّمك في المادة</h2>' +
      '<div class="progress-row hmt2-overall"><span class="lbl"><strong>التقدّم الكلي</strong></span><span class="p-bar" aria-hidden="true"><div style="width:' + ov + '%"></div></span><span class="pct" dir="ltr">' + ov + '%</span></div>' +
      rows + '<p class="note">يُحفظ تقدّمك في هذا الجهاز. المحاضرات الأربع كلها محسوبة في التقدّم؛ المحاضرات غير المتاحة تُحسب بصفر.</p></section></div>';
  }
  function cont(m, i){ var c = window.M37_HMT2_CONTENT && window.M37_HMT2_CONTENT[m.id]; return c ? c[i] : null; }
  function slot(label, count, body){
    return '<details class="slot"><summary><span class="lbl">' + label + '</span>' + (count ? '<span class="badge ready">' + count + '</span>' : '') + '</summary><div class="slot-body">' + body + '</div></details>';
  }
  /* a lesson's practice sets open on their own page */
  function pLink(m, i, part, label, n){
    var p = loadP(), key = 'S' + m.id + '-' + i + '-' + part;
    return '<a class="fq-plink" href="#/heat-mass-transfer/practice/' + m.id + '/' + i + '/' + part + '"><span class="lbl">' + label + '</span>' +
      '<span class="fq-meta">' + scoreBadge(m, key, p) + '<span class="badge ready">' + countText(n) + '</span><span class="fq-go" aria-hidden="true">›</span></span></a>';
  }
  function practiceView(m, i, part){
    var c = cont(m, i), l = m.lessons[i];
    if (!c || !l || !setQuestions(c, part).length) return null;
    var label = labels[part];
    return '<nav class="back hmt2-back" dir="rtl" lang="ar"><a href="' + lessonHref(m, i) + '">→ رجوع للدرس ' + arNum(i + 1) + '</a></nav>' +
      '<section class="hmt2-guided"><h2 lang="en">' + esc(l.en) + '</h2><p class="hmt2-title-ar" dir="rtl" lang="ar">' + esc(l.ar) + '</p>' +
      '<h3 dir="rtl" lang="ar">' + label + '</h3>' + runIntro(m, i, part) + '</section>';
  }
  function storyInline(t){
      return t.split(/(<[^>]+>)/).map(function(part){
        if(part.charAt(0)==='<') return part;
        return part.replace(/[\p{Script=Latin}\p{Script=Greek}0-9₀-₉ₐ-ₜᵢᵣᵤᵥᶠ⁰-⁹¹²³̇ṁ°·×≈≠−–+%=.,:;!/’$()\[\]→∞⅓\-\s]+/gu, function(run){
          if(!/[\p{Script=Latin}\p{Script=Greek}0-9]/u.test(run)) return run;
          var outer = /^(\s*)(.*?)(\s*)$/s.exec(run), core = outer[2], before = '', after = '';
          while (/^[.,:;!]/.test(core)) { before += core[0]; core = core.slice(1); }
          while (/[.,:;!]$/.test(core)) { after = core.slice(-1)+after; core = core.slice(0,-1); }
          if (/^\([\p{Script=Latin}\p{Script=Greek}–-]+\)$/u.test(core)) {
            before += '('; after = ')'+after; core = core.slice(1,-1);
          }
          ['()', '[]'].forEach(function(br){
            var d = Array.from(core).reduce(function(n,ch){return n+(ch===br[0]?1:ch===br[1]?-1:0);},0);
            if (d>0 && core.endsWith(br[0])) { after = br[0]+after; core = core.slice(0,-1).trimEnd(); }
            else if (d<0 && core.endsWith(br[1])) { after = br[1]+after; core = core.slice(0,-1).trimEnd(); }
            else if (d>0 && core.startsWith(br[0])) { before += br[0]; core = core.slice(1).trimStart(); }
            else if (d<0 && core.startsWith(br[1])) { before += br[1]; core = core.slice(1).trimStart(); }
          });
          return outer[1]+before+(before?'&#8288;':'')+'<bdi class="hmt2-inline" dir="ltr">'+core+'</bdi>'+(after?'&#8288;':'')+after+outer[3];
        });
      }).join('').replace(/<\/bdi>([؟،؛])/g, '</bdi>&#8288;$1');
  }
  function teachingView(m, i, c){
    var format=storyInline;
    if(c.socratic) return lessonSocratic(m,i,c.socratic,format);
    if(c.story) return lessonStory(m,i,c.story,format);
    var trail = c.concepts.map(function(block){return '<details class="hmt2-concept"><summary>'+format(block[0])+'</summary><div>'+block[1].map(function(p){return '<p>'+format(p)+'</p>';}).join('')+'</div></details>';}).join('');
    var formula = '<details class="hmt2-l2-box hmt2-l2-formula"><summary>القوانين وشروط استخدامها</summary><div class="hmt2-l2-boxbody">'+
      (c.formulas.length ? c.formulas.map(function(f){return '<div class="hmt2-l2-eqrow"><h5>'+f.name+'</h5><div class="hmt2-l2-eq" dir="ltr" lang="en" tabindex="0" aria-label="'+f.name+'">'+f.eq+'</div><p>'+format(f.note)+'</p></div>';}).join('') : '<p>هذا الدرس قراءة تصنيفية، بدون معادلات جديدة.</p>')+
      (c.tools.length ? '<ul>'+c.tools.map(function(t){return '<li>'+format(t)+'</li>';}).join('')+'</ul>' : '')+'<p class="hmt2-add"><strong>أضف لورقة القوانين:</strong> '+format(c.add)+'</p></div></details>';
    function studyFigure(id){
      var fig = (window.M37_HMT2_L2_FIGURES || {})[id] || '';
      return fig.replace(/<figcaption>([^<]+)<\/figcaption>/, function(_, t){return '<figcaption>'+format(t)+'</figcaption>';});
    }
    function showStep(st){
      if(typeof st==='string') return '<li>'+format(st)+'</li>';
      var math = st.math ? '<div class="hmt2-l2-eq hmt2-step-math" dir="ltr" lang="en">'+st.math.map(function(row){return '<div>'+row.split('|').map(function(term){return '<span>'+term+'</span>';}).join('<wbr>')+'</div>';}).join('')+'</div>' : '';
      return '<li>'+format(st.text)+math+(st.after?format(st.after):'')+'</li>';
    }
    var examples = c.examples.map(function(e){
      var fig = studyFigure(e.figure), sketch = studyFigure(e.sketch);
      var content = (e.type==='walk'?fig:'')+'<p>'+format(e.prompt)+'</p>'+sketch+'<details class="hmt2-reveal"><summary>'+(e.type==='walk'?'اكشف طريقة القراءة':'اكشف الحل خطوة بخطوة')+'</summary><div>'+(e.type==='calc'?fig:'')+'<ol>'+e.steps.map(showStep).join('')+'</ol></div></details>';
      return e.optional ? '<details class="hmt2-l2-example hmt2-l2-optional"><summary>'+format(e.title)+'</summary><div>'+content+'</div></details>' : '<div class="hmt2-l2-example"><h5>'+format(e.title)+'</h5>'+content+'</div>';
    }).join('');
    var recall='<details class="hmt2-l2-box hmt2-recall"><summary>استرجاع سريع · ٣ أسئلة</summary><div class="hmt2-l2-boxbody">'+c.recall.map(function(pair){return '<details><summary>'+format(pair[0])+'</summary><p>'+format(pair[1])+'</p></details>';}).join('')+'</div></details>';
    var mins = ['٧–٩','٨–١٠','٩–١٢','٧–١٠','١٥–١٨','٨–١٢'][i];
    var done = isDone(loadP(),m,i,'read')?'<p class="note done-note">تمت القراءة ✓</p>':doneBtn(m,i,'read','علّم الدرس كمقروء');
    return '<div class="hmt2-teaching" dir="rtl" lang="ar"><div class="hmt2-guide"><div><strong>سؤال الدرس</strong><span><bdi dir="ltr">'+mins+'</bdi> دقيقة تقريباً</span></div><p>'+format(c.question)+'</p></div><h4>افهم الفكرة</h4>'+trail+formula+
      '<details class="hmt2-l2-box hmt2-l2-examples"><summary>'+(c.examples[0].type==='walk'?'جرّب قراءة الرسم':'توقّع النتيجة ثم اكشف الحل')+'</summary><div class="hmt2-l2-boxbody">'+examples+'</div></details>'+
      '<details class="hmt2-l2-box hmt2-l2-review"><summary>قبل ما تحل</summary><div class="hmt2-l2-boxbody"><ul>'+c.exam.map(function(t){return '<li>'+format(t)+'</li>';}).join('')+'</ul></div></details>'+recall+done+'</div>';
  }
  function lessonStory(m,i,s,format){
    var figs=window.M37_HMT2_L2_FIGURES || {};
    function fig(id){return figs[id] || '';}
    function checkpoint(title,body,opened){return '<details class="hmt2-story-stop"'+(opened?' open':'')+'><summary>'+format(title)+'</summary><div>'+body+'</div></details>';}
    function drawer(title,body){return '<details class="hmt2-l2-box hmt2-story-drawer"><summary>'+title+'</summary><div class="hmt2-l2-boxbody">'+body+'</div></details>';}
    function guide(rows,numbered){var tag=numbered?'ol':'ul';return '<'+tag+'>'+rows.map(function(pair){return '<li><strong>'+pair[0]+':</strong> '+format(pair[1])+'</li>';}).join('')+'</'+tag+'>';}
    var content=s.concepts.map(function(block){return '<section class="hmt2-story-idea"><h4>'+block.title+'</h4>'+block.paras.map(function(p){return '<p>'+format(p)+'</p>';}).join('')+(block.figure?[].concat(block.figure).map(fig).join(''):'')+checkpoint(block.mini.label,'<p>'+format(block.mini.answer)+'</p>',block.mini.open)+'</section>';}).join('');
    var take='<div class="hmt2-story-takeaway">'+checkpoint(s.takeaway.q,'<p>'+format(s.takeaway.a)+'</p>')+'</div>';
    var practice='<fieldset class="hmt2-story-practice"><legend>جرّبها في موقف جديد</legend><p>'+format(s.practice.q)+'</p><div>'+s.practice.options.map(function(pair,n){return '<button class="hmt2-story-choice" type="button" aria-pressed="false" data-choice="'+n+'">'+format(pair[0])+'</button>';}).join('')+'</div><p class="hmt2-story-feedback" aria-live="polite"></p></fieldset>';
    var reading=fig('storypredict')+'<p>'+format(s.read.q)+'</p>'+checkpoint('اكشف قراءة الرسم خطوة بخطوة','<ol>'+s.read.steps.map(function(step){return '<li>'+format(step)+'</li>';}).join('')+'</ol>');
    var done=isDone(loadP(),m,i,'read')?'<p class="note done-note">تمت القراءة ✓</p>':doneBtn(m,i,'read','علّم الدرس كمقروء');
    return '<div class="hmt2-teaching hmt2-story" dir="rtl" lang="ar">'+(s.note?'<p class="hmt2-story-note">'+format(s.note)+'</p>':'')+'<div class="hmt2-story-intro"><h4>خلّينا نبدأ من الفكرة</h4><p>'+format(s.intro)+'</p></div>'+content+take+practice+
      '<h4 class="hmt2-story-review-head">راجع الفكرة بطريقتك</h4>'+drawer('القوانين وشروط استخدامها','<p><strong>ما في قوانين جديدة هنا.</strong> الفكرة اسمها نموذج الجدار الفاصل (<strong>Separating-wall model</strong>): ركّز على مسار الحرارة بين المائعين.</p>'+fig('storywall')+guide(s.rules,false))+
      drawer('جرّب قراءة الرسم',reading)+drawer('قبل ما تحل',guide(s.before,true))+
      drawer('استرجاع سريع · سؤالين',s.recall.map(function(pair){return checkpoint(pair[0],'<p>'+format(pair[1])+'</p>');}).join(''))+done+'</div>';
  }
  function lessonSocratic(m,i,s,format){
    var figs=window.M37_HMT2_L2_FIGURES || {};
    function fig(id){return figs[id] || '';}
    function checkpoint(title,body,opened,step,gated){return '<details class="hmt2-story-stop'+(step?' hmt2-story-step':'')+'"'+(opened?' open':'')+'><summary>'+format(title)+(gated?' '+statusMark(true,true):'')+'</summary><div>'+body+'</div></details>';}
    function gate(title,body){return '<div class="hmt2-story-lock" role="group" aria-disabled="true"><span class="hmt2-story-lock-label"><span aria-hidden="true">🔒</span> مقفولة</span><span>'+format(title)+'</span></div><div class="hmt2-story-unlock" hidden>'+body+'</div>';}
    function optionState(){return '<span class="hmt2-story-choice-state" hidden></span>';}
    function drawer(title,body){return '<details class="hmt2-l2-box hmt2-story-drawer"><summary>'+title+'</summary><div class="hmt2-l2-boxbody">'+body+'</div></details>';}
    function guide(rows,numbered){var tag=numbered?'ol':'ul';return '<'+tag+'>'+rows.map(function(pair){return '<li><strong>'+pair[0]+':</strong> '+format(pair[1])+'</li>';}).join('')+'</'+tag+'>';}
    function numerical(check){return '<form class="hmt2-story-number" data-value="'+check[0]+'" data-tol="'+check[1]+'" data-retry="'+esc(check[3])+'"><label><span>'+format(check[2])+'</span><input type="text" inputmode="decimal" autocomplete="off" dir="ltr" maxlength="24"></label><button class="btn ghost" type="submit">تحقّق</button><p role="status"></p></form>';}
    // KaTeX 0.18.2 pre-rendered MathML. No external script, font or runtime dependency.
    var math = {
      "q″ = k ΔT / L": "<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>q</mi><mrow><mo mathvariant=\"normal\">′</mo><mo mathvariant=\"normal\">′</mo></mrow></msup><mo>=</mo><mfrac><mrow><mi>k</mi><mtext> </mtext><mi mathvariant=\"normal\">Δ</mi><mi>T</mi></mrow><mi>L</mi></mfrac></mrow><annotation encoding=\"application/x-tex\">q&#x27;&#x27;=\\frac{k\\,\\Delta T}{L}</annotation></semantics></math></span>",
      "q″ = (385 × 2) / 0.0015": "<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>q</mi><mrow><mo mathvariant=\"normal\">′</mo><mo mathvariant=\"normal\">′</mo></mrow></msup><mo>=</mo><mfrac><mrow><mn>385</mn><mo>×</mo><mn>2</mn></mrow><mn>0.0015</mn></mfrac></mrow><annotation encoding=\"application/x-tex\">q&#x27;&#x27;=\\frac{385\\times 2}{0.0015}</annotation></semantics></math></span>",
      "ṁ_h cp (T_h,in − T_h,out)": "<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mover accent=\"true\"><mi>m</mi><mo>˙</mo></mover><mi>h</mi></msub><msub><mi>c</mi><mi>p</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>T</mi><mrow><mi>h</mi><mo separator=\"true\">,</mo><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></mrow></msub><mo>−</mo><msub><mi>T</mi><mrow><mi>h</mi><mo separator=\"true\">,</mo><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\dot m_h c_p (T_{h,\\mathrm{in}}-T_{h,\\mathrm{out}})</annotation></semantics></math></span>",
      "= ṁ_c cp (T_c,out − T_c,in)": "<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mo>=</mo><msub><mover accent=\"true\"><mi>m</mi><mo>˙</mo></mover><mi>c</mi></msub><msub><mi>c</mi><mi>p</mi></msub><mo stretchy=\"false\">(</mo><msub><mi>T</mi><mrow><mi>c</mi><mo separator=\"true\">,</mo><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub><mo>−</mo><msub><mi>T</mi><mrow><mi>c</mi><mo separator=\"true\">,</mo><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></mrow></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">=\\dot m_c c_p(T_{c,\\mathrm{out}}-T_{c,\\mathrm{in}})</annotation></semantics></math></span>",
      "ΔT_c = (1 / 0.5) × (80 − 60)": "<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>T</mi><mi>c</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>0.5</mn></mfrac><mo stretchy=\"false\">(</mo><mn>80</mn><mo>−</mo><mn>60</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\Delta T_c=\\frac{1}{0.5}(80-60)</annotation></semantics></math></span>",
      "2 × (90 − 70) = 1 × ΔT_c": "<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mn>2</mn><mo stretchy=\"false\">(</mo><mn>90</mn><mo>−</mo><mn>70</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>1</mn><mo>×</mo><mi mathvariant=\"normal\">Δ</mi><msub><mi>T</mi><mi>c</mi></msub></mrow><annotation encoding=\"application/x-tex\">2(90-70)=1\\times\\Delta T_c</annotation></semantics></math></span>",
      "Q̇_c = 0.5 × 4.18 × (35 − 20)": "<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mover accent=\"true\"><mi>Q</mi><mo>˙</mo></mover><mi>c</mi></msub><mo>=</mo><mn>0.5</mn><mo>×</mo><mn>4.18</mn><mo>×</mo><mo stretchy=\"false\">(</mo><mn>35</mn><mo>−</mo><mn>20</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\dot Q_c=0.5\\times 4.18\\times(35-20)</annotation></semantics></math></span>"
    };
    function guided(g,gated){
      function step(n){
        if(n===g.steps.length) return '';
        var row=g.steps[n], expression=row[2], wallSubstitution='q″ = (385 × 2) / 0.0015';
        var confirmSubstitution=n>0 && g.steps[n-1][2]===wallSubstitution;
        if(expression===wallSubstitution) expression='';
        if(confirmSubstitution) expression=wallSubstitution;
        var eq=expression?'<div class="hmt2-story-equation" dir="ltr" lang="en">'+expression.split(' | ').map(function(eqLine){return '<div>'+(math[eqLine] || esc(eqLine))+'</div>';}).join('')+'</div>':'';
        var next=step(n+1);
        if(row[3] && next) next=gate(g.steps[n+1][0],next);
        return checkpoint(row[0],(confirmSubstitution?eq:'')+'<p>'+format(row[1])+'</p>'+(confirmSubstitution?'':eq)+(row[3]?numerical(row[3]):'')+next,false,true,n>0 && !!g.steps[n-1][3]);
      }
      var data=g.given?'<ul class="hmt2-story-given">'+g.given.map(function(line){return '<li>'+format(line)+'</li>';}).join('')+'</ul>':'';
      return checkpoint(g.label,'<p class="hmt2-story-question">'+format(g.q)+'</p>'+data+step(0),g.open,false,gated);
    }
    var content=s.concepts.map(function(block){return '<section class="hmt2-story-idea"><h4>'+block.title+'</h4>'+block.paras.map(function(p){return '<p>'+format(p)+'</p>';}).join('')+(block.figure?[].concat(block.figure).map(fig).join(''):'')+guided(block.mini)+'</section>';}).join('');
    var take='<div class="hmt2-story-takeaway">'+guided(s.takeaway)+'</div>';
    var practice='<fieldset class="hmt2-story-practice"><legend>جرّبها في مسألة جديدة</legend><p>'+format(s.practice.q)+'</p>'+guided(s.practice.guided)+'<div>'+s.practice.options.map(function(pair,n){return '<button class="hmt2-story-choice" type="button" aria-pressed="false" data-choice="'+n+'">'+'<span>'+format(pair[0])+'</span>'+optionState()+'</button>';}).join('')+'</div><p class="hmt2-story-feedback" aria-live="polite"></p></fieldset>';
    var reading=fig('storypredict')+'<div class="hmt2-story-diagram-check"><p>ياتو فتحتين في الطرف اليمين عشان تقارن درجتي المائعين في نفس المكان؟</p><p class="hmt2-diagram-hint"><strong>تلميح:</strong> ركّز في المكان أول. امشِ من طرفي الخط المنقّط مع المسارين، ومن غير ما تفترض إنك لازم تختار المخرجين.</p><div>'+[['B وC','دي فتحتي الخروج، لكن كل واحدة في طرف. شوف الخط المنقّط.'],['A وC','الفتحتين ديل في الطرف الشمال. شوف الطرف العندو الخط المنقّط.'],['B وD','هسي امشِ مع المسارين وشوف وظيفة كل فتحة.']].map(function(pair,n){return '<button class="hmt2-story-choice hmt2-story-diagram-choice" aria-pressed="false" data-diagram-choice="'+n+'" data-diagram-feedback="'+esc(pair[1])+'" type="button">'+'<span>'+format(pair[0])+'</span>'+optionState()+'</button>';}).join('')+'</div><p role="status" class="hmt2-story-feedback"></p>'+gate(s.read.label,guided(s.read,true))+'</div>';
    var wallReview=fig('storywall').replace(/l2-storywall-(title|desc)/g,'l2-storywall-review-$1');
    var done=isDone(loadP(),m,i,'read')?'<p class="note done-note">تمت القراءة ✓</p>':doneBtn(m,i,'read','علّم الدرس كمقروء');
    return '<div class="hmt2-teaching hmt2-story hmt2-socratic" dir="rtl" lang="ar">'+(s.note?'<p class="hmt2-story-note">'+format(s.note)+'</p>':'')+'<div class="hmt2-story-intro"><h4>الحرارة بتعدّي من وين؟</h4>'+'<p>'+format(s.intro)+'</p>'+(s.introFollowup?'<p>'+format(s.introFollowup)+'</p>':'')+'</div>'+content+take+practice+
      '<h4 class="hmt2-story-review-head">راجع طريقتك في الحل</h4>'+drawer('القوانين وشروط استخدامها','<p>حدّد حدود النظام أول، قبل ما تكتب أي علاقة.</p>'+wallReview+guide(s.rules,false))+
      drawer('جرّب قراءة الرسم',reading)+drawer('قبل ما تبدأ الحل',guide(s.before,true))+
      drawer('استرجاع وتطبيق · مسألتان',s.recall.map(guided).join(''))+done+'</div>';
  }
  function moduleView(m){
    var back = '<nav class="back hmt2-back" dir="rtl" lang="ar"><a href="' + ROOT + '">→ كل المحاضرات</a></nav>';
    var title = '<h2 dir="ltr" lang="en">' + esc(m.lecture + ': ' + m.title) + '</h2><p class="hmt2-title-ar" dir="rtl" lang="ar">' + esc(m.arTitle) + '</p>';
    if (!hasContent(m)){
      return back + '<section class="hmt2-outline" dir="rtl" lang="ar">' + title +
        '<div class="hmt2-outline-head"><h3>محاور المحاضرة</h3>' + SOON + '</div>' +
        '<ol dir="ltr">' + m.lessons.map(function(l){ return '<li><strong lang="en">' + esc(l.en) + '</strong><span dir="rtl">' + esc(l.ar) + '</span></li>'; }).join('') + '</ol></section>';
    }
    var pp = loadP(), bank = examBank(m), pc = modulePct(m, pp);
    var lessons = m.lessons.map(function(l, i){
      var c = cont(m, i), badge = lessonBadge(m, pp, i), rows = '';
      if (c && c.teaching){
        rows = teachingView(m, i, c.teaching);
      } else if (c){
        rows = slot('<span lang="ar" dir="rtl">الشرح</span>', '', '<ul class="exp" dir="rtl" lang="ar">' + c.exp.map(function(t){ return '<li>' + t + '</li>'; }).join('') + '</ul>' + doneBtn(m, i, 'read', 'Mark explanation as read'));
        ['concept','calculation'].forEach(function(part){
          var n = setQuestions(c, part).length;
          if (n) rows += pLink(m, i, part, '<span dir="rtl" lang="ar">' + labels[part] + '</span>', n);
        });
        var earlier = ['quiz','extra'].filter(function(part){
          var k = 'S' + m.id + '-' + i + '-' + part;
          return isDone(pp, m, i, part) || pp[k] || pp[currentKey(m,k)];
        });
        if (earlier.length) rows += '<details class="slot"><summary>Earlier practice results</summary><div class="slot-body">' + earlier.map(function(part){
          return pLink(m, i, part, labels[part], setQuestions(c, part).length);
        }).join('') + '</div></details>';
      }
      var tick = c ? '<span dir="ltr" data-lb="' + i + '" class="badge ' + (badge.ok ? 'ready' : 'wait') + '">' + (badge.ok ? '✓ ' : '') + badge.text + '</span>' : '';
      return '<section class="hmt2-lesson"><h3 id="hmt2-lesson-' + (i + 1) + '" class="hmt2-lesson-head" lang="en"><span>' + (i + 1) + '. ' + esc(l.en) + '</span>' + tick + '</h3><p class="hmt2-title-ar" dir="rtl" lang="ar">' + esc(l.ar) + '</p>' + rows + '</section>';
    }).join('');
    var index = '<nav class="hmt2-index" dir="rtl" lang="ar" aria-label="فهرس الدروس"><h3>فهرس الدروس</h3><ol>' +
      m.lessons.map(function(l, i){ return '<li><a dir="ltr" href="' + lessonHref(m, i) + '"><b aria-hidden="true">' + (i + 1) + '</b><span><strong lang="en">' + esc(m.id === 1 ? LESSON_INDEX[i] : l.en) + '</strong><small dir="rtl">' + esc(m.id === 1 ? LESSON_INDEX_AR[i] : l.ar) + '</small></span></a></li>'; }).join('') +
      '</ol>' + (bank ? '<a class="hmt2-sample-shortcut" href="' + moduleHref(m) + '/sample">↓ عيّنة التدريب المؤقت</a>' : '') + '</nav>';
    var sample = '';
    if (bank){
      var at = getAttempts()[m.id], old = previousTimed(m,pp), latest = pp[currentKey(m, 'E' + m.id)];
      var score = latest != null ? '<span class="badge ready">أفضل نتيجة: <bdi>' + latest + '%</bdi></span>' :
        old != null ? '<span class="badge wait">نتيجة النسخة السابقة: <bdi>' + old + '%</bdi></span>' : '';
      sample = '<section class="hmt2-sample" dir="rtl" lang="ar"><h2 id="hmt2-sample">عيّنة التدريب المؤقت</h2>' +
        '<p class="hmt2-sample-scope">' + sampleScope(bank) + '</p><p class="note">هذه عيّنة، وليست بنك الأسئلة كاملاً. التصحيح بعد التسليم أو انتهاء الوقت.</p>' +
        '<a class="btn" href="' + ROOT + '/fullquiz/' + m.id + '">' + (validAttempt(bank, at) && Date.now() < at.endsAt ? 'واصل التدريب المؤقت' : 'افتح عيّنة التدريب') + '</a>' + score + '</section>';
    }
    return back + '<section class="hmt2-module">' + title + index +
      '<div class="progress-row hmt2-module-progress" dir="rtl" lang="ar"><span class="lbl">تقدّم المحاضرة</span><span class="p-bar" id="hmt2-modbar" aria-hidden="true"><div style="width:' + pc + '%"></div></span><span class="pct" id="hmt2-modpct" dir="ltr">' + pc + '%</span></div></section>' + lessons + sample;
  }
  return {
    id: "heat-mass-transfer",
    title: "انتقال الحرارة والكتلة ٢",
    enTitle: "Heat and Mass Transfer II",
    sections: [
      { id: "dashboard", title: "نظرة عامة", type: "dashboard" },
      { id: "modules",   title: "المحاضرات",   type: "modules" }
    ],
    progress: function(){ return MODS.some(hasContent) ? overallPct(loadP()) : null; },
    modules: MODS.map(function(m){ return {id: m.id, title: m.title}; }),
    render: function(parts){
      if (!parts.length) return {html: dashboard(), title: 'Heat and Mass Transfer II'};
      if (parts[0] === 'module' && parts[1]){
        var m = byId(parseInt(parts[1], 10));
        if (m){
          if (m.guide && (!parts[2] || (m.id === 2 && parts[2] === 'lesson'))){
            location.replace(new URL(m.guide, location.href).href);
            return {html:'<p dir="rtl"><a href="'+m.guide+'">افتح فهرس المحاضرة</a></p>', title:m.title};
          }
          if (hasContent(m) && parts[2] === 'lesson' && /^[1-9][0-9]*$/.test(parts[3]) && +parts[3] <= m.lessons.length) focusRoute('hmt2-lesson-' + parts[3]);
          else if (hasContent(m) && parts[2] === 'sample') focusRoute('hmt2-sample');
          else focusRoute();
          return {html: moduleView(m), title: 'Module ' + m.id + ': ' + m.title};
        }
      }
      if (parts[0] === 'practice' && parts[3]){
        var pm = byId(parseInt(parts[1], 10)), pl = parseInt(parts[2], 10), pv = pm ? practiceView(pm, pl, parts[3]) : null;
        if (pv) return {html: pv, title: 'Lesson ' + (pl + 1) + ' practice: Module ' + pm.id};
      }
      if (parts[0] === 'fullquiz' && parts[1]){
        var fm = byId(parseInt(parts[1], 10));
        if (fm){ setTimeout(function(){ if (examBank(fm)) fqInit(fm); }, 0); return {html: fqView(fm), title: 'Timed Module Practice: Module ' + fm.id}; }
      }
      return null;
    }
  };
})();
