/* Bộ điều khiển tập trick dưới video YouTube: rà từng khung, nhảy nửa giây, chậm tới 0.05×, lật gương, dán link khác */
(()=>{
const FRAME=1/30,RATES=[.05,.1,.25,.5,1],HOP=.5;
const css=`
.tap{--c:var(--acc);--p:var(--pink);box-sizing:border-box;max-width:max(320px,calc(56vh * 16 / 9));margin:0 auto 22px;padding:12px 14px 10px;border-radius:18px;background:linear-gradient(180deg,var(--hi),var(--panel));border:1px solid rgba(var(--t),0.08);box-shadow:0 14px 34px #0006;color:var(--ink);font-family:inherit;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.tap *{box-sizing:border-box}.tap button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}.tap button:focus-visible,.tap [tabindex]:focus-visible{outline:2px solid var(--c);outline-offset:2px}
.tap svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;display:block}
.tap .tap-line{display:flex;align-items:center;gap:10px;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}.tap .tap-line span{min-width:46px}.tap .tap-line span:last-child{text-align:right}
.tap .tap-track{position:relative;flex:1;height:30px;touch-action:none;cursor:pointer}.tap .tap-track:before{content:"";position:absolute;inset:13px 0;border-radius:4px;background:rgba(var(--t),0.12)}
.tap .tap-fill{position:absolute;left:0;top:13px;height:4px;border-radius:4px;background:var(--p)}.tap .tap-dot{position:absolute;top:8px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#fff;box-shadow:0 2px 6px #0008}
.tap .tap-jog{position:relative;height:38px;margin:6px 0 10px;border-radius:10px;overflow:hidden;background:var(--well);touch-action:none;cursor:ew-resize}
.tap .tap-ticks{position:absolute;inset:0;background-image:repeating-linear-gradient(90deg,rgba(var(--t),0.22) 0 1px,transparent 1px 10px),repeating-linear-gradient(90deg,rgba(var(--t),0.63) 0 2px,transparent 2px 50px);background-size:50px 12px,50px 20px;background-repeat:repeat-x;background-position:0 13px,0 9px;-webkit-mask:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);mask:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)}
.tap .tap-jog:after{content:"";position:absolute;left:50%;top:5px;bottom:5px;width:3px;margin-left:-1.5px;border-radius:3px;background:var(--p)}
.tap .tap-row{display:flex;align-items:center;justify-content:center;gap:10px}
.tap .tap-f{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:rgba(var(--t),0.07);font-size:13px;font-weight:700;font-variant-numeric:tabular-nums}.tap .tap-f:active{background:rgba(var(--t),0.17)}.tap .tap-play{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;background:var(--p);box-shadow:0 6px 18px #ff4f9f55}.tap .tap-play svg{fill:#fff;stroke:#fff;width:24px;height:24px}
.tap .tap-tools{display:flex;gap:6px;margin-top:12px}.tap .tap-t{flex:1;min-width:0;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:7px;background:rgba(var(--t),0.05);font-size:13px;font-weight:600;color:var(--ink);white-space:nowrap}.tap .tap-t svg{width:18px;height:18px}.tap .tap-t b{font-size:14px}.tap .tap-t.on{color:var(--c);background:#ff8cc01f}
.tap .tap-rates{display:none;gap:4px;margin-top:8px;padding:4px;border-radius:12px;background:var(--well)}.tap .tap-rates.open{display:flex}.tap .tap-rates button{flex:1;text-align:center;padding:11px 0;border-radius:9px;font-size:14px;font-weight:600;color:var(--muted)}.tap .tap-rates button.on{background:rgba(var(--t),0.11);color:var(--ink)}
.tap .tap-link{display:none;gap:6px;margin-top:8px;padding:4px;border-radius:12px;background:var(--well)}.tap .tap-link.open{display:flex}.tap .tap-link input{all:unset;flex:1;min-width:0;padding:9px 10px;font-size:16px;color:var(--ink);user-select:text;-webkit-user-select:text}.tap .tap-link input::placeholder{color:var(--muted)}.tap .tap-link button{padding:0 18px;border-radius:9px;background:var(--p);font-size:14px;font-weight:700}
.tap .tap-tip{margin-top:8px;text-align:center;font-size:12px;line-height:16px;min-height:16px;color:var(--muted)}.tap.off .tap-row,.tap.off .tap-jog,.tap.off .tap-line{opacity:.4;pointer-events:none}
@media(max-width:350px){.tap{padding:10px 8px}.tap .tap-row{gap:6px}.tap .tap-f{width:44px;height:44px}.tap .tap-t{font-size:12px;gap:5px}}
h2.playing-title{position:static!important;max-width:max(320px,calc(56vh * 16 / 9));margin:0 auto 12px!important;padding:0!important;background:none!important;border:0!important;font-size:16px!important;line-height:1.4}`;
const I={link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1.500 1.500"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1.500-1.500"/>',speed:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 14l4-5"/>',flip:'<path d="M12 3v18" stroke-dasharray="2 3"/><path d="M9 7L3 17h6zM15 7l6 10h-6z"/>',back:'<path d="M17 6l-7 6 7 6z" fill="currentColor"/><path d="M6 6v12"/>',fwd:'<path d="M7 6l7 6-7 6z" fill="currentColor"/><path d="M18 6v12"/>',play:'<path d="M8 5l11 7-11 7z"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fmt=t=>{t=Math.max(0,t||0);const m=Math.floor(t/60);return m+':'+(t-m*60).toFixed(2).padStart(5,'0')};
let api=null;const loadApi=()=>api||(api=new Promise((ok,no)=>{if(window.YT&&YT.Player)return ok();const old=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{old&&old();ok()};const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{api=null;no(new Error('api'))};document.head.append(s)}));
const idOf=u=>(String(u).match(/embed\/([\w-]{11})/)||[])[1];
const embed=(id,auto)=>'https://www.youtube.com/embed/'+id+'?enablejsapi=1&playsinline=1&rel=0'+(auto?'&autoplay=1':'')+(/^https?:/.test(location.origin)?'&origin='+encodeURIComponent(location.origin):'');
const ok11=v=>/^[\w-]{11}/.test(v||'')?v.slice(0,11):null;
function linkId(s){s=(s||'').trim();if(/^[\w-]{11}$/.test(s))return s;try{const u=new URL(/^https?:/i.test(s)?s:'https://'+s),h=u.hostname.replace(/^(www|m|music)\./,'');if(h==='youtu.be')return ok11(u.pathname.slice(1));if(h==='youtube.com'||h==='youtube-nocookie.com')return ok11(u.searchParams.get('v')||(u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{11})/)||[])[1])}catch(e){}return null}
const linkWhy=s=>/tiktok|facebook|fb\.watch|instagram/i.test(s)?'Hiện chỉ mở được link YouTube':'Link này không đúng dạng YouTube';
function attach(frame,opt={}){
  if(frame.__tap)return frame.__tap;
  if(!document.getElementById('tap-css')){const s=document.createElement('style');s.id='tap-css';s.textContent=css;document.head.append(s)}
  const box=document.createElement('div');box.className='tap off';box.setAttribute('role','group');box.setAttribute('aria-label','Điều khiển tập trick');
  box.innerHTML=`<div class="tap-line"><span class="n">0:00.00</span><div class="tap-track" role="slider" tabindex="0" aria-label="Thời điểm"><div class="tap-fill"></div><div class="tap-dot"></div></div><span class="e">0:00.00</span></div>
<div class="tap-jog" aria-label="Vuốt để xem từng khung hình"><div class="tap-ticks"></div></div>
<div class="tap-row"><button class="tap-f hb" type="button" aria-label="Lùi nửa giây">−0.5</button><button class="tap-f bk" type="button" aria-label="Lùi một khung hình">${svg('back')}</button><button class="tap-play" type="button" aria-label="Phát">${svg('play')}</button><button class="tap-f fw" type="button" aria-label="Tới một khung hình">${svg('fwd')}</button><button class="tap-f hf" type="button" aria-label="Tới nửa giây">+0.5</button></div>
<div class="tap-tools"><button class="tap-t mr" type="button" aria-pressed="false">${svg('flip')}<span>Lật hình</span></button><button class="tap-t rt" type="button" aria-expanded="false">${svg('speed')}<b>1×</b></button>${opt.noLink?'':`<button class="tap-t lk" type="button" aria-expanded="false">${svg('link')}<span>Dán link</span></button>`}</div>
<div class="tap-rates">${RATES.map(r=>`<button type="button" data-r="${r}">${r}×</button>`).join('')}</div><form class="tap-link"><input type="text" inputmode="url" autocomplete="off" placeholder="Dán link YouTube khác" aria-label="Link YouTube khác"><button type="submit">Mở</button></form><div class="tap-tip" role="status"></div>`;
  // thu gọn sẵn cho đỡ chiếm chỗ, mở một lần thì lần sau vẫn mở. Trang Tập theo video luôn mở
  if(!opt.noLink){let o=false;try{o=localStorage.getItem('neko-tap')==='mo'}catch(e){}
    const m=document.createElement('button');m.type='button';m.className='tap-more';const put=()=>{box.classList.toggle('mini',!o);m.setAttribute('aria-expanded',o);m.innerHTML=svg('speed')+'<span>Công cụ luyện tập<small>Tốc độ, lật hình, từng khung hình</small></span><i>'+(o?'−':'+')+'</i>'};
    m.onclick=()=>{o=!o;put();try{localStorage.setItem('neko-tap',o?'mo':'gon')}catch(e){}};box.prepend(m);put()}
  const hold_=opt.after||frame.closest('.video-player,.playlist-frame')||frame,nx=hold_.nextElementSibling;(nx&&nx.matches('h2.playing-title,h3[id$="vtitle"]')?nx:hold_).after(box);
  const $=s=>box.querySelector(s),TIP='Vuốt thanh vạch để xem từng khung hình',tipEl=$('.tap-tip');let p=null,ready=false,pend=null,dur=0,rate=1,state=-1,hold=0,lv=0,la=0,cur=0,tt=0,sent=0,queued=0,busy=false,sim=0,hush=false;
  const tip=(t,ms)=>{clearTimeout(tt);tipEl.textContent=t;if(ms)tt=setTimeout(()=>tip(TIP),ms)};tip(TIP);
  const view=()=>[0,dur||1];
  // YouTube chỉ báo giờ vài lần mỗi giây, nên tự nội suy giữa hai lần báo
  const now=()=>{const v=p.getCurrentTime()||0,n=performance.now();if(v!==lv){lv=v;la=n}return state===1?lv+Math.min(.4,(n-la)/1000*rate):lv};
  const send=()=>{sent=performance.now();queued=0;p.seekTo(cur,true)};
  function seek(t){if(!ready)return;cur=clamp(t,0,dur?dur-.03:t);hold=performance.now()+450;const w=110-(performance.now()-sent);if(w<=0)send();else if(!queued)queued=setTimeout(send,w);paint()}
  const simOff=()=>{clearInterval(sim);sim=0},stop=()=>{simOff();hush=true;if(state===1||state===3){p.pauseVideo();state=2}playIcon()};
  // dưới 0.25× YouTube không hỗ trợ: dừng video rồi tự nhảy từng khung theo nhịp
  const simOn=()=>{stop();sim=setInterval(()=>{if(busy||document.hidden)return;if(!frame.offsetParent||(dur&&cur>=dur-.1)){stop();return}seek(cur+FRAME)},1000*FRAME/rate);playIcon()},play=()=>{if(rate<.25)simOn();else{hush=false;p.playVideo()}};
  const playIcon=()=>{const on=!!sim||state===1||state===3;$('.tap-play').innerHTML=svg(on?'pause':'play');$('.tap-play').setAttribute('aria-label',on?'Dừng':'Phát')};
  function paint(){const[x,y]=view(),f=t=>clamp((t-x)/(y-x),0,1)*100+'%';$('.tap-dot').style.left=$('.tap-fill').style.width=f(cur);$('.n').textContent=fmt(cur);$('.e').textContent=fmt(dur);
    const k=-(cur/FRAME)*10;$('.tap-ticks').style.backgroundPositionX=`calc(50% + ${k%50}px)`;
    const tr=$('.tap-track');tr.setAttribute('aria-valuemin',x.toFixed(1));tr.setAttribute('aria-valuemax',y.toFixed(1));tr.setAttribute('aria-valuenow',cur.toFixed(1))}
  function setRate(r){const was=!!sim||state===1||state===3;rate=r;if(ready){if(r>=.25)p.setPlaybackRate(r);if(was){simOff();play()}}$('.rt b').textContent=r+'×';$('.rt').classList.toggle('on',r!==1);box.querySelectorAll('.tap-rates button').forEach(x=>x.classList.toggle('on',+x.dataset.r===r));tip(r<.25?'Chậm từng khung hình, không có tiếng':TIP)}
  function flip(v){frame.style.transform=v?'scaleX(-1)':'';$('.mr').classList.toggle('on',v);$('.mr').setAttribute('aria-pressed',v)}
  function reset(){simOff();hush=false;dur=0;cur=lv=0;playIcon();paint()}
  setRate(1);
  setInterval(()=>{if(!ready||busy||document.hidden)return;if(state===1&&!frame.offsetParent){stop();return}if(!dur)dur=p.getDuration()||0;if(performance.now()<hold||queued||sim)return;const t=now();cur=t;paint()},33);
  $('.tap-play').onclick=()=>{if(!ready)return;sim||state===1||state===3?stop():play()};
  $('.hb').onclick=()=>seek(cur-HOP);$('.hf').onclick=()=>seek(cur+HOP);
  $('.mr').onclick=()=>flip(!$('.mr').classList.contains('on'));
  const panel=n=>{for(const[k,bt]of[['.tap-rates','.rt'],['.tap-link','.lk']]){const o=k===n&&!$(k).classList.contains('open');$(k).classList.toggle('open',o);$(bt)&&$(bt).setAttribute('aria-expanded',o)}};
  $('.rt').onclick=()=>panel('.tap-rates');
  $('.tap-rates').onclick=e=>{const r=+e.target.dataset.r;if(r){setRate(r);panel('')}};
  if(!opt.noLink){const f=$('.tap-link'),inp=f.querySelector('input');$('.lk').onclick=()=>{panel('.tap-link');if(f.classList.contains('open')){inp.value='';inp.focus({preventScroll:true});box.scrollIntoView({block:'center',behavior:'smooth'})}};
    f.onsubmit=e=>{e.preventDefault();const id=linkId(inp.value);if(!id){tip(linkWhy(inp.value),3500);return}inp.blur();panel('');load(id);const pg=frame.closest('.page'),t=pg&&pg.querySelector('.playing-title,h3[id$="vtitle"]');if(t)t.textContent='Đang phát: video từ link của bạn'};
    inp.onpaste=()=>setTimeout(()=>{if(linkId(inp.value))f.requestSubmit()})}
  // bấm: 1 khung; giữ: chạy từng khung chậm
  for(const[s,d]of[['.bk',-1],['.fw',1]]){const el=$(s);let t1,t2;const off=()=>{clearTimeout(t1);clearInterval(t2)},go=()=>seek(cur+d*FRAME);el.onpointerdown=e=>{if(!ready)return;el.setPointerCapture(e.pointerId);stop();go();off();t1=setTimeout(()=>{t2=setInterval(go,130)},380)};el.onpointerup=el.onpointercancel=off;el.oncontextmenu=e=>e.preventDefault();el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();stop();go()}}}
  {const j=$('.tap-jog');let x0=null,t0=0;j.onpointerdown=e=>{if(!ready)return;j.setPointerCapture(e.pointerId);stop();x0=e.clientX;t0=cur;busy=true};j.onpointermove=e=>{if(x0===null)return;seek(t0-Math.round((e.clientX-x0)/10)*FRAME)};j.onpointerup=j.onpointercancel=()=>{if(x0===null)return;x0=null;busy=false}}
  {const tr=$('.tap-track'),at=e=>{const r=tr.getBoundingClientRect(),[x,y]=view();return x+clamp((e.clientX-r.left)/r.width,0,1)*(y-x)};let m=null;
    tr.onpointerdown=e=>{if(!ready)return;tr.setPointerCapture(e.pointerId);busy=m=true;seek(at(e))};tr.onpointermove=e=>{if(m)seek(at(e))};tr.onpointerup=tr.onpointercancel=()=>{m=null;busy=false};
    tr.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&ready){e.preventDefault();stop();seek(cur+d*FRAME)}}}
  const real=()=>frame.getAttribute('src')||'';
  function load(id,auto=true){reset();if(ready){p.loadVideoById(id);return}if(p){pend=id;setTimeout(()=>{if(pend===id&&!ready){pend=null;frame.setAttribute('src',embed(id,auto))}},4000)}else frame.setAttribute('src',embed(id,auto))}
  // các nút chọn video cũ của web vẫn đặt .src như trước, ở đây chuyển thành lệnh cho trình phát
  Object.defineProperty(frame,'src',{configurable:true,get:real,set:v=>{const id=idOf(v);id?load(id):frame.setAttribute('src',v)}});
  let began=false;
  async function begin(){if(began)return;began=true;const id=idOf(real());if(id&&!/enablejsapi=1/.test(real())){
    // gỡ khung ra rồi mới đổi địa chỉ, không thì trình duyệt ghi thêm một bước và nút Back phải bấm hai lần
    const u=embed(id,/autoplay=1/.test(real())),w=frame.parentNode,n=frame.nextSibling;frame.remove();frame.setAttribute('src',u);w.insertBefore(frame,n)};
    try{await loadApi()}catch(e){began=false;tip('Chưa kết nối được YouTube để bật các nút này');return}
    p=new YT.Player(frame,{events:{onReady(){ready=true;box.classList.remove('off');dur=p.getDuration()||0;if(pend){const x=pend;pend=null;p.loadVideoById(x)}setRate(rate);paint()},
      onStateChange(e){state=e.data;if(state===1){const d=p.getDuration();if(d)dur=d;if(rate>=.25&&rate!==1)p.setPlaybackRate(rate)}if(state===1&&hush){if(sim||performance.now()<hold+1200){p.pauseVideo();state=2}else hush=false}if(state===1&&rate<.25)simOn();playIcon()},
      onError(e){const m=[101,150].includes(e.data)?'Chủ video không cho phát ở trang khác':e.data===100?'Video đã bị xoá hoặc để riêng tư':'Không mở được video này';tip(m);opt.onError&&opt.onError(m)}}})}
  new IntersectionObserver((es,o)=>{if(es.some(x=>x.isIntersecting)){o.disconnect();begin()}},{rootMargin:'200px'}).observe(frame);
  return frame.__tap={load,box,flip}}
window.Tap={attach,embed,linkId,linkWhy};
['basic','advanced','linkage','mod','playdna','playneko'].forEach(k=>{const f=document.getElementById(k+'-iframe');if(f)attach(f)});
})();
