// Điều khiển khu Len. Địa chỉ: #can-biet #mui #chart #mau, #mui-F, #chart-granny, #mau-meo
{
const $=i=>document.getElementById(i),C=LEN.C,giam=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kho={doc(k,m){try{return JSON.parse(localStorage.getItem('len-'+k))??m}catch(e){return m}},ghi(k,v){try{localStorage.setItem('len-'+k,JSON.stringify(v))}catch(e){}}};
const nut=(el,ds)=>el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',ds(b)));
const kyNho=s=>`<svg viewBox="-20 -17 40 34" aria-hidden="true"><g class="net">${s.map(x=>x.bo?VE.ky({...x,k:0}):VE.ky(x)).join('')}${s[0].bo?'<path d="M-1-10Q-9 0-1 10M1-10Q9 0 1 10"/>':''}</g></svg>`;
const muiCua=id=>LEN.mui.find(m=>m.id===id);

/* ---------- mở đầu: chạm để móc ---------- */
{const ds=['12F','12FV','(1F, FV)*12','(2F, FV)*12','(1X, 2K, [5F], 2K)*8'],vs=[];let t;
 {const k=(s)=>LEN.doc(s);t=LEN.mau.find(m=>m.id==='lot-ly').v;vs.push(...t.map(v=>v.filter(s=>!s.phu).map(s=>({...s,k:0}))))}
 const het=vs.flatMap((v,i)=>v.map((s,j)=>({s,i,j,n:v.length}))),mac=[C.vang,C.berry,C.kem,C.lam,C.cam],mauCo=[C.berry,C.vang,C.teal,C.kem,C.lam,C.cam];let n=0,tay=null,hen=0;
 $('tham').innerHTML=`<svg viewBox="-140 -128 280 262" aria-hidden="true"><ellipse cx="6" cy="14" rx="106" ry="106" fill="#1a2325" opacity="0" id="bong"/><path id="soi" fill="none"/><g id="ball"></g><g id="len"></g><g id="kim"></g></svg>`;
 const cuonLen=(c,r)=>`<circle r="${r}" fill="${c}" stroke="${VE.pha(c,-.38)}" stroke-width="${r*.09}"/>`+[-.55,-.2,.15,.5].map(k=>`<path d="M${-r*Math.sqrt(1-k*k)*.94} ${k*r}Q${r*.1} ${k*r-r*.55} ${r*Math.sqrt(1-k*k)*.94} ${k*r}" fill="none" stroke="${VE.pha(c,-.25)}" stroke-width="${r*.09}" stroke-linecap="round"/>`).join('')+`<path d="M${-r*.5}${-r*.6}Q${-r*.1} ${r*.2} ${-r*.25} ${r*.85}M${-r*.1} ${-r*.85}Q${r*.35} ${r*.1} ${r*.2} ${r*.9}" fill="none" stroke="${VE.pha(c,.35)}" stroke-width="${r*.09}" stroke-linecap="round"/>`;
 const mau=i=>tay||mac[i],dem=()=>{const e=het[Math.min(n,het.length-1)];$('dem').textContent=n>=het.length?`Xong một chiếc lót ly, ${het.length} mũi`:`Vòng ${e.i+1}, mũi ${e.j+1} trên ${e.n}. Chạm vào len để móc tiếp`;
   const s=(het[n-1]||het[0]).s,c=mau(e.i);$('kim').innerHTML=n>=het.length?'':`<g transform="translate(${s.X-3} ${s.Y+2}) scale(.34)">${VE.moc(0,0,-28)}</g>`;$('ball').innerHTML=`<g transform="translate(108 104)">${cuonLen(c,24)}</g>`;
   $('soi').outerHTML=`<g id="soi">${n>=het.length?'':VE.soi(`M${s.X} ${s.Y}Q${s.X*.6+40} ${Math.max(s.Y,60)+70} 92 112`,c,3)}</g>`};
 const them=k=>{let o='';for(;k-->0&&n<het.length;n++)o+=`<g>${VE.len(het[n].s,mau(het[n].i))}</g>`;$('len').insertAdjacentHTML('beforeend',o);dem()};
 const lai=()=>{$('len').innerHTML=VE.soi('M8 0A8 8 0 1 1 7.900-.1Z',mau(0),4.500);n=0};
 lai();them(giam?110:58);if(!giam)hen=setInterval(()=>{if(document.hidden||$('nha').hidden)return;them(1);if(n>=118)clearInterval(hen)},110);
 const dung=()=>clearInterval(hen);let giu=0;$('tham').onclick=()=>{dung();them(3)};$('tham').onpointerdown=()=>{clearInterval(giu);giu=setInterval(()=>{dung();them(2)},90)};for(const e of['pointerup','pointercancel','pointerleave'])$('tham').addEventListener(e,()=>clearInterval(giu));
 $('tham').oncontextmenu=e=>e.preventDefault();
 $('thao').onclick=()=>{dung();lai();them(1)};
 $('cuon').innerHTML=mauCo.map((c,i)=>`<button type="button" aria-pressed="false" aria-label="Len ${['đỏ gạch','vàng','xanh cổ vịt','kem','xanh lam','cam'][i]}"><svg viewBox="-26 -26 52 52">${cuonLen(c,23)}</svg></button>`).join('');
 $('cuon').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{tay=mauCo[i];nut($('cuon'),x=>x===b);dung();if(n>=het.length){lai()}them(3)})}

