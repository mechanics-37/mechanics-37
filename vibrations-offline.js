/* Offline access is limited to the public Vibrations podcast player and its six recordings. */
'use strict';
const scope = self.registration.scope;
const prefix = 'm37:vibrations:offline:' + scope;
const version = new URL(self.location.href).searchParams.get('v');
const shellCache = prefix + ':shell:' + version;
const audioCache = prefix + ':recordings:1';
const audioPaths = new Set(['tacoma','spring-pendulum','equivalent-spring','dampers','motorcycle','forced-resonance']
  .map(name => 'data/subjects/vibrations/audio/ep-' + name + '.mp4'));
const shellPaths = [
  'css/main.css', 'js/assets.js', 'js/state.js', 'data/registry.js', 'js/update.js',
  'js/renderers/explanations.js', 'js/course-loader.js', 'js/renderers/home.js', 'js/app.js',
  'data/subjects/heat-mass-transfer/mcq-view.css', 'data/subjects/vibrations/catalog.js',
  'data/subjects/vibrations/course.js', 'data/subjects/vibrations/lesson.css',
  'manifest.json', 'icon-32.png', 'icon-192.png', 'icon-512.png', 'icon.svg', 'apple-touch-icon.png'
];
const shellFiles = new Set(shellPaths.map(path => new URL(path + '?v=' + encodeURIComponent(version), scope).href));
const index = new URL('index.html',scope).href;
const inFlight = new Map();

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(shellCache);
    await cache.addAll([...shellFiles,index].map(url => new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()){
      if(key.startsWith(prefix + ':shell:') && key !== shellCache)await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
async function recording(url){
  const cache = await caches.open(audioCache);
  const hit = await cache.match(url);
  if(hit)return hit;
  if(!inFlight.has(url)){
    const ongoing = (async () => {
      // Do one complete transfer at the listener's first play, never on page entry.
      const response = await fetch(url);
      if(response.status!==200 || !/^(audio|video)\/mp4\b/i.test(response.headers.get('Content-Type')||''))throw new Error('Recording unavailable');
      const data = await response.blob();
      if(!data.size || data.size>25*1024*1024)throw new Error('Invalid recording size');
      try {await cache.put(url,new Response(data,{headers:{'Content-Type':'audio/mp4'}}));}catch(_){}
      return data;
    })().finally(() => inFlight.delete(url));
    inFlight.set(url,ongoing);
  }
  return new Response(await inFlight.get(url),{headers:{'Content-Type':'audio/mp4'}});
}
async function play(request,url){
  try {
    const full = await recording(url);
    const data = await full.blob();
    const headers = new Headers({'Content-Type':'audio/mp4','Accept-Ranges':'bytes'});
    const range = request.headers.get('Range');
    if(!range){headers.set('Content-Length',String(data.size));return new Response(data,{headers});}
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    let start = match && match[1] ? Number(match[1]) : Math.max(0,data.size-Number(match?.[2]));
    const end = match && match[1] && match[2] ? Math.min(data.size-1,Number(match[2])) : data.size-1;
    if(!match || (!match[1]&&!match[2]) || !Number.isSafeInteger(start) || start> end){
      return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+data.size}});
    }
    headers.set('Content-Range',`bytes ${start}-${end}/${data.size}`);
    headers.set('Content-Length',String(end-start+1));
    return new Response(data.slice(start,end+1,'audio/mp4'),{status:206,headers});
  } catch(_) {return fetch(request);}
}
self.addEventListener('fetch', event => {
  const request=event.request;
  const href=request.url;
  if(request.method!=='GET' || !href.startsWith(scope))return;
  const url=new URL(href);
  const path=url.pathname.slice(new URL(scope).pathname.length);
  // A separate, stable media key keeps recordings across unrelated releases.
  if(audioPaths.has(path) && url.search==='?recording=1'){
    event.respondWith(play(request,href)); return;
  }
  if(request.mode==='navigate' && (path==='' || path==='index.html')){
    event.respondWith(fetch(request).catch(async () => (await (await caches.open(shellCache)).match(index)) || Response.error())); return;
  }
  if(shellFiles.has(href)){
    event.respondWith((async () => (await caches.open(shellCache)).match(request).then(hit => hit || fetch(request)))());
  }
});
