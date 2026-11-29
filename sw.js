const D='usman-notes-v11',S='usman-shell-v1',A=["./","index.html","manifest.json","icon-192.png","icon-512.png","icon-maskable.png"];
const bad=(r,u)=>{if(!r||r.status!==200)return true;const t=(r.headers.get('content-type')||'').toLowerCase();return t.includes('text/html')&&!/(\/|\.html)(\?|$)/.test(u)};
self.addEventListener('install',e=>{e.waitUntil(caches.open(S).then(c=>c.addAll(A)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('usman-shell-')&&x!==S).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const q=e.request,u=q.url;if(q.method!=='GET')return;
if(/[?&]t=\d+/.test(u)){e.respondWith(fetch(q,{cache:'no-store'}));return}
if(q.mode==='navigate'){e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(S).then(c=>c.put(q,cp))}return r}).catch(()=>caches.match('index.html').then(m=>m||caches.match('./'))));return}
e.respondWith((async()=>{const m=await caches.match(q);if(m&&!bad(m,u))return m;if(m){try{const c=await caches.open(D);await c.delete(q)}catch(x){}}
try{const n=await fetch(q);if(!bad(n,u)){const cp=n.clone();caches.open(D).then(c=>c.put(q,cp))}return n}catch(x){return new Response('',{status:504})}})())});