/* ---------- cần biết ---------- */
$('bang-len').innerHTML=[['1, rất mảnh','2,25 đến 3,25 mm','Ren, tất, đồ nhỏ'],['2, mảnh','3,5 đến 4,5 mm','Áo mỏng, đồ em bé'],['3, DK','4,5 đến 5,5 mm','Áo, thú bông (kim 2,5 đến 3)'],['4, worsted','5,5 đến 6,5 mm','Khăn, mũ, ô granny'],['5, to','6,5 đến 9 mm','Khăn dày, túi'],['6, rất to','9 đến 15 mm','Chăn, thảm']].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
$('bang-ky').innerHTML=LEN.mui.filter(m=>m.ky).map(m=>`<a href="#mui-${m.id}">${kyNho(m.ky)}<b>${m.ma}</b><span>${m.ten}<small>US: ${m.us}</small></span></a>`).join('');
$('loi').innerHTML=[['Mép miếng móc bị xéo, hẹp dần','Bạn bỏ sót mũi đầu hoặc mũi cuối hàng. Kẹp đánh dấu vào hai mũi đó và đếm lại cuối mỗi hàng.'],['Hình tròn dợn sóng','Thừa mũi tăng. Mũi đơn chỉ thêm 6 mũi mỗi vòng, mũi kép thêm 12.'],['Hình tròn cong lên như cái bát','Thiếu mũi tăng, hoặc tay chặt quá. Kiểm lại số mũi, rồi thử kim lớn hơn nửa cỡ.'],['Không xuyên kim được','Mũi quá chặt. Kéo vòng len tới phần thân kim tròn đều rồi mới móc tiếp, đừng để ở cổ kim.'],['Thú bông lộ bông','Giảm một cỡ kim, dùng giảm ẩn, và để mặt phải quay ra ngoài.'],['Tháo len mà không tuột hết','Rút kim ra, kéo sợi len tới mũi cần sửa, luồn kim lại vào vòng đó.']].map(([a,b])=>`<p><b>${a}</b>${b}</p>`).join('');

/* ---------- các mũi ---------- */
let mui=LEN.mui[4];
$('chon-mui').innerHTML=LEN.mui.map(m=>`<button type="button" data-id="${m.id}">${m.ten}${m.ma?`<small>${m.ma}</small>`:''}</button>`).join('');
// Video tay thật trên YouTube. Bấm vào ảnh mới nạp trình phát.
const phut=g=>`${Math.floor(g/60)}:${String(g%60).padStart(2,'0')}`;
const mayVideo=goc=>{let m,i=0;
  const ve=()=>{const v=m.video[i],url='https://www.youtube.com/watch?v='+v.id,trong=`<img src="https://img.youtube.com/vi/${v.id}/hq2.jpg" alt="" width="480" height="360"><span class="nut-phat" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>`,ten=`Xem video ${m.ten}, kênh ${v.kenh}`;
    goc.innerHTML=`<div class="video"><button type="button" aria-label="${ten}">${trong}</button></div><div class="nguon"><p>Video của <a href="${url}" target="_blank" rel="noopener">${v.kenh}</a><small>${phut(v.giay)}, ${v.en?'nói tiếng Anh':'kênh Việt Nam'}</small></p>${m.video.length>1?'<button type="button" class="b nho" data-khac>Video khác</button>':''}</div>`;
    goc.querySelector('.video button').onclick=()=>{goc.querySelector('.video').innerHTML=`<iframe src="https://www.youtube.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0" title="${m.ten}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`};
    const k=goc.querySelector('[data-khac]');if(k)k.onclick=()=>{i=(i+1)%m.video.length;ve();goc.querySelector('[data-khac]').focus({preventScroll:true})}};
  return{mo(x){m=x;i=0;ve()},dung(){if(goc.querySelector('iframe'))ve()}}};
const cacBuoc=m=>m.cau.map(t=>`<li>${t}</li>`).join('');
const may=mayVideo($('hinh'));
const veMui=()=>{const m=mui;$('m-ten').textContent=m.ten;$('m-goi').innerHTML=`${m.ma?`<b>${m.ma}</b> · `:''}Mỹ: ${m.us} · Anh: ${m.uk}`;$('m-buoc').innerHTML=cacBuoc(m);
  $('m-them').innerHTML=`<p><b>Dùng để</b> ${m.dung}</p><p><b>Hay vướng</b> ${m.loi}</p>`;nut($('chon-mui'),b=>b.dataset.id===m.id);may.mo(m)};
const chonMui=id=>{const m=muiCua(id);if(!m)return;mui=m;veMui();cuon($('chon-mui'))};
const cuon=el=>{const b=el.querySelector('[aria-pressed=true]');if(b&&el.scrollWidth>el.clientWidth)el.scrollTo({left:b.offsetLeft-el.offsetLeft-16,behavior:giam?'auto':'smooth'})};
$('chon-mui').onclick=e=>{const b=e.target.closest('button');if(b)chonMui(b.dataset.id)};
veMui();

