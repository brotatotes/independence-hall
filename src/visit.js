import {boundaries} from './walk.js';
import {H,arcade} from './survey.js';
import {court as c} from './extension.js';

// Keep the original two-room footprint independently usable. Join the
// west arcade just inside the line of the old museum boundary.
export function visitBounds(tables,seats){
 const original=boundaries(tables,seats);
 const obstacles=[];
 function solid(a,b,l,r){obstacles.push([a,b,l,r])}
 const low=c.gate-c.gap/2,high=c.gate+c.gap/2;
 // Paired gates open toward the bench against the outer ends of the bar.
 solid(c.bar-.055,c.bar+.055,-low,low);
 for(const {u,end,inner,sign:s} of c.boxes){
  const side=(a,b,l,r)=>solid(a,b,s<0?-r:l,s<0?-l:r);
  side(c.bar-.055,c.bar+.055,high,inner);
  side(c.bar,c.bar+c.gap,high-.05,high+.05);
  side(u,end,inner,c.side);
  side(end, c.front,2.59,c.side); // enclosed NW seats and SW steps
  side(c.front, c.depth,0,c.side);
  // Pilaster bases project from the window walls.
  for(const x of [1.3,4.83,8.36,11.89])side(x-.4,x+.4,c.side-.32,c.side);
 }
 return (x,z)=>{
  if(x>=-H+.42)return original(x,z);
  const u=c.east-x;
  if(Math.abs(z)>c.side-.39||u>c.depth)return false;
  // Four paired columns carry three openings. Account for plinths on
  // both faces, and the solid panels beyond the two outermost piers.
  if(u<.68 && Math.min(...[-3.02,0,3.02].map(axis=>Math.abs(axis-z)))>arcade.inner-.23)return false;
  return !obstacles.some(([a,b,l,r])=>Math.max(a-u,0,u-b)**2+Math.max(l-z,0,z-r)**2<.22**2);
 };
}
