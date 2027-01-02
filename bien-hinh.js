// Cây bút ở đầu trang: quay đều, lâu lâu biến thành cây đàn rồi kim móc len. Chạm vào hình nào thì sang trang đó.
// Mọi thứ vẽ sẵn, chỉ đổi transform/opacity/clip-path bằng Web Animations nên iPhone không lag.
(()=>{
const box0=document.getElementById('spin'),q=s=>box0.querySelector(s),canh=q('.bh-canh'),xoay=q('.bh-xoay'),[vet,but]=xoay.querySelectorAll('canvas'),[dan,kim]=xoay.querySelectorAll('img'),sang=q('.bh-sang'),cuon=q('.bh-cuon'),soi=q('.bh-soi path'),nut=box0.querySelectorAll('.bh-nut');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,toiKo=()=>document.documentElement.classList.contains('dark');
const R=110,VONG=2600,GOC=-54,NGHI=[GOC,115,50];let i=0,w=0,h=0,L=0,dai=1,A=[],x0=null;
// vẽ theo cây mod thật của Neko: thân navy, hai ống nối trắng, hai đầu cao su đen loe ra
function pen(g){
 const lg=(h,cs)=>{const m=g.createLinearGradient(0,-h/2,0,h/2);cs.forEach((c,i)=>m.addColorStop(i/(cs.length-1),c));return m};
 const box=(x,wd,h,col,r)=>{g.fillStyle=col;g.beginPath();g.roundRect(x,-h/2,wd,h,r);g.fill()};
 box(-R*.56,R*1.12,9.4,lg(9.4,['#3b608f','#24466f','#183257','#0f2240']),0);
 for(const d of[-1,1]){g.save();g.scale(d,1);
  box(R*.535,R*.21,10.2,lg(10.2,['#ffffff','#f6f8fb','#d5dce6','#a9b3c2']),.6);
  g.fillStyle=lg(14,['#565a64','#2f3239','#1a1b20','#0a0b0d']);g.beginPath();g.moveTo(R*.735,-5.7);g.lineTo(R*.975,-7);g.quadraticCurveTo(R,-7,R,-5.8);g.lineTo(R,5.8);g.quadraticCurveTo(R,7,R*.975,7);g.lineTo(R*.735,5.7);g.closePath();g.fill();
  g.fillStyle='#ffffff3d';for(let i=0;i<7;i++){const q=11+i*.37;g.fillRect(R*(.775+i*.029),-q/2,R*.008,q)}
  g.restore()}
}
function size(){const nw=box0.clientWidth,nh=box0.clientHeight;if(!nw||(nw===w&&nh===h))return;w=nw;h=nh;
 const K=Math.max(.6,Math.min(w*.47,h*.48,230)/R),S=Math.ceil((R*2+10)*K),d=Math.min(2000/S,(devicePixelRatio||1)*2),dem=toiKo();
 const tao=c=>{const g=c.getContext('2d');g.imageSmoothingQuality='high';c.width=c.height=Math.round(S*d);g.setTransform(K*d,0,0,K*d,S*d/2,S*d/2);return g};
 xoay.style.width=xoay.style.height=S+'px';let g=tao(vet);
 if(g.createConicGradient)for(const[o,mau]of dem?[[0,'255,255,255'],[Math.PI,'169,214,255']]:[[0,'38,117,245'],[Math.PI,'20,48,92']]){const dai=1.9,m=g.createConicGradient(o-dai,0,0);for(let i=0;i<=8;i++)m.addColorStop(i/8*dai/6.2832,`rgba(${mau},${(i/8)**1.6*.95})`);m.addColorStop(dai/6.2832+.001,`rgba(${mau},0)`);g.strokeStyle=m;g.lineWidth=2.8;g.beginPath();g.arc(0,0,R-1,o-dai+.001,o);g.stroke()}
 g=tao(but);if(dem){g.shadowColor='#ffffffcc';g.shadowBlur=1.2*K*d}pen(g);
 // đàn, kim, cuộn len dài bằng cây bút
 L=2*R*K/.948;canh.style.setProperty('--l',L+'px');
 const cx=w/2,cy=h/2,a=NGHI[2]*Math.PI/180,x=-.835,m=[cx+L/2*x*Math.cos(a),cy+L/2*x*Math.sin(a)],b=[cx-L*.27,cy+L*.29];
 soi.setAttribute('d',`M${b[0]} ${b[1]-L*.14}C${b[0]-L*.1} ${b[1]-L*.34} ${m[0]-L*.2} ${m[1]+L*.16} ${m[0]} ${m[1]}S${m[0]+L*.3} ${m[1]-L*.02} ${m[0]+L*.27} ${m[1]+L*.13}`);dai=soi.getTotalLength();soi.style.strokeDasharray=dai;if(i!==2)soi.style.strokeDashoffset=dai}
const LAU=[7000,3800,4200],HINH=[but,dan,kim];
let daCham=false,ban=false,thay=true,hen=0,san=false,lac=null;
new ResizeObserver(size).observe(box0);size();
// đổi nền thì vẽ lại vệt xoay cho hợp màu
let toi=toiKo();new MutationObserver(()=>{const d=toiKo();if(d!==toi){toi=d;w=0;size()}}).observe(document.documentElement,{attributeFilter:['class']});
if(still||!xoay.animate){xoay.style.transform=`rotate(${GOC}deg)`;return}
const goc=()=>{const m=new DOMMatrix(getComputedStyle(xoay).transform);return Math.atan2(m.b,m.a)*180/Math.PI};
const quay=tu=>{A=[xoay.animate([{transform:`rotate(${tu}deg)`},{transform:`rotate(${tu+360}deg)`}],{duration:VONG,iterations:Infinity})]};
// vòng đầu tăng tốc đều, sau đó quay đều mãi; tốc độ cuối vòng đầu khớp tốc độ quay đều nên không giật
A=[xoay.animate([{transform:`rotate(${GOC}deg)`},{transform:`rotate(${GOC+360}deg)`}],{duration:VONG*2,easing:'cubic-bezier(.3333,0,.6667,.3333)',fill:'backwards'}),
 xoay.animate([{transform:`rotate(${GOC}deg)`},{transform:`rotate(${GOC+360}deg)`}],{duration:VONG,delay:VONG*2,iterations:Infinity})];
const cho=()=>{clearTimeout(hen);if(thay&&san&&!ban&&!daCham)hen=setTimeout(()=>bien(),LAU[i])};
const chay=(e,k,o)=>e.animate(k,{fill:'both',...o});
// biến sang hình kế: quay nhanh lên, hình mới quét dọc thân hình cũ, rồi dừng (bút thì quay tiếp)
// k: hình muốn tới (bỏ trống là hình kế), tay: chỗ ngón tay chạm, tính từ tâm
async function bien(k=(i+1)%3,tay){
 if(ban||!san||!L)return;ban=true;clearTimeout(hen);
 const D=tay?1350:k?1700:1900,tu=goc();let den=NGHI[k];while(den-tu<(k?430:500))den+=360;
 const v=360/VONG*D/(den-tu),e1=i?[.4,0]:[.3,.3*v],e2=k?[.25,1]:[.7,1-.3*v];
 A.forEach(a=>a.cancel());if(lac)lac.cancel();nut.forEach(n=>n.classList.remove('dang'));
 const H=HINH[k],C=HINH[i],tre=D*.24,lau=D*.38,o={duration:lau,delay:tre,easing:'ease-in-out'};
 H.style.visibility='visible';
 const q0=[chay(H,[{clipPath:'inset(-5% 100% -5% 0%)'},{clipPath:'inset(-5% 0% -5% 0%)'}],o),chay(C,[{clipPath:'inset(-5% 0% -5% 0%)'},{clipPath:'inset(-5% 0% -5% 100%)'}],o),
  chay(sang,[{transform:'translateX(0)',opacity:0},{opacity:.95,offset:.25},{opacity:.95,offset:.75},{transform:`translateX(${L}px)`,opacity:0}],o)];
 chay(vet,k?[{opacity:1},{opacity:1,offset:.5},{opacity:0}]:[{opacity:0},{opacity:1,offset:.5},{opacity:1}],{duration:D});
 if(!i)chay(canh,[{transform:'none'},{transform:NHO}],{duration:D,easing:'ease-in-out'});if(!k)chay(canh,[{transform:NHO},{transform:'none'}],{duration:D,easing:'ease-in-out'});
 const xa={transform:tay&&k===2?`translate(${tay[0]}px,${tay[1]}px) rotate(-420deg) scale(.15)`:`translate(${-L*1.1}px,${L*.29}px) rotate(-300deg)`},gan={transform:`translate(${-L*.27}px,${L*.29}px) rotate(0deg) scale(1)`};
 if(k===2){cuon.style.visibility='visible';chay(cuon,[xa,gan],tay?{duration:D*.95,easing:'cubic-bezier(.3,.6,.3,1)'}:{duration:D*.5,delay:D*.6,easing:'cubic-bezier(.2,.7,.3,1)'});soi.style.visibility='visible';chay(soi,[{strokeDashoffset:dai},{strokeDashoffset:0}],{duration:700,delay:D*.95,easing:'ease-in-out'})}
 if(i===2){chay(soi,[{strokeDashoffset:0},{strokeDashoffset:dai}],{duration:300,easing:'ease-in'});chay(cuon,[gan,xa],{duration:600,delay:150,easing:'ease-in'}).finished.then(()=>{cuon.style.visibility=soi.style.visibility='hidden'},()=>{})}
 const r=xoay.animate([{transform:`rotate(${tu}deg)`},{transform:`rotate(${den}deg)`}],{duration:D,easing:`cubic-bezier(${[...e1,...e2]})`,fill:'forwards'});A=[r];
 await r.finished.catch(()=>{});
 C.style.visibility='hidden';q0.forEach(a=>a.cancel());i=k;ban=false;
 if(k){lac=xoay.animate([{transform:`rotate(${den}deg)`},{transform:`rotate(${den-3}deg)`},{transform:`rotate(${den}deg)`},{transform:`rotate(${den+2}deg)`},{transform:`rotate(${den}deg)`}],{duration:5200,iterations:Infinity,easing:'ease-in-out'});nut[k-1].classList.add('dang')}
 else quay(den);
 r.cancel();cho();
}
const NHO='translateY(-24px) scale(.82)';
const sangTrang=()=>nut[i-1].click();
// Bút: chạm hay di tay vào thân thì thành đàn, vào vùng hai đầu bút thì thành len (bút đang quay nên tính theo khoảng cách tới tâm).
// Đàn/kim: chạm trúng là sang trang, di tay thì đổi tiếp.
let y0=0;
const doi=()=>{daCham=true;const b=box0.getBoundingClientRect(),p=[x0-b.left-w/2,y0-b.top-h/2];x0=null;i?bien():bien(Math.hypot(...p)>L*.3?2:1,p)};
canh.addEventListener('pointerdown',e=>{if(ban||!e.isPrimary)return;x0=e.clientX;y0=e.clientY});
canh.addEventListener('pointermove',e=>{if(x0===null||ban)return;const dx=Math.abs(e.clientX-x0),dy=Math.abs(e.clientY-y0);if(dx>16&&dx>dy*1.5)doi();else if(dy>16)x0=null /* đang cuộn trang */});
canh.addEventListener('pointerup',()=>{if(x0===null||ban)return;if(!i)doi();else{const t=trung();x0=null;t?sangTrang():veBut()}});
// người xem đã chạm thì thôi tự đổi: hình nào đứng yên hình đó, chạm ra ngoài thì về lại cây bút
const veBut=()=>{daCham=true;if(i&&!ban)bien(0)};
// ngón tay có trúng đàn/kim/cuộn len không (hình lúc nghỉ thu còn .82, nhích lên 24px)
const trung=()=>{const b=box0.getBoundingClientRect(),x=(x0-b.left-w/2)/.82,y=(y0-b.top-h/2+24)/.82,a=NGHI[i]*Math.PI/180,doc=x*Math.cos(a)+y*Math.sin(a),ngang=-x*Math.sin(a)+y*Math.cos(a);
 return Math.abs(doc)<L*.52&&Math.abs(ngang)<L*(i===1?.2:.13)||i===2&&Math.hypot(x+L*.27,y-L*.29)<L*.22};
let nx=0,ny=0;
document.addEventListener('pointerdown',e=>{nx=e.clientX;ny=e.clientY});
document.addEventListener('pointerup',e=>{if(i&&!ban&&thay&&Math.hypot(e.clientX-nx,e.clientY-ny)<12&&!e.target.closest('.bh-canh,a,button,input,textarea,iframe,dialog,#neko-ai-panel,#music'))veBut()});
['pointercancel','pointerleave'].forEach(n=>canh.addEventListener(n,()=>x0=null));
new IntersectionObserver(e=>{thay=e[e.length-1].isIntersecting;if(thay)size();[...A,lac].forEach(a=>{if(!a||ban)return;if(thay){if(a.playState==='paused')a.play()}else if(a.playState==='running')a.pause()});thay?cho():clearTimeout(hen)}).observe(box0);
// hình đàn, kim, len tải sau khi trang đã xong
const tai=()=>Promise.all([dan,kim,cuon].map(x=>{x.src=x.dataset.src;return x.decode()})).then(()=>{san=true;cho()},()=>{});
document.readyState==='complete'?tai():addEventListener('load',tai);
})();
