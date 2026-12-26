/* Native Mechanics 37 routes for the approved Vibrations lessons. */
window.M37_SUBJECT_VIBRATIONS = (function(){
  'use strict';
  var base='#/vibrations';
  var assets='data/subjects/vibrations/';
  var units=window.M37_VIBRATIONS_CATALOG;
  var ar=M37UI.digits;
  var course='الاهتزازات الميكانيكية';
  var offlineReady;
  function prepareOffline(){
    if(!offlineReady)offlineReady=new Promise(function(resolve){
      var sw=navigator.serviceWorker;
      if(!sw){resolve(false);return;}
      var root=new URL('./',document.baseURI), worker=new URL('vibrations-offline.js',root);
      worker.searchParams.set('v',window.M37_VERSION);
      var timer=setTimeout(function(){finish(false);},8000);
      function finish(ready){clearTimeout(timer);sw.removeEventListener('controllerchange',controlled);resolve(ready);}
      function controlled(){if(sw.controller?.scriptURL===worker.href)finish(true);}
      sw.addEventListener('controllerchange',controlled);
      sw.register(worker.href,{scope:root.href}).then(controlled,function(){finish(false);});
      controlled();
    });
    return offlineReady;
  }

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
      '<div class="vp-podcast-actions"><button type="button" class="vp-podcast-play"><span aria-hidden="true">▶</span> شغّل الحلقة</button>'+
      '<button type="button" class="vp-podcast-play vp-podcast-restart" hidden>ابدأ من الأول</button></div>'+
      '<audio aria-label="مشغّل بودكاست مقدمة الوحدة" dir="ltr" preload="none" playsinline controls hidden></audio><p class="vp-podcast-status" role="status" hidden></p>'+
      '<p class="vp-podcast-note"><strong>'+(u.minor?'ملاحظة مصطلحية:':'تنبيه تصحيحي:')+'</strong> '+u.note+'</p></section>';
  }
  function bindPodcast(u,signal){
    var panel=document.querySelector('.vp-podcast');
    var player=panel.querySelector('audio');
    var button=panel.querySelector('.vp-podcast-play');
    var restart=panel.querySelector('.vp-podcast-restart');
    var status=panel.querySelector('.vp-podcast-status');
    var key='m37:vibrations:audio-position:'+new URL('./',document.baseURI).pathname+':'+u.id;
    var options={signal:signal};
    var session=navigator.mediaSession;
    var actions=['play','pause','stop','seekbackward','seekforward','seekto'];
    var sessionBound=false, loading=false, pending=null, lastSaved=-Infinity;
    var remembered=0;
    try {remembered=Number(localStorage.getItem(key));} catch(_){}
    if(!Number.isFinite(remembered)||remembered<1)remembered=0;
    function message(text){status.hidden=!text;status.textContent=text;}
    function label(time){
      var whole=Math.floor(time);
      return String(Math.floor(whole/60))+':'+String(whole%60).padStart(2,'0');
    }
    function offer(retry){
      button.hidden=false; player.hidden=true; restart.hidden=remembered<1;
      button.textContent=retry?'أعد المحاولة':remembered>=1?'كمّل من '+label(remembered):'شغّل الحلقة';
      if(remembered>=1&&!retry){
        var time=document.createElement('bdi'); time.dir='ltr'; time.textContent=label(remembered);
        button.replaceChildren('كمّل من ',time);
      }
    }
    function write(time){
      remembered=Number.isFinite(time)&&time>=1?time:0;
      try {
        if(remembered)localStorage.setItem(key,String(remembered));
        else localStorage.removeItem(key);
      } catch(_){}
      lastSaved=Date.now();
    }
    function save(force){
      if(pending!==null||player.readyState<1||player.error||!player.hasAttribute('src'))return;
      if(force||Date.now()-lastSaved>=2000)write(player.ended?0:player.currentTime);
    }
    function playbackState(state){if(sessionBound){try{session.playbackState=state;}catch(_){}}}
    function positionState(){
      if(!sessionBound||!session.setPositionState||!Number.isFinite(player.duration)||player.duration<=0)return;
      try{session.setPositionState({duration:player.duration,position:Math.min(player.duration,Math.max(0,player.currentTime)),playbackRate:player.playbackRate});}catch(_){}
    }
    function play(){
      // Keep the first native play inside the tap so iPhone does not need a separate gesture.
      player.play().catch(function(){if(!signal.aborted&&!player.error){loading=false;message('اضغط تشغيل في المشغّل.');}});
    }
    function seek(time){
      if(!Number.isFinite(time))return;
      if(Number.isFinite(player.duration))time=Math.min(player.duration,time);
      try{player.currentTime=Math.max(0,time);}catch(_){}
    }
    function bindSession(){
      if(!session||sessionBound)return;
      sessionBound=true;
      try{session.metadata=new MediaMetadata({title:u.title,artist:course,album:'بودكاست مقدمة الوحدة',artwork:[
        {src:new URL('icon-192.png',document.baseURI).href,sizes:'192x192',type:'image/png'},
        {src:new URL('icon-512.png',document.baseURI).href,sizes:'512x512',type:'image/png'}
      ]});}catch(_){}
      var handlers=[play,function(){player.pause();},function(){player.pause();},
        function(e){seek(player.currentTime-(e.seekOffset||10));},function(e){seek(player.currentTime+(e.seekOffset||10));},
        function(e){seek(e.seekTime);}];
      actions.forEach(function(action,i){try{session.setActionHandler(action,handlers[i]);}catch(_){}});
    }
    function start(at){
      if(loading)return;
      loading=true; button.hidden=true; restart.hidden=true; player.hidden=false; message('جارٍ تحميل الحلقة…');
      var fresh=!player.hasAttribute('src')||player.error;
      if(fresh){
        pending=at;
        // Direct media URL with Range support, no prefetch or blob. No mobile visibility pause.
        player.src=assets+'audio/'+u.audio+'?recording=1';
      }
      seek(at); // Set the default start before play where the browser supports it.
      bindSession();
      if(fresh)focus(player);
      play();
    }
    player.addEventListener('loadedmetadata',function(){
      if(pending!==null){
        var at=pending;
        if(Number.isFinite(player.duration)&&at>=player.duration-1){at=0;write(0);}
        seek(at); pending=null;
      }
      positionState();
    },options);
    player.addEventListener('playing',function(){loading=false;restart.hidden=false;message('');playbackState('playing');positionState();},options);
    player.addEventListener('pause',function(){playbackState('paused');save(true);},options);
    player.addEventListener('ended',function(){write(0);playbackState('paused');},options);
    player.addEventListener('seeked',function(){save(true);positionState();},options);
    player.addEventListener('ratechange',positionState,options);
    player.addEventListener('timeupdate',function(){save(false);},options);
    player.addEventListener('error',function(){
      loading=false; pending=null; playbackState('none'); offer(true); message('الصوت ما اشتغل. جرّب تاني.');
    },options);
    button.addEventListener('click',function(){start(remembered);},options);
    restart.addEventListener('click',function(){write(0);start(0);},options);
    window.addEventListener('pagehide',function(){save(true);},options);
    document.addEventListener('visibilitychange',function(){if(document.hidden)save(true);},options);
    signal.addEventListener('abort',function(){
      save(true);
      if(player.hasAttribute('src')){player.pause();player.removeAttribute('src');player.load();}
      if(sessionBound){
        actions.forEach(function(action){try{session.setActionHandler(action,null);}catch(_){}});
        try{session.metadata=null;session.playbackState='none';if(session.setPositionState)session.setPositionState();}catch(_){}
      }
    },{once:true});
    offer(false);
    if(navigator.serviceWorker){
      button.disabled=true; restart.disabled=true; message('جارٍ تجهيز المشغّل…');
      prepareOffline().then(function(){if(!signal.aborted){button.disabled=false;restart.disabled=false;message('');}});
    }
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
