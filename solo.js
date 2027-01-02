/* Góc solo nhạc Ngọt cho luyen-dan.html.
   Giọng và vòng hợp âm tra từ các trang hợp âm. Các câu solo ở đây là câu tập tự soạn trên vòng hợp âm đó, không phải solo trong bản thu. */
(()=>{
const G=typeof module!='undefined'?require('./guitar.js'):window.Guitar,STD=G.TUNINGS[0].m;
const HAC='https://hopamchuan.com/song/',SS='https://www.songsterr.com/a/wsa/',YT='https://www.youtube.com/watch?v=';
/* lick: [tên, lời dặn, 'hợp âm từng ô', 'các ô cách nhau bằng |']. Mỗi bước là một nốt móc đơn: dây.ngăn, '-' là để ngân. Hai hợp âm trong một ô nối bằng dấu cộng */
const SONGS=[
{id:'cho',name:'Cho',root:4,kinds:['ngu-truong','truong'],time:4,bpm:92,sure:true,
 note:'Các bản hợp âm khớp nhau ở giọng E trưởng. Có bản ghi thế C trưởng rồi kẹp capo ngăn 4, kêu lên vẫn là E trưởng.',
 tip:'Chỗ hay là F#m sang Am: nốt C# tụt nửa cung xuống C rồi về B. Bám ba nốt đó là ra chất.',
 chords:'E C#m F#m B',links:[['Nghe bản gốc','https://soundcloud.com/ngot/cho'],['Xem người khác solo',YT+'OZ7CDbecSp8'],['Tab solo trên Songsterr',SS+'ngot-cho-solo-chi-hung-cover-tab-s1130511']],src:[HAC+'10089/cho/',HAC+'10089/cho/dd_dd994','https://cungtapnhac.com/hop-am/cho-2919'],
 licks:[
 ['Vào câu','Ngũ cung trưởng quanh ngăn 9, hai ô sau đi theo nốt của hợp âm.','E C#m F#m B','3.9 - 3.11 2.9 - 2.12 1.9 -|1.12 - 1.9 2.12 2.9 - 3.11 3.9|3.11 - 2.10 - 1.9 - 2.10 3.11|2.12 - - 2.9 3.11 - - -'],
 ['Từ F#m sang Am','Ngón ở dây 1 lùi từ ngăn 9 về ngăn 8, nghe câu nhạc chùng xuống.','F#m Am E E','1.9 - 2.10 - 3.11 - 2.10 1.9|1.8 - 2.10 - 3.9 - 2.10 1.8|2.12 - 2.9 - 3.9 - 3.11 2.9|3.9 - - - - - - -'],
 ['Chạy theo hợp âm','Mỗi ô một hợp âm rải. Ô thứ hai có nốt E# nằm ngoài giọng.','G#m C# F#m B','2.12 - 1.11 - 2.12 2.9 3.8 -|3.10 - 2.9 - 1.9 - 2.9 3.10|3.11 - 2.10 - 1.9 - 1.12 1.9|1.11 - 2.12 - 3.11 - - -']]},
{id:'em-dao-nay',name:'Em dạo này',root:9,kinds:['ngu-truong','truong'],time:3,bpm:112,sure:true,
 note:'Các bản hợp âm khớp nhau ở giọng A trưởng, nhịp 3.',
 tip:'Nhịp 3 nên để câu thở, nhấn phách 1. Gặp D rồi Dm thì nốt F# tụt xuống F.',
 chords:'A Amaj7 D Dm',links:[['Xem MV',YT+'-6s_eRHYqVM'],['Tab solo trên Songsterr',SS+'ngot-em-dao-nay-solo-tab-s497410']],src:[HAC+'6408/em-dao-nay/minhlong2809',HAC+'6408/em-dao-nay/hnngl30598'],
 licks:[
 ['Trôi theo nhịp 3','Mỗi phách một nốt, để các nốt ngân chồng lên nhau.','A Amaj7 Bm E','3.6 - 2.5 - 1.5 -|1.4 - 2.5 - 3.6 -|3.7 - 2.7 - 1.7 -|1.7 1.4 2.5 - - -'],
 ['D rồi Dm','Chỉ đổi một nốt giữa hai ô đầu: F# ngăn 7 về F ngăn 6, dây 2.','D Dm A A','1.5 - 2.7 - 3.7 -|1.5 - 2.6 - 3.7 -|2.5 - 3.6 - 2.5 -|1.5 - - - - -'],
 ['Lướt xuống rồi về','Móc đơn chạy liền. Tập chậm cho đều tay trước.','Bm E A A','2.7 1.7 1.5 2.7 2.5 3.7|2.5 - 3.4 - 4.6 -|4.7 3.4 3.6 2.5 2.7 2.5|3.6 - 4.7 - - -']]},
{id:'lan-cuoi',name:'Lần cuối',root:0,kinds:['ngu-truong','truong'],time:4,bpm:84,sure:false,
 note:'Mới thấy một bản ghi rõ giọng C trưởng. Nghe bản gốc rồi dò lại trước khi tin.',
 tip:'E7 có G# và Gm có Bb, đều nằm ngoài giọng. Chạm đúng hai nốt đó lúc hợp âm đổi là nghe rất đã.',
 chords:'C E7 Am Gm F D7 G',links:[['Nghe trên YouTube',YT+'kSjj0LlsqnI'],['Tab solo trên Songsterr',SS+'ngot-lan-cuoi-solo-tab-s1589202']],src:['https://hopamviet.vn/chord/song/lan-cuoi/W8IU70I6.html'],
 licks:[
 ['Bốn hợp âm đầu','Để ý nốt C ngăn 5 dây 3 lùi về B ngăn 4 khi sang E7.','C E7 Am Gm','3.5 - 2.5 - 2.8 - 2.5 3.5|3.4 - 2.5 - 1.4 - 2.5 3.4|3.5 - 2.5 - 1.5 - - -|1.6 - 2.8 - 3.7 - - -'],
 ['Đi về nhà','F# trên D7 kéo sang G, rồi câu nhạc đáp về C.','F D7 G C','1.5 - 1.8 1.5 2.6 - 3.5 -|3.7 - 2.7 - 1.5 - 1.8 1.5|1.7 - 2.8 - 3.7 - 2.6 3.7|2.5 - 3.5 - - - - -'],
 ['Fm nghẹn lại','Nốt Ab ở ngăn 9 dây 2 là chỗ nên ngân và rung.','Dm Fm Em Am','1.5 - 2.6 - 3.7 - 2.6 1.5|1.8 - 2.9 - 2.6 - - -|1.7 - 2.8 - 2.5 - 2.8 1.7|1.8 - 1.5 - 2.5 - - -']]},
{id:'thay-chua',name:'Thấy chưa',root:0,kinds:['ngu-truong','truong'],time:4,bpm:76,sure:false,
 note:'Hai bản ghi C trưởng, một bản ghi C thứ. Ở đây theo C trưởng.',
 tip:'C qua lại với Fm là màu chính của bài. A7 có C#, dùng nốt đó để kéo về Dm.',
 chords:'Dm G C A7',links:[['Nghe trên YouTube',YT+'lFQLRusYtQA'],['Tab trên Songsterr',SS+'ngot-thay-chua-tab-s735461']],src:[HAC+'57432/thay-chua/dd_dd994',HAC+'57432/thay-chua/doanduyphuong2000',HAC+'57432/thay-chua/luongphanhoangminh'],
 licks:[
 ['Trên vòng solo','Rải nốt hợp âm ở ngăn 9 đến 14, kết bằng C# của A7.','Dm G C A7','3.10 - 2.10 - 1.10 - 1.13 1.10|2.12 - 3.12 - 1.10 - 2.12 -|2.13 - 1.12 - 2.13 3.12 3.9 -|3.9 - 2.10 - 2.14 - 2.10 3.12'],
 ['C với Fm','Cùng một dáng tay, chỉ đổi E thành F và G thành Ab.','C Fm C Fm','1.12 - 2.13 - 3.12 - 2.13 1.12|1.13 - 2.13 - 3.13 - 2.13 1.13|1.12 - 2.13 - 3.12 - 3.9 -|3.10 - 3.13 - 2.13 - - -'],
 ['Qua E7','G# ngăn 13 dây 3 dẫn thẳng vào Am.','C E7 Am F','3.9 3.12 2.13 - 1.12 - 2.13 -|1.12 - 2.12 - 3.13 - 2.12 -|2.13 - 2.10 - 3.9 - 2.10 2.13|1.13 - 2.13 - 2.10 - - -']]},
{id:'da-tan',name:'Đá tan',root:6,kinds:['ngu-thu','thu'],time:4,bpm:100,sure:false,
 note:'Hai bản ghi F# thứ, một bản khác ghi thế A thứ. Ở đây theo F# thứ.',
 tip:'Đoạn C#m, Cm, Bm trượt xuống từng nửa cung. Giữ nguyên dáng tay rồi lùi theo.',
 chords:'F#m C#m Cm Bm E',links:[['Nghe trên YouTube',YT+'bFabuBiluQc'],['Tab solo trên Songsterr',SS+'ngot-mac-mai-suong-a-tan-tab-s3258631']],src:[HAC+'54807/da-tan/',HAC+'54807/da-tan/ngm?s=1','https://www.haketumusiccenter.com/post/h%E1%BB%A3p-%C3%A2m-%C4%91%C3%A1-tan-ng%E1%BB%8Dt'],
 licks:[
 ['Thế đầu cần','Nốt hợp âm trong khoảng ngăn 1 đến 4, dễ vào tay.','F#m C#m Bm E','4.4 - 3.2 - 2.2 - 3.4 3.2|4.2 - 3.1 - 2.2 - 3.1 4.2|4.4 - 3.4 - 2.3 - 3.4 4.4|3.4 3.1 4.2 - - - - -'],
 ['Trượt nửa cung','Ô thứ hai có hai hợp âm, cả hai ngón cùng lùi một ngăn.','F#m C#m+Cm Bm E','1.9 - 2.10 - 2.7 - - -|1.9 - 2.9 - 1.8 - 2.8 -|1.7 - 2.7 - 3.7 - 2.7 1.7|1.7 - 2.9 - 3.9 - - -'],
 ['Lệch phách','Nốt rơi vào khoảng giữa hai phách. Bật câu chậm mà nghe nhịp trước.','F#m C#m Bm E','1.2 - 2.5 1.2 - 2.5 2.2 -|2.2 - 3.1 2.2 - 2.5 2.2 -|2.3 - 3.4 2.3 - 1.2 2.3 -|2.5 - 2.2 3.4 - 3.1 4.2 -']]},
{id:'mat-tich',name:'Mất tích',root:9,kinds:['ngu-thu','thu'],time:4,bpm:80,sure:false,
 note:'Các bản đều ghi A thứ, nhưng có bản kẹp capo ngăn 2. Nếu đánh theo bản thu mà lệch, thử dời mọi thứ lên 2 ngăn.',
 tip:'Cả bài xoay quanh bốn hợp âm nên chỉ một thế tay là đủ. Cuối đoạn có A trưởng, lúc đó đổi C thành C#.',
 chords:'Am F Dm G',links:[['Nghe trên YouTube',YT+'0dhSm2n7Gc8'],['Tab solo trên Songsterr',SS+'ngot-mat-tich-solo-tab-s3106039']],src:[HAC+'59993/mat-tich/vokaanhduy',HAC+'59993/mat-tich/wanderer1096',HAC+'59993/mat-tich/suckguitarist'],
 licks:[
 ['Rải quanh ngăn 5','Bốn hợp âm trong cùng một thế tay.','Am F Dm G','4.7 - 3.5 - 2.5 - 1.5 -|1.8 - 1.5 - 2.6 - 3.5 -|3.7 - 2.6 - 1.5 - 2.6 3.7|2.8 - 1.7 - 2.8 - 3.7 -'],
 ['Ngũ cung đi xuống','Ô đầu chạy liền bảy nốt, các ô sau chậm lại.','Am F Dm G','1.8 1.5 2.8 2.5 3.7 3.5 4.7 -|3.5 - 2.6 - 3.5 - 4.7 -|4.7 - 3.7 - 2.6 - 3.7 -|3.4 - 3.7 - 2.8 - - -'],
 ['Kết sáng lên','Ô cuối là A trưởng, nốt C# ngăn 6 dây 3 làm câu nhạc mở ra.','F Dm G A','1.5 - 1.8 - 1.5 2.6 3.5 -|2.6 - 3.7 - 1.5 - 2.6 -|1.7 - 2.8 - 3.7 - 2.8 -|2.5 - 3.6 - 4.7 - - -']]},
].map(s=>({...s,chords:s.chords.split(' '),licks:s.licks.map(([name,say,c,t])=>lick(name,say,c,t,s.time*2))}));
// mỗi nốt: {bar, k: bước trong ô, s: dây tính từ dây 6, f, leg: luyến từ nốt liền trước}
function lick(name,say,c,t,n){const notes=[];t.split('|').forEach((b,bar)=>b.split(' ').forEach((x,k)=>{if(x=='-')return;const[a,f]=x.split('.').map(Number),p=notes[notes.length-1],o={bar,k,s:6-a,f};
  if(p&&p.s==o.s&&p.bar*n+p.k+1==bar*n+k&&Math.abs(p.f-f)<4&&p.f!=f&&!p.leg)o.leg=f>p.f?'h':'p';notes.push(o)}));return{name,say,n,bars:c.split(' ').map(x=>x.split('+')),notes,len:t.split('|').length}}
const chord=nm=>{const[,a,sym]=nm.match(/^([A-G][#b]?)(.*)$/);return{name:nm,root:G.pcOf(a),type:G.type(sym)}};
const voicing=nm=>{const c=chord(nm);return G.voicings(c.root,c.type,G.TUNINGS[0])[0].s};
const api={SONGS,chord,voicing,STD};
if(typeof module!='undefined')module.exports=api;else window.Solo=api;
})();