/* ---------- hộp xem nhanh một mũi, mở từ trang mẫu ---------- */
let hopMay=null;const moHop=id=>{const m=muiCua(id);if(!m)return;hopMay??=mayVideo($('h-hinh'));$('h-buoc').innerHTML=cacBuoc(m);$('h-ten').textContent=m.ten;$('hop').showModal();hopMay.mo(m)};
$('h-dong').onclick=()=>$('hop').close();$('hop').addEventListener('close',()=>hopMay?.dung());$('hop').onclick=e=>{if(e.target===$('hop'))$('hop').close()};

/* ---------- chạy từng mũi trong một hình ---------- */
// Hiện dần các mũi từ vòng tu tới hết, đầu kim chạy theo mũi đang móc. Trả về hàm dừng
const chay=(svg,tu,giay,{vong,xong}={})=>{const gs=[...svg.children].filter(g=>g.tagName==='g'&&g.querySelector('.m')).map(g=>[...g.querySelectorAll('.m')]),ds=gs.flatMap((g,i)=>i<tu?[]:g.map(e=>[e,i])),vb=svg.viewBox.baseVal,z=Math.max(vb.width,vb.height)/620;if(!ds.length){xong&&xong();return()=>{}}
  ds.forEach(([e])=>e.style.visibility='hidden');svg.insertAdjacentHTML('beforeend',`<g class="kim3">${VE.moc(0,0,-28)}</g>`);const kim=svg.lastChild,t0=performance.now();let n=0,cu=-1,raf,het=0;const dung=()=>{if(het)return;het=1;cancelAnimationFrame(raf);ds.forEach(([e])=>e.style.visibility='');kim.remove()};
  const lap=t=>{if(!svg.isConnected){het=1;return}const q=Math.max(0,t-t0)/1000/giay*ds.length,k=Math.min(ds.length,Math.floor(q)+1);while(n<k)ds[n++][0].style.visibility='';const[e,i]=ds[n-1];if(i!==cu){cu=i;vong&&vong(i)}const b=e.getBBox(),cx=b.x+b.width/2,cy=b.y+b.height/2,nh=ds.length/giay<8?Math.sin((q%1)*Math.PI)*.03*Math.max(vb.width,vb.height):0;kim.setAttribute('transform',`translate(${cx+nh} ${cy-nh}) scale(${z})`);if(q>=ds.length+1){dung();xong&&xong();return}raf=requestAnimationFrame(lap)};
  raf=requestAnimationFrame(lap);return dung};
const giayCho=n=>Math.max(2.5,Math.min(9,n*.26));

/* ---------- chart ---------- */
const BANG=[C.vang,C.berry,C.kem,C.teal,C.hong,C.berry],tatCa=[...LEN.chart,...LEN.pixel];let chart=LEN.chart[2],cv=3,kieu='ky';
const chuGiai=(vs,ngoai)=>{const co=new Set(vs.flat().map(s=>s.t));if(ngoai)co.add('MR');return[...co].filter(t=>t!=='MR').map(t=>{const m=muiCua(t);return`<a href="#mui-${m.id}">${kyNho(m.ky)}${m.ten} (${m.ma})</a>`}).join('')};
$('chon-chart').innerHTML=tatCa.map(c=>`<button type="button" data-id="${c.id}">${c.ten}${c.luoi?'<small>ô màu</small>':''}</button>`).join('');
const veO=(p,hang,k)=>{const W=p.luoi[0].length,Hh=p.luoi.length;let o='';p.luoi.forEach((r,i)=>[...r].forEach((c,j)=>{const m=LEN.mauO[c][1],h=Hh-i;if(k==='len'){if(h<=hang)o+=`<g transform="translate(${j+.5} ${i+.5})"><rect x="-.5" y="-.5" width="1.02" height="1.02" fill="${VE.pha(m,-.22)}"/><path d="M-.3-.34L0 .26L.3-.34" fill="none" stroke="${m}" stroke-width=".36" stroke-linecap="round" stroke-linejoin="round"/></g>`}else o+=`<rect class="o" x="${j}" y="${i}" width="1" height="1" fill="${m}" opacity="${h<=hang?1:.28}"/>`}));
  if(k!=='len'){o+=`<rect x="0" y="${Hh-hang}" width="${W}" height="1" fill="none" stroke="#c2420a" stroke-width=".14"/>`;for(let h=1;h<=Hh;h++)o+=`<text x="${h%2?W+.9:-.9}" y="${Hh-h+.72}" font-size=".62" text-anchor="middle" fill="var(--chu)" font-weight="${h===hang?700:400}">${h}</text>`}
  return`<svg viewBox="-1.6 -.3 ${W+3.200} ${Hh+.6}" role="img" aria-label="Chart ô màu ${p.ten}">${o}</svg>`};
