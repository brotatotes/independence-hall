import * as T from 'three';
import {H,L,W,E,S,arcade,chamber as c} from './survey.js';
import {tables,seats} from './furnishings.js';
let seed=73;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
function surface(scene,x,z,w,h,brick){
 const el=document.createElement('canvas');el.width=brick?1024:2048;el.height=2048;const ctx=el.getContext('2d',{willReadFrequently:true}),a=el.width,b=el.height;
 ctx.fillStyle=brick?'#806857':'#472b1d';ctx.fillRect(0,0,a,b);
 if(brick){
  ctx.translate(a/2,b/2);ctx.rotate(Math.PI/4);
  for(let j=-60;j<60;j++)for(let i=-60;i<60;i++){
   if((i+j)%2)continue;const v=(i+j)%4===0;const dx=v?36:18,dy=v?18:36;
   const X=i*18,Y=j*18;ctx.fillStyle=`hsl(${12+rand()*12},${29+rand()*11}%,${34+rand()*17}%)`;
   ctx.fillRect(X+.72,Y+.72,dx-1.44,dy-1.44);ctx.fillStyle='#ffc68935';ctx.fillRect(X+1,Y+1,dx-2,1);ctx.fillStyle='#1b080849';ctx.fillRect(X+1,Y+dy-2,dx-2,1);
  }ctx.resetTransform();
 }else{
  for(let y=0;y<b;){const dy=26+Math.floor(rand()*25);
   for(let x=-rand()*640;x<a;){const dx=500+rand()*660;
    ctx.fillStyle=`hsl(${26+rand()*5},${33+rand()*10}%,${39+rand()*12}%)`;ctx.fillRect(x+.5,y+1,dx-1,dy-1.6);
    for(let j=0;j<dy;j++){const ty=y+rand()*dy;ctx.strokeStyle=rand()>.45?'#35190822':'#ffdfa123';ctx.beginPath();ctx.moveTo(x+3,ty);ctx.bezierCurveTo(x+dx*.36,ty+rand()*7-3,x+dx*.71,ty+rand()*6-3,x+dx,ty);ctx.stroke()}
    x+=dx;
   }y+=dy;
  }
 }
 const pix=ctx.getImageData(0,0,a,b);for(let i=0;i<pix.data.length;i+=4){const n=rand()*(brick?30:17)-(brick?15:8);for(let j=0;j<3;j++)pix.data[i+j]+=n}ctx.putImageData(pix,0,0);
 for(const [x1,y1,x2,y2] of [[0,0,110,0],[a,0,a-110,0],[0,0,0,110],[0,b,0,b-110]]){const grad=ctx.createLinearGradient(x1,y1,x2,y2);grad.addColorStop(0,'#27130a91');grad.addColorStop(.28,'#2b190e40');grad.addColorStop(1,'#291c0e00');ctx.fillStyle=grad;ctx.fillRect(0,0,a,b)}
 ctx.setTransform(a/w,0,0,b/h,a/2-x*a/w,b/2);
 function glow(x,z,rx,rz,col){
  ctx.save();ctx.translate(x,z);ctx.scale(rx,rz);const g=ctx.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }
 function occlude(x,z,rx,rz,alpha='a9'){glow(x,z,rx,rz,'#180e08'+alpha)}
 if(brick){
  glow(1.38,-.97,4.21,4.32,'#ffebbc31');
  for(const i of [-1,1]){
   for(const j of arcade.axes){occlude(i*(H-.22),j,1.35,1.14);occlude(i*(H-.32),j,.79,.71,'ed')}
   for(const u of [-1.51,1.51])occlude(u,i*(L-.19),.96,1.04);
   occlude(H,i*3.145,.94,3.9,'bd');occlude(-H,i*3,1.6,4.6);occlude(0,i*L,4.81,2.01);
  }
 }else{
  // Daylight pools and angled sash projections, deliberately soft at their edges.
  for(const sx of c.sash){
   glow(sx,-S,2.3,4.7,'#d5eaff7a');glow(sx,S,2.35,4.75,'#fff5ca8c');
   ctx.save();ctx.transform(1,0,-.36,-1,sx-.15,S+.43);
   const patch=document.createElement('canvas');patch.width=312;patch.height=660;const pen=patch.getContext('2d');
   pen.filter='blur(4px)';pen.fillStyle='#ffefb67e';
   for(let i=0;i<4;i++)for(let j=0;j<6;j++)pen.fillRect(27+i*65,30+j*100,58,92);
   ctx.drawImage(patch,-.858,1.36,1.716,3.83);ctx.restore();
  }
  for(const {x,z,w,depth} of tables){occlude(x,z,w*1.14,depth*1.21);occlude(x,z,w*.76,depth*.814,'ef');occlude(x,z,w*.61,depth*.61,'e4')}
  for(const {x,z} of seats){occlude(x,z,.54,.51);for(const i of [-1,1])for(const j of [-1,1])occlude(x+i*.18,z+j*.19,.123,.116)}
  for(const i of [-1,1]){
   for(let j=.82;j<S+.13;j+=.32)occlude(c.bar,j*i,.31,.43,'8f');
   occlude(W+.39,i*.68,.8,.33);occlude(E-.5,i*2.78,1.05,1.9);
  }
  occlude(E-1.65,c.focal,2.44,2.97,'ff');occlude(E-2.861,c.focal,.24,2.61,'fd');
 }
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const floor=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map}));floor.rotation.x=-Math.PI/2;floor.position.set(x,0,z);floor.receiveShadow=true;scene.add(floor);
}
export function floors(scene){surface(scene,(W-H)/2,0,W+H,L*2,true);surface(scene,(W+E)/2,0,E-W,2*S,false)}
