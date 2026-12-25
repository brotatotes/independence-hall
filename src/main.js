import {upstairsExhibit} from './upper-furniture.js';
import {entryViews,upperViews,upperPose,upstairsRoom} from './upper-plan.js';
import {second} from './extension.js';
import {furnish} from "./furnishings.js";
import * as T from 'three';
import {hall,assembly} from './architecture.js';
import {courtroom} from './court.js';
import {visitBounds} from './visit.js';
import {stairHall} from './tower.js';
import {upperRooms} from './upper.js';
import {floors,upperFloor,courtFloor,towerFloor} from './surfaces.js';
import {finish} from './atelier.js';
const canvas=document.querySelector('canvas');
const gl=canvas.getContext("webgl2",{antialias:true});
if(!gl){document.querySelector("#loading").textContent="WebGL 2 is needed to view the rooms.";throw new Error("WebGL 2 unavailable")}
const renderer=new T.WebGLRenderer({canvas,context:gl});
const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,1,.035,45);
scene.background=new T.Color(0x241f1a);
hall(scene,true,true);assembly(scene);furnish();floors(scene);
courtroom(scene);courtFloor(scene);stairHall(scene);towerFloor(scene);upperRooms(scene);upperFloor(scene);upstairsExhibit();finish(scene);
scene.add(new T.HemisphereLight(0xe2edff,0xffd6b2,1.48));
const sun=new T.DirectionalLight(0xfff6eb,1.21);sun.position.set(-4,7,5);scene.add(sun);
for(const [x,y,z,p] of [[-1.25,3.2,-2,41],[7.5,3.35,-3.64,16],[11.6,3.1,3.45,23],[12.96,3,-3.59,15]]){const light=new T.PointLight(z<0?0xe2f0ff:0xffefd7,p,12,2);light.position.set(x,y,z);scene.add(light)}
import {W,H,L} from './survey.js';
import {tables,seats} from './furnishings.js';
import {pose,poses} from './walk.js';
import {exhibit} from './guide.js';
import {controls} from './input.js';
const p=pose('hall'),clear=visitBounds(tables,seats),place=document.querySelector('#location');
import {motionLevel} from './motion.js';
const simplify=motionLevel(scene);
let timer=0,slow=false,fence=null,submitted=0,wasQuick=false,fastFrames=0;
function pending(){
 if(!fence)return false;
 const lag=performance.now()-submitted;
 if(lag>110){slow=true;fastFrames=0}
 if(gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return true;
 // Shader compilation can make just the first frame slow. Probe the
 // higher quality tier again after a run of responsive moving frames.
 if(wasQuick&&lag<39&&++fastFrames>=12){slow=false;fastFrames=0}
 if(lag>=39)fastFrames=0;
 gl.deleteSync(fence);fence=null;return false;
}
// Do not keep walking blind during a multi-second driver / shader stall.
// poll readiness here as well as in render: the held input resumes on its own.
const responsive=()=>!fence||performance.now()-submitted<410||!pending();
const halt=controls(canvas,p,clear,render,reset,responsive);
const ui=exhibit(jump,halt,p);
import {comparison} from './compare.js';
comparison(p,()=>{ui.close();halt()});
// A stationary flush is useful against a wall or during a paused drag.
// Never pile high-resolution frames on top of a stalled moving frame.
function settle(){
 if(pending()){timer=setTimeout(settle,60);return}
 render();
}
function render(moving=false){
 clearTimeout(timer);
 if(moving){
  // A held key against a wall no longer changes the pose. Flush the last
  // position even when a pending fence skipped its moving frame.
  timer=setTimeout(settle,250);
  if(pending())return;
 }else if(fence){gl.deleteSync(fence);fence=null}
 wasQuick=moving&&slow;
 const area=innerWidth*innerHeight;
 const scale=moving?Math.min(1.25,devicePixelRatio,Math.sqrt((slow?120000:940000)/area)):Math.min(1.75,devicePixelRatio,Math.sqrt(2350000/area));
 const w=Math.round(innerWidth*scale),h=Math.round(innerHeight*scale);
 if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false);
 camera.aspect=innerWidth/innerHeight;camera.fov=Math.max(57,Math.min(79,62/Math.sqrt(camera.aspect*.72)));camera.updateProjectionMatrix();
 camera.position.set(p.x,1.65+(p.y??0),p.z);camera.rotation.set(p.pitch,-Math.PI/2-p.yaw,0,'YXZ');
 const room=p.z>L?'Tower Stairhall':p.y===second?upstairsRoom(p.x,p.z):p.x<-H?'Supreme Court Room':p.x<H?'Central Hall':p.x<W?'East doorway':'Assembly Room';
 if(place.textContent!==room)place.textContent=room;
 simplify(wasQuick,camera);ui.update(p);renderer.render(scene,camera);
 submitted=performance.now();fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
 const current=fence;
 function ready(){if(fence===current&&pending())requestAnimationFrame(ready)}
 requestAnimationFrame(ready);
 canvas.dataset.position=[p.x,p.z,p.yaw,p.pitch].map(v=>v.toFixed(4)).join(',');
 canvas.dataset.elevation=(p.y??0).toFixed(4);
 canvas.dataset.frame=renderer.info.render.frame;
 canvas.dataset.budget=`${renderer.info.render.calls},${renderer.info.render.triangles}`;
}
function jump(name){
 halt();
 if(Object.hasOwn(entryViews,name)){
  const [x,z,yaw,pitch]=entryViews[name];Object.assign(p,{x,z,yaw,pitch,y:0});
 }else Object.assign(p,{y:0},Object.hasOwn(upperViews,name)?upperPose(name):pose(name));
 render();
}
function reset(){ui.reset();jump('hall')}
document.querySelector('#reset').onclick=reset;
addEventListener('resize',()=>render());
function position(){const id=location.hash.slice(1);jump((Object.hasOwn(poses,id)||Object.hasOwn(entryViews,id)||Object.hasOwn(upperViews,id))?id:'hall')}
addEventListener('hashchange',position);position();
requestAnimationFrame(()=>{document.querySelector('#loading').hidden=true});

// Reproduce the comparison stills on the same scene as the walk.
// Called only during plate preparation, not in the visitor interaction loop.
export async function photograph(id){
 const {plates,frame}=await import('./plates.js');
 const lens=camera.clone(),plate=plates[id];frame(lens,plate);
 simplify(false,lens);renderer.setSize(plate.width*2,plate.height*2,false);
 renderer.render(scene,lens);const data=canvas.toDataURL('image/webp',.95);
 render();return data;
}