const chuC=()=>veChart(1),veChart=chiChu=>{const c=chart,px=!!c.luoi,N=px?c.luoi.length:c.v.length;$('c-keo').max=N-1;$('c-keo').value=cv;nut($('chon-chart'),b=>b.dataset.id===c.id);$('c-moc').innerHTML=!px&&c.v.ky&&kieu==='ky'?c.v.map((_,i)=>`<button type="button" aria-pressed="${i===cv}" data-v="${i}"><i style="--k:var(--k${i%4})"></i>Vòng ${i+1}</button>`).join(''):'';nut(document.querySelector('#chart .doi'),b=>b.dataset.kieu===kieu);$('c-ten').textContent=c.ten;
  const m=LEN.mau.find(m=>m.chart===c.id);$('c-mau').hidden=!m;if(m)$('c-mau').href='#mau-'+m.id;
  if(px){const h=cv+1,r=[...c.luoi[N-h]];if(h%2)r.reverse();const g=[];for(const x of r)g.length&&g[g.length-1][0]===x?g[g.length-1][1]++:g.push([x,1]);$('c-hinh').innerHTML=veO(c,h,kieu);$('c-dung').textContent='Mỗi ô là 1 mũi đơn. Dùng cho túi, ví, áo, miếng lót.';$('c-vong').textContent=`Hàng ${h} trên ${N}, đọc từ ${h%2?'phải sang trái':'trái sang phải'}`;$('c-dong').textContent=g.map(([x,n])=>`${n} ${LEN.mauO[x][0]}`).join(', ');$('c-noi').textContent='';
    $('c-chu').innerHTML=[...new Set(c.luoi.join(''))].map(x=>`<span><i style="background:${LEN.mauO[x][1]}"></i>${LEN.mauO[x][0]}</span>`).join('');$('c-meo').textContent=`Lên ${r.length+1} bính, móc từ bính thứ 2 tính từ kim. Đổi màu ở lần quấn len cuối của mũi trước đó. Sợi chưa dùng cho chạy trong lòng mũi.`;return}
  const t=c.ngang?'Hàng':'Vòng',so=c.ngang?cv:cv+1,loi=c.loi[cv],ten=c.ngang&&!cv||c.id==='la'&&!cv?'Dây bính':c.id==='la'?'Vòng quanh':`${t} ${so}`;
  if(!chiChu)$('c-hinh').innerHTML=VE.phang(c.v,{den:cv,kieu,mau:c.id==='la'?[C.la]:c.id==='tim'?[C.berry,C.hong]:c.id==='hoa'?[C.vang,C.kem,C.hong]:BANG,mr:c.mr,nhan:`Chart ${c.ten}`});$('c-dung').textContent=c.dung;$('c-vong').textContent=`${ten}${c.so[cv]?`, hết ${t.toLowerCase()} có ${c.so[cv]} ${c.v[cv].every(s=>s.t==='B')?'bính':'mũi'}`:''}`;$('c-dong').textContent=c.mr&&!cv&&c.ds?loi+' vào vòng tròn ma thuật':loi;$('c-noi').textContent=c.ds&&c.ds[cv]&&cv?LEN.noi(c.ds[cv]):'';$('c-chu').innerHTML=chuGiai(c.v.slice(0,cv+1));$('c-meo').textContent=c.meo};
const chonChart=id=>{ngungC();const c=tatCa.find(c=>c.id===id);if(!c)return;chart=c;cv=(c.luoi||c.v).length-1;veChart();cuon($('chon-chart'))};
let dungC=null,cho=0;const ngungC=()=>{clearInterval(cho);cho=0;if(dungC){const d=dungC;dungC=null;d()}$('c-phat').textContent='Xem móc'};
$('c-phat').onclick=()=>{if(dungC||cho){ngungC();veChart();return}const c=chart,N=(c.luoi||c.v).length;$('c-phat').textContent='Dừng';if(c.luoi){cv=0;veChart();cho=setInterval(()=>{if(cv>=N-1)return ngungC();cv++;veChart()},550);return}
  cv=N-1;veChart();const n=c.v.flat().length;dungC=chay($('c-hinh').querySelector('svg'),0,Math.min(28,Math.max(6,n*.17)),{vong:i=>{cv=i;chuC()},xong:()=>{dungC=null;ngungC()}})};
$('chon-chart').onclick=e=>{const b=e.target.closest('button');if(b)chonChart(b.dataset.id)};$('c-moc').onclick=e=>{const b=e.target.closest('button');if(b){ngungC();cv=+b.dataset.v;veChart()}};$('c-keo').oninput=e=>{ngungC();cv=+e.target.value;veChart()};document.querySelector('#chart .doi').onclick=e=>{const b=e.target.closest('button');if(b){ngungC();kieu=b.dataset.kieu;veChart()}};veChart();
// Chữ web nạp xong thì nút đổi bề rộng, nên kéo lại nút đang chọn vào khung
document.fonts?.ready.then(()=>{cuon($('chon-mui'));cuon($('chon-chart'))});

