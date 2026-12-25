import {registerHooks} from 'node:module';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {second} from './extension.js';
import {L} from './survey.js';
import {plan} from './upper-plan.js';
registerHooks({resolve(id,c,next){return next(id==='three'?new URL('../vendor/three.module.js',import.meta.url).href:id,c)}});
const T=await import('three');
const {motionLevel}=await import('./motion.js');
const {upperRooms}=await import('./upper.js');
const {courtroom}=await import('./court.js');
const {finish}=await import('./atelier.js');

test('south window glass lies in the deep reveal, not behind the tower arch',()=>{
 const context={createLinearGradient:()=>({addColorStop(){}}),fillRect(){},beginPath(){},arc(){},fill(){}};
 globalThis.document={createElement:()=>({getContext:()=>context})};
 const scene=new T.Scene();upperRooms(scene);courtroom(scene);finish(scene);delete globalThis.document;
 const panes=scene.children.filter(o=>!o.isInstancedMesh&&o.position.z>L+.4);
 assert.equal(panes.length,9); // court below, Council and Committee above
 const cull=motionLevel(scene),camera=new T.PerspectiveCamera(60,1,.035,45);
 for(const pane of panes){
  const {x,y}=pane.position;
  camera.position.set(x,(y>second?second:0)+1.65,2.8);camera.lookAt(pane.position);
  for(const quick of [false,true,false]){
   cull(quick,camera);assert.ok(pane.visible,`missing daylight at ${x},${y}`);
   for(const p of panes)if((p.position.y>second)!==(y>second))assert.ok(!p.visible,'other floor glass');
  }
 }
 camera.position.set(0,second+1.65,4.9);camera.lookAt(0,second+1.65,plan.north);cull(false,camera);
 const north=scene.children.filter(o=>!o.isInstancedMesh&&o.position.z<plan.north&&o.position.y>second);
 assert.equal(north.length,9);assert.ok(north.find(o=>Math.abs(o.position.x)<.01).visible);
 assert.ok(!north.find(o=>o.position.x>12).visible);
});
