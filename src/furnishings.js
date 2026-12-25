import * as T from 'three';
import {piece,box,ball,bead,post,line,at,east,west,black,walnut} from './atelier.js';
import {chamber as c,E} from './survey.js';
export const tables=[],seats=[];
const signs=[-1,1],timber=0x36251c,gold=0xac7b3a;
export function windsor(timber){
 for(const i of signs){for(const j of signs){box(timber,i*.166,.219,j*.168,.028,.451,.028,j*-.128,0,i*.12);post(timber,i*.16,.265,j*.16,.021,.105,1,8)}
  box(timber,i*.17,.18,0,.022,.024,.349);
  line(timber,.208*i,.442,.239*i,.829,-.167,.031);
 }
 box(timber,0,.162,0,.344,.02,.02);
 ball(timber,0,.452,0,.253,.047,.226);
 bead(timber,0,.827,-.166,.238,.064,true,.975);
 for(let j=-4;j<=4;j++){const u=j*.045,v=.822+Math.sqrt(.228**2-u**2);line(timber,u*.85,.464,u,v,-.17,.013)}
}
function seat(x,z,angle){seats.push({x,z});at(x,0,z,angle,()=>windsor([0x39231c,0x35281e,0x4b2d1d,0x30241d][seats.length%4]))}
// Hanging cloth, gathered toward the corners. The top edge meets the desk
// surface exactly; the folds open out towards the uneven hem.
function drape(){
 const vertices=[],idx=[],steps=56;
 for(let i=0;i<=steps;i++){
  const u=i/steps,t=u-.5,wrinkle=.022*Math.sin(63*u+.54)+(.026+.027*Math.abs(t))*Math.sin(117*u),fold=(Math.abs(t)*2)**4;
  for(let j=0;j<3;j++){
   const v=j/2;vertices.push(t*(1+v*(.03+.07*fold)),.779-v*(.615+.037*fold+.016*Math.sin(31*u)),v*(.016+fold*.029+(.15+fold)*wrinkle));
   const a=i*3+j;if(i&&j)idx.push(a-4,a-3,a-1,a-1,a-3,a);
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(idx);g.computeVertexNormals();return g;
}
export function desk(w,d,col){
 for(const s of signs)for(const t of signs)post(walnut,s*(w/2-.085),.368,t*(d/2-.085),.032,.736,1.35,10);
 box(col,0,.756,0,w,.048,d);
 for(const i of signs){
  piece('linen',drape,col,0,0,i*d/2,w,1,1,0,i<0?Math.PI:0);
  piece('linen',drape,col,i*w/2,0,0,d,1,1,0,i*Math.PI/2);
  box(0x183126,0,.457,i*(d/2-.019),w-.025,.558,.013);
  box(0x183126,i*(w/2-.019),.457,0,.013,.558,d-.025);
  for(const j of signs){box(col,i*(w/2-.042),.437,j*(d/2+.027),.12,.654,.065,-j*.092,i*j*.448,i*.109);
   box(col,i*(w/2+.044),.423,j*(d/2-.032),.048,.677,.121,-j*.192,-i*j*.314,i*.112)}
  box(0xe2cda3,i*w*.254,.785,i*.077,.245,.007,.312,0,.213*i);box(0xffedc7,i*w*.25,.791,i*.088,.235,.005,.298,0,.142*i);
 }
 if(tables.length%3===2){
  const x=-.32,z=.235;box(0x47271c,x,.814,z,.182,.051,.251,0,-.18);
  box(0xd1b48b,x+.007,.819,z,.178,.043,.238,0,-.18);box(0x673924,x,.843,z,.191,.011,.256,0,-.18);
  box(gold,x,.849,z,.065,.002,.046,0,-.18);
 }
 post(0x322721,0,.83,0,.043,.095,.87,8);post(gold,0,.881,0,.041,.012,1,10);
 box(0xdcc08d,.049,.992,.009,.013,.266,.013,0,0,-.39);ball(0xe9dbc1,.107,1.106,.009,.027,.084,.009,0,0,-.39);
}
function chairOfState(){
 const red=0x5e3323;
 for(const s of signs){for(const i of signs)post(red,s*.283,.24,i*.207,.035,.48,1.24);
  post(red,s*.281,.753,-.234,.032,.687,1.1);box(red,s*.278,.688,.01,.058,.055,.563);
  post(red,s*.274,.601,.218,.024,.21);line(red,s*.279,1.061,s*.397,1.407,-.237,.065);
  line(red,s*.062,.597,s*.141,1.383,-.245,.028);
  line(red,s*.409,1.398,0,1.46,-.24,.103,.082);
 }
 box(red,0,1.029,-.24,.097,.819,.088);ball(red,0,.476,0,.361,.068,.282);ball(0x382419,0,.518,0,.326,.049,.239);
 ball(red,0,1.48,-.246,.159,.126,.06);ball(gold,0,1.452,-.181,.069,.053,.012);
 for(let j=-5;j<=5;j++)line(gold,.076*Math.sin(j*.269),1.455+.058*Math.cos(j*.269),.126*Math.sin(j*.269),1.455+.118*Math.cos(j*.269),-.181,.008);
}
export function furnish(){
 for(const s of signs)for(const [i,x] of [8.19,10.44,12.69].entries())for(const [j,d] of [1.758,4.101].entries()){
  const z=s*d+(i%2)*.151,w=1.309,depth=.872;
  tables.push({x,z,w,depth});at(x,0,z,.036*s*(i-j),()=>desk(w,depth,[0x2c4c40,0x375444,0x334c38][(i+j)%3]));
  seat(x-.859,z+.104,west+.12*s);seat(x+.211,z+s*.658,s>0?Math.PI-.107:.173);
  if(j)seat(x+.079,z-s*.656,s>0?-.135:Math.PI+.12);
 }
 at(E-1.648,.324,c.focal,east,()=>desk(1.663,.894,0x29483a));
 at(E-.776,.325,c.focal,east,chairOfState);
}
