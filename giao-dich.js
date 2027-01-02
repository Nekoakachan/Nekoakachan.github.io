// Tab Giao dịch: đọc giao-dich.json (giá đóng cửa và tin công khai) rồi vẽ. File json do tool quét cổ phiếu tạo ra.
// Repo này công khai, nên đừng đưa danh mục hay số tiền thật vào json. Vốn nhập ở đây chỉ lưu trong máy.
(function(){
'use strict';
var D=null,box=null,loc='',busy=false,at=0;
var TT={mua:'Mua được',cho:'Chờ',tranh:'Tránh mua mới',thieu:'Thiếu dữ liệu giá'},K={vuot:'Vượt đỉnh 60 phiên',hoi:'Hồi về trung bình 20 phiên'};
function $(i){return document.getElementById(i)}
function E(s){return String(s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function n(x,d){return Number(x).toLocaleString('vi-VN',{maximumFractionDigits:d||0,minimumFractionDigits:d||0})}
function g(x){var t=x<10000?10:x<50000?50:100;return n(Math.round(x/t)*t)}
function pc(x){return(x>0?'+':'')+n(x,2)+'%'}
function src(a){return/^https:\/\//.test(a[1])?'<a href="'+E(a[1])+'" target="_blank" rel="noopener noreferrer">'+E(a[0])+'</a>':E(a[0])}
function rows(k){return D.rows.filter(function(r){return!k||r.tt===k})}
function num(i){return parseFloat($(i).value.replace(',','.'))||0}
function size(r){
  var v=num('gd-von')*1e6,q=Math.floor(Math.min(v*num('gd-rui')/100/(r.hi-r.stop),v/r.hi)/100)*100;
  return q>0?n(q)+' cp, khoảng '+n(q*r.hi/1e6,1)+' triệu':'Vốn chưa đủ 100 cp';
}
function card(r,i){
  var tag='<small class="'+(r.tt==='mua'?'up':r.tt==='tranh'?'dn':'')+'">'+TT[r.tt]+'</small>',tin='<p>'+E(r.tin)+' '+src(r.nguon)+'</p>';
  if(r.tt==='thieu')return'<article class="gd-ma"><div class="gd-h"><h3>'+E(r.ma)+tag+'</h3></div>'+tin+'</article>';
  var k=r.kieu||r.cho,t=r.kieu?K[k]+'.':(r.tt==='tranh'?'Chỉ xem lại nếu':'Chờ')+(k==='vuot'?' giá vượt '+g(r.lo)+' với khối lượng trên '+n(r.kl/1e6,1)+' triệu cp.':' giá lùi về '+g(r.lo)+'-'+g(r.hi)+' rồi bật lên.');
  if(r.why.length)t+=' Lý do chưa mua: '+r.why.map(E).join('; ')+'.';
  function d(a,b,c){return'<div><dt>'+a+'</dt><dd'+(c||'')+'>'+b+'</dd></div>'}
  return'<article class="gd-ma"><div class="gd-h"><h3>'+E(r.ma)+tag+'</h3><div><b>'+g(r.gia)+'</b> <span class="'+(r.doi<0?'dn':'up')+'">'+pc(r.doi)+'</span><div class="sub">'+n(r.gtgd)+' tỷ/phiên, RSI '+n(r.rsi)+'</div></div></div>'+
    '<svg data-i="'+i+'" role="img" aria-label="Biểu đồ nến 60 phiên của '+E(r.ma)+'"></svg><div class="gd-tip"></div><p>'+t+'</p><dl>'+
    d('Vùng mua',g(r.lo)+'-'+g(r.hi))+d('Cắt lỗ',g(r.stop),' class="dn"')+d('Bán khi đóng cửa dưới',g(r.ma20))+
    d('Nếu đang giữ',r.gia<r.ma20?'Đã dưới mốc, nên thoát':'Giữ tiếp',r.gia<r.ma20?' class="dn"':'')+
    (r.tt==='tranh'?'':d('Số lượng tối đa',size(r),' data-q="'+i+'"'))+'</dl>'+tin+'</article>';
}
function chart(s){
  var r=D.rows[s.getAttribute('data-i')],W=s.clientWidth,H=170,R=40,c=r.ck,w=(W-R)/c.length,lo=r.stop,hi=r.hi,h='',p='';if(!W)return;
  c.forEach(function(x){hi=Math.max(hi,x[2]);lo=Math.min(lo,x[3])});
  function y(v){return 10+(hi-v)/(hi-lo)*(H-20)}
  h+='<rect x="0" y="'+y(r.hi)+'" width="'+(W-R)+'" height="'+Math.max(3,y(r.lo)-y(r.hi))+'" fill="var(--text)" opacity=".14"/><line x1="0" x2="'+(W-R)+'" y1="'+y(r.stop)+'" y2="'+y(r.stop)+'" stroke="var(--warn)" stroke-dasharray="4 4"/>';
  var ym=y((r.lo+r.hi)/2)+4,yc=Math.max(y(r.stop)+4,ym+15);if(yc>H-3){yc=H-3;ym=Math.min(ym,yc-15)}
  h+='<text x="'+(W-R+6)+'" y="'+ym+'">Mua</text><text x="'+(W-R+6)+'" y="'+yc+'">Cắt</text>';
  c.forEach(function(x,i){
    var m=i*w+w/2,u=x[4]>=x[1],col='var(--'+(u?'up':'warn')+')';
    h+='<line x1="'+m+'" x2="'+m+'" y1="'+y(x[2])+'" y2="'+y(x[3])+'" stroke="'+col+'"/><rect x="'+(m-w*.35)+'" width="'+w*.7+'" y="'+y(Math.max(x[1],x[4]))+'" height="'+Math.max(1,Math.abs(y(x[1])-y(x[4])))+'" fill="'+(u?'var(--panel)':col)+'" stroke="'+col+'"/>';
    if(x[5]!=null)p+=m+','+y(x[5])+' ';
  });
  // Đường trung bình 20 phiên có thể nằm ngoài khung giá nên cắt theo khung
  s.innerHTML=h+'<polyline fill="none" stroke="var(--acc)" stroke-width="2" points="'+p+'"/>';
  var t=s.nextSibling,end=c.length-1;
  function show(i){var x=c[i];t.textContent=x[0].split('-').reverse().join('/')+': mở '+g(x[1])+', cao '+g(x[2])+', thấp '+g(x[3])+', đóng '+g(x[4])}
  function move(e){var b=s.getBoundingClientRect();show(Math.max(0,Math.min(end,Math.floor((e.clientX-b.left)/w))))}
  show(end);s.onpointermove=s.onpointerdown=move;s.onpointerleave=function(){show(end)};
}
function charts(){if(D&&box&&!box.hidden)[].forEach.call(box.querySelectorAll('svg[data-i]'),chart)}
function list(){
  var f=[['mua',TT.mua],['cho',TT.cho],['tranh','Tránh'],['','Tất cả']];
  $('gd-loc').innerHTML=f.map(function(a){return'<button class="btn" type="button" data-f="'+a[0]+'" aria-pressed="'+(loc===a[0])+'">'+a[1]+' '+rows(a[0]).length+'</button>'}).join('');
  $('gd-ds').innerHTML=D.rows.map(function(r,i){return!loc||r.tt===loc?card(r,i):''}).join('')||'<p>Hiện chưa có mã nào.</p>';charts();
}
function draw(){
  var m=rows('mua').map(function(r){return r.ma}),x=D.idx,KY=['trước 2021','2021-2023','từ 2024'],B=D.bt;
  loc=m.length?'mua':'cho';
  var good=['vuot','hoi'].filter(function(k){return B[k].dat}).map(function(k){return'"'+K[k]+'"'});
  box.innerHTML='<div class="gd-top"><h2>'+(m.length?(m.length<6?'Có điểm mua: '+m.map(E).join(', '):m.length+' mã có điểm mua'):'Chưa có mã nào đủ điều kiện mua')+'</h2><p>Giá đóng cửa '+E(D.phien)+'. VN-Index '+n(x.gia,2)+' ('+pc(x.doi)+'), đang '+(x.tot?'trên':'dưới')+' trung bình 50 phiên là '+n(x.ma50,2)+'.</p><p>'+E(D.chung.tin)+' '+src(D.chung.nguon)+'</p></div>'+
    '<div class="gd-von"><label>Vốn (triệu đồng)<input id="gd-von" inputmode="decimal" autocomplete="off" value="100"></label><label>Lỗ tối đa mỗi lệnh (%)<input id="gd-rui" inputmode="decimal" autocomplete="off" value="1"></label></div><div class="row gd-loc" id="gd-loc"></div><div id="gd-ds"></div>'+
    '<div class="gd-sau"><h2>Tín hiệu này từng đúng bao nhiêu?</h2><p>'+(good.length?'Kiểu '+good.join(' và ')+' có lãi trung bình và hơn cách mua bất kỳ lúc nào ở cả ba giai đoạn. Phần lớn lệnh vẫn lỗ nhỏ, lãi đến từ số ít lệnh thắng lớn.':'Chưa kiểu tín hiệu nào có lãi ở cả ba giai đoạn, nên tool không báo mua.')+'</p>'+
    '<table><tr><th>Cách mua</th><th>Số lệnh</th><th>Có lời</th><th>Lãi TB</th></tr>'+[['vuot',K.vuot],['hoi',K.hoi],['nen','Mua bất kỳ lúc nào']].map(function(a){return[2,1,0].map(function(i){var s=B[a[0]].ky[i];return'<tr><td>'+a[1]+', '+KY[i]+'</td><td>'+n(s.n)+'</td><td>'+(s.n?n(s.win,1)+'%':'')+'</td><td>'+(s.n?pc(s.avg):'')+'</td></tr>'}).join('')}).join('')+'</table>'+
    '<p class="sub">Thử trên '+D.soma+' mã từ '+E(D.tu)+', đã trừ phí 0,15% mỗi chiều và thuế bán 0,1%, chỉ bán từ phiên T+3, giữ tối đa 80 phiên. Cách này được chọn sau khi thử 36 cách trên cùng dữ liệu và chưa tính tin tức, nên kết quả thật có thể kém hơn.</p></div>'+
    '<div class="gd-sau"><h2>Cách đọc</h2><p>Mua chỉ hiện khi biểu đồ có tín hiệu, tin không xấu và VN-Index nằm trên trung bình 50 phiên. Cắt lỗ cách giá mua 2 lần biên độ dao động trung bình. Điểm bán là khi giá đóng cửa dưới trung bình 20 phiên, đường màu xanh dương trên biểu đồ, và mốc này đổi mỗi ngày.</p><p>Cổ phiếu mua xong phải chờ về tài khoản mới bán được, nên giá có thể rơi quá mức cắt lỗ. Đây là ước lượng từ quá khứ, không phải cam kết lợi nhuận.</p><p class="sub">Cập nhật lúc '+E(D.luc)+'. Nguồn giá: '+D.nguon.map(E).join(', ')+'.</p></div>';
  ['gd-von','gd-rui'].forEach(function(i){
    try{var v=localStorage.getItem('neko-'+i);if(v)$(i).value=v}catch(e){}
    $(i).oninput=function(){try{localStorage.setItem('neko-'+i,$(i).value)}catch(e){}[].forEach.call(box.querySelectorAll('[data-q]'),function(q){q.textContent=size(D.rows[q.getAttribute('data-q')])})};
  });
  $('gd-loc').onclick=function(e){var b=e.target.closest('button');if(!b)return;loc=b.getAttribute('data-f');list();$('gd-loc').querySelector('[aria-pressed=true]').focus()};
  list();
}
function open(b){
  box=b;if(D)charts();if(busy||(D&&Date.now()-at<600000))return;
  busy=true;if(!D)box.innerHTML='<p>Đang tải bảng giao dịch…</p>';
  fetch('./giao-dich.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){
    at=Date.now();if(!D||D.luc!==j.luc){D=j;draw()}
  }).catch(function(){
    if(D)return;box.innerHTML='<p>Chưa tải được bảng giao dịch.</p><button class="btn" type="button">Thử lại</button>';box.querySelector('button').onclick=function(){open(box)};
  }).then(function(){busy=false});
}
var w=innerWidth;addEventListener('resize',function(){if(innerWidth!==w){w=innerWidth;charts()}});
window.GiaoDich={open:open};
})();
