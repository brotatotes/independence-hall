import * as T from 'three';
import {court as c} from './extension.js';
import {hallSide,windowWall,entablature,surround,sky} from './architecture.js';
import {at,east,west,south,mid,paint,plaster,edge,high,shadow,box,frameBox,panel,molding,post,ball,line,walnut} from './atelier.js';
const signs=[-1,1];
// Sheet 32: flat reeded pilasters between the tall splayed lights.
function pilaster(x){
 box(mid,x,.56,.113,.71,1.12,.226);
 molding(x,.95,0,.78,[[.06,.23,shadow],[.09,.255,edge],[.06,.22,paint],[.065,.21,high]]);
 box(paint,x,3.02,.085,.535,3.59,.17);
 for(let i=-4;i<=4;i++){
  box(mid,x+.055*i,3.01,.171,.038,3.56,.015);
  box(edge,x+.055*i+.019,3.01,.181,.012,3.56,.021);
 }
 molding(x,4.79,0,.61,[[.038,.205,edge],[.088,.219,mid],[.056,.239,paint],[.078,.29,high]]);
}
function westEnd(scene){
 const glass=sky(-1);
 at(c.west,0,0,west,()=>{
  box(paint,0,3,-.085,c.side*2,6,.17);entablature(c.side*2);
  panel(0,3.55,.01,1.78,1.82);
  frameBox(edge,0,3.55,.058,2.02,2.04,.102,.138);
  molding(0,4.6,0,2.13,[[.061,.145,shadow],[.084,.206,edge],[.065,.25,high]]);
  panel(0,2.26,.01,1.19,.46);
  // The broken, swept pediment and projecting ears frame a blank field
  // in sheet 33. Do not copy the painting in the later furnished photo.
  for(const s of signs){
   for(const y of [2.62,4.48])frameBox(edge,s*.946,y,.13,.254,.262,.047,.092);
   for(let i=0;i<16;i++){
    const x=t=>s*(.55+.522*t),y=t=>4.837+.373*(1-t*t*(3-2*t));
    for(const [dy,d,col] of [[0,.178,high],[-.061,.129,mid]])line(col,x(i/16),y(i/16)+dy,x((i+1)/16),y((i+1)/16)+dy,.349,.072,d);
   }
   ball(edge,s*.599,5.124,.358,.082,.082,.079);
   for(const k of [-1,0,1])box(edge,s*.885+k*.071,2.439,.084,.04,.203,.106);
  }
  for(const s of signs){
   pilaster(s*2.91);pilaster(s*5.77);
   at(s*4.45,.98,.032,0,()=>{surround(1.04,2.35,false);
    box(mid,0,1.17,0,1.03,2.34,.071);
    for(const k of signs)for(const [y,h] of [[.474,.719],[1.392,.931],[2.097,.314]])panel(.235*k,y,.038,.421,h);
    ball(0x96733c,s*.431,.939,.125,.044,.044,.051);});
   panel(s*4.45,4.51,0,1.19,.756);
   const x=1.86*s;
   frameBox(edge,x,3.635,.059,1.41,2.655,.082,.139);
   const pane=new T.Mesh(new T.PlaneGeometry(1.275,2.455),glass);
   pane.rotation.y=west;pane.position.set(c.west+.032,3.635,-x);scene.add(pane);
   for(let i=-1;i<=1;i++)box(edge,x+i*.314,3.635,.106,.033,2.46,.063);
   for(let i=-2;i<=2;i++)box(edge,x,3.635+i*.407,.111,1.28,i?.032:.064,.066);
   molding(x,2.227,0,1.442,[[.08,.126,mid],[.058,.204,high]]);
  }
 });
}
export function courtroom(scene){
 at(c.east,0,0,east,()=>hallSide(true,true));
 for(const s of signs){
  windowWall(scene,s,c);
  at((c.east+c.west)/2,0,s*c.side,s===1?south:0,()=>{
   for(const u of [1.31,4.825,8.355,11.89])pilaster(s*(u-c.depth/2));
  });
 }
 westEnd(scene);juryBoxes();bench();bar();westBoxes();judges();
 box(plaster,(c.east+c.west)/2,6.064,0,c.depth,.128,2*c.side);
}

