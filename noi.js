/* Nối hai hợp âm cho noi-hop-am.html: gợi ý hợp âm chèn giữa, và nốt solo theo phong cách. Chỉ có lý thuyết, giao diện nằm trong trang */
(()=>{
const node=typeof module!='undefined',G=node?require('./guitar.js'):window.Guitar,M=node?require('./nhac.js'):window.Nhac,{mod,deg}=G,STD=M.STD,TUN=G.TUNINGS[0];
const LOAI=['','m','7','maj7','m7','6','m6','9','maj9','m9','add9','sus2','sus4','7sus4','dim','m7b5','dim7','aug','7b9','7#9'];
const SHARPKEY=new Set([0,2,4,7,9,11]);
// c: {r, sym, bass}
const H=(r,sym,bass)=>({r:mod(r),sym,bass:bass==null?mod(r):mod(bass)});
const loai=c=>G.type(c.sym),pcs=c=>new Set([...loai(c).pcs].map(p=>mod(p+c.r)));
const goc=c=>G.rootName(c.r,loai(c)),ten=c=>goc(c)+c.sym+(c.bass!=c.r?'/'+notTen(c.bass,c):'');
// tên nốt: theo cách viết của hợp âm nếu nốt nằm trong đó
function notTen(pc,...cs){for(const c of cs){const d=loai(c).degs.find(x=>mod(x.pc+c.r)==mod(pc));if(d)return gon(G.spell(goc(c),d))}return G.rootName(mod(pc))}
const gon=n=>({'E#':'F','B#':'C',Cb:'B',Fb:'E'}[n]||n).replace(/^([A-G])(##|bb)$/,(x,a,b)=>G.rootName(mod(G.pcOf(a)+(b=='##'?2:-2))));
const thu=c=>loai(c).pcs.has(3)&&!loai(c).pcs.has(4),chung=(a,b)=>[...pcs(a)].filter(p=>pcs(b).has(p));
const same=(a,b)=>a.r==b.r&&a.sym==b.sym&&a.bass==b.bass;

/* gợi ý chèn giữa a và b: [{nhom, c:[hợp âm], ten, vi}] */
function chen(a,b){
  const A=ten(a),B=ten(b),m=thu(b),out=[],k=mod(b.r-a.r),nm=pc=>notTen(pc,a,b),add=(nhom,c,t,vi,truot)=>{if(c.length==1&&(same(c[0],a)||same(c[0],b)))return;if(out.some(o=>o.c.length==c.length&&o.c.every((x,i)=>same(x,c[i]))))return;out.push({nhom,c,ten:t,vi,truot})};
  // êm: hợp âm ba chung ít nhất hai nốt với mỗi bên
  const em=[];for(let r=0;r<12;r++)for(const s of['','m']){const c=H(r,s);if(r==a.r&&s==(thu(a)?'m':'')||r==b.r&&s==(m?'m':''))continue;const x=chung(a,c),y=chung(c,b);if(x.length>1&&y.length>1)em.push([x.length+y.length,c,x,y])}
  em.sort((p,q)=>q[0]-p[0]).slice(0,2).forEach(([,c,x,y])=>add('Êm',[c],'Hợp âm chung nốt',`Giữ ${x.map(nm).join(', ')} từ ${A} và ${y.map(nm).join(', ')} sang ${B}, nên chỉ một hai ngón phải đi.`));
  // bass đi liền bậc bằng thế đảo của a
  const q=[...pcs(a)].filter(p=>p!=a.r).map(p=>[p,mod(p-b.r)]).filter(([,d])=>[1,2,10,11].includes(d)&&b.bass==b.r).sort((x,y)=>Math.min(x[1],12-x[1])-Math.min(y[1],12-y[1]));
  if(q.length)add('Êm',[H(a.r,a.sym,q[0][0])],'Đổi nốt bass',`Vẫn là ${A} nhưng bass đứng ở ${nm(q[0][0])}, chỉ còn cách ${nm(b.r)} ${[1,11].includes(q[0][1])?'nửa cung':'một cung'}.`);
  add('Êm',[H(b.r+7,'7sus4')],'Át treo',`Lửng lơ vì không có bậc 3, kéo về ${B} nhẹ hơn hợp âm 7 thường.`);
  const v=H(b.r+7,'7'),lead=notTen(b.r+11,v),sev=notTen(b.r+5,v),dst=nm(b.r+(m?3:4));
  add('Kéo mạnh',[v],'Át phụ',`Hợp âm át của ${B}. ${lead} đi lên ${nm(b.r)}, ${sev} đi xuống ${dst}${m?'':', cả hai chỉ nửa cung'}.`);
  add('Kéo mạnh',[m?H(b.r+2,'m7b5'):H(b.r+2,'m7'),m?H(b.r+7,'7b9'):v],'Cụm ii V',`Chuẩn bị rồi mới căng. Hai gốc nhảy quãng 4 liên tiếp về ${B}.`);
  add('Kéo mạnh',[H(b.r+7,m?'7#9':'7#5')],'Át biến đổi',m?`Thêm #9 nên gắt hơn át phụ thường, hợp với đích là hợp âm thứ.`:`Bậc 5 nâng lên thành ${notTen(b.r+3,H(b.r+7,'7#5'))}, chỉ còn nửa cung là tới bậc 3 của ${B}.`);
  const d=H(b.r-1,'dim7');
  add('Bass trượt',[d],k==2?'Giảm lấp giữa':'Giảm dẫn lên',k==2?`Nằm đúng giữa hai gốc nên bass đi ${nm(a.r)}, ${notTen(b.r-1,d)}, ${nm(b.r)}. Thực chất là át phụ giấu nốt gốc.`:`Gốc thấp hơn ${nm(b.r)} nửa cung rồi trượt lên. Thực chất là át phụ giấu nốt gốc.`);
  const t=H(b.r+1,'7');add('Bass trượt',[t],'Thay tritone',`Chung ${[...pcs(t)].filter(p=>pcs(v).has(p)).map(p=>notTen(p,v)).join(' và ')} với ${ten(v)} nên cùng lực kéo, còn bass tụt nửa cung vào ${nm(b.r)}.`);
  if(b.bass==b.r)add('Bass trượt',[H(b.r-1,b.sym)],'Trượt cùng dáng',`Bấm đúng dáng của ${B} thấp hơn một ngăn rồi đẩy lên. Chỉ nên lướt thật nhanh.`,true);
  if(!m){add('Bất ngờ',[H(b.r+5,'m6')],'iv thứ',`Mượn từ ${nm(b.r)} thứ. ${notTen(b.r+8,H(b.r+5,'m6'))} tụt nửa cung về ${nm(b.r+7)} nghe nghẹn.`);add('Bất ngờ',[H(b.r+5,'m7'),H(b.r+10,'7')],'Về bằng cửa sau',`Cụm iv bVII mượn từ ${nm(b.r)} thứ, về ${B} ấm mà không gắt.`)}
  else{add('Bất ngờ',[H(b.r+1,'maj7')],'bII trưởng',`Màu Phrygian: gốc cao hơn ${nm(b.r)} nửa cung rồi rơi xuống.`);add('Bất ngờ',[H(b.r+8,''),H(b.r+10,'')],'bVI bVII',`Leo hai bậc rồi tới ${B}, kiểu nhạc phim và rock.`)}
  return out}

/* chọn thế bấm sao cho tay đi gần nhất qua cả chuỗi */
function theGan(cs,truot){
  if(truot){const v=G.voicings(cs[2].r,loai(cs[2]),TUN).map(v=>v.s).filter(s=>!s.includes(0)&&Math.min(...s.filter(f=>f>0))>1)[0];if(v)return[theGan([cs[0]])[0],v.map(f=>f<0?f:f-1),v]}
  const pool=cs.map(c=>G.voicings(c.r,loai(c),TUN,c.bass).slice(0,8)),xa=(a,b)=>{let d=0;for(let i=0;i<6;i++)d+=a[i]<0&&b[i]<0?0:a[i]<0||b[i]<0?1.5:Math.min(6,Math.abs(a[i]-b[i]));return d};
  let row=pool[0].map(v=>({c:v.cost*.9,p:[v.s]}));for(let i=1;i<pool.length;i++)row=pool[i].map(v=>{let best=null;for(const r of row){const c=r.c+v.cost*.9+xa(r.p[i-1],v.s)*.5;if(!best||c<best.c)best={c,p:r.p.concat([v.s])}}return best});
  return row.sort((a,b)=>a.c-b.c)[0].p}

// ===== Phong cách =====
// [id, tên, lời dặn, [[tên scale, các bậc, cảm giác]...]]
const PHONG=[
['pop','Pop, rock','Dễ nghe, ít khi sai.',[['Ngũ cung trưởng','1 2 3 5 6','sáng, dễ hát theo'],['Ngũ cung thứ','1 b3 4 5 b7','chắc, hợp rock'],['Trưởng','1 2 3 4 5 6 7','đủ 7 nốt, sáng'],['Thứ tự nhiên','1 2 b3 4 5 b6 b7','đủ 7 nốt, buồn']]],
['blues','Blues','Nốt xanh để lướt hoặc nhéo, ít khi dừng lại.',[['Blues','1 b3 4 b5 5 b7','gắt và bụi'],['Blues trưởng','1 2 b3 3 5 6','vui, lả lướt']]],
['jazz','Jazz','Chạm vào bậc 3 và bậc 7 của từng hợp âm.',[['Dorian','1 2 b3 4 5 6 b7','thứ mà sáng'],['Mixolydian','1 2 3 4 5 6 b7','trên hợp âm 7'],['Lydian','1 2 3 #4 5 6 7','trên hợp âm maj7'],['Thứ giai điệu','1 2 b3 4 5 6 7','trên m6, m(maj7)'],['Altered','1 b2 b3 3 b5 b6 b7','hợp âm át sắp về nhà']]],
['nhat','Nhật Bản','Chừa khoảng lặng, ngân nốt rồi trượt nửa cung.',[['Hirajoshi','1 2 b3 5 b6','đàn koto, vắng và buồn'],['In (Miyako-bushi)','1 b2 4 5 b6','cổ kính, u tịch'],['Iwato','1 b2 4 b5 b7','bất an'],['Yo','1 2 4 5 6','dân ca, trong sáng'],['Ryukyu (Okinawa)','1 3 4 5 7','nắng, vùng biển đảo']],'Cao độ đàn truyền thống có xê dịch chút ít so với phím guitar.'],
['an','Ấn Độ','Giữ nốt gốc ngân bên dưới, luyến từ nốt này sang nốt kia.',[['Bhairav','1 b2 3 4 5 b6 7','trang nghiêm, buổi sớm'],['Kalyan (Yaman)','1 2 3 #4 5 6 7','thanh thoát, buổi tối'],['Kafi','1 2 b3 4 5 6 b7','ấm, trữ tình'],['Bhairavi','1 b2 b3 4 5 b6 b7','da diết'],['Malkauns','1 b3 4 b6 b7','trầm, huyền bí'],['Charukeshi','1 2 3 4 5 b6 b7','nửa vui nửa buồn']],'Raga không chỉ là bộ nốt: còn có lối lên xuống, nốt nhấn và cách luyến riêng, cùng những cao độ nhỏ hơn nửa cung. Ở đây chỉ mượn bộ nốt gần đúng.'],
['aicap','Ai Cập, Ả Rập','Xoay quanh vài nốt liền nhau, luyến nhanh ở chỗ b2 sang 3.',[['Hijaz','1 b2 3 4 5 b6 b7','màu sa mạc quen tai nhất'],['Hijaz Kar','1 b2 3 4 5 b6 7','đậm và kịch tính hơn'],['Nahawand','1 2 b3 4 5 b6 7','buồn, gần với thứ hoà thanh'],['Nikriz','1 2 b3 #4 5 6 b7','chao đảo'],['Kurd','1 b2 b3 4 5 b6 b7','trầm, dịu']],'Nhiều maqam như Rast hay Bayati có nốt nằm giữa hai phím đàn nên guitar thường không bấm được, phải nhéo dây. Ở đây chỉ chọn các maqam bấm gần đúng.'],
['tbn','Tây Ban Nha','Flamenco: rơi về nốt gốc từ nốt ngay trên nó.',[['Phrygian trưởng','1 b2 3 4 5 b6 b7','flamenco'],['Phrygian','1 b2 b3 4 5 b6 b7','tối hơn'],['Thứ hoà thanh','1 2 b3 4 5 b6 7','khi đích là hợp âm thứ']]],
['viet','Việt Nam','Rung và nhấn ở nốt ngân dài.',[['Điệu Bắc','1 2 4 5 6','vui, dân ca'],['Điệu Nam','1 b3 4 5 b7','man mác'],['Điệu Oán','1 3 4 5 6','gần màu cải lương']],'Nhạc ta có nốt non, nốt già mà phím đàn không có. Đây là bản gần đúng.'],
['trung','Trung Hoa','Năm nốt không có nửa cung, chạy rải nghe như đàn tranh.',[['Điệu Cung','1 2 3 5 6','sáng, rộng'],['Điệu Thương','1 2 4 5 b7','khoáng đạt'],['Điệu Vũ','1 b3 4 5 b7','trầm lắng']]],
['dongau','Đông Âu, Digan','Nhấn quãng rộng ở giữa scale.',[['Thứ Hungary','1 2 b3 #4 5 b6 7','kịch tính'],['Dorian Ukraina','1 2 b3 #4 5 6 b7','múa, rộn'],['Trưởng hoà thanh đôi','1 b2 3 4 5 b6 7','rất đậm']]],
].map(([id,name,say,sc,luu])=>({id,name,say,luu,sc:sc.map(([n,d,cam])=>({n,cam,degs:d.split(' ').map(deg)}))}));

const nang=(c,p)=>{const i=mod(p-c.r);return i==3||i==4?2:i==10||i==11?1.4:i==0?1:.8};
// nốt trong scale mà cao hơn nốt hợp âm đúng nửa cung, không thuộc hợp âm: chỉ nên lướt
const luot=(c,set)=>[...set].filter(p=>!pcs(c).has(p)&&pcs(c).has(mod(p-1))&&mod(p-1-c.r)!=10);
function cham(set,r,cs){let x=0;cs.forEach((c,i)=>{const w=i==0||i==cs.length-1?1:.45;for(const p of pcs(c))if(!set.has(p))x+=nang(c,p)*w;x+=luot(c,set).length*.3*w});
  const a=cs[0],b=cs[cs.length-1];x+=r==a.r||r==b.r?0:pcs(a).has(r)&&pcs(b).has(r)?.9:1.6;return x}
/* các scale hợp nhất của một phong cách cho chuỗi hợp âm, mỗi loại scale lấy nốt gốc tốt nhất */
function goiY(ph,cs){return ph.sc.map(s=>{let best=null;for(let r=0;r<12;r++){const set=new Set(s.degs.map(d=>mod(d.pc+r))),c=cham(set,r,cs);if(!best||c<best.c)best={c,r,set,s}}
    return{...best,thieu:cs.map(c=>[...pcs(c)].filter(p=>!best.set.has(p)))}}).sort((a,b)=>a.c-b.c)}
const tenScale=x=>{const t={degs:x.s.degs};return G.rootName(x.r,t)};
const notScale=x=>{const t=tenScale(x);return x.s.degs.map(d=>({pc:mod(d.pc+x.r),d,name:gon(G.spell(t,d))}))};
/* vai của từng nốt khi đang đứng trên hợp âm c: dich là bậc 3 và 7, hop là nốt hợp âm, scale, luot */
function vai(x,c){const l=luot(c,x.set),o=new Map;for(const p of x.set)o.set(p,l.includes(p)?'luot':'scale');for(const p of pcs(c))o.set(p,nang(c,p)>1?'dich':'hop');return o}
/* đường đi ngắn từ nốt của a sang nốt của b */
function duong(a,b){const o=[];for(const p of pcs(a))for(const q of pcs(b)){const d=mod(q-p);if(d==1||d==11)o.push([p,q,d==1?1:-1,nang(b,q)])}return o.sort((x,y)=>y[3]-x[3]).slice(0,3)}

/* ===== Câu solo =====
   Mỗi hợp âm một ô, đầu ô rơi vào bậc 3 hoặc nốt hợp âm gần nhất, ở giữa đi trong scale */
function cau(x,cs,seed){
  let z=seed*7919+x.r*131+cs.length*17+1;const rnd=()=>(z=(z*16807)%2147483647)/2147483647;
  // vùng bấm: năm ngăn quanh nốt gốc, mọi nốt của scale và của các hợp âm
  const all=new Set(x.set);cs.forEach(c=>pcs(c).forEach(p=>all.add(p)));
  let w=mod(x.r-STD[0])-1;if(w<2)w+=w<0?8:3;if(w>9)w-=5;const l=[];for(let s=1;s<6;s++)for(let f=w;f<w+5;f++){const m=STD[s]+f;if(all.has(mod(m))&&!l.some(q=>q.m==m))l.push({s,f,m})}
  l.sort((p,q)=>p.m-q.m);const n=l.length,inS=i=>x.set.has(mod(l[i].m)),hit=(c,cur)=>{let b=-1,bc=99;for(let i=2;i<n;i++){const p=mod(l[i].m);if(!pcs(c).has(p))continue;const co=Math.abs(i-cur)*.5-nang(c,p)*1.2+(inS(i)?0:1)+rnd()*1.2+(i==cur?1:0);if(co<bc){bc=co;b=i}}return b};
  const NHIP=['x.xxx.xx','x.x.xxx.','x..xx.xx','xxx.x.x.','x.xx.xx.'],out=[];let cur=hit(cs[0],Math.floor(n*.55));
  cs.forEach((c,bar)=>{const last=bar==cs.length-1;if(last){out.push({bar,k:0,...l[cur]});const t=hit(c,cur),e=[...Array(n).keys()].filter(i=>pcs(c).has(mod(l[i].m))&&inS(i)).sort((a,b)=>Math.abs(a-cur)-Math.abs(b-cur)).filter(i=>i!=cur)[0];if(t>=0&&e!=null){out.push({bar,k:2,...l[e]},{bar,k:4,...l[cur]})}return}
    const to=hit(cs[bar+1],cur),ks=[...NHIP[Math.floor(rnd()*NHIP.length)]].map((q,i)=>q=='x'?i:-1).filter(i=>i>=0);let at=cur;
    ks.forEach((k,j)=>{if(j){const con=ks.length-j;let best=null;for(const st of[-3,-2,-1,1,2,3]){const i=at+st;if(i<0||i>=n||Math.abs(to-i)>con*2)continue;const p=mod(l[i].m),v=(inS(i)?0:pcs(c).has(p)?1:6)+(Math.abs(st)==1?0:Math.abs(st)==2?.8:1.5)+(k%4==0&&!pcs(c).has(p)?1.5:0)+(con==1&&i==to?2:0)+rnd()*1.8;if(!best||v<best.v)best={v,i}}at=best?best.i:at+Math.sign(to-at||1)}
      at=Math.max(0,Math.min(n-1,at));out.push({bar,k,...l[at]})});cur=to});
  return out}
const api={LOAI,PHONG,H,pcs,ten,goc,notTen,chen,theGan,goiY,tenScale,notScale,vai,luot,duong,cau,loai};
if(node)module.exports=api;else window.Noi=api;
})();
