// Danh sách crypto tăng mạnh trong 24 giờ. Lấy thẳng giá công khai của Binance trên trình duyệt, chỉ khi đang mở mục Crypto.
(function(){
'use strict';
var H=window.GiaoDich.h,E=H.E,n=H.n,pc=H.pc,BN='https://data-api.binance.vision/api/v3/',hop=null,hen=null,chay=false,luc=0,rows=null;
// Mã đuôi B trên Binance là cổ phiếu Mỹ token hoá, trừ vài đồng thật sau đây
var THAT=' BNB DGB TRB CKB SHIB ARB BB YB ',BO=' USDC TUSD FDUSD USD1 USDP BUSD DAI EUR EURI AEUR XUSD BFUSD USDE RLUSD U PAXG XAUT WBTC WBETH BNSOL USDS ';
var NHAN={tang:['Còn đang tăng','up'],nong:['Tăng nóng, dễ đảo chiều','dn'],chung:['Đang chững lại',''],roi:['Đang rơi lại','dn']},THU={tang:0,nong:1,chung:2,roi:3};
function u(x){return n(x,x>=1000?0:x>=1?2:x>=.1?4:x>=.001?5:8)}
function lay(p){return fetch(BN+p).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function loc(a){
  return a.map(function(x){return{ma:x.symbol.replace(/USDT$/,''),s:x.symbol,gia:+x.lastPrice,doi:(x.lastPrice/x.openPrice-1)*100,cao:+x.highPrice,thap:+x.lowPrice,kl:+x.quoteVolume}}).filter(function(r){
    return/USDT$/.test(r.s)&&BO.indexOf(' '+r.ma+' ')<0&&(!/B$/.test(r.ma)||THAT.indexOf(' '+r.ma+' ')>=0)&&r.doi>=5&&r.doi<1000&&r.kl>=2e6;
  }).sort(function(a,b){return b.doi-a.doi}).slice(0,10);
}
function gio(r){
  return lay('klines?interval=1h&limit=40&symbol='+r.s).then(function(k){
    if(k.length<24)return; // đồng mới lên sàn, chưa đủ dữ liệu
    var c=k.map(function(x){return+x[4]}),tb=function(e){return c.slice(e-20,e).reduce(function(a,b){return a+b},0)/20},L=c.length,a=0,i;
    for(i=L-14;i<L;i++)a+=(Math.max(+k[i][2],c[i-1])-Math.min(+k[i][3],c[i-1]))/14;
    r.m=tb(L);r.len=r.m>tb(L-3);r.cat=r.gia-2*a;
    r.tt=r.gia<r.m?'roi':r.doi>=20?'nong':r.len&&(r.gia-r.thap)/(r.cao-r.thap)>=.67?'tang':'chung';
  }).catch(function(){});
}
function the(r){
  var t=NHAN[r.tt],o=function(a,b,c){return'<div><dt>'+a+'</dt><dd'+(c?' class="dn"':'')+'>'+b+'</dd></div>'};
  return'<article class="tm"><div class="tm-h"><div><b>'+E(r.ma)+'</b><span class="'+(t?t[1]:'')+'">'+(t?t[0]:'Chưa đủ dữ liệu')+'</span></div><div><b class="up">'+pc(r.doi)+'</b><span>'+u(r.gia)+' USD</span></div></div><dl>'+
    (t&&r.tt!=='roi'?o('Cắt lỗ nếu vào lúc này',u(r.cat)+' ('+n((r.cat/r.gia-1)*100,1)+'%)',1)+o('Thoát khi nến giờ đóng dưới',u(r.m)):'')+o('Cách đỉnh 24 giờ',n((1-r.gia/r.cao)*100,1)+'%')+o('Giao dịch 24 giờ',n(r.kl/1e6,1)+' triệu USD')+'</dl>'+(r.kl<5e6?'<p class="sub">Ít người giao dịch, khó bán đúng giá.</p>':'')+'</article>';
}
function ve(loi){
  if(!hop)return;var t=new Date(luc),s=function(x){return(x<10?'0':'')+x};
  hop.innerHTML='<h2>Tăng mạnh trong 24 giờ</h2><p class="tm-canh"><b>Mua đuổi đồng đang tăng mạnh thường lỗ.</b> Thử gần 13.000 lần trong một năm qua, mua rồi giữ 24 giờ chỉ có lời 36% số lần, trung bình lỗ 1,2% mỗi lệnh. Danh sách này để theo dõi, không phải lời khuyên mua.</p>'+
    (rows?(rows.length?'<div class="tm-ds">'+rows.map(the).join('')+'</div>':'<p>Lúc này không có đồng nào tăng từ 5% với giao dịch trên 2 triệu USD.</p>'):'<p>'+(loi?'Chưa lấy được danh sách, sẽ tự thử lại.':'Đang lấy danh sách…')+'</p>')+
    (rows?'<p class="sub" role="status">'+(loi?'Mất kết nối, đang hiện danh sách lúc ':'Giá Binance lúc ')+t.getHours()+':'+s(t.getMinutes())+', tự làm mới mỗi 2 phút. Chỉ tính đồng tăng từ 5% và giao dịch trên 2 triệu USD trong 24 giờ.</p>':'')+
    '<details><summary>Thử trên giá quá khứ ra sao?</summary><table><tr><th>Lúc mua</th><th>Số lần</th><th>Có lời</th><th>Lãi TB</th><th>Có cắt lỗ</th></tr><tr><td>Còn đang tăng</td><td>7.075</td><td>39%</td><td>-0,5%</td><td>-0,4%</td></tr><tr><td>Đang chững lại</td><td>2.480</td><td>32%</td><td>-1,7%</td><td>-1,0%</td></tr><tr><td>Tăng nóng (từ 20%)</td><td>1.898</td><td>28%</td><td>-3,2%</td><td>-1,2%</td></tr><tr><td>Đang rơi lại</td><td>1.534</td><td>37%</td><td>-1,3%</td><td>-0,4%</td></tr></table><p>Ba cột giữa là mua rồi giữ đủ 24 giờ. Cột cuối là lãi trung bình khi thoát theo hai mốc trong danh sách. Cắt lỗ giúp lỗ ít hơn, chưa biến thành lời.</p><p class="sub">Giá giờ của 407 đồng trên Binance, từ 1/2026 tới 1/2027, mỗi lần đồng tăng từ 5% với giao dịch từ 5 triệu USD. Đã trừ phí 0,2% mua và bán, chưa tính trượt giá.</p></details>';
}
function capNhat(){
  clearTimeout(hen);if(!hop||document.hidden||!hop.offsetParent||chay)return;
  var con=120000-(Date.now()-luc);if(rows&&con>0){hen=setTimeout(capNhat,con);return}
  chay=true;lay('ticker/24hr?type=MINI&symbolStatus=TRADING').then(function(a){var r=loc(a);return Promise.all(r.map(gio)).then(function(){
    rows=r.sort(function(a,b){return(a.tt?THU[a.tt]:4)-(b.tt?THU[b.tt]:4)||b.doi-a.doi});luc=Date.now();var d=hop.querySelector('details'),mo=d&&d.open;ve();hop.querySelector('details').open=!!mo;
  })}).catch(function(){ve(true)}).then(function(){chay=false;hen=setTimeout(capNhat,rows&&Date.now()-luc<5000?120000:30000)});
}
document.addEventListener('visibilitychange',capNhat);
window.TangManh={open:function(b){if(hop!==b){hop=b;ve()}capNhat()}};
})();
