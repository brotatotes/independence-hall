import {dimensions as d,second} from './extension.js';
import {L} from './survey.js';
// PA-1430 sheet 10. Hold the upper tower threshold fixed. Use nominal
// spans, not the small skew and splay of the surveyed partitions.
const end=d.gallery.eastWest/2,front=L-d.council.northSouth,back=front-.35;
const north=back-d.gallery.northSouth,lobby=d.lobby.eastWest/2;
const committee=end-d.committee.eastWest,council=-end+d.council.eastWest;
const doors=[-9.74,0,9.74],windows=[-13.78,-10.29,-6.8,-3.28,0,3.28,6.8,10.29,13.78];
const mid=(L+front)/2,axis=(north+back)/2;
export const plan={end,front,back,north,lobby,committee,council,doors,windows,mid,axis};
export const benches=[-12.51,-7.4,-2.72,2.72,7.4,12.51];
export const refectory=[-11.85,-6.27,0,6.27,11.85];
export const writing=[8.04,11.9];
// Keep the chairs clear of the open leaves on the gallery side. The
// earlier furnished photograph does not prescribe the exact position.
export const oval=-9.6,ovalZ=mid+.21;
export const upperFurniture=[...benches.map(x=>[x,back-.39,2.18,.45]),
 ...refectory.map(x=>[x,north+.71,3.65,.79]),
 ...writing.map(x=>[x,mid,2.09,2.52])];
export function upstairs(x,z){
 if(Math.abs(x)>end-.5||z<north+.39||z>L-.36)return false;
 if(Math.abs(x)>end-1.18&&(Math.abs(z-axis)<1.52||Math.abs(z-mid)<1.52))return false;
 if(z>back-.33&&z<front+.34&&!doors.some(u=>Math.abs(x-u)<(u===0?.61:.38)))return false;
 if(z>front+.32){
  if(x>council-.35&&x< -lobby+.35&&Math.abs(z-mid)>.37)return false;
  // Rope and door furniture project into the lobby. Reserve a 22 cm
  // body radius outside the nearest stanchion (x=1.666).
  if(x>1.44&&x<committee+.42)return false;
  if(x<council&&((x-oval)/3.12)**2+((z-ovalZ)/1.69)**2<1)return false;
  if(x<council+.04&&x>council-.99&&Math.abs(z-mid)>.37&&Math.abs(z-mid)<.99)return false;
 }
 if(z>front+.29&&z<front+1.01&&doors.some(u=>u&&Math.abs(x-u)>.38&&Math.abs(x-u)<.98))return false;
 return !upperFurniture.some(([a,b,w,h])=>Math.max(Math.abs(x-a)-w/2,0)**2+Math.max(Math.abs(z-b)-h/2,0)**2<.24**2);
}
export function upstairsRoom(x,z){
 if(z<(front+back)/2)return 'Long Gallery';
 return x< -lobby?'Governor’s Council Chamber':x>committee?'Committee of Assembly Chamber':'Second-floor Lobby';
}
export const upperViews={lobby:[0,5.07,-1.57,.1],gallery:[13.72,axis,Math.PI,.084],council:[-5.31,1.23,2.83,.07],committee:[5.63,1.28,.26,.07]};
export const upperPose=name=>{const [x,z,yaw,pitch]=upperViews[name];return {x,z,yaw,pitch,y:second}};

export const entryViews={court:[-5.37,0,Math.PI,.075],tower:[0,7.63,1.57,.205]};
