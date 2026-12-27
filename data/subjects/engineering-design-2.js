/* Mechanical Design II (ME 414) subject: module and lesson list, plus its own views (lesson page, practice page, full quiz), drawn through render(parts).
   Content is loaded per module. Module 2 keeps its existing data and attempt format; reviewed banks retain item provenance and scoring metadata. */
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
    {id:4, title:"Sliding Contact Bearings", lecture:"Lecture 4",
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
  var LABELS = {quiz:'أسئلة التدريب', extra:'أسئلة إضافية'};
  function ar(n){return M37UI.digits(n);}
  function en(t){return '<bdi lang="en" dir="ltr">'+esc(t)+'</bdi>';}
  var SOON = '<span class="soon-note" dir="rtl" lang="ar">قريباً</span>';
  var PKEY = 'm37:ed2:progress';
  var PARTS = M37CourseMeta.designParts;
  function loadP(){ try{ return JSON.parse(localStorage.getItem(PKEY)) || {}; }catch(e){ return {}; } }
  function saveP(p){ try{ localStorage.setItem(PKEY, JSON.stringify(p)); return true; }catch(e){ return false; } }
  function hasContent(m){ return M37CourseMeta.designReady(m.id); }
  function reviewed(id){return M37ED2Reviewed.get(id);}
  function isDone(p, m, i, part){ return !!p[m.id + '-' + i + '-' + part]; }
  var FQ_MIN = 60, FQ_N = 50, AKEY = 'm37:ed2:attempt';
  function modulePct(m, p){
    return hasContent(m) ? M37CourseMeta.designModuleProgress(m.id,p) : 0;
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
    var bank=reviewed(m.id);
    if(bank)return M37ED2Reviewed.examPool(bank).map(M37ED2Reviewed.normalize);
    var out = [];
    (window.M37_ED2_CONTENT[m.id] || []).forEach(function(L, i){
      L.quiz.concat(L.extra).forEach(function(x){ var n = norm(x); n.lesson = i; out.push(n); });
    });
    return out;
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
      expl(q) + (q.f ? '<div class="qflag" dir="rtl" lang="ar">⚠ ' + esc(q.f) + '</div>' : '') + '</div>';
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
    var stageHeading=st.a11y?' role="heading" aria-level="3" tabindex="-1" aria-describedby="ed2-practice-position"':'';
    box.innerHTML = '<div class="q-progress"'+(st.a11y?' id="ed2-practice-position"':'')+'>السؤال ' + ar(st.i + 1) + ' من ' + ar(st.qs.length) + '</div>' +
      '<div class="p-bar" style="margin-bottom:12px"><div style="width:' + (st.i / st.qs.length * 100) + '%"></div></div>' +
      (q.tf ? '<div class="cat-tag">صح أو خطأ</div>' : '') +
      '<div class="q-question" lang="en" dir="ltr" style="font-size:1rem"'+stageHeading+'>' + esc(q.q) + '</div><div class="ed2-opts">' +
      order.map(function(j){ return '<button class="q-opt" lang="en" dir="ltr" type="button" data-orig="' + j + '">' + esc(q.o[j]) + '</button>'; }).join('') +
      '</div><div class="ed2-foot">'+(st.a11y?'<p class="note ed2-practice-feedback" id="ed2-practice-feedback"></p>':'')+'</div>';
    if(st.a11y)box.querySelector('.q-question').focus();
  }
  function runFinish(box, st){
    var m = byId(st.m), key = st.m + '-' + st.l + '-' + st.part, p = loadP(), prev = p['S' + key];
    p['S' + key] = {score: (prev && prev.score > st.score0) ? prev.score : st.score0, total: st.total};
    p[key] = true; saveP(p);
    var stageHeading=st.a11y?' role="heading" aria-level="3" tabindex="-1"':'';
    var c = cont(m, st.l), acts = [];
    if (st.part === 'quiz' && c && c.extra && c.extra.length) acts.push({href:'#/engineering-design-2/practice/' + st.m + '/' + st.l + '/extra', label:'الأسئلة الإضافية'});
    else if (st.l + 1 < m.lessons.length) acts.push({href:'#/engineering-design-2/module/' + st.m + '/lesson/' + (st.l + 2), label:'الدرس التالي'});
    else acts.push({href:'#/engineering-design-2/fullquiz/' + st.m, label:'اختبار الوحدة'});
    if (st.wrong.length) acts.push({label:'راجع الأخطاء (' + ar(st.wrong.length) + ')', ghost:true, cls:'ed2-redo'});
    acts.push({label:'أعد التدريب', ghost:true, cls:'ed2-start'});
    acts.push({href:'#/engineering-design-2/module/' + st.m + '/lesson/' + (st.l + 1), label:'صفحة الدرس', link:true});
    box.innerHTML = '<div class="q-result"><div class="q-score"'+stageHeading+'>' + M37UI.ratio(st.score,st.qs.length) + '</div><p>' + M37UI.pct(Math.round(st.score / st.qs.length * 100)) + '</p>' +
      M37UI.resultActions(acts) + '</div>' +
      '<h3 style="text-align:right;margin-top:14px">مراجعة الإجابات</h3><div class="q-review">' + (st.log || []).map(function(e, n){ return revItem(e.q, e.pick, n); }).join('') + '</div>';
    if(st.a11y)box.querySelector('.q-score').focus();
  }
  var runs = new WeakMap();
  /* ----- full timed module quiz ----- */
  function getAttempts(){ try{ return JSON.parse(localStorage.getItem(AKEY)) || {}; }catch(e){ return {}; } }
  function putAttempt(mid, a){ var all = getAttempts(); if (a) all[mid] = a; else delete all[mid]; try{ localStorage.setItem(AKEY, JSON.stringify(all)); return true; }catch(e){ return false; } }
  function newAttempt(bank,review){
    var order = review ? M37ED2Reviewed.draw(bank,review.quota,shuf) : shuf(bank.map(function(_, i){ return i; })).slice(0, FQ_N);
    if(!order)return null;
    var optOrder = {};
    order.forEach(function(qi){ optOrder[qi] = bank[qi].tf ? [0, 1] : shuf(bank[qi].o.map(function(_, j){ return j; })); });
    return {order: order, optOrder: optOrder, answers: {}, flags: {}, bank: bank.length, revision: review ? review.version : undefined, endsAt: Date.now() + FQ_MIN * 60000};
  }
  function reviewedAttemptValid(a,bank,review){
    if(a.revision!==review.version || !M37ED2Reviewed.isDraw(bank,review.quota,a.order))return false;
    function validMap(obj,validValue){
      return obj && !Array.isArray(obj) && typeof obj==='object' && Object.entries(obj).every(function([k,v]){
        var pos=Number(k);return Number.isInteger(pos)&&String(pos)===k&&pos>=0&&pos<FQ_N&&validValue(v,bank[a.order[pos]]);
      });
    }
    return validMap(a.answers,function(ans,q){return Number.isInteger(ans)&&ans>=0&&ans<q.o.length;})&&validMap(a.flags,function(flag){return flag===true;});
  }
  function designTimedSettings(m, bank){
    var review=reviewed(m.id);
    return {
      key:'ed2:'+m.id, size:FQ_N, minutes:FQ_MIN,
      title:'اختبار الوحدة '+M37TimedExam.ar(m.id)+' · التصميم الهندسي ٢',
      back:'#/engineering-design-2/module/'+m.id, backLabel:'صفحة الوحدة '+M37TimedExam.ar(m.id),
      load:function(){return getAttempts()[m.id];},
      valid:function(a){return M37TimedExam.validDraw(a,bank.length,FQ_N,function(i){return bank[i].o.length;})&&(!review||reviewedAttemptValid(a,bank,review));},
      create:function(){return newAttempt(bank,review);},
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
    var bank=hasContent(m)?pool(m):[], reviewedBank=reviewed(m.id);
    var inconsistent=reviewedBank&&(reviewedBank.quota.reduce(function(a,b){return a+b;},0)!==FQ_N||reviewedBank.items.filter(function(q){return q.timed_eligible===true;}).length!==bank.length);
    if(bank.length<FQ_N||inconsistent)return {html:'<nav class="back"><a href="#/engineering-design-2/module/'+m.id+'">← Module '+m.id+'</a></nav><section dir="rtl" lang="ar"><h2>اختبار الوحدة</h2><div class="q-banner">الاختبار بيفتح لمن محتوى الوحدة يكون جاهز.</div></section>',title:'اختبار الوحدة '+m.id};
    var config=designTimedSettings(m,bank);
    return {html:M37TimedExam.shell(config),title:config.title,mount:function(){M37TimedExam.mount(config);}};
  }
  document.addEventListener('click', function(e){
    var t = e.target; if (!t || !t.closest) return;
    var box = t.closest('.ed2-run'); if (!box) return;
    var st = runs.get(box);
    if (t.closest('.ed2-start')){
      var mm = parseInt(box.getAttribute('data-m'), 10), l = parseInt(box.getAttribute('data-l'), 10), part = box.getAttribute('data-part');
      var c=cont(byId(mm),l);
      var newer=!!reviewed(mm), qs = shuf(newer?c[part]:c[part].map(norm));
      if(!qs.length)return;
      st = {m: mm, l: l, part: part, a11y: newer, qs: qs, i: 0, score: 0, score0: 0, wrong: [], total: qs.length, log: []};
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
      nb.textContent = (st.i + 1 < st.qs.length) ? 'السؤال التالي' : 'عرض النتيجة';
      box.querySelector('.ed2-foot').appendChild(nb);
      if(st.a11y){
        box.querySelector('#ed2-practice-feedback').textContent=ok?'إجابتك صح':'إجابتك خطأ';
        nb.setAttribute('aria-describedby','ed2-practice-feedback');nb.focus();
      }
      return;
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
        (open?'<div class="desc">'+esc(m.ar)+'</div>':'')+'</a>';
    }).join('');
    var rows=MODS.map(function(m){
      var name='الوحدة '+ar(m.id)+' · '+en(m.title), pc=modulePct(m,p);
      if(!hasContent(m))return '<div class="progress-row"><span class="lbl">'+name+'</span><span class="soon-note">لم يُنشر محتوى هذه الوحدة بعد</span></div>';
      return '<div class="progress-row"><span class="lbl">'+name+'</span><span class="p-bar"><div style="width:'+pc+'%"></div></span><span class="pct">'+M37UI.pct(pc)+'</span></div>';
    }).join('');
    var ov=overallPct(p);
    return M37UI.hero('التصميم الهندسي ٢','Mechanical Design II','المقرر','')+
      '<section><h2>تقدّم الوحدات الخمس</h2><div class="progress-row"><span class="lbl"><strong>التقدّم الكلي</strong></span><span class="p-bar"><div style="width:'+ov+'%"></div></span><span class="pct">'+M37UI.pct(ov)+'</span></div>'+rows+
      '<p class="note">بيحسب إكمال مجموعتَي الأسئلة في كل درس، ونتيجة اختبار كل وحدة. كل الوحدات بتدخل في النسبة، والوحدة اللسه ما اتفتحت بتتحسب صفر. التقدّم بيتحفظ في الجهاز دا.</p></section><div class="grid">'+cards+'</div>';
  }
  function cont(m, i){
    var bank=reviewed(m.id);
    if(bank)return M37ED2Reviewed.practice(bank,i);
    var c = window.M37_ED2_CONTENT && window.M37_ED2_CONTENT[m.id]; return c ? c[i] : null;
  }
  function bankPath(m){return '#/engineering-design-2/bank/'+m.id;}
  function refPath(m){return '#/engineering-design-2/references/'+m.id;}
  function orderedOptions(o){return '<ol class="qo ed2-english" type="A" dir="ltr" lang="en">'+o.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ol>';}
  function studyItem(q){
    var ok=M37ED2Reviewed.key(q), choices=M37ED2Reviewed.options(q), original=q.kind==='original';
    var key=ok?(q.format==='TF'?(q.a?'True':'False'):'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[q.a]+'. '+choices[q.a]):'';
    var label=original?'من الاختبار الأصلي':q.kind==='adapted'?'صياغة منفصلة من سؤال أصلي':'سؤال إضافي';
    var page=q.source_pdf_page||q.source_quiz_page, end=q.source_quiz_end_page;
    var originalLocator=original&&page?(q.source_file?' · '+esc(q.source_file):'')+' · صفحة '+esc(ar(page))+(end&&end!==page?'–'+esc(ar(end)):''):'';
    return '<article class="qq ed2-bank-card" data-kind="'+(original?'original':q.kind==='adapted'?'adapted':'authored')+'" data-scored="'+ok+'"><p class="ed2-bank-label">'+label+originalLocator+(ok?'':' <strong>· للمراجعة بدون درجات</strong>')+'</p>'+
      '<div class="qt ed2-english" dir="ltr" lang="en">'+esc(q.q)+'</div>'+orderedOptions(choices)+
      '<details class="ans"><summary>'+(ok?'أظهر الإجابة والشرح':'أظهر سبب عدم التصحيح')+'</summary><div class="ans-body">'+
      (ok?'<div class="ans-key ed2-english" dir="ltr" lang="en">'+esc(key)+'</div>':'')+
      '<p class="ed2-feedback">'+designExplanation(ok?q.w:q.review_only_explanation_ar)+'</p>'+(q.source?'<p class="note ed2-source">المرجع: '+en(q.source)+'</p>':'')+'</div></details></article>';
  }
  function selectOptions(m,l){
    return '<option value="0"'+(!l?' selected':'')+'>كل الدروس</option>'+m.lessons.map(function(z,i){return '<option value="'+(i+1)+'"'+(l===i+1?' selected':'')+'>'+ar(i+1)+' · '+esc(z.en)+'</option>';}).join('');
  }
  function bankResults(m,bank,mode,lesson){
    var rows=bank.items.filter(function(q){return mode!=='originals'||q.kind==='original';});
    if(lesson)rows=rows.filter(function(q){return q.lesson===lesson;});
    var total=rows.length, graded=rows.filter(M37ED2Reviewed.key).length;
    var summary=total?M37UI.questions(total)+(graded!==total?' · '+ar(total-graded)+' للمراجعة بدون درجات':''):
      'لا توجد أسئلة من الاختبار الأصلي ضمن هذا الاختيار. اعرض «كل الأسئلة» أو اختر درسًا آخر.';
    var first=true;
    var html=m.lessons.map(function(z,i){
      var list=rows.filter(function(q){return q.lesson===i+1;});if(!list.length)return '';
      var open=first?' open':''; first=false;
      return '<details class="ed2-bank-lesson"'+open+'><summary><span>'+ar(i+1)+' · '+en(z.en)+'</span><span class="badge wait">'+M37UI.questions(list.length)+'</span></summary><div class="ed2-bank-items">'+list.map(studyItem).join('')+'</div></details>';
    }).join('');
    return {summary:summary,html:html};
  }
  function focusStudyHeading(area){
    /* The source link is removed by the router. Restore focus without changing its scroll. */
    var heading=area.closest('.site-route').querySelector('.site-hero h1');
    heading.tabIndex=-1;heading.focus({preventScroll:true});
  }
  function bankView(m,lesson){
    var bank=reviewed(m.id);
    if(!bank)return null;
    var original=bank.items.filter(function(q){return q.kind==='original';}).length, initial=bankResults(m,bank,'all',lesson);
    var html='<nav class="back"><a href="#/engineering-design-2/module/'+m.id+(lesson?'/lesson/'+lesson:'')+'">→ صفحة الوحدة '+ar(m.id)+'</a></nav>'+
      M37UI.hero('بنك الأسئلة',m.title,'الوحدة '+ar(m.id),'')+'<section class="ed2-bank">'+
      '<div class="ed2-bank-controls"><div class="ed2-filter" role="group" aria-label="نوع الأسئلة">'+
      '<button class="btn" data-ed2-filter="all" type="button" aria-pressed="true">كل الأسئلة <span>'+ar(bank.items.length)+'</span></button>'+
      '<button class="btn ghost" data-ed2-filter="originals" type="button" aria-pressed="false">أسئلة الاختبار الأصلية فقط <span>'+ar(original)+'</span></button></div>'+
      '<label class="ed2-lesson-select" for="ed2-pick-lesson">عرض حسب الدرس<select id="ed2-pick-lesson">'+selectOptions(m,lesson)+'</select></label></div>'+
      '<p class="note">للمذاكرة. العرض دا ما بغيّر درجات التدريب أو أسئلة اختبار الوحدة.</p><div id="ed2-bank-results"><p class="note ed2-bank-count" role="status">'+initial.summary+'</p><div class="ed2-bank-list">'+initial.html+'</div></div></section>';
    return {html:rtl(html),title:'بنك الأسئلة · الوحدة '+ar(m.id),mount:function(){
      var area=document.querySelector('.ed2-bank'), status=area.querySelector('.ed2-bank-count'), list=area.querySelector('.ed2-bank-list'), select=area.querySelector('select'), mode='all';
      focusStudyHeading(area);
      var filters=area.querySelectorAll('[data-ed2-filter]');
      var render=function(){
        var result=bankResults(m,bank,mode,Number(select.value));
        list.innerHTML=result.html;
        if(status.textContent!==result.summary)status.textContent=result.summary;
      };
      filters.forEach(function(button){button.addEventListener('click',function(){
        if(mode===button.dataset.ed2Filter)return;
        mode=button.dataset.ed2Filter;filters.forEach(function(b){var on=b===button;b.setAttribute('aria-pressed',on);b.classList.toggle('ghost',!on);});render();
      });});
      select.addEventListener('change',render);
    }};
  }
  function referenceView(m){
    var bank=reviewed(m.id);if(!bank||!bank.references?.length&&!bank.supplement?.length)return null;
    var groups=new Map();
    (bank.references||[]).forEach(function(r){var k=r.source_pdf||r.source;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r);});
    var refs=Array.from(groups.entries()).map(function([source,entries]){
      return '<details class="ed2-bank-lesson"><summary><span>'+en(source)+'</span><span class="badge wait">'+ar(entries.length)+'</span></summary><div class="ed2-bank-items">'+entries.map(function(r){
        var id=r.source_id||r.reference_id, p=r.exact_stem||r.prompt||r.prompt_or_index_text||r.topic;
        return '<article class="qq ed2-bank-card"><div class="qt ed2-english" lang="en" dir="ltr">'+esc(p)+'</div>'+(r.ordered_choices?orderedOptions(r.ordered_choices):'')+
          '<p class="note">'+en(id)+' · صفحات الملف '+esc(ar(r.pdf_pages))+(r.printed_pages||r.printed_locator?' · ترقيم المرجع '+en(r.printed_pages||r.printed_locator):'')+'</p></article>';
      }).join('')+'</div></details>';
    }).join('');
    var supplement=(bank.supplement||[]).map(function(url){
      var verified;try{verified=new URL(url);}catch(_){return '';}
      var label={'www.skf.com':'SKF: Static load selection','www.jtekt.co.jp':'JTEKT / Koyo: Dynamic equivalent bearing load'}[verified.hostname];
      if(verified.protocol!=='https:'||!label||verified.username||verified.password)return '';
      return '<p><a class="btn ghost" href="'+esc(verified.href).replace(/"/g,'&quot;')+'" target="_blank" rel="noopener noreferrer">'+en(label)+'</a></p>';
    }).join('');
    return {html:rtl('<nav class="back"><a href="#/engineering-design-2/module/'+m.id+'">→ صفحة الوحدة '+ar(m.id)+'</a></nav>'+M37UI.hero('مراجع للمذاكرة',m.title,'الوحدة '+ar(m.id),'')+'<section class="ed2-reference">'+'<p class="note">المراجع دي منفصلة عن بنك الأسئلة. ما بتتحسب درجات وما بتظهر في الاختبار.</p>'+refs+supplement+'</section>'),title:'مراجع الوحدة '+ar(m.id),mount:function(){focusStudyHeading(document.querySelector('.ed2-reference'));}};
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
    var label = LABELS[part];
    return '<nav class="back"><a href="#/engineering-design-2/module/' + m.id + '/lesson/' + (i + 1) + '">→ الدرس ' + ar(i+1) + ' · ' + en(l.en) + '</a></nav>' +
      '<section><h2>' + label + '</h2>' + ARL(l.ar) +
      '<p class="note">الدرس ' + ar(i+1) + ' · الوحدة ' + ar(m.id) + ': ' + en(m.title) + '</p>' + runIntro(m, i, part) + '</section>';
  }
  function moduleView(m){
    var bank=reviewed(m.id);
    var lessons = m.lessons.map(function(l, i){
      var c = cont(m, i);
      var rows = PARTS.map(function(part){
        var label = LABELS[part];
        if (c) return pLink(m, i, part, label, c[part].length);
        return '<div class="progress-row"><span class="lbl">' + label + '</span>' + SOON + '</div>';
      }).join('');
      var pp = loadP(), nd = PARTS.filter(function(k){ return isDone(pp, m, i, k); }).length;
      var complete = nd === PARTS.length;
      var tick = c ? ' <span class="badge ' + (complete ? 'ready' : 'wait') + '" style="vertical-align:middle">' + (complete ? '✓ ' : '') + M37UI.ratio(nd,PARTS.length) + '</span>' : '';
      return '<section class="ed2-lesson-anchor" id="ed2-lesson-' + (i+1) + '"><h3 tabindex="-1">' + en(l.en) + tick + '</h3>' + ARL(l.ar) + rows + (bank?'<a class="ed2-browse-link" href="'+bankPath(m)+'/'+(i+1)+'">تصفّح أسئلة الدرس</a>':'') + '</section>';
    }).join('');
    return '<nav class="back"><a href="#/engineering-design-2">→ الوحدات</a></nav>' +
      M37UI.hero(m.title,m.arTitle,'الوحدة '+ar(m.id),'',null,true)+'<section>' +
      (hasContent(m) ? (function(){ var pc = modulePct(m, loadP()); return '<div class="progress-row"><span class="lbl">تقدّم الدروس والاختبار</span><span class="p-bar" id="ed2-modbar"><div style="width:' + pc + '%"></div></span><span class="pct" id="ed2-modpct">' + M37UI.pct(pc) + '</span></div>'; })() : '') +
      (hasContent(m) ? (function(){ var p = loadP(), at = getAttempts()[m.id], eb = p['E' + m.id] != null ? '<span class="badge ready">أفضل نتيجة: ' + M37UI.pct(p['E' + m.id]) + '</span>' : '';
        return '<p><a class="btn" href="#/engineering-design-2/fullquiz/' + m.id + '">اختبار الوحدة (' + M37UI.questions(FQ_N) + ' · ' + ar(FQ_MIN) + ' دقيقة)</a> ' + eb + '</p>' + ((at && at.order && Date.now() < at.endsAt) ? '<p><a href="#/engineering-design-2/fullquiz/' + m.id + '">واصل الاختبار الجاري</a></p>' : ''); })() : '') +
      '<div class="ar ar-box" dir="rtl" lang="ar">' + esc(m.ar) + '</div>' +
      (bank?'<div class="ed2-bank-actions"><a class="btn ghost" href="'+bankPath(m)+'">تصفّح بنك الأسئلة</a>'+(bank.references?.length||bank.supplement?.length?'<a class="btn ghost" href="'+refPath(m)+'">مراجع للمذاكرة</a>':'')+'</div>':'')+'</section>' + lessons;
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
      if (parts[0] === 'bank' && parts[1]){
        var bm=byId(Number(parts[1])), bl=Number(parts[2]);
        if(bm)return bankView(bm,Number.isInteger(bl)&&bl>=1&&bl<=bm.lessons.length?bl:0);
      }
      if (parts[0] === 'references' && parts[1]){
        var rm=byId(Number(parts[1]));if(rm)return referenceView(rm);
      }
      if (parts[0] === 'fullquiz' && parts[1]){
        var fm = byId(parseInt(parts[1], 10));
        if (fm) return fqView(fm);
      }
      return null;
    }
  };
})();
