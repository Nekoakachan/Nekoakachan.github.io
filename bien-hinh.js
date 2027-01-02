// Cây bút -> đàn -> kim móc len theo nhịp cuộn
(()=>{
const S=document.getElementById('bien');if(!S)return;
const q=s=>S.querySelector(s),san=q('.bien-san'),xoay=q('.bien-xoay'),hinh=[...xoay.querySelectorAll('img')],sang=q('.bien-sang'),vet=q('.bien-vet'),cuon=q('.bien-cuon'),soi=[...S.querySelectorAll('.bien-soi path')],theo=[...S.querySelectorAll('[data-c]')];
const it=matchMedia('(prefers-reduced-motion:reduce)');
const kep=(a,b,x)=>Math.min(1,Math.max(0,(x-a)/(b-a))),em=t=>t*t*(3-2*t);
const GOC=[35,475,770];           // góc nghỉ của bút, đàn, kim (cộng dồn vòng quay)
const D1=[.14,.42],D2=[.58,.84];  // hai đoạn biến hình
let p=-1,dich=0,chay=0,thay=false,goc=GOC[0],dai=0,L=0;
function do_(){
 L=xoay.offsetWidth;const w=san.clientWidth,h=san.clientHeight,cx=w/2,cy=h*.56,a=(GOC[2]%360)*Math.PI/180;
 const diem=(x,y)=>[cx+L/2*(x*Math.cos(a)-y*Math.sin(a)),cy+L/2*(x*Math.sin(a)+y*Math.cos(a))];
 const m=diem(-.835,-.012),b=[cx-L*.27,cy+L*.29],r=L*.16; // khe móc, tâm cuộn len
 const d=`M${b[0]-r*.1} ${b[1]-r*.9}C${b[0]-L*.1} ${b[1]-L*.34} ${m[0]-L*.2} ${m[1]+L*.16} ${m[0]} ${m[1]}S${m[0]+L*.3} ${m[1]-L*.02} ${m[0]+L*.27} ${m[1]+L*.13}`;
 soi.forEach(x=>x.setAttribute('d',d));dai=soi[0].getTotalLength();soi[0].style.strokeDasharray=dai;
}
function ve(){
 const a=kep(...D1,p),b=kep(...D2,p),ea=em(a),eb=em(b),w1=em(kep(.3,.75,a)),w2=em(kep(.3,.75,b));
 let g=GOC[0]+(GOC[1]-GOC[0])*ea+(GOC[2]-GOC[1])*eb;if(it.matches)g=b>.5?GOC[2]:a>.5?GOC[1]:GOC[0];
 const nhanh=Math.max(Math.sin(a*Math.PI),Math.sin(b*Math.PI));goc=g;
 xoay.style.transform=`translateY(${-Math.sin(p*9)*4}px) rotate(${g}deg) scale(${1-.08*nhanh})`;
 // mỗi hình hiện từ "trai" tới "phai" theo chiều dài, hình sau quét lên hình trước
 [[w1,1],[w2,w1],[0,w2]].forEach(([tu,den],i)=>{const s=hinh[i].style,co=den-tu>.001&&den>0;s.visibility=co?'visible':'hidden';if(co)s.clipPath=`inset(-5% ${(1-den)*100}% -5% ${tu*100}%)`});
 const w=w2>0?w2:w1,dang=w>0&&w<1;sang.style.opacity=dang?Math.sin(w*Math.PI)*.95:0;if(dang)sang.style.transform=`translateX(${w*L}px)`;
 vet.style.opacity=it.matches?0:nhanh*.8;
 const c=em(kep(.76,.92,p));cuon.style.visibility=c>0?'visible':'hidden';cuon.style.transform=`translate(${-L*.27-(1-c)*L*1.1}px,${L*.29}px) rotate(${(c-1)*330}deg)`;
 const d=em(kep(.88,.99,p));soi.forEach(x=>x.style.visibility=d>0?'visible':'hidden');soi[0].style.strokeDashoffset=dai*(1-d);
 soi[1].style.opacity=d;soi[1].style.strokeDasharray='4 6';soi[1].style.visibility=d>.97?'visible':'hidden';
 const hien=[1-kep(.15,.24,p),kep(.34,.43,p)*(1-kep(.58,.66,p)),kep(.76,.85,p)];
 theo.forEach(x=>{const o=hien[x.dataset.c];x.style.opacity=o;x.style.visibility=o>.02?'visible':'hidden';if(x.parentNode.className==='bien-chu')x.style.transform=`translateY(${(1-o)*14}px)`});
}
function nhip(){
 const r=S.getBoundingClientRect(),cao=r.height-san.clientHeight;dich=Math.min(1,Math.max(0,-r.top/cao));
 if(p<0||it.matches)p=dich;else p+=(dich-p)*.16;
 if(Math.abs(dich-p)<.0004)p=dich;
 ve();chay=thay&&p!==dich?requestAnimationFrame(nhip):0;
}
const goi=()=>{if(thay&&!chay)chay=requestAnimationFrame(nhip)};
new IntersectionObserver(e=>{thay=e[0].isIntersecting;if(thay){do_();goi()}}).observe(S);
addEventListener('scroll',goi,{passive:true});addEventListener('resize',()=>{if(thay){do_();goi()}});
p=0;do_();ve();p=-1;
})();
