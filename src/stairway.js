import {L} from './survey.js';
import {dimensions,second} from './extension.js';
import {move} from './walk.js';

// PA-1430 9, 10 and 22. Mid-landing at half rise, not at floor two.
// The handrail is on the inside all the way round. In each flight's
// coordinates, +x goes up, -z goes out to the wall. See elevations 34–35.
const wall=dimensions.tower.eastWest/2,north=L+.68,south=north+dimensions.tower.northSouth;
// Sheet 10 crop: 840 px inside, north rail 193 px in, south rail 185 px in.
const near=north+1.96,far=south-1.88,inner=2.36,start=1.12,rise=second/42;
export const tower=Object.freeze({wall,north,south,near,far,inner,start,rise});
export const flights=[
 [start,near,0,inner-start,near-north,0,5],
 [inner,near,-Math.PI/2,far-near,wall-inner,5,16],
 [-inner,far,Math.PI/2,far-near,wall-inner,21,16],
 [-inner,near,0,inner-start,near-north,37,5]
].map(([x,z,angle,length,width,base,n])=>Object.freeze({x,z,angle,length,width,base,n}));

// A height field alone cannot distinguish the visitor crossing the hall
// from one directly above on the landing. Test each candidate floor at
// every collision substep, requiring continuity with the last foot level.
const margin=.31;
function support(x,z,y){
 if(z<near){
  if(z>near-margin)return;
  if(y<second/2)return Math.min(1,Math.max(0,(x-start)/(inner-start)))*rise*5;
  return second-Math.min(1,Math.max(0,(-x-start)/(inner-start)))*rise*5;
 }
 if(z>=far+margin)return 21*rise;
 if(Math.abs(x)<inner+margin)return;
 const t=Math.min(1,(z-near)/(far-near));
 return (x>0?5+16*t:37-16*t)*rise;
}
export function stairLevel(x,z,y){
 if(Math.abs(x)>wall-.46||z>south-.42)return;
 if(z<north+.34&&Math.abs(x)>(y>second/2?.6:.755))return;
 if(z<north)return y===0||y===second?y:undefined;
 if(y===0){
  // Ground floor extends beneath the west string and the bridge, but
  // not into the east closet, the guard room or the curled starter rail.
  if(z>=near-margin){
   if(x>=inner||z>=far&&x<=-inner)return;
   return 0;
  }
  if(x<=start)return 0;
 }
 let h=support(x,z,y);
 // Fill the walkable outer corners beside the open well.
 if(z<near&&z>near-margin&&Math.abs(x)>=inner+margin)h=(x>0?5:37)*rise;
 if(h!==undefined&&Math.abs(y-h)<.035)return h;
}

// A point on the brick can support a foot but still put an adult at
// shoulder height through a knob or the projecting dado. Apply body
// clearance separately from the floor footprint, including at corners.
function groundRoom(x,z){
 if(z<near-margin)return true;
 if(x>inner-.41||z>far-.41&&x< -inner+.45)return false;
 if(z<near+.25&&x>start-.24)return false;
 return Math.hypot(x-(start+.467),z-near-.35)>=.65;
}

// Use the same radial speed limiter, axis sliding and <=36 mm integration
// as the original tour. Update feet only for a substep we actually accept.
export function travel(p,forward,right,dt,ground,upper=()=>false){
 return move(p,forward,right,dt,(x,z)=>{
  const y=p.y??0;
  if(z>L+.06||z>L-.8&&Math.abs(x)<.755){
   const h=stairLevel(x,z,y);
   if(h===undefined||h===0&&!groundRoom(x,z))return false;
   p.y=h;return true;
  }
  return y===0?ground(x,z):y===second&&upper(x,z);
 });
}
