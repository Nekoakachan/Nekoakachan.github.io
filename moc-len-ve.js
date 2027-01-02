// Phần vẽ: mũi len phẳng (SVG), ký hiệu chart, cảnh hướng dẫn mũi, thú len xoay được (canvas)
(()=>{
const V=globalThis.VE={},H=LEN.H,f=n=>Math.round(n*10)/10;
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const pha=V.pha=(h,k)=>{const t=k<0?0:255,a=Math.abs(k);return'#'+rgb(h).map(c=>Math.round(c+(t-c)*a).toString(16).padStart(2,'0')).join('')};
/* ---------- mũi len phẳng ---------- */
const soi=V.soi=(d,c,w=6)=>`<path d="${d}" fill="none" stroke="${pha(c,-.38)}" stroke-width="${w+1.8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${pha(c,.45)}" stroke-width="${f(w*.3)}" stroke-dasharray="${f(w*.55)} ${f(w*.8)}" stroke-linecap="round" opacity=".75"/>`;
const mat=(x,y,g,c,r=6.300)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})"><ellipse rx="${r}" ry="3.600" fill="${c}" stroke="${pha(c,-.38)}" stroke-width="1"/><ellipse cx="-.4" rx="${f(r*.58)}" ry="1" fill="${pha(c,-.45)}"/><path d="M${-r+2.500}-1.700H${r-3}" stroke="${pha(c,.45)}" stroke-width=".9" stroke-linecap="round" stroke-dasharray="2 2"/></g>`;
V.len=(s,c)=>{const dx=s.X-s.x,dy=s.Y-s.y,g=Math.atan2(dy,dx)*180/Math.PI;
  if(s.t==='B')return mat(s.x,s.y,s.g||0,c,6);
  if(s.t==='S')return mat(s.x,s.y,0,c,3.500);
  if(s.t==='X'){const L=Math.hypot(dx,dy)||1,u=dx/L,v=dy/L,w=(s.rong||6.300)*.52; // mũi đơn: hai chân chữ V ngược, đầu mũi nằm ngang phía trên
    return[-1,1].map(k=>soi(`M${f(s.x-v*k*1.800)} ${f(s.y+u*k*1.800)}L${f(s.X-v*k*w)} ${f(s.Y+u*k*w)}`,c,Math.max(5,w*.95))).join('')+mat(s.X,s.Y,g+90,c,s.rong)}
  let o=soi(`M${f(s.x)} ${f(s.y)}L${f(s.X)} ${f(s.Y)}`,c,5.200);
  const n={T:1,F:2,E:3}[s.t]||0,L=Math.hypot(dx,dy)||1,u=dx/L,v=dy/L;
  for(let i=0;i<n;i++){const k=(i+.9)/(n+.9),x=s.x+dx*k,y=s.y+dy*k;o+=`<path d="M${f(x-v*3.600-u*2)} ${f(y+u*3.600-v*2)}L${f(x+v*3.600+u*2)} ${f(y-u*3.600+v*2)}" stroke="${pha(c,-.38)}" stroke-width="3.400" stroke-linecap="round"/><path d="M${f(x-v*3.200-u*1.800)} ${f(y+u*3.200-v*1.800)}L${f(x+v*3.200+u*1.800)} ${f(y-u*3.200+v*1.800)}" stroke="${pha(c,.18)}" stroke-width="2" stroke-linecap="round"/>`}
  return o+mat(s.X,s.Y,g+90,c,s.rong)};
