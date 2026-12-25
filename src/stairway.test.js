import {test} from 'node:test';
import assert from 'node:assert/strict';
import {second} from './extension.js';
import {visitBounds} from './visit.js';
import {travel,tower,stairLevel} from './stairway.js';
const clear=visitBounds([],[]),path=[[0,0],[0,7.61],[3.23,7.61],[3.23,14.1],[-3.23,14.1],[-3.23,7.61],[0,7.61],[0,5.1]];
const tolerance=1e-6;
function go(p,[x,z],fps,sign){
 const dx=x-p.x,dz=z-p.z,t=Math.hypot(dx,dz)/2;
 p.yaw=Math.atan2(dz,dx);
 for(let left=t;left>1e-9;left-=1/fps){
  const before=p.y,dt=Math.min(left,1/fps);
  travel(p,1,0,dt,clear,()=>true);
  assert.ok(sign*(p.y-before)>=-tolerance);
  assert.ok(Math.abs(p.y-before)<=dt*1.27+tolerance);
 }
 assert.ok(Math.hypot(x-p.x,z-p.z)<tolerance,JSON.stringify({p,x,z}));
}
for(const fps of [3,60])test(`continuous ascent, same route back at ${fps} fps`,()=>{
 const p={x:0,z:0,y:0};
 for(const sign of [1,-1]){
  const route=sign>0?path:path.slice().reverse();
  for(const [i,point] of route.entries()){
   go(p,point,fps,sign);const target=[0,0,5,21,21,37,42,42][i]*tower.rise;
   assert.ok(Math.abs(p.y-(sign>0?target:second-target))<tolerance);
  }
 }
});
test('overlapping west flight and brick floor stay independent; rail guards every side',()=>{
 const {rise}=tower;
 for(const [x,z,y,yaw,axis,d] of [[3.2,11,13,Math.PI,'x',1],[-3.2,11,29,0,'x',-1],[0,14,21,-Math.PI/2,'z',1],[0,7.6,42,Math.PI/2,'z',-1]]){
  const p={x,z,y:stairLevel(x,z,y*rise),yaw};assert.ok(p.y>0);
  travel(p,1,0,8,clear);assert.ok((axis==='x'?d*p.x>2.6:d*(p.z-11)>2.5));
 }
 const p={x:0,z:11,y:0,yaw:Math.PI};travel(p,1,0,1.6,clear);
 assert.ok(p.x< -3.19&&p.y===0);
});
test('mesh: every going supports the route; no stringer, rail or elevated return strikes a standing adult',async()=>{
 const {registerHooks}=await import('node:module');
 registerHooks({resolve(id,context,next){return next(id==='three'?new URL('../vendor/three.module.js',import.meta.url).href:id,context)}});
 const T=await import('three'),{stairs}=await import('./stairs.js'),{finish}=await import('./atelier.js');
 const scene=new T.Scene();stairs();finish(scene);
 const m=new T.Matrix4(),point=new T.Vector3(),parts=[];
 for(const mesh of scene.children){
  mesh.geometry.computeBoundingBox();
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,m);assert.ok(m.elements.every(Number.isFinite));
   parts.push({local:mesh.geometry.boundingBox,bounds:mesh.geometry.boundingBox.clone().applyMatrix4(m),inv:m.clone().invert(),name:mesh.name});
  }
 }
 const p={x:0,z:7.61,y:0};
 function check(){
  const {x,y,z}=p;
  const local=parts.filter(({bounds:b})=>x>=b.min.x-.21&&x<=b.max.x+.21&&z>=b.min.z-.21&&z<=b.max.z+.21);
  function at(x,h,z){return local.find(part=>part.local.containsPoint(point.set(x,h,z).applyMatrix4(part.inv)))}
  if(y>.16)assert.ok(at(x,y,z)||at(x,y-.11,z)||at(x,y-.16,z),`missing board at ${x},${y},${z}`);
  for(const [dx,dz] of [[0,0],[.2,0],[-.2,0],[0,.2],[0,-.2]])for(let h=.34;h<1.99;h+=.041){
   assert.ok(!at(x+dx,y+h,z+dz),`obstruction at ${x+dx},${y+h},${z+dz}`);
  }
 }
 for(const [x,z] of path.slice(2,-1)){
  const speed=2,piece=.045;const dist=Math.hypot(x-p.x,z-p.z);p.yaw=Math.atan2(z-p.z,x-p.x);
  for(let d=0;d<dist;d+=piece){travel(p,1,0,Math.min(dist-d,piece)/speed,clear);check()}
  assert.ok(Math.hypot(x-p.x,z-p.z)<tolerance);
 }
 for(let z=7.5;z<14.6;z+=.07){p.x=0;p.z=z;p.y=0;check()}
});
