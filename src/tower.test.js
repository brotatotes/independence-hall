import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tower,travel,stairLevel} from './stairway.js';
import {second} from './extension.js';
import {visitBounds} from './visit.js';
import {L} from './survey.js';
const {near,far,north,inner,start}=tower;
const clear=visitBounds([],[]);
test('door reveals, spiral and walls are not shortcuts between levels',()=>{
 for(const sign of [-1,1]){
  for(const y of [0,second]){
   const p={x:0,z:L+.32,y,yaw:0};travel(p,sign,0,1,clear);
   assert.ok(Math.abs(p.x)<.76&&p.y===y);
  }
 }
 for(let z=near-.28;z<near+.89;z+=.024){
  const p={x:0,z,y:0,yaw:0};travel(p,1,0,4,clear);
  assert.ok(p.x<start+.13&&p.y===0,`starter rail at ${z}`);
 }
 for(let z=near+.4;z<far-.1;z+=.12){
  assert.equal(stairLevel(inner,z,0),undefined);
  assert.equal(stairLevel(-inner,z,0),0);
 }
 for(const z of [north+.57,near-.39]){
  const p={x:0,z,y:second,yaw:0};travel(p,1,0,3,clear);
  assert.ok(p.x>3.7&&p.y===second);travel(p,0,1,2,clear);
  assert.ok(p.z<near-.29&&p.y===second);
 }
});
test('integrated hall and stairhall: clear eye and head rays through both portals and all landing turns',async()=>{
 const {registerHooks}=await import('node:module');
 registerHooks({resolve(id,context,next){return next(id==='three'?new URL('../vendor/three.module.js',import.meta.url).href:id,context)}});
 const T=await import('three'),{hall}=await import('./architecture.js'),{stairHall}=await import('./tower.js'),{finish}=await import('./atelier.js');
 const gradient={addColorStop(){}};
 const context={createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,fillRect(){},beginPath(){},arc(){},fill(){}};
 globalThis.document={createElement:()=>({getContext:()=>context})};
 const scene=new T.Scene();hall(scene,true,true);stairHall(scene);finish(scene);delete globalThis.document;
 scene.updateMatrixWorld();const ray=new T.Raycaster(),a=new T.Vector3(),b=new T.Vector3();
 const points=[[0,0,4.3],[0,0,7.62],[3.26,5,7.62],[3.26,21,14.19],[-3.26,21,14.19],[-3.26,37,7.62],[0,42,7.62],[0,42,5.81]];
 for(const [i,[x,h,z]] of points.entries()){
  if(!i)continue;
  const [u,k,v]=points[i-1];
  for(const dy of [.43,1.65,2.01]){
   a.set(u,k*tower.rise+dy,v);b.set(x,h*tower.rise+dy,z);
   ray.far=a.distanceTo(b);ray.set(a,b.sub(a).normalize());
   const hit=ray.intersectObjects(scene.children)[0];assert.ok(!hit,`leg ${i} at ${dy} obstructed by ${hit?.object.name} ${hit?.instanceId}`);
  }
 }
});