// Mũi thưa thì đầu mũi nở rộng ra cho kín như len thật
const no=v=>v.map(s=>{if(s.t==='B'||s.t==='S')return s;let d=99;for(const q of v)if(q!==s&&q.t!=='S')d=Math.min(d,Math.hypot((q.X??q.x)-s.X,(q.Y??q.y)-s.Y));return{...s,rong:f(Math.max(6.300,Math.min(s.t==='X'?12:9.500,d*.56)))}});
/* ---------- ký hiệu quốc tế ---------- */
V.ky=s=>{const dx=s.X-s.x,dy=s.Y-s.y,L=Math.hypot(dx,dy)||1,u=dx/L,v=dy/L,l=(x,y,a,b)=>`M${f(x)} ${f(y)}L${f(a)} ${f(b)}`;
  if(s.t==='B')return`<ellipse cx="${f(s.x)}" cy="${f(s.y)}" rx="5" ry="2.700" transform="rotate(${f(s.g||0)} ${f(s.x)} ${f(s.y)})"/>`;
  if(s.t==='S')return`<circle cx="${f(s.x)}" cy="${f(s.y)}" r="2.400" class="dac"/>`;
  if(s.t==='X'){const x=(s.x+s.X)/2+u,y=(s.y+s.Y)/2+v,r=3.200;return`<path d="${l(x-r,y-r,x+r,y+r)}${l(x-r,y+r,x+r,y-r)}"/>`}
  if(s.k===3)return[.18,.5,.82].map(k=>{const x=s.x+dx*k,y=s.y+dy*k;return`<ellipse cx="${f(x)}" cy="${f(y)}" rx="3.400" ry="2.300" transform="rotate(${f(Math.atan2(dy,dx)*180/Math.PI)} ${f(x)} ${f(y)})"/>`}).join('');
  const n={T:0,F:1,E:2}[s.t],ax=s.x+u*2,ay=s.y+v*2,bx=s.X-u*1.500,by=s.Y-v*1.500;let d=l(ax,ay,bx,by)+l(bx-v*3.800,by+u*3.800,bx+v*3.800,by-u*3.800);
  for(let i=0;i<n;i++){const k=.42+i*.2-(n-1)*.02,x=ax+(bx-ax)*k,y=ay+(by-ay)*k;d+=l(x-v*3-u*1.800,y+u*3-v*1.800,x+v*3+u*1.800,y-u*3+v*1.800)}
  return`<path d="${d}"/>`};
// Ký hiệu cỡ chart in: đầu chữ T thẳng góc với thân, gạch chéo nằm giữa thân
V.kyIn=s=>{const dx=(s.X??s.x)-s.x,dy=(s.Y??s.y)-s.y,L=Math.hypot(dx,dy)||1,u=dx/L,v=dy/L,l=(x,y,a,b)=>`M${f(x)} ${f(y)}L${f(a)} ${f(b)}`,ov=(x,y,g,a=5.800,b=3)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${a}" ry="${b}" transform="rotate(${f(g)} ${f(x)} ${f(y)})"/>`;
  if(s.t==='B')return ov(s.x,s.y,s.g||0,s.k||5.400);
  if(s.t==='S')return`<circle cx="${f(s.x)}" cy="${f(s.y)}" r="2.600" class="dac"/>`;
  if(s.t==='X')return`<path d="${l(s.x-4,s.y-4,s.x+4,s.y+4)}${l(s.x-4,s.y+4,s.x+4,s.y-4)}"/>`;
  if(s.k===3)return[1,3,5].map(k=>ov(s.x+dx*k/6,s.y+dy*k/6,Math.atan2(dy,dx)*180/Math.PI,f(L/6-.3),2.500)).join('');
  let d=l(s.x,s.y,s.X,s.Y)+l(s.X-v*4.800,s.Y+u*4.800,s.X+v*4.800,s.Y-u*4.800);const n={T:0,F:1,E:2}[s.t];
  for(let i=0;i<n;i++){const k=.56+(i-(n-1)/2)*(5/L),x=s.x+dx*k,y=s.y+dy*k;d+=l(x-v*3.400-u*2,y+u*3.400-v*2,x+v*3.400+u*2,y-u*3.400+v*2)}
  return`<path d="${d}"/>`};
// Mỗi vòng một màu. Vòng đang xem nét đậm, vòng chưa móc tới chỉ hiện mờ
const chartIn=(vs,den,sang,cls,nhan)=>`<svg viewBox="${V.khung(vs,11)}" class="in ${cls}" role="img" aria-label="${nhan}"><circle r="7.500" class="net k0"/>${vs.map((v,i)=>`<g class="net k${i%4}${i>den?' cho':sang&&i===den?' moi':''}">${v.map(s=>`<g${i>den?'':' class="m"'}>${V.kyIn(s)}</g>`).join('')}</g>`).join('')}</svg>`;
V.khung=(vs,le=12)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const v of vs)for(const s of v){const X=s.X??s.x,Y=s.Y??s.y;a=Math.min(a,s.x,X);b=Math.min(b,s.y,Y);c=Math.max(c,s.x,X);d=Math.max(d,s.y,Y)}return[a-le,b-le,c-a+2*le,d-b+2*le].map(f).join(' ')};
// Vẽ miếng móc phẳng tới vòng den (tính từ 0). kieu: 'len' | 'ky'
V.phang=(vs,{den=vs.length-1,kieu='len',mau,cls='',mr=0,nhan='',sang=true}={})=>{if(kieu==='ky'&&vs.ky)return chartIn(vs.ky,den,sang,cls,nhan);let o='';
  if(vs.nen&&kieu==='len')o+=`<path d="${vs.nen}" fill="${pha(mau[0],-.3)}"/>`;if(mr)o+=kieu==='len'?soi('M8 0A8 8 0 1 1 7.900-.1Z',mau[0],4.500):'<circle r="7" class="net"/>';
  vs.forEach((v,i)=>{if(i>den)return;const c=mau[i%mau.length];o+=kieu==='len'?`<g>${no(v).map(s=>`<g class="m">${V.len(s,c)}</g>`).join('')}</g>`:`<g class="net${sang&&i===den?' moi':''}">${v.map(s=>`<g class="m">${V.ky(s)}</g>`).join('')}</g>`});
  return`<svg viewBox="${V.khung(vs)}" class="${cls}" role="img" aria-label="${nhan}">${o}</svg>`};

