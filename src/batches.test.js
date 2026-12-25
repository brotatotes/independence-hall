import {registerHooks} from 'node:module';
import {test} from 'node:test';
import assert from 'node:assert/strict';
registerHooks({resolve(id,c,next){return next(id==='three'?new URL('../vendor/three.module.js',import.meta.url).href:id,c)}});
const T=await import('three'),{motionLevel}=await import('./motion.js');
test('only upload visible rows; restore matrices and colors when turning back',()=>{
 const scene=new T.Scene(),mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),3);
 for(let i=0;i<3;i++){
  mesh.setMatrixAt(i,new T.Matrix4().makeTranslation(i===0?-1:1,1.6,i===0?1:-1));
  mesh.setColorAt(i,new T.Color().setRGB(i/4,.5,1));
 }
 scene.add(mesh);const cull=motionLevel(scene),camera=new T.PerspectiveCamera(65,1,.035,45);
 camera.position.set(0,1.6,0);
 for(const quick of [false,true,true,false])for(const dir of [1,-1,1]){
  camera.lookAt(dir,1.6,-dir);cull(quick,camera);
  const visible=scene.children.filter(m=>m.visible);assert.equal(visible.length,1);
  const target=visible[0];assert.equal(target.count,dir>0?2:1);
  for(const a of [target.instanceMatrix,target.instanceColor])assert.deepEqual(a.updateRanges,[{start:0,count:a.itemSize*target.count}]);
  for(let i=0;i<target.count;i++){
   assert.equal(target.instanceMatrix.array[i*16+12],dir);
   assert.equal(target.instanceColor.array[i*3],dir>0?(i+1)/4:0);
  }
 }
});
