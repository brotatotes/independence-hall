import {test} from 'node:test';
import assert from 'node:assert/strict';
import {second} from './extension.js';
import {upstairs,ovalZ,plan} from './upper-plan.js';
import {travel} from './stairway.js';

test('clearance for walking around the Council chairs from both sides',()=>{
 for(const x of [-10.05,-9.8545,-9.74,-9.43])for(const z of [.93,1.164,1.2486,1.38,5.02]){
  const p={x,z,yaw:-1.57,y:second};
  for(let i=0;i<8;i++)travel(p,0,1,.28,()=>false,upstairs);
  assert.ok(p.x>x+4.47,JSON.stringify(p));
  assert.equal(p.y,second);
  assert.equal(upstairs(x,ovalZ),false);
 }
 assert.equal(upstairs(plan.doors[0]+.58,plan.front+.46),false);
});
