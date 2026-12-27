/* MATLAB command trainer — custom tool mounted at #/matlab/trainer.
   Registered here as M37_CUSTOM_TOOLS["matlab:trainer"]; the "trainer" section entry lives
   in data/subjects/matlab.js, so the tab and routing come from the site's own router.
   Chrome, theme, RTL/LTR page context and tokens are the site's; progress is stored under
   the m37:matlab:trainer:v2 key. Data: data/subjects/matlab/trainer-data.js (lectures 1–6). */
window.M37_CUSTOM_TOOLS = window.M37_CUSTOM_TOOLS || {};
window.M37_CUSTOM_TOOLS["matlab:trainer"] = (function(){
"use strict";

var COMMANDS = (window.M37_TRAINER_DATA && window.M37_TRAINER_DATA.commands) || [];
var OUTPUTS  = (window.M37_TRAINER_DATA && window.M37_TRAINER_DATA.outputs)  || [];

var LEC_AR = {1:"محاضرة ١", 2:"محاضرة ٢", 3:"محاضرة ٣", 4:"محاضرة ٤", 5:"محاضرة ٥", 6:"محاضرة ٦"};
var KIND_AR = {command:"أمر", variable:"متغير جاهز", value:"قيمة جاهزة", operator:"معامل", symbol:"رمز", shortcut:"اختصار", syntax:"صيغة كتابة"};
var TYPE_PROMPT = {command:"اكتب الأمر (أو واحد من الأوامر):", variable:"اكتب اسم المتغير:", value:"اكتب القيمة:", operator:"اكتب المعامل:", symbol:"اكتب الرمز:", shortcut:"اكتب الاختصار:", syntax:"اكتب الصيغة:"};
var DUE_MS = 48*60*60*1000; /* الإتقان بيرجع للمراجعة بعد ٤٨ ساعة */
var STORE_KEY = "m37:matlab:trainer:v2";
function kindOf(c){ return KIND_AR[c.kind||"command"]; }
var lectures = [1,2,3,4,5,6];
function allLectures(){ return {1:true, 2:true, 3:true, 4:true, 5:true, 6:true}; }
var lecSet = allLectures();

/* ---------- التخزين ---------- */
var store, saveFailed=false;
try{ store = JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); }catch(e){ store = {}; saveFailed=true; }
function save(){
  try{ localStorage.setItem(STORE_KEY, JSON.stringify(store)); }
  catch(e){ if(!saveFailed){ saveFailed=true; var b=document.getElementById("trSaveWarn"); if(b) b.classList.remove("tr-hidden"); } }
}
function getS(cmd){ return store[cmd] || {tr:0, tw:0, mr:0, mw:0, ms:0}; }
/* الكتابة (free recall) وزنها ضعف الاختياري */
function isMastered(s){ return (s.tr*2 + s.mr) >= 3 && (s.tr + s.mr) > (s.tw + s.mw); }
function isDue(s){ return s.ms>0 && (Date.now()-s.ms) > DUE_MS; }
function mark(cmd, ok, typed){
  var s = getS(cmd);
  if(typed){ ok ? s.tr++ : s.tw++; } else { ok ? s.mr++ : s.mw++; }
  if(ok){ if(isMastered(s)) s.ms = Date.now(); }
  else { s.ms = 0; } /* الغلط بيسقط الإتقان */
  store[cmd] = s; save();
}
function statusOf(c){
  var s = store[c.cmd]; if(!s || !s.ms) return "open";
  return isDue(s) ? "due" : "mastered";
}

/* ---------- اختيار العناصر ---------- */
function unlocked(item){ return !matlabLectureLock(item.m); }
function pool(){ return COMMANDS.filter(function(c){ return unlocked(c) && lecSet[c.m]; }); }
function weightOf(c){
  var st = statusOf(c);
  if(st==="mastered") return 0.3;
  if(st==="due") return 2;
  var s = store[c.cmd];
  if(s && (s.tw+s.mw) > (s.tr+s.mr)) return 4; /* الغلطان أولى */
  return 3;
}
function weightedPick(list, n){
  var out=[], rest=list.slice();
  while(out.length<n && rest.length){
    var tot=0, i;
    for(i=0;i<rest.length;i++) tot+=weightOf(rest[i]);
    var r=Math.random()*tot, acc=0, pickIx=0;
    for(i=0;i<rest.length;i++){ acc+=weightOf(rest[i]); if(r<=acc){ pickIx=i; break; } }
    out.push(rest.splice(pickIx,1)[0]);
  }
  return out;
}
function shuffled(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
/* المشتتات: من المحاضرات المختارة، نفس النوع أولاً، ونفس المحاضرة أولاً */
function distractors(c, n){
  var cand = pool().filter(function(x){ return x.cmd!==c.cmd; });
  if(cand.length<n) cand = COMMANDS.filter(function(x){ return unlocked(x) && x.cmd!==c.cmd; });
  var scored = cand.map(function(x){
    var sc = Math.random();
    if((x.kind||"command")===(c.kind||"command")) sc+=2;
    if(x.m===c.m) sc+=1;
    return {x:x, sc:sc};
  }).sort(function(a,b){ return b.sc-a.sc; });
  return scored.slice(0,n).map(function(o){ return o.x; });
}

/* ---------- القبول ---------- */
function escT(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function norm(s){ return String(s).toLowerCase().split("(")[0].replace(/\s+/g,""); }
function accepted(c){
  if(c.acc) return c.acc.map(norm);
  var out=[];
  c.cmd.split("/").forEach(function(p){
    p=p.trim(); if(!p) return;
    out.push(norm(p));
    var first=p.split(/[\s(]/)[0];
    if(first && first!==p) out.push(norm(first));
  });
  return out;
}

function snippet(code){
  return '<pre class="code tr-snippet" dir="ltr" lang="en">'+escT(code)+'</pre>';
}
function example(c){
  return c.exact ? snippet(c.ex) : '<div class="tr-ex"><code>'+escT(c.ex)+'</code></div>';
}

/* ---------- الهيكل ---------- */
var mountEl = null, uiNumber=M37UI.digits;

function homeHtml(){ return '<div class="tr" dir="rtl" lang="ar">' +
'<div id="trHome">' +
  '<div class="q-banner tr-hidden" id="trSaveWarn">المتصفح ده ما بيحفظ التقدم. صدّر تقدمك من الزر تحت عشان ما يضيع.</div>' +
  '<div class="muted" style="margin-bottom:12px">محاضرات ١ لـ ٦ — احفظ الأوامر بالتكرار، وتدرّب على أسئلة النواتج بالإنجليزي.</div>' +
  '<section>' +
    '<h2>إتقانك حسب المحاضرة</h2>' +
    '<div id="trLecBars"></div>' +
    '<div class="muted" style="margin-top:10px" id="trMastery"></div>' +
  '</section>' +
  '<section>' +
    '<h2>التدريب</h2>' +
    '<div class="muted" style="margin-bottom:8px">اختر المحاضرات التي تريد التدرب عليها:</div>' +
    '<div class="tr-chips" id="trLecChips">' +
      lectures.map(function(l){
        var lock = matlabLectureLock(l);
        return '<button type="button" class="tr-chip" data-lec="'+l+'"'+ (lock ? ' disabled aria-describedby="trLock'+l+'"' : '') + '>'+LEC_AR[l]+(lock ? ' · غير متاحة' : '')+'</button>';
      }).join('') +
      '<button type="button" class="tr-chip" data-lec="0">الكل</button>' +
    '</div>' +
    '<div class="tr-modes">' +
      '<button type="button" class="tr-mode" onclick="M37Trainer.startCards()"><b>بطاقات</b><span>الأمر وشرحه، وقيّم نفسك</span></button>' +
      '<button type="button" class="tr-mode" onclick="M37Trainer.startQuiz()"><b>اختبار سريع</b><span>١٠ أسئلة اختيار من متعدد</span></button>' +
      '<button type="button" class="tr-mode" onclick="M37Trainer.startType()"><b>اكتب الأمر</b><span>اقرأ الشرح واكتب الأمر</span></button>' +
      '<button type="button" class="tr-mode" onclick="M37Trainer.startWeak()"><b>راجع أخطاءك والأوامر المستحقة</b><span>الأوامر التي تحتاج إلى مراجعة أو حان موعد مراجعتها</span></button>' +
      '<button type="button" class="tr-mode wide" onclick="M37Trainer.startOut()"><b>ما الناتج؟</b><span>أسئلة النواتج بالإنجليزي · ' + M37UI.questions(OUTPUTS.filter(unlocked).length) + '</span></button>' +
    '</div>' +
  '</section>' +
  (matlabLectureLock(6) ? '' : '<section>' +
    '<details><summary>أوامر قديمة في شرائح المحاضرة ٦</summary>' +
    '<p><bdi dir="ltr">simple</bdi> اسم قديم للتبسيط. في MATLAB الحالي استخدم <bdi dir="ltr">simplify</bdi>.</p>' +
    '<p>السلايدات بتعرض <bdi dir="ltr">ezplot</bdi> للرسم الرمزي. للرسم الجديد استخدم <bdi dir="ltr">fplot</bdi>.</p></details>' +
  '</section>') + '<section>' +
    '<h2>عناصر محتاجة مراجعة</h2>' +
    '<ul class="tr-weak" id="trWeakList"></ul>' +
  '</section>' +
  '<section>' +
    '<h2>التحكم في التقدم</h2>' +
    '<div class="tr-tools">' +
      '<button class="btn ghost tr-small" onclick="M37Trainer.exportProgress()">تصدير التقدم</button>' +
      '<button class="btn ghost tr-small" onclick="document.getElementById(\'trImpFile\').click()">استيراد</button>' +
      '<input type="file" id="trImpFile" accept=".json" style="display:none" onchange="M37Trainer.importProgress(this)">' +
      '<button class="btn ghost tr-small" onclick="M37Trainer.resetProgress()">مسح التقدم</button>' +
    '</div><p id="trImportError" class="q-banner tr-hidden" role="alert" lang="ar"></p>' +
  '</section>' +
'</div>' +
'<div id="trStage" class="tr-hidden"></div>' +
'</div>'; }

function renderHome(){
  document.getElementById("trHome").classList.remove("tr-hidden");
  document.getElementById("trStage").classList.add("tr-hidden");
  if(saveFailed) document.getElementById("trSaveWarn").classList.remove("tr-hidden");
  var bars="", mastered=0, due=0, weak=[];
  lectures.forEach(function(l){
    var lock = matlabLectureLock(l);
    if(lock){
      bars += '<p class="note" id="trLock'+l+'"><strong>'+LEC_AR[l]+' غير متاحة.</strong> '+lock.note+'.</p>';
      return;
    }
    var set = COMMANDS.filter(function(c){return c.m===l;});
    var md = set.filter(function(c){return statusOf(c)==="mastered";}).length;
    bars += '<div class="tr-bar-row"><span class="tr-bar-nm">'+LEC_AR[l]+'</span><div class="p-bar"><div style="width:'+Math.round(md/set.length*100)+'%"></div></div><span class="tr-bar-pc">'+M37UI.ratio(md,set.length)+'</span></div>';
  });
  COMMANDS.filter(unlocked).forEach(function(c){
    var st=statusOf(c);
    if(st==="mastered") mastered++;
    if(st==="due"){ due++; weak.push(c.cmd); }
    var s=store[c.cmd];
    if(s && !s.ms && (s.tw+s.mw)>(s.tr+s.mr)) weak.push(c.cmd);
  });
  document.getElementById("trLecBars").innerHTML = bars;
  document.getElementById("trMastery").textContent =
    uiNumber(mastered)+" من "+uiNumber(COMMANDS.filter(unlocked).length)+" متقنة"+(due?" · "+uiNumber(due)+" حان وقت مراجعتها":"")+
    ". الإجابة المكتوبة الصح بنقطتين، والاختيار الصح بنقطة. عشان تتقن أمر لازم تجمع ٣ نقاط على الأقل، ويكون عدد إجاباتك الصح أكتر من الغلط. أي إجابة غلط بتشيل علامة الإتقان، ولو عدى ٤٨ ساعة على الإتقان بيحين وقت المراجعة.";
  var wl = document.getElementById("trWeakList");
  wl.innerHTML = weak.length ? weak.map(function(c){return "<li>"+escT(c)+"</li>";}).join("") : "<li class='muted'>لا توجد أوامر تحتاج إلى المراجعة حاليًا</li>";
}
function syncChips(){
  var all = lectures.every(function(l){return matlabLectureLock(l) || lecSet[l];});
  document.querySelectorAll("#trLecChips .tr-chip").forEach(function(c){
    var l = +c.dataset.lec, sel = l===0 ? all : !matlabLectureLock(l) && !!lecSet[l];
    c.classList.toggle("on", sel);
    c.setAttribute("aria-pressed", String(sel));
  });
}
function bindChips(){
  document.getElementById("trLecChips").addEventListener("click", function(e){
    var b = e.target.closest(".tr-chip"); if(!b || b.disabled) return;
    var l = +b.dataset.lec;
    if(l===0){ lecSet = allLectures(); }
    else{
      var next = !lecSet[l];
      var count = lectures.filter(function(k){return !matlabLectureLock(k) && lecSet[k];}).length;
      if(!next && count===1) return;
      lecSet[l] = next;
    }
    syncChips();
  });
  syncChips();
}
function backBtn(){ return '<button class="btn ghost" onclick="M37Trainer.renderHome()">رجوع</button>'; }
function stage(html){
  document.getElementById("trHome").classList.add("tr-hidden");
  var s=document.getElementById("trStage");
  s.classList.remove("tr-hidden", "tr-card-transition"); s.innerHTML=html;
  window.scrollTo(0,0);
}

/* ---------- البطاقات ---------- */
var cardDeck=[], cardIx=0, flipped=false, cardReadyAt=0;
var CARD_TAP_MS = 400;
function cardLocked(){ return performance.now() < cardReadyAt; }
function startCards(){ cardDeck = weightedPick(pool(), pool().length); cardIx=0; cardReadyAt=0; showCard(); }
function kindTag(c){
  var st = statusOf(c);
  var extra = st==="due" ? ' <span class="cat-tag tr-tag-due">مستحق مراجعة</span>' : (st==="mastered"?' <span class="cat-tag">متقن</span>':'');
  return '<span class="cat-tag">'+kindOf(c)+'</span>'+extra;
}
function showCard(){
  flipped=false;
  var c = cardDeck[cardIx];
  stage('<div class="cat-tag">'+LEC_AR[c.m]+' — بطاقة '+uiNumber(cardIx+1)+' من '+uiNumber(cardDeck.length)+'</div>'+
    '<section class="tr-flip" id="trFlip">'+
      '<button type="button" class="tr-flip-button" onclick="M37Trainer.flipCard()" aria-label="اقلب البطاقة لقراءة الشرح"></button>'+
      kindTag(c)+
      '<div class="tr-cmd">'+escT(c.cmd)+'</div>'+
      example(c)+
      '<div class="muted" style="margin-top:10px">اضغط على البطاقة لعرض الشرح</div>'+
    '</section>'+
    '<div class="tr-row" id="trCardBtns">'+
      (cardIx>0?'<button class="btn ghost" onclick="M37Trainer.prevCard()">البطاقة السابقة</button>':'')+
      '<button class="btn" onclick="M37Trainer.nextCard()">'+(cardIx<cardDeck.length-1?'البطاقة التالية':'إنهاء المراجعة')+'</button>'+
      backBtn()+
    '</div>');
  if(cardLocked()){
    var controls = document.getElementById("trCardBtns");
    var stageEl = document.getElementById("trStage");
    var buttons = controls.querySelectorAll("button");
    stageEl.classList.add("tr-card-transition");
    buttons.forEach(function(b){ b.disabled=true; });
    setTimeout(function(){
      if(controls.isConnected){
        stageEl.classList.remove("tr-card-transition");
        buttons.forEach(function(b){ b.disabled=false; });
      }
    }, Math.ceil(cardReadyAt-performance.now()));
  }
}
function flipCard(){
  if(flipped || cardLocked()) return; flipped=true;
  var c = cardDeck[cardIx];
  var f = document.getElementById("trFlip");
  f.classList.add("flipped");
  f.innerHTML =
    kindTag(c)+
    '<div class="tr-cmd">'+escT(c.cmd)+'</div>'+
    '<div class="tr-ar">'+escT(c.ar)+'</div>'+
    example(c);
  document.getElementById("trCardBtns").innerHTML =
    '<button class="btn" onclick="M37Trainer.cardKnow(true)">أعرفه</button>'+
    '<button class="btn ghost" onclick="M37Trainer.cardKnow(false)">لا أعرفه</button>'+
    '<button class="btn ghost" onclick="M37Trainer.nextCard()">تخطَّ</button>'+
    (cardIx>0?'<button class="btn ghost" onclick="M37Trainer.prevCard()">البطاقة السابقة</button>':'')+
    (cardIx<cardDeck.length-1?'<button class="btn ghost" onclick="M37Trainer.nextCard()">البطاقة التالية</button>':'');
  document.getElementById('trCardBtns').querySelector('button').focus();
}
function cardKnow(ok){
  if(!flipped || cardLocked()) return;
  mark(cardDeck[cardIx].cmd, ok, false);
  nextCard();
}
function nextCard(){
  if(cardLocked()) return;
  cardReadyAt=performance.now()+CARD_TAP_MS;
  if(cardIx<cardDeck.length-1){ cardIx++; showCard(); } else renderHome();
}
function prevCard(){
  if(!cardLocked() && cardIx>0){ cardReadyAt=performance.now()+CARD_TAP_MS; cardIx--; showCard(); }
}

/* ---------- الاختبار السريع ---------- */
var quiz=[], quizIx=0, quizScore=0;
function startQuiz(fromList){
  var source = fromList ? fromList.filter(unlocked) : pool();
  quiz = weightedPick(source, Math.min(10, source.length));
  quizIx=0; quizScore=0; showQuiz();
}
function showQuiz(){
  if(quizIx>=quiz.length){ return quizDone(); }
  var c = quiz[quizIx];
  var dir = Math.random()<0.5 ? 0 : 1;
  var others = distractors(c, 3);
  var opts, qHtml;
  if(dir===0){
    opts = shuffled([c].concat(others)).map(function(x){return {t:x.ar, ok:x===c, mono:false};});
    var q0 = (c.kind && c.kind!=="command") ? 'شنو هو ده؟' : 'شنو بيعمل الأمر ده؟';
    qHtml = '<div class="q-question">'+q0+'</div>'+kindTag(c)+'<div class="tr-cmd">'+escT(c.cmd)+'</div>';
  }else{
    opts = shuffled([c].concat(others)).map(function(x){return {t:x.cmd, ok:x===c, mono:true};});
    var q1 = (c.kind && c.kind!=="command") ? 'أي واحد بيطابق الوصف ده؟' : 'أي أمر بيعمل الكلام ده؟';
    qHtml = '<div class="q-question">'+q1+'</div><div class="tr-ar" style="margin-bottom:12px">'+escT(c.ar)+'</div>';
  }
  stage('<div class="cat-tag">'+LEC_AR[c.m]+' — سؤال '+uiNumber(quizIx+1)+' من '+uiNumber(quiz.length)+'</div>'+
    '<section>'+qHtml+
    opts.map(function(o){ return '<button class="q-opt '+(o.mono?'tr-qopt-mono':'tr-qopt-ar')+'" data-ok="'+(o.ok?1:0)+'" onclick="M37Trainer.answer(this)">'+escT(o.t)+'</button>'; }).join("")+
    '<div class="ar-box" id="trWhy"></div>'+
    '</section><div class="tr-row">'+backBtn()+'</div>');
}
function answer(btn){
  if(!btn || btn.disabled || !btn.isConnected) return;
  var ok = btn.dataset.ok==="1";
  var c = quiz[quizIx];
  mark(c.cmd, ok, false);
  btn.parentNode.querySelectorAll(".q-opt").forEach(function(o){
    o.disabled=true;
    if(o.dataset.ok==="1") o.classList.add("correct");
  });
  if(!ok) btn.classList.add("wrong");
  if(ok) quizScore++;
  var why = document.getElementById("trWhy");
  why.style.display="block";
  why.innerHTML = '<code>'+escT(c.cmd)+'</code> — '+escT(c.ar)+example(c);
  var nxt = document.createElement("button");
  nxt.className="btn"; nxt.style.marginTop="12px";
  nxt.textContent = quizIx<quiz.length-1 ? "السؤال التالي" : "النتيجة";
  nxt.onclick=function(){ quizIx++; showQuiz(); };
  btn.parentNode.appendChild(nxt);
}
function verdict(pct){ return pct>=80 ? "ممتاز، شغل نضيف" : pct>=50 ? "كويس، راجع الغلطات وحاول تاني" : "تحتاج مراجعة — جرب البطاقات الأول"; }
function quizDone(){
  var pct = Math.round(quizScore/quiz.length*100);
  stage('<section><div class="q-result">'+
    '<div class="muted">نتيجتك</div><div class="q-score">'+M37UI.ratio(quizScore,quiz.length)+' ('+M37UI.pct(pct)+')</div>'+
    '<div class="tr-ar" style="margin-top:8px">'+verdict(pct)+'</div>'+
    M37UI.resultActions([{label:'راجع أخطاءك',attrs:'onclick="M37Trainer.startWeak()"'},{label:'جولة جديدة',ghost:true,attrs:'onclick="M37Trainer.startQuiz()"'}])+
    '</div></section><div class="tr-row">'+backBtn()+'</div>');
}

/* ---------- اكتب الأمر ---------- */
var typeList=[], typeIx=0, typeScore=0;
function startType(fromList){
  var source = fromList ? fromList.filter(unlocked) : pool();
  typeList = weightedPick(source, Math.min(10, source.length));
  typeIx=0; typeScore=0; showType();
}
function showType(){
  if(typeIx>=typeList.length){ return typeDone(); }
  var c = typeList[typeIx];
  var prompt = c.prompt || TYPE_PROMPT[c.kind||"command"];
  stage('<div class="cat-tag">'+LEC_AR[c.m]+' — '+uiNumber(typeIx+1)+' من '+uiNumber(typeList.length)+'</div>'+
    '<section>'+kindTag(c)+(c.exact ? '' : '<div class="tr-ar">'+escT(c.ar)+'</div>')+
    '<label for="trAns" class="tr-type-prompt">'+escT(prompt)+'</label>'+
    (c.blank ? snippet(c.blank)+'<p class="muted">اكتب الجزء الناقص بس، ما السطر كامل.</p>' : '')+
    '<input type="text" id="trAns" class="cs-search" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="..." onkeydown="if(event.key===\'Enter\')M37Trainer.checkType()">'+
    '<div class="tr-row" id="trTypeActions"><button class="btn" onclick="M37Trainer.checkType()">تحقق</button>'+
    '<button class="btn ghost" onclick="M37Trainer.skipType()">لا أعرف الإجابة</button></div>'+
    '<div id="trFb" aria-live="polite" style="margin-top:12px"></div></section><div class="tr-row">'+backBtn()+'</div>');
  setTimeout(function(){ var i=document.getElementById("trAns"); if(i && !i.disabled) i.focus(); },50);
}
function submitType(skip){
  var input = document.getElementById("trAns");
  if(!input || input.disabled || document.getElementById("trStage").classList.contains("tr-hidden")) return;
  input.disabled = true;
  document.querySelectorAll("#trTypeActions button").forEach(function(b){b.disabled=true;});
  var c = typeList[typeIx];
  /* New entries check only the declared case-sensitive vocabulary or missing bit.
     The old command-name exercises keep their existing normalization and aliases. */
  var ok = !skip && (c.exact ? c.exact.includes(input.value.trim()) : accepted(c).includes(norm(input.value)));
  mark(c.cmd, ok, true);
  if(ok) typeScore++;
  typeFb(ok, c);
}
function checkType(){ submitType(false); }
function skipType(){ submitType(true); }
function typeFb(ok, c){
  document.getElementById("trFb").innerHTML =
    '<div style="color:var(--'+(ok?'ok':'bad')+');font-weight:700">'+(ok?"صح":"غلط")+'</div>'+
    '<div class="tr-cmd">'+escT(c.blank ? c.exact[0] : c.cmd)+'</div>'+
    (c.exact ? '<div class="tr-ar">'+escT(c.ar)+'</div>' : '')+
    (c.reveal ? snippet(c.reveal) : example(c));
  var nxt=document.createElement("button");
  nxt.className="btn"; nxt.style.marginTop="10px";
  nxt.textContent = typeIx<typeList.length-1 ? "السؤال التالي" : "النتيجة";
  nxt.onclick=function(){ typeIx++; showType(); };
  document.getElementById("trFb").appendChild(nxt);
}
function typeDone(){
  var pct = Math.round(typeScore/typeList.length*100);
  stage('<section><div class="q-result">'+
    '<div class="muted">نتيجتك</div><div class="q-score">'+M37UI.ratio(typeScore,typeList.length)+' ('+M37UI.pct(pct)+')</div>'+
    '<div class="tr-ar" style="margin-top:8px">'+verdict(pct)+'</div>'+
    M37UI.resultActions([{label:'راجع أخطاءك',attrs:'onclick="M37Trainer.startWeak()"'},{label:'جولة جديدة',ghost:true,attrs:'onclick="M37Trainer.startType()"'}])+
    '</div></section><div class="tr-row">'+backBtn()+'</div>');
}

/* ---------- راجع أخطاءك والأوامر المستحقة ---------- */
var weakList=[];
function startWeak(){
  weakList = pool().filter(function(c){
    var s=store[c.cmd];
    return statusOf(c)==="due" || (s && !s.ms && (s.tw+s.mw)>(s.tr+s.mr));
  });
  if(!weakList.length){
    stage('<section><div class="tr-ar">ما في أوامر محتاجة مراجعة في المحاضرات الاختَرتها. ممكن تجرّب اختبار سريع.</div></section><div class="tr-row">'+backBtn()+'</div>');
    return;
  }
  stage('<section><div class="tr-ar" style="margin-bottom:10px">عدد الأوامر المحتاجة مراجعة: '+uiNumber(weakList.length)+'. اختار طريقة المراجعة:</div>'+
    '<div class="tr-row"><button class="btn" onclick="M37Trainer.startQuiz(M37Trainer.weakList)">اختبار سريع</button>'+
    '<button class="btn" onclick="M37Trainer.startType(M37Trainer.weakList)">اكتب الأوامر</button>'+
    '<button class="btn ghost" onclick="M37Trainer.startWeakCards()">بطاقات</button>'+backBtn()+'</div></section>');
}
function startWeakCards(){ cardDeck=weightedPick(weakList,weakList.length); cardIx=0; cardReadyAt=0; showCard(); }

/* ---------- تصدير واستيراد ومسح ---------- */
function exportProgress(){
  var blob = new Blob([JSON.stringify(store,null,1)], {type:"application/json"});
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "matlab-trainer-progress.json";
  a.click();
}
function validProgress(d){
  if(!d || typeof d!=="object" || Array.isArray(d)) return false;
  var ids = new Set(COMMANDS.map(function(c){return c.cmd;}));
  var fields = ["tr", "tw", "mr", "mw", "ms"];
  return Object.keys(d).every(function(id){
    var row = d[id];
    return ids.has(id) && row && typeof row==="object" && !Array.isArray(row) &&
      Object.keys(row).length===fields.length && fields.every(function(k){
        return Object.prototype.hasOwnProperty.call(row,k) && Number.isSafeInteger(row[k]) && row[k]>=0;
      });
  });
}
function importError(message){
  var box = document.getElementById("trImportError");
  if(!box) return;
  box.textContent = message;
  box.classList.toggle("tr-hidden", !message);
}
var importRun=0;
function importProgress(inp){
  var f = inp.files && inp.files[0]; if(!f) return;
  var run=++importRun, r = new FileReader();
  importError("");
  function reject(){
    if(run===importRun) importError("الملف ده ما نسخة صالحة من تقدّم مدرب الأوامر. تقدّمك ما اتغيّر.");
  }
  r.onload = function(){
    if(run!==importRun) return;
    var d;
    try{ d = JSON.parse(r.result); }catch(e){ reject(); return; }
    if(!validProgress(d)){ reject(); return; }
    if(!Object.keys(d).length && Object.keys(store || {}).length){
      importError("الملف ده ما فيه أي تقدّم. تقدّمك الحالي ما اتغيّر.");
      return;
    }
    store = d; save(); renderHome();
  };
  r.onerror = reject;
  r.readAsText(f);
  inp.value="";
}
function resetProgress(){
  if(confirm("بتمسح تقدمك كلو. متأكد؟")){ store={}; save(); renderHome(); }
}

/* ---------- ما الناتج؟ (أسئلة Output من بنك المحاضرات) ---------- */
var outList=[], outIx=0, outScore=0;
function outPool(){ return OUTPUTS.filter(function(o){ return unlocked(o) && lecSet[o.m]; }); }
function startOut(fromList){
  var src = fromList ? fromList.filter(unlocked) : outPool();
  outList = shuffled(src).slice(0, Math.min(10, src.length));
  outIx=0; outScore=0; showOut();
}
function qWithCode(q){
  /* النص الإنجليزي، والكود بين backticks بيطلع بخط monospace */
  return escT(q).split('`').map(function(seg,i){
    return i%2===1 ? '<span class="tr-icode">'+seg+'</span>' : seg;
  }).join('');
}
function showOut(){
  if(outIx>=outList.length){ return outDone(); }
  var o = outList[outIx];
  var opts = o.opts.map(function(t,ix){ return {t:t.t, mono:t.mono || !/[؀-ۿ]/.test(t.t), ok:ix===o.a}; });
  /* الخيارات بتتخلط لكن بتفضل نفس النوع */
  opts = shuffled(opts);
  stage('<div class="cat-tag">'+LEC_AR[o.m]+' — سؤال '+uiNumber(outIx+1)+' من '+uiNumber(outList.length)+'</div>'+
    '<section>'+
    '<div class="q-question" dir="ltr" lang="en" style="text-align:left;font-size:1.02rem">'+qWithCode(o.q)+'</div>'+
    (o.code ? snippet(o.code) : '')+
    opts.map(function(p){ return '<button class="q-opt '+(p.mono?'tr-qopt-mono':'tr-qopt-ar')+'" data-ok="'+(p.ok?1:0)+'" onclick="M37Trainer.answerOut(this)">'+escT(p.t)+'</button>'; }).join('')+
    '<div class="ar-box" id="trWhyO"></div>'+
    '</section><div class="tr-row">'+backBtn()+'</div>');
}
function answerOut(btn){
  if(!btn || btn.disabled || !btn.isConnected) return;
  var ok = btn.dataset.ok==="1";
  var o = outList[outIx];
  btn.parentNode.querySelectorAll(".q-opt").forEach(function(x){
    x.disabled=true;
    if(x.dataset.ok==="1") x.classList.add("correct");
  });
  if(!ok) btn.classList.add("wrong");
  if(ok) outScore++;
  var why = document.getElementById("trWhyO");
  why.style.display="block";
  why.textContent = o.ar;
  var nxt = document.createElement("button");
  nxt.className="btn"; nxt.style.marginTop="12px";
  nxt.textContent = outIx<outList.length-1 ? "السؤال التالي" : "النتيجة";
  nxt.onclick=function(){ outIx++; showOut(); };
  btn.parentNode.appendChild(nxt);
}
function outDone(){
  var pct = Math.round(outScore/outList.length*100);
  stage('<section><div class="q-result">'+
    '<div class="muted">نتيجتك</div><div class="q-score">'+M37UI.ratio(outScore,outList.length)+' ('+M37UI.pct(pct)+')</div>'+
    '<div class="tr-ar" style="margin-top:8px">'+verdict(pct)+'</div>'+
    M37UI.resultActions([{label:'راجع أخطاءك',attrs:'onclick="M37Trainer.startWeak()"'},{label:'جولة جديدة',ghost:true,attrs:'onclick="M37Trainer.startOut()"'}])+
    '</div></section><div class="tr-row">'+backBtn()+'</div>');
}

/* ---------- public API + mount ---------- */
window.M37Trainer = {
  renderHome: renderHome,
  startCards: startCards, flipCard: flipCard, cardKnow: cardKnow, nextCard: nextCard, prevCard: prevCard,
  startQuiz: startQuiz, answer: answer,
  startType: startType, checkType: checkType, skipType: skipType,
  startWeak: startWeak, startWeakCards: startWeakCards,
  exportProgress: exportProgress, importProgress: importProgress, resetProgress: resetProgress,
  startOut: startOut, answerOut: answerOut,
  /* exposed so the weak-mode buttons can pass the current weak list */
  get weakList(){ return weakList; }
};

return function mount(el){
  mountEl = el;
  el.innerHTML = homeHtml();
  bindChips();
  renderHome();
};
})();
