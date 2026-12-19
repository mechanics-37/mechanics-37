/* Reviewed bank rules. Keep supplied originals, adapted variants, and ungraded references distinct. */
var M37ED2Reviewed = (function(){
  'use strict';
  var reviewBank = function(id){ return (window.M37_ED2_REVIEWED || {})[id]; };
  function validKey(q){
    if (!q || q.score_eligible!==true) return false;
    return q.format==='TF' ? typeof q.a==='boolean' : q.format==='MCQ' && Array.isArray(q.o) && Number.isInteger(q.a) && q.a>=0 && q.a<q.o.length;
  }
  function validTags(q){return Array.isArray(q.fact_clusters) && q.fact_clusters.length>0 && q.fact_clusters.every(function(t){return typeof t==='string' && t.length>0;});}
  function examPool(bank){return bank.items.filter(function(q){return q.timed_eligible===true && validKey(q) && validTags(q);});}
  function sourceOptions(q){return q.format==='TF' ? ['True','False'] : q.o;}
  function normalize(q){
    return {id:q.id, q:q.q, o:sourceOptions(q), a:q.format==='TF' ? (q.a ? 0 : 1) : q.a, tf:q.format==='TF',
      w:q.w, lesson:q.lesson-1, source:q.source, factClusters:q.fact_clusters};
  }
  function practice(bank,i){
    var quiz=[],extra=[];
    bank.items.forEach(function(q){if(q.lesson===i+1 && validKey(q))(q.set==='extra' ? extra : quiz).push(normalize(q));});
    return {quiz:quiz,extra:extra};
  }
  function isDraw(items,quota,order){
    if(!Array.isArray(order) || order.length!==quota.reduce(function(a,b){return a+b;},0))return false;
    var used=new Set(), ids=new Set(), seen=quota.map(function(){return 0;});
    for(var index of order){
      var q=items[index];
      if(!Number.isInteger(index)||!q||typeof q.id!=='string'||ids.has(q.id)||!Number.isInteger(q.lesson)||q.lesson<0||q.lesson>=quota.length||!Array.isArray(q.factClusters)||!q.factClusters.length||q.factClusters.some(function(tag){return used.has(tag);}))return false;
      if(++seen[q.lesson]>quota[q.lesson])return false;
      ids.add(q.id);q.factClusters.forEach(function(tag){used.add(tag);});
    }
    return seen.every(function(n,j){return n===quota[j];});
  }
  /* Solve the exact lesson budgets. Each tag of an item reserves its fact, even across lessons.
     Choose the tightest lesson next, and enumerate combinations in shuffled index order.
     The operation cap is fail-closed, not a fallback to an invalid or smaller draw. */
  function draw(items,quota,shuffle,options){
    options=options||{};
    if(!Array.isArray(quota)||quota.some(function(n){return !Number.isInteger(n)||n<0;}))return null;
    var forced=options.include||[], excluded=new Set(options.exclude||[]), reserved=new Set(), taken=forced.slice(), ids=new Set(), left=quota.slice();
    for(var idx of forced){
      var forcedItem=items[idx];
      if(!forcedItem||excluded.has(idx)||ids.has(forcedItem.id)||!left[forcedItem.lesson]||forcedItem.factClusters.some(function(t){return reserved.has(t);}))return null;
      ids.add(forcedItem.id);left[forcedItem.lesson]--;forcedItem.factClusters.forEach(function(t){reserved.add(t);});excluded.add(idx);
    }
    var unique=new Set(items.map(function(q){return q.id;}));if(unique.size!==items.length)return null;
    var groups=quota.map(function(){return [];});
    items.forEach(function(q,index){if(groups[q.lesson]&&!excluded.has(index)&&q.factClusters.length)groups[q.lesson].push(index);});
    groups=groups.map(shuffle);
    var cursor=quota.map(function(){return 0;}), steps=0, capped=false;
    function choose(){
      if(++steps>80000){capped=true;return false;}
      var lesson=-1,bestSlack=Infinity,bestLength=Infinity,branch;
      for(var l=0;l<groups.length;l++){
        if(left[l]===0)continue;
        var candidates=[], distinct=new Set();
        for(var j=cursor[l];j<groups[l].length;j++){
          var cl=items[groups[l][j]].factClusters;
          if(cl.some(function(t){return reserved.has(t);}))continue;
          candidates.push(j);distinct.add(cl[0]);
        }
        var slack=distinct.size-left[l];
        if(slack<0)return false;
        if(slack<bestSlack || slack===bestSlack&&candidates.length<bestLength){lesson=l;bestSlack=slack;bestLength=candidates.length;branch=candidates;}
      }
      if(lesson<0)return true;
      var old=cursor[lesson];
      for(var j of branch){
        var i=groups[lesson][j], tags=items[i].factClusters;
        cursor[lesson]=j+1;left[lesson]--;taken.push(i);tags.forEach(function(t){reserved.add(t);});
        if(choose())return true;
        tags.forEach(function(t){reserved.delete(t);});taken.pop();left[lesson]++;cursor[lesson]=old;
        if(capped)return false;
      }
      return false;
    }
    return choose() && isDraw(items,quota,taken) ? shuffle(taken) : null;
  }
  return {get:reviewBank,key:validKey,examPool:examPool,options:sourceOptions,normalize:normalize,practice:practice,isDraw:isDraw,draw:draw};
})();
