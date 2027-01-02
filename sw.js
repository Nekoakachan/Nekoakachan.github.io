// Cho web chạy như app. Có mạng thì luôn lấy bản mới, mất mạng hoặc mạng quá chậm mới dùng bản đã lưu.
// Gỡ bỏ: thay cả file này bằng một sw.js chỉ gọi registration.unregister(), đừng chỉ xoá file.
const KHO='neko-1',CHU='neko-chu-1',HAN=6000;
const SAN=['/index.html','/guitar.html','/luyen-dan.html','/kien-thuc.html','/noi-hop-am.html','/ukulele.html','/piano.html','/trong.html','/tach-nhac.html','/tap-trick.html','/moc-len.html'];
const khoa=u=>u.pathname==='/'?'/index.html':u.pathname;
async function luu(u,r){const k=await caches.open(KHO);await k.put(khoa(u),r)}
// Lưu các trang chính và mọi file css, js, ảnh mà trang đó gọi tới. File nào lỗi thì bỏ qua.
async function lay(p){const u=new URL(p,location.origin),r=await fetch(u,{cache:'no-cache'});if(r.status!==200)return'';const c=r.clone();await luu(u,r);return/html/.test(c.headers.get('content-type')||'')?c.text():''}
addEventListener('install',e=>{skipWaiting();e.waitUntil((async()=>{
const con=new Set(['/neko-knowledge.json','/manifest.webmanifest']);
await Promise.all(SAN.map(async p=>{try{const t=await lay(p);for(const m of t.matchAll(/(?:src|href|srcset)="((?:\.?\/)[\w\-\/.]+\.(?:css|js|webp|png|ico)(?:\?v=\d+)?)"/g))con.add(new URL(m[1],location.origin).href)}catch(x){}}));
await Promise.all([...con].map(p=>lay(p).catch(()=>{})))})())});
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('neko-')&&k!==KHO&&k!==CHU)await caches.delete(k);await clients.claim()})()));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||q.headers.has('range'))return;
if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith((async()=>{const k=await caches.open(CHU),c=await k.match(q);if(c)return c;const r=await fetch(q);if(r.ok||r.type==='opaque')k.put(q,r.clone()).catch(()=>{});return r})());return}
if(u.origin!==location.origin||/^\/tach-nhac\/.+\.(onnx|wasm)$/.test(u.pathname))return; // bộ tách nhạc nặng, tach.js tự lưu
const trang=q.mode==='navigate';
const mang=(async()=>{const r=trang?await fetch(u.href,{cache:'no-cache',credentials:'same-origin'}):await fetch(q);if(r.status===200&&!r.redirected){const c=r.clone();e.waitUntil(luu(u,c).catch(()=>{}))}return r})();
e.waitUntil(mang.catch(()=>{}));
e.respondWith((async()=>{let h;const cu=async()=>(await caches.open(KHO)).match(khoa(u));
try{const r=await Promise.race([mang,new Promise((_,x)=>h=setTimeout(x,HAN,'cham'))]);return r}
catch(x){const c=await cu();if(c)return c;if(x==='cham')return mang;if(trang){const g=await (await caches.open(KHO)).match('/index.html');if(g)return g}throw x}
finally{clearTimeout(h)}})())});