/* ---------- kim móc và lưới toạ độ cho phần chuyển động ---------- */
const moc=(x,y,g)=>`<g transform="translate(${x} ${y}) rotate(${g})"><path d="M0-1C4-8 12-9 20-7L34-5H64L74-7H330V7H74L64 5H30C25 5 24 1 20 1 15 1 14 6 8 6 2 6-1 3 0-1Z" fill="#7d8da1" stroke="#3f4a5a" stroke-width="2" stroke-linejoin="round"/><path d="M24-3.500H64L75-4.500H326" stroke="#dfe7f0" stroke-width="2.400" fill="none" stroke-linecap="round"/><rect x="172" y="-10" width="160" height="20" rx="9" fill="#f2b01e" stroke="#8a5c00" stroke-width="2"/><path d="M180-5H320" stroke="#ffe3a0" stroke-width="3" stroke-linecap="round"/></g>`;
V.moc=moc;V.CX=i=>28+46*i;V.Y0=212;V.CAO={S:6,X:26,T:46,F:68,E:92};

/* ---------- len tròn 3D ---------- */
// Dựng mặt tròn xoay từ số mũi mỗi vòng. Bán kính lấy từ chu vi, nên hình đúng theo mẫu.
V.dung=(p)=>{const n=p.rows.map(s=>LEN.dem(s)[1]),t=p.rows.map(s=>LEN.doc(s).find(o=>o.make).t),h=t.map(x=>({X:.9,T:1.350,F:1.720,E:2.300})[x]);
  let r=n.map(x=>x/(2*Math.PI));const mem=p.F?1:3;for(let k=0;k<mem;k++)r=r.map((x,i)=>{const a=i?r[i-1]:x*.25,b=i<r.length-1?r[i+1]:x;return(a+2*x+b)/4*(1)+(i?0:.1)});
  const y=[];let c=0,q=0;r.forEach((x,i)=>{const d=x-q;c+=Math.sqrt(Math.max((p.F?.08:.16)*h[i]*h[i],h[i]*h[i]-d*d));y.push(c);q=x});
  return{n,t,h,r,y,cao:c}};
const xoay=([x,y,z],[a,b,c])=>{let t=y*Math.cos(a)-z*Math.sin(a);z=y*Math.sin(a)+z*Math.cos(a);y=t;t=x*Math.cos(b)+z*Math.sin(b);z=-x*Math.sin(b)+z*Math.cos(b);x=t;t=x*Math.cos(c)-y*Math.sin(c);y=x*Math.sin(c)+y*Math.cos(c);return[t,y,z]};
// mảnh: {p phần, den số vòng, tu vị trí, goc, tl co giãn, ho còn hở, mauF(i)}
const manh=(m,ds)=>{const g=m.p.g||(m.p.g=V.dung(m.p)),den=Math.min(m.den??g.n.length,g.n.length),dau=m.p.len?1:-1,tl=m.tl||[1,1,1],gc=m.goc||[0,0,0],tu=m.tu||[0,0,0];
  const D=(v,la)=>{let w=la?[v[0]/tl[0],v[1]/tl[1],v[2]/tl[2]]:[v[0]*tl[0],v[1]*tl[1],v[2]*tl[2]];w=xoay(w,gc);return la?w:[w[0]+tu[0],w[1]+tu[1],w[2]+tu[2]]};
  for(let i=0;i<den;i++){const r0=i?g.r[i-1]:0,r1=g.r[i],y0=i?g.y[i-1]:g.y[0]*.55,y1=g.y[i],rm=(r0+r1)/2,ym=(y0+y1)/2,L=Math.hypot(r1-r0,y1-y0)||1,ur=(r1-r0)/L,uy=(y1-y0)/L;
    for(let j=0;j<g.n[i];j++){const a=(j+.5+(i%2?.5:0))/g.n[i]*2*Math.PI,s=Math.sin(a),c=Math.cos(a),w=2*Math.PI*Math.max(rm,r1*.7)/g.n[i];
      ds.push({p:D([rm*s,ym*dau,rm*c]),n:D([uy*s,-ur*dau,uy*c],1),u:D([ur*s,uy*dau,ur*c],0).map((v,k)=>v-tu[k]),s:D([c,0,-s],0).map((v,k)=>v-tu[k]),w,h:L,c:m.mauF?m.mauF(i,j,a):m.p.mau,t:g.t[i],ho:m.ho,moi:m.moi===i,an:m.nhap!=null&&i===den-1&&(m.p.len?g.n[i]-1-j:j)>=m.nhap})}}};
