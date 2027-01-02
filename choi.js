/* Trình phát và các khối vẽ dùng chung cho kien-thuc.html và noi-hop-am.html */
(()=>{
const G=window.Guitar,M=window.Nhac,STD=M.STD,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const isShape=t=>/^[x\d]{6}$/.test(t)||/^(x|\d+)(-(x|\d+)){5}$/.test(t);
// tên hợp âm hoặc thế bấm thành thế bấm
const the=t=>{if(isShape(t))return G.shape(t);const p=G.parse(t);return G.voicings(p.root,p.types[0],G.TUNINGS[0],p.bass)[0].s};
const gay=(sh,at,vel=.75,o=0,len=0)=>sh.map((f,s)=>f<0?null:{s:s+o,m:STD[s]+f,vel,len}).filter(Boolean).map((e,k)=>({...e,at:at+k*.016}));

// ===== Phát =====
// ev: [{at, s, m, vel, len}] là tiếng, [{at, el, ms}] là chỗ sáng, [{at, fn}] là việc cần làm
let run=0,tag=0,nut=null,cu='';
const sang=(e,ms)=>{if(!e)return;e.classList.add('hit');setTimeout(()=>e.classList.remove('hit'),ms)};
function dung(){if(!run)return;clearInterval(run);run=0;tag++;G.hush();document.querySelectorAll('.hit').forEach(e=>e.classList.remove('hit'));tra()}
function tra(){if(nut){nut.setAttribute('aria-pressed','false');if(cu)nut.textContent=cu}nut=null;cu=''}
/* nút đang phát mà bấm lại thì dừng. Trả về true nếu bắt đầu phát */
function phat(ev,dai,btn,o={}){const same=run&&btn&&nut==btn;dung();if(same)return false;G.unlock();const me=++tag;nut=btn||null;if(btn&&o.chu){cu=btn.textContent;btn.textContent='Dừng'}if(btn)btn.setAttribute('aria-pressed','true');
  ev=ev.slice().sort((a,b)=>a.at-b.at);let i=0,t0=G.now()+.1;
  const step=()=>{if(me!=tag)return;const now=G.now();if(i<ev.length&&t0+ev[i].at<now-.5)t0=now-ev[i].at;
    while(i<ev.length&&t0+ev[i].at<now+.16){const e=ev[i++],w=Math.max(0,t0+e.at-now);if(e.m!=null)G.pluck(e.s,e.m,w,e.vel,e.len||0);else setTimeout(()=>{if(me!=tag)return;if(e.fn)e.fn();else sang(typeof e.el=='function'?e.el():e.el,e.ms)},w*1000)}
    if(i>=ev.length&&now>t0+dai-(o.lap?.16:0)){if(o.lap&&o.lap()){t0+=dai;i=0}else{clearInterval(run);run=0;tra()}}};
  run=setInterval(step,30);step();return true}
document.addEventListener('visibilitychange',()=>{if(document.hidden)dung()});

/* tiếng của nút nghe, xem đầu bai-hoc.js */
function doc(p){const ev=[];
  if(p.startsWith('n:')){const a=p.slice(2).split(' ');a.forEach((x,i)=>{const[s,f]=x.split('.').map(Number);ev.push({at:i*.5,s:6-s,m:STD[6-s]+f,vel:.85})});return[ev,a.length*.5+1]}
  if(p.startsWith('d:')){const[,r,id]=p.split(':'),pcs=M.scale(id).degs.map(d=>d.pc),r0=+r,bass=r0>=4?40+r0-4:40+r0+8,top=r0+(r0>7?48:60),up=[...pcs,12].map(x=>top+x),seq=up.concat(up.slice(0,-1).reverse());
    for(let k=0;k<seq.length;k+=8)ev.push({at:k*.3,s:10,m:bass,vel:.5},{at:k*.3,s:11,m:bass+7,vel:.3});seq.forEach((m,i)=>ev.push({at:i*.3,s:i%3,m,vel:.8}));return[ev,seq.length*.3+1.2]}
  const a=p.split(' ');a.forEach((t,i)=>ev.push(...gay(the(t),i*1.15)));return[ev,a.length*1.15+.8]}

// ===== Khối vẽ =====
/* vòng hợp âm: l là [{ten, the, ghi}] */
const vong=(ten,l)=>`<div class="vong"><div class="dau"><b>${esc(ten)}</b><button class="b" type="button" data-vong>Nghe</button></div><div class="hang">${l.map(h=>{const s=typeof h.the=='string'?G.shape(h.the):h.the;return`<button type="button" class="card" data-p="${G.text(s)}">${G.pic(s)}<b>${esc(h.ten)}</b><small>${esc(h.ghi||'')}</small></button>`}).join('')}</div></div>`;
const vd=l=>`<div class="vd">${l.map(([t,s,p])=>`<button type="button" class="card" data-p="${esc(p)}">${isShape(p)?G.pic(G.shape(p)):''}<b>${esc(t)}</b><small>${esc(s)}</small></button>`).join('')}</div>`;
const bang=r=>`<div class="bang"><table>${r.map(x=>`<tr>${x.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</table></div>`;
/* tab: hop là tên hợp âm từng ô, q là nốt {bar,k,s,f} */
const tab=(hop,q)=>`<div class="tab">${hop.map((c,i)=>`<div><div class="hd">${esc(c)}</div><div class="tg">${q.map((x,j)=>x.bar==i?`<b data-j="${j}" style="grid-area:${6-x.s}/${x.k+1}">${x.f}</b>`:'').join('')}</div></div>`).join('')}</div>`;
/* tiếng của một tab có đệm; sh là thế bấm từng ô */
function tabEv(sh,q,bpm,root,them){const d=30/bpm,ev=[];sh.forEach((s,i)=>{ev.push(...gay(s,i*8*d,.2,10),...gay(s,(i*8+4)*d,.13,10))});
  q.forEach((x,j)=>{const at=(x.bar*8+x.k)*d;ev.push({at,s:x.s,m:STD[x.s]+x.f,vel:.85},{at,el:()=>root.querySelector(`.tg b[data-j="${j}"]`),ms:d*850});if(them)them(ev,x,at,d)});return[ev,sh.length*8*d]}
/* cần đàn nằm ngang: dots [{s,f,t,c}] với c là lớp màu */
function can(dots,lo,hi){const w=46,L=lo?10:44,W=L+(hi-Math.max(lo,1)+1)*w+6,X=f=>f?L+(f-Math.max(lo,1)+.5)*w:20,Y=s=>18+(5-s)*30,a=Math.max(lo,1);let o=`<rect x="${L}" y="6" width="${W-L-6}" height="174" fill="#3a1a15"/>`;
  for(let f=a;f<=hi+1;f++)o+=`<path d="M${L+(f-a)*w} 6V180" stroke="${f==1?'#efe6cf':'#c9c4b8'}" stroke-width="${f==1?6:2}"/>`;for(const f of[3,5,7,9,15,17])if(f>=a&&f<=hi)o+=`<circle cx="${X(f)}" cy="93" r="6" fill="#dfe4e2" opacity=".35"/>`;if(a<=12&&hi>=12)o+=`<circle cx="${X(12)}" cy="63" r="6" fill="#dfe4e2" opacity=".35"/><circle cx="${X(12)}" cy="123" r="6" fill="#dfe4e2" opacity=".35"/>`;
  for(let s=0;s<6;s++)o+=`<path d="M${lo?L:38} ${Y(s)}H${W-6}" stroke="#d9b27a" stroke-width="${3-s*.35}"/>`;for(let f=a;f<=hi;f++)o+=`<text x="${X(f)}" y="198" class="so">${f}</text>`;
  for(const d of dots)o+=`<g class="d ${d.c||''}" data-n="${d.s}.${d.f}"><circle cx="${X(d.f)}" cy="${Y(d.s)}" r="14"/><text x="${X(d.f)}" y="${Y(d.s)+4.5}">${esc(d.t)}</text></g>`;
  return`<div class="can"><svg viewBox="0 0 ${W} 204" style="width:${W}px" role="img" aria-label="Cần đàn">${o}</svg></div>`}
// bấm vào thẻ hay nút nghe ở bất kỳ đâu
document.addEventListener('click',e=>{const v=e.target.closest('[data-vong]');if(v){const c=[...v.closest('.vong').querySelectorAll('.card')],ev=[];c.forEach((x,i)=>{ev.push(...gay(G.shape(x.dataset.p),i*1.3),{at:i*1.3,el:x,ms:1250})});phat(ev,c.length*1.3+.6,v,{chu:1});return}
  const d=e.target.closest('.d');if(d&&d.closest('.can')){const[s,f]=d.dataset.n.split('.').map(Number);G.unlock();G.pluck(s,STD[s]+f);sang(d,300);return}
  const b=e.target.closest('[data-p]');if(b){const[ev,n]=doc(b.dataset.p);ev.push({at:0,el:b,ms:Math.max(500,(n-.8)*1000)});phat(ev,n,b)}});
window.Choi={esc,the,gay,phat,dung,doc,vong,vd,bang,tab,tabEv,can,STD};
})();
