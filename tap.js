/* Bộ điều khiển tập trick dưới video YouTube: rà từng khung, lặp đoạn, lật gương, tốc độ */
(()=>{
const FRAME=1/30,RATES=[.25,.5,.75,1];
const css=`
.tap{--c:#38e1ff;--p:#ff3d9a;box-sizing:border-box;max-width:max(320px,calc(56vh * 16 / 9));margin:0 auto 22px;padding:12px 14px 10px;border-radius:18px;background:linear-gradient(180deg,#1b1947,#121034);border:1px solid #ffffff14;box-shadow:0 14px 34px #0006;color:#fff;font-family:Inter,system-ui,sans-serif;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.tap *{box-sizing:border-box}.tap button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}.tap button:focus-visible,.tap [tabindex]:focus-visible{outline:2px solid var(--c);outline-offset:2px}
.tap svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;display:block}
.tap .tap-line{display:flex;align-items:center;gap:10px;font-size:12px;color:#b9b6e0;font-variant-numeric:tabular-nums}.tap .tap-line span{min-width:46px}.tap .tap-line span:last-child{text-align:right}
.tap .tap-track{position:relative;flex:1;height:30px;touch-action:none;cursor:pointer}.tap .tap-track:before{content:"";position:absolute;inset:13px 0;border-radius:4px;background:#ffffff1f}
.tap .tap-fill{position:absolute;left:0;top:13px;height:4px;border-radius:4px;background:var(--p)}.tap .tap-dot{position:absolute;top:8px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#fff;box-shadow:0 2px 6px #0008}
.tap .tap-zone{position:absolute;top:5px;height:20px;background:#38e1ff2e;border-radius:5px;display:none}.tap .tap-h{position:absolute;top:1px;width:12px;height:28px;margin-left:-6px;border-radius:5px;background:var(--c);display:none;touch-action:none}.tap .tap-h:before{content:"";position:absolute;inset:-6px -12px}.tap .tap-h:after{content:"";position:absolute;left:5px;top:9px;width:2px;height:10px;background:#0b0a24;border-radius:2px}
.tap.loop .tap-zone,.tap.loop .tap-h,.tap.mark .tap-h.a{display:block}.tap.loop .tap-fill{background:transparent}
.tap .tap-jog{position:relative;height:38px;margin:6px 0 10px;border-radius:10px;overflow:hidden;background:#0a0922;touch-action:none;cursor:ew-resize}
.tap .tap-ticks{position:absolute;inset:0;background-image:repeating-linear-gradient(90deg,#ffffff38 0 1px,transparent 1px 10px),repeating-linear-gradient(90deg,#ffffffa0 0 2px,transparent 2px 50px);background-size:50px 12px,50px 20px;background-repeat:repeat-x;background-position:0 13px,0 9px;-webkit-mask:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);mask:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)}
.tap .tap-jog:after{content:"";position:absolute;left:50%;top:5px;bottom:5px;width:3px;margin-left:-1.5px;border-radius:3px;background:var(--p)}
.tap .tap-row{display:grid;grid-template-columns:1fr auto 1fr;align-items:center}.tap .tap-row>div{display:flex;align-items:center;gap:4px}.tap .tap-row>div:last-child{justify-content:flex-end}.tap .tap-mid{gap:10px!important}
.tap .tap-i{min-width:52px;height:50px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#d9d7f5;font-size:11px;font-weight:600;line-height:1}.tap .tap-i.on{color:var(--c);background:#38e1ff1a}.tap .tap-i.wait{color:#ffd23f;background:#ffd23f1a}
.tap .tap-f{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:#ffffff12}.tap .tap-f:active{background:#ffffff2b}.tap .tap-play{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:var(--p);box-shadow:0 6px 18px #ff3d9a55}.tap .tap-play svg{fill:#fff;stroke:#fff;width:24px;height:24px}
.tap .tap-r{min-width:52px;height:50px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:11px;font-weight:600;color:#d9d7f5;line-height:1}.tap .tap-r b{font-size:16px}.tap .tap-r.on{color:var(--c)}
.tap .tap-rates{display:none;gap:4px;margin-top:10px;padding:4px;border-radius:12px;background:#0a0922}.tap .tap-rates.open{display:flex}.tap .tap-rates button{flex:1;text-align:center;padding:11px 0;border-radius:9px;font-size:14px;font-weight:600;color:#b9b6e0}.tap .tap-rates button.on{background:#ffffff1c;color:#fff}
.tap .tap-tip{margin-top:8px;text-align:center;font-size:12px;line-height:16px;min-height:16px;color:#918dc4}.tap.off .tap-row,.tap.off .tap-jog,.tap.off .tap-line{opacity:.4;pointer-events:none}
@media(max-width:350px){.tap{padding:10px 8px}.tap .tap-i,.tap .tap-r{min-width:44px}.tap .tap-mid{gap:6px!important}}
h2.playing-title{position:static!important;max-width:max(320px,calc(56vh * 16 / 9));margin:0 auto 12px!important;padding:0!important;background:none!important;border:0!important;font-size:16px!important;line-height:1.4}`;
const I={loop:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',flip:'<path d="M12 3v18" stroke-dasharray="2 3"/><path d="M9 7L3 17h6zM15 7l6 10h-6z"/>',back:'<path d="M17 6l-7 6 7 6z" fill="currentColor"/><path d="M6 6v12"/>',fwd:'<path d="M7 6l7 6-7 6z" fill="currentColor"/><path d="M18 6v12"/>',play:'<path d="M8 5l11 7-11 7z"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fmt=t=>{t=Math.max(0,t||0);const m=Math.floor(t/60);return m+':'+(t-m*60).toFixed(2).padStart(5,'0')};
let api=null;const loadApi=()=>api||(api=new Promise((ok,no)=>{if(window.YT&&YT.Player)return ok();const old=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{old&&old();ok()};const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{api=null;no(new Error('api'))};document.head.append(s)}));
const idOf=u=>(String(u).match(/embed\/([\w-]{11})/)||[])[1];
const embed=(id,auto)=>'https://www.youtube.com/embed/'+id+'?enablejsapi=1&playsinline=1&rel=0'+(auto?'&autoplay=1':'')+(/^https?:/.test(location.origin)?'&origin='+encodeURIComponent(location.origin):'');
function attach(frame,opt={}){
  if(frame.__tap)return frame.__tap;
  if(!document.getElementById('tap-css')){const s=document.createElement('style');s.id='tap-css';s.textContent=css;document.head.append(s)}
  const box=document.createElement('div');box.className='tap off';box.setAttribute('role','group');box.setAttribute('aria-label','Điều khiển tập trick');
  box.innerHTML=`<div class="tap-line"><span class="n">0:00.00</span><div class="tap-track" role="slider" tabindex="0" aria-label="Thời điểm"><div class="tap-zone"></div><div class="tap-fill"></div><div class="tap-h a"></div><div class="tap-h b"></div><div class="tap-dot"></div></div><span class="e">0:00.00</span></div>
<div class="tap-jog" aria-label="Vuốt để rà từng khung hình"><div class="tap-ticks"></div></div>
<div class="tap-row"><div><button class="tap-i lp" type="button">${svg('loop')}<span>Lặp</span></button><button class="tap-i mr" type="button" aria-pressed="false">${svg('flip')}<span>Lật</span></button></div>
<div class="tap-mid"><button class="tap-f bk" type="button" aria-label="Lùi một khung hình">${svg('back')}</button><button class="tap-play" type="button" aria-label="Phát">${svg('play')}</button><button class="tap-f fw" type="button" aria-label="Tới một khung hình">${svg('fwd')}</button></div>
<div><button class="tap-r" type="button" aria-expanded="false"><b>1×</b><span>Tốc độ</span></button></div></div>
<div class="tap-rates">${RATES.map(r=>`<button type="button" data-r="${r}">${r}×</button>`).join('')}</div><div class="tap-tip" role="status"></div>`;
  const hold_=opt.after||frame.closest('.video-player,.playlist-frame')||frame,nx=hold_.nextElementSibling;(nx&&nx.matches('h2.playing-title,h3[id$="vtitle"]')?nx:hold_).after(box);
  const $=s=>box.querySelector(s),TIP='Vuốt dải vạch để rà từng khung hình',tipEl=$('.tap-tip');let p=null,ready=false,pend=null,a=null,b=null,dur=0,rate=1,state=-1,hold=0,lv=0,la=0,cur=0,tt=0,sent=0,queued=0,busy=false;
  const tip=(t,ms)=>{clearTimeout(tt);tipEl.textContent=t;if(ms)tt=setTimeout(()=>tip(rest()),ms)},rest=()=>a!==null&&b!==null?'Kéo hai đầu xanh để chỉnh. Bấm Lặp để tắt':a!==null?'Tới cuối đoạn thì bấm Chốt':TIP;tip(TIP);
  const view=()=>{if(a!==null&&b!==null){const m=Math.max(.4,(b-a)*.35);return[Math.max(0,a-m),Math.min(dur||b+m,b+m)]}return[0,dur||1]};
  // YouTube chỉ báo giờ vài lần mỗi giây, nên tự nội suy giữa hai lần báo
  const now=()=>{const v=p.getCurrentTime()||0,n=performance.now();if(v!==lv){lv=v;la=n}return state===1?lv+Math.min(.4,(n-la)/1000*rate):lv};
  const send=()=>{sent=performance.now();queued=0;p.seekTo(cur,true)};
  function seek(t){if(!ready)return;cur=clamp(t,0,dur?dur-.03:t);hold=performance.now()+450;const w=110-(performance.now()-sent);if(w<=0)send();else if(!queued)queued=setTimeout(send,w);paint()}
  const stop=()=>{if(state===1||state===3){p.pauseVideo();state=2;playIcon()}};
  const playIcon=()=>{const on=state===1||state===3;$('.tap-play').innerHTML=svg(on?'pause':'play');$('.tap-play').setAttribute('aria-label',on?'Dừng':'Phát')};
  function paint(){const[x,y]=view(),f=t=>clamp((t-x)/(y-x),0,1)*100+'%';$('.tap-dot').style.left=$('.tap-fill').style.width=f(cur);$('.n').textContent=fmt(cur);$('.e').textContent=fmt(a!==null&&b!==null?b:dur);
    const k=-(cur/FRAME)*10;$('.tap-ticks').style.backgroundPositionX=`calc(50% + ${k%50}px)`;
    if(a!==null)$('.tap-h.a').style.left=f(a);if(b!==null){$('.tap-h.b').style.left=f(b);$('.tap-zone').style.left=f(a);$('.tap-zone').style.width=`calc(${f(b)} - ${f(a)})`}
    const tr=$('.tap-track');tr.setAttribute('aria-valuemin',x.toFixed(1));tr.setAttribute('aria-valuemax',y.toFixed(1));tr.setAttribute('aria-valuenow',cur.toFixed(1))}
  function loopUI(){const l=$('.lp'),w=a!==null&&b===null,on=b!==null;l.classList.toggle('wait',w);l.classList.toggle('on',on);l.lastElementChild.textContent=w?'Chốt':'Lặp';box.classList.toggle('loop',on);box.classList.toggle('mark',w);tip(rest());paint()}
  function setRate(r){rate=r;if(ready)p.setPlaybackRate(r);$('.tap-r b').textContent=r+'×';$('.tap-r').classList.toggle('on',r!==1);box.querySelectorAll('.tap-rates button').forEach(x=>x.classList.toggle('on',+x.dataset.r===r))}
  function flip(v){frame.style.transform=v?'scaleX(-1)':'';$('.mr').classList.toggle('on',v);$('.mr').setAttribute('aria-pressed',v)}
  function reset(){a=b=null;dur=0;cur=lv=0;loopUI()}
  setRate(1);
  setInterval(()=>{if(!ready||busy||document.hidden)return;if(state===1&&!frame.offsetParent){stop();return}if(!dur)dur=p.getDuration()||0;if(performance.now()<hold||queued)return;const t=now();if(a!==null&&b!==null&&state===1&&(t>=b||t<a-.5)){seek(a);return}cur=t;paint()},33);
  $('.tap-play').onclick=()=>{if(!ready)return;if(state===1||state===3)p.pauseVideo();else p.playVideo()};
  $('.lp').onclick=()=>{if(!ready)return;if(a===null)a=cur;else if(b===null){let t=cur;if(t<a)[a,t]=[t,a];if(t-a<.15){tip('Điểm cuối phải cách điểm đầu một chút',2200);return}b=t;loopUI();seek(a);p.playVideo();return}else a=b=null;loopUI()};
  $('.mr').onclick=()=>flip(!$('.mr').classList.contains('on'));
  $('.tap-r').onclick=()=>{const o=$('.tap-rates').classList.toggle('open');$('.tap-r').setAttribute('aria-expanded',o)};
  $('.tap-rates').onclick=e=>{const r=+e.target.dataset.r;if(!r)return;setRate(r);$('.tap-rates').classList.remove('open');$('.tap-r').setAttribute('aria-expanded',false)};
  // bấm: 1 khung; giữ: chạy từng khung chậm
  for(const[s,d]of[['.bk',-1],['.fw',1]]){const el=$(s);let t1,t2;const off=()=>{clearTimeout(t1);clearInterval(t2)},go=()=>seek(cur+d*FRAME);el.onpointerdown=e=>{if(!ready)return;el.setPointerCapture(e.pointerId);stop();go();off();t1=setTimeout(()=>{t2=setInterval(go,130)},380)};el.onpointerup=el.onpointercancel=off;el.oncontextmenu=e=>e.preventDefault();el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();stop();go()}}}
  {const j=$('.tap-jog');let x0=null,t0=0;j.onpointerdown=e=>{if(!ready)return;j.setPointerCapture(e.pointerId);stop();x0=e.clientX;t0=cur;busy=true};j.onpointermove=e=>{if(x0===null)return;seek(t0-Math.round((e.clientX-x0)/10)*FRAME)};j.onpointerup=j.onpointercancel=()=>{if(x0===null)return;x0=null;busy=false}}
  {const tr=$('.tap-track'),at=e=>{const r=tr.getBoundingClientRect(),[x,y]=view();return x+clamp((e.clientX-r.left)/r.width,0,1)*(y-x)};let m=null,vw=null;
    const atv=e=>{const r=tr.getBoundingClientRect();return vw[0]+clamp((e.clientX-r.left)/r.width,0,1)*(vw[1]-vw[0])};
    tr.onpointerdown=e=>{if(!ready)return;tr.setPointerCapture(e.pointerId);busy=true;vw=view();m=e.target.classList.contains('tap-h')&&b!==null?(e.target.classList.contains('a')?'a':'b'):'t';if(m==='t')seek(at(e));else stop()};
    tr.onpointermove=e=>{if(!m)return;const t=atv(e);if(m==='t')seek(t);else if(m==='a'){a=clamp(t,0,b-.15);seek(a)}else{b=clamp(t,a+.15,dur||t);seek(b)}};
    tr.onpointerup=tr.onpointercancel=()=>{if(!m)return;const h=m!=='t';m=null;busy=false;if(h){seek(a);p.playVideo()}paint()};
    tr.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&ready){e.preventDefault();stop();seek(cur+d*FRAME)}}}
  const real=()=>frame.getAttribute('src')||'';
  function load(id,auto=true){reset();if(ready){p.loadVideoById(id);return}if(p){pend=id;setTimeout(()=>{if(pend===id&&!ready){pend=null;frame.setAttribute('src',embed(id,auto))}},4000)}else frame.setAttribute('src',embed(id,auto))}
  // các nút chọn video cũ của web vẫn đặt .src như trước, ở đây chuyển thành lệnh cho trình phát
  Object.defineProperty(frame,'src',{configurable:true,get:real,set:v=>{const id=idOf(v);id?load(id):frame.setAttribute('src',v)}});
  let began=false;
  async function begin(){if(began)return;began=true;const id=idOf(real());if(id&&!/enablejsapi=1/.test(real()))frame.setAttribute('src',embed(id,/autoplay=1/.test(real())));
    try{await loadApi()}catch(e){began=false;tip('Chưa kết nối được YouTube để bật các nút này');return}
    p=new YT.Player(frame,{events:{onReady(){ready=true;box.classList.remove('off');dur=p.getDuration()||0;if(pend){const x=pend;pend=null;p.loadVideoById(x)}setRate(rate);paint()},
      onStateChange(e){state=e.data;if(state===1){const d=p.getDuration();if(d)dur=d;if(rate!==1)p.setPlaybackRate(rate)}if(state===0&&b!==null){seek(a);p.playVideo()}playIcon()},
      onError(e){const m=[101,150].includes(e.data)?'Chủ video không cho phát ở trang khác':e.data===100?'Video đã bị xoá hoặc để riêng tư':'Không mở được video này';tip(m);opt.onError&&opt.onError(m)}}})}
  new IntersectionObserver((es,o)=>{if(es.some(x=>x.isIntersecting)){o.disconnect();begin()}},{rootMargin:'200px'}).observe(frame);
  return frame.__tap={load,box,flip}}
window.Tap={attach,embed};
['basic','advanced','linkage','mod','playdna','playneko'].forEach(k=>{const f=document.getElementById(k+'-iframe');if(f)attach(f)});
})();