V.diem=(m,i,a,nho=0)=>{const g=m.p.g||(m.p.g=V.dung(m.p)),dau=m.p.len?1:-1,k=Math.floor(i),q=i-k,r=(g.r[k]??0)*(1-q)+(g.r[k+1]??g.r[k])*q+nho,y=(g.y[k]*(1-q)+(g.y[k+1]??g.y[k])*q)*dau,tu=m.tu||[0,0,0];return[r*Math.sin(a)+tu[0],y+tu[1],r*Math.cos(a)+tu[2]]};
V.ve3=(cv,ms,{yaw=.5,pitch=.3,them=[],kich,tam,moc}={})=>{const W=cv.clientWidth||cv.width,Hh=cv.clientHeight||cv.height,dp=Math.min(2,globalThis.devicePixelRatio||1);if(cv.width!==Math.round(W*dp)||cv.height!==Math.round(Hh*dp)){cv.width=Math.round(W*dp);cv.height=Math.round(Hh*dp)}
  const x=cv.getContext('2d');x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,Hh);const ds=[];ms.forEach(m=>manh(m,ds));
  let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(const d of ds)for(let k=0;k<3;k++){a[k]=Math.min(a[k],d.p[k]);b[k]=Math.max(b[k],d.p[k])}
  for(const t of them)for(const q of t.ps)for(let k=0;k<3;k++){a[k]=Math.min(a[k],q[k]);b[k]=Math.max(b[k],q[k])}
  const o=tam||a.map((v,k)=>(v+b[k])/2),R=kich||Math.max(2.800,Math.hypot((b[0]-a[0])/2,(b[1]-a[1])/2,(b[2]-a[2])/2)+.8),S=Math.min(W,Hh)/2/R*1.060;
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),Q=(p,v)=>{const X=p[0]-(v?0:o[0]),Y=p[1]-(v?0:o[1]),Z=p[2]-(v?0:o[2]),x1=X*cy+Z*sy,z1=-X*sy+Z*cy;return[x1,Y*cp-z1*sp,Y*sp+z1*cp]};
  // bóng dưới chân
  const mx=W/2,my=Hh/2,day=Q([o[0],a[1],o[2]]);x.fillStyle='rgba(60,15,50,.16)';x.beginPath();x.ellipse(mx+day[0]*S,my-day[1]*S+4,Math.max(b[0]-a[0],b[2]-a[2])/2*S*.92,Math.max(b[0]-a[0],b[2]-a[2])/2*S*Math.max(.12,sp)*.92,0,0,7);x.fill();
  const E=ds.filter(d=>!d.an).map(d=>{const n=Q(d.n,1),l=Math.hypot(...n)||1;return{d,p:Q(d.p),nz:n[2]/l,s:(n[0]*-.35+n[1]*.62+n[2]*.7)/l}}).filter(e=>e.nz>-.12||e.d.ho);
  for(const t of them)E.push({t,p:Q(t.ps[t.ps.length>>1]),z:t.z||.6});
  E.sort((p,q)=>(p.p[2]+(p.z||0)-(p.nz<0?3:0))-(q.p[2]+(q.z||0)-(q.nz<0?3:0)));x.lineCap='round';x.lineJoin='round';const mem={};
  const mau=(c,k)=>mem[c+(k=Math.round(k*12)/12)]??=pha(c,k);
  for(const e of E){if(e.t){const t=e.t,ps=t.ps.map(p=>Q(p)).map(p=>[mx+p[0]*S,my-p[1]*S]);if(t.n&&Q(t.n,1)[2]<.05)continue;
      if(t.tron){const[c,d]=ps[0],r=t.tron*S;x.fillStyle=t.c;x.beginPath();x.arc(c,d,r,0,7);x.fill();if(t.bong){x.fillStyle='#fff';x.beginPath();x.arc(c-r*.3,d-r*.35,r*.3,0,7);x.fill()}continue}
      const ve=(c,w)=>{x.strokeStyle=c;x.lineWidth=w*S;x.beginPath();ps.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));if(t.kin){x.closePath();x.fillStyle=c;x.fill()}x.stroke()};if(t.vien!==0)ve(pha(t.c,-.35),t.w+.14);ve(t.c,t.w);continue}
    const d=e.d,X=mx+e.p[0]*S,Yy=my-e.p[1]*S,u=Q(d.u,1),s=Q(d.s,1),ux=u[0]*S*d.h,uY=-u[1]*S*d.h,sx=s[0]*S*d.w,sY=-s[1]*S*d.w,trong=e.nz<-.12,k=trong?-.3:Math.max(-.3,Math.min(.18,(e.s-.55)*.5)),c=d.moi&&!trong?pha(d.c,.28):d.c;
    x.fillStyle=mau(c,k-(trong?.2:.28));x.beginPath();x.moveTo(X-sx*.56-ux*.58,Yy-sY*.56-uY*.58);x.lineTo(X+sx*.56-ux*.58,Yy+sY*.56-uY*.58);x.lineTo(X+sx*.56+ux*.58,Yy+sY*.56+uY*.58);x.lineTo(X-sx*.56+ux*.58,Yy-sY*.56+uY*.58);x.closePath();x.fill();
    const bw=Math.min(d.w,d.h)*S;if(d.t!=='X'){x.strokeStyle=mau(c,k-.04);x.lineWidth=bw*.5;x.beginPath();x.moveTo(X-ux*.46,Yy-uY*.46);x.lineTo(X+ux*.3,Yy+uY*.3);x.stroke();x.strokeStyle=mau(c,k-.26);x.lineWidth=bw*.12;x.beginPath();for(const q of[-.2,.08]){x.moveTo(X-sx*.26+ux*(q-.1),Yy-sY*.26+uY*(q-.1));x.lineTo(X+sx*.26+ux*(q+.1),Yy+sY*.26+uY*(q+.1))}x.stroke();
      x.strokeStyle=mau(c,k+.1);x.lineWidth=bw*.3;x.beginPath();x.moveTo(X-sx*.42+ux*.42,Yy-sY*.42+uY*.42);x.lineTo(X+sx*.42+ux*.42,Yy+sY*.42+uY*.42);x.stroke();continue}
    x.strokeStyle=mau(c,k+.03);x.lineWidth=bw*.44;x.beginPath();x.moveTo(X-sx*.3+ux*.3,Yy-sY*.3+uY*.3);x.lineTo(X,Yy-uY*.34*1);x.moveTo(X,Yy-uY*.34);x.lineTo(X+sx*.3+ux*.3,Yy+sY*.3+uY*.3);x.stroke();
    if(S>7){x.strokeStyle=mau(c,k+.2);x.lineWidth=bw*.1;x.beginPath();x.moveTo(X-sx*.34+ux*.24,Yy-sY*.34+uY*.24);x.lineTo(X-sx*.08-ux*.2,Yy-sY*.08-uY*.2);x.stroke()}}
  if(moc){const p=Q(moc);x.save();x.translate(mx+p[0]*S-3,my-p[1]*S);x.rotate(-.35);const z=Math.min(W,Hh)/620;x.scale(z,z);x.lineWidth=2;x.strokeStyle='#3f4a5a';x.fillStyle='#7d8da1';const k=new Path2D('M0-1C4-8 12-9 20-7L34-5H64L74-7H330V7H74L64 5H30C25 5 24 1 20 1 15 1 14 6 8 6 2 6-1 3 0-1Z');x.fill(k);x.stroke(k);x.fillStyle='#f2b01e';x.strokeStyle='#8a5c00';x.beginPath();x.rect(172,-10,160,20);x.fill();x.stroke();x.restore()}
  return{kich:R,tam:o}};
})();
