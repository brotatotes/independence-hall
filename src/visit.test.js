import {test} from 'node:test';
import assert from 'node:assert/strict';
import {visitBounds} from './visit.js';
import {move} from './walk.js';
import {court as c,second,dimensions as d} from './extension.js';
const clear=visitBounds([],[]);
test('PA-1430 floor datums and principal spans',()=>{
 assert.ok(Math.abs(second-6.45795)<1e-6);
 assert.ok(Math.abs(c.depth-12.2936)<1e-6);
 assert.ok(Math.abs(d.gallery.eastWest-30.7086)<1e-6);
});
test('each west arch admits a round trip; intervening columns do not',()=>{
 for(const z of [-3.02,0,3.02,-1.51,1.51,-4.53,4.53]){
  const p={x:0,z,yaw:Math.PI};move(p,1,0,3,clear);
  if(Math.abs(z)%3.02===0){assert.ok(Math.abs(p.x+6)<.001);move(p,-1,0,3,clear);assert.ok(Math.abs(p.x)<.001)}
  else assert.ok(p.x>-3);
 }
});
test('off-centre court gates lead to bench; central bar and boxes stop travel',()=>{
 for(const z of [0,-c.gate,c.gate,-4,4]){
  const p={x:c.east-2,z,yaw:Math.PI};move(p,1,0,20,clear);
  const depth=c.east-p.x;
  if(Math.abs(z)===c.gate)assert.ok(depth>10&&depth<c.front);
  else assert.ok(depth<c.bar);
  move(p,-1,0,3,clear);assert.ok(c.east-p.x<c.bar);
 }
});
test('the built arcade clears an adult at each crossing',async()=>{
 const {registerHooks}=await import('node:module');
 registerHooks({resolve(id,context,next){return next(id==='three'?new URL('../vendor/three.module.js',import.meta.url).href:id,context)}});
 const T=await import('three'),{hall}=await import('./architecture.js'),{courtroom}=await import('./court.js'),{finish}=await import('./atelier.js');
 const gradient={addColorStop(){}};
 const context={createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,fillRect(){},beginPath(){},arc(){},fill(){}};
 globalThis.document={createElement:()=>({getContext:()=>context})};
 const scene=new T.Scene();hall(scene,true);courtroom(scene);finish(scene);delete globalThis.document;
 const m=new T.Matrix4(),part=new T.Box3();
 for(const z of [-3.02,0,3.02]){
  const body=new T.Box3(new T.Vector3(-6,.03,z-.23),new T.Vector3(-1,1.95,z+.23));
  for(const mesh of scene.children){
   mesh.geometry.computeBoundingBox();mesh.updateMatrixWorld();
   for(let i=0;i<(mesh.count??1);i++){
    if(mesh.isInstancedMesh)mesh.getMatrixAt(i,m);else m.copy(mesh.matrixWorld);
    part.copy(mesh.geometry.boundingBox).applyMatrix4(m);
    assert.ok(m.elements.every(Number.isFinite));
    assert.ok(!part.intersectsBox(body),`blocked arch ${z} by ${mesh.name} ${i}`);
   }
  }
 }
});