/* ---------- dựng thú len ---------- */
const TR='#fff4e2';
const canh3=(m,b,nhap)=>{ // trả về {ms, them, chu}
  const P=id=>m.bp.find(p=>p.id===id),mf=p=>p.trang?i=>i<p.trang?TR:p.mau:null;
  const mp=(id,o={})=>{const p=P(id);return{p,mauF:mf(p),...o}};
  const cao=id=>{const p=P(id);return(p.g||(p.g=VE.dung(p))).cao};
  if(b.bp&&!b.them){const p=P(b.bp),den=b.vong,ho=den<p.rows.length;const o={p,den,ho:ho||p.F,moi:den-1,nhap,mauF:p.F?((i)=>i===16?C.berry:i>=13?C.lam:i%4===2?C.kem:C.lam):mf(p)};if(p.id==='tai'&&!ho)o.tl=[1,1,.4];const them=[];if(m.id==='dau'&&den>=9)them.push(...hat(o));return{ms:[o],them}}
  if(m.id==='mu')return{ms:[{p:P('mu'),ho:1,mauF:i=>i===16?C.berry:i>=13?C.lam:i%4===2?C.kem:C.lam}],them:[]};
  if(m.id==='dau'){const o=mp('qua'),g=(o.p.g||(o.p.g=VE.dung(o.p))),them=hat(o),D=g.y.length-1;
    for(let k=0;k<6;k++){const a=k/6*2*Math.PI+.3;for(const e of[-1,0,1]){const ps=[];for(let q=0;q<=6;q++){const i=D-q*.52;ps.push(VE.diem(o,Math.max(0,i),a+e*.14*Math.sin(Math.PI*Math.min(1,q/6))*(1.6-q*.1),.45))}const n=VE.diem(o,D-2,a,0);them.push({ps,c:C.la,w:.62-.1*Math.abs(e),z:.5+(e?0:.1),n:[n[0],.9*Math.hypot(n[0],n[2]),n[2]]})}}
    const y=g.cao;them.push({ps:[[0,y+.1,0],[0,y+.5,0]],c:C.la,w:1.5,z:1});if(b.them==='quai'){const ps=[];for(let q=0;q<=16;q++){const t=q/16*Math.PI*2-Math.PI/2;ps.push([Math.cos(t)*1.5,y+2.900+Math.sin(t)*2.400,0])}them.push({ps,c:C.la,w:.5,z:1})}return{ms:[o],them}}
  // mèo: thân đứng ở gốc, đầu đặt lên cổ
  const k=+b.them.slice(3),hT=cao('than'),hD=cao('dau'),yD=hT+hD-1.700,than=mp('than'),dau=mp('dau',{tu:[0,yD,0]}),ms=[than,dau],them=[];
  const R=a=>({tu:a[0],goc:a[1],tl:a[2]});
  if(k>=2)for(const s of[-1,1])ms.push({...mp('tai'),...R([[s*3.300,yD+.700,0],[0,0,-s*.38],[1.25,1.1,.45]]),mauF:(i,j,a)=>Math.cos(a)>.75&&i>0?C.hong:C.cam});
  if(k>=3){for(const s of[-1,1]){ms.push({...mp('tay'),p:tay2(P('tay')),...R([[s*5.700,hT-5.600,2.200],[-.35,0,s*.62],[1.25,1,1.25]])});ms.push({...mp('chan'),p:tay2(P('chan')),...R([[s*2.900,1.300,6.400],[-1.5,s*.3,0],[1.3,1.1,1.3]])})}
    ms.push({...mp('duoi'),...R([[6.400,6.600,-5],[-.3,0,-.8],[1.25,.85,1.25]])})}
  if(k>=4||k===1){const f=(i,a,z)=>VE.diem(dau,i,a,z),m6=2*Math.PI/30,nh=(i,a)=>{const p=f(i,a,0);return[p[0],0,p[2]]};
    for(const s of[-1,1]){them.push({ps:[f(7.400,s*3*m6,.15)],tron:.72,bong:1,c:'#1a1a1a',z:1.4,n:nh(7,s*3*m6)});if(k>=4){them.push({ps:[f(8.300,s*5*m6,.2),f(8.300,s*5.700*m6,.2)],c:C.hong,w:.7,z:1,vien:0,n:nh(8,s*5*m6)});for(const q of[0,1])them.push({ps:[f(8.300+q*.9,s*6.300*m6,.15),f(8.100+q*1.300,s*7.600*m6,.9),f(8+q*1.500,s*8.300*m6,1.500)],c:'#6b2f4f',w:.14,z:1.2,vien:0,n:nh(8,s*6*m6)})
      them.push({ps:[f(8.600,0,.3),f(9.300,s*.35*m6,.3),f(9.500,s*1*m6,.3),f(9.100,s*1.600*m6,.3)],c:'#6b2f4f',w:.22,z:1.5,vien:0,n:nh(9,0)})}}
    if(k>=4)them.push({ps:[f(8,-.6*m6,.35),f(8,.6*m6,.35),f(8.550,0,.4)],kin:1,c:'#e8537f',w:.3,z:1.8,vien:0,n:nh(8,0)})}
  return{ms,them}};
