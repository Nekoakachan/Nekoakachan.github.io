// Ô nhỏ cuối trang chủ: bút -> đàn -> kim móc len -> bút, chỉ chạy khi đang thấy trên màn hình
(()=>{
const S=document.getElementById('bien');if(!S)return;
const q=s=>S.querySelector(s),san=q('.bien-san'),xoay=q('.bien-xoay'),hinh=[...xoay.querySelectorAll('img')],sang=q('.bien-sang'),vet=q('.bien-vet'),cuon=q('.bien-cuon'),soi=q('.bien-soi path'),loi=[null,q('#vao-nhac'),q('a')];
const it=matchMedia('(prefers-reduced-motion:reduce)');
const kep=(a,b,x)=>Math.min(1,Math.max(0,(x-a)/(b-a))),em=t=>t*t*(3-2*t);
const GOC=[35,115,50],NGHI=[1500,2600,3000],DAI=1500; // góc nghỉ, thời gian nghỉ, thời gian biến hình (ms)
let i=0,t0=0,khung=0,hen=0,thay=false,dai=0,L=0;
function do_(){
 L=xoay.offsetWidth;const c=san.clientWidth/2,d=san.clientHeight/2,a=GOC[2]*Math.PI/180,x=-.835,m=[c+L/2*x*Math.cos(a),d+L/2*x*Math.sin(a)],b=[c-L*.27,d+L*.29];
 soi.setAttribute('d',`M${b[0]} ${b[1]-L*.14}C${b[0]-L*.1} ${b[1]-L*.34} ${m[0]-L*.2} ${m[1]+L*.16} ${m[0]} ${m[1]}S${m[0]+L*.3} ${m[1]-L*.02} ${m[0]+L*.27} ${m[1]+L*.13}`);
 dai=soi.getTotalLength();soi.style.strokeDasharray=dai;
}
// đang từ hình i sang hình kế, t từ 0 tới 1
function ve(t){
 const k=(i+1)%3,e=em(t),w=em(kep(.28,.74,t)),n=Math.sin(t*Math.PI);
 xoay.style.transform=`rotate(${GOC[i]+(GOC[k]-GOC[i]+360)*e}deg) scale(${1-.07*n})`;
 hinh.forEach((h,j)=>{const s=h.style,moi=j===k&&w>0,cu=j===i&&w<1;s.visibility=moi||cu?'visible':'hidden';s.clipPath=moi?`inset(-5% ${(1-w)*100}% -5% 0)`:`inset(-5% 0 -5% ${w*100}%)`});
 sang.style.opacity=w>0&&w<1?Math.sin(w*Math.PI)*.95:0;sang.style.transform=`translateX(${w*L}px)`;vet.style.opacity=n*.8;
 const c=i===1?em(kep(.6,1,t)):i===2?1-em(kep(0,.35,t)):0,d=i===1?em(kep(.85,1,t)):i===2?1-em(kep(0,.2,t)):0;
 cuon.style.visibility=c>0?'visible':'hidden';cuon.style.transform=`translate(${-L*.27-(1-c)*L*.75}px,${L*.29}px) rotate(${(c-1)*300}deg)`;
 soi.style.visibility=d>0?'visible':'hidden';soi.style.strokeDashoffset=dai*(1-d);
 loi.forEach((x,j)=>x&&x.classList.toggle('dang',j===(t>.5?k:i)));
}
const nghi=()=>{clearTimeout(hen);if(thay&&!it.matches)hen=setTimeout(()=>{t0=performance.now();khung=requestAnimationFrame(nhip)},NGHI[i])};
function nhip(now){const t=Math.min(1,Math.max(0,(now-t0)/DAI));ve(t);if(t<1)khung=requestAnimationFrame(nhip);else{i=(i+1)%3;ve(0);khung=0;nghi()}}
// chạm vào hình nào thì sang trang của hình đó
san.onclick=()=>{if(!khung&&loi[i])loi[i].click()};
new IntersectionObserver(e=>{thay=e[0].isIntersecting;if(thay){do_();if(!khung){ve(0);nghi()}}else clearTimeout(hen)},{threshold:.4}).observe(S);
addEventListener('resize',()=>{if(S.offsetWidth){do_();if(!khung)ve(0)}});
do_();ve(0);
})();
