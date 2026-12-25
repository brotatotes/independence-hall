import * as T from 'three';
import {L} from './survey.js';
import {second} from './extension.js';
import {tower} from './stairway.js';
import {stairs} from './stairs.js';
import {at,box,piece,bead,mid,paint,high,edge,plaster,panel,molding} from './atelier.js';
const {north,south,wall}=tower;
const ceiling=11.31;

// North elevation on 35. Two independent openings: an axial continuation
// of the hall arch and the narrower return to the second-floor lobby.
function doorway(level,r,spring,height){
 const depth=north-L-(level===0?.35:0);
 at(0,level,north,0,()=>{
  for(const s of [-1,1]){
   box(plaster,s*(wall+r)/2,height/2,-(north-L)/2,wall-r,height,north-L);
   const x=s*(r+.14);
   box(mid,x,spring/2,.033,.28,spring,.103);
   panel(x,spring/2,.084,.255,spring-.54);
   molding(x,spring-.243,0,.33,[[.052,.155,edge],[.109,.182,paint],[.083,.224,high]]);
   box(paint,x,.112,.044,.327,.224,.204);
  }
  piece('tower-arch'+level,()=>{
   const shape=new T.Shape();shape.moveTo(-r,0);shape.absarc(0,0,r,Math.PI,0,true);
   shape.lineTo(r,height-spring);shape.lineTo(-r,height-spring);shape.closePath();
   return new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:28});
  },plaster,0,spring,-depth,1,1,1);
  for(const [d,t,col,z] of [[.115,.103,mid,.047],[.039,.028,high,.144],[.153,.04,paint,.135],[.212,.029,edge,.132]])bead(col,0,spring,z,r+d,t,true);
  for(let i=-2;i<=2;i++)box(edge,i*.059,spring+r+.135,.211,.056,.341,.108,0,0,-i*.075);
 });
}
export function stairHall(scene){
 for(const s of [-1,1])sideWall(scene,s);
 venetian(scene);undercroft();
 at(0,0,north,0,()=>{cornice(wall*2);dado(-(wall+1.345)/2,wall-1.345,2)});
 stairs();
 doorway(0,1.02,3.65,second);doorway(second,.862,2.65,ceiling-second);
 box(plaster,0,ceiling+.081,(north+south)/2,2*wall,.162,south-north);
 box(0x865a3c,0,second-.139,(L+north)/2,1.73,.278,north-L);
}

