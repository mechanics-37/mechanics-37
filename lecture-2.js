(function(){
"use strict";
const DATA=JSON.parse(document.getElementById("hx-data").textContent);
function inline(t){
      return t.replace(/([0-9]+(?:\.[0-9]+)?)( إلى )([0-9]+(?:\.[0-9]+)?)\s*(°C)/g,'$1 $4$2$3 $4').split(/(<[^>]+>)/).map(function(part){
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
          return outer[1]+before+(before?'&#8288;':'')+'<bdi dir="ltr"'+(/^[\p{Script=Latin}’ -]{29,}$/u.test(core)?' data-long':'')+'>'+core+'</bdi>'+(after?'&#8288;':'')+after+outer[3];
        });
      }).join('').replace(/<\/bdi>([؟،؛])/g, '</bdi>&#8288;$1');
  }


const app=document.getElementById('hx-app');
const {s={},more=[],checks={},works={},math={},checkOrder:checkpointOrder,problemIds}=DATA;
const STORE='m37:hmt2:lecture2:continuous:v1';
const THEME='m37:ui:theme';
const load=()=>{try{return JSON.parse(localStorage.getItem(STORE))||{};}catch(e){return {};}};
const stored=load();
const progress={checks:stored.checks&&typeof stored.checks==='object'?stored.checks:{}, problems:stored.problems&&typeof stored.problems==='object'?stored.problems:{}, active:stored.active&&typeof stored.active==='object'?stored.active:{}};
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(progress));}catch(e){}};
const quantity=/([+-]?\d+(?:\.\d+)?)[ \u00a0]*(°C|kg\/s|kW(?:\/K)?|K|mm|m²)(?![A-Za-z])/g;
const html=(p)=>p.split('R_f/A').map(x=>inline(x.replace(quantity,'$1\u00a0$2'))).join('<bdi dir="ltr" lang="en" class="hx-foul-term">R<sub>f</sub>/A</bdi>');
const esc=(text)=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const numAr=(n)=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]);
const lawNames={fourier:'قانون فورييه للوح مستوٍ',balance:'موازنة الطاقة بين المائعين',lmtd:'فرق الحرارة اللوغاريتمي مع عامل التصحيح (LMTD × F)',ntu:'طريقة الفعالية وعدد وحدات الانتقال (ε–NTU)'};
let instance=0;
function figure(id){
 const f=DATA.fig[id]; if(!f)return '';
 return f.replace(/l2-[a-z]+-(title|desc)/g, m=>m+'-'+(instance)).replace(/<figcaption>(.*?)<\/figcaption>/,(_,c)=>'<figcaption>'+html(c)+'</figcaption>');
}
function fig(id){instance++; return figure(id);}
function paragraphs(p){return p.map(x=>'<p>'+html(x)+'</p>').join('');}
function tag(ok){return `<span class="hx-tag ${ok?'hx-good':'hx-bad'}"><span aria-hidden="true">${ok?'✓':'×'}</span> ${ok?'صحيح':'راجع إجابتك'}</span>`;}
function button(label,attrs=''){return `<button type="button" class="hx-soft" ${attrs}>${html(label)}</button>`;}
function mathBlock(lines){
 if(!lines) return '';
 if(!Array.isArray(lines)) lines=lines.split(/<br\s*\/?>/i);
 return '<div class="hx-math hx-work-math" dir="ltr" lang="en">'+lines.flatMap(line=>math[line]?[math[line]]:line.split(/\s*\|\s*/)).filter(Boolean).map(line=>'<div>'+line+'</div>').join('')+'</div>';
}
function detail(title,body,extra=''){return `<details class="hx-block" ${extra}><summary>${html(title)}</summary><div>${body}</div></details>`;}
function scenario(id,note=''){
 const [q,k,options]=checks[id];const solved=progress.checks[id]===true;
 return `<fieldset class="hx-quiz" data-check="${id}"><legend>نقطة تحقق ${numAr(checkpointOrder.indexOf(id)+1)}</legend><p class="hx-question">${html(q)}</p>${note?`<p class="hx-micro">${html(note)}</p>`:''}${options.map(([label],j)=>{const active=solved&&j===k;return `<button class="hx-choice${active?' hx-good':''}" type="button" data-option="${j}" aria-pressed="${active}"><span>${html(label)}</span><span class="hx-choice-result"${active?'':' hidden'}>${active?tag(true):''}</span></button>`;}).join('')}<p class="hx-feedback${solved?' hx-good':''}" role="status">${solved?tag(true)+' '+html(options[k][1]):''}</p></fieldset>`;
}
function sub(title,p,rest=''){return `<article class="hx-chapter"><h3>${html(title)}</h3>${paragraphs(p)}${rest}</article>`;}
function formulas(list){return list.map(f=>detail(f.name,mathBlock(f.eq)+'<p>'+html(f.note)+'</p>')).join('');}
function answerStep(row){
 if(typeof row==='string') return '<p>'+html(row)+'</p>';
 return '<p>'+html(row.text)+'</p>'+mathBlock(row.math)+(row.after?'<p>'+html(row.after)+'</p>':'');
}
function reveals(steps){
 return '<div class="hx-reveals">'+button('إظهار كل الخطوات','data-all aria-expanded="false"')+steps.map((x,i)=>detail('الخطوة '+numAr(i+1),answerStep(x),'data-reveal')).join('')+'</div>';
}
function example(x){return `<aside class="hx-study"><h3>${html(x.title)}</h3><p>${html(x.prompt)}</p>${fig(x.sketch)}${reveals(x.steps)}${x.figure?detail('الرسم المساعد',fig(x.figure)):''}</aside>`;}
function activePanel(active,candidate){return active===candidate;}
function atlas(){
 const keys=['الآلية','البناء','الجريان'];const descriptions=[['المسار في الجدار الفاصل','الحرارة بتعدّي الجدار، والكتلة ما بتعبر بين المائعين. التخزين والتلامس آليتان غيره.','storywall'],['الأنبوبين والقشرة','الهندسة بتقول الجهاز مبني كيف. شوف الممرات في المبادل بالقشرة والأنابيب.','shell'],['موازي أو معاكس أو متعامد','الأسهم بتقول الجريان وين في كل مسار. تقدر تغيّر الترتيب من غير ما تغيّر آلية نقل الحرارة.','flows']];
 return `<div class="hx-atlas"><h3>استكشف التصنيف من تلات جهات</h3><div class="hx-tabs" role="group" aria-label="محور التصنيف">${keys.map((k,i)=>`<button type="button" class="hx-tab" data-atlas="${i}" aria-pressed="${i===0}">${k}</button>`).join('')}</div>${descriptions.map(([t,p,id],i)=>`<div data-axis="${i}"${i===0?'':' hidden'}><p><strong>${t}</strong> ${p}</p>${fig(id)}</div>`).join('')}</div>`;
}
function groups(lesson,ids){return lesson.concepts.map(([head,pp],j)=>sub(head,pp,ids[j]?scenario(ids[j]):'')).join('');}
function workRow(n,label,body){return `<div class="hx-workstep" data-row="${n}" data-stage="${n===1?'now':'later'}"><div class="hx-stephead"><h4>${numAr(n)}. ${label}</h4><span class="hx-stage">${n===1?'الخطوة الحالية':'في الانتظار'}</span></div>${body}</div>`;}
function formButton(label='اتأكد'){return `<button class="hx-soft" type="submit">${label}</button>`;}
function numeric(check,hint,confirm,kind){
 const [label,v,t,retry,min,max]=check;
 const range=min==null?'':` data-min="${min}" data-max="${max}"`;
 return `<form data-form="${kind}" data-value="${v}" data-tolerance="${t}"${range} data-retry="${esc(retry)}"><label class="hx-inp"><span>${html(label)}</span><input type="text" inputmode="decimal" autocomplete="off" maxlength="24" dir="ltr"></label>${formButton(kind==='final'?'اتأكد من الناتج':'افحص الحساب')}${hint?detail('داير تلميح؟','<p>'+html(hint)+'</p>'):''}<p class="hx-feedback" role="status"></p>${confirm?'<div class="hx-solution" hidden>'+confirm+'</div>':''}</form>`;
}
function workshopCase(key){
 const w=works[key], original=key==='wall'?s.concepts[0].mini:key==='balance'?s.concepts[1].mini:null;
 const src=original||more[3].examples[key==='lmtd'?0:1];
 let mid=w.mid,final=w.range?[...w.final,...w.range]:w.final,proof='',chart='',prompt=src.prompt||src.q;
 const insights={wall:'الفيض دا من سطح النحاس السخن للبارد. ما معناهو معدل انتقال الحرارة في المبادل كله.',balance:'بعد ما عرفت مقدار الزيادة، ضيفها لدخول البارد. الخروجان هنا 60 °C بسبب الأرقام المعطاة، ما قاعدة عامة.',lmtd:'عامل F يصحّح فرق الحرارة للترتيب الفعلي. لما تضيف عامل ترسّب قدره 0.0006 m²·K/W على السطح الخارجي، الحمل بنقص لأن مقاومة المسار بتزيد.',ntu:'الزيت هو الأصغر سعة رغم إن معدل كتلته أكبر. من الحمل ارجع لموازنة كل تيار عشان تجيب درجة خروجه.'};
 if(original){
  mid=[src.steps[0][3][2],src.steps[0][3][0],src.steps[0][3][1],src.steps[0][3][3]];
  final=[src.steps[1][3][2],src.steps[1][3][0],src.steps[1][3][1],src.steps[1][3][3]];
  const explanation=src.steps.map(x=>({text:x[1],math:x[2]}));
  proof=reveals(explanation);
  prompt=key==='wall'?prompt.split(' حتبدأ')[0]+' احسب فرق درجتي السطحين والفيض خلال اللوح.':prompt.replace('احسب درجة خروج البارد.','أول احسب انخفاض حرارة السخن، بعدين ارتفاع حرارة البارد.');
 }else{
  proof=reveals(src.steps);
  if(key==='lmtd')prompt=prompt.split(' احسب الحمل')[0]+' احسب الحمل النظيف. تأثير الترسب نراجعه بعد الحل.';
  if(key==='ntu')prompt=prompt.replace('أي تيار يرسم سقف الحمل؟','حدد أصغر سعة واحسب الحمل الفعلي. بعد التأكيد شوف كيف تطلع درجات المخارج.');
  chart=detail('افتح المخطط للقراءة',fig(src.figure+'quiz'));
 }
 const preFormula=key==='wall'?'<p class="hx-micro">قانون فورييه للوح المستوي:</p>'+mathBlock('q″ = k × ΔT / L'):'';
 const givenList=original?'<ul>'+src.given.map(x=>'<li>'+html(x)+'</li>').join('')+'</ul>':'';
 const givens=`<form data-form="given"><p>حدّد المعطيات البتدخل في حساب المطلوب.</p>${w.given.map(([item,needed])=>`<label class="hx-chip"><input type="checkbox" value="${needed?'need':'extra'}"><span>${html(item)}</span></label>`).join('')}<p>${formButton('اتأكد من المعطيات')}</p><p class="hx-feedback" role="status"></p></form>`;
 const law=`<form data-form="law" data-key="${w.law}"><label class="hx-inp">ياتو قانون يناسب المطلوب؟<select><option value="">اختار العلاقة</option>${Object.entries(lawNames).map(([id,label])=>`<option value="${id}">${esc(label)}</option>`).join('')}</select></label>${formButton('اتأكد من القانون')}<p class="hx-feedback" role="status"></p></form>`;
 return `<div data-problem="${key}"><h3>${w.title}</h3><p>${html(prompt)}</p>${givenList}${src.sketch?fig(src.sketch):''}${workRow(1,'المعطيات',givens)}${workRow(2,'العلاقة المناسبة',law+preFormula)}${workRow(3,'الحساب الوسيط',numeric(mid,w.hint1,'','mid'))}${workRow(4,'الناتج ومعناه',chart+numeric(final,w.hint2,'<p>'+html(insights[key])+'</p>'+proof+(src.figure?detail('القراءة من الرسم بعد الحل',fig(src.figure)):''),'final'))}</div>`;
}
function workshop(set,keys){
 const candidate=progress.active[set], active=keys.includes(candidate)?candidate:keys[0];
 return `<div class="hx-calc" data-workshop="${set}"><div class="hx-tabs" role="group" aria-label="اختار المسألة">${keys.map((k,i)=>`<button type="button" class="hx-tab" data-pick="${k}" aria-pressed="${activePanel(active,k)}">${numAr(i+1)}. ${works[k].title}</button>`).join('')}</div><p class="hx-micro">اضغط اسم المسألة لو داير تفضّي الخانات وتبدأ من جديد. إكمال سابق بيفضل محفوظ.</p>${keys.map(k=>activePanel(active,k)?workshopCase(k):workshopCase(k).replace('<div data-problem=','<div hidden data-problem=')).join('')}</div>`;
}
function recallCase(x){
 const c=x.steps[0][3];
 const worked='<p>'+html(x.steps[1][1])+'</p>'+mathBlock(x.steps[0][2]);
 return detail(x.label,'<p>'+html(x.q)+'</p>'+(c?'<div class="hx-recall-form">'+numeric([c[2],c[0],c[1],c[3]],x.steps[0][1],worked,'recall')+'</div>':reveals(x.steps.map(a=>a[1]))));
}
const slots={
 storypredict:()=>fig('storypredict'),
 formulae:()=>formulas(DATA.formulae||[]),
 recall:()=>s.recall.map(recallCase).join(''),
 guided:()=>detail('احسب ارتفاع حرارة البارد براهو','<div class="hx-recall-form"><p>'+html(s.practice.guided.q)+'</p>'+numeric((a=>[a[2],a[0],a[1],a[3]])(s.practice.guided.steps[0][3]),'ابدأ بفرق حرارة السخن، بعدين راجع معدّلي تدفّق الكتلة.',mathBlock(s.practice.guided.steps[0][2]),'recall')+'</div>')
};
for(const slot of app.querySelectorAll('[data-slot]')){
 const k=slot.dataset.slot;
 if(k.startsWith('work-')){
  const problem=k.slice(5), label={wall:'التوصيل خلال جدار',balance:'اتزان المجرى البارد',lmtd:'حساب الحمل النظيف',ntu:'حساب الحمل الفعلي'}[problem];
  slot.innerHTML='<section class="hx-section"><h3>ورشة: '+label+'</h3>'+workshop(k,[problem])+'</section>';
 }else if(checks[k])slot.innerHTML=scenario(k,k==='ports'?'ركّز في مكان الفتحات أول. ما تفترض لازم تختار المخرجين.':'');
 else if(slots[k])slot.innerHTML=slots[k]();
}
function counters(){
 for(const [type,keys] of [['checks',checkpointOrder],['problems',problemIds]]){
  const row=app.querySelector(`[data-counter="${type}"]`);if(!row)continue;
  const earned=keys.filter(k=>progress[type][k]===true).length;
  row.querySelector('strong').textContent=`${earned} / ${keys.length}`;
  row.querySelector('progress').value=earned;
 }
}
counters();
function mark(container,selected,ok){
 container.querySelectorAll('[data-option]').forEach(btn=>{
  const choose=selected===btn;btn.classList.toggle('hx-good',choose&&ok);btn.classList.toggle('hx-bad',choose&&!ok);
  btn.setAttribute('aria-pressed',String(choose));const label=btn.querySelector('.hx-choice-result');label.hidden=!choose;label.innerHTML=choose?tag(ok):'';
 });
}
function feedback(form,ok,message){
 const msg=form.querySelector('[role=status]'); msg.className='hx-feedback '+(ok?'hx-good':'hx-bad'); msg.innerHTML=tag(ok)+(message?' '+html(message):'');
}
function syncSteps(panel){
 const steps=[...panel.querySelectorAll('.hx-workstep')],first=steps.findIndex(x=>x.dataset.verified!=='yes');
 steps.forEach((row,i)=>{
  const done=row.dataset.verified==='yes';row.dataset.stage=done?'done':i===first?'now':'later';
  row.querySelector('.hx-stage').textContent=done?'✓ اتراجعت':i===first?'الخطوة الحالية':'في الانتظار';
 });
}
function resetPanel(panel){
 panel.querySelectorAll('form').forEach(f=>{f.reset();f.querySelector('[role=status]').replaceChildren();const proof=f.querySelector('.hx-solution');if(proof)proof.hidden=true;});
 panel.querySelectorAll('.hx-workstep').forEach(x=>delete x.dataset.verified);
 panel.querySelectorAll('details[open]').forEach(x=>x.open=false);
 panel.querySelectorAll('[data-all]').forEach(btn=>{btn.setAttribute('aria-expanded','false');btn.textContent='إظهار كل الخطوات';});
 syncSteps(panel);
}
app.addEventListener('click',e=>{
 const jump=e.target.closest('[data-open-example]');
 if(jump){const dest=document.querySelector(jump.hash);if(dest)dest.open=true;return;}
 const option=e.target.closest('[data-option]');
 if(option){
  const box=option.closest('[data-check]'),id=box.dataset.check, [_,correct,options]=checks[id], selected=+option.dataset.option,ok=selected===correct;
  mark(box,option,ok);feedback(box,ok,options[selected][1]);
  if(ok&&!progress.checks[id]){progress.checks[id]=true;save();counters();}
  return;
 }
 const pick=e.target.closest('[data-pick]');
 if(pick){
  const box=pick.closest('[data-workshop]'),key=pick.dataset.pick;
  box.querySelectorAll('[data-pick]').forEach(x=>x.setAttribute('aria-pressed',String(x===pick)));
  box.querySelectorAll('[data-problem]').forEach(panel=>{panel.hidden=panel.dataset.problem!==key;if(!panel.hidden)resetPanel(panel);});
  progress.active[box.dataset.workshop]=key;save();return;
 }
 const axis=e.target.closest('[data-atlas]');
 if(axis){
  const box=axis.closest('.hx-atlas');box.querySelectorAll('[data-atlas]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===axis)));
  box.querySelectorAll('[data-axis]').forEach(item=>item.hidden=item.dataset.axis!==axis.dataset.atlas);return;
 }
 const all=e.target.closest('[data-all]');
 if(all){
  const parts=[...all.parentElement.querySelectorAll(':scope > [data-reveal]')], next=parts.some(x=>!x.open);
  parts.forEach(x=>x.open=next);all.setAttribute('aria-expanded',String(next));all.textContent=next?'طيّ كل الخطوات':'إظهار كل الخطوات';
 }
});
app.addEventListener('toggle',e=>{
 const group=e.target.matches('[data-reveal]')&&e.target.parentElement;
 if(group){const all=group.querySelector('[data-all]'),open=[...group.querySelectorAll(':scope > [data-reveal]')].every(x=>x.open);all.setAttribute('aria-expanded',String(open));all.textContent=open?'طيّ كل الخطوات':'إظهار كل الخطوات';}
},true);
function numericValue(input){
 let str=input.trim().replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15)).replace(/٫/g,'.');
 if(/^[+-]?[1-9]\d{0,2}(?:,\d{3})+(?:\.\d+)?$/.test(str))str=str.replace(/,/g,'');
 else if(str.includes('٬')){
  if(!/^[+-]?\d{1,3}(?:٬\d{3})+(?:\.\d+)?$/.test(str))return NaN;
  str=str.replace(/٬/g,'');
 }else if(/^[+-]?\d+,\d+$/.test(str))str=str.replace(',','.');
 return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(str)?Number(str):NaN;
}
function syncProof(panel){
 syncSteps(panel);
 const final=panel.querySelector('[data-form="final"]'), proof=final.querySelector('.hx-solution');
 const done=[...panel.querySelectorAll('.hx-workstep')].every(row=>row.dataset.verified==='yes');
 proof.hidden=!done;
 if(final.closest('.hx-workstep').dataset.verified==='yes'){
  feedback(final,true,done?'اتراجعت الخطوات الأربع. هسي قارن حسابك بالحل.':'الناتج صحيح. راجع الخطوات الناقصة عشان يظهر الحل ويتحسب إكمال الورشة.');
 }
 if(done&&!progress.problems[panel.dataset.problem]){
  progress.problems[panel.dataset.problem]=true;save();counters();
 }
}
function invalidate(e){
 const f=e.target.closest('form[data-form]'),row=f?.closest('.hx-workstep');
 if(!row||row.dataset.verified!=='yes')return;
 delete row.dataset.verified;
 const msg=f.querySelector('[role=status]');msg.className='hx-feedback';msg.replaceChildren();
 syncProof(row.closest('[data-problem]'));
}
app.addEventListener('input',invalidate);
app.addEventListener('change',invalidate);
app.addEventListener('submit',e=>{
 const f=e.target, kind=f.dataset.form;if(!kind)return;
 e.preventDefault();let ok,msg;
 if(kind==='given'){
  const distractor=f.querySelector('input[value=extra]:checked'),missing=f.querySelector('input[value=need]:not(:checked)');ok=!distractor&&!missing;
  msg=distractor?'واحدة من الحاجات الاختريتها ما داخلة في الحساب المطلوب هنا. راجع المطلوب بالذات.':missing?'لسه في معلومة لازمة للحساب ما اخترتها.':'كده المعطيات الكانت لازمة كلها معاك.';
 }else if(kind==='law'){
  const choice=f.querySelector('select').value; ok=choice===f.dataset.key;
  msg=ok?'دي العلاقة المناسبة للمطلوب هنا.':choice?'راجع النظام والمطلوب الأول: حساب داخل الجدار؟ موازنة، ولا أداء مبادل كامل؟':'اختار العلاقة أول.';
 }else{
  const n=numericValue(f.querySelector('input').value);ok=Number.isFinite(n)&&(f.dataset.min!==undefined?n>=Number(f.dataset.min)&&n<=Number(f.dataset.max):Math.abs(n-Number(f.dataset.value))<=Number(f.dataset.tolerance)+1e-9);
  msg=ok?kind==='final'?'هسي قارن حسابك بالحل وشوف معنى الناتج.':'رقمك داخل المدى المقبول.':Number.isNaN(n)?'اكتب رقم بس، من غير الوحدة. للفواصل اكتب 1830 أو 1,830، والكسور بنقطة أو بالفاصلة العشرية العربية.':f.dataset.retry;
 }
 feedback(f,ok,msg);
 const row=f.closest('.hx-workstep'),panel=f.closest('[data-problem]'),proof=f.querySelector('.hx-solution');
 if(row){
  if(ok)row.dataset.verified='yes';else delete row.dataset.verified;
  syncProof(panel);
 }else if(proof)proof.hidden=!ok;
});
const menu=document.querySelector('.hx-menu'),theme=document.getElementById('hx-theme'),root=document.documentElement;
const media=window.matchMedia('(prefers-color-scheme: dark)');
try{const t=localStorage.getItem(THEME);if(t==='light'||t==='dark')root.dataset.theme=t;}catch(e){}
function dark(){return root.dataset.theme?root.dataset.theme==='dark':media.matches;}
function showTheme(){const d=dark();theme.setAttribute('aria-pressed',String(d));theme.textContent=d?'☀ المظهر الفاتح':'☾ المظهر الداكن';}
showTheme();media.addEventListener('change',showTheme);
theme.addEventListener('click',()=>{const t=dark()?'light':'dark';root.dataset.theme=t;try{localStorage.setItem(THEME,t);}catch(e){}showTheme();});
document.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});
function jump(){
 const id=location.hash.slice(1);const h=document.getElementById(id);
 if(h){h.focus({preventScroll:true});h.scrollIntoView({block:'start',behavior:'instant'});}
}
window.addEventListener('hashchange',jump);if(location.hash)requestAnimationFrame(jump);

})();
