// Lộ trình học: dấu đã xem, nút bài tiếp theo, lọc Linkage theo độ khó. Đã xem chỉ lưu trên máy người xem (localStorage neko-xem).
(()=>{
const $=s=>document.querySelector(s),K='neko-xem';
let xem=new Set;try{xem=new Set(JSON.parse(localStorage.getItem(K)||'[]'))}catch(e){}
const luu=()=>{try{localStorage.setItem(K,JSON.stringify([...xem]))}catch(e){}};
const ma=c=>((c.querySelector('.thumb img')?.getAttribute('src')||'').match(/\/vi\/([\w-]{11})\//)||[])[1];
const ten=c=>(c.querySelector('h3')?.textContent||c.dataset.videoTitle||'').trim();
const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();

// Độ khó Linkage: chỉ dựa vào điều Neko đã ghi ở tên video, không tự đoán. Muốn chỉnh tay thì thêm mã video vào hai danh sách này.
const DE=[],KHO=[];
const lk=$('#linkage'),muc=c=>DE.includes(ma(c))?'de':KHO.includes(ma(c))?'kho':c.closest('[data-panel="easy"]')||/de lam/.test(norm(ten(c)))?'de':/hoi kho|(nang cao|gia tang) trinh do/.test(norm(ten(c)))?'kho':'';
let loc='all';
function locLai(){if(!lk)return;const dem={all:0,easy:0,kho:0};
 lk.querySelectorAll('.video-card').forEach(c=>{const m=muc(c);dem.all++;if(m==='de')dem.easy++;if(m==='kho')dem.kho++;c.hidden=loc==='easy'?m!=='de':loc==='kho'?m!=='kho':false;
  const s=c.querySelector('.video-meta span');if(s&&!s.dataset.goc)s.dataset.goc=s.textContent;const gio=(s?.dataset.goc.match(/(\d+:)?\d\d:\d\d$/)||[''])[0].replace(/^00:/,'').replace(/^0/,''),moi=s?.dataset.goc==='Mới thêm'?'Mới thêm':'';
  const chu=[moi,{de:'Dễ',kho:'Nâng cao'}[m],gio].filter(Boolean).join(' · ');if(chu){const e=s||c.querySelector('.video-meta').appendChild(document.createElement('span'));if(!e.dataset.goc)e.dataset.goc=chu;if(e.textContent!==chu)e.textContent=chu}});
 lk.querySelectorAll('[data-panel]').forEach(p=>p.hidden=![...p.querySelectorAll('.video-card')].some(c=>!c.hidden));
 lk.querySelectorAll('[data-tab]').forEach(b=>{b.setAttribute('aria-selected',b.dataset.tab===loc);b.querySelector('small').textContent=dem[b.dataset.tab]})}
if(lk){lk.querySelector('.lk-tabs').innerHTML=[['all','Tất cả'],['easy','Dễ'],['kho','Nâng cao']].map(([k,t])=>`<button type="button" role="tab" data-tab="${k}">${t} <small></small></button>`).join('');
 lk.querySelector('.lk-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b){loc=b.dataset.tab;ve()}})}

// Bài tiếp theo: bài chưa xem gần nhất phía sau bài đang mở
const MUC={basic:'basic-iframe',advanced:'advanced-iframe',linkage:'linkage-iframe',mods:'mod-iframe'},dang={};
const cac=k=>[...document.querySelectorAll('#'+k+' .video-card')].filter(c=>!c.hidden);
function hienTai(k){const d=cac(k);return d.find(c=>c===dang[k])||(dang[k]?null:d.find(c=>($('#'+MUC[k])?.getAttribute('src')||'').includes(ma(c))))}
function tiepTheo(k){const d=cac(k),i=d.indexOf(hienTai(k)),sau=d.slice(i+1);return sau.find(c=>!xem.has(ma(c)))||sau[0]||null}
const hang={};
for(const k in MUC){const box=$('#'+k+' .tap');if(!box)continue;const r=document.createElement('button');r.type='button';r.className='tiep';r.innerHTML='<span><small></small><b></b></span><i aria-hidden="true">→</i>';box.after(r);hang[k]=r;
 r.onclick=()=>{const c=hienTai(k),t=tiepTheo(k);if(c){xem.add(ma(c));luu()}if(t)t.click();else if(k==='basic')showPage('advanced');ve()}}
let cho=0;function ve(){cancelAnimationFrame(cho);cho=requestAnimationFrame(()=>{locLai();
 document.querySelectorAll('.page .video-card').forEach(c=>{const d=xem.has(ma(c));if(c.classList.contains('da-xem')!==d)c.classList.toggle('da-xem',d);let n=c.querySelector('.dau');if(d&&!n){n=document.createElement('span');n.className='dau';n.textContent='✓ Đã xem';c.querySelector('.thumb')?.append(n)}else if(!d&&n)n.remove()});
 for(const k in hang){const t=tiepTheo(k),b=hang[k],h=hienTai(k);document.querySelectorAll('#'+k+' .video-card').forEach(c=>c===h?c.setAttribute('aria-current','true'):c.removeAttribute('aria-current'));
  const d=cac(k),n=d.filter(c=>xem.has(ma(c))).length,tien=k==='basic'&&n?` · đã xem ${n}/${d.length} bài`:'';
  b.hidden=!t&&k!=='basic';b.querySelector('small').textContent=(t?k==='basic'?'Bài tiếp theo':'Video tiếp theo':'Hết phần cơ bản rồi')+tien;b.querySelector('b').textContent=t?ten(t):'Sang phần nâng cao'}})}
document.addEventListener('click',e=>{const c=e.target.closest('.page .video-card');if(!c)return;const k=c.closest('.page').id;dang[k]=c;const m=ma(c);if(m){xem.add(m);luu()}ve()},true);
addEventListener('storage',e=>{if(e.key===K){try{xem=new Set(JSON.parse(e.newValue||'[]'))}catch(x){}ve()}});
// video mới được thêm từ trang Quản trị tới sau: cập nhật lại nhãn
const mo=new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.classList?.contains('video-card'))))ve()});
document.querySelectorAll('.page .video-grid').forEach(g=>mo.observe(g,{childList:true}));
ve();
})();
