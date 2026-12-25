import {test} from 'node:test';
import assert from 'node:assert/strict';
import {second,dimensions} from './extension.js';
import {travel} from './stairway.js';
import {visitBounds} from './visit.js';
import {plan,upstairs,upperFurniture,upperViews,upperPose,upstairsRoom} from './upper-plan.js';
const {end,front,back,north,mid,axis,doors,council,committee}=plan;
const clear=visitBounds([],[]);
test('sheet 10 clear lengths and independent chamber access',()=>{
 for(const [a,b] of [[end*2,dimensions.gallery.eastWest],[back-north,dimensions.gallery.northSouth],[end+council,dimensions.council.eastWest],[end-committee,dimensions.committee.eastWest]])assert.ok(Math.abs(a-b)<1e-8);
 for(const x of doors)assert.ok(upstairs(x,(front+back)/2));
 for(let z=.3;z<5.5;z+=.14)assert.equal(upstairs(3.87,z),false);
 for(const [x,z] of upperFurniture)assert.equal(upstairs(x,z),false);
 for(const key of Object.keys(upperViews)){const p=upperPose(key);assert.ok(upstairs(p.x,p.z),key);assert.equal(p.y,second)}
});
const route=[[0,0],[0,7.61],[3.23,7.61],[3.23,14.1],[-3.23,14.1],[-3.23,7.61],[0,7.61],[0,mid],[-5.27,mid],[-5.27,1.164],[-9.74,1.164],[-9.74,axis],[9.74,axis],[9.74,mid],[9.74,axis],[0,axis],[0,mid]];
test('walk the whole tour via the west lobby door and both gallery doors in both directions',()=>{
 const p={x:0,z:0,y:0};const rooms=new Set();
 for(const [x,z] of [...route,...route.slice().reverse()]){
  p.yaw=Math.atan2(z-p.z,x-p.x);
  travel(p,1,0,Math.hypot(x-p.x,z-p.z)/2,clear,upstairs);
  assert.ok(Math.hypot(x-p.x,z-p.z)<1e-6,JSON.stringify({x,z,p}));
  if(p.y===second&&z<6)rooms.add(upstairsRoom(x,z));
 }
 assert.equal(p.y,0);assert.equal(rooms.size,4);
});
test('actual upper openings allow full standing headroom along the accessible route',async()=>{
 const {registerHooks}=await import('node:module');registerHooks({resolve(id,c,next){return next(id==='three'?new URL('../vendor/three.module.js',import.meta.url).href:id,c)}});
 const T=await import('three'),{finish}=await import('./atelier.js'),{upperRooms}=await import('./upper.js'),{upstairsExhibit}=await import('./upper-furniture.js');
 const context={createLinearGradient:()=>({addColorStop(){}}),fillRect(){},beginPath(){},arc(){},fill(){}};
 globalThis.document={createElement:()=>({getContext:()=>context})};const scene=new T.Scene();upperRooms(scene);upstairsExhibit();finish(scene);delete globalThis.document;scene.updateMatrixWorld();
 const ray=new T.Raycaster(),a=new T.Vector3(),b=new T.Vector3();
 for(let i=7;i<route.length;i++)for(const height of [.32,1.65,2.04]){
  const [x,z]=route[i-1],[u,v]=route[i];a.set(x,second+height,z);b.set(u,second+height,v);ray.far=a.distanceTo(b);ray.set(a,b.sub(a).normalize());
  const hit=ray.intersectObjects(scene.children)[0];assert.ok(!hit,`leg ${i} at ${height} blocked by ${hit?.object.name} at ${hit?.point.toArray()}`);
 }
});
