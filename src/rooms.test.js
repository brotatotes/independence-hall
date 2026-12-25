import {registerHooks} from 'node:module';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {W,E,chamber,portal} from './survey.js';
// Resolve the very same ES module as the browser import map. This checks
// geometry only: sky and boundary-screen painting require the browser tests.
registerHooks({resolve(specifier,context,next){
 return next(specifier==='three'?new URL('../vendor/three.module.js',import.meta.url).href:specifier,context);
}});
const T=await import('three');
const {hall,assembly}=await import('./architecture.js');
const {finish}=await import('./atelier.js');
const {furnish,seats,tables}=await import('./furnishings.js');
test('assembled mesh: measured threshold, open gate and standing-height aisle',()=>{
 const gradient={addColorStop(){}};
 const ctx={createRadialGradient:()=>gradient,createLinearGradient:()=>gradient,fillRect(){},beginPath(){},arc(){},fill(){}};
 globalThis.document={createElement:()=>({getContext:()=>ctx})};
 const scene=new T.Scene();hall(scene);assembly(scene);furnish();finish(scene);
 delete globalThis.document;
 const passage=new T.Box3(new T.Vector3(-2.07,.04,-.374),new T.Vector3(E-chamber.daisDepth-.04,1.91,.374));
 const mat=new T.Matrix4(),world=new T.Box3();let pieces=0,triangles=0;
 for(const mesh of scene.children){
  if(!mesh.isInstancedMesh)continue;
  mesh.geometry.computeBoundingBox();
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,mat);assert.ok(mat.elements.every(Number.isFinite));
   world.copy(mesh.geometry.boundingBox).applyMatrix4(mat);
   assert.ok(!world.intersectsBox(passage),`${mesh.name} ${i} blocks the central aisle: ${JSON.stringify(world)}`);
   pieces++;
  }
  triangles+=mesh.count*(mesh.geometry.index?.count??mesh.geometry.attributes.position.count)/3;
 }
 assert.ok(bridgeOrdered());
 assert.equal(tables.length,12);assert.equal(seats.length,30);
 console.log(`${pieces} instanced parts, ${triangles} triangles; 0.748 m clear centred corridor to platform.`);
});
function bridgeOrdered(){return portal.height>1.91&&W<chamber.bar&&chamber.bar<E-chamber.daisDepth}
