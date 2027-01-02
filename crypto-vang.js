// Mục Crypto và Vàng trong tab Giao dịch. Phân tích và tin đọc từ crypto-vang.json, giá trực tiếp lấy từ Binance, lỗi thì CoinGecko.
// Vàng thế giới trực tiếp dùng token PAXG (neo theo 1 ounce vàng) vì nguồn này mở và chạy cả cuối tuần.
(function(){
'use strict';
var H=window.GiaoDich.h,E=H.E,n=H.n,pc=H.pc,src=H.src,li=H.li,D=null,at=0,tai=null,hop={},gia={},lan=0,hen=null,chay=false,nenLuc=0;
var TT={mua:'Mua được',tham:'Mua thăm dò',cho:'Chờ',tranh:'Tránh mua mới'},K={vuot:'vượt đỉnh 60 ngày',hoi:'hồi về trung bình 20 ngày'};
var CG={BTC:'bitcoin',ETH:'ethereum',BNB:'binancecoin',SOL:'solana',XRP:'ripple',ARB:'arbitrum',MANTA:'manta-network',PAXG:'pax-gold'},BN='https://data-api.binance.vision/api/v3/';
var LUONG=37.5/31.1034768; // 1 lượng = 37,5 gram, 1 ounce = 31,1034768 gram
function u(x){return n(x,x>=1000?0:x>=1?2:x>=.1?4:5)+' USD'}
function d(a,b,c){return'<div><dt>'+a+'</dt><dd'+(c?' class="'+c+'"':'')+'>'+b+'</dd></div>'}
function mau(x){return x<0?'dn':'up'}
function ds(a,c,them){return a.filter(function(x){return x.c===c}).map(function(x){return li(c,E(x.t)+' '+src(x.n))}).join('')+(them||[]).map(function(s){return li(c,E(s))}).join('')}
function lydo(tin,tot,xau){
  var k=ds(tin,0);return'<h4>Vì sao nên mua</h4><ul>'+(ds(tin,1,tot)||li(0,'Chưa thấy lý do rõ ràng.'))+'</ul><h4>Vì sao nên tránh</h4><ul>'+(ds(tin,-1,xau)||li(0,'Chưa thấy lý do rõ ràng.'))+'</ul>'+(k?'<h4>Cần biết thêm</h4><ul>'+k+'</ul>':'');
}
function thay(r){
  var k=r.thay.filter(function(a){return a[1]}).length;
  return'<details><summary>Các bậc thầy: '+k+'/'+r.thay.length+' ủng hộ</summary><ul>'+r.thay.map(function(a){return li(a[1]?1:-1,'<b>'+E(a[0])+':</b> '+(a[1]?'ủng hộ. ':'chưa ủng hộ. ')+E(a[2]))}).join('')+'</ul><dl>'+r.cb.map(function(a){return d(E(a[0]),E(a[1])+', '+E(a[2]))}).join('')+'</dl></details>';
}
// Giá vốn chỉ lưu trên máy của người dùng
function von(ma){try{var v=parseFloat((localStorage.getItem('neko-von-'+ma)||'').replace(',','.'));return v>0?v:0}catch(e){return 0}}
function loi(r){
  var v=von(r.ma);if(!v)return'Nhập giá bạn đã mua để xem lãi lỗ. Số này chỉ lưu trên máy bạn.';
  var x=(r.gia/v-1)*100;return'Bạn đang '+(x<0?'lỗ':'lãi')+' <b class="'+mau(x)+'">'+n(Math.abs(x),1)+'%</b>.'+(x<0?' Giá phải tăng '+n((v/r.gia-1)*100,1)+'% nữa mới về vốn.':'');
}
/* Crypto */
function dau(r){return'<b>'+u(r.gia)+'</b> <span class="'+mau(r.doi)+'">'+pc(r.doi)+'</span><div class="sub">khoảng '+(r.gia*D.fx>=1e9?n(r.gia*D.fx/1e9,2)+' tỷ đồng':r.gia*D.fx>=1e6?n(r.gia*D.fx/1e6,1)+' triệu đồng':n(r.gia*D.fx)+' đồng')+'</div>'}
function song(r){
  var p=r.gia,m=r.tt==='mua'||r.tt==='tham';
  if(m&&p<=r.stop)return'<b class="dn">Giá đã chạm mức cắt lỗ.</b>';
  if(p<r.ma20)return'<b class="dn">Nếu đang giữ: giá dưới mốc bán '+u(r.ma20)+', nên thoát khi hết ngày vẫn vậy.</b>';
  if(r.tt==='tranh')return'Nếu đang giữ: chưa chạm mốc bán.';
  if(p>=r.lo&&p<=r.hi)return m?'<b class="up">Giá đang trong vùng mua.</b>':'<b>Giá đã vào vùng mua, chờ hết ngày để xác nhận.</b>';
  return p>r.hi?'Giá đã cao hơn vùng mua, đừng mua đuổi.':'Giá còn dưới vùng mua '+n((r.lo/p-1)*100,1)+'%.';
}
function the(r,i){
  var k=r.kieu||r.cho,t=r.kieu?'Tín hiệu: '+K[k]+'.':(r.tt==='tranh'?'Chỉ xem lại nếu giá ':'Chờ giá ')+(k==='vuot'?'vượt '+u(r.lo)+' với khối lượng cao hơn hẳn bình thường.':'lùi về '+u(r.lo)+' tới '+u(r.hi)+' rồi bật lên.');
  if(r.tt==='tranh'&&r.gia<r.ma50)t='Bắt đầu để ý lại khi giá cuối ngày vượt trung bình 50 ngày ('+u(r.ma50)+'). Tín hiệu mua chỉ có khi vượt '+u(r.lo)+'.';
  if(r.tt==='tham')t+=' Bitcoin còn yếu nên chỉ mua nửa khối lượng.';
  var ty=Math.min(100,1/((r.hi-r.stop)/r.hi))*(D.crypto.manh?1:.5);
  return'<article class="gd-ma"><div class="gd-h"><h3>'+E(r.ma)+'<small>'+E(r.ten===r.ma?'':r.ten)+'</small><small class="'+(r.tt==='tranh'?'dn':r.tt==='cho'?'':'up')+'">'+TT[r.tt]+'</small></h3><div data-cg="'+i+'">'+dau(r)+'</div></div><svg data-c="'+i+'" role="img" aria-label="Biểu đồ nến 60 ngày của '+E(r.ten)+'"></svg><div class="gd-tip"></div><p data-cs="'+i+'">'+song(r)+'</p><div class="cv-von"><label for="von-'+E(r.ma)+'">Giá bạn mua (USD)</label><input id="von-'+E(r.ma)+'" data-von="'+i+'" inputmode="decimal" autocomplete="off"><p class="sub" data-loi="'+i+'">'+loi(r)+'</p></div><p>'+t+(r.why.length?' Tool loại vì '+r.why.map(E).join('; ')+'.':'')+'</p><dl>'+
    (r.tt==='tranh'?'':d('Vùng mua',u(r.lo).replace(' USD','')+'-'+u(r.hi))+d('Cắt lỗ',u(r.stop),'dn'))+d('Bán khi giá cuối ngày dưới',u(r.ma20))+(r.tt==='tranh'?'':d('Nên bỏ tối đa',n(ty)+'% vốn, để lỗ không quá '+(D.crypto.manh?'1':'0,5')+'%'))+d('Dự báo 20 ngày tới',u(r.db[0]).replace(' USD','')+'-'+u(r.db[1]))+'</dl>'+lydo(r.tin,r.tot,r.xau)+thay(r)+'</article>';
}
function veCrypto(){
  var c=D.crypto,b=hop.cr,m=c.rows.filter(function(r){return r.tt==='mua'||r.tt==='tham'}),w=c.rows.filter(function(r){return r.tt==='cho'}),x=c.rows.filter(function(r){return r.ma==='BTC'})[0],KY=['trước 2021','2021-2023','từ 2024'];
  var ten=function(a){return a.map(function(r){return E(r.ma)}).join(', ')};
  b.innerHTML='<div class="gd-top">'+H.van(96,8,18)+'<h2>'+(m.length?(c.manh?'Có điểm mua: ':'Chỉ nên mua thăm dò: ')+ten(m):w.length?'Chưa mua, đang chờ '+ten(w):'Crypto đang giảm, chưa nên mua')+'</h2><div class="cv-so" id="cv-btc"></div><p class="sub">Giá Bitcoin, đang '+(c.manh?'trên':'dưới')+' trung bình 50 ngày là '+u(x.ma50)+'.</p><p class="sub" id="cv-luc-cr" role="status">Đang lấy giá mới…</p></div>'+
    '<div class="gd-sau" id="cv-tm"></div><div class="gd-sau"><h2>Cần biết ở Việt Nam</h2><ul>'+ds(c.chung,0)+ds(c.chung,-1)+ds(c.chung,1)+'</ul></div><div class="gd-sau"><h2>Lịch sắp tới</h2><dl class="cv-lich">'+c.lich.map(function(a){return'<div><dt>'+E(a[0])+'</dt><dd>'+E(a[1])+'</dd></div>'}).join('')+'</dl><p class="sub">Nguồn: '+src(c.nlich)+'</p></div>'+
    '<div class="gd-sau"><h2>Từng đồng</h2><div class="cv-ds">'+c.rows.map(the).join('')+'</div></div>'+
    '<div class="gd-sau"><h2>Tín hiệu này từng đúng bao nhiêu?</h2><table><tr><th>Cách mua</th><th>Số lệnh</th><th>Có lời</th><th>Lãi TB</th></tr>'+[['vuot','Vượt đỉnh 60 ngày'],['hoi','Hồi về trung bình 20 ngày'],['nen','Mua bất kỳ lúc nào']].map(function(a){return[2,1,0].map(function(i){var s=c.bt[a[0]][i];return'<tr><td>'+a[1]+', '+KY[i]+'</td><td>'+n(s.n)+'</td><td>'+(s.n?n(s.win,1)+'%':'')+'</td><td>'+(s.n?pc(s.avg):'')+'</td></tr>'}).join('')}).join('')+'</table><p class="sub">Thử trên '+c.sodong+' đồng lớn còn tồn tại tới nay, đã trừ phí và thuế ước tính 0,1% mỗi loại. Các đồng đã sập không có trong mẫu nên lãi thật thấp hơn. Đa số lệnh vẫn lỗ, lãi đến từ vài lệnh thắng rất lớn.</p><p>Khoảng giá dự báo đúng '+n(c.phu)+'% số lần khi thử từ 2024. Hướng tăng giảm thì không đoán được: từ 2024, sau 20 ngày giá tăng '+n(c.tang)+'% số lần.</p><p class="sub">Crypto có thể giảm vài chục phần trăm trong vài tuần. Phân tích chạy lúc '+E(D.luc)+', giá ngày từ Yahoo.</p></div>';
  [].forEach.call(b.querySelectorAll('[data-von]'),function(e){
    var r=c.rows[e.getAttribute('data-von')],k='neko-von-'+r.ma;try{e.value=localStorage.getItem(k)||''}catch(x){}
    e.oninput=function(){try{if(e.value)localStorage.setItem(k,e.value);else localStorage.removeItem(k)}catch(x){}songCrypto()};
  });
  songCrypto();bieu();
}
function songCrypto(){
  if(!D||!hop.cr||!hop.cr.firstChild||!document.getElementById('cv-btc'))return;
  D.crypto.rows.forEach(function(r,i){hop.cr.querySelector('[data-cg="'+i+'"]').innerHTML=dau(r);hop.cr.querySelector('[data-cs="'+i+'"]').innerHTML=song(r);hop.cr.querySelector('[data-loi="'+i+'"]').innerHTML=loi(r);if(r.ma==='BTC')document.getElementById('cv-btc').innerHTML='<strong>'+u(r.gia)+'</strong><span class="'+mau(r.doi)+'">'+pc(r.doi)+'</span>'});
}
/* Vàng */
function veVang(){
  var v=D.vang,g=v.gc;
  hop.va.innerHTML='<div class="gd-top">'+H.van(96,16,12)+'<h2>'+(g.giam?'Vàng đang trong xu hướng giảm, chưa vội mua':'Vàng đã thoát xu hướng giảm ngắn hạn')+'</h2><div id="cv-va"></div><p class="sub" id="cv-luc-va" role="status">Đang lấy giá mới…</p></div>'+
    '<div class="gd-sau"><h2>Giá vàng trong nước</h2><table><tr><th>Triệu đồng/lượng</th><th>Mua vào</th><th>Bán ra</th><th>Chênh</th></tr>'+v.gia.map(function(a){return'<tr><td>'+E(a[0])+'<br>'+src(a[3])+'</td><td>'+n(a[1],1)+'</td><td>'+n(a[2],1)+'</td><td>'+n(a[2]-a[1],1)+'</td></tr>'}).join('')+'</table><p class="sub">Mua vào là giá tiệm trả khi bạn bán. Giá SJC lúc '+E(v.luc)+', các loại khác theo bài báo cùng ngày. Bảng này cập nhật theo lịch quét tin, không theo từng phút.</p></div>'+
    '<div class="gd-sau"><h2>Biểu đồ vàng thế giới</h2><article class="gd-ma"><svg data-v="1" role="img" aria-label="Biểu đồ nến 60 phiên của vàng thế giới"></svg><div class="gd-tip"></div><dl>'+d('Giá đóng cửa '+E(g.ngay),u(g.gia)+' <span class="'+mau(g.doi)+'">'+pc(g.doi)+'</span>')+d('Trung bình 20 phiên',u(g.ma20))+d('Trung bình 50 phiên',u(g.ma50))+d('Dự báo 20 phiên tới',u(g.db[0]).replace(' USD','')+'-'+u(g.db[1]))+'</dl><p>'+(g.giam?'Xem lại khi giá đóng cửa trở lại trên trung bình 50 phiên.':'Nếu đang giữ, để ý khi giá đóng cửa dưới trung bình 20 phiên.')+'</p>'+lydo(v.tin,g.tot,g.xau)+thay(g)+'</article></div>'+
    '<div class="gd-sau"><h2>Dự báo đáng tin tới đâu?</h2><p>Khoảng giá 20 phiên đúng '+n(g.phu)+'% số lần khi thử từ 2024. Các tín hiệu mua của mục Cổ phiếu không hơn mua bất kỳ lúc nào khi áp vào vàng, nên ở đây tool không báo điểm mua.</p><p class="sub">Biểu đồ dùng giá hợp đồng vàng giao sau ở Mỹ (Yahoo), thường lệch vài chục USD so với giá giao ngay. Phân tích chạy lúc '+E(D.luc)+'. Đây là ước lượng, không phải cam kết lợi nhuận.</p></div>';
  songVang();bieu();
}
function songVang(){
  var b=document.getElementById('cv-va');if(!b||!D)return;
  var p=gia.PAXG,x=p?p[0]:D.vang.gc.gia,y=p?p[1]:D.vang.gc.doi,s=D.vang.gia[0],q=x*LUONG*D.fx/1e6,c=s[2]-q;
  b.innerHTML='<div class="cv-so"><strong>'+u(x)+'</strong><span class="'+mau(y)+'">'+pc(y)+'</span></div><p class="sub">'+(p?'Vàng thế giới mỗi ounce, theo token PAXG':'Vàng thế giới mỗi ounce, giá đóng cửa '+E(D.vang.gc.ngay))+'</p><dl>'+d('Quy ra mỗi lượng',n(q,1)+' triệu')+d('SJC bán ra',n(s[2],1)+' triệu')+d('SJC đắt hơn thế giới',n(c,1)+' triệu ('+n(c/q*100)+'%)')+d('SJC phải tăng để hoà vốn',n((s[2]/s[1]-1)*100,1)+'%')+'</dl>';
}
/* Giá trực tiếp */
function bieu(){
  if(!D)return;
  if(hop.cr&&hop.cr.offsetParent)[].forEach.call(hop.cr.querySelectorAll('svg[data-c]'),function(s){var r=D.crypto.rows[s.getAttribute('data-c')];H.chart(s,r.tt==='tranh'?{ck:r.ck}:r,u)});
  if(hop.va&&hop.va.offsetParent)[].forEach.call(hop.va.querySelectorAll('svg[data-v]'),function(s){H.chart(s,D.vang.gc,u)});
}
function lay(url){return fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function laGia(){
  return lay(BN+'ticker/24hr?type=MINI&symbols='+encodeURIComponent(JSON.stringify(Object.keys(CG).map(function(k){return k+'USDT'})))).then(function(a){
    var o={};a.forEach(function(x){if(+x.lastPrice>0)o[x.symbol.replace(/USDT$/,'')]=[+x.lastPrice,(x.lastPrice/x.openPrice-1)*100]});if(!o.BTC)throw new Error('rỗng');o.nguon='Binance';return o;
  }).catch(function(){return lay('https://api.coingecko.com/api/v3/simple/price?ids='+Object.keys(CG).map(function(k){return CG[k]}).join(',')+'&vs_currencies=usd&include_24hr_change=true').then(function(j){
    var o={};Object.keys(CG).forEach(function(k){var x=j[CG[k]];if(x&&x.usd>0)o[k]=[x.usd,x.usd_24h_change||0]});if(!o.BTC)throw new Error('rỗng');o.nguon='CoinGecko';return o})});
}
// Thêm nến các ngày sau ngày phân tích, gồm cả ngày hôm nay đang chạy
function laNen(){
  if(Date.now()-nenLuc<600000)return;nenLuc=Date.now();
  D.crypto.rows.forEach(function(r){lay(BN+'klines?interval=1d&limit=10&symbol='+r.ma+'USDT').then(function(a){
    var goc=r.goc||(r.goc=r.ck),moi=a.map(function(x){return[new Date(x[0]).toISOString().slice(0,10),+x[1],+x[2],+x[3],+x[4],null]}).filter(function(x){return x[0]>r.ngay});
    r.ck=goc.concat(moi.map(function(x){return[x[0].slice(5)].concat(x.slice(1))})).slice(-60);bieu();
  }).catch(function(){})});
}
function hien(){return!document.hidden&&((hop.cr&&hop.cr.offsetParent)||(hop.va&&hop.va.offsetParent))}
function capNhat(){
  var tm=document.getElementById('cv-tm');if(tm&&window.TangManh)window.TangManh.open(tm);
  clearTimeout(hen);if(!D||!hien()||chay)return;chay=true;
  laGia().then(function(o){gia=o;lan=Date.now();D.crypto.rows.forEach(function(r){if(o[r.ma]){r.gia=o[r.ma][0];r.doi=o[r.ma][1]}});songCrypto();songVang();noi(true);laNen()},function(){noi(false)}).then(function(){chay=false;hen=setTimeout(capNhat,20000)});
}
function noi(ok){
  var t=new Date(lan),s=function(x){return(x<10?'0':'')+x},c=ok?'Giá từ '+gia.nguon+' lúc '+t.getHours()+':'+s(t.getMinutes())+':'+s(t.getSeconds())+', tự làm mới mỗi 20 giây. Phần trăm là thay đổi 24 giờ.':lan?'Mất kết nối giá, đang hiện giá lúc '+t.getHours()+':'+s(t.getMinutes())+'.':'Chưa lấy được giá trực tiếp, đang hiện giá đóng cửa gần nhất.';
  ['cr','va'].forEach(function(k){var e=document.getElementById('cv-luc-'+k);if(e)e.textContent=c});
}
document.addEventListener('visibilitychange',function(){if(!document.hidden)capNhat()});
var w=innerWidth;addEventListener('resize',function(){if(innerWidth!==w){w=innerWidth;bieu()}});
function ve(m){if(m==='cr')veCrypto();else veVang()}
function open(m,b){
  hop[m]=b;
  if(D&&Date.now()-at<600000){if(!b.firstChild)ve(m);bieu();capNhat();return}
  if(!b.firstChild)b.innerHTML='<p>Đang tải…</p>';
  if(!tai)tai=lay('./crypto-vang.json?t='+Math.floor(Date.now()/600000)).then(function(j){D=j;at=Date.now();nenLuc=0;tai=null},function(e){tai=null;throw e});
  tai.then(function(){Object.keys(hop).forEach(ve);capNhat()}).catch(function(){
    if(D){ve(m);capNhat();return}
    b.innerHTML='<p>Chưa tải được dữ liệu.</p><button class="btn" type="button">Thử lại</button>';b.querySelector('button').onclick=function(){b.innerHTML='';open(m,b)};
  });
}
window.CryptoVang={open:open};
})();
