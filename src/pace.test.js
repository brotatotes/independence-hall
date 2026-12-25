import {test} from 'node:test';
import assert from 'node:assert/strict';
import {move,pose} from './walk.js';
for(const [label,f,r,speed] of [['forward',1,0,2],['reverse',-1,0,2],['diagonal',1,1,2],['partial pad',.4,0,.8]]){
 test(`walk pace: ${label} independent of frame rate`,()=>{
  for(const fps of [3,30,60,120]){
   const p=pose('hall'),{x,z}=p;
   for(let frame=0;frame<fps;frame++)move(p,f,r,1/fps,()=>true);
   assert.ok(Math.abs(Math.hypot(p.x-x,p.z-z)-speed)<1e-8);
  }
 });
}
test('slow frames cannot skip a narrow obstacle',()=>{
 const p=pose('hall'),limit=p.x+.38;
 move(p,1,0,.4,x=>x<limit||x>limit+.04);
 assert.ok(p.x<limit&&p.x>=limit-.036);
});
