/* MATLAB command trainer — custom tool mounted at #/matlab/trainer.
   Registered here as M37_CUSTOM_TOOLS["matlab:trainer"]; the "trainer" section entry lives
   in data/subjects/matlab.js, so the tab and routing come from the site's own router.
   Chrome, theme, RTL/LTR page context and tokens are the site's; progress is stored under
   the m37:matlab:trainer:v2 key. Data: data/subjects/matlab/trainer-data.js (77 commands,
   69 output questions, lectures 1-4). */
window.M37_CUSTOM_TOOLS = window.M37_CUSTOM_TOOLS || {};
window.M37_CUSTOM_TOOLS["matlab:trainer"] = (function(){
"use strict";

var COMMANDS = (window.M37_TRAINER_DATA && window.M37_TRAINER_DATA.commands) || [];
var OUTPUTS  = (window.M37_TRAINER_DATA && window.M37_TRAINER_DATA.outputs)  || [];

var LEC_AR = {1:"محاضرة ١", 2:"محاضرة ٢", 3:"محاضرة ٣", 4:"محاضرة ٤"};
var KIND_AR = {command:"أمر", variable:"متغير جاهز", value:"قيمة جاهزة", operator:"معامل", symbol:"رمز", shortcut:"اختصار", syntax:"صيغة كتابة"};
var TYPE_PROMPT = {command:"اكتب الأمر (أو واحد من الأوامر):", variable:"اكتب اسم المتغير:", value:"اكتب القيمة:", operator:"اكتب المعامل:", symbol:"اكتب الرمز:", shortcut:"اكتب الاختصار:", syntax:"اكتب الصيغة:"};
var DUE_MS = 48*60*60*1000; /* الإتقان بيرجع للمراجعة بعد ٤٨ ساعة */
var STORE_KEY = "m37:matlab:trainer:v2";
function kindOf(c){ return KIND_AR[c.kind||"command"]; }
var lecSet = {1:true, 2:true, 3:true, 4:true};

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
function pool(){ return COMMANDS.filter(function(c){ return lecSet[c.m]; }); }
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
  if(cand.length<n) cand = COMMANDS.filter(function(x){ return x.cmd!==c.cmd; });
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

/* ---------- الهيكل ---------- */
var mountEl = null;

var HOME_HTML =
'<div class="tr" dir="rtl" lang="ar">' +
'<div id="trHome">' +
  '<div class="q-banner tr-hidden" id="trSaveWarn">المتصفح ده ما بيحفظ التقدم. صدّر تقدمك من الزر تحت عشان ما يضيع.</div>' +
  '<div class="muted" style="margin-bottom:12px">محاضرات ١ لـ ٤ — احفظ الأوامر بالتكرار، وتدرّب على أسئلة النواتج بالإنجليزي.</div>' +
  '<section>' +
    '<h2>إتقانك حسب المحاضرة</h2>' +
    '<div id="trLecBars"></div>' +
    '<div class="muted" style="margin-top:10px" id="trMastery"></div>' +
  '</section>' +
  '<section>' +
    '<h2>التدريب</h2>' +
    '<div class="muted" style="margin-bottom:8px">اختار المحاضرات اللي عايز تشتغل عليها (أي تشكيلة):</div>' +
    '<div class="tr-chips" id="trLecChips">' +
      '<button class="tr-chip on" data-lec="1">محاضرة ١</button>' +
      '<button class="tr-chip on" data-lec="2">محاضرة ٢</button>' +
      '<button class="tr-chip on" data-lec="3">محاضرة ٣</button>' +
      '<button class="tr-chip on" data-lec="4">محاضرة ٤</button>' +
      '<button class="tr-chip on" data-lec="0">الكل</button>' +
    '</div>' +
    '<div class="tr-modes">' +
      '<div class="tr-mode" onclick="M37Trainer.startCards()"><b>بطاقات</b><span>الأمر وشرحه، وقيّم نفسك</span></div>' +
      '<div class="tr-mode" onclick="M37Trainer.startQuiz()"><b>اختبار سريع</b><span>١٠ أسئلة اختيار من متعدد</span></div>' +
      '<div class="tr-mode" onclick="M37Trainer.startType()"><b>اكتب الأمر</b><span>نشوف الشرح وأنت تكتب — وزنو أكبر</span></div>' +
      '<div class="tr-mode" onclick="M37Trainer.startWeak()"><b>ركّز على ضعفك</b><span>الغلطان والمستحق للمراجعة</span></div>' +
      '<div class="tr-mode wide" onclick="M37Trainer.startOut()"><b>شنو الناتج؟</b><span>أسئلة Output بالإنجليزي — ٦٩ سؤال من المحاضرات</span></div>' +
    '</div>' +
  '</section>' +
  '<section>' +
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
    '</div>' +
  '</section>' +
'</div>' +
'<div id="trStage" class="tr-hidden"></div>' +
'</div>';

function renderHome(){
  document.getElementById("trHome").classList.remove("tr-hidden");
  document.getElementById("trStage").classList.add("tr-hidden");
  if(saveFailed) document.getElementById("trSaveWarn").classList.remove("tr-hidden");
  var bars="", mastered=0, due=0, weak=[];
  [1,2,3,4].forEach(function(l){
    var set = COMMANDS.filter(function(c){return c.m===l;});
    var md = set.filter(function(c){return statusOf(c)==="mastered";}).length;
    bars += '<div class="tr-bar-row"><span class="tr-bar-nm">'+LEC_AR[l]+'</span><div class="p-bar"><div style="width:'+Math.round(md/set.length*100)+'%"></div></div><span class="tr-bar-pc">'+md+'/'+set.length+'</span></div>';
  });
  COMMANDS.forEach(function(c){
    var st=statusOf(c);
    if(st==="mastered") mastered++;
    if(st==="due"){ due++; weak.push(c.cmd); }
    var s=store[c.cmd];
    if(s && !s.ms && (s.tw+s.mw)>(s.tr+s.mr)) weak.push(c.cmd);
  });
  document.getElementById("trLecBars").innerHTML = bars;
  document.getElementById("trMastery").textContent =
    mastered+" متقن من "+COMMANDS.length+" عنصر"+(due?" — "+due+" مستحق مراجعة (الإتقان بيرجع بعد ٤٨ ساعة)":"")+". الإتقان: ٣ نقاط صح — المكتوبة نقطتين والاختيارية نقطة — وأكتر من الغلطات، وأي غلطة بترجعو.";
  var wl = document.getElementById("trWeakList");
  wl.innerHTML = weak.length ? weak.map(function(c){return "<li>"+escT(c)+"</li>";}).join("") : "<li class='muted'>ما في عناصر ضعيفة لحد الآن — شغل مرتب</li>";
}
function bindChips(){
  document.getElementById("trLecChips").addEventListener("click", function(e){
    var b = e.target.closest(".tr-chip"); if(!b) return;
    var l = +b.dataset.lec;
    if(l===0){ lecSet = {1:true, 2:true, 3:true, 4:true}; }
    else{
      var next = !lecSet[l];
      var count = Object.keys(lecSet).filter(function(k){return lecSet[k];}).length;
      if(!next && count===1) return;
      lecSet[l] = next;
    }
    var all = [1,2,3,4].every(function(k){return lecSet[k];});
    this.querySelectorAll(".tr-chip").forEach(function(c){
      var cl = +c.dataset.lec;
      c.classList.toggle("on", cl===0 ? all : !!lecSet[cl]);
    });
  });
}
function backBtn(){ return '<button class="btn ghost" onclick="M37Trainer.renderHome()">رجوع</button>'; }
function stage(html){
  document.getElementById("trHome").classList.add("tr-hidden");
  var s=document.getElementById("trStage");
  s.classList.remove("tr-hidden"); s.innerHTML=html;
  window.scrollTo(0,0);
}

/* ---------- البطاقات ---------- */
var cardDeck=[], cardIx=0, flipped=false;
function startCards(){ cardDeck = weightedPick(pool(), pool().length); cardIx=0; showCard(); }
function kindTag(c){
  var st = statusOf(c);
  var extra = st==="due" ? ' <span class="cat-tag tr-tag-due">مستحق مراجعة</span>' : (st==="mastered"?' <span class="cat-tag">متقن</span>':'');
  return '<span class="cat-tag">'+kindOf(c)+'</span>'+extra;
}
function showCard(){
  flipped=false;
  var c = cardDeck[cardIx];
  stage('<div class="cat-tag">'+LEC_AR[c.m]+' — بطاقة '+(cardIx+1)+' من '+cardDeck.length+'</div>'+
    '<section class="tr-flip" onclick="M37Trainer.flipCard()" id="trFlip">'+
      kindTag(c)+
      '<div class="tr-cmd">'+escT(c.cmd)+'</div>'+
      '<div class="tr-ex"><code>'+escT(c.ex)+'</code></div>'+
      '<div class="muted" style="margin-top:10px">اضغط البطاقة عشان تشوف الشرح</div>'+
    '</section>'+
    '<div class="tr-row" id="trCardBtns">'+
      (cardIx>0?'<button class="btn ghost" onclick="M37Trainer.prevCard()">السابق</button>':'')+
      '<button class="btn" onclick="M37Trainer.nextCard()">'+(cardIx<cardDeck.length-1?'التالي':'خلصت')+'</button>'+
      backBtn()+
    '</div>');
}
function flipCard(){
  if(flipped) return; flipped=true;
  var c = cardDeck[cardIx];
  var f = document.getElementById("trFlip");
  f.classList.add("flipped");
  f.innerHTML =
    kindTag(c)+
    '<div class="tr-cmd">'+escT(c.cmd)+'</div>'+
    '<div class="tr-ar">'+escT(c.ar)+'</div>'+
    '<div class="tr-ex" style="margin-top:8px"><code>'+escT(c.ex)+'</code></div>';
  document.getElementById("trCardBtns").innerHTML =
    '<button class="btn" onclick="M37Trainer.cardKnow(true)">عارفو</button>'+
    '<button class="btn ghost" onclick="M37Trainer.cardKnow(false)">ما عارفو</button>'+
    '<button class="btn ghost" onclick="M37Trainer.nextCard()">تخطي</button>';
}
function cardKnow(ok){
  mark(cardDeck[cardIx].cmd, ok, false);
  nextCard();
}
function nextCard(){
  if(cardIx<cardDeck.length-1){ cardIx++; showCard(); } else renderHome();
}
function prevCard(){ if(cardIx>0){ cardIx--; showCard(); } }

/* ---------- الاختبار السريع ---------- */
var quiz=[], quizIx=0, quizScore=0;
function startQuiz(fromList){
  quiz = weightedPick(fromList || pool(), Math.min(10, (fromList||pool()).length));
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
  stage('<div class="cat-tag">'+LEC_AR[c.m]+' — سؤال '+(quizIx+1)+' من '+quiz.length+'</div>'+
    '<section>'+qHtml+
    opts.map(function(o){ return '<button class="q-opt '+(o.mono?'tr-qopt-mono':'tr-qopt-ar')+'" data-ok="'+(o.ok?1:0)+'" onclick="M37Trainer.answer(this)">'+escT(o.t)+'</button>'; }).join("")+
    '<div class="ar-box" id="trWhy"></div>'+
    '</section><div class="tr-row">'+backBtn()+'</div>');
}
function answer(btn){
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
  why.innerHTML = '<code>'+escT(c.cmd)+'</code> — '+escT(c.ar)+'<br><code>'+escT(c.ex)+'</code>';
  var nxt = document.createElement("button");
  nxt.className="btn"; nxt.style.marginTop="12px";
  nxt.textContent = quizIx<quiz.length-1 ? "السؤال الجاي" : "النتيجة";
  nxt.onclick=function(){ quizIx++; showQuiz(); };
  btn.parentNode.appendChild(nxt);
}
function verdict(pct){ return pct>=80 ? "ممتاز، شغل نضيف" : pct>=50 ? "كويس، راجع الغلطات وحاول تاني" : "تحتاج مراجعة — جرب البطاقات الأول"; }
function quizDone(){
  var pct = Math.round(quizScore/quiz.length*100);
  stage('<section><div class="q-result">'+
    '<div class="muted">نتيجتك</div><div class="q-score">'+quizScore+' / '+quiz.length+' ('+pct+'%)</div>'+
    '<div class="tr-ar" style="margin-top:8px">'+verdict(pct)+'</div>'+
    '</div></section><div class="tr-row"><button class="btn" onclick="M37Trainer.startQuiz()">جولة جديدة</button>'+backBtn()+'</div>');
}

/* ---------- اكتب الأمر ---------- */
var typeList=[], typeIx=0, typeScore=0;
function startType(fromList){
  typeList = weightedPick(fromList || pool(), Math.min(10, (fromList||pool()).length));
  typeIx=0; typeScore=0; showType();
}
function showType(){
  if(typeIx>=typeList.length){ return typeDone(); }
  var c = typeList[typeIx];
  var prompt = TYPE_PROMPT[c.kind||"command"];
  stage('<div class="cat-tag">'+LEC_AR[c.m]+' — '+(typeIx+1)+' من '+typeList.length+'</div>'+
    '<section>'+kindTag(c)+'<div class="tr-ar">'+escT(c.ar)+'</div>'+
    '<div class="muted" style="margin:10px 0 6px">'+prompt+'</div>'+
    '<input type="text" id="trAns" class="cs-search" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="..." onkeydown="if(event.key===\'Enter\')M37Trainer.checkType()">'+
    '<div class="tr-row"><button class="btn" onclick="M37Trainer.checkType()">تحقق</button>'+
    '<button class="btn ghost" onclick="M37Trainer.skipType()">ما عارف</button></div>'+
    '<div id="trFb" style="margin-top:12px"></div></section><div class="tr-row">'+backBtn()+'</div>');
  setTimeout(function(){ var i=document.getElementById("trAns"); if(i) i.focus(); },50);
}
function checkType(){
  var c = typeList[typeIx];
  var v = document.getElementById("trAns").value;
  var ok = accepted(c).indexOf(norm(v)) >= 0;
  mark(c.cmd, ok, true);
  if(ok) typeScore++;
  typeFb(ok, c);
}
function skipType(){
  var c = typeList[typeIx];
  mark(c.cmd, false, true);
  typeFb(false, c);
}
function typeFb(ok, c){
  document.getElementById("trFb").innerHTML =
    '<div style="color:var(--'+(ok?'ok':'bad')+');font-weight:700">'+(ok?"صح":"غلط")+'</div>'+
    '<div class="tr-cmd">'+escT(c.cmd)+'</div><div class="tr-ex"><code>'+escT(c.ex)+'</code></div>';
  var nxt=document.createElement("button");
  nxt.className="btn"; nxt.style.marginTop="10px";
  nxt.textContent = typeIx<typeList.length-1 ? "الجاي" : "النتيجة";
  nxt.onclick=function(){ typeIx++; showType(); };
  document.getElementById("trFb").appendChild(nxt);
  document.getElementById("trAns").disabled=true;
}
function typeDone(){
  var pct = Math.round(typeScore/typeList.length*100);
  stage('<section><div class="q-result">'+
    '<div class="muted">نتيجتك</div><div class="q-score">'+typeScore+' / '+typeList.length+' ('+pct+'%)</div>'+
    '<div class="tr-ar" style="margin-top:8px">'+verdict(pct)+'</div>'+
    '</div></section><div class="tr-row"><button class="btn" onclick="M37Trainer.startType()">جولة جديدة</button>'+backBtn()+'</div>');
}

/* ---------- ركّز على ضعفك ---------- */
var weakList=[];
function startWeak(){
  weakList = pool().filter(function(c){
    var s=store[c.cmd];
    return statusOf(c)==="due" || (s && !s.ms && (s.tw+s.mw)>(s.tr+s.mr));
  });
  if(!weakList.length){
    stage('<section><div class="tr-ar">ما في عناصر ضعيفة أو مستحقة للمراجعة في الاختيار ده. حلك نضيف — جرب اختبار سريع.</div></section><div class="tr-row">'+backBtn()+'</div>');
    return;
  }
  stage('<section><div class="tr-ar" style="margin-bottom:10px">عندك '+weakList.length+' عنصر محتاجين شغل (غلطان أو مستحق مراجعة). اختار طريقة المراجعة:</div>'+
    '<div class="tr-row"><button class="btn" onclick="M37Trainer.startQuiz(M37Trainer.weakList)">اختبار فيهم</button>'+
    '<button class="btn" onclick="M37Trainer.startType(M37Trainer.weakList)">اكتبهم</button>'+
    '<button class="btn ghost" onclick="M37Trainer.startWeakCards()">بطاقاتهم</button>'+backBtn()+'</div></section>');
}
function startWeakCards(){ cardDeck=weightedPick(weakList,weakList.length); cardIx=0; showCard(); }

/* ---------- تصدير واستيراد ومسح ---------- */
function exportProgress(){
  var blob = new Blob([JSON.stringify(store,null,1)], {type:"application/json"});
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "matlab-trainer-progress.json";
  a.click();
}
function importProgress(inp){
  var f = inp.files && inp.files[0]; if(!f) return;
  var r = new FileReader();
  r.onload = function(){
    try{
      var d = JSON.parse(r.result);
      if(d && typeof d==="object"){ store = d; save(); renderHome(); }
    }catch(e){ alert("الملف ده ما صالح للاستيراد"); }
  };
  r.readAsText(f);
  inp.value="";
}
function resetProgress(){
  if(confirm("بتمسح تقدمك كلو. متأكد؟")){ store={}; save(); renderHome(); }
}

/* ---------- شنو الناتج؟ (أسئلة Output من بنك المحاضرات) ---------- */
var outList=[], outIx=0, outScore=0;
function outPool(){ return OUTPUTS.filter(function(o){ return lecSet[o.m]; }); }
function startOut(fromList){
  var src = fromList || outPool();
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
  stage('<div class="cat-tag">'+LEC_AR[o.m]+' — سؤال '+(outIx+1)+' من '+outList.length+'</div>'+
    '<section>'+
    '<div class="q-question" dir="ltr" style="text-align:left;font-size:1.02rem">'+qWithCode(o.q)+'</div>'+
    opts.map(function(p){ return '<button class="q-opt '+(p.mono?'tr-qopt-mono':'tr-qopt-ar')+'" data-ok="'+(p.ok?1:0)+'" onclick="M37Trainer.answerOut(this)">'+escT(p.t)+'</button>'; }).join('')+
    '<div class="ar-box" id="trWhyO"></div>'+
    '</section><div class="tr-row">'+backBtn()+'</div>');
}
function answerOut(btn){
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
  nxt.textContent = outIx<outList.length-1 ? "السؤال الجاي" : "النتيجة";
  nxt.onclick=function(){ outIx++; showOut(); };
  btn.parentNode.appendChild(nxt);
}
function outDone(){
  var pct = Math.round(outScore/outList.length*100);
  stage('<section><div class="q-result">'+
    '<div class="muted">نتيجتك</div><div class="q-score">'+outScore+' / '+outList.length+' ('+pct+'%)</div>'+
    '<div class="tr-ar" style="margin-top:8px">'+verdict(pct)+'</div>'+
    '</div></section><div class="tr-row"><button class="btn" onclick="M37Trainer.startOut()">جولة جديدة</button>'+backBtn()+'</div>');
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
  el.innerHTML = HOME_HTML;
  bindChips();
  renderHome();
};
})();
