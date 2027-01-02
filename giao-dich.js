// Tab Giao dịch: đọc giao-dich.json (phân tích cuối phiên và tin công khai) rồi vẽ, sau đó lấy giá trong phiên từ VNDirect. File json do tool quét cổ phiếu tạo ra.
// Repo này công khai, nên đừng đưa danh mục hay số tiền thật vào json. Vốn nhập ở đây chỉ lưu trong máy.
(function(){
'use strict';
var D=null,box=null,loc='',busy=false,at=0;
var TT={mua:'Mua được',tham:'Mua thăm dò',cho:'Chờ',tranh:'Tránh mua mới',thieu:'Thiếu dữ liệu giá'},K={vuot:'Vượt đỉnh 60 phiên',hoi:'Hồi về trung bình 20 phiên'};
function $(i){return document.getElementById(i)}
function E(s){return String(s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function n(x,d){return Number(x).toLocaleString('vi-VN',{maximumFractionDigits:d||0,minimumFractionDigits:d||0})}
function g(x){var t=x<10000?10:x<50000?50:100;return n(Math.round(x/t)*t)}
function pc(x){return(x>0?'+':'')+n(x,2)+'%'}
function src(a){return/^https:\/\//.test(a[1])?'<a href="'+E(a[1])+'" target="_blank" rel="noopener noreferrer">'+E(a[0])+'</a>':E(a[0])}
function rows(k){return D.rows.filter(function(r){return!k||r.tt===k})}
function num(i){return parseFloat($(i).value.replace(',','.'))||0}
function size(r){
  var v=num('gd-von')*1e6,q=Math.floor(Math.min(v*num('gd-rui')/100/(r.hi-r.stop),v/r.hi)*(D.idx.tot?1:.5)/100)*100;
  return q>0?n(q)+' cp, khoảng '+n(q*r.hi/1e6,1)+' triệu':'Vốn chưa đủ 100 cp';
}
function li(c,s){return'<li class="'+(c>0?'up':c<0?'dn':'')+'"><span>'+s+'</span></li>'}
function tinOf(r,c){return r.tin.filter(function(x){return x.c===c}).map(function(x){return li(c,E(x.t)+' '+src(x.n))}).join('')}
function why(r,dung){
  // Lý do lấy từ tin tức trước, rồi tới biểu đồ
  var c=dung?1:-1,a=tinOf(r,c),b=((dung?r.tot:r.xau)||[]).map(function(s){return li(c,E(s))}).join('');
  if(!dung&&r.why&&r.why.length)b=li(-1,'Tool loại vì: '+r.why.map(E).join('; ')+'.')+b;
  return'<h4>'+(dung?'Vì sao nên mua':'Vì sao nên tránh')+'</h4><ul>'+(a+b||li(0,'Chưa thấy lý do rõ ràng.'))+'</ul>';
}
function card(r,i){
  var tag='<small class="'+(r.tt==='mua'||r.tt==='tham'?'up':r.tt==='tranh'?'dn':'')+'">'+TT[r.tt]+'</small>',them=tinOf(r,0);
  var tin=why(r,true)+why(r,false)+(them?'<h4>Cần biết thêm</h4><ul>'+them+'</ul>':'');
  if(r.tt==='thieu')return'<article class="gd-ma"><div class="gd-h"><h3>'+E(r.ma)+tag+'</h3></div>'+tin+'</article>';
  var k=r.kieu||r.cho,t=r.kieu?'Tín hiệu: '+K[k].toLowerCase()+'.':(r.tt==='tranh'?'Chỉ xem lại nếu':'Chờ')+(k==='vuot'?' giá vượt '+g(r.lo)+' với khối lượng trên '+n(r.kl/1e6,1)+' triệu cp.':' giá lùi về '+g(r.lo)+'-'+g(r.hi)+' rồi bật lên.');
  if(r.tt==='tham')t+=' VN-Index còn yếu nên chỉ mua nửa khối lượng.';
  function d(a,b,c){return'<div><dt>'+a+'</dt><dd'+(c||'')+'>'+b+'</dd></div>'}
  var z=r.db.nt==null?null:D.db.nhom[Math.min(3,r.db.nt)],dat=r.thay.filter(function(a){return a[1]}).length;
  return'<article class="gd-ma" data-ma="'+E(r.ma)+'"><div class="gd-h"><h3>'+E(r.ma)+tag+'</h3><div data-gia="'+i+'">'+gia(r)+'</div></div>'+
    '<svg data-i="'+i+'" role="img" aria-label="Biểu đồ nến 60 phiên của '+E(r.ma)+'"></svg><div class="gd-tip"></div><p class="gd-live" data-live="'+i+'">'+live(r)+'</p><p>'+t+'</p><dl>'+
    d('Vùng mua',g(r.lo)+'-'+g(r.hi))+d('Cắt lỗ',g(r.stop),' class="dn"')+d('Bán khi đóng cửa dưới',g(r.ma20))+
    (r.tt==='tranh'?'':d('Số lượng tối đa',size(r),' data-q="'+i+'"'))+
    d('Dự báo 20 phiên tới',g(r.db.lo)+'-'+g(r.db.hi))+(z?d('Khả năng giá tăng',n(z.up)+'%'):'')+'</dl>'+tin+
    '<details><summary>'+(r.thay.length?'Các bậc thầy: '+dat+'/5 ủng hộ':'Chỉ báo kỹ thuật')+'</summary>'+
    (r.thay.length?'<ul>'+r.thay.map(function(a){return li(a[1]?1:-1,'<b>'+E(a[0])+':</b> '+(a[1]?'ủng hộ. ':'chưa ủng hộ. ')+E(a[2]))}).join('')+'</ul>':'<p>Mã này chưa đủ dữ liệu một năm để chấm theo các bậc thầy.</p>')+
    '<dl>'+r.cb.map(function(a){return d(E(a[0]),E(a[1])+', '+E(a[2]))}).join('')+'</dl></details></article>';
}
/* Giá trong phiên. Bảng phân tích chốt theo giá đóng cửa, giá ở đây chỉ để so với vùng mua và mốc bán */
function gia(r){
  return'<b>'+g(r.gia)+'</b> <span class="'+(r.doi<0?'dn':'up')+'">'+pc(r.doi)+'</span><div class="sub">'+(r.gtgd?n(r.gtgd)+' tỷ/phiên':'')+'</div>';
}
function live(r){
  var p=r.gia,mua=r.tt==='mua'||r.tt==='tham';
  if(p<=r.stop&&mua)return'<b class="dn">Giá đã chạm mức cắt lỗ.</b>';
  if(p<r.ma20)return'<b class="dn">Nếu đang giữ: giá dưới mốc bán, nên thoát khi đóng cửa vẫn vậy.</b>';
  if(r.tt==='tranh')return'Nếu đang giữ: chưa chạm mốc bán.';
  if(p>=r.lo&&p<=r.hi)return mua?'<b class="up">Giá đang trong vùng mua.</b>':'<b>Giá đã vào vùng mua, chờ hết phiên để xác nhận tín hiệu.</b>';
  return p>r.hi?'Giá đã cao hơn vùng mua, đừng mua đuổi.':'Giá còn dưới vùng mua '+n((r.lo/p-1)*100,1)+'%.';
}
function vn(){return new Date(Date.now()+25200000)}
function trongPhien(){var d=vn(),m=d.getUTCHours()*60+d.getUTCMinutes(),w=d.getUTCDay();return w>0&&w<6&&((m>=540&&m<=690)||(m>=780&&m<=905))}
function lay(ma){
  var b=Math.floor(Date.now()/1000);
  return fetch('https://dchart-api.vndirect.com.vn/dchart/history?resolution=D&symbol='+encodeURIComponent(ma)+'&from='+(b-2592000)+'&to='+(b+86400)).then(function(x){if(!x.ok)throw 0;return x.json()}).then(function(j){
    return(j.t||[]).map(function(t,i){return[new Date(t*1000).toISOString().slice(0,10),+j.o[i],+j.h[i],+j.l[i],+j.c[i]]}).filter(function(x){return x[4]>0});
  });
}
function gop(r,a){
  // Nến gốc là nến của phiên đã phân tích. Nếu giá phiên đó bị điều chỉnh (chia cổ tức, tách) thì co mọi mốc theo
  var i=-1;a.forEach(function(x,k){if(x[0]===r.ngay)i=k});if(i<0)return false;
  a=a.map(function(x){return[x[0]].concat(x.slice(1).map(function(v){return v*1000}))});
  var s=r.goc||(r.goc={gia:r.gia,lo:r.lo,hi:r.hi,stop:r.stop,ma20:r.ma20,dlo:r.db.lo,dhi:r.db.hi,ck:r.ck}),f=a[i][4]/s.gia;if(Math.abs(f-1)<.003)f=1;
  ['lo','hi','stop','ma20'].forEach(function(k){r[k]=s[k]*f});r.db.lo=s.dlo*f;r.db.hi=s.dhi*f;
  var moi=a.slice(i+1);
  r.ck=s.ck.map(function(c){return[c[0]].concat(c.slice(1).map(function(v){return v==null?v:v*f}))}).concat(moi.map(function(x){return[x[0].slice(5)].concat(x.slice(1),null)})).slice(-60);
  var e=a[a.length-1];r.gia=e[4];if(a.length>1)r.doi=(e[4]/a[a.length-2][4]-1)*100;r.luc=e[0];
  return true;
}
var chay=false,hen=null,lan=0;
function capNhat(){
  clearTimeout(hen);if(!D||!box||!box.offsetParent||document.hidden||chay)return;
  chay=true;var d=D,q=d.rows.filter(function(r){return r.ck&&r.ck.length}),ok=0,k=0;
  function tiep(){
    if(k>=q.length||d!==D)return Promise.resolve();
    var r=q[k++];return lay(r.ma).then(function(a){if(gop(r,a))ok++},function(){}).then(tiep);
  }
  var chi=lay('VNINDEX').then(function(a){var e=a[a.length-1],z=a[a.length-2];if(e&&z){d.idx.gia=e[4];d.idx.doi=(e[4]/z[4]-1)*100}},function(){});
  Promise.all([chi,tiep(),tiep(),tiep(),tiep()]).then(function(){
    chay=false;if(d!==D)return;
    if(ok){lan=Date.now();D.rows.forEach(function(r,i){
      var a=box.querySelector('[data-gia="'+i+'"]');if(!a)return;a.innerHTML=gia(r);box.querySelector('[data-live="'+i+'"]').innerHTML=live(r);
      // Mốc có thể đã co theo cổ tức nên viết lại
      var dd=box.querySelector('[data-ma="'+r.ma+'"] dl').querySelectorAll('dd');dd[0].textContent=g(r.lo)+'-'+g(r.hi);dd[1].textContent=g(r.stop);dd[2].textContent=g(r.ma20);
    });$('gd-idx').innerHTML=chiSo();$('gd-bang').firstChild.innerHTML=bang();charts()}
    $('gd-luc').textContent=trangThai(ok,q.length);
    if(trongPhien())hen=setTimeout(capNhat,60000);else hen=setTimeout(capNhat,600000);
  });
}
function trangThai(ok,all){
  if(!ok)return'Chưa lấy được giá mới từ VNDirect, đang hiện giá đóng cửa '+D.phien+'.';
  var d=new Date(lan),m=d.getMinutes();
  return'Giá lấy lúc '+d.getHours()+':'+(m<10?'0':'')+m+(ok<all?' cho '+ok+'/'+all+' mã':'')+(trongPhien()?', tự làm mới mỗi phút.':'. Ngoài giờ giao dịch nên giá đứng yên.');
}
function chiSo(){var x=D.idx,tot=x.gia>x.ma50;return'<span class="gd-nhan">VN-Index</span><strong>'+n(x.gia,2)+'</strong><span class="'+(x.doi<0?'dn':'up')+'">'+pc(x.doi)+'</span><span class="gd-nhan">Đang '+(tot?'trên':'dưới')+' trung bình 50 phiên là '+n(x.ma50,2)+'</span>'}
/* Hoa văn vân lưới như trên tờ tiền: nhiều đường cong lệch pha quấn quanh một tâm */
function van(R,song,lop){
  var h='',a,k,i;
  for(k=0;k<lop;k++){h+='<path d="';for(i=0;i<=240;i++){a=i/240*2*Math.PI;var q=R*(.68+.3*Math.sin(song*a+k*2*Math.PI/lop)*Math.cos(k*Math.PI/lop));h+=(i?'L':'M')+(q*Math.cos(a)).toFixed(1)+' '+(q*Math.sin(a)).toFixed(1)}h+='Z"/>'}
  return'<svg class="gd-van" viewBox="-100 -100 200 200" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".5">'+h+'</svg>';
}
/* Dải giá chạy, bấm vào mã để tới thẻ của mã đó */
function bang(){
  var a=D.rows.filter(function(r){return r.ck&&r.ck.length}).map(function(r){return'<span data-toi="'+E(r.ma)+'"><b>'+E(r.ma)+'</b> '+g(r.gia)+' <i class="'+(r.doi<0?'dn':'up')+'">'+(r.doi<0?'▼':'▲')+n(Math.abs(r.doi),2)+'%</i></span>'}).join('');
  return'<div>'+a+'</div><div aria-hidden="true">'+a+'</div>';
}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&Date.now()-lan>60000)capNhat()});
// g: cách viết giá. Mã không có vùng mua (vàng) thì bỏ dải Mua và vạch Cắt
function chart(s,r,g){
  var W=s.clientWidth,H=170,co=r.lo!=null,R=co?40:0,c=r.ck,w=(W-R)/c.length,lo=co?r.stop:1e18,hi=co?r.hi:0,h='',p='';if(!W)return;
  c.forEach(function(x){hi=Math.max(hi,x[2]);lo=Math.min(lo,x[3])});
  function y(v){return 10+(hi-v)/(hi-lo)*(H-20)}
  if(co){
    h+='<rect x="0" y="'+y(r.hi)+'" width="'+(W-R)+'" height="'+Math.max(3,y(r.lo)-y(r.hi))+'" fill="var(--text)" opacity=".14"/><line x1="0" x2="'+(W-R)+'" y1="'+y(r.stop)+'" y2="'+y(r.stop)+'" stroke="var(--warn)" stroke-dasharray="4 4"/>';
    var ym=y((r.lo+r.hi)/2)+4,yc=Math.max(y(r.stop)+4,ym+15);if(yc>H-3){yc=H-3;ym=Math.min(ym,yc-15)}
    h+='<text x="'+(W-R+6)+'" y="'+ym+'">Mua</text><text x="'+(W-R+6)+'" y="'+yc+'">Cắt</text>';
  }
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
function charts(){if(D&&box&&box.offsetParent)[].forEach.call(box.querySelectorAll('svg[data-i]'),function(s){chart(s,D.rows[s.getAttribute('data-i')],g)})}
function list(){
  var f=[rows('mua').length?['mua',TT.mua]:['tham',TT.tham],['cho',TT.cho],['tranh','Tránh'],['','Tất cả']];
  $('gd-loc').innerHTML=f.map(function(a){return'<button class="btn" type="button" data-f="'+a[0]+'" aria-pressed="'+(loc===a[0])+'">'+a[1]+' '+rows(a[0]).length+'</button>'}).join('');
  $('gd-ds').innerHTML=D.rows.map(function(r,i){return!loc||r.tt===loc?card(r,i):''}).join('')||'<p>Hiện chưa có mã nào.</p>';charts();
}
function draw(){
  var m=rows('mua').map(function(r){return r.ma}),KY=['trước 2021','2021-2023','từ 2024'],B=D.bt;
  loc=m.length?'mua':rows('tham').length?'tham':'cho';var th=rows('tham').map(function(r){return r.ma});
  var good=['vuot','hoi'].filter(function(k){return B[k].dat}).map(function(k){return'"'+K[k]+'"'});
  box.innerHTML='<div class="gd-bang" id="gd-bang"><div class="gd-chay">'+bang()+'</div></div><div class="gd-top">'+van(96,12,16)+'<h2>'+(m.length?(m.length<6?'Có điểm mua: '+m.map(E).join(', '):m.length+' mã có điểm mua'):th.length?'Chỉ nên mua thăm dò: '+th.map(E).join(', '):'Chưa có mã nào đủ điều kiện mua')+'</h2><div id="gd-idx">'+chiSo()+'</div><p class="sub" id="gd-luc" role="status">Đang lấy giá mới…</p><p>'+E(D.chung.tin)+' '+src(D.chung.nguon)+'</p></div>'+
    '<div class="gd-von"><label>Vốn (triệu đồng)<input id="gd-von" inputmode="decimal" autocomplete="off" value="100"></label><label>Lỗ tối đa mỗi lệnh (%)<input id="gd-rui" inputmode="decimal" autocomplete="off" value="1"></label></div><div class="row gd-loc" id="gd-loc"></div><div id="gd-ds"></div>'+
    '<div class="gd-sau"><h2>Tín hiệu này từng đúng bao nhiêu?</h2><p>'+(good.length?'Kiểu '+good.join(' và ')+' có lãi trung bình và hơn cách mua bất kỳ lúc nào ở cả ba giai đoạn. Phần lớn lệnh vẫn lỗ nhỏ, lãi đến từ số ít lệnh thắng lớn.':'Chưa kiểu tín hiệu nào có lãi ở cả ba giai đoạn, nên tool không báo mua.')+'</p>'+
    '<table><tr><th>Cách mua</th><th>Số lệnh</th><th>Có lời</th><th>Lãi TB</th></tr>'+[['vuot',K.vuot],['hoi',K.hoi],['nen','Mua bất kỳ lúc nào']].map(function(a){return[2,1,0].map(function(i){var s=B[a[0]].ky[i];return'<tr><td>'+a[1]+', '+KY[i]+'</td><td>'+n(s.n)+'</td><td>'+(s.n?n(s.win,1)+'%':'')+'</td><td>'+(s.n?pc(s.avg):'')+'</td></tr>'}).join('')}).join('')+'</table>'+
    '<p class="sub">Thử trên '+D.soma+' mã từ '+E(D.tu)+', đã trừ phí 0,15% mỗi chiều và thuế bán 0,1%, chỉ bán từ phiên T+3, giữ tối đa 80 phiên. Cách này được chọn sau khi thử khoảng 40 cách trên cùng dữ liệu và chưa tính tin tức, nên kết quả thật có thể kém hơn.</p></div>'+
    '<div class="gd-sau"><h2>Dự báo đáng tin tới đâu?</h2><p>Khoảng giá 20 phiên được tính để đúng 8 trên 10 lần. Thử lại từ 2024, giá thật nằm trong khoảng '+n(D.db.phu)+'% số lần.</p><p>Hướng tăng hay giảm thì khó hơn nhiều. Khi từ 3 bậc thầy trở lên cùng ủng hộ, từ 2024 giá tăng '+n(D.db.nhom[3].up24)+'% số lần, gần như tung đồng xu, nhưng lãi trung bình là '+pc(D.db.nhom[3].tb24)+' so với '+pc(D.db.nhom[0].tb24)+' khi không ai ủng hộ. Vì vậy cắt lỗ quan trọng hơn đoán hướng.</p></div><div class="gd-sau"><h2>Cách đọc</h2><p>Mua hiện khi biểu đồ có tín hiệu và tin không xấu nghiêm trọng. Khi VN-Index dưới trung bình 50 phiên, tool chuyển thành mua thăm dò với nửa khối lượng. Cắt lỗ cách giá mua 2 lần biên độ dao động trung bình. Điểm bán là khi giá đóng cửa dưới trung bình 20 phiên, đường màu xanh dương trên biểu đồ, và mốc này đổi mỗi ngày.</p><p>Năm phương pháp được chấm theo cách tool tự diễn giải từ sách của họ, không phải nhận định của chính họ về mã này.</p><p>Cổ phiếu mua xong phải chờ về tài khoản mới bán được, nên giá có thể rơi quá mức cắt lỗ. Đây là ước lượng từ quá khứ, không phải cam kết lợi nhuận.</p><p class="sub">Phân tích theo giá đóng cửa '+E(D.phien)+', chạy lúc '+E(D.luc)+'. Nguồn giá: '+D.nguon.map(E).join(', ')+'.</p></div>';
  ['gd-von','gd-rui'].forEach(function(i){
    try{var v=localStorage.getItem('neko-'+i);if(v)$(i).value=v}catch(e){}
    $(i).oninput=function(){try{localStorage.setItem('neko-'+i,$(i).value)}catch(e){}[].forEach.call(box.querySelectorAll('[data-q]'),function(q){q.textContent=size(D.rows[q.getAttribute('data-q')])})};
  });
  $('gd-loc').onclick=function(e){var b=e.target.closest('button');if(!b)return;loc=b.getAttribute('data-f');list();$('gd-loc').querySelector('[aria-pressed=true]').focus()};
  $('gd-bang').onclick=function(e){var s=e.target.closest('[data-toi]');if(!s)return;var ma=s.getAttribute('data-toi');loc=D.rows.filter(function(r){return r.ma===ma})[0].tt;if(loc==='thieu')loc='';list();box.querySelector('[data-ma="'+ma+'"]').scrollIntoView()};
  list();
}
function open(b){
  box=b;if(D){charts();if(Date.now()-lan>60000)capNhat()}if(busy||(D&&Date.now()-at<600000))return;
  busy=true;if(!D)box.innerHTML='<p>Đang tải bảng giao dịch…</p>';
  fetch('./giao-dich.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){
    at=Date.now();if(!D||D.luc!==j.luc){D=j;draw();chay=false;capNhat()}
  }).catch(function(){
    if(D)return;box.innerHTML='<p>Chưa tải được bảng giao dịch.</p><button class="btn" type="button">Thử lại</button>';box.querySelector('button').onclick=function(){open(box)};
  }).then(function(){busy=false});
}
var w=innerWidth;addEventListener('resize',function(){if(innerWidth!==w){w=innerWidth;charts()}});
/* Ba mục nhỏ trong tab Giao dịch. Crypto và vàng nằm trong crypto-vang.js */
var MUC=[['cp','Cổ phiếu'],['cr','Crypto'],['va','Vàng']],muc='cp';try{var mm=localStorage.getItem('neko-gd-muc');if(mm==='cr'||mm==='va')muc=mm}catch(e){}
function chon(m,goc){
  muc=m;try{localStorage.setItem('neko-gd-muc',m)}catch(e){}
  MUC.forEach(function(a){var b=$('gm-'+a[0]);b.setAttribute('aria-selected',String(a[0]===m));b.tabIndex=a[0]===m?0:-1;$('gp-'+a[0]).hidden=a[0]!==m});
  if(m==='cp')open($('gp-cp'));else if(window.CryptoVang)CryptoVang.open(m,$('gp-'+m));
}
function mo(goc){
  if(!$('gp-cp')){
    goc.innerHTML='<div class="gd-muc" role="tablist" aria-label="Loại tài sản">'+MUC.map(function(a){return'<button type="button" role="tab" id="gm-'+a[0]+'" aria-controls="gp-'+a[0]+'">'+a[1]+'</button>'}).join('')+'</div>'+MUC.map(function(a){return'<div id="gp-'+a[0]+'" role="tabpanel" aria-labelledby="gm-'+a[0]+'" hidden></div>'}).join('');
    MUC.forEach(function(a){$('gm-'+a[0]).onclick=function(){chon(a[0])}});
    goc.firstChild.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?2:0;if(!d)return;var i=0;MUC.forEach(function(a,k){if(a[0]===muc)i=k});chon(MUC[(i+d)%3][0]);$('gm-'+muc).focus()});
  }
  chon(muc);
}
window.GiaoDich={open:mo,h:{E:E,n:n,pc:pc,src:src,li:li,van:van,chart:chart}};
})();
