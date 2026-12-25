import * as T from 'three';
import {at,box,post,ball,line,bead,frameBox,panel,piece,molding,paint,edge,mid,shadow,high,walnut,plaster,east,west,south,shaft} from './atelier.js';
import {plan} from './upper-plan.js';
import {second} from './extension.js';
import {L} from './survey.js';
import {sky} from './architecture.js';
const {end,front,back,north,axis,mid:center,lobby,committee,council,windows,doors}=plan;
const h=4.85,signs=[-1,1],paper=0xe6dcc7,celadon=0xa4b1a2,cream=0xf2dfc1;
function trim(w){
 molding(0,4.17,0,w,[[.038,.074,mid],[.045,.111,high],[.06,.163,edge]]);
 for(let i=0;i<8;i++){
  const a=i*Math.PI/16,b=a+Math.PI/16,y=4.29+.56*Math.sin(a),d=.72-.56*Math.cos(a);
  box(plaster,0,y+.28*(Math.sin(b)-Math.sin(a)),d+.28*(Math.cos(a)-Math.cos(b))-.031,w,.133,.085,(a+b)/2);
 }
}
function dado(x,w,painted=false){
 if(w<=.03)return;
 molding(x,0,0,w,[[.154,.083,mid],[.042,.103,edge]]);
 molding(x,.876,0,w,[[.035,.077,shadow],[.05,.112,paint],[.036,.144,high]]);
 if(painted){const n=Math.ceil(w/1.29);for(let i=0;i<n;i++)panel(x-w/2+(i+.5)*w/n,.533,.008,w/n-.036,.601)}
}
function pediment(w,y,broken=false){
 molding(0,y,.018,w,[[.036,.145,shadow],[.147,.119,paint],[.043,.187,edge],[.056,.235,high]]);
 for(const s of signs){
  const v=broken?.29:0;
  for(const [dy,b,c] of [[.236,.115,mid],[.323,.066,high]])line(c,s*w*.502,y+dy,s*w*v,y+dy+w*(.5-v)*.45,.136,b,.21);
 }
 for(let i=-8;i<=8;i++)box(edge,w*i/19,y+.164,.182,.045,.068,.074);
}
function leaf(w,height){
 box(mid,0,height/2,0,w,height,.074);
 for(const s of signs)at(0,0,0,s>0?0:south,()=>{
  for(const [y,k] of [[.186,.279],[.426,.118],[.653,.264],[.876,.114]])panel(0,y*height,.038,w-.124,height*k);
  ball(0x926731,s*w*.35,1.063,.137,.045,.046,.061);
 });
}
function casing(r,top,open=false){
 for(const s of signs){
  const x=s*(r+.103);box(mid,x,top/2,.059,.206,top,.153);
  for(const d of [.032,.152,.198])box(edge,s*(r+d),top/2,.152,.038,top,.051);
  if(open)at(s*(r-.048),0,r/2,s>0?east:west,()=>leaf(r,top-.022));
 }
 molding(0,top,0,2*r+.41,[[.054,.152,high],[.091,.125,paint],[.04,.183,edge]]);
 pediment(2*r+.78,top+.188);
}
function arch(){
 for(const s of signs){const x=s*1.01;box(mid,x,1.325,.048,.29,2.65,.137);panel(x,1.311,.116,.252,2.17);
  molding(x,2.417,0,.385,[[.052,.148,edge],[.109,.172,paint],[.073,.212,high]])}
 for(const [r,t,c] of [[.99,.119,mid],[.902,.033,high],[1.04,.038,paint],[1.097,.024,edge]])bead(c,0,2.65,.119,r,t,true);
 for(let i=-2;i<=2;i++)box(edge,i*.054,3.632,.217,.052,.354,.113,0,0,-i*.063);
}
function lintel(depth){
 piece('lobby-opening',()=>{
  const shape=new T.Shape();shape.moveTo(-.862,0);shape.absarc(0,0,.862,Math.PI,0,true);shape.lineTo(.862,h-2.65);shape.lineTo(-.862,h-2.65);shape.closePath();
  return new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:24});
 },paper,0,2.65,-depth,1,1,1);
}
// A continuous partition with three true voids. Open leaves turn into
// the private chambers, not into the public circulation space (sheet 10).
function divide(){
 const depth=front-back;
 at(0,0,front,0,()=>{
  let a=-end;
  for(const x of [...doors,end+.64]){
   const r=x===0?.862:.64,b=x-r,w=b-a;
   box(paper,(a+b)/2,h/2,-depth/2,w,h,depth);
   at((a+b)/2,0,-depth,south,()=>dado(0,w));dado((a+b)/2,w);
   if(x<=end)at(x,0,0,0,()=>{
    if(x===0){lintel(depth);arch();at(0,0,-depth,south,arch)}
    else{box(paper,0,(h+2.66)/2,-depth/2,2*r,h-2.66,depth);casing(r,2.66,true);at(0,0,-depth,south,()=>casing(r,2.66))}
   });a=x+r;
  }
  trim(end*2);at(0,0,-depth,south,()=>trim(end*2));
 });
}
function windowBank(scene,left,right,z,sign,color,hang=false){
 const w=right-left,m=(left+right)/2,angle=sign>0?south:0,light=sky(sign);
 at(m,0,z,angle,()=>{
  trim(w);dado(0,w);box(color,0,.491,-.1,w,.982,.2);box(color,0,4.403,-.1,w,.894,.2);
  let a=-w/2;
  const points=windows.filter(x=>x>left&&x<right).map(x=>(x-m)*-sign).sort((a,b)=>a-b);
  for(const x of [...points,w/2+1.016]){
   const b=x-1.016;box(color,(a+b)/2,2.469,-.095,b-a,2.974,.19);a=x+1.016;
   if(x>w/2)break;
   const pane=new T.Mesh(new T.PlaneGeometry(1.49,2.81),light);pane.position.set(m-sign*x,second+2.452,z+sign*.62);pane.rotation.y=angle;scene.add(pane);
   at(x,0,0,0,()=>{
    frameBox(mid,0,2.469,.022,2.29,3.23,.136,.137);frameBox(high,0,2.469,.109,2.221,3.156,.044,.07);
    frameBox(edge,0,2.455,-.557,1.56,2.921,.081,.116);
    for(const s of signs)at(s*.878,0,-.301,-s*1.131,()=>{
     box(paint,0,2.46,-.038,.719,3.012,.113);for(const dy of [-.98,0,.98])panel(0,2.457+dy,.015,.571,.858);
    });
    for(const y of [1,3.948])box(edge,0,y,-.271,2.13,.084,.923);
    for(let i=-1;i<=1;i++)box(edge,i*.365,2.46,-.545,.027,2.839,.055);
    for(let i=-2;i<=2;i++)box(high,0,2.46+i*.468,-.533,1.511,i===0?.066:.026,.058);
    if(hang){
     box(walnut,0,3.883,-.095,1.977,.095,.091);
     for(let k=-14;k<=14;k++){const len=.91+.137*Math.cos(k*.45);box(k%2?0x6e3930:0x864e3a,k*.063,3.85-len/2,-.143+.024*Math.sin(k*1.8),.072,len,.097);ball(0xcaa464,k*.063,3.85-len,-.09,.039,.044,.031)}
    }
   });
  }
 });
}
function closed(x){at(x,0,.011,0,()=>{casing(.487,2.129);for(const s of signs)at(s*.246,0,.047,0,()=>leaf(.478,2.118))})}
function hearth(gallery,broken){
 const span=L-front;
 box(paint,0,h/2,-.094,span,h,.188);trim(span);
 molding(0,3.86,.02,span,[[.061,.128,edge],[.111,.086,mid],[.042,.193,edge],[.092,.242,high]]);
 box(0x3b2821,0,.648,.089,1.79,1.296,.161);
 for(let j=0;j<16;j++)for(let i=-4;i<=4;i++){
  const x=.2*i+.048*(j%2),y=.042+.079*j;if(Math.abs(x)<.5&&y<.674+Math.sqrt(.26-x*x))continue;
  box((j+i)%3?0x83503c:0x955f45,x,y,.169,.19,.072,.038);
 }
 for(let j=0;j<5;j++)for(let i=-5;i<=5;i++)box((j+i)%3?0x956147:0x855640,i*.198,.014,.24+j*.135,.193,.028,.128);
 bead(shadow,0,.67,.206,.49,.131,true);
 for(const s of signs){
  box(0xd5c4ae,s*.988,.687,.195,.278,1.374,.351);box(edge,s*.858,.608,.361,.072,1.216,.07);
  if(gallery){shaft(s*1.494,.155,0,3.868,.172);panel(s*2.403,2.276,0,.961,2.409);panel(s*2.403,.51,0,.958,.64)}
  else{closed(s*2.173);panel(s*2.17,3.423,.014,1.202,.557)}
 }
 box(0xd5c4ae,0,1.297,.202,2.25,.263,.356);box(high,0,1.342,.381,.19,.276,.08);
 molding(0,1.412,.02,2.352,[[.055,.332,mid],[.078,.407,edge]]);
 panel(0,broken?2.42:2.728,.017,1.804,broken?1.256:1.816,broken?cream:paint);
 if(broken)pediment(2.296,3.082,true);else for(const s of signs)panel(s*1.071,2.69,.015,.273,1.841);
}
function lobbyWalls(){
 const depth=-council-lobby,w=L-front;
 at(-lobby,0,center,west,()=>{
  for(const s of signs){const width=w/2-.64,x=s*(w/2+.64)/2;box(plaster,x,h/2,-depth/2,width,h,depth);dado(x,width,true);at(x,0,-depth,south,()=>dado(0,width))}
  box(plaster,0,(h+2.66)/2,-depth/2,1.28,h-2.66,depth);
  casing(.64,2.66);trim(w);at(0,0,-depth,south,()=>{casing(.64,2.66,true);trim(w)});
 });
 at(0,0,L,south,()=>{arch();trim(lobby*2);for(const s of signs)dado(s*1.973,1.688,true)});
 at(committee,0,center,west,()=>{box(cream,0,h/2,-.19,w,h,.38);trim(w);dado(0,w);for(const s of signs)closed(s*2.22)});
 // Secondary stair: a closed exhibit edge. Only the visible lobby side
 // and string are modeled; the upper return is outside this visit.
 at(1.982,0,center,east,()=>{
  // Sheet 40: four risers face into the lobby, then turn south. The
  // sloping enclosure follows the string; it must not fill the rail.
  box(plaster,0,h/2,-1.12,w,h,.18);at(0,0,-1.03,0,()=>trim(w));
  for(let i=0;i<4;i++){
   const y=.154*(i+1),d=-.056-i*.257;
   box(paint,-2.47,y/2,d,1.151,y,.258);box(0xad774c,-2.47,y,d+.014,1.176,.038,.287);
  }
  panel(-2.462,1.173,-1.025,1.068,.83);
  for(let i=0;i<18;i++){
   const x=-1.814+i*.268,y=.668+i*.176;
   box(paint,x,y/2,-.52,.268,y,1.038);box(0xb77d4b,x,y,-.493,.294,.045,1.104);
   for(const dx of [-.066,.066]){
    const h=.919+dx*.656;
    post(paint,x+dx,y+h/2,.038,.022,h,1,9);ball(edge,x+dx,y+.555,.038,.041,.063,.041);
    post(mid,x+dx,y+.216,.038,.029,.387,1.28,9);
   }
  }
  line(walnut,-1.943,1.495,2.89,4.669,.042,.087,.128);line(edge,-1.953,.61,2.895,3.791,.063,.176,.099);
  for(let i=0;i<3;i++)panel(-1.32+i*1.072,.381,.002,.975,.549);
  // Applied triangular and trapezoidal panel fillets below the stair.
  for(const [a,b] of [[-1.24,.252],[.363,1.268]]){
   const top=x=>.61+(x+1.953)*.656-.24;
   for(const x of [a,b])line(edge,x,.828,x,top(x),.039,.035,.057);
   line(edge,a,.828,b,.828,.039,.035,.057);line(edge,a,top(a),b,top(b),.039,.035,.057);
  }
  closed(2.17);
  post(walnut,-1.93,.794,.065,.077,1.441);ball(walnut,-1.93,1.524,.065,.129,.067,.129);
  for(const x of [-2.921,-1.902])post(0x76562f,x,.436,.293,.023,.872);
  line(0x71392a,-2.921,.855,-2.41,.73,.293,.034);line(0x71392a,-2.41,.73,-1.902,.855,.293,.034);
 });
}
export function upperRooms(scene){at(0,second,0,0,()=>{
 box(plaster,0,h+.073,(north+L)/2,2*end,.146,L-north);
 divide();lobbyWalls();
 windowBank(scene,-end,end,north,-1,paper);windowBank(scene,-end,council,L,1,celadon,true);windowBank(scene,committee,end,L,1,cream);
 for(const s of signs)for(const z of [axis,center])at(s*end,0,z,s>0?east:west,()=>hearth(z===axis,z===center&&s<0));
})}
