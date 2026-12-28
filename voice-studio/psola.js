// Experimental offline speech processor. No external dependencies.
// Autocorrelation pitch estimates; pitch-marked overlap-add in voiced regions.
// Unvoiced regions retain the original waveform. Formant control is experimental.
export function transform(input, sr, semitones=0, formant=1, tone=0) {
  const n=input.length, out=new Float32Array(input), sum=new Float32Array(n), weights=new Float32Array(n);
  const ratio=2**(semitones/12), hop=Math.round(sr*.015), half=Math.round(sr*.022);
  const lo=Math.floor(sr/350), hi=Math.ceil(sr/65), stride=Math.max(1,Math.floor(sr/12000));
  if(semitones!==0||formant!==1){
    let target=0, lastMark=-1;
    for(let c=half+hi;c<n-half-hi;c+=hop){
      let best=0, period=0, energy=0;
      for(let j=c-half;j<c+half;j+=stride)energy+=input[j]*input[j];
      if(energy/(2*half/stride)<.000015){target=0;lastMark=-1;continue;}
      for(let lag=lo;lag<=hi;lag+=stride){
        let xy=0,xx=0,yy=0;
        for(let j=c-half;j<c+half;j+=stride){const a=input[j],b=input[j-lag];xy+=a*b;xx+=a*a;yy+=b*b;}
        const score=xy/Math.sqrt(xx*yy+1e-15);
        if(score>best+.025){best=score;period=lag;}
      }
      if(best<.68||!period){target=0;lastMark=-1;continue;}
      const left=c-Math.floor(hop/2),right=c+Math.ceil(hop/2);
      if(!target||target<left-period)target=left;
      while(target<right){
        const t=Math.round(target);
        let mark=lastMark<0?t:lastMark+Math.round((t-lastMark)/period)*period;
        let peak=-1, chosen=mark;
        for(let j=Math.max(0,mark-Math.round(period*.22));j<Math.min(n,mark+Math.round(period*.22)+1);j++){const a=Math.abs(input[j]);if(a>peak){peak=a;chosen=j;}}
        lastMark=chosen;
        const radius=Math.max(2,Math.round(period/formant));
        for(let k=-radius;k<=radius;k++){const d=t+k,s=chosen+k*formant;if(d<0||d>=n||s<0||s>=n-1)continue;const w=.5+.5*Math.cos(Math.PI*k/radius),i=Math.floor(s),v=input[i]+(input[i+1]-input[i])*(s-i);sum[d]+=v*w;weights[d]+=w;}
        target+=period/ratio;
      }
    }
    for(let i=0;i<n;i++){const w=weights[i];if(w>.001){const mix=Math.min(1,w);out[i]=input[i]*(1-mix)+sum[i]/w*mix;}}
  }
  if(tone){let low=0;const a=1-Math.exp(-2*Math.PI*900/sr);for(let i=0;i<n;i++){low+=a*(out[i]-low);out[i]+=tone*(out[i]-low);}}
  let peak=0;for(const v of out)peak=Math.max(peak,Math.abs(v));if(peak> .98)for(let i=0;i<n;i++)out[i]*=.98/peak;
  return out;
}
export function wav(samples,sr){const b=new ArrayBuffer(44+samples.length*2),v=new DataView(b);const s=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i));};s(0,'RIFF');v.setUint32(4,b.byteLength-8,true);s(8,'WAVE');s(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,samples.length*2,true);for(let i=0;i<samples.length;i++)v.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,samples[i]))*32767),true);return new Blob([b],{type:'audio/wav'});}