const tay2=p=>p.phu2||(p.phu2={...p,len:1,g:null}); // tay, chân: vòng đầu là đầu chi, nằm ngoài
const hat=o=>{const r=[];for(const [i,n,l]of[[2.500,5,0],[4.300,6,.4],[6,7,0],[7.600,8,.5]])for(let k=0;k<n;k++){const a=(k+l)/n*2*Math.PI,p=VE.diem(o,i-.25,a,.25),q=VE.diem(o,i+.3,a,.25);r.push({ps:[p,q],c:C.vang,w:.3,z:.7,vien:0,n:[p[0],0,p[2]]})}return r};
const GOC={dau:[.3,.16],meo:[-.3,.14],mu:[.3,.42]};

/* ---------- thẻ mẫu ---------- */
const mauCua=m=>m.mau,hinhXong=m=>m.phu?`<div class="hai-hinh">${VE.phang(m.v,{mau:m.mau,mr:1,nhan:m.ten})}${VE.phang(LEN.laV,{mau:[C.la]})}</div>`:VE.phang(m.v,{mau:m.mau,mr:m.id!=='khan',nhan:m.ten});
const trai2=m=>m.ds||(m.ds=m.b.flatMap((b,i)=>b.lap>1?Array.from({length:b.lap},(_,k)=>({...b,i,vong:b.den-b.lap+1+k})):[{...b,i,vong:b.den}]));
const veThe=()=>{$('the').innerHTML=LEN.mau.map(m=>{const p=kho.doc('mau-'+m.id,0),N=trai2(m).length;return`<a href="#mau-${m.id}"><span class="anh">${m.d3?`<canvas data-id="${m.id}" role="img" aria-label="${m.ten}"></canvas>`:hinhXong(m).replace('<div class="hai-hinh">','').replace('</div>','').replace(/(<\/svg>)<svg[\s\S]*$/,'$1')}</span><h3>${m.ten}</h3><small>${m.cap} · ${m.gio}</small>${p?`<small class="dang">${p>=N-1?'Đã xong':`Đang ở bước ${p+1} trên ${N}`}</small>`:''}</a>`}).join('');
  $('the').querySelectorAll('canvas').forEach(c=>{const m=LEN.mau.find(x=>x.id===c.dataset.id),s=canh3(m,m.b[m.b.length-1]),g=GOC[m.id];VE.ve3(c,s.ms,{yaw:g[0],pitch:g[1],them:s.them})})};

/* ---------- trang từng mẫu ---------- */
let bai=null,o=0,kieuB='len',goc=[0,0],keo=false;
let phat3=null,dungB=null; // phat3: {t0,giay,...} đang chạy trên canvas
const ngungB=()=>{if(phat3){cancelAnimationFrame(phat3.raf);phat3=null}if(dungB){const d=dungB;dungB=null;d()}$('b-phat').textContent='Xem lại'};
// Chạy bước hiện tại: móc từng mũi của vòng, ráp các phần vào nhau, hoặc quay thành phẩm
const phatB=()=>{ngungB();const ds=trai2(bai),b=ds[o];$('b-phat').textContent='Dừng';
  if(!bai.d3){const sv=[...$('b-hinh').querySelectorAll('svg')],s=b.xong?sv[0]:sv[sv.length-1];if(!s||!(b.xong||b.r!=null||b.la!=null)){ngungB();return false}const tu=b.xong?0:b.la??b.r,n=s.querySelectorAll('.m').length,k=b.xong?n:[...s.children].filter(g=>g.querySelector('.m')).pop().querySelectorAll('.m').length;dungB=chay(s,tu,b.xong?Math.min(10,n*.06):giayCho(k),{xong:()=>{dungB=null;ngungB()}});return true}
  const c=$('b-hinh').querySelector('canvas');if(!keo)datGoc(b);const g0=[...goc],day=canh3(bai,b),vong=b.bp&&!b.them,p=vong&&bai.bp.find(p=>p.id===b.bp),n=vong?LEN.dem(p.rows[b.vong-1])[1]:0,giay=vong?giayCho(n):b.xong?7:2.6;
  const kh=VE.ve3(c,day.ms,{yaw:goc[0],pitch:goc[1],them:day.them}),truoc=!vong&&!b.xong&&/^rap/.test(b.them)?(k=>k>1?canh3(bai,{them:'rap'+(k-1)}):{ms:day.ms.slice(0,1),them:[]})(+b.them.slice(3)):null,w0=goc[0];
  phat3={t0:performance.now(),raf:0};const lap=t=>{if(!phat3||$('bai').hidden)return;const q=Math.max(0,Math.min(1,(t-phat3.t0)/1000/giay));
    if(vong){const i=Math.min(n,Math.floor(q*n)+1),s=canh3(bai,b,i),len=p.len,j=len?n-i:i-1,a=(j+.5+((b.vong-1)%2?.5:0))/n*2*Math.PI;if(!keo)goc[0]=-a+(len?-.35:.35);const pt=VE.diem(s.ms[0],b.vong-1,a,.2);if(s.ms[0].tl)pt[2]*=s.ms[0].tl[2];VE.ve3(c,s.ms,{yaw:goc[0],pitch:goc[1],them:s.them,...kh,moc:q<1?pt:null})}
    else if(b.xong){if(!keo)goc[0]=w0+q*q*(3-2*q)*2*Math.PI;VE.ve3(c,day.ms,{yaw:goc[0],pitch:goc[1],them:day.them,...kh})}
    else{const e=1-Math.pow(1-Math.min(1,q*1.15),3);let ms=day.ms,them=day.them;if(truoc){const d=(1-e)*7;ms=ms.map((m,i)=>{if(i<truoc.ms.length)return m;const u=m.tu||[0,0,0],r=Math.hypot(u[0],u[2])||1;return{...m,tu:+b.them.slice(3)===3?[u[0]+u[0]/r*d,u[1],u[2]+u[2]/r*d]:[u[0],u[1]+d,u[2]]}});const k0=truoc.them.length;them=e<.98&&b.them==='rap1'?[]:them.filter((_,i)=>i<k0||b.them==='rap1'||(i-k0)/(them.length-k0)<=q)}else if(b.them==='la'||b.them==='quai')them=them.slice(0,Math.ceil(them.length*q));VE.ve3(c,ms,{yaw:goc[0],pitch:goc[1],them,...kh})}
    if(q<1)phat3.raf=requestAnimationFrame(lap);else{if(!keo)goc[0]=Math.atan2(Math.sin(goc[0]),Math.cos(goc[0]));ngungB();if(vong)ve3()}};phat3.raf=requestAnimationFrame(lap);return true};
