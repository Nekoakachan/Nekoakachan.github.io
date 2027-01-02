/* Scale, vòng bậc 5, vòng hoà thanh và điệu đàn cho luyen-dan.html. Dùng chung lý thuyết với guitar.js */
(()=>{
const G=typeof module!='undefined'?require('./guitar.js'):window.Guitar,{mod,deg,spell}=G,STD=G.TUNINGS[0].m,MAX=17;

// ===== Scale =====
// [id, tên, các bậc, nhóm, cảm giác]; nen: scale năm nốt dùng làm khung, anh: quãng từ nốt gốc tới giọng trưởng song song để tìm thế tay
const SCALES=[
['truong','Trưởng (Ionian)','1 2 3 4 5 6 7','Cơ bản','Sáng và trọn vẹn, nền của hầu hết bài giọng trưởng.',0],
['thu','Thứ tự nhiên (Aeolian)','1 2 b3 4 5 b6 b7','Cơ bản','Buồn, nền của hầu hết bài giọng thứ.',3],
['ngu-truong','Ngũ cung trưởng','1 2 3 5 6','Cơ bản','Năm nốt dễ nghe, hợp dạo bài pop và country giọng trưởng.'],
['ngu-thu','Ngũ cung thứ','1 b3 4 5 b7','Cơ bản','Nên học đầu tiên để solo. Dùng được cho rock, blues, pop.'],
['blues','Blues','1 b3 4 b5 5 b7','Cơ bản','Ngũ cung thứ thêm một nốt xanh (b5), lướt qua nốt này chứ ít khi dừng lại.'],
['blues-truong','Blues trưởng','1 2 b3 3 5 6','Cơ bản','Ngũ cung trưởng thêm nốt b3, nghe vui và lả lướt.'],
['hoa-thanh','Thứ hoà thanh','1 2 b3 4 5 b6 7','Giọng thứ','Có nốt 7 kéo mạnh về gốc, hợp với hợp âm V7 trong giọng thứ.',3],
['giai-dieu','Thứ giai điệu','1 2 b3 4 5 6 7','Giọng thứ','Mượt hơn thứ hoà thanh, jazz dùng nhiều.',3],
['dorian','Dorian','1 2 b3 4 5 6 b7','Mode','Thứ nhưng có bậc 6 sáng, hợp funk và vòng im7 IV7.',10],
['phrygian','Phrygian','1 b2 b3 4 5 b6 b7','Mode','Tối, mang màu Tây Ban Nha.',8],
['lydian','Lydian','1 2 3 #4 5 6 7','Mode','Trưởng có bậc 4 thăng, mơ màng như nhạc phim.',7],
['mixolydian','Mixolydian','1 2 3 4 5 6 b7','Mode','Trưởng có bậc 7 giáng, hợp hợp âm 7 và rock.',5],
['locrian','Locrian','1 b2 b3 4 b5 b6 b7','Mode','Bất ổn nhất, dùng trên hợp âm nửa giảm.',1],
['bac','Ngũ cung điệu Bắc','1 2 4 5 6','Màu Á Đông','Năm nốt hò xự xang xê cống theo cao độ đàn guitar, màu dân ca vui.'],
['oan','Ngũ cung điệu Oán','1 3 4 5 6','Màu Á Đông','Gần với màu cải lương, nhạc gốc còn nhấn nhá nốt non già mà phím đàn không có.'],
['hirajoshi','Hirajoshi (Nhật)','1 2 b3 5 b6','Màu Á Đông','Màu đàn koto Nhật, buồn và vắng.'],
['phrygian-t','Phrygian trưởng','1 b2 3 4 5 b6 b7','Lạ và hay','Màu flamenco và Trung Đông, chơi trên hợp âm V7 của giọng thứ.',8],
['hung','Thứ Hungary','1 2 b3 #4 5 b6 7','Lạ và hay','Kịch tính, mang màu Digan.',3],
['lydian-t','Lydian trội','1 2 3 #4 5 6 b7','Lạ và hay','Hợp với hợp âm 7#11, sáng mà hơi lệch.',7],
['alt','Altered (siêu Locrian)','1 b2 b3 3 b5 b6 b7','Lạ và hay','Chứa mọi nốt biến đổi của hợp âm 7, chơi trên V7 ngay trước khi về nhà.',1],
['toan-cung','Toàn cung','1 2 3 #4 #5 b7','Lạ và hay','Các nốt cách đều một cung, lơ lửng như trong mơ.'],
['giam','Giảm (nửa cung, một cung)','1 b2 b3 3 #4 5 6 b7','Lạ và hay','Tám nốt đối xứng, chơi trên hợp âm 7b9.'],
].map(([id,name,d,group,say,rel])=>({id,name,degs:d.split(' ').map(deg),group,say,rel}));
const scale=id=>SCALES.find(s=>s.id==id);
const scaleRoot=(r,sc)=>G.rootName(r,sc);
/* nốt của scale: [{pc, d, name}] */
const notes=(r,sc)=>sc.degs.map(d=>({pc:mod(r+d.pc),d,name:spell(scaleRoot(r,sc),d)}));

// đi liền bậc từ một nốt trên dây 6, mỗi dây đúng per nốt
function run(pcs,start,per){const out=[];let p=STD[0]+start;for(let s=0;s<6;s++)for(let k=0;k<per;k++){out.push({s,f:p-STD[s]});do p++;while(!pcs.has(mod(p)))}return out}
// các nốt nằm gọn dưới bàn tay, từ ngăn w trong khoảng năm ngăn, không trùng cao độ giữa hai dây
function hand(pcs,w){const on=s=>[0,1,2,3,4].map(k=>w+k).filter(f=>pcs.has(mod(STD[s]+f))),out=[];
  for(let s=0;s<6;s++){const next=s<5&&on(s+1)[0]!=null?STD[s+1]+on(s+1)[0]:1e3;for(const f of on(s))if(STD[s]+f<next)out.push({s,f})}return out}
/* way: 'tay' là theo thế tay, 'ba' là ba nốt mỗi dây (chỉ cho scale bảy nốt). Trả về các kiểu, xếp từ thấp lên cao */
function shapes(r,sc,way='tay'){
  const pcs=new Set(sc.degs.map(d=>mod(r+d.pc))),n=sc.degs.length;let list=[];
  const starts=p=>[...Array(12).keys()].filter(f=>p.has(mod(STD[0]+f)));
  if(sc.id=='blues'||sc.id=='blues-truong'){const blue=mod(r+(sc.id=='blues'?6:3)),base=new Set([...pcs].filter(p=>p!=blue));
    list=starts(base).map(f=>{const b=run(base,f,2),add=[];for(let s=0;s<6;s++){const[x,y]=b.filter(q=>q.s==s).map(q=>q.f);for(let q=x+1;q<y;q++)if(mod(STD[s]+q)==blue)add.push({s,f:q})}
      for(let s=0;s<5;s++){const y=Math.max(...b.filter(q=>q.s==s).map(q=>q.f)),top=STD[s+1]+Math.min(...b.filter(q=>q.s==s+1).map(q=>q.f));if(mod(STD[s]+y+1)==blue&&STD[s]+y+1<top)add.push({s,f:y+1})}return b.concat(add)})}
  else if(n==5)list=starts(pcs).map(f=>run(pcs,f,2));
  else if(n==7&&way=='ba')list=starts(pcs).map(f=>run(pcs,f,3));
  else if(n==7){const k=mod(r+sc.rel-STD[0]);list=[-1,1,4,6,8].map(a=>hand(pcs,k+a))}
  else list=starts(pcs).map(f=>hand(pcs,f));
  list=list.map(b=>{let lo=Math.min(...b.map(q=>q.f)),hi=Math.max(...b.map(q=>q.f)),sh=0;while(lo+sh<0)sh+=12;while(hi+sh>MAX&&lo+sh-12>=0)sh-=12;
    return b.map(q=>({s:q.s,f:q.f+sh})).sort((a,c)=>a.s-c.s||a.f-c.f)});
  const box=b=>({notes:b,lo:Math.min(...b.map(q=>q.f)),hi:Math.max(...b.map(q=>q.f))}),seen=new Set;
  return list.map(box).filter(b=>{const k=JSON.stringify(b.notes);return!seen.has(k)&&seen.add(k)}).sort((a,b)=>a.lo-b.lo||a.hi-b.hi)}

// ===== Hợp âm theo bậc =====
const ROMAN=['I','II','III','IV','V','VI','VII'],FORM={'':['','m'],7:['7','m7'],maj7:['maj7','m(maj7)'],'°':['dim','dim'],'ø':['m7b5','m7b5'],'°7':['dim7','dim7'],6:['6','m6'],9:['9','m9'],sus4:['sus4','sus4'],'7sus4':['7sus4','7sus4'],maj9:['maj9','m(maj9)'],add9:['add9','m(add9)']};
/* 'bVII', 'ii7', 'vii°', 'iiø' trong giọng có nốt gốc r. Bậc luôn tính theo giọng trưởng cùng gốc */
function chord(r,minor,rn){
  const m=rn.match(/^([b#]?)(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)(.*)$/);if(!m||!FORM[m[3]])return null;
  const d=deg(m[1]+(ROMAN.indexOf(m[2].toUpperCase())+1)),key=(minor?G.rootName(r,{degs:[deg('b3')]}):G.rootName(r)),low=m[2]==m[2].toLowerCase();
  const sym=FORM[m[3]][low?1:0],t=G.type(sym),root=mod(r+d.pc);let name=spell(key,d);name={'E#':'F','B#':'C',Cb:'B',Fb:'E'}[name]||name;
  return{rn,root,type:t,name:name+sym,sym}}
const FAMILY={major:{'':'I ii iii IV V vi vii°',7:'Imaj7 ii7 iii7 IVmaj7 V7 vi7 viiø'},minor:{'':'i ii° bIII iv v bVI bVII',7:'i7 iiø bIIImaj7 iv7 v7 bVImaj7 bVII7'}};
const family=(r,minor,seven)=>FAMILY[minor?'minor':'major'][seven?7:''].split(' ').map(x=>chord(r,minor,x));
// hợp âm mượn ngoài giọng mà nghe vẫn hợp
const BORROW={major:['iv','bVII','bVI','bIII','II7','III7','V7'],minor:['V7','IV','bII','vii°7','I','II7']};
const voicing=c=>G.voicings(c.root,c.type,G.TUNINGS[0])[0].s;
/* hợp âm dựng được từ các nốt của scale, dùng để gợi ý đệm */
function fit(r,sc){const ns=notes(r,sc),pcs=new Set(ns.map(n=>n.pc)),out=[];for(const n of ns)for(const sym of['','m','dim','aug']){const t=G.type(sym);if([...t.pcs].every(p=>pcs.has(mod(n.pc+p)))){let nm={'E#':'F','B#':'C',Cb:'B',Fb:'E'}[n.name]||n.name;out.push({root:n.pc,type:t,name:nm+sym,deg:n.d.s})}}return out}

// ===== Vòng tròn bậc 5 =====
const FIFTHS=[['C','Am',0],['G','Em',1],['D','Bm',2],['A','F#m',3],['E','C#m',4],['B','G#m',5],['F#','D#m',6],['Db','Bbm',-5],['Ab','Fm',-4],['Eb','Cm',-3],['Bb','Gm',-2],['F','Dm',-1]].map(([a,b,n])=>({maj:a,min:b,n,root:G.pcOf(a),mroot:G.pcOf(b.slice(0,-1))}));
const signs=n=>n>0?'FCGDAEB'.slice(0,n).split('').map(c=>c+'#'):'BEADGCF'.slice(0,-n).split('').map(c=>c+'b');

// ===== Vòng hoà thanh =====
const LOOPS=[
['major','I V vi IV','Bốn hợp âm pop','Gặp trong vô số bài pop, sáng và cuốn.'],
['major','I vi IV V','Vòng thập niên 50','Ngọt, hoài niệm, hợp slow rock.'],
['major','vi IV I V','Pop bắt đầu từ thứ','Cùng bốn hợp âm nhưng mở đầu buồn hơn.'],
['major','I vi ii V7','Vòng quay về','Mượt, lặp mãi không chán, hợp dạo và kết bài.'],
['major','I IV V7 I','Ba hợp âm gốc','Đơn giản nhất, học đầu tiên.'],
['major','I V vi iii IV I IV V','Canon','Vòng của Pachelbel, bass đi xuống đều đặn.'],
['major','IVmaj7 V7 iii7 vi7','Royal road','Rất hay gặp trong J-pop và nhạc anime.'],
['major','I iii IV V','Đi lên dần','Nhẹ nhàng, hợp đoạn vào bài.'],
['major','ii7 V7 Imaj7 Imaj7','ii V I','Khung xương của jazz.'],
['major','Imaj7 vi7 ii7 V7','Jazz quay vòng','Vòng quay về bản đầy màu hơn.'],
['major','I III IV iv','Mượn từ giọng thứ','Hợp âm iv cuối vòng nghe nghẹn lại.'],
['major','I bVII IV I','Rock Mixolydian','Phóng khoáng, không cần hợp âm V.'],
['major','I7 I7 I7 I7 IV7 IV7 I7 I7 V7 IV7 I7 V7','Blues 12 ô','Cả thể loại blues xoay quanh vòng này.'],
['minor','i iv V7 i','Ba hợp âm gốc','Nền của nhiều bài bolero và trữ tình.'],
['minor','i bVI bIII bVII','Pop giọng thứ','Mạnh, hợp điệp khúc.'],
['minor','i bVII bVI V7','Andalusia','Bass đi xuống từng bậc, màu Tây Ban Nha.'],
['minor','i iv bVII bIII bVI iiø V7 i','Vòng bậc 4','Mỗi gốc nhảy lên một quãng 4, rất trữ tình.'],
['minor','i bVII bVI bVII','Lên xuống','Dồn dập, rock và nhạc phim hay dùng.'],
['minor','i bVI iv V7','Thứ kịch tính','V7 cuối vòng kéo mạnh về đầu.'],
['minor','i bIII bVII IV','Dorian','Hợp âm IV trưởng làm giọng thứ sáng lên.'],
['minor','iiø V7 i7 i7','ii V i thứ','Bản buồn của ii V I trong jazz.'],
].map(([mode,c,name,say])=>({minor:mode=='minor',c:c.split(' '),name,say}));

// ===== Điệu đàn =====
/* steps: các bước trong một ô nhịp, sub bước cho một phách.
   B bass gốc, b bass phụ, số là dây móc (21 là dây 2 và 1 cùng lúc), D quạt xuống, U quạt lên, s quạt rồi chặn tiếng, '.' để ngân */
const BEATS=[
['ballad','Ballad rải','4/4',2,70,'B 3 2 3 1 3 2 3','Chậm, tình cảm. Để các nốt ngân chồng lên nhau.'],
['ballad-quat','Ballad quạt','4/4',2,76,'D . D U . U D U','Kiểu quạt dùng được cho rất nhiều bài pop.'],
['slow-rock','Slow rock','6/8',3,58,'B 3 2 1 2 3','Mỗi phách chia ba, đung đưa đều tay.'],
['slow-surf','Slow surf','4/4',2,72,'B 3 21 3 B 3 21 3','Nhẹ và trôi, dây 2 và 1 móc cùng lúc.'],
['bolero','Bolero','4/4',2,84,'B . 321 U b U b U','Bass rơi vào phách 1, 3, 4. Tay quạt nhẹ, giữ đều.'],
['rumba','Rumba','4/4',2,100,'B 3 21 B 3 21 b 21','Nhấn theo nhóm 3, 3, 2 nên nghe rộn.'],
['valse','Valse','3/4',2,130,'B . 321 . 321 .','Bùm chát chát, phách đầu mạnh.'],
['boston','Boston','3/4',2,84,'B . 3 21 3 21','Valse chậm, bass ngân rồi mới rải.'],
['disco','Disco','4/4',2,116,'B 321 b 321 B 321 b 321','Bass và chát đuổi nhau liên tục, rất đều.'],
['fox','Fox','4/4',2,120,'B . 321 . b . 321 .','Bùm chát bùm chát, bass đổi qua lại hai nốt.'],
['cha-cha','Cha cha cha','4/4',2,112,'B . 321 . b . 321 321','Hai tiếng chát sát nhau ở cuối ô rồi rơi vào phách 1.'],
['tango','Tango','4/4',2,112,'s . s . s . s U','Bốn phách dứt khoát, thêm một quạt lên để lấy đà.'],
['bossa','Bossa nova','4/4',2,126,'B321 . . 321 b . 321 .|B . 321 . b 321 . .','Mẫu dài hai ô nhịp, hợp âm rơi lệch phách trên nền bass đều.'],
['reggae','Reggae','4/4',2,82,'B . s . b . s .','Quạt ngắn ở phách 2 và 4 rồi chặn tiếng ngay.'],
['shuffle','Blues shuffle','12/8',3,96,'D . U D . U D . U D . U','Mỗi phách chia ba, bỏ nốt giữa nên nghe lắc lư.'],
].map(([id,name,time,sub,bpm,st,say])=>({id,name,time,sub,bpm,bars:st.split('|').map(b=>b.split(' ')),say}));
/* các nốt của một bước: [{s: dây, dt: trễ tính bằng giây, vel, len}] */
function hits(tok,sh,strong){
  const on=sh.map((f,i)=>f>=0?i:-1).filter(i=>i>=0),out=[],v=strong?1:.82;if(tok=='.'||!on.length)return out;
  const bass=on[0],alt=on[1]!=null&&on[1]<4?on[1]:bass;
  if(tok=='D'||tok=='s')on.forEach((s,k)=>out.push({s,dt:k*.011,vel:(k?.6:.7)*v,len:tok=='s'?.11:0}));
  else if(tok=='U')on.slice(-4).reverse().forEach((s,k)=>out.push({s,dt:k*.009,vel:.48,len:0}));
  else{const a=tok[0];if(a=='B'||a=='b')out.push({s:a=='B'?bass:alt,dt:0,vel:.9*v,len:0});
    const ds=[...tok.replace(/^[Bb]/,'')].map(c=>6-c);ds.forEach((s,k)=>{let q=s;while(q>bass&&sh[q]<0)q--;if(q>bass&&!out.some(o=>o.s==q))out.push({s:q,dt:k*.004,vel:ds.length>1?.58:.66,len:0})})}
  return out}

const api={SCALES,scale,scaleRoot,notes,shapes,chord,family,BORROW,FORM,voicing,fit,FIFTHS,signs,LOOPS,BEATS,hits,STD,MAX};
if(typeof module!='undefined')module.exports=api;else window.Nhac=api;
})();
