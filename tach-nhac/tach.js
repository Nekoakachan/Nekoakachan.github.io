/* Tách một bài thành 5 phần, chạy trong worker của tach-nhac.html.
   Cắt bài thành khung phổ, mỗi lượt cho 5 mạng Spleeter nghe 256 khung, chia phổ theo tỉ lệ từng phần rồi ráp lại thành tiếng.
   Xong lượt nào gửi lượt đó về dạng Blob 16 bit, nên bộ nhớ không phình theo độ dài bài. */
import * as ort from './ort.wasm.bundle.min.mjs';
const N=4096,H=1024,F=1024,T=256,LE=16,S=T-2*LE,KHO='tach-nhac-1',TEN=['5-hat','5-trong','5-bass','5-piano','5-guitar'],P=TEN.length;
const NANG=[9856109,9856105,9856107,9856107,9856107,14848852],TONG=NANG.reduce((a,b)=>a+b);
ort.env.wasm.numThreads=1;

/* FFT phức 4096 điểm tại chỗ */
const cos=new Float32Array(N/2),sin=new Float32Array(N/2),dao=new Uint16Array(N),cua=new Float32Array(N);
for(let i=0;i<N/2;i++){cos[i]=Math.cos(2*Math.PI*i/N);sin[i]=Math.sin(2*Math.PI*i/N)}
for(let i=0;i<N;i++){let r=0;for(let b=0;b<12;b++)r|=(i>>b&1)<<11-b;dao[i]=r;cua[i]=.5-.5*Math.cos(2*Math.PI*i/N)}
function fft(a,b){
  for(let i=0;i<N;i++){const j=dao[i];if(j>i){let t=a[i];a[i]=a[j];a[j]=t;t=b[i];b[i]=b[j];b[j]=t}}
  for(let n=2;n<=N;n*=2){const m=n/2,d=N/n;for(let k=0;k<m;k++){const c=cos[k*d],s=sin[k*d];
    for(let i=k;i<N;i+=n){const j=i+m,x=a[j]*c+b[j]*s,y=b[j]*c-a[j]*s;a[j]=a[i]-x;b[j]=b[i]-y;a[i]+=x;b[i]+=y}}}
}

let may=null;
async function tai(ten,bao){
  const url=new URL(ten,import.meta.url).href;let k=null;
  try{k=await caches.open(KHO);const c=await k.match(url);if(c){const b=await c.arrayBuffer();bao(b.byteLength);return b}}catch(x){}
  const r=await fetch(url);if(!r.ok)throw new Error('tai');
  const doc=r.body.getReader(),phan=[];for(;;){const{done,value}=await doc.read();if(done)break;phan.push(value);bao(value.length)}
  const b=new Blob(phan);try{await k.put(url,new Response(b))}catch(x){}
  return b.arrayBuffer();
}
async function dungMay(){
  if(may)return may;let da=0;const bao=n=>{da+=n;postMessage({loai:'tai',p:Math.min(1,da/TONG)})};
  ort.env.wasm.wasmBinary=await tai('ort-wasm-simd-threaded.wasm',bao);
  /* dọn bộ tách 4 phần cũ đã lưu trong máy */
  try{const k=await caches.open(KHO);for(const t of['hat','trong','bass','con-lai'])await k.delete(new URL(t+'.onnx',import.meta.url).href)}catch(x){}
  const m=[];for(const t of TEN)m.push(await ort.InferenceSession.create(new Uint8Array(await tai(t+'.onnx',bao)),{executionProviders:['wasm']}));
  return may=m;
}

