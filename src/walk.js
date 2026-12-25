import {H,L,W,E,S,portal,arcade,chamber as c} from './survey.js';
// Yaw zero faces east. Positive yaw turns clockwise in the north-up plan.
export const poses={hall:[-2.07,0,0,.104],assembly:[4.98,0,0,.074],north:[9.88,.38,-Math.PI/2,.135],reverse:[11,0,Math.PI,.086],south:[1.06,-2.88,1.862,.099],hearth:[14.09,-2.24,-.377,-.227],chair:[12.41,0,-.058,-.054]};
export const pose=name=>{const [x,z,yaw,pitch]=poses[name]||poses.hall;return {x,z,yaw,pitch}};
export function boundaries(tables,seats){
 const shapes=[];
 function rect(x,z,w,d){shapes.push([x-w/2,x+w/2,z-d/2,z+d/2])}
 // Includes projections of high bases, swept leaves (already open), door
 // furniture and the gate returns. Radius of the walking body is 22 cm.
 rect(-H,0,.38,2*L);
 for(const s of [-1,1]){
  rect(0,s*L,1.1,1);rect(0,s*L,2*H,.84);
  for(const z of arcade.axes)rect(s*(H-.24),z,.64,.94);
  for(const x of [-1.51,1.51])rect(x,s*(L-.25),.94,.62);
  const edge=portal.width/2-.074;
  rect((H+W)/2-.099,s*(L+edge)/2,portal.depth+.55,L-edge);
  rect(W+.333,s*.67,.733,.41);rect(H-.157,s*3.02,.361,2.21);
  rect((W+E)/2,s*S,E-W,.358);
  rect(c.bar,s*(S+.628)/2,.154,S-.628);rect(c.bar-.342,s*.659,.754,.194);
 }
 rect(E,0,.58,2*S);
 for(const z of c.hearth)rect(E-.39,z,.87,2.47);
 for(const d of [-4.29,-1.34,1.34,4.29])rect(E-.24,d+c.focal,.55,.611);
 rect(E-c.daisDepth/2,c.focal,c.daisDepth,c.daisWidth);
 for(const {x,z,w,depth} of tables)rect(x,z,w+.155,depth+.18);
 for(const {x,z} of seats)rect(x,z,.554,.554);
 return (x,z)=>!shapes.some(([a,b,c,d])=>Math.max(0,a-x,x-b)**2+Math.max(0,c-z,z-d)**2<.22**2);
}
export function move(p,forward,right,dt,clear){
 const length=Math.hypot(forward,right);if(!length)return false;
 // Bound each collision step by distance, independent of pace or frame rate.
 const distance=2*dt; // metres at full input, shared by the pad and keys
 const n=Math.max(1,Math.ceil(distance/.036)),s=distance/n/Math.max(1,length),a=Math.cos(p.yaw)*s,b=Math.sin(p.yaw)*s;
 const dx=a*forward-b*right,dz=b*forward+a*right,x=p.x,z=p.z;
 for(let i=0;i<n;i++){
  if(dx&&clear(p.x+dx,p.z))p.x+=dx;
  if(dz&&clear(p.x,p.z+dz))p.z+=dz;
 }
 return x!==p.x||z!==p.z;
}
