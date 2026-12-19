/* Mechanical Design II (ME 414) subject: module and lesson list, plus its own views (lesson page, practice page, full quiz), drawn through render(parts).
   Content lives in data/subjects/engineering-design-2/module<n>.js, each file setting window.M37_ED2_CONTENT[n]. A module with no content file shows "coming soon". */
window.M37_SUBJECT_ENGINEERING_DESIGN_2 = (function(){
  var MODS = [
    {id:1, title:"Manufacturing Considerations in Design", lecture:"Lecture 1",
     desc:"Choosing a manufacturing method, and design rules for castings, forgings, machined and welded parts, DFMA and tolerances.",
     ar:"اختيار طريقة التصنيع، وقواعد التصميم للصب والحدادة والتشغيل واللحام، وDFMA والسماحيات.",
     arTitle:"التصميم للتصنيع",
     lessons:[{en:"Manufacturing Methods and Selection",ar:"طرق التصنيع واختيار المناسب منها",cv:"الصب والطرق والتشغيل، ومتى نستخدم كل طريقة."},{en:"Design of Castings",ar:"القطع البتتعمل بصب المعدن المنصهر في قالب",cv:"قواعد تصميم القطع المصبوبة."},{en:"Design of Forgings",ar:"القطع البتتشكل بالطرق وهي سخنة",cv:"قواعد تصميم القطع المطروقة."},{en:"Machined Parts and DFMA",ar:"القطع المخرطة والمفروزة، وتصميمها لتسهيل التصنيع والتجميع",cv:"قواعد تصميم القطع المشغولة، وتبسيط التصنيع والتجميع."},{en:"Working of Metals, Welding and Tolerances",ar:"تشكيل المعادن واللحام والسماحيات في الأبعاد",cv:"التشغيل الساخن والبارد، تصميم اللحام، والتفاوتات في الأبعاد."}]},
    {id:2, title:"Power Screws", lecture:"Lecture 2",
     desc:"Thread forms and terminology, torque for lifting and lowering, self-locking, efficiency, and the design of screws, nuts and screw jacks.",
     ar:"أشكال الأسنان والمصطلحات، عزم الرفع والإنزال، القفل الذاتي، الكفاءة، وتصميم البرغي والصامولة وجاك البرغي.",
     arTitle:"البراغي الناقلة للحركة (زي الجاك)",
     lessons:[{en:"Introduction to Power Screws",ar:"يعني شنو وبتُستخدم وين",cv:"ما هو برغي القدرة، واستخداماته ومزاياه وعيوبه."},{en:"Thread Forms",ar:"أشكال سنون البرغي",cv:"المربعة وشبه المنحرفة والمنشارية، ومعنى رموزها."},{en:"Thread Terminology",ar:"مصطلحات السنون (Pitch وLead)",cv:"الخطوة، والتقدم، وعدد المداخل، وزاوية الحلزون."},{en:"Torque and Efficiency",ar:"عزم الرفع والإنزال وكفاءة البرغي",cv:"عزم الرفع والإنزال، والقفل الذاتي، وكفاءة البرغي."},{en:"Screw Jack and Special Screws",ar:"الجاك والبراغي الخاصة",cv:"تصميم جاك البرغي، والبراغي التفاضلية والمركبة والكروية."}]},
    {id:3, title:"Rolling Contact Bearings", lecture:"Lecture 3",
     desc:"Bearing types and selection, load ratings, equivalent load, load-life relationship, catalogue selection, failure, lubrication and mounting.",
     ar:"أنواع المحامل واختيارها، سعة التحميل، الحمل المكافئ، علاقة الحمل بالعمر، الاختيار من الكتالوج، الأعطال والتزييت والتركيب.",
     arTitle:"المحامل اللي فيها كرات أو رولات",
     lessons:[{en:"Types of Rolling Bearings",ar:"الأنواع وكل نوع بيُستخدم وين",cv:"وظيفة المحمل، وأنواعه الكروية والأسطوانية، واختيار المناسب."},{en:"Bearing Life",ar:"عمر المحمل",cv:"العلاقة بين الحمل والعمر، وسعة التحميل."},{en:"Equivalent and Static Load",ar:"الحمل المكافئ (حمل واحد بيمثل كل الأحمال)",cv:"كيف نحسب الحمل المؤثر فعلياً على المحمل."},{en:"Bearing Selection",ar:"اختيار المحمل من الكتالوج",cv:"الاختيار من الكتالوج مع الأحمال المتغيرة."},{en:"Mounting and Lubrication",ar:"التركيب والتزييت",cv:"ترتيب المحامل وتركيبها وتزييتها وأسباب تلفها."}]},
    {id:4, title:"Sliding Contact Bearings", lecture:"Lecture 4", notFinal:true,
     desc:"Lubrication modes and viscosity, hydrostatic and hydrodynamic bearing theory, bearing design, materials, lubricants and failure.",
     ar:"أنماط التزييت واللزوجة، نظرية المحامل الهيدروستاتيكية والهيدروديناميكية، التصميم والمواد والزيوت والأعطال.",
     arTitle:"المحامل الانزلاقية",
     lessons:[{en:"Lubrication and Hydrostatic Bearings",ar:"أنواع التزييت واللزوجة والضغط الخارجي",cv:"أنماط التزييت واللزوجة، والمحامل ذات الضغط الخارجي."},{en:"Hydrodynamic Bearings",ar:"المحامل البيتكوّن فيها طبقة زيت بالدوران",cv:"نظرية المحمل وتصميمه وارتفاع حرارته."},{en:"Materials, Lubricants and Failure",ar:"المواد والزيوت والأعطال",cv:"مواد المحامل وزيوتها وأعطالها وأنواعها."}]},
    {id:5, title:"Design of IC Engine Components", lecture:"Lecture 5",
     desc:"Design of the cylinder, piston, connecting rod, crankshaft and valve gear, plus engine construction and testing.",
     ar:"تصميم الاسطوانة والمكبس وذراع التوصيل وعمود المرفق وميكانيزم الصمامات، وإنشاء المحرك وفحصه.",
     arTitle:"أجزاء المحرك",
     lessons:[{en:"Cylinder and Liner",ar:"الاسطوانة البتحصل فيها الاحتراق وبطانتها",cv:"تصميم الاسطوانة وكتلتها وبطاناتها."},{en:"Cylinder Head and Manifolds",ar:"غطاء الاسطوانة ومجاري الهواء والعادم",cv:"الرأس والأوتاد والحشوات ومجمعا السحب والعادم."},{en:"Piston and Rings",ar:"المكبس وحلقاته",cv:"تصميم المكبس وحلقاته ومسماره."},{en:"Connecting Rod",ar:"ذراع التوصيل",cv:"تصميم ذراع التوصيل وغطائه ومساميره."},{en:"Crankshaft and Flywheel",ar:"عمود المرفق (الكرنك) والحدافة",cv:"أنواع عمود المرفق والحدافة."},{en:"Valve Gear",ar:"الصمامات وحركتها",cv:"الصمامات ونابضها وعمود الكامات وتروس التوقيت."},{en:"Engine Bearings and Testing",ar:"محامل المحرك وفحصه",cv:"محامل المحرك، وضبط الصمامات، واختبارات الأداء."}]}
  ];
  var SLOTS = ["الشرح المفصّل","أسئلة التدريب","أسئلة إضافية"];
  function ar(n){return M37UI.digits(n);}
  function en(t){return '<bdi lang="en" dir="ltr">'+esc(t)+'</bdi>';}
  var SOON = '<span class="soon-note" dir="rtl" lang="ar">قريباً</span>';
  var NOTE = '<p class="note" dir="rtl" lang="ar">خارج الفاينل حسب المنهج</p>';
  var PKEY = 'm37:ed2:progress';
  var PARTS = ['read', 'quiz', 'extra'];
  function loadP(){ try{ return JSON.parse(localStorage.getItem(PKEY)) || {}; }catch(e){ return {}; } }
  function saveP(p){ try{ localStorage.setItem(PKEY, JSON.stringify(p)); return true; }catch(e){ return false; } }
  function hasContent(m){ return !!(window.M37_ED2_CONTENT && window.M37_ED2_CONTENT[m.id]); }
  function isDone(p, m, i, part){ return !!p[m.id + '-' + i + '-' + part]; }
  var FQ_MIN = 60, FQ_N = 50, AKEY = 'm37:ed2:attempt';
  function modulePct(m, p){
    var total = m.lessons.length * PARTS.length + 1, done = 0;
    if (!hasContent(m)) return 0;
    m.lessons.forEach(function(l, i){ PARTS.forEach(function(k){ if (isDone(p, m, i, k)) done++; }); });
    if (p['E' + m.id] != null) done += Math.max(0, Math.min(100, p['E' + m.id])) / 100;
    return Math.round(done / total * 100);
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
    return x.tf ? {q: x.q, o: ['True', 'False'], a: x.a ? 0 : 1, w: x.w, f: x.f, mm: x.m, tf: true}
                : {q: x.q, o: x.o, a: x.a, w: x.w, f: x.f, mm: x.m};
  }
  function pool(m){
    var out = [];
    (window.M37_ED2_CONTENT[m.id] || []).forEach(function(L, i){
      L.quiz.concat(L.extra).forEach(function(x){ var n = norm(x); n.lesson = i; out.push(n); });
    });
    return out;
  }
  function doneBtn(m, i, part, label){
    var p = loadP();
    if (isDone(p, m, i, part)) return '<p class="note done-note" style="margin-top:10px">✓ اكتمل</p>';
    return '<button class="btn ghost ed2-done" type="button" data-k="' + m.id + '-' + i + '-' + part + '" style="margin-top:10px">' + label + '</button>';
  }
  function refreshUI(mid){
    var m = byId(mid), p = loadP(), bar = document.getElementById('ed2-modbar');
    if (!m) return;
    if (bar){ var pc = modulePct(m, p); bar.firstChild.style.width = pc + '%'; document.getElementById('ed2-modpct').textContent = M37UI.pct(pc); }
    document.querySelectorAll('[data-lb]').forEach(function(el){
      var i = parseInt(el.getAttribute('data-lb'), 10);
      var nd = PARTS.filter(function(k){ return isDone(p, m, i, k); }).length;
      el.textContent = (nd === 3 ? '✓ ' : '') + ar(nd) + ' / ٣';
      el.className = 'badge ' + (nd === 3 ? 'ready' : 'wait');
    });
  }
  /* one plain explanation paragraph per question (no labels) */
  function designExplanation(text){return esc(text).replace(/14 ÷ 7 = 2/g, '<bdi dir="ltr">14 ÷ 7 = 2</bdi>');}
  function expl(q){ return '<div class="ar" dir="rtl" lang="ar" style="margin-top:6px">' + designExplanation(q.w) + '</div>'; }
  function revItem(q, yours, pos){
    var ok = yours === q.a;
    var opts = q.o.map(function(o, j){
      var mark = j === q.a ? ' <strong style="color:var(--ok)">✓ صح</strong>' : (j === yours ? ' <strong style="color:var(--bad)">✗ إجابتك</strong>' : '');
      return '<div style="margin-inline-start:14px">' + en(o) + mark + '</div>';
    }).join('');
    return '<div class="item"><strong>' + (ok ? '✓' : '✗') + ' ' + ar(pos + 1) + '. ' + en(q.q) + '</strong>' + opts +
      (yours == null ? '<div style="margin-inline-start:14px;color:var(--warn)">ما جاوبت</div>' : '') +
      expl(q) + (q.f ? '<div class="qflag" dir="rtl" lang="ar">⚠ ' + q.f + '</div>' : '') + '</div>';
  }
  /* ----- interactive practice inside a lesson: right/wrong only, no explanation ----- */
  function runIntro(m, i, part){
    var c = cont(m, i), n = c[part].length, sc = loadP()['S' + m.id + '-' + i + '-' + part];
    return '<div class="ed2-run" data-m="' + m.id + '" data-l="' + i + '" data-part="' + part + '">' +
      '<p class="note">' + M37UI.questions(n) + ' · بتشوف إجابتك صح ولا خطأ فوراً، والشرح في المراجعة بعد ما تخلص' + (sc ? ' · أفضل نتيجة ' + M37UI.ratio(sc.score,sc.total) : '') + '</p>' +
      '<button class="btn ed2-start" type="button">' + (sc ? 'أعد التدريب' : 'ابدأ التدريب') + '</button></div>';
  }
  function runQuestion(box, st){
    var q = st.qs[st.i];
    var order = q.tf ? [0, 1] : shuf(q.o.map(function(_, j){ return j; }));
    st.answered = false;
    box.innerHTML = '<div class="q-progress">السؤال ' + ar(st.i + 1) + ' من ' + ar(st.qs.length) + '</div>' +
      '<div class="p-bar" style="margin-bottom:12px"><div style="width:' + (st.i / st.qs.length * 100) + '%"></div></div>' +
      (q.tf ? '<div class="cat-tag">صح أو خطأ</div>' : '') +
      '<div class="q-question" style="font-size:1rem">' + esc(q.q) + '</div><div class="ed2-opts">' +
      order.map(function(j){ return '<button class="q-opt" type="button" data-orig="' + j + '">' + esc(q.o[j]) + '</button>'; }).join('') +
      '</div><div class="ed2-foot"></div>';
  }
  function runFinish(box, st){
    var m = byId(st.m), key = st.m + '-' + st.l + '-' + st.part, p = loadP(), prev = p['S' + key];
    p['S' + key] = {score: (prev && prev.score > st.score0) ? prev.score : st.score0, total: st.total};
    p[key] = true; saveP(p);
    box.innerHTML = '<div class="q-result"><div class="q-score">' + M37UI.ratio(st.score,st.qs.length) + '</div><p>' + M37UI.pct(Math.round(st.score / st.qs.length * 100)) + '</p><div style="margin-top:10px">' +
      (st.wrong.length ? '<button class="btn ed2-redo" type="button">راجع الأخطاء (' + ar(st.wrong.length) + ')</button> ' : '') +
      '<button class="btn ghost ed2-start" type="button">أعد التدريب</button></div></div>' +
      '<h3 style="text-align:right;margin-top:14px">مراجعة الإجابات</h3><div class="q-review">' + (st.log || []).map(function(e, n){ return revItem(e.q, e.pick, n); }).join('') + '</div>';
    refreshUI(st.m);
  }
  var runs = new WeakMap();
  /* ----- full timed module quiz ----- */
  function getAttempts(){ try{ return JSON.parse(localStorage.getItem(AKEY)) || {}; }catch(e){ return {}; } }
  function putAttempt(mid, a){ var all = getAttempts(); if (a) all[mid] = a; else delete all[mid]; try{ localStorage.setItem(AKEY, JSON.stringify(all)); return true; }catch(e){ return false; } }
  function newAttempt(m){
    var bank = pool(m);
    var order = shuf(bank.map(function(_, i){ return i; })).slice(0, FQ_N), optOrder = {};
    order.forEach(function(qi){ optOrder[qi] = bank[qi].tf ? [0, 1] : shuf(bank[qi].o.map(function(_, j){ return j; })); });
    return {order: order, optOrder: optOrder, answers: {}, flags: {}, bank: bank.length, endsAt: Date.now() + FQ_MIN * 60000};
  }
  function designTimedSettings(m, bank){
    return {
      key:'ed2:'+m.id, size:FQ_N, minutes:FQ_MIN,
      title:'اختبار الوحدة '+M37TimedExam.ar(m.id)+' · التصميم الهندسي ٢',
      back:'#/engineering-design-2/module/'+m.id, backLabel:'صفحة الوحدة '+M37TimedExam.ar(m.id),
      load:function(){return getAttempts()[m.id];},
      valid:function(a){return M37TimedExam.validDraw(a,bank.length,FQ_N,function(i){return bank[i].o.length;});},
      create:function(){return newAttempt(m);},
      save:function(a){return putAttempt(m.id,a);},
      finish:function(pct){var p=loadP();if(p['E'+m.id]==null||pct>p['E'+m.id])p['E'+m.id]=pct;return saveP(p)&&putAttempt(m.id,null);},
      item:function(i){var q=bank[i];return {q:q.q,options:q.o,answer:q.a,explanation:q.w,note:q.f,lesson:q.lesson};},
      correct:function(q,a){return a===q.answer;},text:esc,explain:designExplanation,
      category:function(q){return q.lesson;},reportTitle:'النتيجة حسب الدرس',
      categoryName:function(k){return 'الدرس '+ar(Number(k)+1)+' · '+m.lessons[k].en;},
      categoryOrder:function(keys){return keys.sort(function(a,b){return Number(a)-Number(b);});}
    };
  }
  function fqView(m){
    var bank=hasContent(m)?pool(m):[];
    if(bank.length<FQ_N)return {html:'<nav class="back"><a href="#/engineering-design-2/module/'+m.id+'">← Module '+m.id+'</a></nav><section dir="rtl" lang="ar"><h2>اختبار الوحدة</h2><div class="q-banner">الاختبار بيفتح لمن محتوى الوحدة يكون جاهز.</div></section>',title:'اختبار الوحدة '+m.id};
    var config=designTimedSettings(m,bank);
    return {html:M37TimedExam.shell(config),title:config.title,mount:function(){M37TimedExam.mount(config);}};
  }
  document.addEventListener('click', function(e){
    var t = e.target; if (!t || !t.closest) return;
    var b = t.closest('.ed2-done');
    if (b){
      var p = loadP(); p[b.getAttribute('data-k')] = true; saveP(p);
      var note = document.createElement('p'); note.className = 'note done-note'; note.style.marginTop = '10px'; note.textContent = '✓ اكتمل';
      b.replaceWith(note); refreshUI(parseInt(b.getAttribute('data-k'), 10)); return;
    }
    var box = t.closest('.ed2-run'); if (!box) return;
    var st = runs.get(box);
    if (t.closest('.ed2-start')){
      var mm = parseInt(box.getAttribute('data-m'), 10), l = parseInt(box.getAttribute('data-l'), 10), part = box.getAttribute('data-part');
      var qs = shuf(cont(byId(mm), l)[part].map(norm));
      st = {m: mm, l: l, part: part, qs: qs, i: 0, score: 0, score0: 0, wrong: [], total: qs.length, log: []};
      runs.set(box, st); runQuestion(box, st); return;
    }
    if (!st) return;
    if (t.closest('.ed2-redo')){ st.qs = st.wrong.slice(); st.wrong = []; st.i = 0; st.score = 0; st.log = []; runQuestion(box, st); return; }
    var opt = t.closest('.q-opt');
    if (opt && !st.answered){
      st.answered = true;
      var q = st.qs[st.i], pick = parseInt(opt.getAttribute('data-orig'), 10), ok = pick === q.a;
      st.log.push({q: q, pick: pick}); if (ok){ st.score++; if (st.qs.length === st.total) st.score0++; } else st.wrong.push(q);
      box.querySelectorAll('.q-opt').forEach(function(x){
        x.disabled = true; var o = parseInt(x.getAttribute('data-orig'), 10);
        if (o === q.a) x.classList.add('correct'); else if (o === pick) x.classList.add('wrong');
      });
      var nb = document.createElement('button'); nb.className = 'btn ed2-next'; nb.type = 'button'; nb.style.marginTop = '10px';
      nb.textContent = (st.i + 1 < st.qs.length) ? 'التالي' : 'شوف النتيجة';
      box.querySelector('.ed2-foot').appendChild(nb); return;
    }
    if (t.closest('.ed2-next')){
      if (st.i + 1 < st.qs.length){ st.i++; runQuestion(box, st); } else runFinish(box, st);
    }
  });
  function ARL(t){ return '<div class="ar-sub" dir="rtl" lang="ar">' + esc(t) + '</div>'; }
  function byId(id){ return MODS.filter(function(m){ return m.id === id; })[0]; }
  function dashboard(){
    var p=loadP();
    var cards=MODS.map(function(m){
      var open=hasContent(m);
      return '<a class="card'+(open?'':' soon site-lock')+'" href="#/engineering-design-2/module/'+m.id+'"><h3>'+en(m.title)+'</h3>'+ARL(m.arTitle)+
        '<span class="badge '+(open?'ready':'wait')+'">'+(open?'المحتوى متاح':'قريباً')+'</span> <span class="badge wait">'+M37UI.lessons(m.lessons.length)+'</span>'+
        (m.notFinal?'<span class="badge wait">خارج الفاينل</span>':'')+(open?'<div class="desc">'+esc(m.ar)+'</div>':'')+'</a>';
    }).join('');
    var rows=MODS.map(function(m){
      var name='الوحدة '+ar(m.id)+' · '+en(m.title), pc=modulePct(m,p);
      if(!hasContent(m))return '<div class="progress-row"><span class="lbl">'+name+'</span><span class="soon-note">لسه ما اترفع ليها محتوى</span></div>';
      return '<div class="progress-row"><span class="lbl">'+name+'</span><span class="p-bar"><div style="width:'+pc+'%"></div></span><span class="pct">'+M37UI.pct(pc)+'</span></div>';
    }).join('');
    var ov=overallPct(p);
    return M37UI.hero('التصميم الهندسي ٢','Mechanical Design II','المقرر','')+
      '<section><h2>تقدّم الوحدات الخمس</h2><div class="progress-row"><span class="lbl"><strong>التقدّم الكلي</strong></span><span class="p-bar"><div style="width:'+ov+'%"></div></span><span class="pct">'+M37UI.pct(ov)+'</span></div>'+rows+
      '<p class="note">بيحسب قراءة الشرح، إكمال مجموعتَي الأسئلة في كل درس، ونتيجة اختبار كل وحدة. كل الوحدات بتدخل في النسبة، والوحدة اللسه ما اتفتحت بتتحسب صفر. التقدّم بيتحفظ في الجهاز دا.</p></section><div class="grid">'+cards+'</div>';
  }
  function cont(m, i){ var c = window.M37_ED2_CONTENT && window.M37_ED2_CONTENT[m.id]; return c ? c[i] : null; }
  function qHtml(list){
    var n = 0, tfHead = false;
    return list.map(function(x){
      var h = '';
      if (x.tf && !tfHead){ tfHead = true; h += '<h4 class="qgroup">صح أو خطأ</h4>'; }
      n++;
      var opts = x.tf ? '' : '<ol class="qo" type="A">' + x.o.map(function(o){ return '<li>' + esc(o) + '</li>'; }).join('') + '</ol>';
      var ans = x.tf ? (x.a ? 'True' : 'False') : 'ABCD'.charAt(x.a) + '. ' + esc(x.o[x.a]);
      return h + '<div class="qq"><div class="qt"><b>' + n + '.</b> ' + esc(x.q) + '</div>' + opts +
        '<details class="ans"><summary>شوف الإجابة</summary><div class="ans-body"><div class="ans-key">' + (x.tf ? ans : ans) + '</div>' +
        '<div class="ar-sub2" dir="rtl" lang="ar">' + designExplanation(x.w) + '</div>' +
        (x.f ? '<div class="qflag" dir="rtl" lang="ar">⚠ ' + esc(x.f) + '</div>' : '') + '</div></details></div>';
    }).join('');
  }
  function slot(label, count, body){
    return '<details class="slot"><summary><span class="lbl">' + label + '</span>' + (count ? '<span class="badge ready">' + count + '</span>' : '') + '</summary><div class="slot-body">' + body + '</div></details>';
  }
  /* a lesson's practice sets open on their own page */
  function pLink(m, i, part, label, n){
    var p = loadP(), sc = p['S' + m.id + '-' + i + '-' + part], done = isDone(p, m, i, part);
    return '<a class="fq-plink" href="#/engineering-design-2/practice/' + m.id + '/' + i + '/' + part + '"><span class="lbl">' + label + '</span>' +
      '<span class="fq-meta">' + (sc ? '<span class="badge ready">أفضل نتيجة ' + M37UI.ratio(sc.score,sc.total) + '</span>' : '') + '<span class="badge ready">' + M37UI.questions(n) + '</span><span class="fq-go" aria-hidden="true">›</span></span></a>';
  }
  function practiceView(m, i, part){
    var c = cont(m, i), l = m.lessons[i];
    if (!c || !l || (part !== 'quiz' && part !== 'extra')) return null;
    var label = part === 'quiz' ? SLOTS[1] : SLOTS[2];
    return '<nav class="back"><a href="#/engineering-design-2/module/' + m.id + '/lesson/' + (i + 1) + '">→ الدرس ' + ar(i+1) + ' · ' + en(l.en) + '</a></nav>' +
      '<section><h2>' + label + '</h2>' + ARL(l.ar) +
      '<p class="note">الدرس ' + ar(i+1) + ' · الوحدة ' + ar(m.id) + ': ' + en(m.title) + '</p>' + runIntro(m, i, part) + '</section>';
  }
  function moduleView(m){
    var lessons = m.lessons.map(function(l, i){
      var c = cont(m, i);
      var rows = SLOTS.map(function(s, k){
        if (c && k === 0) return slot(s, '', '<ul class="exp" dir="rtl" lang="ar">' + c.exp.map(function(t){ return '<li>' + t + '</li>'; }).join('') + '</ul>' + doneBtn(m, i, 'read', 'علّم الشرح كمقروء'));
        if (c && k === 1) return pLink(m, i, 'quiz', s, c.quiz.length);
        if (c && k === 2) return pLink(m, i, 'extra', s, c.extra.length);
        return '<div class="progress-row"><span class="lbl">' + s + '</span>' + SOON + '</div>';
      }).join('');
      var pp = loadP(), nd = PARTS.filter(function(k){ return isDone(pp, m, i, k); }).length;
      var tick = c ? ' <span data-lb="' + i + '" class="badge ' + (nd === 3 ? 'ready' : 'wait') + '" style="vertical-align:middle">' + (nd === 3 ? '✓ ' : '') + M37UI.ratio(nd,3) + '</span>' : '';
      return '<section class="ed2-lesson-anchor" id="ed2-lesson-' + (i+1) + '"><h3 tabindex="-1">' + en(l.en) + tick + '</h3>' + ARL(l.ar) + rows + '</section>';
    }).join('');
    return '<nav class="back"><a href="#/engineering-design-2">→ الوحدات</a></nav>' +
      M37UI.hero(m.title,m.arTitle,'الوحدة '+ar(m.id),'',null,true)+'<section>' +
      (hasContent(m) ? (function(){ var pc = modulePct(m, loadP()); return '<div class="progress-row"><span class="lbl">تقدّم الدروس والاختبار</span><span class="p-bar" id="ed2-modbar"><div style="width:' + pc + '%"></div></span><span class="pct" id="ed2-modpct">' + M37UI.pct(pc) + '</span></div>'; })() : '') +
      (hasContent(m) ? (function(){ var p = loadP(), at = getAttempts()[m.id], eb = p['E' + m.id] != null ? '<span class="badge ready">أفضل نتيجة: ' + M37UI.pct(p['E' + m.id]) + '</span>' : '';
        return '<p><a class="btn" href="#/engineering-design-2/fullquiz/' + m.id + '">اختبار الوحدة (' + M37UI.questions(FQ_N) + ' · ' + ar(FQ_MIN) + ' دقيقة)</a> ' + eb + '</p>' + ((at && at.order && Date.now() < at.endsAt) ? '<p><a href="#/engineering-design-2/fullquiz/' + m.id + '">واصل الاختبار الجاري</a></p>' : ''); })() : '') +
      '<div class="ar ar-box" dir="rtl" lang="ar">' + esc(m.ar) + '</div>' +
      (m.notFinal ? NOTE : '') + '</section>' + lessons;
  }
  function rtl(body){return '<div class="site-route" dir="rtl" lang="ar">'+body+'</div>';}
  return {
    id: "engineering-design-2",
    title: "التصميم الهندسي ٢",
    enTitle: "Mechanical Design II",
    sections: [
      { id: "dashboard", title: "لوحة المقرر", type: "dashboard" },
      { id: "modules",   title: "الوحدات",   type: "modules" }
    ],
    progress: function(){ return MODS.some(hasContent) ? overallPct(loadP()) : null; },
    modules: MODS.map(function(m){ return {id: m.id, title: m.title}; }),
    render: function(parts){
      if (!parts.length) return {html: rtl(dashboard()), title: 'Mechanical Design II'};
      if (parts[0] === 'module' && parts[1]){
        var m = byId(parseInt(parts[1], 10));
        if (m){
          var lesson=parts[2]==='lesson'&&/^\d+$/.test(parts[3]||'')?Number(parts[3]):0;
          return {html:rtl(moduleView(m)),title:'الوحدة '+ar(m.id)+' · '+m.title,mount:lesson?function(){
            var anchor=document.getElementById('ed2-lesson-'+lesson);
            if(anchor)requestAnimationFrame(function(){if(anchor.isConnected){anchor.scrollIntoView({block:'start',behavior:'instant'});anchor.querySelector('h3').focus({preventScroll:true});}});
          }:null};
        }
      }
      if (parts[0] === 'practice' && parts[3]){
        var pm = byId(parseInt(parts[1], 10)), pl = parseInt(parts[2], 10), pv = pm ? practiceView(pm, pl, parts[3]) : null;
        if (pv) return {html: rtl(pv), title: 'تدريب الدرس '+ar(pl+1)+' · الوحدة '+ar(pm.id)};
      }
      if (parts[0] === 'fullquiz' && parts[1]){
        var fm = byId(parseInt(parts[1], 10));
        if (fm) return fqView(fm);
      }
      return null;
    }
  };
})();