async function tach(L,R){
  const m=await dungMay(),n=L.length,khung=Math.ceil((n+N)/H),luot=Math.ceil(khung/S);
  const Lr=new Float32Array(T*(N/2+1)),Li=Lr.slice(),Rr=Lr.slice(),Ri=Lr.slice(),mag=new Float32Array(2*T*F),a=new Float32Array(N),b=new Float32Array(N);
  const dai=S*H+N,ra=TEN.map(()=>[new Float32Array(dai),new Float32Array(dai)]),mat=TEN.map(()=>[new Float32Array(N/2+1),new Float32Array(N/2+1)]),K=N/2+1;
  for(let q=0;q<luot;q++){
    /* phổ của 256 khung; hai kênh đi chung một FFT */
    for(let t=0;t<T;t++){const s=(q*S-LE+t)*H-N;
      for(let i=0;i<N;i++){const j=s+i;if(j>=0&&j<n){a[i]=L[j]*cua[i];b[i]=R[j]*cua[i]}else a[i]=b[i]=0}
      fft(a,b);const o=t*K;
      for(let k=0;k<K;k++){const z=(N-k)%N,x=(a[k]+a[z])/2,y=(b[k]-b[z])/2,u=(b[k]+b[z])/2,v=(a[z]-a[k])/2;
        Lr[o+k]=x;Li[o+k]=y;Rr[o+k]=u;Ri[o+k]=v;if(k<F){mag[t*F+k]=Math.hypot(x,y);mag[(T+t)*F+k]=Math.hypot(u,v)}}}
    const nghe=[];for(const x of m){const d=await x.run({mag:new ort.Tensor('float32',mag,[1,2,T,F])}),y=d[x.outputNames[0]];nghe.push(y.data);}
    /* chia phổ: mạng cho ra điểm từng phần, softmax rồi bình phương thành tỉ lệ (tức e mũ 2 lần điểm), cộng cả năm phần lại đúng bằng bài gốc */
    for(let t=LE;t<LE+S;t++){const o=t*K,cho=(t-LE)*H;
      for(let c=0;c<2;c++){const g=(c*T+t)*F,tb=new Float32Array(P),w=new Float32Array(P);
        for(let k=0;k<F;k++){let cao=-Infinity,tong=0;for(let i=0;i<P;i++)cao=Math.max(cao,nghe[i][g+k]);
          for(let i=0;i<P;i++)tong+=w[i]=Math.exp(2*(nghe[i][g+k]-cao));
          for(let i=0;i<P;i++){const v=w[i]/tong;mat[i][c][k]=v;if(k>=F-128)tb[i]+=v/128}}
        for(let i=0;i<P;i++)mat[i][c].fill(tb[i],F)}
      for(let i=0;i<P;i++){const[A,B]=mat[i];
        /* ghép hai kênh thành một phổ phức rồi đổi ngược bằng FFT xuôi trên số liên hợp */
        for(let k=0;k<K;k++){const x=Lr[o+k]*A[k],y=Li[o+k]*A[k],u=Rr[o+k]*B[k],v=Ri[o+k]*B[k];
          a[k]=x-v;b[k]=-(y+u);if(k&&k<N/2){a[N-k]=x+v;b[N-k]=y-u}}
        fft(a,b);const[X,Y]=ra[i];
        for(let j=0;j<N;j++){const w=cua[j]*2/3/N;X[cho+j]+=a[j]*w;Y[cho+j]-=b[j]*w}}}
    /* phần đã ráp đủ thì gửi đi, phần đuôi giữ lại cho lượt sau */
    const dau=q*S*H-N,tu=Math.max(0,-dau),den=Math.min(S*H,n-dau);
    if(den>tu){const phan=[],dinh=[];
      for(let i=0;i<P;i++){const[X,Y]=ra[i],d=new Int16Array(2*(den-tu)),p=[];let lon=0;
        for(let j=tu,z=0;j<den;j++){const x=X[j],y=Y[j];d[z++]=Math.max(-1,Math.min(1,x))*32767;d[z++]=Math.max(-1,Math.min(1,y))*32767;
          lon=Math.max(lon,Math.abs(x),Math.abs(y));if((dau+j)%4096===4095||j===den-1&&dau+den===n){p.push(lon);lon=0}}
        phan.push(new Blob([d]));dinh.push(p)}
      postMessage({loai:'phan',phan,dinh,p:(q+1)/luot})}
    for(const r of ra)for(const x of r){x.copyWithin(0,S*H);x.fill(0,dai-S*H)}
  }
  postMessage({loai:'xong'});
}
onmessage=e=>tach(e.data.L,e.data.R).catch(x=>postMessage({loai:'loi',loi:String(x&&x.message||x)}));
