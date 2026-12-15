const V='comics-v25',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'],
CDN=['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js','https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js','https://cdn.jsdelivr.net/npm/node-unrar-js@2/+esm','https://cdn.jsdelivr.net/npm/node-unrar-js@2/esm/js/unrar.wasm'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{await Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'}))));await Promise.all(CDN.map(u=>c.add(u).catch(()=>0)))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const page=r.mode==='navigate'||(u.origin===location.origin&&(u.pathname.endsWith('/')||u.pathname.endsWith('index.html')));
 if(page){e.respondWith(Promise.race([fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp))}return res}),new Promise((_,no)=>setTimeout(no,3500))]).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(x=>x.put(r,cp))}return res}).catch(()=>Response.error())))});
