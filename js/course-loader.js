/* Load only data and tools needed by the active route. Shared dashboard metadata
   mirrors the existing banks' sizes; change it with a course's bank/lesson structure. */
var MATLAB_RELEASES = {
  6: {at: Date.parse('2026-12-19T22:00:00Z'), note:'بتتفتح يوم الأحد ٢٠ ديسمبر ٢٠٢٦'},
  7: {at: Date.parse('2026-12-26T22:00:00Z'), note:'بتتفتح يوم الأحد ٢٧ ديسمبر ٢٠٢٦'}
};
function matlabLectureLock(id){var r=MATLAB_RELEASES[id];return r&&Date.now()<r.at?r:null;}
var M37CourseMeta=(function(){
  var matlab=[100,100,100,100,100,100,100];
  var design=[5,5,5,3,7], designReady=[1,2,3,4,5];
  var economicsTotal=8;
  var heat=[7,6,3,5], heatKey='m37:hmt2:mcq:v1';
  function read(key){try{var p=JSON.parse(localStorage.getItem(key));return p&&typeof p==='object'?p:{};}catch(_){return {};}}
  var designParts=['quiz','extra'];
  function designModuleProgress(n,p){
    var lessons=design[n-1], done=0;
    for(var i=0;i<lessons;i++)designParts.forEach(function(part){if(p[n+'-'+i+'-'+part])done++;});
    if(p['E'+n]!=null)done+=Math.max(0,Math.min(100,p['E'+n]))/100;
    return Math.round(100*done/(lessons*designParts.length+1));
  }
  function progress(id){
    if(id==='matlab'){
      var p=prog(), total=0, available=0;
      matlab.forEach(function(count,i){
        var n=i+1;if(!count||matlabLectureLock(n))return;
        var sets=Math.ceil(count/10), done=Number(!!p.read[n]);
        for(var j=0;j<sets;j++)if(practiceDone(p,n+'-'+j))done++;
        if(p.examBest[n]!=null)done+=Math.max(0,Math.min(100,p.examBest[n]))/100;
        total+=Math.round(100*done/(sets+2));available++;
      });return [{label:'الدراسة في الوحدات المتاحة',pct:available?Math.round(total/available):0}];
    }
    if(id==='engineering-design-2'){
      var dp=read('m37:ed2:progress'), sum=0;
      designReady.forEach(function(n){sum+=designModuleProgress(n,dp);});return [{label:'تقدّم الوحدات الخمس',pct:Math.round(sum/design.length)}];
    }
    if(id==='heat-mass-transfer'){
      var legacy=read(heatKey), count=0, groups=0;
      heat.forEach(function(n,i){groups+=n;for(var j=1;j<=n;j++){
        var k=(i+1)+'.'+j, s;
        try{var raw=localStorage.getItem(heatKey+':group:'+k);s=raw===null?legacy[k]:JSON.parse(raw);}catch(_){}
        if(Number.isInteger(s?.best))count++;
      }});
      return [{label:'بنك الأسئلة',pct:Math.round(100*count/groups)}];
    }
    return [];
  }
  return {progress:progress,economicsTotal:economicsTotal,designParts:Object.freeze(designParts),designModuleProgress:designModuleProgress,designReady:function(n){return designReady.indexOf(n)>=0;},designAvailable:function(){return designReady.length;},designTotal:design.length,matlabQuestions:function(id){return matlab[id-1]||0;},matlabAvailable:function(){return matlab.filter(function(n,i){return n&&!matlabLectureLock(i+1);}).length;},matlabTotal:matlab.length};
})();
var M37CourseLoader=(function(){
  var scripts=new Map(), complete=new Set();
  var prefix='data/subjects/';
  function designReadyModule(mid){return Number.isInteger(mid)&&mid>=1&&mid<=5;}
  function plan(id,parts){
    var mode=parts[0]||'dashboard', mid=Number(parts[1]), paths=[];
    if(id==='matlab'){
      paths.push(prefix+'matlab.js','js/renderers/content.js');
      if(/^(module|practice|exam)$/.test(mode)&&Number.isInteger(mid)&&mid>=1&&mid<=7&&!matlabLectureLock(mid))paths.push(prefix+'matlab/module'+mid+'.js');
      if(mode==='mock'&&!matlabLectureLock(7))for(var n=1;n<=7;n++)paths.push(prefix+'matlab/module'+n+'.js');
      if(mode==='module')paths.push('js/renderers/flashcards.js');
      if(/^(exam|mock)$/.test(mode))paths.push('js/renderers/timed-exam.js');
      if(/^(exam|mock|quiz|practice|block-names|module)$/.test(mode))paths.push('js/renderers/exam.js');
      if(mode==='cheatsheet')paths.push('js/renderers/cheatsheet.js');
      if(mode==='trainer')paths.push('js/renderers/custom-tool.js',prefix+'matlab/trainer-data.js','js/renderers/trainer.js');
    }else if(id==='engineering-design-2'){
      paths.push(prefix+'engineering-design-2/reviewed.js',prefix+'engineering-design-2.js');
      if(/^(module|practice|fullquiz|bank|references)$/.test(mode)&&designReadyModule(mid))paths.push(prefix+'engineering-design-2/module'+mid+'.js');
      if(mode==='fullquiz')paths.push('js/renderers/timed-exam.js');
    }else if(id==='engineering-economics'){
      paths.push(prefix+'engineering-economics/lectures.js',prefix+'engineering-economics.js');
    }else if(id==='vibrations'){
      var vib=prefix+'vibrations/';
      paths.push(vib+'catalog.js',vib+'course.js',vib+'lesson.css');
      if(mode==='lesson'&&/^[1-6]$/.test(parts[1])&&/^[1-9][0-9]?$/.test(parts[2])&&Number(parts[2])<=[6,6,5,6,2,8][mid-1]){
        paths.push(vib+'lessons/'+parts[1]+'-'+parts[2]+'.js');
      }
    }else if(id==='heat-mass-transfer'){
      paths.push(prefix+'heat-mass-transfer/mcq-bank.js',prefix+'heat-mass-transfer/mcq-view.js');
    }
    return paths;
  }
  function script(path){
    if(scripts.has(path))return scripts.get(path);
    var promise=new Promise(function(resolve,reject){
      var style=path.endsWith('.css'), el=document.createElement(style?'link':'script');
      var url=path+'?v='+encodeURIComponent(window.M37_VERSION);
      if(style){el.rel='stylesheet';el.href=url;}
      else{el.async=false;el.src=url;}
      var failure=null;
      function evaluateError(e){
        if(e.filename===el.src)failure=e.error||new Error(e.message||('Could not evaluate '+path));
      }
      function finish(err){
        window.removeEventListener('error',evaluateError);
        if(err){
          complete.delete(path);scripts.delete(path);el.remove();reject(err);return;
        }
        complete.add(path);resolve();
      }
      // A same-origin script can throw even though its element later fires load.
      if(!style)window.addEventListener('error',evaluateError);
      el.onload=function(){finish(failure);};
      el.onerror=function(){finish(failure||new Error('Could not load '+path));};
      document.head.appendChild(el);
    });scripts.set(path,promise);return promise;
  }
  function ready(id,parts){return plan(id,parts).every(function(path){return complete.has(path);});}
  function load(id,parts){return plan(id,parts).reduce(function(queue,path){return queue.then(function(){return script(path);});},Promise.resolve());}
  function prefetchedRoute(){
    var parts=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
    if(/^(m|practice|exam|quiz|cheatsheet)$/.test(parts[0]||''))parts=['matlab',parts[0]==='m'?'module':parts[0]].concat(parts.slice(1));
    if(parts[0])load(parts[0],parts.slice(1)).catch(function(){});
  }
  prefetchedRoute();
  return {load:load,ready:ready};
})();
