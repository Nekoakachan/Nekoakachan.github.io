// Phần vẽ: ký hiệu chart (SVG)
(()=>{
const V=globalThis.VE={},f=n=>Math.round(n*10)/10;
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
// Mỗi mũi là một nhóm riêng để chạm vào xem tên
const nhom=(s,i,ve)=>`<g data-t="${s.k===3||s.t==='F'&&s.k?'cot':s.t}" data-r="${i}">${ve(s)}</g>`;
// Mỗi vòng một màu. Vòng đang xem nét đậm, vòng chưa móc tới chỉ hiện mờ
const chartIn=(vs,den,sang,cls,nhan)=>`<svg viewBox="${V.khung(vs,11)}" class="in ${cls}" role="img" aria-label="${nhan}"><circle r="7.500" class="net k0"/>${vs.map((v,i)=>`<g class="net k${i%4}${i>den?' cho':sang&&i===den?' moi':''}">${v.map(s=>nhom(s,i,V.kyIn)).join('')}</g>`).join('')}</svg>`;
V.khung=(vs,le=12)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const v of vs)for(const s of v){const X=s.X??s.x,Y=s.Y??s.y;a=Math.min(a,s.x,X);b=Math.min(b,s.y,Y);c=Math.max(c,s.x,X);d=Math.max(d,s.y,Y)}return[a-le,b-le,c-a+2*le,d-b+2*le].map(f).join(' ')};
// Vẽ chart ký hiệu tới vòng den (tính từ 0)
V.phang=(vs,{den=vs.length-1,cls='',mr=0,nhan='',sang=true}={})=>vs.ky?chartIn(vs.ky,den,sang,cls,nhan):`<svg viewBox="${V.khung(vs)}" class="${cls}" role="img" aria-label="${nhan}">${mr?'<circle r="7" class="net"/>':''}${vs.map((v,i)=>`<g class="net${i>den?' cho':sang&&i===den?' moi':''}">${v.map(s=>nhom(s,i,V.ky)).join('')}</g>`).join('')}</svg>`;

})();
