import {test} from 'node:test';
import assert from 'node:assert/strict';
import {visitBounds} from './visit.js';
import {pose} from './walk.js';

// Exercise the real input handlers with a deterministic clock. Audio is off.
globalThis.window={};
const {controls}=await import('./input.js');
function fixture(x,device){
 const p={...pose('hall'),x},events={},knob={style:{}},frames=new Map();
 let time=0,id=0;
 const pad={querySelector:()=>knob,setPointerCapture(){},getBoundingClientRect:()=>({left:0,top:0,width:100,height:100})};
 globalThis.document={querySelector:s=>s==='#pad'?pad:{},addEventListener(){}};
 globalThis.addEventListener=(name,fn)=>events[name]=fn;
 globalThis.requestAnimationFrame=fn=>{frames.set(++id,fn);return id};
 globalThis.cancelAnimationFrame=i=>frames.delete(i);
 globalThis.performance={now:()=>time};
 const halt=controls({},p,visitBounds([],[]),()=>{},()=>{});
 function frame(ms){
  time+=ms;
  const batch=[...frames.values()];frames.clear();
  for(const tick of batch)tick();
 }
 const key=code=>({code,target:{},preventDefault(){}});
 const finger={pointerId:1,clientX:50,clientY:90};
 const down=()=>device==='key'?events.keydown(key('KeyS')):pad.onpointerdown(finger);
 const up=ms=>{time+=ms;if(device==='key')events.keyup(key('KeyS'));else pad.onpointerup(finger)};
 const reverse=()=>device==='key'?events.keydown(key('KeyW')):pad.onpointermove({...finger,clientY:10});
 return {p,frame,down,up,reverse,halt};
}
for(const device of ['key','pad']){
 test(`${device}: no final short step on releasing against the Court bar`,()=>{
  for(const dt of [1,4,5.1,12]){
   const {p,frame,down,up}=fixture(-8.0092,device);
   down();frame(16);frame(17);assert.equal(p.x,-8.0092);
   up(dt);frame(16);assert.equal(p.x,-8.0092);
  }
 });
 test(`${device}: quick taps and moving releases integrate real elapsed time`,()=>{
  const {p,frame,down,up}=fixture(0,device);
  down();up(5);frame(15);assert.equal(p.x,-.01);
  down();frame(16);up(4);frame(16);assert.ok(Math.abs(p.x+.05)<1e-10);
 });
 test(`${device}: a fresh direction or reset releases a blocked walker`,()=>{
  const {p,frame,down,up,reverse,halt}=fixture(-8.0092,device);
  down();frame(17);
  if(device==='key')up(0);
  reverse();frame(17);assert.ok(p.x>-8);
  halt();p.x=-8.0092;down();frame(17);halt();
  p.x=0;down();frame(17);assert.equal(p.x,-.034);
 });
}
