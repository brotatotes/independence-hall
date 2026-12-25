import {H,L} from './survey.js';
// Optional synthesized footfalls. No samples, microphone or remote audio.
let context,noise,enabled=false,distance=0,side=1;
export const available=!!window.AudioContext;
export const audible=()=>enabled;
export function toggle(){
 if(!context){
  context=new AudioContext();
  noise=context.createBuffer(1,Math.ceil(.17*context.sampleRate),context.sampleRate);
  const data=noise.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 }
 enabled=!enabled;distance=0;
 if(enabled)context.resume();else context.suspend();
 return enabled;
}
export function footfall(dx,dz,x,z,y){
 if(!enabled)return;
 distance+=Math.hypot(dx,dz);if(distance<.685)return;
 distance%=.685;side*=-1;
 const t=context.currentTime,wood=y>0||z<L&&Math.abs(x)>H;
 const sound=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain(),pan=context.createStereoPanner();
 sound.buffer=noise;sound.playbackRate.value=.96+.08*Math.random();
 filter.type='lowpass';filter.frequency.value=wood?415:940;filter.Q.value=wood?3:1;
 pan.pan.value=side*.17;
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(wood?.21:.12,t+.009);gain.gain.exponentialRampToValueAtTime(.0001,t+.156);
 sound.connect(filter).connect(gain).connect(pan).connect(context.destination);sound.start(t);
}
