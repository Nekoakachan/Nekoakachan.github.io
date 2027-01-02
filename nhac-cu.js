/* Ukulele, piano và trống: lý thuyết, tiếng và thư viện hợp âm dùng chung. Nhận diện hợp âm dùng lại của guitar.js */
(()=>{
const node=typeof module!='undefined',G=node?require('./guitar.js'):window.Guitar,{mod,type,TYPES}=G,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

// ===== Ukulele =====
// dây 4 (G) tới dây 1 (A). Dây G cao nằm trên dây C nên nốt trầm không nói lên nốt gốc: gọi tên theo bộ nốt
const LEN=[{id:'cao',name:'Chuẩn, G cao (G C E A)',m:[67,60,64,69]},{id:'tram',name:'G trầm (G C E A)',m:[55,60,64,69]},{id:'bari',name:'Baritone (D G B E)',m:[50,55,59,64]}];
function goiTen(midi){const p=[...new Set(midi.map(mod))],o=[];for(const r of p)for(const c of G.detect([r+36,...p.filter(x=>x!=r).map(x=>x+48)]))if(c.bass==c.root)o.push(c);
  const seen=new Set;return o.sort((a,b)=>a.cost-b.cost).filter(c=>!seen.has(c.name)&&seen.add(c.name)).filter((c,i,a)=>c.cost<=a[0].cost+8)}
const QUEN={C:'0003',G:'0232',F:'2010',Am:'2000',D:'2220',Dm:'2210',Em:'0432',A:'2100',E:'4442',Bb:'3211',B:'4322',G7:'0212',C7:'0001',A7:'0100',D7:'2223',E7:'1202',B7:'2322',F7:'2310',Bb7:'1211',Gm:'0231',Cm:'0333',Fm:'1013',Bm:'4222',Cmaj7:'0002',Fmaj7:'2413',Gmaj7:'0222',Am7:'0000',Dm7:'2213',Em7:'0202',Gm7:'0211',Eb:'0331',Ab:'5343',Db:'1114',Cadd9:'0203',Gsus4:'0233',Csus4:'0013',Dsus4:'0230',Asus4:'2200'};
function ngon(s){const on=s.map((f,i)=>({f,i})).filter(x=>x.f>0),f=s.map(()=>0);if(!on.length)return{f,barre:null,n:0};const lo=Math.min(...on.map(x=>x.f)),hi=Math.max(...on.map(x=>x.f));if(hi-lo>(lo>=6?4:3))return null;
  const first=on.filter(x=>x.f==lo),a=first[0].i,b=first[first.length-1].i,chan=first.length>1&&s.slice(a,b+1).every(x=>x>=lo)&&(on.length==4||first.length>2||hi==lo&&first.length>2);let rest=on,n=1,barre=null;
  if(chan){barre={fret:lo,from:a,to:b};first.forEach(x=>f[x.i]=1);rest=on.filter(x=>x.f>lo);n=2}
  rest=rest.slice().sort((x,y)=>x.f-y.f||x.i-y.i);if(rest.length>5-n)return null;rest.forEach((x,k)=>{const v=Math.max(n,Math.min(x.f-lo+1,4-(rest.length-1-k)));f[x.i]=v;n=v+1});return{f,barre,n:new Set(f.filter(Boolean)).size}}
const nho=new Map;
function theUke(root,t,tun=LEN[0]){const key=root+t.sym+tun.id;if(nho.has(key))return nho.get(key);
  const pcs=new Set([...t.pcs].map(p=>mod(p+root))),big=t.pcs.size>4,must=[...t.pcs].filter(p=>!(t.pcs.size>3&&t.omit.has(p))&&!(big&&p==0)).map(p=>mod(p+root)),nm=G.rootName(root,t)+t.sym,quen=tun.id!='bari'&&QUEN[nm],o=[];
  const c=tun.m.map(m=>[...Array(13).keys()].filter(f=>pcs.has(mod(m+f))));
  for(const a of c[0])for(const b of c[1])for(const d of c[2])for(const e of c[3]){const s=[a,b,d,e],have=new Set(s.map((f,i)=>mod(tun.m[i]+f)));if(must.some(p=>!have.has(p)))continue;const fg=ngon(s);if(!fg)continue;const fr=s.filter(f=>f>0),lo=fr.length?Math.min(...fr):0,hi=fr.length?Math.max(...fr):0,open=4-fr.length;
    o.push({s,fg,lo,cost:lo*.6+fg.n*.7+(hi-lo)*.7+(fg.barre?.8:0)+(pcs.size-have.size)*1.5+(have.has(root)?0:1.5)+(open&&lo>4?3:0)-(s.join('')==quen?20:0)})}
  o.sort((a,b)=>a.cost-b.cost);const pick=[];for(const v of o){if(pick.length>=8)break;if(pick.every(p=>p.s.filter((f,i)=>f!=v.s[i]).length>1))pick.push(v)}nho.set(key,pick);return pick}
function hinhUke(s){const fg=ngon(s),pr=s.filter(f=>f>0),hi=Math.max(0,...pr),lo=pr.length?Math.min(...pr):1,b=hi<=4?1:lo,rows=Math.max(4,hi-b+1),h=84/rows,X=i=>20+i*19,Y=f=>20+(f-b+.5)*h;let o='';
  for(let r=0;r<=rows;r++)o+=`<path d="M20 ${20+r*h}H77" stroke="${!r&&b==1?'var(--ink)':'var(--muted)'}" stroke-width="${!r&&b==1?4:1}"/>`;for(let i=0;i<4;i++){o+=`<path d="M${X(i)} 20V104" stroke="var(--muted)"/>`;if(!s[i])o+=`<text x="${X(i)}" y="13" text-anchor="middle" font-size="11" fill="var(--ink)">○</text>`}
  if(fg&&fg.barre)o+=`<path d="M${X(fg.barre.from)} ${Y(fg.barre.fret)}H${X(fg.barre.to)}" stroke="var(--pink)" stroke-width="14" stroke-linecap="round"/>`;
  s.forEach((f,i)=>{if(f>0)o+=`<circle cx="${X(i)}" cy="${Y(f)}" r="7.500" fill="var(--pink)"/>${fg?`<text x="${X(i)}" y="${Y(f)+4}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--prit)">${fg.f[i]}</text>`:''}`});if(b>1)o+=`<text x="88" y="${Y(b)+4}" font-size="12" fill="var(--ink)">${b}</text>`;return`<svg viewBox="0 0 104 108" aria-hidden="true">${o}</svg>`}

// ===== Piano =====
const DEN=new Set([1,3,6,8,10]);
/* các thế đảo: [{ten, midi, ngon}] từ gần C giữa. Ngón tay phải, 1 là ngón cái */
function theDao(root,t){const up=t.degs.map(d=>({1:0,2:2,3:4,4:5,5:7,6:9,7:11,9:14,11:17,13:21}[d.n]+([...d.s.replace(/\d/g,'')].reduce((a,c)=>a+(c=='#'?1:-1),0)))).sort((a,b)=>a-b),base=60+root-(root>7?12:0),o=[];
  const fing=n=>n==2?[[1,5],[1,4]]:n==3?[[1,3,5],[1,2,5],[1,3,5]]:n==4?[[1,2,3,5],[1,2,3,5],[1,2,4,5],[1,2,3,5]]:null;
  // nhiều nốt thì chia hai tay: tay trái giữ gốc (và bậc 7), tay phải gom phần còn lại trong một quãng tám
  if(up.length>4||up[up.length-1]>11){const l=[...new Set(up.filter(x=>x).map(mod))].sort((a,b)=>a-b),b7=t.degs.find(d=>d.n==7),ph=a=>a.length>4?a.filter(x=>!t.omit.has(x)||x!=7):a,B=60+root,lo=B-12;
    if(b7)o.push({ten:'Trái 2 nốt',midi:[lo,lo+b7.pc,...ph(l.filter(x=>x!=b7.pc)).map(x=>x+B)],ngon:null});if(ph(l).length<5)o.push({ten:'Trái 1 nốt',midi:[lo,...ph(l).map(x=>x+B)],ngon:null});return o}
  for(let k=0;k<up.length;k++){const m=up.slice(k).concat(up.slice(0,k).map(x=>x+12)).map(x=>x+base),f=fing(up.length);o.push({ten:k?'Đảo '+k:'Thế gốc',midi:m.map(x=>m[0]>=67&&k?x-12:x),ngon:f&&f[k]})}return o}
/* hình bàn phím nhỏ, tô các phím của thế */
function hinhPhim(midi,root,ngon){const a=Math.floor(Math.min(...midi)/12)*12,b=Math.max(a+23,Math.ceil((Math.max(...midi)+1)/12)*12-1),w=12,set=new Set(midi);let x=0,t='',d='';
  for(let m=a;m<=b;m++){const on=set.has(m),k=midi.indexOf(m),c=on?(mod(m)==root?'#15171d':'#a81e50'):'';if(DEN.has(mod(m)))d+=`<rect x="${x-3.700}" y="1" width="7.400" height="31" fill="${c||'#1b2130'}" stroke="#1b2130"/>`+(on?`<circle cx="${x}" cy="25" r="2.600" fill="#fff"/>`:'');else{t+=`<rect x="${x}" y="1" width="${w}" height="50" fill="${c||'#fff'}" stroke="#8a93a5" stroke-width=".8"/>`+(on?`<circle cx="${x+w/2}" cy="43" r="3" fill="var(--panel)"/>`:'');x+=w}}
  return`<svg viewBox="-1 0 ${x+2} 52" aria-hidden="true">${t}${d}</svg>`}

// ===== Tiếng =====
/* piano: các hoạ âm tắt dần, hoạ âm cao tắt nhanh hơn, hai dây lệch nhau một chút, thêm tiếng búa gõ */
function pianoBuf(m,sr){const f0=440*2**((m-69)/12),dur=m<60?3.4:m<76?2.6:1.9,n=Math.floor(sr*dur),d=new Float32Array(n),N=Math.min(14,Math.floor(sr*.42/f0)),base=.75*2**((m-60)/17);
  for(let h=1;h<=N;h++){const f=f0*h*Math.sqrt(1+.00035*h*h),amp=Math.abs(Math.sin(h*Math.PI/7.3))/h**(.85+(m-48)/90),r1=base*(1+.42*h);for(const det of h<5?[-.0005,.0006]:[0]){const w=2*Math.PI*f*(1+det)/sr,c=2*Math.cos(w);let y1=-Math.sin(w),y2=-Math.sin(2*w),e1=amp*(h<5?.35:.6),e2=amp*(h<5?.15:.1);const k1=Math.exp(-r1*3.2/sr),k2=Math.exp(-r1*.8/sr);
    for(let i=0;i<n;i++){const y=c*y1-y2;y2=y1;y1=y;d[i]+=y*(e1+e2);e1*=k1;e2*=k2}}}
  let lp=0;for(let i=0;i<sr*.03;i++){lp+=.25*(Math.random()*2-1-lp);d[i]+=lp*.5*Math.exp(-i/(sr*.006))}
  let mx=0;const a=sr*.002,z=sr*.25;for(let i=0;i<n;i++){d[i]*=Math.min(1,i/a,(n-i)/z);mx=Math.max(mx,Math.abs(d[i]))}for(let i=0;i<n;i++)d[i]*=.62/mx;return d}
const piano=(m,at=0,vel=.8)=>G.hit('p'+m,sr=>pianoBuf(m,sr),at,vel,'p'+m);

const xong=(sr,dur,fn,peak=.8)=>{const n=Math.floor(sr*dur),d=new Float32Array(n);let mx=0;for(let i=0;i<n;i++){d[i]=fn(i/sr,i)*Math.min(1,(n-i)/(sr*.02));mx=Math.max(mx,Math.abs(d[i]))}for(let i=0;i<n;i++)d[i]*=peak/mx;return d},on=()=>Math.random()*2-1,S=Math.sin,E=Math.exp,T=2*Math.PI;
// ồn đã lọc bớt tiếng trầm
const sang=()=>{let a=0,b=0,c=0;return()=>{const x=on(),y=x-a;a=x;const z=y-b;b=y;c=z;return c*.4}};
const kim=(t,k=1)=>[205,304,370,523,800,1210].reduce((s,f)=>s+(S(T*f*13.1*k*t)>0?1:-1),0)/6;
const da=(f,len)=>sr=>{let p=0;return xong(sr,len,t=>{p+=(f*(1+.7*E(-t*26)))/sr;return S(T*p)*E(-t*4/len)+on()*.25*E(-t*90)})};
const TRONG={
kick:['Kick',sr=>{let p=0;return xong(sr,.5,t=>{p+=(48+120*E(-t*32))/sr;return S(T*p)*E(-t*7.5)+on()*.3*E(-t*220)},.95)}],
snare:['Snare',sr=>{const h=sang();return xong(sr,.3,t=>(S(T*188*t)*.55+S(T*332*t)*.3)*E(-t*24)+(h()*1.3+on()*.3)*E(-t*15),.8)}],
rim:['Cạnh trống',sr=>xong(sr,.07,t=>(S(T*1680*t)+S(T*820*t)*.8+on()*.3)*E(-t*75),.55)],
hat:['Hi-hat',sr=>{const h=sang();return xong(sr,.09,t=>(h()*1.4+kim(t)*.35)*E(-t*55),.42)}],
mo:['Hat mở',sr=>{const h=sang();return xong(sr,.6,t=>(h()*1.4+kim(t)*.35)*E(-t*6.5),.42)}],
tom1:['Tom 1',da(172,.42)],tom2:['Tom 2',da(128,.5)],tom3:['Tom đứng',da(86,.65)],
ride:['Ride',sr=>{const h=sang();return xong(sr,1.5,t=>(h()*.6+kim(t,.77)*.3)*E(-t*3.2)+S(T*3150*t)*.4*E(-t*9),.4)}],
crash:['Crash',sr=>{const h=sang();return xong(sr,2,t=>(h()*1.3+kim(t,.6)*.28+on()*.25)*E(-t*2.6),.55)}]};
// hi-hat khép thì ngắt tiếng hat đang mở
const trong=(k,at=0,vel=.9)=>G.hit('t'+k,TRONG[k][1],at,vel,k=='mo'||k=='hat'?'thh':'t'+k);

/* Mẫu điệu: sub bước một phách. X nhấn, x thường, o thật nhẹ */
const DIEU=[
['rock','Rock',4,110,'Nền của rock và pop: kick ở 1 và 3, snare ở 2 và 4.',{hat:'X.x.X.x.X.x.X.x.',snare:'....X.......X...',kick:'X.......X.x.....'}],
['ballad','Pop ballad',4,72,'Thưa và rộng, chừa chỗ cho giọng hát.',{hat:'x.x.x.x.x.x.x.x.',rim:'....X.......X...',kick:'X.....x.X.......'}],
['disco','Disco',4,118,'Kick đều bốn phách, hat mở ở giữa phách.',{mo:'..x...x...x...x.',hat:'x...x...x...x...',snare:'....X.......X...',kick:'X...X...X...X...'}],
['funk','Funk',4,98,'Nốt snare thật nhẹ xen giữa mới ra chất.',{hat:'XxxxXxxxXxxxXxxx',snare:'....X..o.o..X..o',kick:'X.x.......x..x..'}],
['hiphop','Hip hop',4,88,'Kick lệch trước phách 3, snare dày.',{hat:'x.x.x.x.x.x.x.x.',snare:'....X.......X...',kick:'X......x..x.....'}],
['reggae','Reggae one drop',4,76,'Phách 1 bỏ trống, mọi thứ rơi vào phách 3.',{hat:'x.x.X.x.x.x.X.x.',rim:'........X.......',kick:'........X.......'}],
['metal','Metal',4,140,'Kick đôi chạy liền. Tập chậm trước.',{crash:'X...............',ride:'X...X...X...X...',snare:'....X.......X...',kick:'xxxxxxxxxxxxxxxx'}],
['country','Country tàu hoả',4,104,'Snare chạy đều như tiếng bánh tàu, nhấn vào giữa phách.',{snare:'ooXoooXoooXoooXo',kick:'X...X...X...X...'}],
['bossa','Bossa nova',4,68,'Cạnh trống đi lệch phách trên nền hat đều. Cả lưới là hai ô nhịp.',{hat:'xxxxxxxxxxxxxxxx',rim:'X..x..x...x..x..',kick:'X..xX..xX..xX..x'}],
['cha-cha','Cha cha cha',4,116,'Hai tiếng tom sát nhau ở cuối ô là chữ cha cha.',{hat:'x.x.x.x.x.x.x.x.',rim:'X...x...X...x...',tom1:'............x.x.',kick:'X.......x.......'}],
['bolero','Bolero',4,84,'Mẫu cơ bản tự soạn để đệm nhẹ, mỗi ban đánh một khác.',{hat:'x.x.x.x.x.x.x.x.',rim:'....X.x...x...x.',kick:'X.......X...X...'}],
['valse','Valse',4,120,'Ba phách: bùm chát chát.',{hat:'x...x...x...',snare:'....x...x...',kick:'X...........'}],
['slow-rock','Slow rock',3,62,'Mỗi phách chia ba, đung đưa.',{hat:'XxxXxxXxxXxx',snare:'...X.....X..',kick:'X....xX.....'}],
['shuffle','Blues shuffle',3,112,'Chia ba rồi bỏ nốt giữa nên nghe lắc lư.',{hat:'X.xX.xX.xX.x',snare:'...X.....X..',kick:'X.....X.....'}],
['swing','Jazz swing',3,138,'Ride dẫn nhịp, hat khép ở phách 2 và 4, kick chỉ chạm nhẹ.',{ride:'X..x.xX..x.x',hat:'...x.....x..',kick:'o..o..o..o..'}],
].map(([id,name,sub,bpm,say,r])=>({id,name,sub,bpm,say,r,n:Object.values(r)[0].length}));

/* ===== Thư viện hợp âm cho ukulele và piano =====
   o: {hinh(root,type) trả về {svg, v}, chon(v, root, type), the(root,type) trả về [{svg, v, ten}]} */
const CAP=['Cơ bản','Trung cấp','Nâng cao'];
function thuVien(el,o){let root=0,cap=1,cur=null;
  el.innerHTML='<h2>Thư viện hợp âm</h2><form class="find"><input type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ tên: Am7, Fmaj7, Dsus4" aria-label="Tìm hợp âm theo tên"></form><div class="chips" data-k="cap"></div><div class="chips" data-k="root"></div><p class="tt" hidden></p><div class="luoi"></div>';
  const q=el.querySelector('input'),luoi=el.querySelector('.luoi'),tt=el.querySelector('.tt');
  const the=(r,t)=>{const h=o.hinh(r,t);return h?`<button type="button" class="card" data-r="${r}" data-s="${esc(t.sym)}">${h.svg}<b>${esc(G.rootName(r,t)+t.sym)}</b><small>${esc(t.vi)}</small></button>`:''};
  function ve(){el.querySelector('[data-k=cap]').innerHTML=CAP.map((c,i)=>`<button type="button" class="b" data-c="${i+1}" aria-pressed="${i+1==cap}">${c}</button>`).join('');el.querySelector('[data-k=root]').innerHTML=G.BOTH.map((_,i)=>`<button type="button" class="b" data-g="${i}" aria-pressed="${i==root}">${G.rootName(i)}</button>`).join('');
    const p=q.value.trim()&&G.parse(q.value),l=q.value.trim()?(p?p.types.slice(0,12).map(t=>the(p.root,t)):[]):TYPES.filter(t=>t.level==cap).map(t=>the(root,t));luoi.innerHTML=l.join('');tt.hidden=!!luoi.innerHTML;tt.textContent='Không tìm thấy hợp âm này. Thử gõ như Am7, F#m7b5 hoặc Csus4.'}
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c){cap=+b.dataset.c;q.value='';ve()}else if(b.dataset.g){root=+b.dataset.g;q.value='';ve()}else if(b.dataset.s!=null)o.chon(+b.dataset.r,type(b.dataset.s))});
  q.oninput=ve;el.querySelector('form').onsubmit=e=>{e.preventDefault();const c=luoi.querySelector('.card');if(c){q.blur();c.click()}};ve();return{ve}}
