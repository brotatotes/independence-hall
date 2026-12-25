import {test} from 'node:test';
import assert from 'node:assert/strict';
import {travel,tower} from './stairway.js';
const {inner,near,far}=tower;
test('on the brick floor, the body clears the projecting guard-room trim and closed closet',()=>{
 for(let x=-3.7;x<=-inner+.4;x+=.03){
  const p={x,z:near+1,yaw:Math.PI/2,y:0};travel(p,1,0,4,()=>false);
  assert.ok(p.z<=far-.4&&p.z>far-.46&&p.y===0);
 }
 for(let z=near+1;z<far+1.37;z+=.035){
  for(const sign of [1,-1]){
   const p={x:0,z,yaw:0,y:0};travel(p,sign,0,3,()=>false);
   assert.ok(p.y===0);
   if(sign>0||z>far-.4)assert.ok(sign*p.x<=inner-.4);
   else if(z<far-.45)assert.ok(p.x< -3.7);
  }
 }
});
