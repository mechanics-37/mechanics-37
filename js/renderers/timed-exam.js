/* Shared timed exam UI. Each course owns its draw, answers, scoring and storage format. */
var M37TimedExam = (function(){
  'use strict';
  var closeActive, fallback = new Map();
  var ar = function(n){ return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];}); };
  function stop(){ if(closeActive)closeActive();closeActive=null; }
  function shell(settings){
    return '<div class="hmc m37-timed" dir="rtl" lang="ar"><nav class="hmc-back" aria-label="الرجوع"><a href="'+settings.back+'">→ '+esc(settings.backLabel)+'</a></nav>'+
      '<header class="hmc-hero compact"><p class="hmc-kicker">اختبار موقّت</p><h1>'+esc(settings.title)+'</h1><p class="hmc-note">'+M37UI.questions(settings.size)+' · '+ar(settings.minutes)+' دقيقة</p></header><div class="hmc-run" data-timed-run></div></div>';
  }
  function mount(settings){
    var box=document.querySelector('[data-timed-run]');if(!box)return;
    stop();
    var timer=null, completed=false, ready=false;
    var raw=fallback.has(settings.key)?fallback.get(settings.key):settings.load();
    var attempt=raw&&settings.valid(raw)?raw:null;
    var changedBank=!!raw&&!attempt;
    var canSave=!fallback.has(settings.key), n=settings.size;
    var one=function(s){return box.querySelector(s);};
    var clearClock=function(){clearInterval(timer);timer=null;};
    closeActive=function(){clearClock();if(observer)observer.disconnect();};
    var head=document.getElementById('site-head');
    var syncHeader=function(){box.style.setProperty('--timed-header', Math.ceil(head.getBoundingClientRect().height)+'px');};
    var observer=typeof ResizeObserver==='function'?new ResizeObserver(syncHeader):null;
    if(observer)observer.observe(head);syncHeader();
    function persist(){
      canSave=settings.save(attempt);
      if(canSave)fallback.delete(settings.key);else fallback.set(settings.key,attempt);
      var note=one('.timed-save');if(note)note.textContent=canSave?'إجاباتك والوقت بيتحفظوا على الجهاز دا.':'الحفظ على الجهاز غير متاح. المحاولة بتستمر في الصفحة المفتوحة.';
    }
    function count(){return Object.keys(attempt.answers).length;}
    function current(){return settings.item(attempt.order[attempt.at]);}
    function focus(sel,scroll){var p=one(sel);if(!p)return;if(scroll)p.scrollIntoView({block:'start',behavior:'instant'});p.focus({preventScroll:true});}
    var control=function(action,text,cls){return '<button class="btn '+(cls||'')+'" type="button" data-timed-action="'+action+'">'+text+'</button>';};
    function intro(focused){
      ready=false;completed=false;
      box.innerHTML='<section class="hmc-practice timed-intro"><h2 class="hmc-heading" tabindex="-1">قبل البدء</h2><ul><li>'+M37UI.questions(n)+' في '+ar(settings.minutes)+' دقيقة.</li><li>المؤقّت بيبدأ لما تضغط «ابدأ الاختبار»، وما بيقف لو طلعت من الصفحة.</li><li>بتقدر ترجع لأي سؤال أو تعلّمو بعلامة «راجع لاحقاً» قبل التسليم.</li><li>بتشوف النتيجة والإجابات والشرح بعد التسليم.</li>'+ (settings.extra?'<li>'+esc(settings.extra)+'</li>':'') +'</ul>'+
        (changedBank?'<p class="hmc-note">بنك الأسئلة اتحدّث. ابدأ محاولة جديدة؛ نتائجك السابقة زي ما هي.</p>':'')+
        (attempt?'<p class="hmc-note">عندك محاولة جارية، والمُؤقّت شغّال. الوقت المتبقي: <bdi dir="ltr" class="timed-left" role="timer"></bdi>.</p>':'')+
        control(attempt?'resume':'start',attempt?'واصل الاختبار':'ابدأ الاختبار')+'</section>';
      if(attempt)watchClock();
      if(focused){window.scrollTo({top:0,behavior:'instant'});focus('[data-timed-action=start]',false);}
    }
    function jumpGrid(){
      return attempt.order.map(function(_,i){
        var cur=i===attempt.at, ans=attempt.answers[i]!=null, flag=attempt.flags[i]===true;
        return '<button class="hmc-jump'+(ans?' is-answered':'')+'" type="button" data-timed-action="jump" data-pos="'+i+'"'+(cur?' aria-current="step"':'')+
          ' aria-label="السؤال '+ar(i+1)+'، '+(ans?'مجاب':'بدون إجابة')+(flag?'، معلّم للمراجعة':'')+'"><bdi>'+ar(i+1)+'</bdi>'+(flag?'<span class="hmc-jump-mark" aria-hidden="true">⚑</span>':'')+'</button>';
      }).join('');
    }
    function marked(){var k=Object.keys(attempt.flags).length;return k?ar(k)+' ⚑':'';}
    function media(q){return (q.diagram||'')+(q.code?'<div class="code">'+esc(q.code)+'</div>':'');}
    function label(q,j,choices){return '<bdi>'+('ABCDEFGHIJKLMNOPQRSTUVWXYZ'[choices.indexOf(j)]||'')+'. '+settings.text(q.options[j])+'</bdi>';}
    function showQuestion(scroll){
      var q=current(), p=attempt.at, val=attempt.answers[p], opt=attempt.optOrder[attempt.order[p]];
      box.innerHTML='<div class="timed-clock"><span>الوقت المتبقي</span><bdi class="timed-left" dir="ltr" role="timer" aria-label="الوقت المتبقي"></bdi></div><div class="hmc-practice">'+
        '<div class="hmc-tracker"><p>السؤال '+ar(p+1)+' من '+ar(n)+'</p><p class="hmc-answered" role="status">أجبت عن '+ar(count())+' من '+ar(n)+'</p></div><progress class="hmc-progress" value="'+count()+'" max="'+n+'" aria-label="الأسئلة المجاب عنها"></progress>'+
        '<div class="hmc-exam-tools"><details class="hmc-jump-panel"><summary>أرقام الأسئلة<span class="hmc-flag-count">'+marked()+'</span></summary><p class="hmc-jump-key"><span class="hmc-key-answered">مجاب</span><span>⚑ للمراجعة</span></p><nav class="hmc-jump-grid" aria-label="انتقل إلى سؤال">'+jumpGrid()+'</nav></details>'+
        '<button class="btn ghost hmc-flag" type="button" data-timed-action="flag" aria-pressed="'+Boolean(attempt.flags[p])+'"><span aria-hidden="true">⚑</span> راجع لاحقاً</button></div>'+
        (settings.subtitle?settings.subtitle(q):'')+
        '<fieldset class="hmc-question" lang="en" dir="ltr"><legend class="hmc-heading" tabindex="-1">'+settings.text(q.q)+'</legend>'+media(q)+
        (q.typed?'<label class="matlab-type-label">Block name<input class="matlab-type-input timed-answer" type="text" dir="ltr" maxlength="64" autocomplete="off" autocapitalize="off" spellcheck="false"></label>':
          '<div class="hmc-options">'+opt.map(function(j,i){return '<label class="hmc-option"><input class="timed-answer" type="radio" name="timed-answer" value="'+j+'"'+(val===j?' checked':'')+'><span class="hmc-letter" aria-hidden="true">'+'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i]+'</span><span>'+settings.text(q.options[j])+'</span></label>';}).join('')+'</div>')+'</fieldset>'+
        '<div class="hmc-actions"><button class="btn ghost" type="button" data-timed-action="prev"'+(!p?' disabled':'')+'>السؤال السابق</button><button class="btn" type="button" data-timed-action="next"'+(p===n-1?' disabled':'')+'>السؤال التالي</button>'+control('submit','تسليم الاختبار','ghost hmc-submit')+'</div>'+
        '<div class="hmc-confirm" hidden><p>عدد الأسئلة دون إجابة: <bdi></bdi>. هل تريد تسليم الاختبار؟</p>'+control('confirm','تأكيد التسليم')+' '+control('cancel','العودة إلى الأسئلة','ghost')+'</div><p class="hmc-note timed-save">'+
        (canSave?'إجاباتك والوقت بيتحفظوا على الجهاز دا.':'الحفظ على الجهاز غير متاح. المحاولة بتستمر في الصفحة المفتوحة.')+'</p></div>';
      if(q.typed&&typeof val==='string')one('.timed-answer').value=val;
      enhanceCodeBlocks();tick();
      if(scroll&&!completed){
        one('.hmc-practice').scrollIntoView({block:'start',behavior:'instant'});
        focus('.hmc-question .hmc-heading',false);
      }
    }
    function refreshStatus(){
      one('.hmc-answered').textContent='أجبت عن '+ar(count())+' من '+ar(n);
      one('.hmc-progress').value=count();one('.hmc-jump-grid').innerHTML=jumpGrid();
      one('.hmc-flag-count').textContent=marked();one('.hmc-flag').setAttribute('aria-pressed',Boolean(attempt.flags[attempt.at]));
      one('.hmc-confirm').hidden=true;
    }
    function launch(){
      if(ready)return;
      if(!attempt){
        attempt=settings.create();if(!attempt){if(!one('[role=alert]'))one('.timed-intro').insertAdjacentHTML('beforeend','<p role="alert">تعذّر تجهيز نموذج الاختبار. نتائجك السابقة زي ما هي.</p>');return;}
      }
      var p=attempt.at;attempt.at=Number.isInteger(p)?Math.min(n-1,Math.max(0,p)):0;
      attempt.answers=attempt.answers||{};attempt.flags=attempt.flags||{};
      ready=true;persist();showQuestion(true);watchClock();
    }
    function watchClock(){clearClock();tick();if(!completed)timer=setInterval(tick,250);}
    function tick(){
      if(!attempt||completed||!box.isConnected)return;
      var ms=attempt.endsAt-Date.now();
      if(ms<=0){ready=true;submit(true);return;}
      var s=Math.ceil(ms/1000), val=ar(Math.floor(s/60)+':'+String(s%60).padStart(2,'0'));
      var time=one('.timed-left');if(time.textContent!==val)time.textContent=val;
    }
    function submit(automatic){
      if(completed||!ready)return;
      completed=true;clearClock();
      var per={}, correct=0, answered=count();
      var review=attempt.order.map(function(qi,p){
        var q=settings.item(qi), yours=attempt.answers[p], ok=settings.correct(q,yours), opts=attempt.optOrder[qi];
        if(ok)correct++;
        var key=settings.category(q);per[key]=per[key]||{ok:0,n:0};per[key].n++;if(ok)per[key].ok++;
        var verdict=ok?'صح':yours==null?'ما جاوبت':'خطأ';
        return '<details class="hmc-review-item"><summary><span class="hmc-review-meta"><span class="hmc-verdict '+(ok?'right':'miss')+'">'+verdict+'</span></span><span lang="en" dir="ltr">'+ar(p+1)+'. '+settings.text(q.q)+'</span></summary>'+
          '<div class="hmc-review-body">'+media(q)+'<p class="hmc-review-answer"><strong>الإجابة الصحيحة: </strong>'+(q.typed?'<bdi>'+esc(q.model)+'</bdi>':label(q,q.answer,opts))+'</p>'+
          (yours!=null&&!ok?'<p class="hmc-your-answer"><strong>إجابتك: </strong>'+(q.typed?'<bdi>'+esc(yours)+'</bdi>':label(q,yours,opts))+'</p>':'')+
          (q.explanation?'<p class="hmc-explain" dir="rtl" lang="ar">'+(settings.explain||esc)(q.explanation)+'</p>':'')+(q.note?'<p class="qflag" dir="rtl">'+esc(q.note)+'</p>':'')+'</div></details>';
      }).join('');
      var pct=Math.round(correct/n*100), stored=settings.finish(pct);if(stored)fallback.delete(settings.key);else fallback.set(settings.key,null);
      var rows=settings.categoryOrder(Object.keys(per)).map(function(k){var v=per[k];return '<div class="progress-row"><span class="lbl">'+esc(settings.categoryName(k))+'</span><span class="p-bar"><span style="display:block;height:100%;width:'+Math.round(v.ok/v.n*100)+'%"></span></span><bdi class="pct">'+ar(v.ok)+' / '+ar(v.n)+'</bdi></div>';}).join('');
      box.innerHTML='<header class="hmc-result"><div><p class="hmc-kicker">النتيجة'+(automatic?' · الوقت انتهى':'')+'</p><h2 class="hmc-heading" tabindex="-1">'+M37UI.ratio(correct,n)+'</h2><p><bdi dir="ltr">'+M37UI.pct(pct)+'</bdi></p></div></header>'+
        M37UI.resultActions([{href:settings.back,label:'→ '+esc(settings.backLabel)},{label:'أعد الاختبار',ghost:true,attrs:'data-timed-action="retry"'}])+
        '<ul class="hmc-exam-summary" aria-label="تفاصيل النتيجة"><li>صح: '+ar(correct)+'</li><li>خطأ: '+ar(answered-correct)+'</li><li>بدون إجابة: '+ar(n-answered)+'</li></ul>'+
        (!stored?'<p class="hmc-note">الحفظ على الجهاز غير متاح، النتيجة ما اتحفظت.</p>':'')+
        '<details class="timed-breakdown"><summary>'+esc(settings.reportTitle)+'</summary>'+rows+'</details><h3 class="hmc-section-title">مراجعة الإجابات</h3><div class="hmc-review">'+review+'</div>';
      enhanceCodeBlocks();window.scrollTo({top:0,behavior:'instant'});focus('.hmc-heading',false);
    }
    box.addEventListener('click',function(e){
      var b=e.target.closest('[data-timed-action]');if(!b||b.disabled)return;
      var a=b.dataset.timedAction;
      if(a==='retry'&&completed){attempt=null;changedBank=false;intro(true);return;}
      if(a==='start'||a==='resume'){launch();return;}
      if(!ready||completed)return;
      if(Date.now()>=attempt.endsAt){submit(true);return;}
      if(a==='flag'){var p=attempt.at;if(attempt.flags[p])delete attempt.flags[p];else attempt.flags[p]=true;persist();refreshStatus();return;}
      if(a==='jump'||a==='prev'||a==='next'){
        var pos=a==='jump'?Number(b.dataset.pos):attempt.at+(a==='next'?1:-1);
        if(Number.isInteger(pos)&&pos>=0&&pos<n){attempt.at=pos;persist();showQuestion(true);}return;
      }
      if(a==='cancel'){one('.hmc-confirm').hidden=true;focus('[data-timed-action=submit]',false);return;}
      if(a==='submit'&&count()<n){one('.hmc-confirm bdi').textContent=M37UI.questions(n-count());one('.hmc-confirm').hidden=false;focus('[data-timed-action=confirm]',false);return;}
      if(a==='submit'||a==='confirm')submit(false);
    });
    function answer(e){
      if(!ready||completed||!e.target.matches('.timed-answer'))return;
      if(Date.now()>=attempt.endsAt){submit(true);return;}
      var v=current().typed?e.target.value.trim():Number(e.target.value);
      if(v===''||v==null)delete attempt.answers[attempt.at];else attempt.answers[attempt.at]=v;
      persist();refreshStatus();
    }
    box.addEventListener('input',function(e){if(e.target.type==='text')answer(e);});
    box.addEventListener('change',function(e){if(e.target.type==='radio')answer(e);});
    if(attempt&&Date.now()>=attempt.endsAt){ready=true;submit(true);}else intro(false);
  }
  function validDraw(a,bank,n,optionsLength){
    return a.bank===bank && Number.isFinite(a.endsAt) && a.answers && a.flags && a.optOrder && Array.isArray(a.order) && a.order.length===n && new Set(a.order).size===n && a.order.every(function(i){
      if(!Number.isInteger(i)||i<0||i>=bank)return false;
      var options=a.optOrder[i], nOptions=optionsLength(i);
      return Array.isArray(options) && options.length===nOptions && new Set(options).size===nOptions && options.every(function(j){return Number.isInteger(j)&&j>=0&&j<nOptions;});
    });
  }
  return {shell:shell,mount:mount,stop:stop,validDraw:validDraw,ar:ar};
})();