// Sheet 9: the high end of each three-row box faces the public, so the
// backs step DOWN toward the judges. The two boxes are slightly offset.
function juryBoxes(){
 for(const {u,end,inner,sign:s} of c.boxes){
  const span=c.side-inner,center=s*(inner+span/2),width=(end-u-.28)/3;
  for(let j=0;j<3;j++){
   const x=c.east-u-.28-width*(j+.5),y=.18+(2-j)*.194;
   box(0x94643f,x,y/2,center,width,y,span);
   box(0x6a4229,x+.12,y+.448,center,.47,.076,span-.49);
   box(0x795034,x+.34,y+.672,center,.064,.51,span-.49);
   for(const k of signs)box(0x5a3927,x+.12,y+.21,center+k*(span-.69)/2,.374,.42,.079);
   at(x,0,s*inner,s===1?south:0,()=>{
    box(mid,0,(y+1.02)/2,0,width,y+1.02,.1);
    panel(0,y+.546,.054,width-.11,.75);
    box(0x56321e,0,y+1.04,0,width+.04,.057,.172);
   });
  }
  at(c.east-u-.28,0,center,west,()=>{
   box(mid,0,.802,0,span,1.604,.128);
   for(const k of signs)panel(k*span/4,.899,.065,span/2-.1,1.24);
   box(0x5c3927,0,1.623,0,span+.08,.065,.193);
   box(0x825735,0,.09,.168,span,.18,.305);
  });
 }
}
function bench(){
 const width=c.depth-c.front,x=c.east-c.front;
 box(0x916544,c.west+(width-.19)/2,.49,0,width-.19,.98,5.49);
 at(x,0,0,west,()=>{
  box(mid,0,.91,-.21,5.52,1.82,.42);
  molding(0,.04,0,5.54,[[.13,.14,paint],[.09,.171,edge],[.067,.11,mid]]);
  molding(0,.94,0,5.55,[[.06,.12,shadow],[.087,.153,edge]]);
  for(const j of [-1,0,1])panel(j*1.85,1.43,.023,j?1.59:1.97,.584);
  box(0x593727,0,1.865,-.205,5.69,.097,.712);
  for(const s of signs){
   box(mid,s*2.744,.906,-.452,.12,1.812,.899);
   box(0x593727,s*2.744,1.865,-.494,.179,.097,.999);
  }
 });
}
function bar(){
 const x=c.east-c.bar;
 function rail(width){
  box(mid,0,.073,0,.098,.146,width);box(0x5c3724,0,.948,0,.124,.075,width);
  const n=Math.ceil(width/.148);
  for(let i=0;i<n;i++){
   const z=width*((i+.5)/n-.5);
   post(paint,0,.52,z,.023,.814,1,8);
   post(edge,0,.367,z,.049,.199,.56,8);
   box(mid,0,.195,z,.072,.174,.072);
   post(edge,0,.802,z,.031,.073,1.33,8);
  }
 }
 at(x,0,0,0,()=>rail(c.gate*2-c.gap));
 for(const s of signs){
  const last=c.gate+c.gap/2;
  at(x,0,s*(last+3.26)/2,0,()=>rail(3.26-last));
  at(x-c.gap/2,0,s*last,east,()=>rail(c.gap));
  for(const z of [last,last-c.gap])box(mid,x,.516,s*z,.112,1.032,.112);
 }
}

