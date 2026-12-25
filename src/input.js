import {upstairs} from './upper-plan.js';
import {footfall} from './steps.js';
import {travel} from './stairway.js';
export function controls(canvas,p,clear,draw,reset,responsive=()=>true){
 const held=new Set(),pad=document.querySelector('#pad'),knob=pad.querySelector('i');
 const keys=['KeyW','KeyS','KeyD','KeyA','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyQ','KeyE'];
 let moved=false,stick=null,drag=null,forward=0,right=0,prev=0,id=0,dirty=false;
 let blocked=null;
 const axis=(a,b)=>Number(held.has(a))-Number(held.has(b));
 const tilt=d=>p.pitch=Math.max(-1.35,Math.min(1.35,p.pitch+d));
 function update(){
  const now=performance.now(),dt=Math.min(.4,(now-prev)/1000);prev=now;
  if(!responsive())return;
  const turn=axis('ArrowRight','ArrowLeft'),pitch=axis('KeyQ','KeyE');
  p.yaw+=turn*1.37*dt;tilt(pitch*dt);
  const oldX=p.x,oldZ=p.z;
  const f=forward+axis('KeyW','KeyS')+axis('ArrowUp','ArrowDown'),r=right+axis('KeyD','KeyA');
  // A shorter tick (especially keyup or pointerup) can fit in the last
  // few mm after a full step stopped. Hold that stop until input changes.
  const stopped=blocked&&blocked.f===f&&blocked.r===r&&blocked.yaw===p.yaw;
  const walking=!stopped&&travel(p,f,r,dt,clear,upstairs);
  if(!stopped)blocked=!walking&&dt>0&&(f||r)?{f,r,yaw:p.yaw}:null;
  if(walking)footfall(p.x-oldX,p.z-oldZ,p.x,p.z,p.y);
  dirty||=walking||!!turn||!!pitch;
 }
 function tick(){
  id=0;update();const active=held.size||stick!==null;
  if(dirty){dirty=false;moved=true;if(active||drag!==null)draw(true)}
  // Every moving draw also schedules a full-quality still. Once stopped
  // against a rail, don't queue another identical still on release.
  else if(active&&blocked)moved=false;
  if(active)id=requestAnimationFrame(tick);
  else if(moved&&drag===null){moved=false;draw(false)}
 }
 function wake(){document.querySelector('#instructions').hidden=true;if(!id){prev=performance.now();id=requestAnimationFrame(tick)}}
 function halt(){held.clear();blocked=stick=drag=null;forward=right=0;knob.style.transform='';cancelAnimationFrame(id);id=0;dirty=moved=false}
 addEventListener('keydown',e=>{
  if(e.target.closest?.('dialog')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='KeyR'&&!e.repeat){reset();return}
  if(!keys.includes(e.code))return;e.preventDefault();held.add(e.code);wake();
 });
 addEventListener('keyup',e=>{if(held.has(e.code)){update();blocked=null;held.delete(e.code);wake()}});
 addEventListener('blur',halt);document.addEventListener('visibilitychange',halt);
 function steer(e){
  const b=pad.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;
  const l=Math.hypot(x,y),scale=b.width*.305,k=Math.max(l,scale);
  right=Math.abs(x)<4?0:x/k;forward=Math.abs(y)<4?0:-y/k;
  knob.style.transform=`translate(${right*scale}px,${-forward*scale}px)`;
 }
 pad.onpointerdown=e=>{if(stick!==null)return;stick=e.pointerId;pad.setPointerCapture(stick);steer(e);wake()};
 pad.onpointermove=e=>{if(e.pointerId===stick)steer(e)};
 pad.onlostpointercapture=pad.onpointerup=pad.onpointercancel=e=>{if(e.pointerId===stick){update();blocked=stick=null;forward=right=0;knob.style.transform='';wake()}};
 let x,y;
 canvas.onpointerdown=e=>{if(drag!==null||e.button!==0)return;canvas.focus({preventScroll:true});drag=e.pointerId;canvas.setPointerCapture(drag);x=e.clientX;y=e.clientY};
 canvas.onpointermove=e=>{
  if(e.pointerId!==drag)return;
  const factor=Math.min(.006,2.24/Math.min(innerHeight,innerWidth));
  p.yaw-=(e.clientX-x)*factor;tilt((e.clientY-y)*factor);x=e.clientX;y=e.clientY;dirty=true;wake();
 };
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{if(e.pointerId===drag){drag=null;wake()}};
 return halt;
}
