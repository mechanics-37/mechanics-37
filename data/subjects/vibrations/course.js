/* Native Mechanics 37 routes for the approved Vibrations lessons. */
window.M37_SUBJECT_VIBRATIONS = (function(){
  'use strict';
  var base='#/vibrations';
  var assets='data/subjects/vibrations/';
  var units=window.M37_VIBRATIONS_CATALOG;
  var ar=M37UI.digits;
  var course='الاهتزازات الميكانيكية';
  function modulePath(u){return base+'/module/'+u.id;}
  function lessonPath(u,n){return base+'/lesson/'+u.id+'/'+n;}
  function num(u,n){return ar(u.id+'.'+n);}
  function unitLabel(u){return 'الوحدة '+ar(u.id);}
  function back(path,label){return '<nav class="back" aria-label="الرجوع"><a href="'+path+'">→ '+esc(label)+'</a></nav>';}
  function focus(el,scroll){if(!el)return;el.tabIndex=-1;if(scroll)el.scrollIntoView({block:'start',behavior:'instant'});el.focus({preventScroll:true});}
  function wrap(html,title,u,n,mount){
    return {html:'<div class="site-route vp-page" lang="ar" dir="rtl"><div class="vp-content" data-unit="'+(u?u.id:0)+'" data-lesson="'+(n||0)+'">'+html+'</div></div>',title:title,mount:mount||function(){focus(document.querySelector('.vp-page h1'));}};
  }
  function dashboard(){
    var cards=units.map(function(u){return '<a class="card" href="'+modulePath(u)+'"><span class="badge">'+unitLabel(u)+'</span><h3>'+esc(u.title)+'</h3><p class="desc">'+M37UI.lessons(u.lessons.length)+'</p></a>';}).join('');
    return wrap(M37UI.hero('Mechanical Vibrations',course,'المقرر','٦ وحدات · ٣٣ درسًا وبودكاست لكل وحدة',null,true)+
      '<section aria-labelledby="vp-units"><div class="sec-head"><h2 id="vp-units" class="sec-title">الوحدات</h2></div><div class="grid vp-course-grid">'+cards+'</div></section>',course);
  }
  function podcast(u){
    return '<section class="vp-podcast" aria-labelledby="vp-podcast-heading"><header class="vp-podcast-heading"><h2 id="vp-podcast-heading">بودكاست مقدمة الوحدة</h2><span dir="ltr">'+esc(u.duration)+'</span></header>'+
      '<button type="button" class="vp-podcast-play"><span aria-hidden="true">▶</span> شغّل الحلقة</button>'+
      '<audio aria-label="مشغّل بودكاست مقدمة الوحدة" dir="ltr" preload="none" controls hidden></audio><p class="vp-podcast-status" role="status" hidden></p>'+
      '<p class="vp-podcast-note"><strong>'+(u.minor?'ملاحظة مصطلحية:':'تنبيه تصحيحي:')+'</strong> '+u.note+'</p></section>';
  }
  function bindPodcast(u,signal){
    var player=document.querySelector('.vp-podcast audio');
    var button=document.querySelector('.vp-podcast-play');
    var status=document.querySelector('.vp-podcast-status');
    function message(text){status.hidden=!text;status.textContent=text;}
    player.addEventListener('error',function(){
      if(signal.aborted)return;
      button.hidden=false;player.hidden=true;button.textContent='أعد المحاولة';message('الصوت ما اشتغل. جرّب تاني.');
    });
    player.addEventListener('playing',function(){message('');});
    button.addEventListener('click',function(){
      button.hidden=true;player.hidden=false;message('جارٍ تحميل الحلقة…');
      // Use normal byte-range playback. No source or request until this click.
      player.src=assets+'audio/'+u.audio+'?v='+encodeURIComponent(window.M37_VERSION);
      focus(player);
      player.play().catch(function(){if(!signal.aborted&&!player.error)message('اضغط تشغيل في المشغّل.');});
    });
    signal.addEventListener('abort',function(){
      if(!player.hasAttribute('src'))return;
      player.pause();player.removeAttribute('src');player.load();
    },{once:true});
  }
  function moduleView(u){
    var list=u.lessons.map(function(l){return '<li><a href="'+lessonPath(u,l.n)+'"><span class="vp-unit-number" dir="ltr">'+num(u,l.n)+'</span><span class="vp-unit-titles"><strong dir="ltr" lang="en">'+esc(l.title)+'</strong><span>'+esc(l.subtitle)+'</span></span><span class="vp-unit-chevron" aria-hidden="true">‹</span></a></li>';}).join('');
    var remaining=u.planned-u.lessons.length;
    var locked=remaining?'<p class="vp-locked-note">الدروس <bdi dir="ltr">'+num(u,u.lessons.length+1)+'–'+num(u,u.planned)+'</bdi> لسه ما نزلت.</p>':'';
    return wrap(back(base,'كل الوحدات')+M37UI.hero(u.title,'',unitLabel(u),'',null,false)+podcast(u)+
      '<nav aria-label="دروس الوحدة"><ol class="vp-unit-list">'+list+'</ol></nav>'+locked,u.title,u,0,function(signal){
        focus(document.querySelector('.vp-page h1'));bindPodcast(u,signal);
      });
  }
  function lessonView(u,lesson,anchor){
    var n=lesson.n;
    var html=window.M37_VIBRATIONS_LESSONS[u.id+'-'+n];
    if(typeof html!=='string')throw new Error('Vibrations lesson content missing');
    function adjacent(unit,k,label){return '<a href="'+lessonPath(unit,k)+'"><b>'+label+'</b><span><bdi dir="ltr">'+num(unit,k)+'</bdi> · '+esc(unit.lessons[k-1].subtitle)+'</span></a>';}
    var prev=u.id>1?units[u.id-2]:null,next=units[u.id];
    var paging=(n>1?adjacent(u,n-1,'الدرس السابق'):prev?adjacent(prev,prev.lessons.length,'الدرس السابق'):'')+
      (n<u.lessons.length?adjacent(u,n+1,'الدرس التالي'):next?adjacent(next,1,'الدرس التالي'):'');
    return wrap(back(modulePath(u),'فهرس '+unitLabel(u))+'<article aria-label="الدرس '+num(u,n)+'">'+html+'</article>'+
      (paging?'<nav class="vp-unit-paging" aria-label="التنقّل بين الدروس">'+paging+'</nav>':''),lesson.title,u,n,function(){
        var root=document.querySelector('.vp-page article'), here=lessonPath(u,n);
        root.querySelectorAll('a[href^="#"]').forEach(function(a){
          var key=a.getAttribute('href').slice(1);
          var target=/^lesson-([1-6])-([1-9]\d*)$/.exec(key);
          if(target)a.setAttribute('href',lessonPath(units[Number(target[1])-1],Number(target[2])));
          else a.setAttribute('href',here+'/'+encodeURIComponent(key));
        });
        var dest;
        try{if(anchor)dest=document.getElementById(decodeURIComponent(anchor));}catch(_){}
        focus(dest&&root.contains(dest)?dest:root.querySelector('h1'),!!(dest&&root.contains(dest)));
      });
  }
  function render(parts){
    var mode=parts[0]||'dashboard', id=/^[1-6]$/.test(parts[1])?Number(parts[1]):0;
    if(mode==='dashboard'&&parts.length<=1)return dashboard();
    if(!id)return null;
    var u=units[id-1];
    if(mode==='module'&&parts.length===2)return moduleView(u);
    if(mode==='lesson'&&parts.length>=3&&parts.length<=4&&/^[1-9]\d*$/.test(parts[2])){
      var n=Number(parts[2]), lesson=u.lessons[n-1];
      if(lesson)return lessonView(u,lesson,parts[3]);
      if(n<=u.planned){location.replace(modulePath(u));return {html:'',title:u.title};}
    }
    return null;
  }
  return {sections:[{id:'dashboard',title:'الوحدات'},{id:'module',title:'فهرس الوحدات',type:'modules'}],
    modules:units.map(function(u){return {id:u.id,title:u.title};}),render:render};
})();