/* phần tên hợp âm phía trên đàn */
function ketQua(el,l,mid,goiY){const c=l[0];el.querySelector('#name').textContent=c?c.name:'';el.querySelector('#name').classList.toggle('long',!!c&&c.name.length>7);el.querySelector('#vi').textContent=c?c.type.vi+(c.bass!=c.root?', nốt trầm là '+c.bassName:''):goiY;
  const pcs=[...new Set(mid.slice().sort((a,b)=>a-b).map(mod))];if(c)pcs.sort((a,b)=>mod(a-c.root)-mod(b-c.root));el.querySelector('#notes').innerHTML=pcs.map(p=>{const r=c?G.role(c,p):null;return`<span${c&&p==c.root?' class="r"':''}>${r?r.note:G.SHARP[p]}<small>${r?r.deg=='1'?'gốc':'bậc '+r.deg:''}</small></span>`}).join('');
  el.querySelector('#alt').innerHTML=l.length>1?'Cũng có thể gọi là '+l.slice(1,4).map(x=>`<b>${esc(x.name)}</b>`).join(', '):''}
// bộ trống nhìn từ trên xuống, viewBox 0 0 400 330
function boTrong(){const la=(k,x,y,r,t)=>`<g data-k="${k}"><g class="p"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#dong)" stroke="#8a6a1f"/>${[.82,.62,.42].map(q=>`<circle cx="${x}" cy="${y}" r="${r*q}" fill="none" stroke="#8a6a1f" stroke-opacity=".35"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r*.2}" fill="#e9c766" stroke="#8a6a1f" stroke-opacity=".6"/><circle class="l" cx="${x}" cy="${y}" r="${r}" fill="#fff"/></g><text x="${x}" y="${y+r*.72}" fill="#2b1d00">${t}</text></g>`;
const mat=(k,x,y,r,t,vo='#2f0919')=>`<g data-k="${k}"><g class="p"><circle cx="${x}" cy="${y}" r="${r}" fill="${vo}"/><circle cx="${x}" cy="${y}" r="${r-7}" fill="url(#da)" stroke="#aeb6c4"/><circle class="l" cx="${x}" cy="${y}" r="${r-7}" fill="#ffc93c"/></g><text x="${x}" y="${y+5}" fill="#15171d">${t}</text></g>`;
return `<defs><radialGradient id="dong"><stop stop-color="#f3d98a"/><stop offset=".55" stop-color="#d9b04c"/><stop offset="1" stop-color="#c2953a"/></radialGradient><radialGradient id="da"><stop stop-color="#fff"/><stop offset="1" stop-color="#e3e7ee"/></radialGradient></defs>`
+mat('kick',205,262,62,'Kick')+mat('tom1',158,112,42,'Tom 1')+mat('tom2',248,112,45,'Tom 2')+mat('tom3',330,206,58,'Tom đứng')
+`<g data-k="rim"><circle cx="102" cy="200" r="54" fill="#c9d0db" stroke="#7d8799"/><circle class="l" cx="102" cy="200" r="54" fill="#ffc93c"/></g>`+mat('snare',102,200,46,'Snare','#8a93a5')
+la('crash',76,58,52,'Crash')+la('ride',336,64,58,'Ride')+la('hat',40,140,36,'Hi-hat')+la('mo',38,284,34,'Hat mở')}
const api={LEN,goiTen,theUke,hinhUke,ngon,theDao,hinhPhim,DEN,piano,pianoBuf,trong,boTrong,TRONG,DIEU,thuVien,ketQua,QUEN,esc};
if(node)module.exports=api;else window.NhacCu=api;
})();