// HABS 9 and 33: side access to the judges' platform is a different
// stair from the public tower. Its two ends are inside the exhibit rail.
function westBoxes(){
 const X=u=>c.east-u;
 for(const s of signs){
  box(0x865b3b,c.west+.69,.49,s*4.365,1.38,.98,3.27);
  at(X(10.94),.98,s*4.34,west,()=>{
   const span=3.17;
   box(walnut,0,.841,0,span,.069,.146);
   box(mid,0,.057,0,span,.114,.106);
   for(let j=-10;j<=10;j++){
    const x=j*.15;
    post(paint,x,.431,0,.024,.777,1,8);
    post(edge,x,.337,0,.052,.235,.53,8);
    box(mid,x,.147,0,.076,.197,.076);
    post(edge,x,.677,0,.035,.095,1.3,8);
   }
  });
 }
 // Short straight outer flight. Inner steps turn back behind a panel.
 for(let j=0;j<6;j++){
  const y=.98*(j+1)/6,x=X(9.41+(j+.5)*.255);
  box(mid,x,y/2,5.285,.255,y,1.33);
  box(0x865b3b,x+.015,y-.019,5.285,.294,.038,1.33);
  for(const d of [-.063,.063])post(paint,x+d,y+.388,4.618,.027,.824,1,8);
 }
 line(walnut,X(9.33),.87,X(10.94),1.82,4.618,.084,.126);
 box(paint,X(9.36),.456,4.618,.117,.912,.117);
 for(let j=0;j<4;j++){
  const y=(j+1)*.14;
  box(0x895937,X(9.51+j*.29),y/2,4.19,.29,y,.748);
 }
 box(0x805235,X(10.75),.35,3.96,.402,.7,1.17);
 box(mid,X(9.95),.776,3.345,1.98,1.552,1.19);
 at(X(8.96),0,3.345,west,()=>{
  panel(0,1.153,.019,1.074,.592);box(walnut,0,1.59,-.93,1.25,.08,2.02);
 });
 // Opposite: three tiers running across the end of the north box.
 for(let j=0;j<3;j++){
  const x=X(9.67),z=-3.123-j*.865,y=.14+j*.17;
  box(0x8e6039,x,y/2,z,2.55,y,.875);
  box(walnut,x,y+.443,z,2.33,.082,.371);
  box(walnut,x,y+.698,z-.179,2.33,.563,.067);
  for(const s of signs)box(walnut,x+s*.994,y+.206,z,.092,.414,.352);
  at(X(8.395),0,z,west,()=>{
   box(mid,0,(y+.942)/2,0,.865,y+.942,.116);
   panel(0,y+.532,.057,.755,.692);
   box(walnut,0,y+.97,0,.884,.061,.158);
  });
 }
 at(X(9.67),0,-2.69,0,()=>{
  box(mid,0,.536,0,2.56,1.072,.113);
  for(const s of signs)panel(s*.636,.581,.058,1.14,.735);
  box(walnut,0,1.097,0,2.64,.075,.169);
 });
}
// Movable furniture is interpretive. Low crests and writing implements
// follow the sight line in the furnished view, not the stripped room.
function judges(){
 for(const i of [-1,0,1]){
  at(c.west+.84,.98,i*1.63,west,()=>{
   for(const s of signs){
    for(const k of signs)post(walnut,s*.262,.247,k*.203,.029,.494,1.22,10);
    post(walnut,s*.262,.822,-.201,.036,.75,1,10);
    ball(walnut,s*.262,1.213,-.201,.048,.064,.048);
    post(walnut,s*.262,.601,.18,.021,.238,1.46,10);
    box(walnut,s*.262,.724,.016,.059,.054,.498);
   }
   box(walnut,0,.483,0,.575,.076,.475);
   box(0x663428,0,.519,0,.52,.06,.409);
   box(walnut,0,1.149,-.2,.548,.106,.067);
   for(let k=-2;k<=2;k++)box(walnut,k*.087,.844,-.21,.039,.559,.041);
  });
  at(c.east-c.front-.189,1.914,i*1.63,west,()=>{
   box(0xe8d7b4,-.087,.008,0,.348,.016,.238,0,i*.142);
   post(0x35241d,.345,.057,0,.043,.114,.86,10);
   post(0xab7b3a,.345,.116,0,.045,.015,1,10);
   line(0xf1e1bf,.345,.114,.444,.361,0,.012);
   ball(0xe3d4b6,.434,.344,0,.029,.104,.012,0,0,-.387);
  });
 }
}
