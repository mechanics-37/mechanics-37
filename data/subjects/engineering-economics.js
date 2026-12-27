/* Engineering Economics course: lesson notes, a study bank and four-option practice. */
window.M37_SUBJECT_ENGINEERING_ECONOMICS = (function(){
  'use strict';
  var base='#/engineering-economics';
  var lectures=window.M37_ECON_CONTENT;
  if(!Array.isArray(lectures)||!lectures.length)throw new Error('Engineering Economics content is missing');
  var units=M37CourseMeta.economicsTotal;
  var ar=M37UI.digits;
  var badge=M37UI.questions;
  function e(text){return esc(String(text??''));}
  function prose(text){return String(text??'').split(/(`[^`]+`)/g).map(function(part){
    return part.charAt(0)==='`'&&part.length>2?'<bdi class="ec-formula" dir="ltr"><code>'+e(part.slice(1,-1))+'</code></bdi>':e(part);
  }).join('');}
  function en(text){return '<bdi dir="ltr" lang="en">'+e(text)+'</bdi>';}
  function subtitle(text){return '<p class="ec-sub" dir="rtl" lang="ar">'+e(text)+'</p>';}
  function pair(tag,x){return '<'+tag+' class="ec-heading" lang="en" dir="ltr">'+e(x.title)+'</'+tag+'>'+subtitle(x.arTitle);}
  function lesson(n){return lectures.find(function(m){return m.id===Number(n);});}
  function path(m){return base+'/module/'+m.id;}
  function bankPath(m,s,mode){return base+'/bank'+(m?'/'+m.id:'')+(s?'/'+s.id:'')+(s&&mode==='generated'?'/generated':'');}
  function runPath(m,s,mode){return base+'/practice/'+m.id+'/'+s.id+(mode==='generated'?'/generated':'');}
  function sum(m){return m.sets.reduce(function(n,s){return n+s.questions.length;},0);}
  function titleFor(m){return 'المحاضرة '+ar(m.id);}
  function back(link,label){return '<nav class="back" aria-label="الرجوع"><a href="'+link+'">→ '+e(label)+'</a></nav>';}
  function wrap(html,title,mount){return {html:'<div class="site-route ec-route" dir="rtl" lang="ar">'+html+'</div>',title:title,mount:mount};}
  function focus(el){if(el){el.tabIndex=-1;el.focus({preventScroll:true});}}
  function hero(x,kicker,note){return M37UI.hero(x.title,x.arTitle,kicker,note,null,true);}
  function label(q){return q.origin==='worksheet'?'من أوراق العمل':'تدريب إضافي';}
  function factors(){return '<details class="ec-note ec-factor"><summary>مرجع سريع · جداول عوامل الفائدة 3.2</summary><p>في الجدول اختار أولاً معدل الفترة الفعلي <bdi dir="ltr">i</bdi>، وبعده صف عدد الفترات <bdi dir="ltr">N</bdi>، وبعد داك عمود العامل. الحرف الشمالي في اسم العامل هو المطلوب، والتاني هو المعطى. خلي المعدل وعدد الفترات على نفس الأساس.</p><dl>'+
    '<div><dt><bdi dir="ltr">F/P</bdi></dt><dd>مبلغ اليوم لقيمتو في آخر المدة.</dd></div><div><dt><bdi dir="ltr">P/F</bdi></dt><dd>مبلغ واحد في المستقبل لقيمتو اليوم.</dd></div>'+
    '<div><dt><bdi dir="ltr">F/A</bdi></dt><dd>دفعات ثابتة لقيمتها عند آخر دفعة.</dd></div><div><dt><bdi dir="ltr">A/F</bdi></dt><dd>الدفعة الثابتة المطلوبة للوصول لمبلغ مستقبلي.</dd></div>'+
    '<div><dt><bdi dir="ltr">P/A</bdi></dt><dd>دفعات ثابتة لقيمتها قبل أول دفعة بفترة واحدة.</dd></div><div><dt><bdi dir="ltr">A/P</bdi></dt><dd>مبلغ حاضر لدفعات ثابتة تبدأ في نهاية أول فترة.</dd></div>'+
    '<div><dt><bdi dir="ltr">P/G</bdi> / <bdi dir="ltr">A/G</bdi></dt><dd>القيمة الحاضرة أو الدفعة الثابتة المكافئة للتدرّج الحسابي لوحده. التدرّج العادي صفر في الفترة الأولى.</dd></div></dl></details>';}
  var course={title:'Engineering Economics',arTitle:'الاقتصاد الهندسي'};

  function dashboard(){
    var cards=lectures.map(function(m){return '<a class="card ec-course-card" href="'+path(m)+'"><span class="badge ready">'+titleFor(m)+'</span>'+pair('h3',m)+'<span class="desc">'+badge(sum(m))+'</span></a>';}).join('');
    return wrap(hero(course,'المقرر','اقرأ الشرح، جرّب المثال خطوة خطوة، وبعد داك حل أسئلة المحاضرة.')+
      '<div class="ed2-bank-actions"><a class="btn" href="'+bankPath()+'">بنك الأسئلة العام</a></div><section aria-labelledby="ec-lectures"><h2 id="ec-lectures">المحاضرات</h2><div class="grid">'+cards+'</div></section>',course.title);
  }
  function worked(x){
    return '<aside class="ec-example">'+pair('h4',x)+'<p>'+prose(x.prompt)+'</p><ol>'+x.steps.map(function(s){return '<li>'+prose(s)+'</li>';}).join('')+
      '</ol><p class="ec-answer"><strong>النتيجة:</strong> '+prose(x.answer)+'</p></aside>';
  }
  function setLinks(m){return m.sets.map(function(s){
    var modes=['worksheet','generated'].filter(function(mode){return s.questions.some(function(q){return q.origin===mode&&!q.reviewOnly;});});
    return '<li><div>'+pair('h3',s)+'<span class="badge wait">'+badge(s.questions.length)+'</span></div>'+
      '<div class="ed2-bank-actions">'+modes.map(function(mode){return '<a class="btn'+(mode==='generated'?' ghost':'')+'" href="'+runPath(m,s,mode)+'">'+(mode==='worksheet'?'اختبار أوراق العمل':'اختبار التدريب الإضافي')+'</a>';}).join('')+
      '<a class="btn ghost" href="'+bankPath(m,s)+'">عرض أسئلة المجموعة</a></div></li>';
  }).join('');}
  function moduleView(m){
    var sections=m.sections.map(function(s,i){return '<section class="ec-note" id="ec-topic-'+(i+1)+'">'+pair('h2',s)+s.paragraphs.map(function(t){return '<p>'+prose(t)+'</p>';}).join('')+
      (s.examples||[]).map(worked).join('')+'</section>';}).join('');
    var toc=m.sections.map(function(s,i){return '<li><button type="button" class="ec-jump" data-ec-topic="'+(i+1)+'">'+en(s.title)+' '+subtitle(s.arTitle).replace('<p','<span').replace('</p>','</span>')+'</button></li>';}).join('');
    var next=lectures.find(function(item){return item.id===m.id+1;});
    return wrap(back(base,'المحاضرات')+hero(m,titleFor(m),'')+
      '<div class="ed2-bank-actions"><a class="btn ghost" href="'+bankPath(m)+'">أسئلة المحاضرة</a></div>'+
      '<section class="ec-note ec-toc"><h2>محتويات الشرح</h2><ol>'+toc+'</ol></section>'+(m.id>=4?factors():'')+sections+
      '<section class="ec-note"><h2>اختبارات المحاضرة</h2><ul class="ec-sets">'+setLinks(m)+'</ul></section>'+
      (next?'<p><a class="btn ghost" href="'+path(next)+'">المحاضرة التالية · '+en(next.title)+'</a></p>':''),m.title,function(){
        var root=document.querySelector('.ec-route');focus(root.querySelector('h1'));
        root.querySelectorAll('[data-ec-topic]').forEach(function(b){b.addEventListener('click',function(){
          var dest=document.getElementById('ec-topic-'+b.dataset.ecTopic);dest.scrollIntoView({block:'start',behavior:'instant'});focus(dest.querySelector('h2'));
        });});
      });
  }
  function question(q){
    var choices=q.choices.map(function(text){return '<li>'+e(text)+'</li>';}).join('');
    var meta=label(q)+(q.sourceLabel?' · '+en(q.sourceLabel):'')+(q.reviewOnly?' · للمراجعة بدون درجات':'');
    var response=q.reviewOnly?'':'<div class="ans-key ed2-english" dir="ltr" lang="en">'+'ABCD'[q.answer]+'. '+e(q.choices[q.answer])+'</div>';
    return '<article class="qq ed2-bank-card" data-ec-origin="'+q.origin+'"><p class="ed2-bank-label">'+meta+'</p>'+
      '<div class="qt ed2-english" dir="ltr" lang="en">'+e(q.stem)+'</div>'+(choices?'<ol class="qo ed2-english" type="A" dir="ltr" lang="en">'+choices+'</ol>':'')+
      '<details class="ans"><summary>'+(q.reviewOnly?'أظهر سبب عدم التصحيح':'أظهر الإجابة والشرح')+'</summary><div class="ans-body">'+response+
      '<p class="ed2-feedback">'+prose(q.explanation)+'</p></div></details></article>';
  }
  function bankQuestion(q,attempt){
    var key=e(q.id), meta=label(q)+(q.sourceLabel?' · '+en(q.sourceLabel):'')+(q.reviewOnly?' · للمراجعة بدون درجات':'');
    var start='<article class="qq ed2-bank-card" data-ec-origin="'+q.origin+'" data-ec-bank-item="'+key+'" aria-labelledby="ec-stem-'+key+'"><p class="ed2-bank-label">'+meta+'</p><div class="qt ed2-english" id="ec-stem-'+key+'" dir="ltr" lang="en">'+e(q.stem)+'</div>';
    var answered=attempt!==undefined;
    if(q.reviewOnly){
      var options=q.choices.length?'<ol class="qo ed2-english" type="A" dir="ltr" lang="en">'+q.choices.map(function(text){return '<li>'+e(text)+'</li>';}).join('')+'</ol>':'';
      return start+options+(answered?'<div class="ec-bank-feedback"><p data-ec-bank-result><strong>هذا السؤال للمراجعة فقط.</strong></p><p class="ed2-feedback">'+prose(q.explanation)+'</p></div>':'<button type="button" class="btn ghost" data-ec-bank-action="review">عرض ملاحظة المراجعة</button>')+'</article>';
    }
    var choices=q.choices.map(function(text,i){
      var state=answered&&i===q.answer?' ok':answered&&i===attempt?' bad':'';
      return '<button class="q-opt'+state+'" type="button" lang="en" dir="ltr" data-ec-bank-choice="'+i+'"'+(answered?' disabled':'')+'><strong>'+'ABCD'[i]+'.</strong> '+e(text)+'</button>';
    }).join('');
    var result=answered?'<div class="ec-bank-feedback"><p data-ec-bank-result><strong>'+(attempt===q.answer?'إجابتك صحيحة.':'إجابتك غير صحيحة. الإجابة الصحيحة: '+en('ABCD'[q.answer]))+'</strong></p><p class="ed2-feedback">'+prose(q.explanation)+'</p><button type="button" class="btn ghost" data-ec-bank-action="reset">أعد المحاولة</button></div>':'';
    return start+'<div class="ec-choices" role="group" aria-label="خيارات الإجابة">'+choices+'</div>'+result+'</article>';
  }
  function pool(mid){return mid?lectures.filter(function(m){return m.id===mid;}):lectures;}
  function rows(mid,setId,mode){
    return pool(mid).flatMap(function(m){return m.sets.filter(function(s){return !setId||s.id===setId;}).map(function(s){
      return {lecture:m,set:s,questions:s.questions.filter(function(q){return q.origin===mode;})};
    });});
  }
  function total(r){return r.reduce(function(n,row){return n+row.questions.length;},0);}
  /* the next quiz that has questions of this mode: the following set, then the following lecture */
  function hasMode(x,mode){return x.questions.some(function(q){return q.origin===mode&&!q.reviewOnly;});}
  function nextRun(m,s,mode){
    var later=m.sets.slice(m.sets.indexOf(s)+1).find(function(x){return hasMode(x,mode);});
    if(later)return {lecture:m,set:later};
    var i=lectures.findIndex(function(x){return x.id===m.id;});
    for(var n=i+1;n<lectures.length;n++){
      var set=lectures[n].sets.find(function(x){return hasMode(x,mode);});
      if(set)return {lecture:lectures[n],set:set};
    }
    return null;
  }
  function options(mid,setId){return '<option value="">كل الاختبارات</option>'+(mid?lectureOptions(mid,setId):'');}
  function lectureOptions(mid,setId){return lesson(mid).sets.map(function(s){return '<option value="'+s.id+'"'+(s.id===setId?' selected':'')+'>'+e(s.title)+'</option>';}).join('');}
  function bankView(m,initialSet,initialMode){
    var lectureOptionsList='<option value="0">كل المحاضرات</option>'+lectures.map(function(item){return '<option value="'+item.id+'"'+(m&&m.id===item.id?' selected':'')+'>'+ar(item.id)+' · '+e(item.title)+'</option>';}).join('');
    var mode=initialMode||'worksheet', mid=m?m.id:0, sid=initialSet?initialSet.id:'';
    var h=m?hero(m,'بنك أسئلة المحاضرة',''):hero(course,'بنك الأسئلة العام','');
    return wrap(back(m?path(m):base,m?titleFor(m):'المحاضرات')+h+
      '<section class="ed2-bank ec-bank"><div class="ed2-bank-controls"><div class="ed2-filter" role="group" aria-label="نوع الأسئلة">'+
      '<button class="btn'+(mode==='worksheet'?'':' ghost')+'" type="button" data-ec-filter="worksheet" aria-pressed="'+(mode==='worksheet')+'">أسئلة أوراق العمل <span></span></button>'+
      '<button class="btn'+(mode==='generated'?'':' ghost')+'" type="button" data-ec-filter="generated" aria-pressed="'+(mode==='generated')+'">التدريب الإضافي <span></span></button></div>'+
      '<div class="ec-selects"><label class="ed2-lesson-select" for="ec-lecture-select">عرض حسب المحاضرة<select id="ec-lecture-select">'+lectureOptionsList+'</select></label>'+
      '<label class="ed2-lesson-select" for="ec-set-select">عرض حسب الاختبار<select id="ec-set-select"'+(!mid?' disabled':'')+'>'+options(mid,sid)+'</select></label></div></div>'+
      '<p class="note">اختر إجابة لكل سؤال. تظهر النتيجة والشرح بعد اختيارك.</p><p class="note ec-bank-count" role="status"></p><button type="button" class="btn ghost" id="ec-alternate" hidden>عرض التدريب الإضافي</button><div class="ec-bank-list"></div></section>',
      m?'بنك الأسئلة · '+m.title:'بنك أسئلة الاقتصاد الهندسي',function(){
        var root=document.querySelector('.ec-bank'), l=root.querySelector('#ec-lecture-select'), s=root.querySelector('#ec-set-select');
        var buttons=Array.from(root.querySelectorAll('[data-ec-filter]'));
        var status=root.querySelector('.ec-bank-count'), alternate=root.querySelector('#ec-alternate');
        var list=root.querySelector('.ec-bank-list'), attempts=new Map(), shown=new Map();
        list.addEventListener('click',function(event){
          var b=event.target.closest('[data-ec-bank-choice],[data-ec-bank-action]');if(!b||b.disabled)return;
          var card=b.closest('[data-ec-bank-item]'), key=card.dataset.ecBankItem, q=shown.get(key);if(!q)return;
          var action=b.dataset.ecBankAction;
          if(action==='reset'&&!q.reviewOnly){attempts.delete(key);}
          else if(attempts.has(key)){return;}
          else if(action==='review'&&q.reviewOnly){attempts.set(key,true);}
          else if(!q.reviewOnly&&b.hasAttribute('data-ec-bank-choice')){attempts.set(key,Number(b.dataset.ecBankChoice));}
          else{return;}
          var template=document.createElement('template');template.innerHTML=bankQuestion(q,attempts.get(key));
          var next=template.content.firstElementChild;card.replaceWith(next);
          if(action==='reset')next.querySelector('[data-ec-bank-choice]').focus();
          else{var result=next.querySelector('[data-ec-bank-result]');result.tabIndex=-1;result.focus();}
        });
        function pick(next){
          if(next===mode)return;mode=next;
          buttons.forEach(function(x){var on=x.dataset.ecFilter===mode;x.classList.toggle('ghost',!on);x.setAttribute('aria-pressed',on?'true':'false');});render();
        }
        function render(){
          var fromSheets=rows(mid,sid,'worksheet'), extra=rows(mid,sid,'generated'), data=(mode==='worksheet'?fromSheets:extra).filter(function(row){return row.questions.length;});
          buttons.forEach(function(b,i){b.querySelector('span').textContent=ar(total(i?extra:fromSheets));});
          status.textContent=data.length?badge(total(data)):mode==='worksheet'?'لا توجد أسئلة من أوراق العمل ضمن هذا الاختيار.':'لا يوجد تدريب إضافي ضمن هذا الاختيار. يمكنك عرض أسئلة أوراق العمل إن وجدت.';
          alternate.hidden=mode!=='worksheet'||data.length>0||total(extra)===0;
          shown.clear();data.forEach(function(row){row.questions.forEach(function(q){shown.set(q.id,q);});});
          list.innerHTML=data.map(function(row,i){
            return '<details class="ed2-bank-lesson" data-ec-group="'+row.lecture.id+'/'+row.set.id+'"'+(i?'':' open')+'><summary><span>'+ar(row.lecture.id)+' · '+en(row.set.title)+'</span><span class="badge wait">'+badge(row.questions.length)+'</span></summary>'+
              '<div class="ed2-bank-items">'+subtitle(row.set.arTitle)+(row.questions.some(function(q){return !q.reviewOnly;})?'<p><a class="btn ghost" href="'+runPath(row.lecture,row.set,mode)+'">ابدأ اختبار المجموعة</a></p>':'')+row.questions.map(function(q){return bankQuestion(q,attempts.get(q.id));}).join('')+'</div></details>';
          }).join('');
        }
        buttons.forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.ecFilter);});});
        alternate.addEventListener('click',function(){pick('generated');buttons[1].focus();});
        l.addEventListener('change',function(){mid=Number(l.value);sid='';s.disabled=!mid;s.innerHTML=options(mid,sid);render();});
        s.addEventListener('change',function(){sid=s.value;render();});
        render();focus(document.querySelector('.ec-route h1'));
      });
  }
  function practice(m,s,mode){
    var questions=s.questions.filter(function(q){return q.origin===mode&&!q.reviewOnly;});
    if(!questions.length)return bankView(m,s,mode);
    return wrap(back(path(m),titleFor(m))+hero(s,'اختبار · '+titleFor(m),'')+(m.id>=4?factors():'')+
      '<section class="ec-note"><div id="ec-quiz"></div><p><a href="'+bankPath(m,s,mode)+'">راجع أسئلة المجموعة في البنك</a></p></section>',s.title,function(){
        var root=document.getElementById('ec-quiz'), index=0, right=0, total=questions.length, misses=[];
        function restart(){index=0;right=0;misses=[];draw();}
        function start(){
          root.innerHTML='<p>'+badge(total)+' · يظهر الشرح بعد كل إجابة.</p><button id="ec-start" type="button" class="btn">ابدأ الاختبار</button>';
          root.querySelector('#ec-start').addEventListener('click',restart);
        }
        function done(){
          var next=nextRun(m,s,mode);
          var acts=next?[{href:runPath(next.lecture,next.set,mode),label:'الاختبار التالي · '+en(next.set.title)}]:[{href:path(m),label:'ارجع لمحاضرة '+ar(m.id)}];
          acts.push({label:'أعد الاختبار',ghost:true,attrs:'id="ec-retry"'});
          root.innerHTML='<div class="q-result"><h2 class="q-score">النتيجة: '+M37UI.ratio(right,total)+'</h2><p>'+M37UI.pct(Math.round(100*right/total))+'</p>'+M37UI.resultActions(acts)+'</div>'+
            (misses.length?'<details class="ed2-bank-lesson"><summary>راجع الأسئلة التي أخطأت فيها · '+badge(misses.length)+'</summary>'+misses.map(question).join('')+'</details>':'');
          focus(root.querySelector('h2'));root.querySelector('#ec-retry').addEventListener('click',restart);
        }
        function draw(){
          var q=questions[index], locked=false;
          root.innerHTML='<p class="note">السؤال '+M37UI.ratio(index+1,total)+' · '+label(q)+'</p><h2 class="q-question" lang="en" dir="ltr">'+e(q.stem)+'</h2>'+
            '<div class="ec-choices" role="group" aria-label="الخيارات">'+q.choices.map(function(text,i){return '<button class="q-opt" type="button" lang="en" dir="ltr" data-ec-pick="'+i+'"><strong>'+'ABCD'[i]+'.</strong> '+e(text)+'</button>';}).join('')+'</div><div id="ec-feedback" aria-live="polite"></div>';
          focus(root.querySelector('.q-question'));
          var choices=Array.from(root.querySelectorAll('[data-ec-pick]'));
          choices.forEach(function(button,i){button.addEventListener('click',function(){
            if(locked)return;locked=true;var correct=i===q.answer;if(correct)right++;else misses.push(q);
            choices.forEach(function(x,n){x.disabled=true;if(n===q.answer)x.classList.add('ok');else if(n===i)x.classList.add('bad');});
            var f=root.querySelector('#ec-feedback');
            f.innerHTML='<p><strong>'+(correct?'إجابة صحيحة.':'إجابة غير صحيحة. الإجابة الصحيحة: '+en('ABCD'[q.answer])+'.')+'</strong></p><p class="ed2-feedback">'+prose(q.explanation)+'</p><button type="button" class="btn">'+(index+1===total?'عرض النتيجة':'السؤال التالي')+'</button>';
            f.querySelector('button').focus();f.querySelector('button').addEventListener('click',function(){index++;if(index===total)done();else draw();});
          });});
        }
        start();focus(document.querySelector('.ec-route h1'));
      });
  }
  return {id:'engineering-economics', title:course.arTitle, enTitle:course.title, lectureCount:units,
    sections:[{id:'dashboard',title:'لوحة المقرر',type:'dashboard'},{id:'modules',title:'المحاضرات',type:'modules'},{id:'bank',title:'بنك الأسئلة',type:'bank'}],
    modules:lectures.map(function(m){return {id:m.id,title:m.title};}),
    render:function(parts){
      var m=lesson(parts[1]);var s=m&&m.sets.find(function(set){return set.id===parts[2];});
      if(!parts.length)return dashboard();
      if(parts[0]==='module'&&m)return moduleView(m);
      var mode=parts[3]==='generated'?'generated':'worksheet';
      if(parts[0]==='bank'&&(!parts[1]||m)&&(!parts[2]||s))return bankView(m,s,mode);
      if(parts[0]==='practice'&&m&&s)return practice(m,s,mode);
      return null;
    }
  };
})();
