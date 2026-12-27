/* Heat and Mass Transfer II: question-only views inside the batch site's subject router. */
window.M37_SUBJECT_HEAT_MASS_TRANSFER = (function(){
  'use strict';
  const BANK=window.M37_HMT2_MCQ_BANK, ROOT='#/heat-mass-transfer', ABC='ABCD';
  const STORE='m37:hmt2:mcq:v1';
  const GROUP_TOTAL=BANK.reduce((n,m)=>n+m.groups.length,0);
  const GENERAL_COUNT=50, LECTURE_COUNT=15, EXAM=ROOT+'/exam';
  const LECTURE_EXAM=n=>ROOT+'/module/'+n+'/exam';
  const BY_LECTURE=BANK.map(m=>m.groups.flatMap(g=>g.items));
  const BY_ID=new Map(BY_LECTURE.flat().map(q=>[q[0],q]));
  function readObject(key){
    try { const v=JSON.parse(localStorage.getItem(key)); return v&&typeof v==='object'&&!Array.isArray(v)?v:{}; }
    catch(_){return {};}
  }
  function shuffle(rows){
    const a=rows.slice();
    for(let n=a.length-1;n>0;n--){const k=Math.floor(Math.random()*(n+1));[a[n],a[k]]=[a[k],a[n]];}
    return a;
  }
  function draw(scope){
    if(scope)return shuffle(BY_LECTURE[scope-1]).slice(0,LECTURE_COUNT);
    const extra=new Set(shuffle([0,1,2,3]).slice(0,2));
    return shuffle(BY_LECTURE.flatMap((rows,i)=>shuffle(rows).slice(0,12+Number(extra.has(i)))));
  }
  function groupDone(){return BANK.reduce((n,m)=>n+scores(m).seen,0);}
  function currentProgress(){return Math.round(100*groupDone()/GROUP_TOTAL);}
  const TOTAL=BANK.reduce((t,m)=>t+m.groups.reduce((sum,g)=>sum+g.items.length,0),0);
  const MODULE=n=>ROOT+'/module/'+n;
  const TOPIC=(n,g)=>MODULE(n)+'/group/'+g;
  const ar=v=>String(v).replace(/[0-9]/g,n=>'٠١٢٣٤٥٦٧٨٩'[n]);
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const transient=new Map();
  let storageOk=true;
  const gid=(m,g)=>m.id+'.'+g.id;
  const groupKey=(m,g)=>g.exam ? STORE+':exam:'+(m.id||'all') : STORE+':group:'+gid(m,g);
  function readRaw(m,g){
    const key=groupKey(m,g);
    let raw=transient.get(key);
    if(!transient.has(key)){
      try {
        const item=localStorage.getItem(key);
        raw=item===null?(g.exam?null:readObject(STORE)[gid(m,g)]):JSON.parse(item);
      } catch(_){storageOk=false;}
    }
    return raw;
  }
  function normalize(g,raw){
    const s=raw&&typeof raw==='object'?raw:{}, answers={};
    for(const q of g.items){ const a=s.answers && s.answers[q[0]]; if(Number.isInteger(a)&&a>=0&&a<4) answers[q[0]]=a; }
    const flags=g.exam?Object.fromEntries(g.items.filter(q=>s.flags?.[q[0]]===true).map(q=>[q[0],true])):null;
    return {answers, ...(flags?{flags}:{}), at:Number.isInteger(s.at)?Math.min(g.items.length-1,Math.max(0,s.at)):0, submitted:s.submitted===true, best:Number.isInteger(s.best)?Math.min(g.items.length,Math.max(0,s.best)):null};
  }
  function read(m,g){return normalize(g,readRaw(m,g));}
  function save(m,g,s){
    const key=groupKey(m,g);
    const attempt=g.exam?{...s,draw:g.items.map(q=>q[0])}:s;
    try {localStorage.setItem(key,JSON.stringify(attempt));transient.delete(key);} catch(_) {storageOk=false;transient.set(key,attempt);}
  }
  function examRun(scope){
    const m=scope?BANK[scope-1]:{id:0}, g={id:0,exam:true};
    const raw=readRaw(m,g), ids=raw&&raw.draw, n=scope?LECTURE_COUNT:GENERAL_COUNT;
    const valid=Array.isArray(ids)&&ids.length===n&&new Set(ids).size===n&&ids.every(id=>BY_ID.has(id)&&(!scope||Number(id[1])===scope))&&
      (scope||[1,2,3,4].every(lec=>[12,13].includes(ids.filter(id=>Number(id[1])===lec).length)));
    g.items=valid?ids.map(id=>BY_ID.get(id)):draw(scope);
    const s=normalize(g,valid?raw:null);
    if(!valid)save(m,g,s);
    return {m,g,s};
  }
  function examLink(scope){
    const m={id:scope}, g={exam:true}, s=readRaw(m,g);
    const heading=scope?'امتحان المحاضرة':'الامتحان العام';
    const caption=scope?count(LECTURE_COUNT)+' من المحاضرة دي':count(GENERAL_COUNT)+' من المحاضرات الأربع';
    const action=s?.submitted?'عرض النتيجة':s?.draw?'استأنف الامتحان':'ابدأ الامتحان';
    return '<a class="hmc-exam-link" href="'+(scope?LECTURE_EXAM(scope):EXAM)+'"><span><strong>'+heading+'</strong><small>'+caption+'</small></span><span class="hmc-exam-action">'+action+'</span></a>';
  }
  function scores(m){
    return m.groups.reduce((a,g)=>{a.total+=g.items.length;if(read(m,g).best!==null){a.done+=g.items.length;a.seen++;}return a;},{total:0,done:0,seen:0});
  }
  function prettyArabic(s){
    // Isolate the original technical tokens inside Arabic prose without changing the approved words.
    const run=/([+−-]?[\p{Script=Latin}\p{Script=Greek}0-9_∞Δ∼×·²³⁴⁵⁶⁷⁸⁹⁰⁺⁻¹₀-₉°]+(?:[ /.,_‑–^⁄*−+()=<>≤≥≈×÷·]*[\p{Script=Latin}\p{Script=Greek}0-9_∞Δ∼×·²³⁴⁵⁶⁷⁸⁹⁰⁺⁻¹₀-₉°]+)*)/gu;
    return s.split(run).map((x,i)=>i%2?'<bdi dir="ltr"'+(x.length<=23?' class="hmc-token"':'')+'>'+esc(x)+'</bdi>':esc(x)).join('');
  }
  function shell(inner){return '<div class="hmc" lang="ar" dir="rtl">'+inner+'</div>';}
  function back(label,href){return '<nav class="hmc-back" aria-label="الرجوع"><a href="'+href+'">'+esc(label)+'</a></nav>';}
  function label(m){return 'المحاضرة '+ar(m.id);}
  function count(n){return M37UI.questions(n);}
  function en(tag,title,attrs=''){return '<'+tag+' lang="en" dir="ltr"'+attrs+'>'+esc(title)+'</'+tag+'>';}
  function course(){
    return shell(M37UI.hero('انتقال الحرارة والكتلة ٢','Heat and Mass Transfer II','بنك الأسئلة','اختر إجابة واحدة لكل سؤال. يظهر التصحيح والشرح بالعربية بعد التسليم.',
      '<div class="hmc-stats"><span>'+ar(BANK.length)+' محاضرات</span><span>'+count(TOTAL)+'</span></div>')+
      '<section class="hmc-course-progress" aria-label="تقدّم بنك الأسئلة"><p>مجموعات الأسئلة المكتملة: <b>'+ar(groupDone())+'</b> من <b>'+ar(GROUP_TOTAL)+'</b>. التقدّم دا للمجموعات، والامتحانات منفصلة.</p></section>'+examLink(0)+
      '<h2 class="hmc-section-title">اختر المحاضرة</h2><ol class="hmc-grid">'+BANK.map(m=>{
        const s=scores(m);
        return '<li><a class="hmc-card" href="'+MODULE(m.id)+'"><div class="hmc-card-meta"><span>'+label(m)+'</span><span>'+count(s.total)+'</span></div>'+en('h3',m.title)+'<p>'+esc(m.ar)+'</p><div class="hmc-card-foot"><span>افتح الأسئلة</span><span>'+(s.seen?ar(s.seen)+' من '+ar(m.groups.length)+' مجموعات':'')+'</span></div></a></li>';
      }).join('')+'</ol>');
  }
  function lecture(m){
    const s=scores(m);
    return shell(back('→ كل المحاضرات',ROOT)+M37UI.hero(m.title,m.ar,label(m),'','<div class="hmc-stats"><span>'+count(s.total)+'</span><span>أكملت '+ar(s.seen)+' من '+M37UI.groups(m.groups.length)+'</span></div>',true)+
      examLink(m.id)+
      '<h2 class="hmc-section-title">مجموعات الأسئلة</h2><ol class="hmc-topics">'+m.groups.map(g=>{
        const prog=read(m,g), n=g.items.length, answered=Object.keys(prog.answers).length;
        return '<li><a href="'+TOPIC(m.id,g.id)+'" class="hmc-topic"><span class="hmc-topic-n" aria-hidden="true">'+ar(g.id)+'</span><div>'+en('h3',g.title)+'<p>'+count(n)+(prog.best!==null?' · أفضل نتيجة '+M37UI.ratio(prog.best,n):'')+'</p></div><span class="hmc-topic-action">'+(prog.submitted?'النتيجة':answered?'واصل':'ابدأ')+'</span></a></li>';
      }).join('')+'</ol>');
  }
  function flagLabel(s){const n=Object.keys(s.flags).length;return n?ar(n)+' ⚑':'';}
  function jumpGrid(g,s){
    return g.items.map((q,i)=>{
      const current=s.at===i, answered=s.answers[q[0]]!==undefined, flagged=s.flags[q[0]]===true;
      return '<button class="hmc-jump'+(answered?' is-answered':'')+'" type="button" data-hmc-action="jump" data-pos="'+i+'"'+(current?' aria-current="step"':'')+
        ' aria-label="السؤال '+ar(i+1)+'، '+(answered?'مجاب':'بدون إجابة')+(flagged?'، معلّم للمراجعة':'')+'"><bdi>'+ar(i+1)+'</bdi>'+
        (flagged?'<span class="hmc-jump-mark" aria-hidden="true">⚑</span>':'')+'</button>';
    }).join('');
  }
  function examTools(g,s){
    return '<div class="hmc-exam-tools"><details class="hmc-jump-panel"><summary>أرقام الأسئلة<span class="hmc-flag-count">'+flagLabel(s)+'</span></summary>'+
      '<p class="hmc-jump-key"><span class="hmc-key-answered">مجاب</span><span>⚑ للمراجعة</span></p><nav class="hmc-jump-grid" aria-label="انتقل إلى سؤال">'+jumpGrid(g,s)+'</nav></details>'+
      '<button type="button" class="btn ghost hmc-flag" data-hmc-action="flag" aria-pressed="'+Boolean(s.flags[g.items[s.at][0]])+'"><span aria-hidden="true">⚑</span> راجع لاحقاً</button></div>';
  }
  function updateExamTools(box,g,s){
    if(!g.exam)return;
    box.querySelector('.hmc-jump-grid').innerHTML=jumpGrid(g,s);
    box.querySelector('.hmc-flag-count').textContent=flagLabel(s);
    box.querySelector('.hmc-flag').setAttribute('aria-pressed',Boolean(s.flags[g.items[s.at][0]]));
  }
  function exercise(m,g,s){
    const n=g.items.length;
    if(s.submitted){
      const correct=g.items.filter(q=>s.answers[q[0]]===q[4]).length;
      const answered=Object.keys(s.answers).length;
      const details=g.exam?'<ul class="hmc-exam-summary" aria-label="تفاصيل النتيجة"><li>صح: '+ar(correct)+'</li><li>خطأ: '+ar(answered-correct)+'</li><li>بدون إجابة: '+ar(n-answered)+'</li></ul>':'';
      const acts=[];
      if(g.exam)acts.push({href:m.id?MODULE(m.id):ROOT,label:m.id?'ارجع لمجموعات المحاضرة '+ar(m.id):'ارجع لكل المحاضرات'});
      else if(m.groups[g.id])acts.push({href:TOPIC(m.id,g.id+1),label:'المجموعة التالية'});
      else acts.push({href:LECTURE_EXAM(m.id),label:'امتحان المحاضرة'});
      acts.push({label:g.exam?'امتحان جديد':'أعد المجموعة',ghost:true,attrs:'data-hmc-action="retake"'});
      if(!g.exam)acts.push({href:MODULE(m.id),label:'كل المجموعات',link:true});
      return '<header class="hmc-result"><div><p class="hmc-kicker">النتيجة</p><h2 class="hmc-heading" tabindex="-1">'+M37UI.ratio(correct,n)+'</h2></div></header>'+M37UI.resultActions(acts)+details+
        '<h3 class="hmc-section-title">مراجعة الإجابات</h3><div class="hmc-review">'+g.items.map((q,i)=>{
          const a=s.answers[q[0]], ok=a===q[4];
          return '<details class="hmc-review-item" data-qid="'+q[0]+'"><summary><span class="hmc-review-meta"><span class="hmc-verdict '+(ok?'right':'miss')+'">'+(ok?'صح':a===undefined?'ما جاوبت':'خطأ')+'</span></span>'+en('span',ar(i+1)+'. '+q[2])+'</summary><div class="hmc-review-body"><p class="hmc-review-answer"><strong>الإجابة الصحيحة: </strong>'+en('bdi',ABC[q[4]]+'. '+q[3][q[4]])+'</p>'+(a!==undefined&&!ok?'<p class="hmc-your-answer">إجابتك: '+en('bdi',ABC[a]+'. '+q[3][a])+'</p>':'')+'<p class="hmc-explain">'+prettyArabic(q[5])+'</p><small>المحاضرة '+ar(Number(q[0][1]))+' · الشرائح <bdi dir="ltr">'+esc(q[1])+'</bdi></small></div></details>';
        }).join('')+'</div>';
    }
    const q=g.items[s.at], count=Object.keys(s.answers).length;
    return '<div class="hmc-practice"><div class="hmc-tracker"><p>السؤال '+ar(s.at+1)+' من '+ar(n)+'</p><p role="status" class="hmc-answered">أجبت عن '+ar(count)+' من '+ar(n)+'</p></div><progress class="hmc-progress" value="'+count+'" max="'+n+'" aria-label="الأسئلة المجاب عنها"></progress>'+
      (g.exam?examTools(g,s):'')+'<fieldset class="hmc-question" lang="en" dir="ltr" data-qid="'+q[0]+'"><legend class="hmc-heading" tabindex="-1">'+esc(q[2])+'</legend><div class="hmc-options">'+q[3].map((o,j)=>'<label class="hmc-option"><input type="radio" name="hmc-choice" value="'+j+'"'+(s.answers[q[0]]===j?' checked':'')+'><span class="hmc-letter" aria-hidden="true">'+ABC[j]+'</span><span>'+esc(o)+'</span></label>').join('')+'</div></fieldset>'+
      '<div class="hmc-actions"><button class="btn ghost" type="button" data-hmc-action="prev"'+(s.at===0?' disabled':'')+'>السؤال السابق</button><button class="btn" type="button" data-hmc-action="next"'+(s.at===n-1?' disabled':'')+'>السؤال التالي</button><button class="btn ghost hmc-submit" type="button" data-hmc-action="submit">تسليم الإجابات</button></div>'+
      '<div class="hmc-confirm" hidden><p>لديك <bdi>'+M37UI.questions(n-count)+'</bdi> دون إجابة. هل تريد تسليم الإجابات؟</p><button type="button" class="btn" data-hmc-action="confirm">تأكيد التسليم</button> <button type="button" class="btn ghost" data-hmc-action="cancel">العودة إلى الأسئلة</button></div>'+
      '<p class="hmc-note hmc-save">'+(storageOk?'اختياراتك بتتحفظ على الجهاز دا.':'الحفظ على الجهاز غير متاح هنا.')+'</p></div>';
  }
  function practice(m,g){
    return shell(back('→ مجموعات المحاضرة '+ar(m.id),MODULE(m.id))+'<header class="hmc-hero compact"><p class="hmc-kicker">'+label(m)+' · المجموعة '+ar(g.id)+'</p>'+en('h1',g.title)+'</header><div class="hmc-run" data-lecture="'+m.id+'" data-group="'+g.id+'">'+exercise(m,g,read(m,g))+'</div>');
  }
  function examView(scope){
    const {m,g,s}=examRun(scope);
    const title=scope?'امتحان المحاضرة '+ar(scope):'الامتحان العام';
    return shell(back(scope?'→ مجموعات المحاضرة '+ar(scope):'→ كل المحاضرات',scope?MODULE(scope):ROOT)+
      '<header class="hmc-hero compact"><p class="hmc-kicker">'+(scope?esc(label(m)):'المحاضرات الأربع')+'</p><h1>'+title+'</h1>'+(scope?en('p',m.title,' class="hmc-sub"'):'')+
      '<p class="hmc-note">'+count(g.items.length)+' · التصحيح والشرح بعد التسليم.</p></header><div class="hmc-run" data-exam="'+scope+'">'+exercise(m,g,s)+'</div>');
  }
  function resolveRun(el){
    const box=el.closest('.hmc-run');if(!box)return null;
    if(box.dataset.exam!==undefined)return {box,...examRun(Number(box.dataset.exam))};
    const m=BANK[+box.dataset.lecture-1], g=m&&m.groups[+box.dataset.group-1];
    return g && {box,m,g,s:read(m,g)};
  }
  function paint(run, jump, persist=true){
    const {box,m,g,s}=run;
    if(persist)save(m,g,s);box.innerHTML=exercise(m,g,s);
    const heading=box.querySelector('.hmc-heading');
    if(jump&&s.submitted)window.scrollTo({top:0,behavior:'instant'});
    else if(jump)heading.scrollIntoView({block:'start'});
    if(persist)heading.focus({preventScroll:true});
  }
  window.addEventListener('storage',e=>{
    if(e.storageArea!==localStorage || (e.key!==null && !e.key.startsWith(STORE)))return;
    const box=document.querySelector('.hmc-run');
    const run=box&&resolveRun(box);
    if(run && (e.key===null||e.key===STORE||e.key===groupKey(run.m,run.g)))paint(run,false,false);
  });
  document.addEventListener('change',e=>{
    const el=e.target;if(!el.matches('.hmc-run input[name=hmc-choice]'))return;
    const run=resolveRun(el);if(!run)return;
    const {m,g,s,box}=run;
    if(s.submitted){paint(run,false,false);return;}
    const q=el.closest('.hmc-question')?.dataset.qid;
    const at=g.items.findIndex(row=>row[0]===q);if(at<0)return;
    s.at=at;s.answers[q]=Number(el.value);save(m,g,s);
    const n=Object.keys(s.answers).length;
    box.querySelector('.hmc-answered').textContent='أجبت عن '+ar(n)+' من '+ar(g.items.length);
    box.querySelector('.hmc-progress').value=n;
    updateExamTools(box,g,s);
    box.querySelector('.hmc-confirm').hidden=true;
    if(!storageOk)box.querySelector('.hmc-save').textContent='الحفظ على الجهاز غير متاح هنا.';
  });
  document.addEventListener('click',e=>{
    const el=e.target.closest('.hmc-run [data-hmc-action]');if(!el||el.disabled)return;
    const run=resolveRun(el);if(!run)return;
    const {box,g,s}=run, action=el.dataset.hmcAction, n=g.items.length;
    if(action==='retake'){
      if(!s.submitted)return;
      if(g.exam){g.items=draw(run.m.id);s.flags={};}
      s.answers={};s.at=0;s.submitted=false;paint(run,true);return;
    }
    if(s.submitted){paint(run,false,false);return;}
    if(action==='flag'&&g.exam){
      const id=g.items[s.at][0];
      if(s.flags[id])delete s.flags[id];else s.flags[id]=true;
      save(run.m,g,s);updateExamTools(box,g,s);
      box.querySelector('.hmc-confirm').hidden=true;
      if(!storageOk)box.querySelector('.hmc-save').textContent='الحفظ على الجهاز غير متاح هنا.';
      return;
    }
    if(action==='jump'&&g.exam){
      const index=Number(el.dataset.pos);if(Number.isInteger(index)&&index>=0&&index<n){s.at=index;paint(run,true);}return;
    }
    if(action==='prev'||action==='next'){
      s.at=Math.min(n-1,Math.max(0,s.at+(action==='next'?1:-1)));paint(run,true);return;
    }
    if(action==='cancel'){
      box.querySelector('.hmc-confirm').hidden=true;box.querySelector('.hmc-submit').focus();return;
    }
    if(action==='submit' && Object.keys(s.answers).length<n){
      box.querySelector('.hmc-confirm bdi').textContent=M37UI.questions(n-Object.keys(s.answers).length);
      box.querySelector('.hmc-confirm').hidden=false;
      box.querySelector('[data-hmc-action=confirm]').focus();return;
    }
    if(action==='confirm'||action==='submit'){
      s.best=Math.max(s.best===null?-1:s.best,g.items.filter(q=>s.answers[q[0]]===q[4]).length);
      s.submitted=true;paint(run,true);
    }
  });
  return {
    id:'heat-mass-transfer',title:'انتقال الحرارة والكتلة ٢',enTitle:'Heat and Mass Transfer II',
    sections:[{id:'dashboard',title:'بنك الأسئلة',type:'dashboard'},{id:'modules',title:'المحاضرات',type:'modules'}],
    modules:BANK.map(m=>({id:m.id,title:'Lecture '+m.id+': '+m.title})),
    progress:currentProgress,
    progressRows(){return [{label:'بنك الأسئلة',pct:currentProgress()}];},
    render(p){
      if(!p.length||p[0]==='dashboard')return {html:course(),title:'Heat and Mass Transfer II'};
      if(p.length===1&&p[0]==='exam')return {html:examView(0),title:'الامتحان العام'};
      const m=/^[1-4]$/.test(p[1])&&BANK[+p[1]-1];if(!m)return null;
      if(p[0]==='module'&&p[2]==='exam'&&p.length===3)return {html:examView(m.id),title:'امتحان المحاضرة '+ar(m.id)};
      if(p[0]==='module'&&p[2]==='group'&&p.length===4&&/^[1-7]$/.test(p[3])&&m.groups[+p[3]-1]){
        const g=m.groups[+p[3]-1];return {html:practice(m,g),title:g.title};
      }
      // Keep old reading, worked-question, practice and quiz hash links usable without reopening excluded material.
      if(['module','practice','fullquiz'].includes(p[0]))return {html:lecture(m),title:'Lecture '+m.id+': '+m.title};
      return null;
    }
  };
})();
