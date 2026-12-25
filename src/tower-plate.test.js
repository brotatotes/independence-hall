import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Vector3} from '../vendor/three.module.js';
import {plates,frame} from './plates.js';
import {tower} from './stairway.js';
import {second} from './extension.js';

test('HABS 90: south wall, recessed sash and nearer rail at half rise',()=>{
 const lens=new PerspectiveCamera(),p=plates.tower;
 frame(lens,p);lens.updateMatrixWorld();
 function check(x,y,z,u,v,du,dv){
  const q=new Vector3(x,y,z).project(lens);
  const a=(1+q.x)*p.width/2,b=(1-q.y)*p.height/2;
  assert.ok(Math.abs(a-u)<=du&&Math.abs(b-v)<=dv,`${a}, ${b} vs scan ${u}, ${v}`);
 }
 // Landmarks on unmodified 139577pr. Allow for skew across the pilasters.
 check(0,4.345,tower.south+.683,323,288,3,8);
 check(0,7.861+.865,tower.south+.739,322,73,4,12);
 for(const s of [-1,1]){
  check(-s*3.956,second/2,tower.south-.12,s<0?104:549,386,13,8);
  check(-s*tower.inner,second/2+.974,tower.far,s<0?145:505,411,8,7);
 }
});
