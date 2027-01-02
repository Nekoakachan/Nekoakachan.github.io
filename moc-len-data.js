// Dữ liệu khu Len: mũi, chart, mẫu. Muốn thêm mẫu thì thêm vào LEN.mau ở cuối file.
// Ký hiệu vòng: X đơn, T nửa kép, F kép đơn, E kép đôi, V tăng, A giảm, K bỏ mũi, [5F] móc cả cụm vào một chân, (...)*6 lặp 6 lần.
(()=>{
const LEN=globalThis.LEN={};
const H=LEN.H={B:0,S:0,K:0,X:9,T:14,F:20,E:27};

/* ---------- đọc ký hiệu ---------- */
// Trả về danh sách thao tác {t loại mũi, use số chân dùng, make số mũi tạo ra}
LEN.doc=s=>{let i=0;const ws=()=>{while(s[i]===' ')i++};
  const so=()=>{let n='';while(/\d/.test(s[i]||''))n+=s[i++];return n?+n:0};
  const day=()=>{const r=[];for(;;){ws();r.push(...muc());ws();if(s[i]===','){i++;continue}return r}};
  const lap=(a,n)=>Array.from({length:n},()=>a).flat();
  const muc=()=>{const n=so();ws();
    if(s[i]==='('){i++;const r=day();i++;ws();let k=1;if(s[i]==='*'){i++;ws();k=so()}return lap(r,k)}
    if(s[i]==='['){i++;const r=day();i++;return lap([{t:r[0].t,use:1,make:r.length,cum:1}],n||1)}
    let c='';while(/[A-Z]/.test(s[i]||''))c+=s[i++];
    const loai=/^[TFE]/.test(c)?c[0]:'X',d=c.replace(/^[TFEX]/,'');
    const o=c==='K'?{t:'K',use:1,make:0}:c==='B'?{t:'B',use:0,make:1}:c==='S'?{t:'S',use:1,make:0}:
      d===''?{t:loai,use:1,make:1}:d==='V'?{t:loai,use:1,make:2}:d==='W'?{t:loai,use:1,make:3}:d==='A'?{t:loai,use:2,make:1}:d==='M'?{t:loai,use:3,make:1}:null;
    if(!o)throw Error('Ký hiệu lạ: '+c+' trong '+s);return lap([o],n||1)};
  const r=day();if(i<s.length)throw Error('Thừa ký tự: '+s);return r};
LEN.dem=s=>LEN.doc(s).reduce((a,o)=>[a[0]+o.use,a[1]+o.make],[0,0]);
// Diễn giải ký hiệu thành câu
const TEN={X:'mũi đơn',T:'mũi nửa kép',F:'mũi kép đơn',E:'mũi kép đôi',V:'mũi tăng',A:'mũi giảm',W:'lần tăng 3 (3 mũi đơn chung chân)',FV:'lần tăng kép (2 mũi kép đơn chung chân)',TV:'lần tăng nửa kép',S:'mũi trượt',B:'mũi bính',K:'mũi bỏ qua'};
LEN.noi=s=>{const cau=x=>x.split(/,(?![^[]*\])/).map(t=>{t=t.trim();let m;
    if(m=t.match(/^(\d*)\[(\d+)([TFE])\]$/))return `${m[2]} ${TEN[m[3]]} vào cùng một chân`;
    m=t.match(/^(\d*)([A-Z]+)$/);return m?(m[2]==='K'?`bỏ ${m[1]||1} mũi`:`${m[1]||1} ${TEN[m[2]]}`):t}).join(', ');
  const m=s.match(/^\((.+)\)\*(\d+)$/);if(m)return `Móc ${cau(m[1])}. Lặp lại cụm này ${m[2]} lần.`;
  return /\(/.test(s)?'':`Móc ${cau(s)}.`};

/* ---------- hình học chart phẳng ---------- */
// Mũi: {t,x,y gốc, X,Y đầu, k:1 nếu là cột 3 bính mở vòng}
const P=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r],D=Math.PI/180,TOP=-Math.PI/2;
const vong0=(n,t,r=8)=>Array.from({length:n},(_,i)=>{const a=TOP-i/n*2*Math.PI,[x,y]=P(a,r),[X,Y]=P(a,r+H[t]);return{t,x,y,X,Y,a,r:r+H[t]}});
const vong=(truoc,s,xoay=0)=>{const ops=LEN.doc(s),n=ops.reduce((a,o)=>a+o.make,0),r=[];let p=0,k=0;
  for(const o of ops){const q=truoc[(p+(o.use>1?.5:0))|0];for(let j=0;j<o.make;j++){
    const a=TOP+xoay-k++/n*2*Math.PI,phong=o.cum?(1-((j-(o.make-1)/2)/((o.make-1)/2))**2)*6-3:0,R=q.r+H[o.t]+phong,[x,y]=P(q.a,q.r+1),[X,Y]=P(a,R);r.push({t:o.t,x,y,X,Y,a,r:R})}p+=o.use}
  return r};
const mo=(v,kieu)=>{v[0]={...v[0],k:3,t:v[0].t};const c=v[0];v.push({t:'S',x:c.X+3.500,y:c.Y-1,X:c.X+3.500,Y:c.Y-1,phu:1});return v};
const bo=v=>v.filter(s=>!s.phu);
const B=(x,y,g)=>({t:'B',x,y,X:x,Y:y,g});

// Tròn nhiều vòng theo ký hiệu
const tron=(t,ds,dong)=>{const kq=[];let v=vong0(LEN.dem(ds[0])[1],t);kq.push(v);for(const s of ds.slice(1))kq.push(v=vong(v,s));return dong?kq.map(a=>mo([...a])):kq};
// Vuông đặc mũi kép đơn
const vuongDac=n=>{const A=i=>7+20*i,off=(r,i)=>(i-(4*r-2)/2)*(2*A(r)/(4*r+.4)),kq=[];
  for(let r=1;r<=n;r++){const v=[],N=4*r-1;for(let c=0;c<4;c++){const q=-90*c*D,xo=(x,y)=>[x*Math.cos(q)-y*Math.sin(q),x*Math.sin(q)+y*Math.cos(q)];
    for(let i=0;i<N;i++){const o=-off(r,i);let bx,by;if(r===1){bx=o*.35;by=-7}else if(i<2||i>=N-2){bx=(i<2?1:-1)*(A(r-1)+1);by=-A(r-1)-1}else{bx=-off(r-1,i-2);by=-A(r-1)-1}
      const [x,y]=xo(bx,by),[X,Y]=xo(o,-A(r));v.push({t:'F',x,y,X,Y})}
    for(const e of[0,1]){const [x,y]=xo(-A(r)-(e?4:-1),-A(r)-(e?-1:4));v.push(B(x,y,q/D-45))}}
  kq.push(mo(v))}return kq};
// Ô granny k cạnh, mỗi cụm m mũi
const granny=(k,n,m)=>{const h=21,A=i=>9+h*i,kq=[],al=Math.PI/k,sp=r=>2*A(r)*Math.tan(al)/(r+.28);
  for(let r=1;r<=n;r++){const v=[];for(let c=0;c<k;c++){const q=-2*al*c,xo=(x,y)=>[x*Math.cos(q)-y*Math.sin(q),x*Math.sin(q)+y*Math.cos(q)];
    for(let j=0;j<r;j++){const o=-(j-(r-1)/2)*sp(r);for(let i=0;i<m;i++){const f=-(i-(m-1)/2),[x,y]=xo((r===1?0:o*sp(r-1)*(r)/(sp(r)*r))+f*3,r===1?-7:-A(r-1)+1),[X,Y]=xo(o+f*8.500,-A(r));v.push({t:'F',x,y,X,Y})}
      if(j<r-1){const [x,y]=xo(o-sp(r)/2,-A(r)+2);v.push(B(x,y,q/D))}}
    const R=A(r)/Math.cos(al),an=TOP+q-al;for(const e of(k===4?[-1,1]:[-1,1])){const [x,y]=P(an+e*6/R,R-(k===4?5:1));v.push(B(x,y,an/D+90))}}
  kq.push(mo(v))}return kq};
// Hoa 5 cánh
const hoa=()=>{const a=vong0(10,'X'),b=[],c=[];for(let p=0;p<5;p++){const g=TOP-(p*72)*D,u=g-36*D;const [sx,sy]=P(g,21);b.push({t:'S',x:sx,y:sy,X:sx,Y:sy});
    for(const e of[18,0,-18]){const [x,y]=P(u+e*D,e?27:30);b.push(B(x,y,(u+e*D)/D+90))}
    ['X','T','F','F','F','T','X'].forEach((t,i)=>{const e=3-i,[x,y]=P(u+e*5*D,32),[X,Y]=P(u+e*9.600*D,[41,51,59,62,59,51,41][i]);c.push({t,x,y,X,Y})})}
  return[a,b,c]};
// Trái tim
const tim=()=>{const L=[['E',-15,-33],['E',-28,-38],['E',-40,-31],['F',-44,-17],['F',-39,-3],['F',-29,9]],a=[],kq=[a];
  const cot=(s)=>[0,1,2].map(i=>B(s*(3+i*2.500),-12-i*8,s*18+90));
  a.push(...cot(-1));L.forEach(([t,X,Y])=>a.push({t,x:X*.16,y:Y*.16,X,Y}));a.push(B(-16,20,40));a.push({t:'E',x:0,y:7,X:0,Y:33});a.push(B(16,20,-40));
  [...L].reverse().forEach(([t,X,Y])=>a.push({t,x:-X*.16,y:Y*.16,X:-X,Y}));a.push(...cot(1).reverse());
  // 27 mũi đơn rải đều theo mép tim
  const m=[[0,-14],[-15,-33],[-28,-38],[-40,-31],[-44,-17],[-39,-3],[-29,9],[0,34]],mep=[...m,...m.slice(0,-1).reverse().map(([x,y])=>[-x,y])],b=[],dai=mep.slice(1).map((p,i)=>Math.hypot(p[0]-mep[i][0],p[1]-mep[i][1])),tong=dai.reduce((a,x)=>a+x,0);
  const o=s=>{let i=0;s=Math.max(0,Math.min(tong,s));while(i<dai.length-1&&s>dai[i])s-=dai[i++];const k=s/dai[i];return[0,1].map(t=>mep[i][t]*(1-k)+mep[i+1][t]*k)};
  for(let i=0;i<27;i++){const s=(i+.5)*tong/27,[x,y]=o(s),[p,q]=o(s-7),[u,w]=o(s+7),l=Math.hypot(u-p,w-q)||1;b.push({t:'X',x,y,X:x-(w-q)/l*-9*-1,Y:y+(u-p)/l*-9*-1})}
  b.push({t:'S',x:0,y:-20,X:0,Y:-20,phu:1});kq.push(b);kq.nen='M0-14L-15-33-28-38-40-31-44-17-39-3-29 9 0 34 29 9 39-3 44-17 40-31 28-38 15-33Z';return kq};
// Chiếc lá
const la=()=>{const c=[],b=[],s=['X','T','F','F','E','F','F','T'],w=12,x0=-48;for(let i=0;i<10;i++)c.push(B(x0+i*w-6,0,0));
  const X=i=>x0+(7-i)*w+6;s.forEach((t,i)=>b.push({t,x:X(i),y:-3,X:X(i),Y:-3-H[t]}));
  [[-10,-7],[-15,0],[-10,7]].forEach(([dx,dy])=>b.push({t:'X',x:x0-7,y:dy*.3,X:x0-7+dx*.85,Y:dy}));
  [...s].reverse().forEach((t,i)=>{const x=x0+i*w+6;b.push({t,x,y:3,X:x,Y:3+H[t]})});b.push({t:'S',x:54,y:0,X:54,Y:0});return[c,b]};
// Hàng qua lại
const hang=(k,ds)=>{const w=11,N=6*k+1,nen=Array.from({length:N},(_,i)=>B(i*w,0,0));const kq=[nen];let tr=nen.map(s=>({X:s.x,Y:-3}));
  ds.forEach((s,r)=>{const ops=LEN.doc(s),v=[];let p=0,q=0;const lat=r%2===0;for(const o of ops){for(let j=0;j<o.make;j++){const i=lat?N-1-q:q,b=tr[lat?N-1-p:p];q++;
      let f=0;if(o.cum&&o.make===5)f=(1-((j-2)/2)**2)*5-5;if(o.cum&&o.make===3)f=-(p?2-j:j)*2.500;v.push({t:o.t,x:b.X,y:b.Y,X:i*w,Y:b.Y-H[o.t]-f})}p+=o.use}
    kq.push(v);tr=[...v].sort((a,b)=>a.X-b.X)});return kq};

/* ---------- hình cho kiểu xem ký hiệu ---------- */
// Chart in thường để hàng này cách hàng kia và các mũi chung chân xoè như nan quạt. Thứ tự mũi giống hệt bản len ở trên.
const xoayDiem=q=>(x,y)=>[x*Math.cos(q)-y*Math.sin(q),x*Math.sin(q)+y*Math.cos(q)];
const dongVong=(v,ra)=>{const c=v[0],L=Math.hypot(c.X-c.x,c.Y-c.y);v[0]={...c,k:3};v.push({t:'S',x:c.X+(c.X-c.x)/L*ra,y:c.Y+(c.Y-c.y)/L*ra,phu:1});return v};
const kyGranny=(n,m)=>{const A=r=>6+30*r;return Array.from({length:n},(_,i)=>{const r=i+1,v=[];
  for(let c=0;c<4;c++){const q=-Math.PI/2*c,xo=xoayDiem(q);for(let j=0;j<r;j++){const o=((r-1)/2-j)*60;
      for(let p=0;p<m;p++){const f=(m-1)/2-p,[x,y]=r===1?xo(f*4,-11):xo(o+f*4,-A(r-1)-7),[X,Y]=xo(o+f*14,-A(r));v.push({t:'F',x,y,X,Y})}
      if(j<r-1){const [x,y]=xo(o-30,-A(r)+1);v.push(B(x,y,q/D))}}
    for(const [a,b,g] of[[-A(r)+10,-A(r)+2,-25],[-A(r)+2,-A(r)+10,-65]]){const [x,y]=xo(a,b);v.push(B(x,y,q/D+g))}}
  return dongVong(v,5.5)})};
const kyTron=ds=>{let tr=null;return ds.map((s,i)=>{const ops=LEN.doc(s),n=ops.reduce((a,o)=>a+o.make,0),r0=i?5+33*i+6:11,r1=5+33*(i+1),v=[];let p=0,k=0;
  for(const o of ops){const q=tr?tr[p]:null;for(let j=0;j<o.make;j++){const a=-k++/n*2*Math.PI;v.push({a,g:q?q.a+(o.make>1?(.5-j)*.03:0):a})}p+=o.use}
  const lech=v.reduce((a,s)=>a+s.g-s.a,0)/n,w=v.map(s=>{const a=s.a+lech,[x,y]=P(TOP+s.g,r0),[X,Y]=P(TOP+a,r1);return{t:'F',x,y,X,Y,a}});tr=w.slice();return dongVong(w,5.5)})};
const kyTim=()=>{const Z=1.45,L=[['E',-33,-51],['E',-51,-39],['E',-59,-19],['F',-55,3],['F',-45,21],['F',-31,36]],cot=s=>[[-3.500,-13],[-6.500,-21],[-9.500,-29]].map(([x,y])=>B(x*-s*Z,y*Z,-s*70)),
  cm=([t,X,Y],s)=>{const l=Math.hypot(X,Y);return{t,x:X/l*12*-s,y:Y/l*12,X:X*-s*Z,Y:Y*Z}},a=[...cot(-1),...L.map(l=>cm(l,-1)),B(-15*Z,46*Z,40),{t:'E',x:0,y:12,X:0,Y:62*Z},B(15*Z,46*Z,-40),...[...L].reverse().map(l=>cm(l,1)),...cot(1).reverse(),{t:'S',x:0,y:-13,phu:1}];
  const nua=[[-5,-38],[-14,-48],[-26,-61],[-39,-61],[-52,-54],[-62,-45],[-70,-30],[-72,-16],[-68,4],[-57,25],[-42,43],[-28,57]],X=([x,y])=>({t:'X',x:x*Z,y:y*Z});
  return[a,[...nua.map(X),...[[-13,69],[0,75],[13,69]].map(X),...[...nua].reverse().map(([x,y])=>X([-x,y])),{t:'S',x:0,y:-28*Z,phu:1}]]};
const KY={granny:kyGranny(4,3),tim:kyTim(),'tron-kep':kyTron(['12F','12FV','(1F, FV)*12','(2F, FV)*12'])};

/* ---------- các chart ---------- */
const VS1='1X, (2K, [5F], 2K, 1X)*3',VS2='[3F], (2K, 1X, 2K, [5F])*2, 2K, 1X, 2K, [3F]';
LEN.chart=[
{id:'tron-don',ten:'Hình tròn mũi đơn',dung:'Nền của thú bông, đế túi, lót ly',mr:1,v:tron('X',['6X','6V','(1X, V)*6','(2X, V)*6','(3X, V)*6','(4X, V)*6']),
 ds:['6X','6V','(1X, V)*6','(2X, V)*6','(3X, V)*6','(4X, V)*6'],meo:'Mỗi vòng cộng thêm đúng 6 mũi. Móc xoắn ốc, không khép vòng, nên kẹp một cái đánh dấu ở mũi đầu mỗi vòng.'},
{id:'tron-kep',ten:'Hình tròn mũi kép',dung:'Lót ly, mũ, thảm tròn',mr:1,v:tron('F',['12F','12FV','(1F, FV)*12','(2F, FV)*12'],1),
 ds:['12F','12FV','(1F, FV)*12','(2F, FV)*12'],meo:'Mỗi vòng cộng thêm 12 mũi. 3 bính mở vòng được tính là mũi kép đầu tiên, cuối vòng khép bằng mũi trượt vào bính thứ ba.'},
{id:'granny',ten:'Ô vuông granny',dung:'Ghép chăn, túi, áo',mr:1,v:granny(4,4,3),loi:[
 '3B (tính là 1F), 2F, 2B, *(3F, 2B)* 3 lần, khép vòng bằng mũi trượt.','Ở mỗi góc 2B: (3F, 2B, 3F). Giữa hai góc: 1B.','Mỗi góc: (3F, 2B, 3F). Mỗi khe 1B ở cạnh: 3F. Giữa các cụm: 1B.','Giống vòng 3, mỗi cạnh nhiều hơn một cụm 3F.'],so:[12,24,36,48],meo:'Muốn to hơn thì cứ lặp lại vòng 3. Mỗi vòng, mỗi cạnh thêm một cụm 3F.'},
{id:'luc-giac',ten:'Lục giác granny',dung:'Ghép áo khoác, chăn tổ ong',mr:1,v:granny(6,4,2),loi:[
 '3B (tính là 1F), 1F, 2B, *(2F, 2B)* 5 lần, khép vòng.','Ở mỗi góc 2B: (2F, 2B, 2F). Giữa hai góc: 1B.','Mỗi góc: (2F, 2B, 2F). Mỗi khe 1B ở cạnh: 2F. Giữa các cụm: 1B.','Giống vòng 3, mỗi cạnh nhiều hơn một cụm 2F.'],so:[12,24,36,48],meo:'Nếu miếng bị vênh thì bỏ bớt 1B giữa các cụm ở cạnh.'},
{id:'vuong-dac',ten:'Hình vuông đặc',dung:'Lót nồi, túi, gối',mr:1,v:vuongDac(4),loi:[
 '3B (tính là 1F), 2F, 2B, *(3F, 2B)* 3 lần, khép vòng.','1F trên mỗi F. Mỗi góc 2B: (2F, 2B, 2F).','Giống vòng 2.','Giống vòng 2.'],so:[12,28,44,60],meo:'Mỗi vòng cộng thêm 16 mũi kép, tức là mỗi cạnh thêm 4.'},
{id:'hoa',ten:'Hoa năm cánh',dung:'Cài tóc, đính túi, móc khoá',mr:1,v:hoa(),loi:['10X vào vòng tròn ma thuật, khép vòng.','*(3B, bỏ 1 mũi, 1S vào mũi kế)* 5 lần, được 5 quai.','Vào mỗi quai 3B: (1X, 1T, 3F, 1T, 1X). Hết 5 quai thì khép vòng.'],so:[10,0,35],meo:'Đổi màu ở vòng 3 để nhuỵ và cánh tách nhau.'},
{id:'tim',ten:'Trái tim',dung:'Móc khoá, đính thiệp, trang trí quà',mr:1,v:tim(),loi:['Tất cả vào một vòng tròn ma thuật: 3B, 3E, 3F, 1B, 1E, 1B, 3F, 3E, 3B, 1S. Rút chặt.','Viền X: 2X trên cột 3B, tăng ở cả 3E, 1X mỗi F, 1X vào 1B, 3X vào E ở mũi nhọn, rồi móc đối xứng bên kia.'],so:[13,27],meo:'Mũi kép đôi ở giữa tạo mũi nhọn, hai bên 1B giúp mũi nhọn bẻ góc rõ.'},
{id:'la',ten:'Chiếc lá',dung:'Đi kèm hoa, dâu, đánh dấu sách',v:la(),loi:['Lên 10B.','Từ bính thứ 2 tính từ kim: X, T, F, F, E, F, F, T, rồi 3X vào bính cuối. Xoay sang cạnh kia: T, F, F, E, F, F, T, X. Khép bằng mũi trượt.'],so:[10,19],meo:'Móc cả hai cạnh của dây bính. Mũi cao dần rồi thấp dần sẽ tự thành hình lá.'},
{id:'vo-so',ten:'Vỏ sò',dung:'Khăn, viền chăn, viền áo',ngang:1,v:hang(3,['19X',VS1,VS2,VS1,VS2]),ds:[null,'19X',VS1,VS2,VS1,VS2],loi:['Lên 20B (bội số của 6, cộng 2).'],meo:'Mỗi vỏ sò gồm 5 mũi kép chung một chân, được ghim xuống bằng 1 mũi đơn. Vòng sau vỏ sò mọc lên từ mũi đơn của vòng trước.'}
];
for(const c of LEN.chart){if(KY[c.id]){KY[c.id].forEach((v,i)=>{if(bo(v).length!==bo(c.v[i]).length)throw Error('Ký hiệu lệch số mũi: '+c.id+' vòng '+(i+1))});c.v.ky=KY[c.id]}c.so=c.so||c.ds.map((s,i)=>s?LEN.dem(s)[1]:20);c.loi=c.v.map((_,i)=>c.ds&&c.ds[i]?c.ds[i]:c.loi[i])}

/* chart ô màu: mỗi ô là một mũi đơn */
LEN.mauO={n:['nền','#fff3dc'],c:['cam','#f0913a'],t:['trắng','#ffffff'],d:['đen','#1a2325'],h:['hồng','#f08aa5'],o:['đỏ','#cf4a2c'],x:['xanh lá','#4f9d4a'],v:['vàng','#f2b01e']};
LEN.pixel=[
{id:'o-meo',ten:'Mặt mèo',luoi:['nnnnnnnnnnnnnnnn','ncnnnnnnnnnnnncn','nccnnnnnnnnnnccn','nchcccccccccchcn','nccccccddccccccn','nccccccccccccccn','nccccccccccccccn','ncccdccccccdcccn','ncccdccccccdcccn','ncccccthhtcccccn','nchcttttttttchcn','ncccttdttdttcccn','nncctttddtttccnn','nnnccccccccccnnn','nnnnnnnnnnnnnnnn']},
{id:'o-tim',ten:'Tim có ánh sáng',luoi:['nnnnnnnnnnnnn','nnooonnnooonn','nooooonooooon','nohhoooooooon','nohooooooooon','nooooooooooon','nnooooooooonn','nnnooooooonnn','nnnnooooonnnn','nnnnnooonnnnn','nnnnnnonnnnnn','nnnnnnnnnnnnn']},
{id:'o-tulip',ten:'Hoa tulip',luoi:['nnnnnnnnnnn','nnonnonnonn','nnoononoonn','nnohooooonn','nnohooooonn','nnooooooonn','nnnooooonnn','nnnnnxnnnnn','nxnnnxnnnxn','nxxnnxnnxxn','nnxxnxnxxnn','nnnxxxxxnnn','nnnnnxnnnnn','nnnnnnnnnnn']}
];

/* ---------- mẫu ---------- */
const lap=(a,b,s)=>({a,b,s}),C={berry:'#cf4a2c',vang:'#f2b01e',teal:'#1f8a8a',kem:'#fff0d2',cam:'#f0913a',la:'#4f9d4a',lam:'#5b8fd6',tim:'#9b7bd0',hong:'#eb8a5e'};LEN.C=C;
LEN.mau=[
{id:'tim',ten:'Trái tim nhỏ',cap:'Dễ',gio:'15 phút',co:'khoảng 4 cm',chart:'tim',mau:[C.berry,C.hong],
 can:['Len cotton cỡ 3 (DK), khoảng 3 g','Kim móc 3,5 mm','Kim khâu len, kéo'],mui:['mr','B','E','F','X','S'],
 b:[{g:'Thân tim',r:0,ten:'Vòng 1',s:'3B, 3E, 3F, 1B, 1E, 1B, 3F, 3E, 3B, 1S',n:13,k:'Tạo vòng tròn ma thuật rồi móc hết dãy này vào trong vòng. 3B đầu đưa len lên đỉnh, mũi trượt cuối kéo nó xuống lại giữa tim.'},
    {r:0,ten:'Rút vòng',k:'Kéo đầu len ngắn cho lỗ giữa khép kín. Trái tim hiện ra ngay. Nếu hai thùy lệch nhau thì nắn bằng tay.'},
    {g:'Viền',r:1,ten:'Vòng 2',s:'2X, 3V, 4X, 3X vào mũi nhọn, 4X, 3V, 2X, 1S',n:27,k:'2X trên cột 3 bính, tăng ở cả 3 mũi kép đôi, 3X trên 3 mũi kép đơn và 1X vào bính. Ở mũi nhọn móc 3X vào cùng một chân, rồi làm ngược lại cho bên kia.'},
    {ten:'Giấu đầu len',k:'Cắt len chừa 10 cm, kéo qua vòng cuối. Luồn đầu len vào mặt sau 4 đến 5 mũi, quay ngược lại 2 mũi rồi cắt sát.'},
    {xong:1,ten:'Thành phẩm',k:'Xỏ khoen làm móc khoá, hoặc đính lên thiệp. Nếu mép cong, đắp khăn ẩm lên 10 phút cho phẳng.'}]},
{id:'lot-ly',ten:'Lót ly viền vỏ sò',cap:'Dễ',gio:'45 phút',co:'khoảng 13 cm',mau:[C.vang,C.berry,C.teal,C.kem,C.berry],
 can:['Len cotton cỡ 4 (worsted), khoảng 20 g','Kim móc 5 mm','Kim khâu len, kéo'],mui:['mr','B','F','FV','S','vo-so'],
 v:tron('F',['12F','12FV','(1F, FV)*12','(2F, FV)*12','(1X, 2K, [5F], 2K)*8'],1),
 b:[{g:'Mặt tròn',r:0,ten:'Vòng 1',s:'12F',n:12,mr:1,k:'3B đầu tính là 1F, móc thêm 11F vào vòng tròn ma thuật. Rút chặt, khép bằng mũi trượt vào bính thứ ba.'},
    {r:1,ten:'Vòng 2',s:'12FV',n:24,k:'3B, 1F vào cùng chân, rồi 2F vào mỗi mũi cho đến hết vòng. Khép vòng.'},
    {r:2,ten:'Vòng 3',s:'(1F, FV)*12',n:36},{r:3,ten:'Vòng 4',s:'(2F, FV)*12',n:48,k:'Móc 2 mũi kép đơn rồi tăng kép 1 lần, lặp 12 lần. Trải ra bàn: miếng phải nằm phẳng. Mép dợn sóng là thừa mũi, mép cong lên là thiếu mũi.'},
    {g:'Viền',r:4,ten:'Vòng 5',s:'(1X, 2K, [5F], 2K)*8',n:48,k:'1B, 1X, bỏ 2 mũi, 5F vào cùng một chân, bỏ 2 mũi. Lặp 8 lần thành 8 vỏ sò, khép vào mũi đơn đầu.'},
    {ten:'Giấu đầu len',k:'Luồn các đầu len vào mặt sau, đi theo mũi cùng màu để không lộ.'},
    {xong:1,ten:'Thành phẩm',k:'Chỉnh 8 vỏ sò cho đều, ghim lên khăn, phun ẩm và để khô.'}]},
{id:'hoa',ten:'Hoa năm cánh và lá',cap:'Dễ',gio:'25 phút',co:'khoảng 5 cm',chart:'hoa',mau:[C.vang,C.kem,C.hong],phu:'la',
 can:['Len cotton cỡ 3: vàng, cam đất, xanh, mỗi màu khoảng 3 g','Kim móc 3 mm','Kẹp tóc hoặc ghim cài nếu muốn'],mui:['mr','X','B','S','T','F','E'],
 b:[{g:'Bông hoa',r:0,ten:'Vòng 1',s:'10X',n:10,mr:1,k:'Len vàng. 10X vào vòng tròn ma thuật, rút chặt, khép bằng mũi trượt.'},
    {r:1,ten:'Vòng 2',s:'(3B, 1K, 1S)*5',tuDo:1,k:'3 bính, bỏ 1 mũi, trượt vào mũi kế. Làm 5 lần được 5 quai nhỏ.'},
    {r:2,ten:'Vòng 3',s:'(1X, 1T, 3F, 1T, 1X)*5',n:35,tuDo:1,k:'Đổi sang len cam đất. Cả cụm 7 mũi móc vào một quai 3 bính. Mỗi quai thành một cánh.'},
    {g:'Chiếc lá',la:0,ten:'Dây bính',s:'10B',n:10,tuDo:1,k:'Len xanh, lên 10 mũi bính, đừng siết chặt vì sẽ móc cả hai cạnh.'},
    {la:1,ten:'Vòng quanh',s:'X, T, 2F, E, 2F, T, 3X, T, 2F, E, 2F, T, X',n:19,tuDo:1,k:'Bắt đầu từ bính thứ 2 tính từ kim. Đến bính cuối móc 3X để quay đầu, rồi móc tiếp cạnh bên kia. Khép bằng mũi trượt.'},
    {g:'Ráp',ten:'Đính lá',k:'Đặt lá sau hoa, khâu 3 đến 4 mũi ở gốc lá. Giấu hết đầu len.'},
    {xong:1,ten:'Thành phẩm',k:'Khâu lên kẹp tóc, túi vải hoặc mũ. Làm ba bông khác màu xếp cạnh nhau rất xinh.'}]},
{id:'granny',ten:'Ô granny cổ điển',cap:'Dễ',gio:'40 phút',co:'khoảng 10 cm một ô',chart:'granny',mau:[C.vang,C.berry,C.teal,C.kem],
 can:['Len cỡ 4 (worsted), bốn màu, khoảng 15 g một ô','Kim móc 5 mm','Kim khâu len, kéo'],mui:['mr','B','F','S'],
 b:[{g:'Ô vuông',r:0,ten:'Vòng 1',s:'(3F, 2B)*4',n:12,mr:1,tuDo:1,k:'3B đầu tính là 1F. Móc 4 cụm 3F vào vòng ma thuật, giữa các cụm là 2B. Hai bính này chính là góc.'},
    {r:1,ten:'Vòng 2',s:'(3F, 2B, 3F, 1B)*4',n:24,tuDo:1,k:'Đổi màu. Móc (3F, 2B, 3F) vào mỗi góc, rồi 1B để sang góc kế.'},
    {r:2,ten:'Vòng 3',s:'(3F, 2B, 3F, 1B, 3F, 1B)*4',n:36,tuDo:1,k:'Góc vẫn là (3F, 2B, 3F). Khe 1B giữa cạnh móc 3F.'},
    {r:3,ten:'Vòng 4',s:'(3F, 2B, 3F, 1B, 3F, 1B, 3F, 1B)*4',n:48,tuDo:1,k:'Thêm một cụm ở mỗi cạnh. Muốn ô lớn hơn cứ tiếp tục như vậy.'},
    {ten:'Giấu đầu len',k:'Mỗi lần đổi màu để lại hai đầu len. Giấu ngay sau mỗi vòng thì cuối cùng đỡ ngán.'},
    {xong:1,ten:'Thành phẩm',k:'Một ô làm lót ly. Móc 4 ô ghép lại được vỏ gối nhỏ, khoảng 35 đến 40 ô ghép thành chăn em bé. Ghép bằng mũi trượt qua chân sau cho đường nối phẳng.'}]},
{id:'khan',ten:'Khăn vỏ sò',cap:'Vừa',gio:'8 đến 12 giờ',co:'khoảng 20 × 150 cm',chart:'vo-so',mau:[C.teal,C.teal,C.kem,C.teal,C.kem,C.teal],
 can:['Len mềm cỡ 4 (worsted), khoảng 200 g','Kim móc 5,5 mm','Thước dây, kim khâu len'],mui:['B','X','F','vo-so'],
 b:[{g:'Gấu khăn',r:0,ten:'Dây bính',s:'26B',n:26,tuDo:1,k:'Khăn thật lên 26B, cho 4 vỏ sò. Hình bên vẽ bản 3 vỏ sò cho dễ nhìn. Muốn rộng hơn thì cộng thêm từng 6 bính.'},
    {r:1,ten:'Hàng 1',s:'25X',n:25,k:'Móc từ bính thứ 2 tính từ kim, mỗi bính 1 mũi đơn. Quay mặt.'},
    {g:'Thân khăn',r:2,ten:'Hàng 2',s:'1X, (2K, [5F], 2K, 1X)*4',n:25,k:'1B, 1X vào mũi đầu. Bỏ 2 mũi, 5F vào cùng một chân, bỏ 2 mũi, 1X. Làm 4 lần. Quay mặt.'},
    {r:3,ten:'Hàng 3',s:'[3F], (2K, 1X, 2K, [5F])*3, 2K, 1X, 2K, [3F]',n:25,k:'3B tính là 1F, thêm 2F vào cùng chân thành nửa vỏ sò. Ghim 1X vào mũi giữa của vỏ sò dưới, 5F vào mũi đơn kế. Cuối hàng là nửa vỏ sò 3F.'},
    {r:5,ten:'Lặp lại',k:'Lặp hàng 2 và hàng 3 cho đến khi khăn dài khoảng 150 cm, kết thúc ở hàng 2. Cứ 10 hàng đếm lại một lần: luôn là 25 mũi.'},
    {ten:'Giấu đầu len',k:'Luồn đầu len vào mép. Có thể thắt tua: cắt từng bó 4 sợi dài 20 cm, gập đôi rồi luồn qua mỗi vỏ sò ở hai đầu khăn.'},
    {xong:1,ten:'Thành phẩm',k:'Giặt tay, vắt trong khăn bông, trải phẳng cho khô. Khăn sẽ rủ mềm hơn hẳn sau lần giặt đầu.'}]},
{id:'dau',ten:'Móc khoá dâu tây',cap:'Dễ',gio:'1 giờ',co:'khoảng 4 cm',d3:1,
 can:['Len cotton cỡ 3: đỏ, xanh lá, một ít vàng, khoảng 10 g','Kim móc 2,5 mm','Bông nhồi, khoen móc khoá, kim khâu len'],mui:['mr','X','V','A','B','S','T'],
 bp:[{id:'qua',ten:'Quả dâu',mau:C.berry,len:1,v:['6X','(1X, V)*3','(2X, V)*3','(3X, V)*3','(4X, V)*3','(5X, V)*3','(6X, V)*3',lap(8,9,'24X'),'(2X, A)*6','(1X, A)*6','6A'],
   k:{0:'Bắt đầu từ chóp nhọn phía dưới. Móc xoắn ốc, không khép vòng.',7:'Dừng lại thêu hạt: dùng len vàng, mỗi hạt là một mũi ngắn cao 1 hàng, đặt so le.',9:'Nhồi bông, nhồi chặt tay hơn bạn nghĩ một chút.',10:'Nhồi nốt. Cắt len chừa 15 cm, luồn qua 6 mũi cuối rồi rút kín.'}}],
 cuoi:[{them:'la',g:'Cuống lá',ten:'Vòng 1',s:'6X',n:6,k:'Len xanh, 6X vào vòng tròn ma thuật, khép vòng.'},
   {them:'la',ten:'Vòng 2',s:'(4B, 1S, 1X, 1T, 1S)*6',tuDo:1,k:'4 bính, từ bính thứ 2 tính từ kim móc lại 1S, 1X, 1T, rồi 1S vào mũi kế của vòng 1. Làm 6 lần được 6 lá.'},
   {them:'quai',g:'Ráp',ten:'Quai treo',k:'Từ giữa lá móc 15B, trượt về lại giữa để làm quai. Khâu lá lên đỉnh quả dâu.'},
   {them:'quai',xong:1,ten:'Thành phẩm',k:'Gắn khoen vào quai. Làm ba quả to nhỏ khác nhau treo chung một khoen cũng đẹp.'}]},
{id:'meo',ten:'Mèo Neko nhồi bông',cap:'Vừa',gio:'5 đến 7 giờ',co:'cao khoảng 8 cm',d3:1,
 can:['Len cotton sữa cỡ 3: cam khoảng 25 g, trắng khoảng 5 g','Kim móc 2,5 mm','Mắt thú 6 mm, chỉ thêu cam đất và nâu','Bông nhồi, đánh dấu mũi, kim khâu len'],mui:['mr','X','V','A'],
 bp:[{id:'dau',ten:'Đầu',mau:C.cam,v:['6X','6V','(1X, V)*6','(2X, V)*6','(3X, V)*6',lap(6,10,'30X'),'(3X, A)*6','(2X, A)*6','(1X, A)*6'],
   k:{0:'Bắt đầu từ đỉnh đầu, móc xoắn ốc. Kẹp đánh dấu ở mũi đầu mỗi vòng.',5:'Năm vòng thẳng, không tăng giảm. Xong thì gắn mắt giữa vòng 8 và 9, cách nhau 6 mũi.',6:'Dùng giảm ẩn để mặt mịn, không lỗ.',8:'Nhồi bông thật chắc. Kết thúc, không cần chừa len dài.'}},
  {id:'than',ten:'Thân',mau:C.cam,len:1,v:['6X','6V','(1X, V)*6','(2X, V)*6',lap(5,8,'24X'),'(2X, A)*6',lap(10,11,'18X'),'(1X, A)*6'],
   k:{0:'Bắt đầu từ mông, móc dần lên cổ.',4:'Bốn vòng thẳng làm bụng.',7:'Nhồi bông, nhất là phần cổ cho đầu khỏi gật. Chừa 25 cm len để khâu vào đầu, hai bên đều 12 mũi nên khớp nhau từng mũi.'}},
  {id:'tai',ten:'Tai (2 cái)',mau:C.cam,v:['4X','(1X, V)*2','(2X, V)*2','(3X, V)*2'],k:{0:'Bắt đầu từ chóp tai.',3:'Ép dẹt, không nhồi. Chừa 15 cm len để khâu.'}},
  {id:'tay',ten:'Tay (2 cái)',mau:C.cam,v:['6X',lap(2,7,'6X')],trang:2,k:{0:'Hai vòng đầu dùng len trắng làm bàn tay.',1:'Từ vòng 3 đổi sang cam. Không nhồi, để tay rủ tự nhiên.'}},
  {id:'chan',ten:'Chân (2 cái)',mau:C.cam,v:['6X','(1X, V)*3',lap(3,4,'9X')],trang:2,k:{0:'Hai vòng đầu dùng len trắng.',2:'Nhồi một ít bông. Chừa len để khâu.'}},
  {id:'duoi',ten:'Đuôi',mau:C.cam,v:['5X',lap(2,12,'5X')],trang:3,k:{0:'Ba vòng đầu dùng len trắng làm chóp đuôi.',1:'Không nhồi. Muốn đuôi cong thì luồn một đoạn kẽm bọc nhung.'}}],
 cuoi:[{them:'rap1',g:'Ráp và làm mặt',ten:'Khâu đầu vào thân',k:'Ghim đầu lên cổ, khâu mũi đối mũi quanh 12 mũi. Nhồi thêm bông trước khi khép kín.'},
   {them:'rap2',ten:'Khâu tai',k:'Đặt tai từ vòng 3 đến vòng 6 của đầu, hơi nghiêng ra ngoài. Ghim cả hai rồi nhìn thẳng mặt trước khi khâu.'},
   {them:'rap3',ten:'Khâu tay, chân, đuôi',k:'Tay ngay dưới cổ, chân hướng ra trước để mèo ngồi được, đuôi ở vòng 5 phía sau.'},
   {them:'rap4',ten:'Thêu mặt',k:'Mũi cam đất hình tam giác giữa hai mắt, thấp hơn một vòng. Miệng hình chữ w ngược, mỗi bên 2 sợi ria.'},
   {them:'rap4',xong:1,ten:'Thành phẩm',k:'Xong một bé Neko ngồi được. Kéo hình để xem từ mọi phía. Đổi len đen, xám hoặc tam thể để ra cả đàn.'}]},
{id:'mu',ten:'Mũ tai bèo',cap:'Vừa',gio:'4 đến 6 giờ',co:'vòng đầu khoảng 51 cm',d3:1,
 can:['Len cotton cỡ 4 (worsted), khoảng 140 g','Kim móc 5 mm','Đánh dấu mũi, thước dây, kim khâu len'],mui:['mr','B','F','FV','X','S'],
 bp:[{id:'mu',ten:'Mũ',mau:C.lam,F:1,v:['12F','12FV','(1F, FV)*12','(2F, FV)*12','(3F, FV)*12','(4F, FV)*12',lap(7,13,'72F'),'(5F, FV)*12',lap(15,15,'84F'),'(6F, FV)*12',{a:17,b:17,s:'96X'}],
   sec:{0:'Đỉnh mũ',6:'Thân mũ',7:'Vành mũ'},
   k:{0:'Mỗi vòng mở bằng 3B (tính là 1F) và khép bằng mũi trượt.',5:'Đo đường kính: khoảng 16 cm là vừa vòng đầu 51 đến 54 cm. Cần rộng hơn, khoảng 55 cm, thì giữ nguyên số mũi và đổi sang kim 5,5 mm.',6:'Bảy vòng thẳng. Đội thử: mép phải chạm khoảng giữa trán.',7:'Bắt đầu xoè vành.',10:'Một vòng mũi đơn cho vành đứng dáng.'}}],
 cuoi:[{them:'mu',g:'Hoàn thiện',ten:'Giấu đầu len',k:'Luồn đầu len vào mặt trong. Muốn vành cứng hơn thì móc thêm một vòng mũi trượt quanh mép.'},
   {them:'mu',xong:1,ten:'Thành phẩm',k:'Đính bông hoa năm cánh lên một bên là có ngay chiếc mũ riêng. Trước khi móc, nên móc thử miếng 10 cm: 14 mũi kép đơn là đúng cỡ.'}]}
];
// Trải các vòng lặp thành từng vòng
for(const m of LEN.mau)if(m.d3){m.b=[];for(const p of m.bp){p.rows=[];let r=0;p.v.forEach((e,i)=>{const o=typeof e==='string'?{a:r+1,b:r+1,s:e}:e;for(let j=o.a;j<=o.b;j++)p.rows.push(o.s);r=o.b;
    m.b.push({g:i?p.sec&&p.sec[i]:p.sec?p.sec[0]:p.ten,bp:p.id,den:r,ten:o.a===o.b?`Vòng ${o.a}`:`Vòng ${o.a} đến ${o.b}`,s:o.s,n:LEN.dem(o.s)[1],mr:!i,k:p.k[i],lap:o.b-o.a+1})})}
  m.b.push(...m.cuoi)}else if(!m.v)m.v=LEN.chart.find(c=>c.id===m.chart).v;
LEN.laV=la();

/* ---------- ảnh chụp đồ móc thật ---------- */
// Ảnh miễn phí trên Pexels và Unsplash, đã cắt lại. ghi: chỗ khác với chart hoặc mẫu trong trang
const PX='https://www.pexels.com/photo/',US='https://unsplash.com/photos/';
LEN.anh={
mo:{ai:'Cary Bates',url:US+'colorful-crochet-granny-squares-in-cool-and-warm-tones-9gCcWRQMyIo',ghi:'Hai ô granny móc bằng len nhiều màu'},
tim:{ai:'presetspix',url:PX+'crocheted-argentine-flag-coasters-and-heart-design-36644650/',ghi:'Trái tim trong ảnh có ba màu và dày hơn mẫu này.'},
tron:{ai:'presetspix',url:PX+'crocheted-argentine-flag-coasters-and-heart-design-36644650/',ghi:'Miếng tròn trong ảnh đổi màu theo vòng.'},
'tron-kep':{ai:'Miriam Alonso',url:PX+'hands-of-woman-with-a-crocheted-item-7585570/',ghi:'Miếng tròn trong ảnh có nhiều vòng hơn chart.'},
granny:{ai:'Cary Bates',url:US+'a-blue-and-teal-crocheted-granny-square-NDva9KhDuiA',ghi:'Cùng kiểu ô granny, khác màu và viền ngoài.'},
'luc-giac':{ai:'Magda Ehlers',url:PX+'colorful-vintage-crochet-blankets-in-stack-35285968/',ghi:'Chăn ghép từ nhiều ô lục giác.'},
hoa:{ai:'Anya Chernykh',url:US+'a-group-of-crocheted-flowers-sitting-on-top-of-a-carpet-jq0B9v_rYtg',ghi:'Hoa trong ảnh nhỏ và ít vòng hơn mẫu này.'},
la:{ai:'Pexels',url:PX+'handmade-wool-flowers-in-vase-19558765/',ghi:'Chiếc lá nằm dưới bông hướng dương.'},
'vo-so':{ai:'Joy Ru',url:US+'three-balls-of-yarn-and-a-crochet-hook-on-a-blanket-P72cSc3M0cM',ghi:'Chăn trong ảnh có hoạ tiết xoè rẻ quạt gần giống vỏ sò, không phải đúng mẫu này.'},
'lot-ly':{ai:'Marija Zaric',url:US+'a-handmade-light-yellow-crocheted-doily-on-a-striped-blanket-St_CYDS8WFg',ghi:'Miếng lót trong ảnh là kiểu ren, nhiều lỗ hơn mẫu này.'},
meo:{ai:'Valentin Ivantsov',url:PX+'handmade-amigurumi-cat-plush-toy-on-white-background-38724016/',ghi:'Mèo trong ảnh cùng kiểu nhồi bông, dáng khác mẫu này.'},
mu:{ai:'Paige Thompson',url:PX+'a-knitted-hat-covering-half-face-of-the-woman-13580535/',ghi:'Mũ trong ảnh cùng dáng tai bèo, hoạ tiết ô cờ khác mẫu này.'}};
const gan={'tron-don':'tron','tron-kep':'tron-kep',granny:'granny','luc-giac':'luc-giac',hoa:'hoa',tim:'tim',la:'la','vo-so':'vo-so'};
for(const c of LEN.chart)c.anh=gan[c.id];
for(const m of LEN.mau)m.anh=m.id==='khan'?'vo-so':LEN.anh[m.id]?m.id:'';
})();
