/* يحفظ واجهة الموقع وخطوطه لتفتح بلا إنترنت. أما نصوص الكتب فتحفظها الصفحة نفسها حين يطلب القارئ تنزيلها */
const C='mizan-shell-3',S=['./','index.html','manifest.webmanifest','icon.svg',...['amiri400','amiri700','ibm400','ibm500','ibm700','reem'].flatMap(f=>[`fonts/${f}-arabic.woff2`,`fonts/${f}-latin.woff2`])];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(S)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mizan-shell-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||u.pathname.includes('/data/'))return;
 const net=()=>fetch(q,{cache:'no-cache'}).then(async r=>{if(r.ok){const k=r.clone();await caches.open(C).then(c=>c.put(q,k)).catch(()=>{})}return r});
 e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(q,{ignoreSearch:true})||(q.mode=='navigate'?await c.match('index.html'):null);
  if(h&&u.pathname.includes('/fonts/'))return h;const n=net();if(!h)return n.catch(()=>Response.error());
  return Promise.race([n.catch(()=>h),new Promise(r=>setTimeout(()=>r(h),4000))])})())});
