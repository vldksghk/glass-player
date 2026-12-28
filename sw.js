// 유리 물결 플레이어 — 새 버전을 올리면 다음에 열 때 자동으로 바뀝니다.
const CACHE='glass-player-v4';
const CORE=['./','index.html','manifest.json','rain-calm.mp3','rain-light.mp3','rain-mid.mp3','rain-heavy.mp3','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // 항상 인터넷에서 최신 파일을 먼저 받고, 안 되면 저장해 둔 걸 씀
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