const datGoc=b=>{goc[1]=b.bp&&!b.them?Math.max(GOC[bai.id][1]+.1,.95-.7*b.vong/bai.bp.find(p=>p.id===b.bp).rows.length):GOC[bai.id][1];if(!b.bp||b.them)goc[0]=GOC[bai.id][0]};
$('b-phat').onclick=()=>{if(phat3||dungB){ngungB();veBai(1)}else{veBai(1);phatB()}};
const ve3=()=>{if(phat3)return;const c=$('b-hinh').querySelector('canvas');if(!c)return;const b=trai2(bai)[o],s=canh3(bai,b);if(!keo)datGoc(b);VE.ve3(c,s.ms,{yaw:goc[0],pitch:goc[1],them:s.them})};
const MUI_VONG={K:0,MR:'mr',X:'X',V:'V',W:'V',A:'A',M:'A',S:'S',B:'B',T:'T',F:'F',E:'E',FV:'F',TV:'T'};
const muiTrong=b=>{const r=new Set(b.mr?['mr']:[]);if(/\[5F\]/.test(b.s||''))r.add('vo-so');for(const t of(b.s||'').replace(/mũi nhọn|vào/g,'').match(/[A-Z]+/g)||[]){const i=MUI_VONG[t];if(i)r.add(i);if(/^[TF]V$/.test(t))r.add('V')}return[...r]};
const veBai=tinh=>{ngungB();const m=bai,ds=trai2(m),b=ds[o];kho.ghi('mau-'+m.id,o);{const t=trai2(m).length;if(o&&o<t-1)kho.ghi('dang',{id:m.id,ten:m.ten,buoc:o+1,tong:t});else if(o&&(kho.doc('dang',null)||{}).id===m.id)kho.ghi('dang',null)}
  const g=m.b.slice(0,b.i+1).reverse().find(x=>x.g)?.g||'';
  $('nay').innerHTML=`<small>${b.xong?'Hoàn thành':g}</small><h3>${b.lap>1?`Vòng ${b.vong}`:b.ten}</h3>${b.s?`<p class="dong">${b.s}${b.mr?' vào vòng tròn ma thuật':''}</p>`:''}${b.n?`<p class="so">Đếm lại: ${b.n} ${/^\d+B$/.test(b.s)?'bính':'mũi'}${b.lap>1?`. Đây là vòng thẳng thứ ${b.vong-b.den+b.lap} trên ${b.lap}`:''}</p>`:''}${b.s&&!b.mr&&!b.tuDo&&LEN_noi(b)?`<p>${LEN_noi(b)}</p>`:''}${b.k?`<p>${b.k}</p>`:''}${muiTrong(b).length?`<div class="cach"><span>Xem cách móc</span>${muiTrong(b).map(i=>`<button type="button" data-mui="${i}">${muiCua(i).ten}</button>`).join('')}</div>`:''}`;
  $('b-so').textContent=`${o+1} / ${ds.length}`;$('b-lui').disabled=!o;$('b-toi').textContent=o===ds.length-1?'Chọn mẫu khác':'Xong, tiếp';
  $('b-ds').innerHTML=m.b.map((x,i)=>`${x.g?`<h3>${x.g}</h3>`:''}<button type="button" data-i="${i}" class="${i<b.i||b.xong?'roi':''}"${i===b.i?' aria-current="step"':''}><b>${x.ten}</b><span>${x.s||''}</span><em style="font-style:normal">${x.n?`(${x.n})`:''}</em></button>`).join('');
  $('b-doi').hidden=!!m.d3;nut($('b-doi'),x=>x.dataset.kieu===kieuB);
  if(m.d3){if(!$('b-hinh').querySelector('canvas'))$('b-hinh').innerHTML='<canvas role="img"></canvas>';$('b-hinh').firstChild.setAttribute('aria-label',`${m.ten}, ${b.ten}`);$('b-chu').textContent='Kéo ngang để xoay. Hàng sáng hơn là vòng đang móc.';if(b.xong||b.them)$('b-chu').textContent='Kéo ngang để xoay.';ve3()}
  else{let den=-1,la=-1;for(const x of m.b.slice(0,b.i+1)){if(x.r!=null)den=x.r;if(x.la!=null)la=x.la}const ca=b.xong||b.la==null;
    const hoa=den>=0&&b.la==null?VE.phang(m.v,{den:b.xong?m.v.length-1:den,kieu:kieuB,mau:m.mau,mr:m.id!=='khan',sang:!b.xong,nhan:`${m.ten}, ${b.ten}`}):'',l=la>=0?VE.phang(LEN.laV,{den:la,kieu:kieuB,mau:[C.la],sang:!b.xong,nhan:'Chiếc lá'}):'';$('b-hinh').innerHTML=`<div class="hai-hinh">${hoa}${l}</div>`;$('b-chu').textContent=kieuB==='ky'&&!b.xong?'Phần màu đậm là vòng đang móc.':''}
  $('b-phat').hidden=!m.d3&&!(b.xong||b.r!=null||b.la!=null);if(!tinh&&!giam)phatB()};
