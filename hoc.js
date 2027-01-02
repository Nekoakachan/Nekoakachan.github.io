// Lộ trình học: dấu đã xem, nút bài tiếp theo, lọc Linkage theo độ khó. Đã xem chỉ lưu trên máy người xem (localStorage neko-xem).
(()=>{
const $=s=>document.querySelector(s),K='neko-xem';
let xem=new Set;try{xem=new Set(JSON.parse(localStorage.getItem(K)||'[]'))}catch(e){}
const luu=()=>{try{localStorage.setItem(K,JSON.stringify([...xem]))}catch(e){}};
const ma=c=>((c.querySelector('.thumb img')?.getAttribute('src')||'').match(/\/vi\/([\w-]{11})\//)||[])[1];
// tên video hay lặp "Hướng dẫn quay bút |" ở đầu: trong danh sách chỉ giữ phần riêng, tên đầy đủ vẫn nằm ở title
const gon=t=>{const g=t.replace(/^(hướng dẫn|hd) (quay bút|làm bút quay|làm mod\/bút quay)\s*(?:\|+|\/\/|-|:)\s*/i,'');return g.length>2?g[0].toUpperCase()+g.slice(1):t};
document.querySelectorAll('#advanced,#linkage,#mods').forEach(p=>p.querySelectorAll('.video-card h3').forEach(x=>{const t=x.textContent.trim(),g=gon(t);if(g!==t){x.title=t;x.textContent=g}}));
const ten=c=>(c.querySelector('h3')?.textContent||c.dataset.videoTitle||'').trim();

// Linkage chia theo đúng hai playlist của Neko: "Linkage đơn giản" (data-panel easy) là dễ, "Các linkage" (data-panel all) là nâng cao.
const lk=$('#linkage');
let loc='easy';
function locLai(){if(!lk)return;
 lk.querySelectorAll('[data-panel]').forEach(p=>{const mo=p.dataset.panel===loc;p.hidden=!mo;p.querySelectorAll('.video-card').forEach(c=>c.hidden=!mo)});
 lk.querySelectorAll('.video-meta span').forEach(s=>{const g=s.textContent.match(/(?:\d+:)?\d\d:\d\d$/);if(g&&s.textContent!==g[0])s.textContent=g[0].replace(/^00:/,'').replace(/^0/,'')});
 lk.querySelectorAll('[data-tab]').forEach(b=>{b.setAttribute('aria-selected',b.dataset.tab===loc);b.querySelector('small').textContent=lk.querySelectorAll('[data-panel="'+b.dataset.tab+'"] .video-card').length})}
if(lk){lk.querySelector('.lk-tabs').innerHTML=[['easy','Linkage dễ'],['all','Linkage nâng cao']].map(([k,t])=>`<button type="button" role="tab" data-tab="${k}">${t} <small></small></button>`).join('');
 lk.querySelector('.lk-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b){loc=b.dataset.tab;locLai();ve()}})}

// Bài tiếp theo: bài chưa xem gần nhất phía sau bài đang mở
const MUC={basic:'basic-iframe',advanced:'advanced-iframe',linkage:'linkage-iframe',mods:'mod-iframe'},TEP={basic:'co-ban',advanced:'nang-cao',linkage:'linkage',mods:'lam-but'},dang={};
const cac=k=>[...document.querySelectorAll('#'+k+' .video-card')].filter(c=>!c.hidden);
function hienTai(k){const d=cac(k);return d.find(c=>c===dang[k])||(dang[k]?null:d.find(c=>($('#'+MUC[k])?.getAttribute('src')||'').includes(ma(c))))}
function tiepTheo(k){const d=cac(k),i=d.indexOf(hienTai(k)),sau=d.slice(i+1);return sau.find(c=>!xem.has(ma(c)))||sau[0]||null}
const hang={};
for(const k in MUC){const box=$('#'+k+' .tap');if(!box)continue;const r=document.createElement('button');r.type='button';r.className='tiep';r.innerHTML='<span><small></small><b></b></span><i aria-hidden="true">→</i>';const h=document.createElement('div');h.className='tiep-hang';const g=document.createElement('button');g.type='button';g.className='gui';g.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500 12 3.500l4 4M6 11H5v9h14v-9h-1"/></svg><small>Gửi bạn</small>';h.append(r,g);box.after(h);hang[k]=r;
 g.onclick=async()=>{const c=hienTai(k);if(!c)return;const url='https://nekoakachan.github.io/'+TEP[k]+'.html?bai='+ma(c),nhan=g.querySelector('small');
  if(navigator.share){try{await navigator.share({title:ten(c),url})}catch(e){}return}
  try{await navigator.clipboard.writeText(url);nhan.textContent='Đã chép'}catch(e){prompt('Link của bài này',url)}setTimeout(()=>nhan.textContent='Gửi bạn',2200)};
 r.onclick=()=>{const c=hienTai(k),t=tiepTheo(k);if(c){xem.add(ma(c));luu()}if(t)t.click();else if(k==='basic')showPage('advanced');ve()}}
let cho=0;function ve(){cancelAnimationFrame(cho);cho=requestAnimationFrame(()=>{locLai();
 document.querySelectorAll('.page .video-card').forEach(c=>{const d=xem.has(ma(c));if(c.classList.contains('da-xem')!==d)c.classList.toggle('da-xem',d);let n=c.querySelector('.dau');if(d&&!n){n=document.createElement('span');n.className='dau';n.textContent='✓ Đã xem';c.querySelector('.thumb')?.append(n)}else if(!d&&n)n.remove()});
 for(const k in hang){const t=tiepTheo(k),b=hang[k],h=hienTai(k);document.querySelectorAll('#'+k+' .video-card').forEach(c=>c===h?c.setAttribute('aria-current','true'):c.removeAttribute('aria-current'));
  const d=cac(k),n=d.filter(c=>xem.has(ma(c))).length,tien=k==='basic'&&n?` · đã xem ${n}/${d.length} bài`:'';
  b.hidden=!t&&k!=='basic';b.parentNode.querySelector('.gui').disabled=!h;b.querySelector('small').textContent=(t?k==='basic'?'Bài tiếp theo':'Video tiếp theo':'Hết phần cơ bản rồi')+tien;b.querySelector('b').textContent=t?ten(t):'Sang phần nâng cao'}})}
document.addEventListener('click',e=>{const c=e.target.closest('.page .video-card');if(!c)return;const k=c.closest('.page').id;dang[k]=c;const m=ma(c);if(m){xem.add(m);luu()}ve()},true);
addEventListener('storage',e=>{if(e.key===K){try{xem=new Set(JSON.parse(e.newValue||'[]'))}catch(x){}ve()}});
// video mới được thêm từ trang Quản trị tới sau: cập nhật lại nhãn
const mo=new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.classList?.contains('video-card'))))ve()});
document.querySelectorAll('.page .video-grid').forEach(g=>mo.observe(g,{childList:true}));
ve();
// mở từ link ?bai=<mã video>: vào đúng mục, đúng bài
addEventListener('DOMContentLoaded',()=>{const b=new URLSearchParams(location.search).get('bai');if(!b)return;const c=[...document.querySelectorAll('.page .video-card')].find(x=>ma(x)===b),p=c&&c.closest('.page').id;
 history.replaceState(null,'',location.pathname+(p?'#'+p:''));if(!c)return;openPageFromHash();const n=c.closest('[data-panel]');if(n){loc=n.dataset.panel;locLai()}setTimeout(()=>c.click(),60)});
})();
