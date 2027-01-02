/* Lý thuyết hợp âm cho guitar.html: nhận diện hợp âm từ nốt, sinh thế bấm, xếp ngón.
   Thế bấm là mảng 6 số từ dây 6 (trầm) đến dây 1 (cao): -1 là câm, 0 là dây buông. */
(()=>{
const mod=n=>((n%12)+12)%12;
const SEMI={1:0,2:2,3:4,4:5,5:7,6:9,7:11,9:14,11:17,13:21};
const deg=s=>{const m=s.match(/^([b#]*)(\d+)$/),n=+m[2];return{s,n,pc:mod(SEMI[n]+[...m[1]].reduce((a,c)=>a+(c=='#'?1:-1),0))}};

// [ký hiệu, tên tiếng Việt, các bậc, bậc được phép bỏ, độ hiếm, cấp (1 cơ bản, 2 trung cấp, 3 nâng cao), cách viết khác]
const TYPES=[
['','Trưởng','1 3 5','',0,1,'maj M major'],
['m','Thứ','1 b3 5','',0,1,'min - minor'],
['7','Bảy át','1 3 5 b7','5',1,1,'dom7'],
['m7','Thứ bảy','1 b3 5 b7','5',1,1,'min7 -7'],
['maj7','Trưởng bảy','1 3 5 7','5',1.5,1,'M7 Δ Δ7 j7'],
['sus2','Treo bậc 2','1 2 5','',3,1,''],
['sus4','Treo bậc 4','1 4 5','',2.5,1,'sus'],
['5','Hợp âm 5 (power chord)','1 5','',0,1,''],
['6','Trưởng thêm bậc 6','1 3 5 6','5',4,2,'maj6 M6'],
['m6','Thứ thêm bậc 6','1 b3 5 6','5',4,2,'min6 -6'],
['add9','Trưởng thêm bậc 9','1 3 5 9','5',3,2,'add2'],
['m(add9)','Thứ thêm bậc 9','1 b3 5 9','5',3.5,2,'madd9 madd2'],
['7sus4','Bảy treo bậc 4','1 4 5 b7','5',3.5,2,'7sus'],
['dim','Giảm','1 b3 b5','',3,2,'° o mb5'],
['dim7','Giảm bảy','1 b3 b5 bb7','',3,2,'°7 o7'],
['m7b5','Nửa giảm','1 b3 b5 b7','',3,2,'ø ø7 -7b5'],
['aug','Tăng','1 3 #5','',3,2,'+ #5'],
['m(maj7)','Thứ với bảy trưởng','1 b3 5 7','5',4,2,'mmaj7 mM7 minmaj7'],
['9','Chín át','1 3 5 b7 9','5',3,2,''],
['m9','Thứ chín','1 b3 5 b7 9','5',3,2,'min9 -9'],
['maj9','Trưởng chín','1 3 5 7 9','5',3,2,'M9 Δ9'],
['6/9','Trưởng sáu chín','1 3 5 6 9','5',5,3,'69 6add9'],
['m6/9','Thứ sáu chín','1 b3 5 6 9','5',6,3,'m69'],
['9sus4','Chín treo bậc 4','1 4 5 b7 9','5',4.5,3,'9sus 11sus'],
['11','Mười một át','1 3 5 b7 9 11','5 9',6.5,3,''],
['m11','Thứ mười một','1 b3 5 b7 9 11','5 9',5,3,'min11 -11'],
['13','Mười ba át','1 3 5 b7 9 13','5 9',5,3,''],
['m13','Thứ mười ba','1 b3 5 b7 9 13','5 9',6.5,3,'min13'],
['maj13','Trưởng mười ba','1 3 5 7 9 13','5 9',6.5,3,'M13'],
['13sus4','Mười ba treo bậc 4','1 4 5 b7 9 13','5 9',7,3,'13sus'],
['7b9','Bảy át giáng chín','1 3 5 b7 b9','5',4.5,3,''],
['7#9','Bảy át thăng chín','1 3 5 b7 #9','5',4.5,3,''],
['7#11','Bảy át thăng mười một','1 3 5 b7 #11','',5,3,''],
['7b13','Bảy át giáng mười ba','1 3 5 b7 b13','',6,3,''],
['7b5','Bảy át giáng năm','1 3 b5 b7','',5,3,''],
['7#5','Bảy át tăng','1 3 #5 b7','',4.5,3,'aug7 +7'],
['9#11','Chín át thăng mười một','1 3 5 b7 9 #11','5',6,3,''],
['9#5','Chín át tăng','1 3 #5 b7 9','',6,3,'aug9 +9'],
['7#5#9','Bảy biến âm','1 3 #5 b7 #9','',6.5,3,'7alt alt'],
['7#5b9','Bảy tăng giáng chín','1 3 #5 b7 b9','',6.5,3,''],
['7b9b5','Bảy giáng năm giáng chín','1 3 b5 b7 b9','',7,3,'7b5b9'],
['13b9','Mười ba giáng chín','1 3 5 b7 b9 13','5',7,3,''],
['13#11','Mười ba thăng mười một (mystic)','1 3 5 b7 9 #11 13','5 9',7.5,3,''],
['7b9sus4','Bảy treo giáng chín','1 4 5 b7 b9','5',7,3,'7susb9'],
['maj7#11','Trưởng bảy Lydian','1 3 5 7 #11','5',5,3,'M7#11'],
['maj9#11','Trưởng chín Lydian','1 3 5 7 9 #11','5',6.5,3,''],
['maj7#5','Trưởng bảy tăng','1 3 #5 7','',5.5,3,'+maj7'],
['m(maj9)','Thứ chín với bảy trưởng','1 b3 5 7 9','5',5,3,'mmaj9 mM9'],
['m9b5','Nửa giảm chín','1 b3 b5 b7 9','',6.5,3,''],
['dim(maj7)','Giảm với bảy trưởng','1 b3 b5 7','',6.5,3,'dimmaj7'],
['m7(add11)','Thứ bảy thêm bậc 11','1 b3 5 b7 11','5',4.5,3,'m7add11 m7add4'],
['m7#5','Thứ bảy tăng năm','1 b3 #5 b7','',8,3,''],
['add11','Trưởng thêm bậc 11','1 3 5 11','',6,3,'add4'],
['m(add11)','Thứ thêm bậc 11','1 b3 5 11','',6,3,'madd11 madd4'],
['add#11','Trưởng Lydian','1 3 5 #11','',6.5,3,''],
['m(b6)','Thứ thêm bậc 6 giáng','1 b3 5 b6','',12,3,'mb6'],
['sus2sus4','Treo kép','1 2 4 5','',6,3,'sus24'],
].map(([sym,vi,d,omit,rank,level,alias])=>{const degs=d.split(' ').map(deg),om=omit?omit.split(' '):[];return{sym,vi,degs,rank,level,alias:alias?alias.split(' '):[],pcs:new Set(degs.map(x=>x.pc)),omit:new Set(degs.filter(x=>om.includes(x.s)).map(x=>x.pc))}});
const type=s=>TYPES.find(t=>t.sym===s);

// ===== Tên nốt =====
const LET='CDEFGAB',BASE=[0,2,4,5,7,9,11];
const MAJ=['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B'],MIN=['C','C#','D','Eb','E','F','F#','G','G#','A','Bb','B'];
const BOTH=['C','C#/Db','D','D#/Eb','E','F','F#/Gb','G','G#/Ab','A','A#/Bb','B'],SHARP=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const isMin=t=>t.degs.some(d=>d.s==='b3');
const rootName=(r,t)=>(t&&isMin(t)?MIN:MAJ)[r];
function spell(root,d){const l=(LET.indexOf(root[0])+d.n-1)%7,rp=pcOf(root);let a=mod(rp+d.pc-BASE[l]);if(a>6)a-=12;return Math.abs(a)>1?(root.includes('b')||a<0?MAJ:SHARP)[mod(rp+d.pc)]:LET[l]+(a==1?'#':a==-1?'b':'')}
const pcOf=n=>mod(BASE[LET.indexOf(n[0])]+(n[1]=='#'?1:n[1]=='b'?-1:0));
const ANY=['1','b9','9','b3','3','11','#11','5','b13','13','b7','7'].map(deg);

// ===== Nhận diện =====
function odd(ints){ // ghép tên cho tổ hợp không có trong bảng
  const has=x=>ints.has(x),use=[deg('1')],add=[];const left=new Set(ints);left.delete(0);const take=s=>{const d=deg(s);use.push(d);left.delete(d.pc);return d};
  let name='',tail='',cost=24;
  if(has(4))take('3');else if(has(3)){take('b3');name='m'}
  const third=use.length>1;
  let five=has(7);if(five)take('5');
  if(has(11)){take('7');name=name?name+'(maj7)':'maj7'}else if(has(10)){take('b7');name+='7'}
  if(!five&&third){if(has(6)){take('b5');name+='b5'}else if(has(8)){take('#5');name+='#5'}else cost+=3}
  if(!third){if(has(5)){take('4');name+='sus4'}else if(has(2)){take('2');name+='sus2'}else{tail='no3';cost+=6}if(!five)cost+=4}
  const T={1:'b9',2:'9',3:'#9',5:'11',6:'#11',8:'b13',9:'13',10:'b7',11:'7',4:'3',7:'5'};
  for(const p of[...left].sort((a,b)=>deg(T[a]).n-deg(T[b]).n)){const s=T[p];use.push(deg(s));add.push(s=='13'&&!has(10)&&!has(11)?'6':s);cost+=3}
  const ex=[add.length?'add'+add.join(','):'',tail].filter(Boolean).join(',');
  return{sym:name+(ex?'('+ex+')':''),vi:'Hợp âm lạ, tên ghép theo từng bậc',degs:use,rank:cost,level:4,pcs:ints,omit:new Set,odd:true}}
function build(root,t,bass,extra){
  const rn=rootName(root,t),d=t.degs.find(x=>mod(root+x.pc)==bass),bs=spell(rn,d||ANY[mod(bass-root)]),bn={'E#':'F','B#':'C',Fb:'E',Cb:'B'}[bs]||bs;
  return{root,type:t,bass,rootName:rn,bassName:bn,name:rn+t.sym+(bass!=root?'/'+bn:''),...extra}}
/* midi: cao độ các nốt đang kêu. Trả về các tên có thể, hợp lý nhất đứng đầu */
function detect(midi){
  if(!midi.length)return[];
  const bass=mod(Math.min(...midi)),all=new Set(midi.map(mod));if(all.size<2)return[];
  const out=[];
  for(const r of all){
    const ints=new Set([...all].map(p=>mod(p-r)));let hit=false;
    for(const t of TYPES){
      if([...ints].some(i=>!t.pcs.has(i)))continue;
      const miss=t.degs.filter(d=>!ints.has(d.pc));if(miss.some(d=>!t.omit.has(d.pc))||all.size<3&&t.sym!='5')continue;
      hit=true;const b=t.degs.find(d=>d.pc==mod(bass-r));
      const low=miss.filter(d=>d.n==5).length*7+miss.filter(d=>d.n!=5).length*1.5;
      out.push(build(r,t,bass,{miss,cost:t.rank+low+(r==bass?0:10+(b.n==7?2.5:0))}))}
    if(!hit&&all.size>2){const t=odd(ints);out.push(build(r,t,bass,{miss:[],cost:t.rank+(r==bass?0:10)}))}}
  // hợp âm quen đặt trên một nốt trầm khác, như F/G
  const up=new Set(all);up.delete(bass);
  if(up.size>2)for(const r of up){const ints=new Set([...up].map(p=>mod(p-r)));for(const t of TYPES)if(t.rank<=4&&t.pcs.size==ints.size&&[...ints].every(i=>t.pcs.has(i)))out.push(build(r,t,bass,{miss:[],cost:11+t.rank*1.5+(up.size>3?2:0)}))}
  out.sort((a,b)=>a.cost-b.cost);const seen=new Set;
  return out.filter(c=>!seen.has(c.name)&&seen.add(c.name)&&c.cost<=out[0].cost+16)}
/* Đọc một thế bấm. Dây trầm buông nằm dưới nốt gốc thường chỉ kêu kèm, nên 032000 vẫn gọi là Cmaj7 chứ không phải Cmaj7/E.
   slash: giữ nguyên tên có nốt trầm. Tên đầu có low khi nốt trầm là dây buông kèm; hush là các dây nên tắt để ra một tên gọn hơn */
function read(s,t,slash){
  const on=q=>q.map((f,i)=>f<0?-1:t.m[i]+f).filter(m=>m>=0),full=detect(on(s));if(!full.length||slash||full[0].bass==full[0].root&&full[0].type.rank<7)return full;
  const all=new Set(on(s).map(mod)),q=s.slice(),off=[];let best=null;
  for(let i=0;i<6&&s[i]<=0;i++){if(s[i]<0)continue;q[i]=-1;off.push(i);const c=detect(on(q))[0];
    if(c&&c.bass==c.root&&!c.type.odd&&(!best||c.cost<best.c.cost))best={c,off:off.slice(),same:new Set(on(q).map(mod)).size==all.size}}
  if(!best)return full;
  if(best.same&&best.c.cost<full[0].cost)return[{...best.c,low:{name:full[0].bassName,off:best.off}},...full];
  if(!best.same&&best.c.cost+3<=full[0].cost)full[0].hush={name:best.c.name,off:best.off};
  return full}
/* bậc và tên của một nốt trong hợp âm c */
function role(c,pc){const i=mod(pc-c.root),d=c.type.degs.find(x=>x.pc==i);return d?{deg:d.s,note:spell(c.rootName,d),in:true}:{deg:ANY[i].s,note:spell(c.rootName,ANY[i]),in:false}}
const GAPS=['Đồng âm','Quãng 2 thứ','Quãng 2 trưởng','Quãng 3 thứ','Quãng 3 trưởng','Quãng 4 đúng','Quãng 3 cung (tritone)','Quãng 5 đúng','Quãng 6 thứ','Quãng 6 trưởng','Quãng 7 thứ','Quãng 7 trưởng'];

// ===== Xếp ngón =====
/* Trả về {f: ngón cho từng dây, barre:{fret,from,to}} hoặc null nếu một bàn tay khó bấm */
function fingers(s){
  const on=s.map((f,i)=>({f,i})).filter(x=>x.f>0),f=Array(6).fill(0);if(!on.length)return{f,barre:null};
  const lo=Math.min(...on.map(x=>x.f)),hi=Math.max(...on.map(x=>x.f));if(hi-lo>(lo>=7?4:3))return null;
  const first=on.filter(x=>x.f==lo),a=first[0].i,b=first[first.length-1].i;
  const can=first.length>1&&s.slice(a,b+1).every(x=>x!=0),near=first.some((x,k)=>k&&x.i==first[k-1].i+1);
  let barre=null,rest=on,next=1;
  if(can&&(on.length>4||on.length==4&&near&&hi>lo+1)){barre={fret:lo,from:a,to:b};first.forEach(x=>f[x.i]=1);rest=on.filter(x=>x.f>lo);next=2}
  if(rest.length>5-next)return null;
  rest=rest.slice().sort((x,y)=>x.f-y.f||x.i-y.i);
  rest.forEach((x,k)=>{const n=Math.max(next,Math.min(x.f-lo+1,4-(rest.length-1-k)));f[x.i]=n;next=n+1});
  return{f,barre}}

// ===== Sinh thế bấm =====
const TUNINGS=[{id:'std',name:'Chuẩn (E A D G B E)',m:[40,45,50,55,59,64]},{id:'eb',name:'Hạ nửa cung (Eb Ab Db Gb Bb Eb)',m:[39,44,49,54,58,63]},{id:'dropd',name:'Drop D (D A D G B E)',m:[38,45,50,55,59,64]},{id:'dadgad',name:'DADGAD',m:[38,45,50,55,57,62]},{id:'openg',name:'Open G (D G D G B D)',m:[38,43,50,55,59,62]},{id:'opend',name:'Open D (D A D F# A D)',m:[38,45,50,54,57,62]}];
const shape=t=>t.includes('-')?t.split('-').map(c=>c=='x'?-1:+c):[...t].map(c=>c=='x'?-1:+c);
const text=s=>s.some(f=>f>9)?s.map(f=>f<0?'x':f).join('-'):s.map(f=>f<0?'x':f).join('');
// thế quen tay ở dây chuẩn, luôn được xếp trước
const KNOWN={C:'x32010',A:'x02220',G:'320003',E:'022100',D:'xx0232',F:'133211',Am:'x02210',Em:'022000',Dm:'xx0231',C7:'x32310',G7:'320001',D7:'xx0212',A7:'x02020',E7:'020100',B7:'x21202',Cmaj7:'x32000',Fmaj7:'xx3210',Gmaj7:'320002',Dmaj7:'xx0222',Amaj7:'x02120',Emaj7:'021100',Am7:'x02010',Em7:'020000',Dm7:'xx0211',Cadd9:'x32030',Aadd9:'x02420',Dsus2:'xx0230',Dsus4:'xx0233',Asus2:'x02200',Asus4:'x02230',Esus4:'022200',Caug:'x32110',Am9:'x05500',Cmaj9:'x32430',Ddim7:'xx0101'};
// thế di chuyển được: [dây chứa nốt gốc, khoảng cách ngăn so với gốc]
const x=null,MOVE={'':[[0,[0,2,2,1,0,0]],[1,[x,0,2,2,2,0]]],m:[[0,[0,2,2,0,0,0]],[1,[x,0,2,2,1,0]]],7:[[0,[0,2,0,1,0,0]],[1,[x,0,2,0,2,0]]],m7:[[0,[0,2,0,0,0,0]],[1,[x,0,2,0,1,0]]],maj7:[[0,[0,x,1,1,0,x]],[1,[x,0,2,1,2,0]]],sus4:[[0,[0,2,2,2,0,0]],[1,[x,0,2,2,3,0]]],sus2:[[1,[x,0,2,2,0,0]]],5:[[0,[0,2,2,x,x,x]],[1,[x,0,2,2,x,x]]],'7sus4':[[0,[0,2,0,2,0,0]],[1,[x,0,2,0,3,0]]],m7b5:[[1,[x,0,1,0,1,x]]],dim7:[[1,[x,0,1,-1,1,x]]],9:[[1,[x,0,-1,0,0,0]]],m9:[[1,[x,0,-2,0,0,x]]],maj9:[[1,[x,0,-1,1,0,x]]],'6/9':[[1,[x,0,-1,-1,0,0]]],'7#9':[[1,[x,0,-1,0,1,x]]],'7b9':[[1,[x,0,-1,0,-1,x]]],13:[[0,[0,x,0,1,2,2]]]};
const memo=new Map;
function voicings(root,t,tun,bass=root){
  const key=[root,t.sym,tun.id,bass].join();if(memo.has(key))return memo.get(key);
  const pcs=new Set([...t.pcs].map(p=>mod(p+root))),must=[...t.pcs].filter(p=>!t.omit.has(p)).map(p=>mod(p+root));pcs.add(bass);
  const found=new Map;
  const put=(s,bonus)=>{
    const k=s.join();if(found.has(k)&&!bonus)return;
    const fg=fingers(s);if(!fg)return;const on=s.map((f,i)=>f<0?-1:tun.m[i]+f).filter(p=>p>=0);if(!on.length||mod(Math.min(...on))!=bass)return;
    const have=new Set(on.map(mod));if(must.some(p=>!have.has(p))||!have.has(bass))return;
    const fr=s.filter(f=>f>0),lo=fr.length?Math.min(...fr):0,hi=fr.length?Math.max(...fr):0,i0=s.findIndex(f=>f>=0),i1=5-[...s].reverse().findIndex(f=>f>=0);
    let holes=0;for(let i=i0;i<=i1;i++)if(s[i]<0)holes++;
    const open=s.filter(f=>f==0).length,n=new Set(fg.f.filter(Boolean)).size;
    const cost=lo*.55+holes*3.5+(6-on.length)*1.2+(on.length<4&&t.pcs.size>2?4:0)+n*.7+(hi-lo)*.9+(open&&lo>4?3:0)+(fg.barre?1:0)+(pcs.size-have.size)*2.5-bonus;
    found.set(k,{s,cost,lo,fg})};
  const cand=[];
  for(let b=1;b<=12;b++){
    for(let i=0;i<6;i++){cand[i]=[-1];for(const f of[0,b,b+1,b+2,b+3])if(pcs.has(mod(tun.m[i]+f)))cand[i].push(f)}
    const s=Array(6);(function go(i,started,holes,press,lowest){
      if(i==6){if(s.some(f=>f==b)||b==1)put(s.slice(),0);return}
      for(const f of cand[i]){
        if(f<0){if(started&&holes>1)continue;s[i]=-1;go(i+1,started,holes+(started?1:0),press,lowest);continue}
        if(!started&&mod(tun.m[i]+f)!=bass)continue;
        s[i]=f;go(i+1,true,holes,press+(f>0?1:0),lowest)}
    })(0,false,0,0,0)}
  if(bass==root){
    const nm=rootName(root,t)+t.sym;if(tun.id=='std'&&KNOWN[nm])put(shape(KNOWN[nm]),9);
    if(tun.id=='std'||tun.id=='eb')for(const[str,rel]of MOVE[t.sym]||[]){let r=mod(root-tun.m[str]);const neg=Math.min(...rel.filter(v=>v!=null));if(r+neg<0)r+=12;const s=rel.map(v=>v==null?-1:v+r);if(!found.has(s.join())||found.get(s.join()).cost>0)put(s,4)}}
  const list=[...found.values()].sort((a,b)=>a.cost-b.cost),pick=[];
  for(const v of list){if(pick.length>=10)break;if(pick.every(p=>p.s.filter((f,i)=>f!=v.s[i]).length>=3||Math.abs(p.lo-v.lo)>2))pick.push(v)}
  memo.set(key,pick);return pick}

// ===== Tìm theo tên =====
const norm=s=>s.replace(/♯/g,'#').replace(/♭/g,'b').replace(/[\s()]/g,'');
function parse(q){
  const m=norm(q).match(/^([A-Ga-g])([#b]?)(.*)$/);if(!m)return null;
  let rest=m[3],bass=null;const sl=rest.match(/\/([A-Ga-g][#b]?)$/);if(sl){bass=pcOf(sl[1][0].toUpperCase()+sl[1].slice(1));rest=rest.slice(0,-sl[0].length)}
  const root=pcOf(m[1].toUpperCase()+m[2]),names=t=>[norm(t.sym),...t.alias.map(norm)];
  let hit=TYPES.filter(t=>names(t).includes(rest));if(!hit.length)hit=TYPES.filter(t=>names(t).some(n=>n.toLowerCase()==rest.toLowerCase()));
  const more=rest?TYPES.filter(t=>!hit.includes(t)&&norm(t.sym).startsWith(rest)):[];
  return{root,bass:bass==null?root:bass,types:hit.concat(more)}}

const STRANGE=[
['x7678x','Hợp âm Hendrix','Gắt và bluesy, tiếng đặc trưng của Purple Haze.'],
['x55565','Hợp âm So What','Chồng quãng 4, từ bài So What của Miles Davis.'],
['021002','Hợp âm điệp viên','Bí hiểm, kiểu kết trong nhạc phim James Bond.'],
['xx3444','Hợp âm Tristan','Căng mà không chịu giải quyết, Wagner dùng mở đầu Tristan und Isolde.'],
['x34355','Hợp âm Mystic','Lơ lửng, theo hợp âm của Scriabin, lược bớt một nốt.'],
['xx3213','Kiểu A Hard Day\'s Night','F thêm bậc 9, vang và mở như tiếng mở bài của Beatles.'],
['x05500','Am9 dây buông','Buồn và rộng, chỉ cần hai ngón.'],
['133200','F Lydian dây buông','Hai dây cao buông tạo cảm giác mơ màng.'],
['x32430','Cmaj9 cụm','Ấm và mềm, hợp đoạn mở đầu chậm.'],
['x32002','C Lydian','Sáng, hơi lạ tai vì có nốt F#.'],
['x20220','Bm11 dây buông','Mờ và trôi, hợp rải từng nốt.'],
['244200','F#m với hai dây buông','Dày và ngân, hay gặp trong rock acoustic.'],
['x02420','A thêm bậc 9','Trong và sáng, dễ thay cho A thường.'],
['3x0203','G hai nốt sát nhau','Nốt A và B nằm cạnh nhau, nghe chạm mà êm.'],
['x5355x','Dm9 neo-soul','Êm, đẩy lên xuống cả cần đàn đều được.'],
['x32110','C tăng','Lửng lơ, thường dùng để dẫn sang F.'],
['xx0101','D giảm bảy','Hồi hộp, dời 3 ngăn vẫn là cùng bộ nốt.'],
['3x345x','G13','Jazz, hợp làm hợp âm át dẫn về C.'],
].map(([s,nick,say])=>({s:shape(s),nick,say}));

// ===== Tiếng đàn (Karplus-Strong), chỉ chạy trong trình duyệt =====
let ac,out,comp;const bufs={},live=[];
function audio(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=1;comp=ac.createDynamicsCompressor();out.connect(comp);comp.connect(ac.destination)}if(ac.state!='running')ac.resume().catch(()=>{});return ac}
/* Mở tiếng, gọi trong lúc nhấc tay hoặc bấm vì iPhone chỉ cho phép lúc đó.
   iPhone gạt im lặng thì tắt tiếng web, trừ khi trang báo là đang phát nhạc: máy mới có audioSession, máy cũ phải phát kèm một đoạn lặng */
let quiet=null;
function unlock(){
  try{if(navigator.audioSession)navigator.audioSession.type='playback';
    else if(!quiet&&/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1){const n=8000,b=new DataView(new ArrayBuffer(44+n)),w=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));
      w(0,'RIFF');b.setUint32(4,36+n,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,8000,true);b.setUint32(28,8000,true);b.setUint16(32,1,true);b.setUint16(34,8,true);w(36,'data');b.setUint32(40,n,true);for(let i=0;i<n;i++)b.setUint8(44+i,128);
      quiet=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));quiet.loop=true}
    if(quiet&&quiet.paused)quiet.play().catch(()=>{})}catch(e){}
  audio()}
function tone(m){if(bufs[m])return bufs[m];
  const sr=ac.sampleRate,hz=440*2**((m-69)/12),per=sr/hz-.5,n=Math.floor(per),fr=per-n,len=Math.floor(sr*2.8),b=ac.createBuffer(1,len,sr),d=b.getChannelData(0),ring=new Float32Array(n+1);
  let lp=0;for(let i=0;i<=n;i++){lp+=.72*((Math.random()*2-1)-lp);ring[i]=lp}
  const pk=Math.max(1,Math.floor(n*.18)),ex=ring.slice();for(let i=0;i<=n;i++)ring[i]=ex[i]-ex[(i+pk)%(n+1)];
  const k=Math.pow(.001,1/(hz*(m<52?5:m<64?4:3)));let a=0,prev=0,mx=0;
  for(let i=0;i<len;i++){const p=(a+1)%(n+1),y=ring[a]*fr+ring[p]*(1-fr),v=k*.5*(y+prev);prev=y;d[i]=y;ring[a]=v;a=p;if(Math.abs(y)>mx)mx=Math.abs(y)}
  for(let i=0;i<len;i++)d[i]*=.75/mx*Math.min(1,(len-i)/(sr*.3));return bufs[m]=b}
/* vel: độ mạnh, len: tắt tiếng sau ngần ấy giây (0 là để ngân) */
function pluck(i,m,at=0,vel=.8,len=0){audio();const t=ac.currentTime+at,o=live[i];if(o){o.g.gain.setTargetAtTime(0,t,.012);o.s.stop(t+.1)}
  const s=ac.createBufferSource(),g=ac.createGain();s.buffer=tone(m);s.connect(g);g.connect(out);g.gain.value=vel;if(len){g.gain.setTargetAtTime(0,t+len,.02);s.stop(t+len+.2)}s.start(t);live[i]={s,g}}
/* Phát một tiếng dựng sẵn cho piano và trống: make(tần số mẫu) trả về Float32Array, chỉ dựng một lần. Cùng id thì tiếng sau ngắt tiếng trước */
function hit(key,make,at=0,vel=.8,id){audio();let b=bufs[key];if(!b){const d=make(ac.sampleRate);b=ac.createBuffer(1,d.length,ac.sampleRate);b.getChannelData(0).set(d);bufs[key]=b}
  const t=ac.currentTime+at,o=id!=null&&live[id],s=ac.createBufferSource(),g=ac.createGain();if(o){o.g.gain.setTargetAtTime(0,t,.015);o.s.stop(t+.12)}s.buffer=b;s.connect(g);g.connect(out);g.gain.value=vel;s.start(t);if(id!=null)live[id]={s,g}}
// tiếng gõ đếm nhịp
function tick(at=0,strong){audio();const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.frequency.value=strong?1760:1175;g.gain.setValueAtTime(strong?.35:.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);o.connect(g);g.connect(out);o.start(t);o.stop(t+.06)}
const now=()=>audio().currentTime;
// tắt hết, kể cả nốt đã hẹn mà chưa kêu
function hush(){if(!ac)return;const g=out;out=ac.createGain();out.connect(comp);g.gain.setTargetAtTime(0,ac.currentTime,.03);setTimeout(()=>g.disconnect(),300);live.length=0;for(const k in live)delete live[k]}

// chỉ mở tiếng ở mặt âm nhạc và trang guitar, để trang quay bút không ngắt nhạc đang nghe
if(typeof document!='undefined'){
  const here=()=>document.querySelector('#neck,[data-am]')||document.documentElement.classList.contains('music');
  for(const n of['touchend','click','keydown'])document.addEventListener(n,()=>{if(here()&&(!ac||ac.state!='running'||quiet&&quiet.paused))unlock()},true);
  document.addEventListener('visibilitychange',()=>{if(quiet&&document.hidden)quiet.pause()})}
// hình thế bấm nhỏ
function pic(s,left){const fg=fingers(s),pr=s.filter(f=>f>0),hi=Math.max(0,...pr),lo=pr.length?Math.min(...pr):1,b=hi<=5?1:lo,rows=Math.max(5,hi-b+1),h=88/rows,X=i=>14+(left?5-i:i)*14,Y=f=>20+(f-b+.5)*h;let o='';
  for(let r=0;r<=rows;r++)o+=`<path d="M14 ${20+r*h}H84" stroke="${r==0&&b==1?'var(--ink)':'var(--muted)'}" stroke-width="${r==0&&b==1?4:1}"/>`;
  for(let i=0;i<6;i++){o+=`<path d="M${X(i)} 20V108" stroke="var(--muted)"/>`;if(s[i]<=0)o+=`<text x="${X(i)}" y="13" text-anchor="middle" font-size="11" fill="${s[i]<0?'var(--muted)':'var(--ink)'}">${s[i]<0?'×':'○'}</text>`}
  if(fg&&fg.barre)o+=`<path d="M${X(fg.barre.from)} ${Y(fg.barre.fret)}H${X(fg.barre.to)}" stroke="var(--pink)" stroke-width="13" stroke-linecap="round"/>`;
  s.forEach((f,i)=>{if(f>0)o+=`<circle cx="${X(i)}" cy="${Y(f)}" r="6.5" fill="var(--pink)"/>`+(fg?`<text x="${X(i)}" y="${Y(f)+3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${fg.f[i]}</text>`:'')});
  if(b>1)o+=`<text x="${left?4:94}" text-anchor="${left?'end':'start'}" y="${Y(b)+4}" font-size="11" fill="var(--ink)">${b}</text>`;
  return`<svg viewBox="${left?-10:0} 0 108 112" aria-hidden="true">${o}</svg>`}
const api={unlock,pluck,hit,tick,now,hush,pic,deg,spell,pcOf,mod,TYPES,TUNINGS,STRANGE,KNOWN,MOVE,BOTH,SHARP,GAPS,type,detect,read,role,fingers,voicings,parse,shape,text,rootName};
if(typeof module!='undefined')module.exports=api;else window.Guitar=api;
})();
