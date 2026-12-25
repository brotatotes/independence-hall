import {eastWall} from './east.js';
import * as T from 'three';
import {H,L,W,E,N,S,portal,arcade as a,chamber as c} from './survey.js';
import {piece,at,east,west,south,paint,mid,shadow,edge,high,recess,plaster,walnut,black,box,ball,post,bead,line,frameBox,panel,molding,crown,shaft} from './atelier.js';
const signs=[-1,1];
function arch(x){
 for(const s of signs){const u=x+1.13*s;
  box(mid,u,2.34,.058,.23,2.45,.18);
  molding(u,3.31,-.01,.295,[[.045,.22,edge],[.08,.18,mid],[.045,.23,edge],[.12,.26,paint],[.05,.32,high]]);
 }
 for(const [r,z,t,col] of [[1.13,.042,.104,mid],[1.04,.122,.028,high],[1.103,.142,.029,paint],[1.165,.12,.016,shadow],[1.21,.116,.024,edge]])bead(col,x,a.spring,z,r,t,true);
 box(paint,x,4.86,.2,.253,.405,.205);for(const k of [-2,-1,0,1,2])box(edge,x+k*.051,4.86,.307,.031,.38,.055,0,0,-k*.036);
}
function scroll(x,y,z,s,r){let px,py;
 for(let j=0;j<=38;j++){const a=j*.246+.12,k=r*(1-j/44);const u=x+s*k*Math.cos(a),v=y+k*Math.sin(a);if(j)line(edge,px,py,u,v,z,.028,.038);px=u;py=v}
 ball(high,x,y,z,.035,.035,.05);
}
function flourish(){
 box(paint,0,3.24,.05,1.92,.25,.159);box(paint,0,3.45,.05,1.45,.25,.155);
 ball(paint,0,3.55,.073,.63,.403,.115);
 for(const s of signs){
  for(let i=0;i<21;i++){
   const u=i/21,v=u+1/21,f=k=>3.915-.327*Math.sin(k*Math.PI/2);
   line(edge,s*(.266+.598*u),f(u),s*(.266+.598*v),f(v),.225,.082,.19);
   line(shadow,s*(.266+.598*u),f(u)-.068,s*(.266+.598*v),f(v)-.068,.186,.037,.116);
   ball(high,s*(.266+.598*u),f(u)-.105,.237,.017,.021,.024);
  }
  scroll(s*.21,3.824,.246,-s,.125);scroll(s*.194,3.398,.212,s,.128);
  line(edge,s*.27,3.319,s*.514,3.44,.183,.038);line(edge,s*.514,3.44,s*.74,3.32,.183,.035);
  scroll(s*.725,3.33,.191,s,.069);
  // Small leaf tips and the swept lower band of the cartouche (HABS 40).
  for(let i=0;i<13;i++){
   const u=i/12;
   ball(edge,s*(.286+.436*u),3.703-.238*Math.sin(u*1.57),.171,.017,.064-.02*u,.032,0,0,-s*(.57-.48*u));
   ball(high,s*(.208+.56*u),3.244+.116*(1-u)**2,.194,.03,.013,.018);
  }
  scroll(s*.284,3.305,.218,s,.078);
  for(let i=0;i<6;i++)ball(edge,s*(.024+i*.02),3.199+.023*(i/5)**2,.248,.014,.039,.024,0,0,s*i*.094);
  line(paint,s*.79,3.549,s*.962,3.21,.103,.12,.18);
  ball(edge,s*.06,3.837,.277,.041,.027,.022);
 }
 bead(high,0,3.411,.217,.246,.105,false,.66);ball(mid,0,3.41,.184,.224,.147,.035);
 ball(edge,0,3.855,.224,.123,.169,.066);ball(high,0,3.805,.298,.022,.048,.027);
 for(let i=-5;i<=5;i++)line(edge,i*.013,3.93,i*.026,4.064-.003*i*i,.233,.032,.075);
}
function pediment(x,y,z,w){
 molding(x,y,z,w,[[.04,.145,shadow],[.079,.2,edge],[.035,.24,high]]);
 for(const s of signs){line(edge,x+s*w*.51,y+.13,x,y+.13+w*.22,z+.178,.078,.188);line(mid,x+s*w*.4,y+.136,x,y+.136+w*.173,z+.126,.065,.103)}
}
function niche(x){
 box(mid,x,2.183,.06,1.2,1.585,.125);ball(mid,x,2.924,.061,.557,.545,.05);
 molding(x,1.18,.04,1.305,[[.1,.23,edge],[.27,.128,paint],[.048,.254,high]]);
 for(const s of signs){box(edge,x+s*.419,2.309,.145,.049,1.22,.094);post(edge,x+s*.572,2.526,.185,.055,1.78);}
 bead(edge,x,2.915,.15,.42,.065,true);bead(high,x,2.915,.159,.47,.037,true);
 pediment(x,3.423,.053,1.53);
 post(mid,x,4.125,.154,.043,.492);ball(edge,x,4.213,.154,.106,.157,.096);
 for(const [y,r,h] of [[3.946,.097,.046],[4.014,.069,.063],[4.307,.092,.023],[4.372,.052,.028]])post(edge,x,y,.154,r,h);
 ball(high,x,4.429,.154,.028,.057,.029);
 for(const i of signs){
  for(const y of [1.705,2.017,3.311,3.411])post(edge,x+i*.572,y,.185,.078,.048);
  box(edge,x+i*.47,2.305,.156,.022,1.235,.073);
 }
 ball(edge,x,3.329,.239,.067,.103,.054);ball(high,x,3.313,.296,.016,.031,.019);
 for(let i=-9;i<=9;i++)ball(edge,x+i*.067,3.418,.225,.023,.028,.025);
}
function surround(w,h,decorated){
 for(const s of signs){const x=s*(w/2+.107);box(mid,x,h/2,.076,.214,h,.15);
  for(const [d,t,col] of [[.022,.043,edge],[.071,.041,paint],[.121,.033,high],[.174,.05,edge]])box(col,s*(w/2+d),h/2,.165,t,h,.065);
  box(paint,x,.093,.097,.251,.186,.226);
 }
 molding(0,h,0,w+.441,[[.038,.189,high],[.068,.152,mid],[.04,.191,edge],[.06,.225,paint],[.041,.249,high]]);
 if(decorated)flourish();else pediment(0,h+.227,0,w+.85);
}
function doorLeaf(width,height){
 box(mid,0,height/2,0,width,height,.067);
 for(const [y,h] of [[.194,.296],[.457,.138],[.683,.292],[.914,.126]])panel(0,y*height,.034,width-.117,h*height);
 ball(0x96733c,width*.36,1.062,.123,.045,.045,.055);
}
function portalWall(){
 const r=portal.width/2;
 for(const s of signs){box(paint,(S+r)/2*s,portal.height/2,-portal.depth/2,S-r,portal.height,portal.depth);
  box(mid,(S+L)*s/2,3,-.06,L-S,6,.12);
  at(s*r,0,-portal.depth/2,s===1?east:west,()=>{panel(0,1.925,0,.534,1.642);panel(0,.54,0,.534,.836)});
  at(s*(r-.024),0,-portal.depth-.334,s===1?east:west,()=>{
   doorLeaf(.667,2.872);
   at(0,0,0,south,()=>{for(const [y,h] of [[.194,.296],[.457,.138],[.683,.292],[.914,.126]])panel(0,y*2.872,.034,.55,h*2.872);
    ball(0x96733c,-.24,1.062,.123,.045,.045,.055);
   });
  });
 }
 box(paint,0,(6+portal.height)/2,-portal.depth/2,S*2,6-portal.height,portal.depth);
 surround(portal.width,portal.height,true);
}
function entablature(w){
 molding(0,5.05,0,w,[[.061,.27,shadow],[.155,.29,paint],[.046,.34,high],[.364,.242,mid],[.033,.36,edge],[.07,.396,mid],[.085,.464,edge],[.135,.527,plaster]]);
 const count=Math.round(w/.602);
 for(let j=0;j<count;j++){const x=(j+.5)*w/count-w/2;
  box(edge,x,5.484,.282,.215,.327,.092);for(let i=-1;i<=1;i++)box(mid,x+.062*i,5.486,.336,.026,.26,.025);
  box(high,x,5.682,.35,.278,.066,.189);for(let i=-2;i<=2;i++)ball(edge,x+i*.043,5.29,.317,.016,.028,.026);
  if(j<count-1)panel(x+.3,5.48,.249,.313,.273);
 }
}
// A pair of reveals meet across the open arcade.
function limit(x,sill=true){
 piece('spandrel',()=>{
  const profile=new T.Shape();profile.moveTo(-1.51,0);profile.lineTo(-1.02,0);
  profile.absarc(0,0,1.02,Math.PI,0,true);profile.lineTo(1.51,0);profile.lineTo(1.51,1.44);profile.lineTo(-1.51,1.44);profile.closePath();
  return new T.ExtrudeGeometry(profile,{depth:.35,bevelEnabled:false,curveSegments:18});
 },paint,x,a.spring,-.352,1,1,1);
 for(const s of signs)box(paint,x+s*1.267,1.826,-.197,.49,3.652,.388);
 if(!sill)return;
 box(mid,x,.027,-.135,2.08,.054,.459);
 box(0xb08b54,x,.056,.042,2.05,.009,.024);
}
function screens(scene,extend){
 const el=document.createElement('canvas');el.width=224;el.height=480;
 const ctx=el.getContext('2d'),g=ctx.createRadialGradient(112,167,2,112,192,300);
 for(const [k,col] of [[0,'#b4b7ad'],[.44,'#7b8682'],[.73,'#4b5755'],[1,'#283335']])g.addColorStop(k,col);
 ctx.fillStyle=g;ctx.fillRect(0,0,224,480);
 const shade=ctx.createLinearGradient(0,0,224,0);
 for(const [k,col] of [[0,'#142026ec'],[.23,'#14202622'],[.5,'#14202600'],[.77,'#14202622'],[1,'#142026ec']])shade.addColorStop(k,col);
 ctx.fillStyle=shade;ctx.fillRect(0,0,224,480);
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;
 const glass=new T.MeshBasicMaterial({map}),plane=new T.PlaneGeometry(2.456,4.99);
 for(const z of [-3.02,0,3.02,L]){
  if(extend&&z!==L)continue;
  const end=z===L,mesh=new T.Mesh(plane,glass);mesh.rotation.y=end?south:west;
  mesh.position.set(end?0:-H-.347,2.488,end?L+.347:z);scene.add(mesh);
 }
}
function pedestal(x){
 box(mid,x,a.base/2,.078,.812,a.base,.76);panel(x,.632,.46,.684,.723);
 molding(x,0,-.328,.904,[[.167,.851,paint],[.045,.827,edge],[.058,.79,mid]]);
 molding(x,.958,-.316,.89,[[.043,.786,shadow],[.047,.806,paint],[.077,.863,edge]]);
}
function hallSide(open,extend=false){
 if(!open)portalWall();
 for(const x of a.axes){pedestal(x);
  shaft(x,.145,a.base,a.cap,a.radius);
 }
 for(const x of [-3.02,0,3.02]){arch(x);
  if(open)limit(x,!extend);
  else if(x){niche(x);box(paint,x,.55,.113,2.178,1.1,.28);molding(x,1,.01,2.35,[[.047,.282,mid],[.074,.316,high]])}
 }
 for(const s of signs){const x=s*5.45;if(open)box(mid,x,2.55,-.06,1.105,5.1,.12);
  panel(x,2.339,0,.775,1.966);panel(x,4.3,0,.775,.969);box(mid,x,.55,.057,1.132,1.1,.146);
 }
 box(mid,0,5.503,-.14,2*L,.998,.28);entablature(2*L);
}
export function hall(scene,extend=false,openTower=false){
 if(!openTower)screens(scene,extend);
 at(H,0,0,east,()=>hallSide(false));at(-H,0,0,west,()=>hallSide(true,extend));
 for(const s of signs)at(0,0,L*s,s===1?south:0,()=>{
  if(s===1){
   limit(0,!openTower);for(const i of signs)box(paint,i*(H+1.51)/2,2.556,-.094,H-1.51,5.113,.185);
   box(paint,0,5.5,-.094,2*H,1,.185);
  }else box(paint,0,3,-.094,2*H,6,.185);
  arch(0);entablature(2*H);
  for(const i of signs){pedestal(i*1.51);shaft(i*1.51,.17,a.base,a.cap,a.radius);box(mid,i*2.207,.55,.074,1.591,1.1,.56);panel(i*2.267,2.282,0,.686,1.89);panel(i*2.268,4.256,0,.686,1.023);
   if(s===-1)at(i*.366,0,.02,0,()=>doorLeaf(.731,2.89));
  }if(s===-1)surround(1.47,2.89,true);
 });
 box(plaster,0,6.064,0,2*H,.128,2*L);
 for(const z of [-3.02,0,3.02]){for(const [r,y,col] of [[.81,5.973,edge],[.766,5.95,mid],[.719,5.935,high],[.601,5.919,plaster],[.41,5.898,edge],[.178,5.878,high]])post(col,0,y,z,r,.042,1,40);
  for(let i=0;i<24;i++){const k=i*Math.PI/12;ball(edge,Math.sin(k)*.3,5.874,z+Math.cos(k)*.3,.055,.041,.055)}
 }
}
function sky(sign){
 const el=document.createElement('canvas');el.width=192;el.height=384;
 const ctx=el.getContext('2d'),g=ctx.createLinearGradient(0,0,0,384);
 g.addColorStop(0,sign<0?'#d5e4f6':'#e3ebf6');g.addColorStop(.57,sign<0?'#fafaff':'#fffdec');g.addColorStop(1,sign<0?'#bfcac8':'#dedcc6');
 ctx.fillStyle=g;ctx.fillRect(0,0,192,384);ctx.filter='blur(13px)';
 for(let j=0;j<24;j++){
  ctx.fillStyle=j%2?'#c5cdaf45':'#fffae390';ctx.beginPath();ctx.arc(92+95*Math.sin(j*3.88),320+61*Math.cos(j*7.23),24+j%8*4,0,2*Math.PI);ctx.fill();
 }
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;
 return new T.MeshBasicMaterial({map,side:T.DoubleSide});
}
function windowWall(scene,sign,room){
 const light=sky(sign);
 const origin=room?(room.east+room.west)/2:(W+E)/2,w=room?room.depth:E-W;
 const side=room?room.side:S,sash=room?room.sash.map(u=>room.east-u):c.sash;
 at(origin,0,side*sign,sign===1?south:0,()=>{
  box(mid,0,.567,-.092,w,1.134,.184);box(paint,0,5.09,-.09,w,1.82,.18);
  molding(0,0,0,w,[[.194,.084,mid],[.054,.11,edge],[.047,.075,paint]]);
  molding(0,1.033,0,w,[[.052,.088,shadow],[.091,.118,paint],[.037,.164,edge]]);
  if(room)entablature(w);else crown(w,4.32);
  const centers=sash.map(x=>(x-origin)*-sign).sort((a,b)=>a-b);let l=-w/2;
  for(const u of [...centers,w/2+1.017]){
   const d=u-1.017-l,x=l+d/2;
   box(paint,x,2.657,-.088,d,3.062,.176);if(!room)panel(x,2.784,0,d-.265,2.929);panel(x,.654,0,d-.11,.535);l=u+1.017;
  }
  for(const x of centers){
   if(room)panel(x,4.69,0,2.37,.375);
   panel(x,.654,0,1.97,.535);box(edge,x,1.165,-.23,2.218,.108,.799);
   box(paint,x,4.339,-.188,2.086,.46,.536);
   frameBox(high,x,2.68,.04,2.311,3.17,.082,.117);frameBox(mid,x,2.68,.08,2.239,3.095,.039,.071);
   for(const s of signs){at(x+s*.891,0,-.316,s<0?1.167:-1.167,()=>{
    box(paint,0,2.679,-.034,.71,2.991,.113);panel(0,1.778,.031,.542,.89);panel(0,3.155,.031,.542,1.558);
   })}
   box(high,x,2.659,-.556,1.63,2.983,.086);
   for(let i=-2;i<=2;i++)box(edge,x+i*c.sashWidth/4,2.635,-.433,i%2===0&&i!==0?.059:.032,2.852,.079);
   for(let i=-3;i<=3;i++)box(edge,x,2.635+i*(c.head-c.sill)/6,-.429,1.46,i%3===0?.064:.029,.082);
   const pane=new T.Mesh(new T.PlaneGeometry(1.477,2.789),light);pane.position.set(origin-sign*x,2.635,sign*(side+.489));scene.add(pane);
  }
 });
}
function railing(){
 for(const s of signs){const w=S-c.gate/2,z=s*(S-w/2);
  box(mid,c.bar,.065,z,.097,.13,w);box(edge,c.bar,.862,z,.105,.096,w);box(walnut,c.bar,.92,z,.136,.042,w);
  for(let j=0;j<28;j++){const q=s*(c.gate/2+w*(j+.5)/28);box(paint,c.bar,.208,q,.055,.204,.055);post(edge,c.bar,.559,q,.035,.549,.65);post(paint,c.bar,.343,q,.043,.067);ball(edge,c.bar,.752,q,.041,.046,.041)}
  box(paint,c.bar,.465,s*.7,.127,.93,.124);ball(walnut,c.bar,.967,s*.7,.074,.066,.074);
  // The two gate leaves fold west toward the threshold (plan 9).
  at(c.bar-.351,0,s*.665,-s*.094,()=>{
   box(paint,0,.077,0,.677,.104,.085);box(edge,0,.851,0,.681,.111,.091);box(walnut,0,.924,0,.711,.042,.118);
   for(let k=-1;k<2;k++){
    post(edge,k*.157,.535,0,.034,.554,.65);post(paint,k*.157,.212,0,.041,.197);ball(edge,k*.157,.726,0,.043,.051,.041);
   }
   box(paint,-.307,.448,0,.079,.889,.088);
   for(const h of [.164,.779])box(0x94754c,.261,h,-s*.049,.151,.048,.019);
  });
 }
}
export function assembly(scene){
 for(const s of signs)windowWall(scene,s);
 box(plaster,(W+E)/2,6.057,0,E-W,.114,2*S);
 at(W,0,0,west,()=>{surround(portal.width,portal.height,false);crown(2*S,4.32);
  for(const s of signs){
   molding(s*3.47,0,0,4.794,[[.189,.117,mid],[.058,.13,edge],[.074,.083,paint]]);
   for(const [x,w] of [[1.732,.841],[3.53,2.391],[5.25,.88]])panel(s*x,.666,0,w,.517);
   post(edge,s*1.007,3.02,.156,.068,.513);ball(edge,s*1.007,2.717,.171,.079,.094,.072);
   panel(s*3.53,2.782,0,2.285,2.923);for(const u of [1.732,5.25])panel(s*u,2.782,0,.759,2.923);molding(s*3.47,1.037,0,4.794,[[.094,.11,paint],[.054,.154,edge]])}
 });
 at(E,0,0,east,()=>{
  box(paint,0,3,-.09,2*S,6,.18);crown(2*S,4.32);
  eastWall();
  for(const s of signs)at(s*5.246,0,.055,0,()=>{surround(.924,1.986,false);doorLeaf(.92,1.978)});
 });
 box(walnut,E-1.425,.08,c.focal,2.85,.16,3.18);box(0x84512c,E-1.23,.233,c.focal,2.46,.17,2.531);railing();
}

// Shared millwork, in local wall coordinates.
export {hallSide,windowWall,entablature,surround,doorLeaf,sky,arch,limit};
