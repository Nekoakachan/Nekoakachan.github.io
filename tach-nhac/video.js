/* Lấy phần tiếng ra khỏi video cho tach-nhac.html: chép nguyên các gói tiếng sang một file chỉ có tiếng, không đụng tới hình.
   Chỉ đọc đúng những đoạn cần trong file, nên video nặng vài GB cũng không tốn bộ nhớ. */
import * as M from './mediabunny.min.mjs';
const CHEP={aac:[M.AdtsOutputFormat,M.Mp4OutputFormat],mp3:[M.Mp3OutputFormat],opus:[M.WebMOutputFormat],vorbis:[M.WebMOutputFormat]};
/* Trả về {giay, duong:[[cách gói 1, cách gói 2], …]}, mỗi đường tiếng trong video một mục; mỗi cách gói là hàm trả về ArrayBuffer */
export async function moVideo(tep){
  const vao=new M.Input({source:new M.BlobSource(tep),formats:M.ALL_FORMATS}),duong=[];let giay=0;
  for(const t of await vao.getAudioTracks()){
    const dai=await t.computeDuration();if(!dai)continue;giay=Math.max(giay,dai);
    const ma=await t.getCodec(),kieu=CHEP[ma]||(/^pcm/.test(ma||'')?[M.WavOutputFormat,M.MovOutputFormat]:[M.Mp4OutputFormat]);
    duong.push(kieu.map(K=>()=>chep(t,ma,new K)));
  }
  return{giay,duong};
}
async function chep(t,ma,format){
  const dich=new M.BufferTarget,ra=new M.Output({format,target:dich}),nguon=new M.EncodedAudioPacketSource(ma);ra.addAudioTrack(nguon);await ra.start();
  const meta={decoderConfig:await t.getDecoderConfig()};let lui=null;
  for await(const g of new M.EncodedPacketSink(t).packets()){lui??=g.timestamp;await nguon.add(g.clone({timestamp:Math.max(0,g.timestamp-lui)}),meta)}
  await ra.finalize();return dich.buffer;
}