// The west lower sash is at the brick floor; the east lower sash follows
// the rising flight. The high pair share a datum (PA-1430, 34 and 35).
import {sky} from './architecture.js';
import {line,ball,frameBox,shadow,walnut,east,west} from './atelier.js';
const {near,far,inner}=tower,span=south-north,center=(north+south)/2;
function cornice(w){
 molding(0,ceiling-.55,0,w,[[.06,.09,edge],[.11,.151,mid],[.13,.22,paint],[.065,.314,high],[.13,.38,mid],[.055,.435,edge]]);
 for(let x=-w/2+.16;x<w/2;x+=.31)box(edge,x,ceiling-.291,.25,.137,.12,.125);
}
function dado(x,w,count){
 box(mid,x,.555,.005,w,1.11,.086);
 molding(x,0,.047,w,[[.171,.084,paint],[.038,.111,edge]]);
 molding(x,1.01,.048,w,[[.046,.082,mid],[.044,.139,high]]);
 for(let i=0;i<count;i++)panel(x-w/2+(i+.5)*w/count,.612,.05,w/count-.074,.63);
}
function lattice(w,h,n,m,z){
 frameBox(paint,0,h/2,z,w+.081,h+.08,.069,.114);
 for(let j=1;j<n;j++)box(edge,j*w/n-w/2,h/2,z,.033,h,.056);
 for(let j=1;j<m;j++)box(edge,0,j*h/m,z+.014,w,j===m/2?.064:.032,.052);
}
function sideWall(scene,s){
 const angle=s===1?east:west,light=sky(-s),sill=s===1?3.43:1.15;
 at(s*wall,0,center,angle,()=>{
  cornice(span);
  for(const d of [-1,1])box(plaster,d*(span+2.38)/4,ceiling/2,-.152,(span-2.38)/2,ceiling,.304);
  for(const [b,t] of [[0,sill],[sill+2.84,7.52],[10.36,ceiling]])box(plaster,0,(b+t)/2,-.155,2.38,t-b,.31);
  if(s<0)dado(.953,span-1.906,5);
  for(const y of [sill,7.52]){
   const pane=new T.Mesh(new T.PlaneGeometry(1.456,2.79),light);
   pane.rotation.y=angle;pane.position.set(s*(wall+.635),y+1.42,center);scene.add(pane);
   at(0,y,0,0,()=>{
    frameBox(mid,0,1.42,.021,2.691,3.07,.152,.15);
    frameBox(edge,0,1.42,.111,2.628,3.01,.053,.079);
    for(const d of [-1,1])at(d*.957,0,-.321,-d*.967,()=>{
     box(paint,0,1.42,-.05,.895,2.92,.122);
     for(const [v,h] of [[.52,.81],[1.21,.419],[1.9,.81],[2.544,.343]])panel(0,v,.018,.584,h);
    });
    for(const h of [0,2.84])box(high,0,h,-.27,2.451,.077,.913);
    box(high,0,1.42,-.705,1.77,2.954,.082);
    lattice(1.42,2.73,4,6,-.58);
   });
  }
  box(mid,0,7.013,.02,2.686,.889,.169);panel(0,7.01,.108,2.016,.51);
  for(const d of [-1,1]){
   box(paint,d*1.18,6.995,.156,.253,.88,.24);
   for(let k=0;k<3;k++)bead(edge,d*1.18,6.772+k*.165,.286,.08,.275);
  }
  molding(0,7.266,.02,2.943,[[.069,.275,edge],[.081,.323,mid],[.055,.362,high]]);
  if(s>0){box(mid,0,2.586,.012,2.71,1.53,.103);for(const d of [-1,1])panel(d*.65,3.067,.077,1.228,.466)}
 });
}
function pediment(x,y,w){
 molding(x,y,.068,w,[[.06,.106,mid],[.067,.162,high]]);
 for(const d of [-1,1]){
  line(high,x+d*w/2,y+.13,x,y+.13+w*.21,.162,.062,.144);
  line(mid,x+d*w*.37,y+.13,x,y+.13+w*.16,.128,.062,.122);
 }
}
function venetian(scene){
 // South landing: centre light with intersecting arched muntins and
 // two narrower, square-headed lights. Photo PA-1430-81, sheet 35.
 const light=sky(1),sill=4.345,head=sill+3.516;
 at(0,0,south,Math.PI,()=>{
  cornice(2*wall);
  box(plaster,0,ceiling/2,-1.01,2*wall,ceiling,.18);
  box(mid,0,sill/2,-.411,2*wall,sill,.822);
  piece('fanhead',()=>{
   const shape=new T.Shape();shape.moveTo(-wall,0);shape.lineTo(-.87,0);
   shape.absarc(0,0,.87,Math.PI,0,true);shape.lineTo(wall,0);
   shape.lineTo(wall,ceiling-head);shape.lineTo(-wall,ceiling-head);shape.closePath();
   return new T.ExtrudeGeometry(shape,{depth:.78,curveSegments:24,bevelEnabled:false});
  },plaster,0,head,-.78,1,1,1);
  at(0,second/2,0,0,()=>dado(0,wall*2,9));
  for(const d of [-1,1]){
   box(paint,d*(wall+2.264)/2,(sill+head)/2,-.38,wall-2.264,head-sill,.76);
   box(mid,d*1.144,(sill+head)/2,-.39,.551,head-sill,.78);
   box(paint,d*1.845,head-.414,-.39,.87,.828,.78);
   for(const a of [1.142,2.497,3.956]){
    const x=d*a;
    box(mid,x,5.538,.076,.459,4.502,.227);
    panel(x,5.938,.192,.361,2.347);panel(x,3.853,.19,.384,.694);
    molding(x,4.226,.077,.574,[[.115,.219,mid],[.067,.283,high],[.12,.228,paint]]);
    for(const i of [-1,1])bead(edge,x+i*.178,7.142,.225,.087,.27);
    for(let j=0;j<10;j++)ball(edge,x,6.934-j*.092,.237,.042,.068,.033);
   }
   const x=d*3.237;panel(x,5.831,.04,.757,1.343);pediment(x,6.53,.934);
   panel(x,4.791,.03,.55,.431);molding(x,5.032,.039,.915,[[.061,.12,mid],[.052,.2,edge]]);
   const width=wall-.765;
   molding(d*(wall-width/2),7.22,0,width,[[.074,.257,edge],[.19,.199,paint],[.071,.262,edge],[.165,.314,mid],[.074,.406,high],[.075,.456,edge]]);
   for(let i=0;i<16;i++)box(edge,d*(1+i*.2),7.634,.317,.114,.127,.143);
  }
  for(const d of [-1,0,1]){
   const w=d ? .837 : 1.742,h=d?2.685:3.516,x=d*1.84;
   const pane=new T.Mesh(new T.PlaneGeometry(w,h),light);
   pane.rotation.y=Math.PI;pane.position.set(-x,sill+h/2,south+.739);scene.add(pane);
   at(x,sill,0,0,()=>{
    lattice(w,h,d?3:6,d?6:8,-.683);
    box(high,0,.004,-.297,w,.069,.932);
    for(const t of [-1,1])at(t*w/2,0,-.365,-t*Math.PI/2,()=>{
     box(paint,0,h/2,-.017,.808,h,.043);
     for(let i=0;i<3;i++)panel(0,h*(i+.5)/3,.008,.572,h/3-.118);
    });
   });
  }
  // Cut the fanlight as a recessed tympanum with an archivolt.
  const fan=new T.Mesh(new T.CircleGeometry(.865,48,0,Math.PI),light);
  fan.rotation.y=Math.PI;fan.position.set(0,head,south+.739);scene.add(fan);
  for(const [r,t,z,c] of [[1.08,.216,.004,mid],[.886,.041,.128,high],[1.015,.038,.248,edge],[1.201,.035,.199,paint],[1.302,.027,.09,edge]])bead(c,0,head,z,r,t,true);
  for(let i=-2;i<=2;i++)box(edge,.067*i,head+1.147,.257,.062,.583,.167,0,0,-i*.078);
  for(let k=-2;k<=2;k++)for(const s of [-1,1]){
   let u=k*.29,v=0;
   for(let i=1;i<=24;i++){
    const h=.866*i/24,x=k*.29+s*.527*(h/.866)**2;
    if(x*x+h*h>.76){line(paint,u,head+v,x,head+h,-.685,.027,.042);break}
    line(paint,u,head+v,x,head+h,-.685,.027,.042);u=x;v=h;
   }

  }
  box(edge,0,head-.03,-.689,1.75,.065,.106);
 });
}

