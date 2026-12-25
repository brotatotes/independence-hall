import {tower,flights} from './stairway.js';
import {second} from './extension.js';
import {box,post,line,at,edge,mid,paint,walnut,high,ball,bead,panel} from './atelier.js';
const {near,far,inner,north,south,wall,start,rise}=tower;
const oak=0x845633,cap=0x56331f;

function baluster(x,y,z,h){
 box(paint,x,y+.105,z,.061,.21,.061);
 post(edge,x,y+.236,z,.039,.057,.7,8);
 ball(high,x,y+.302,z,.046,.063,.046);
 post(paint,x,y+.408,z,.024,.152,1.21,10);
 post(edge,x,y+.488,z,.041,.042,.82,10);
 post(paint,x,y+.591,z,.025,.174,1.14,10);
 box(edge,x,y+(h+.664)/2,z,.059,h-.664,.059);
}
function newel(x,y,z){
 box(mid,x,y+.468,z,.105,.936,.105);
 for(const dy of [.072,.238,.774,.873])box(edge,x,y+dy,z,.135,.058,.135);
 post(cap,x,y+.953,z,.087,.081,1,18);
}
function rail(x,y,u,v,z){
 line(edge,x,y-.062,u,v-.062,z,.082,.115);
 line(walnut,x,y-.012,u,v-.012,z,.052,.142);
 line(cap,x,y+.021,u,v+.021,z,.042,.104);
}
function flight({x,z,angle,length,width,base,n}){
 const run=length/(n-1),height=n*rise;
 at(x,base*rise,z,angle,()=>{
  // Last riser meets the first board of the next level landing.
  for(let i=0;i<n;i++){
   const u=i*run,y=(i+1)*rise;
   box(mid,u+.019,y-rise/2,-width/2,.038,rise,width);
   if(i===n-1)break;
   box(oak,u+run/2,y-.093,-width/2,run,.18,width);
   box(0x9a6a46,u+run/2-.016,y-.021,-width/2+.018,run+.042,.042,width+.053);
   box(walnut,u-.024,y-.043,-width/2+.021,.031,.024,width+.063);
   // Carved bracket and two turned spindles per tread, HABS 39.
   box(paint,u+run/2,y-.123,.003,run,.176,.051);
   bead(edge,u+.085,y-.108,.036,.041,.29);
   line(high,u+.083,y-.154,u+run-.026,y-.068,.032,.033);
   for(const t of [.2,.7])baluster(u+run*t,y,0,.824+t*rise);
  }
  line(paint,0,-.194,length,height-.194,-width/2,.213,width-.008);
  line(mid,0,-.118,length,height-.118,.024,.182,.068);
  line(high,0,-.192,length,height-.192,.062,.036,.052);
  rail(0,.953,length,height+.953,0);
  if(base)newel(0,0,0);
  newel(length,height,0);
 });
}
function flat(x1,x2,z1,z2,y){
 const x=(x1+x2)/2,z=(z1+z2)/2,w=x2-x1,d=z2-z1;
 box(mid,x,y-.196,z,w,.293,d);
 const n=Math.round(d/.227);
 for(let i=0;i<n;i++)box([0x926341,0x865737,0x885b3a][i%3],x,y-.03,z1+(i+.5)*d/n,w,.06,d/n-.003);
}
function balcony(left,right,z,y){
 const n=Math.round((right-left)/.146),x=(left+right)/2;
 box(mid,x,y-.137,z,right-left,.255,.113);
 for(const d of [-.258,-.044])box(edge,x,y+d,z,right-left,.04,.153);
 for(let i=0;i<n;i++){
  const u=left+(i+.5)*(right-left)/n;
  baluster(u,y,z,.927);
  if(i%2===0){
   for(const s of [-1,1]){
    bead(edge,u,y-.15,z+s*.065,.058,.224);
    line(edge,u+.042,y-.193,u+.188,y-.079,z+s*.066,.028);
   }
  }
 }
 rail(left,y+.953,right,y+.953,z);
}
function volute(){
 // The lower newel coils out towards the well, visible from the arch.
 const cx=start+.467,cz=near+.35;
 rail(start,.953,cx,.953,near);
 post(oak,cx,.073,cz,.392,.146,1,32);
 for(let i=0;i<40;i++){
  function point(j){const a=j*.156,r=.35-.238*(j/40)**2;return [cx-r*Math.sin(a),cz-r*Math.cos(a)]}
  const [x,z]=point(i),[u,v]=point(i+1);
  if(i<34&&i%3===0)baluster(x,.146,z,.797);
  at(x,0,z,-Math.atan2(v-z,u-x),()=>rail(-.012,.953,Math.hypot(u-x,v-z)+.012,.953,0));
 }
 post(cap,cx,.935,cz,.157,.084,1,24);
}
export function stairs(){
 for(const f of flights)flight(f);
 flat(inner,wall,north,near,5*rise);
 flat(-wall,wall,far,south,21*rise);
 flat(-wall,-inner,north,near,37*rise);
 flat(-start,wall,north,near,second);
 balcony(-inner,inner,far,21*rise);
 balcony(-start,wall,near,second);
 for(const [s,y] of [[1,5*rise],[-1,37*rise]]){
  const span=near-north;
  at(s*(wall-.085),y,(north+near)/2,s>0?-Math.PI/2:Math.PI/2,()=>{
   box(mid,0,.413,0,span,.826,.154);
   panel(0,.428,.078,span-.126,.59);
   at(0,0,0,Math.PI,()=>panel(0,.428,.078,span-.126,.59));
   rail(-span/2,.858,span/2,.858,0);
  });
 }
 volute();
}
