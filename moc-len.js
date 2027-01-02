// Điều khiển khu Len. Địa chỉ: #can-biet #mui #chart #mau, #mui-F, #chart-granny, #mau-meo
{
const $=i=>document.getElementById(i),C=LEN.C,giam=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kho={doc(k,m){try{return JSON.parse(localStorage.getItem('len-'+k))??m}catch(e){return m}},ghi(k,v){try{localStorage.setItem('len-'+k,JSON.stringify(v))}catch(e){}}};
const nut=(el,ds)=>el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',ds(b)));
const kyNho=(s,gon)=>`<svg viewBox="${gon&&s.length<3?'-12 -14 24 28':'-20 -17 40 34'}" aria-hidden="true"><g class="net">${s.map(x=>x.bo?VE.ky({...x,k:0}):VE.ky(x)).join('')}${s[0].bo?'<path d="M-1-10Q-9 0-1 10M1-10Q9 0 1 10"/>':''}</g></svg>`;
const muiCua=id=>LEN.mui.find(m=>m.id===id);
// Lời từng bước: {F} thành nút có hình ký hiệu và tên mũi
const nutMui=id=>{const m=muiCua(id);return`<button type="button" class="mk" data-mui="${id}">${m.ky?kyNho(m.ky,1):''}${m.ten.toLowerCase()}</button>`};
const loiBuoc=ds=>`<ol class="buoc lam-theo">${ds.map(t=>`<li><span>${t.replace(/\{([\w-]+)\}([.,:]?)/g,(_,i,d)=>`<span class="lien">${nutMui(i)}${d}</span>`)}</span></li>`).join('')}</ol>`;
// Chạm vào một ký hiệu trên chart: tô đậm và nói đó là mũi gì
const chamKy=(khung,noi,ten)=>{khung.addEventListener('click',e=>{const svg=e.target.closest('svg');if(!svg)return;let gan=null,d=26;for(const g of svg.querySelectorAll('[data-t]')){if(g.parentNode.classList.contains('cho'))continue;const b=g.getBoundingClientRect(),k=Math.hypot(Math.max(b.left-e.clientX,0,e.clientX-b.right),Math.max(b.top-e.clientY,0,e.clientY-b.bottom))+Math.hypot((b.left+b.right)/2-e.clientX,(b.top+b.bottom)/2-e.clientY)*.3;if(k<d){d=k;gan=g}}
  svg.querySelectorAll('.cham').forEach(g=>g.classList.remove('cham'));if(!gan)return;gan.classList.add('cham');const t=gan.dataset.t;noi.innerHTML=`<span>${ten(+gan.dataset.r)}:</span> ${nutMui(t==='cot'?'B':t)}${t==='cot'?'<span>cột 3 bính, tính là 1 mũi kép đơn</span>':''}`})};

/* ---------- ảnh thật ---------- */
const khungYt=(id,k)=>`https://img.youtube.com/vi/${id}/maxres${k}.jpg`;
const nguonAnh=a=>`Ảnh: <a href="${a.url}" target="_blank" rel="noopener">${a.ai==='Pexels'?'':a.ai+', '}${/unsplash/.test(a.url)?'Unsplash':'Pexels'}</a>`;
const anhThat=(id,ten,ghi)=>{const a=LEN.anh[id];return`<figure class="anh-that"><img src="./anh-len/${id}.jpg" alt="Ảnh chụp thật: ${ten}"><figcaption>${ghi||a.ghi} ${nguonAnh(a)}</figcaption></figure>`};
// Đặt ảnh, hoặc trình phát video khi chỗ đó không có ảnh. Giữ nguyên nếu đang hiện đúng cái đó, để video không bị ngắt
const datAnh=(o,id,ten,ghi)=>{const a=LEN.anh[id];if(o.dataset.anh===id&&o.firstChild)return;o.dataset.anh=id;if(!a.yt){o.innerHTML=anhThat(id,ten,ghi);return}o.innerHTML=`<div class="co-video"><div></div><p>${a.ghi}</p></div>`;mayVideo(o.querySelector('.co-video>div')).mo({ten,video:[a.yt]})};
const datHinh=(o,h)=>{delete o.dataset.anh;o.innerHTML=h};
$('mo-nguon').innerHTML=nguonAnh(LEN.anh.mo);

/* ---------- cần biết ---------- */
$('bang-len').innerHTML=[['1, rất mảnh','2,25 đến 3,25 mm','Ren, tất, đồ nhỏ'],['2, mảnh','3,5 đến 4,5 mm','Áo mỏng, đồ em bé'],['3, DK','4,5 đến 5,5 mm','Áo, thú bông (kim 2,5 đến 3)'],['4, worsted','5,5 đến 6,5 mm','Khăn, mũ, ô granny'],['5, to','6,5 đến 9 mm','Khăn dày, túi'],['6, rất to','9 đến 15 mm','Chăn, thảm']].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
$('bang-ky').innerHTML=LEN.mui.filter(m=>m.ky).map(m=>`<a href="#mui-${m.id}">${kyNho(m.ky)}<b>${m.ma}</b><span>${m.ten}<small>US: ${m.us}</small></span></a>`).join('');
$('loi').innerHTML=[['Mép miếng móc bị xéo, hẹp dần','Bạn bỏ sót mũi đầu hoặc mũi cuối hàng. Kẹp đánh dấu vào hai mũi đó và đếm lại cuối mỗi hàng.'],['Hình tròn dợn sóng','Thừa mũi tăng. Mũi đơn chỉ thêm 6 mũi mỗi vòng, mũi kép thêm 12.'],['Hình tròn cong lên như cái bát','Thiếu mũi tăng, hoặc tay chặt quá. Kiểm lại số mũi, rồi thử kim lớn hơn nửa cỡ.'],['Không xuyên kim được','Mũi quá chặt. Kéo vòng len tới phần thân kim tròn đều rồi mới móc tiếp, đừng để ở cổ kim.'],['Thú bông lộ bông','Giảm một cỡ kim, dùng giảm ẩn, và để mặt phải quay ra ngoài.'],['Tháo len mà không tuột hết','Rút kim ra, kéo sợi len tới mũi cần sửa, luồn kim lại vào vòng đó.']].map(([a,b])=>`<p><b>${a}</b>${b}</p>`).join('');

/* ---------- các mũi ---------- */
let mui=LEN.mui[4];
$('chon-mui').innerHTML=LEN.mui.map(m=>`<button type="button" data-id="${m.id}">${m.ten}${m.ma?`<small>${m.ma}</small>`:''}</button>`).join('');
// Video tay thật trên YouTube. Bấm vào ảnh mới nạp trình phát.
const phut=g=>`${Math.floor(g/60)}:${String(g%60).padStart(2,'0')}`;
const mayVideo=goc=>{let m,i=0;
  const ve=()=>{const v=m.video[i],url='https://www.youtube.com/watch?v='+v.id,trong=`<img src="${khungYt(v.id,v.k||2)}" alt="" width="1280" height="720"><span class="nut-phat" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>`,ten=`Xem video ${m.ten}, kênh ${v.kenh}`;
    goc.innerHTML=`<div class="video"><button type="button" aria-label="${ten}">${trong}</button></div><div class="nguon"><p>Video của <a href="${url}" target="_blank" rel="noopener">${v.kenh}</a><small>${v.giay?phut(v.giay)+', ':''}${v.en?'nói tiếng Anh':'kênh Việt Nam'}</small></p>${m.video.length>1?'<button type="button" class="b nho" data-khac>Video khác</button>':''}</div>`;
    goc.querySelector('.video button').onclick=()=>{goc.querySelector('.video').innerHTML=`<iframe src="https://www.youtube.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0" title="${m.ten}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`};
    const k=goc.querySelector('[data-khac]');if(k)k.onclick=()=>{i=(i+1)%m.video.length;ve();goc.querySelector('[data-khac]').focus({preventScroll:true})}};
  return{mo(x){m=x;i=0;ve()},dung(){if(goc.querySelector('iframe'))ve()}}};
const cacBuoc=m=>m.cau.map(t=>`<li>${t}</li>`).join('');
const may=mayVideo($('hinh'));
const veMui=()=>{const m=mui;$('m-ten').textContent=m.ten;$('m-goi').innerHTML=`${m.ma?`<b>${m.ma}</b> · `:''}Mỹ: ${m.us} · Anh: ${m.uk}`;$('m-buoc').innerHTML=cacBuoc(m);
  $('m-them').innerHTML=`<p><b>Dùng để</b> ${m.dung}</p><p><b>Hay vướng</b> ${m.loi}</p>`;nut($('chon-mui'),b=>b.dataset.id===m.id);may.mo(m)};
const chonMui=id=>{const m=muiCua(id);if(!m)return;mui=m;veMui();cuon($('chon-mui'))};
const cuon=el=>{const b=el.querySelector('[aria-pressed=true]');if(b&&el.scrollWidth>el.clientWidth)el.scrollTo({left:b.offsetLeft-el.offsetLeft-16,behavior:giam?'auto':'smooth'})};
$('chon-mui').onclick=e=>{const b=e.target.closest('button');if(b)chonMui(b.dataset.id)};
veMui();

/* ---------- hộp xem nhanh một mũi, mở từ trang mẫu ---------- */
let hopMay=null;const moHop=id=>{const m=muiCua(id);if(!m)return;hopMay??=mayVideo($('h-hinh'));$('h-buoc').innerHTML=cacBuoc(m);$('h-ten').textContent=m.ten;$('hop').showModal();hopMay.mo(m)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-mui]');if(b)moHop(b.dataset.mui)});
$('h-dong').onclick=()=>$('hop').close();$('hop').addEventListener('close',()=>hopMay?.dung());$('hop').onclick=e=>{if(e.target===$('hop'))$('hop').close()};

/* ---------- chart ---------- */
const tatCa=[...LEN.chart,...LEN.pixel];let chart=LEN.chart[2],cv=0,kieu='ky';
const nutVideo=ids=>ids.map(i=>{const m=muiCua(i);return`<button type="button" data-mui="${i}">${m.ky?kyNho(m.ky,1):''}${m.ten}</button>`}).join('');
const muiCo=s=>[...new Set([...s.join(' ').matchAll(/\{([\w-]+)\}/g)].map(x=>x[1]))];
$('chon-chart').innerHTML=tatCa.map(c=>`<button type="button" data-id="${c.id}">${c.ten}${c.luoi?'<small>ô màu</small>':''}</button>`).join('');
const veO=(p,hang)=>{const W=p.luoi[0].length,Hh=p.luoi.length;let o='';p.luoi.forEach((r,i)=>[...r].forEach((c,j)=>{const m=LEN.mauO[c][1],h=Hh-i;o+=`<rect class="o" x="${j}" y="${i}" width="1" height="1" fill="${m}" opacity="${h<=hang?1:.28}"/>`}));
  {o+=`<rect x="0" y="${Hh-hang}" width="${W}" height="1" fill="none" stroke="#c2420a" stroke-width=".14"/>`;for(let h=1;h<=Hh;h++)o+=`<text x="${h%2?W+.9:-.9}" y="${Hh-h+.72}" font-size=".62" text-anchor="middle" fill="var(--chu)" font-weight="${h===hang?700:400}">${h}</text>`}
  return`<svg viewBox="-1.6 -.3 ${W+3.200} ${Hh+.6}" role="img" aria-label="Chart ô màu ${p.ten}">${o}</svg>`};
const tenVong=(c,i)=>c.ngang?i?`Hàng ${i}`:'Dây bính':c.id==='la'?i?'Vòng quanh':'Dây bính':`Vòng ${i+1}`;
const veChart=()=>{const c=chart,px=!!c.luoi,N=px?c.luoi.length:c.v.length,doi=document.querySelector('#chart .doi');doi.hidden=!c.anh;if(!c.anh)kieu='ky';else doi.lastElementChild.textContent=LEN.anh[c.anh].yt?'Video':'Ảnh thật';$('c-keo').max=N-1;$('c-keo').value=cv;nut($('chon-chart'),b=>b.dataset.id===c.id);$('c-moc').innerHTML=!px&&kieu==='ky'?c.v.map((_,i)=>`<button type="button" aria-pressed="${i===cv}" data-v="${i}">${c.v.ky?`<i style="--k:var(--k${i%4})"></i>`:''}${tenVong(c,i)}</button>`).join(''):'';document.querySelector('#chart .keo input').hidden=!px;$('c-cham').textContent=px||kieu==='anh'?'':(c.ngang||c.id==='la'?'':'Đọc ngược chiều kim đồng hồ. ')+'Chạm vào một ký hiệu để xem đó là mũi gì.';nut(doi,b=>b.dataset.kieu===kieu);$('c-ten').textContent=c.ten;
  const m=LEN.mau.find(m=>m.chart===c.id);$('c-mau').hidden=!m;if(m)$('c-mau').href='#mau-'+m.id;
  if(px){const h=cv+1,r=[...c.luoi[N-h]];if(h%2)r.reverse();const g=[];for(const x of r)g.length&&g[g.length-1][0]===x?g[g.length-1][1]++:g.push([x,1]);datHinh($('c-hinh'),veO(c,h));$('c-dung').textContent='Mỗi ô là 1 mũi đơn. Dùng cho túi, ví, áo, miếng lót.';$('c-vong').textContent=`Hàng ${h} trên ${N}, đọc từ ${h%2?'phải sang trái':'trái sang phải'}`;$('c-dong').textContent=g.map(([x,n])=>`${n} ${LEN.mauO[x][0]}`).join(', ');$('c-noi').innerHTML=loiBuoc([...(cv?['Quay mặt miếng móc, lên 1 {B}.']:[`Lên ${r.length+1} {B}. Bỏ bính sát kim, móc từ bính thứ hai.`]),`Mỗi ô là 1 {X}. Đi từ ${h%2?'phải sang trái':'trái sang phải'}: ${g.map(([x,n])=>`${n} mũi ${LEN.mauO[x][0]}`).join(', ')}.`,...(g.length>1?['Sắp đổi màu: ở mũi cuối của màu cũ, lần quấn len cuối cùng thì quấn bằng màu mới.']:[])]);
    $('c-chu').innerHTML=[...new Set(c.luoi.join(''))].map(x=>`<span><i style="background:${LEN.mauO[x][1]}"></i>${LEN.mauO[x][0]}</span>`).join('');$('c-meo').textContent='Sợi chưa dùng cho chạy trong lòng mũi.';return}
  const ten=tenVong(c,cv),cach=c.cach[cv];
  if(kieu==='anh')datAnh($('c-hinh'),c.anh,c.ten);else datHinh($('c-hinh'),VE.phang(c.v,{den:cv,mr:c.mr,nhan:`Chart ${c.ten}`}));$('c-dung').textContent=c.dung;$('c-vong').textContent=ten;$('c-dong').textContent='';$('c-noi').innerHTML=(c.so[cv]?`<p class="so">Móc xong có ${c.so[cv]} ${c.v[cv].every(s=>s.t==='B')?'bính':'mũi'}</p>`:'')+loiBuoc(cach)+`<p class="tat">Viết tắt: ${c.loi[cv]}</p>`;$('c-chu').innerHTML='<span class="nhan">Mũi trong vòng này, chạm để xem video</span>'+nutVideo(muiCo(cach));$('c-meo').textContent=c.meo};
const chonChart=id=>{const c=tatCa.find(c=>c.id===id);if(!c)return;chart=c;cv=0;veChart();cuon($('chon-chart'))};
chamKy($('c-hinh'),$('c-cham'),r=>tenVong(chart,r));
$('chon-chart').onclick=e=>{const b=e.target.closest('button');if(b)chonChart(b.dataset.id)};$('c-moc').onclick=e=>{const b=e.target.closest('button');if(b){cv=+b.dataset.v;veChart()}};$('c-keo').oninput=e=>{kieu='ky';cv=+e.target.value;veChart()};document.querySelector('#chart .doi').onclick=e=>{const b=e.target.closest('button');if(b){kieu=b.dataset.kieu;veChart()}};veChart();
// Chữ web nạp xong thì nút đổi bề rộng, nên kéo lại nút đang chọn vào khung
document.fonts?.ready.then(()=>{cuon($('chon-mui'));cuon($('chon-chart'))});

/* ---------- thẻ mẫu ---------- */
const trai2=m=>m.ds||(m.ds=m.b.flatMap((b,i)=>b.lap>1?Array.from({length:b.lap},(_,k)=>({...b,i,vong:b.den-b.lap+1+k})):[{...b,i,vong:b.den}]));
const veThe=()=>{$('the').innerHTML=LEN.mau.map(m=>{const p=kho.doc('mau-'+m.id,0),N=trai2(m).length;return`<a href="#mau-${m.id}">${LEN.anh[m.anh].yt?'<span class="trong">Có video bên trong</span>':`<img src="./anh-len/${m.anh}.jpg" alt="" loading="lazy">`}<span class="chu"><h3>${m.ten}</h3><small>${m.cap} · ${m.gio}</small>${p?`<small class="dang">${p>=N-1?'Đã xong':`Đang ở bước ${p+1} trên ${N}`}</small>`:''}</span></a>`}).join('')};

/* ---------- trang từng mẫu ---------- */
let bai=null,o=0,kieuB='ky';
const veBai=()=>{const m=bai,ds=trai2(m),b=ds[o];kho.ghi('mau-'+m.id,o);{const t=trai2(m).length;if(o&&o<t-1)kho.ghi('dang',{id:m.id,ten:m.ten,buoc:o+1,tong:t});else if(o&&(kho.doc('dang',null)||{}).id===m.id)kho.ghi('dang',null)}
  const g=m.b.slice(0,b.i+1).reverse().find(x=>x.g)?.g||'';
  const cach=b.cach||(b.bp&&b.s?LEN.cach(b.s,b.vong-1,m.id==='mu',b.vong===m.bp.find(p=>p.id===b.bp).rows.length):null);
  $('nay').innerHTML=`<small>${b.xong?'Hoàn thành':g}</small><h3>${b.lap>1?`Vòng ${b.vong}`:b.ten}</h3>${b.n?`<p class="so">Móc xong có ${b.n} ${/^\d+B$/.test(b.s)?'bính':'mũi'}${b.lap>1?`. Vòng này giống nhau ${b.lap} lần, đây là lần ${b.vong-b.den+b.lap}`:''}</p>`:''}${cach?loiBuoc(cach):''}${b.k?`<p>${b.k}</p>`:''}${b.s?`<p class="tat">Viết tắt: ${b.s}</p>`:''}${cach?`<div class="cach"><span>Mũi trong bước này, chạm để xem video</span>${nutVideo(muiCo(cach))}</div>`:''}`;
  $('b-so').textContent=`${o+1} / ${ds.length}`;$('b-lui').disabled=!o;$('b-toi').textContent=o===ds.length-1?'Chọn mẫu khác':'Xong, tiếp';
  $('b-ds').innerHTML=m.b.map((x,i)=>`${x.g?`<h3>${x.g}</h3>`:''}<button type="button" data-i="${i}" class="${i<b.i||b.xong?'roi':''}"${i===b.i?' aria-current="step"':''}><b>${x.ten}</b><span>${x.s||''}</span><em style="font-style:normal">${x.n?`(${x.n})`:''}</em></button>`).join('');
  // Mẫu phẳng có chart từng vòng. Thú bông và mũ móc xoắn ốc nên chỉ có ảnh thành phẩm
  const xem=document.querySelector('.xem'),anh=m.anh&&(m.d3||kieuB==='anh');xem.hidden=m.d3&&!m.anh;xem.classList.toggle('tinh',!!m.d3);$('b-doi').hidden=!!m.d3||!m.anh;nut($('b-doi'),x=>x.dataset.kieu===kieuB);$('b-chu').textContent='';
  if(m.anh)$('b-doi').lastElementChild.textContent=LEN.anh[m.anh].yt?'Video':'Ảnh thật';if(anh)datAnh($('b-hinh'),m.anh,m.ten,m.id==='lot-ly'?'Mặt tròn mũi kép giống phần giữa của mẫu này, chưa có viền vỏ sò.':'');else if(!m.d3){let den=-1,la=-1;for(const x of m.b.slice(0,b.i+1)){if(x.r!=null)den=x.r;if(x.la!=null)la=x.la}
    const hoa=den>=0&&b.la==null?VE.phang(m.v,{den:b.xong?m.v.length-1:den,mr:m.id!=='khan',sang:!b.xong,nhan:`${m.ten}, ${b.ten}`}):'',l=la>=0?VE.phang(LEN.laV,{den:la,sang:!b.xong,nhan:'Chiếc lá'}):'';datHinh($('b-hinh'),`<div class="hai-hinh">${hoa}${l}</div>`);if(!b.xong)$('b-chu').textContent='Chạm vào một ký hiệu để xem đó là mũi gì.'}else datHinh($('b-hinh'),'')};
const moBai=m=>{bai=m;o=Math.min(kho.doc('mau-'+m.id,0),trai2(m).length-1);kieuB='ky';$('nha').hidden=true;$('bai').hidden=false;may.dung();datHinh($('b-hinh'),'');$('b-ten').textContent=m.ten;$('b-tom').textContent=`${m.cap} · ${m.gio} · ${m.co}`;$('b-do').innerHTML=m.can.map(x=>`<li>${x}</li>`).join('');$('b-mui').innerHTML='Mũi cần biết: '+m.mui.map(i=>muiCua(i)||muiCua({FV:'V'}[i])).map(x=>`<a href="#mui-${x.id}">${x.ten}</a>`).join('');$('b-can').open=!o;veBai();document.title=m.ten+' · Góc móc len';scrollTo({top:0,behavior:'instant'})};
$('b-lui').onclick=()=>{o=Math.max(0,o-1);kieuB='ky';veBai()};$('b-toi').onclick=()=>{if(o===trai2(bai).length-1){location.hash='mau';return}o++;kieuB=bai.anh&&trai2(bai)[o].xong?'anh':'ky';veBai()};$('b-lai').onclick=()=>{o=0;veBai();scrollTo({top:0})};
$('b-ds').onclick=e=>{const b=e.target.closest('button');if(!b)return;o=trai2(bai).findIndex(x=>x.i===+b.dataset.i);veBai()};$('b-doi').onclick=e=>{const b=e.target.closest('button');if(b){kieuB=b.dataset.kieu;veBai()}};
chamKy($('b-hinh'),$('b-chu'),r=>{const x=bai.b.find(x=>(trai2(bai)[o].la!=null?x.la:x.r)===r);return x?x.ten:'Hàng '+r});
addEventListener('keydown',e=>{if(!bai||$('hop').open||$('bai').hidden||/INPUT|SUMMARY/.test(e.target.tagName))return;if(e.key==='ArrowRight'&&o<trai2(bai).length-1)$('b-toi').click();if(e.key==='ArrowLeft')$('b-lui').click()});

/* ---------- địa chỉ ---------- */
const di=()=>{const h=location.hash.slice(1),[a,...r]=h.split('-'),id=r.join('-');if(a==='mau'&&id){const m=LEN.mau.find(m=>m.id===id);if(m)return moBai(m)}
  const tu=!$('bai').hidden;if(tu)datHinh($('b-hinh'),'');$('bai').hidden=true;$('nha').hidden=false;if(tu&&!giam)may.mo(mui);document.title='Góc móc len';if(tu||!$('the').children.length)veThe();
  const s=h==='can-biet'?'can-biet':['mui','chart','mau'].includes(a)?a:'';if(a==='mui'&&id)chonMui(id);if(a==='chart'&&id)chonChart(id);if(s)requestAnimationFrame(()=>$(s).scrollIntoView({behavior:'instant'}));else if(tu)scrollTo(0,0)};
addEventListener('hashchange',di);di();
}