function undercroft(){
 // Closed guard room at the SW, closet under the east flight. Doors
 // face across the well; the outer door stays closed at the model edge.
 for(const s of [-1,1])at(s*inner,0,(far+south)/2,s>0?east:west,()=>{
  const w=south-far;
  box(mid,0,1.464,-.061,w,2.928,.135);
  box(paint,0,1.013,.048,.786,2.026,.067);
  frameBox(edge,0,1.068,.086,.975,2.217,.079,.096);
  frameBox(shadow,0,1.038,.088,.824,2.106,.022,.032);
  for(const t of [-1,1]){
   panel(t*.187,.574,.082,.304,.885);panel(t*.187,1.561,.082,.304,.71);
   panel(t*.695,.642,.01,.241,.831);panel(t*.695,1.664,.01,.241,1.115);
  }
  ball(0x896436,-.314,1.118,.177,.046,.046,.062);pediment(0,2.236,1.241);
 });
 const w=wall-inner;
 at(-(inner+wall)/2,0,far,Math.PI,()=>{
  box(mid,0,1.487,-.048,w,2.974,.116);
  dado(0,w,2);for(const s of [-1,1])panel(s*w/4,1.998,.013,w/2-.113,1.612);
 });
 at(inner,0,near,east,()=>{
  const width=far-near;
  piece('closet',()=>{
   const shape=new T.Shape();shape.moveTo(0,0);shape.lineTo(width,0);shape.lineTo(width,3.046);shape.lineTo(0,.588);shape.closePath();
   return new T.ExtrudeGeometry(shape,{depth:.116,bevelEnabled:false});
  },mid,0,0,-.132,1,1,1);
  for(let i=0;i<3;i++){
   const x=width*(i+.5)/3;
   panel(x,i?.574:.422,0,width/3-.123,i?.76:.481);
   if(!i)continue;
   const a=x-width/6+.08,b=x+width/6-.08,y=u=>.445+u*2.458/width;
   for(const v of [a,b])line(edge,v,1.14,v,y(v),.032,.044);
   line(edge,a,1.14,b,1.14,.032,.043);line(edge,a,y(a),b,y(b),.032,.043);
  }
  molding(width/2,0,0,width,[[.122,.096,paint],[.053,.123,high]]);
 });
 at(0,0,south,Math.PI,()=>{
  for(const s of [-1,1]){
   box(paint,s*.407,1.363,.046,.81,2.726,.106);
   for(const [y,h] of [[.526,.795],[1.221,.427],[1.875,.72],[2.482,.381]])panel(s*.409,y,.104,.656,h);
   box(0x8e6945,s*.093,1.247,.201,.055,.295,.101);
   dado(s*1.746,1.183,1);panel(s*1.746,1.986,.022,.936,1.655);
   box(mid,s*.974,1.424,.07,.272,2.848,.183);
   for(let i=0;i<3;i++)panel(s*.974,.494+i*.893,.168,.244,.787);
  }
  frameBox(edge,0,1.38,.15,1.719,2.871,.052,.091);
 });
}
