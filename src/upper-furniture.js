import * as T from 'three';
import {at,box,post,ball,piece,line,walnut,black} from './atelier.js';
import {plan,refectory,benches,writing,oval,ovalZ} from './upper-plan.js';
import {second} from './extension.js';
import {windsor,desk} from './furnishings.js';
const brass=0xb18a44,wood=0x573423,wax=0xffedca,signs=[-1,1];
function candle(y,scale=1){
 for(const [b,r,k] of [[.016,.078,.032],[.046,.045,.029],[.132,.018,.155],[.165,.035,.048],[.219,.06,.023],[.246,.032,.038]])post(brass,0,y+b*scale,0,r*scale,k*scale,1,10);
 post(wax,0,y+.394*scale,0,.018*scale,.268*scale,1,10);post(black,0,y+.54*scale,0,.003,.023,1,6);
}
function chandelier(){
 post(brass,0,3.92,0,.014,1.86);post(brass,0,3.14,0,.038,.906);
 for(const [y,r] of [[2.727,.106],[2.932,.153],[3.196,.087],[3.417,.049],[3.54,.073],[4.811,.126]])ball(brass,0,y,0,r,r*.93,r);
 for(let j=0;j<8;j++)at(0,0,0,j*Math.PI/4,()=>{
  const f=t=>2.99+.118*Math.sin(t*2*Math.PI)+.083*t;
  for(let i=0;i<9;i++)line(brass,.063+i*.064,f(i/9),.127+i*.064,f((i+1)/9),0,.023,.026);
  at(.639,0,0,0,()=>candle(f(1),.81));
 });
}
function table(width,depth,h){
 box(wood,0,h-.028,0,width,.056,depth);box(walnut,0,h-.097,0,width-.109,.093,depth-.085);
 for(const s of signs){
  const x=s*(width/2-.147);
  for(const t of signs){const z=t*(depth/2-.088);post(wood,x,h/2,z,.032,h,1.43,10);ball(wood,x,h*.27,z,.058,.081,.058);post(walnut,x,.044,z,.051,.064)}
  box(wood,x,.143,0,.055,.072,depth-.11);
 }
 box(wood,0,.147,0,width-.271,.063,.052);
}
function council(){
 // A carpet and gathered cloth in the spirit of the older furnished
 // view (HABS 130), not a reproduction of a specific historic textile.
 box(0x773d2a,0,.008,0,6.62,.016,3.87);
 for(const s of signs){
  for(const [k,c] of [[0,0xb49a63],[.08,0x482f23],[.218,0xd5b176],[.284,0x512c20]]){
   box(c,0,.018,s*(1.89-k),6.53-k*2,.004,.034);box(c,s*(3.267-k),.018,0,.034,.004,3.78-k*2);
  }
  for(let i=-15;i<=15;i++)box(0xb99368,i*.194,.019,s*1.736,.086,.005,.087,0,.785);
 }
 piece('oval-baize',()=>{
  const n=188,vertices=[0,.802,0],idx=[];
  for(let i=0;i<=n;i++){
   const t=2*Math.PI*i/n,a=1+i*2,f=.042*Math.cos(53*t)+.036*Math.sin(29*t);
   vertices.push(2.264*Math.cos(t),.8,.832*Math.sin(t),(2.3+f)*Math.cos(t),.044+Math.abs(f),(.889+f)*Math.sin(t));
   if(i)idx.push(0,a,a-2,a-2,a,a-1,a-1,a,a+1);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(idx);g.computeVertexNormals();return g;
 },0x455b54,0,0,0,1,1,1);
 for(let j=0;j<12;j++){
  const a=j*Math.PI/6,x=2.594*Math.cos(a),z=1.149*Math.sin(a);
  at(x,0,z,Math.atan2(-x/5.1,-z),()=>{
   for(const s of signs){for(const t of signs)post(wood,.189*s,.239,.182*t,.023,.449,1.3,9);
    line(wood,.194*s,.441,.237*s,.989,-.19,.037);line(walnut,s*.231,.989,0,1.032,-.19,.061)}
   box(wood,0,.449,0,.464,.07,.424);ball(0x322018,0,.502,0,.229,.046,.212);
   ball(wood,0,.77,-.19,.078,.238,.023);box(wood,0,.766,-.19,.047,.471,.041);
  });
 }
 for(const x of [-1.45,0,1.45])for(const s of signs)at(x,0,s*.297,0,()=>candle(.801));
}
export function upstairsExhibit(){at(0,second,0,0,()=>{
 for(const x of benches)at(x,0,plan.back-.39,0,()=>table(2.18,.45,.465));
 for(const x of refectory)at(x,0,plan.north+.71,0,()=>table(3.65,.79,.76));
 for(const x of [-11.1,-5.55,0,5.55,11.1])at(x,0,plan.axis,0,chandelier);
 at(oval,0,ovalZ,0,council);
 for(const x of writing)at(x,0,plan.mid,0,()=>{
  desk(1.87,1.237,0x5b4a37);
  for(const t of signs){at(.659*t,0,.21,0,()=>candle(.781,.86));for(const s of signs)at(.487*t,0,s*.963,s>0?Math.PI:0,()=>windsor(wood))}
  for(let i=0;i<3;i++){box(0x512519,.33,.813+.058*i,-.224,.237,.059,.318,0,.124*i);box(0xd0b288,.338,.813+.058*i,-.221,.228,.04,.322,0,.124*i)}
 });
})}