$('nay').onclick=e=>{const b=e.target.closest('[data-mui]');if(b)moHop(b.dataset.mui)};
const LEN_noi=b=>{try{return/vào|[a-z]/.test(b.s)?'':LEN.noi(b.s)}catch(e){return''}};
const moBai=m=>{bai=m;o=Math.min(kho.doc('mau-'+m.id,0),trai2(m).length-1);goc=[...(GOC[m.id]||[0,0])];kieuB='len';keo=false;$('nha').hidden=true;$('bai').hidden=false;may.dung();$('b-hinh').innerHTML='';$('b-ten').textContent=m.ten;$('b-tom').textContent=`${m.cap} · ${m.gio} · ${m.co}`;$('b-do').innerHTML=m.can.map(x=>`<li>${x}</li>`).join('');$('b-mui').innerHTML='Mũi cần biết: '+m.mui.map(i=>muiCua(i)||muiCua({FV:'V'}[i])).map(x=>`<a href="#mui-${x.id}">${x.ten}</a>`).join('');$('b-can').open=!o;veBai();document.title=m.ten+' · Góc móc len';scrollTo({top:0,behavior:'instant'})};
$('b-lui').onclick=()=>{keo=false;o=Math.max(0,o-1);veBai()};$('b-toi').onclick=()=>{if(o===trai2(bai).length-1){location.hash='mau';return}keo=false;o++;veBai()};$('b-lai').onclick=()=>{o=0;veBai();scrollTo({top:0})};
$('b-ds').onclick=e=>{const b=e.target.closest('button');if(!b)return;o=trai2(bai).findIndex(x=>x.i===+b.dataset.i);veBai()};$('b-doi').onclick=e=>{const b=e.target.closest('button');if(b){kieuB=b.dataset.kieu;veBai()}};
{let d=null;const h=$('b-hinh');h.onpointerdown=e=>{if(!bai?.d3)return;d=[e.clientX,e.clientY,...goc];h.setPointerCapture(e.pointerId)};h.onpointermove=e=>{if(!d)return;if(Math.abs(e.clientX-d[0])<4)return;if(!keo){keo=true;d[2]=goc[0];d[3]=goc[1];d[0]=e.clientX;d[1]=e.clientY}goc=[d[2]+(e.clientX-d[0])*.011,Math.max(-.1,Math.min(1.1,d[3]+(e.clientY-d[1])*.008))];requestAnimationFrame(ve3)};h.onpointerup=h.onpointercancel=()=>d=null}
addEventListener('keydown',e=>{if(!bai||$('bai').hidden||/INPUT|SUMMARY/.test(e.target.tagName))return;if(e.key==='ArrowRight'&&o<trai2(bai).length-1)$('b-toi').click();if(e.key==='ArrowLeft')$('b-lui').click()});
const roVe=new ResizeObserver(()=>{if(!$('bai').hidden)ve3()});roVe.observe($('b-hinh'));let rong=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rong&&!$('nha').hidden){rong=innerWidth;veThe()}});

/* ---------- địa chỉ ---------- */
const di=()=>{const h=location.hash.slice(1),[a,...r]=h.split('-'),id=r.join('-');if(a==='mau'&&id){const m=LEN.mau.find(m=>m.id===id);if(m)return moBai(m)}
  ngungB();const tu=!$('bai').hidden;$('bai').hidden=true;$('nha').hidden=false;if(tu&&!giam)may.mo(mui);document.title='Góc móc len';if(tu||!$('the').children.length)veThe();
  const s=h==='can-biet'?'can-biet':['mui','chart','mau'].includes(a)?a:'';if(a==='mui'&&id)chonMui(id);if(a==='chart'&&id)chonChart(id);if(s)requestAnimationFrame(()=>$(s).scrollIntoView({behavior:'instant'}));else if(tu)scrollTo(0,0)};
addEventListener('hashchange',di);di();
}
