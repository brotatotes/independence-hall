import {test} from 'node:test';
import assert from 'node:assert/strict';
import {second} from './extension.js';
import {upstairs,plan} from './upper-plan.js';
import {travel} from './stairway.js';
import {L} from './survey.js';

test('the secondary stair rope and closed door stay beyond the walking body',()=>{
 for(let z=plan.front+.385;z<L-.37;z+=.033){
  const p={x:0,z,y:second,yaw:0};
  travel(p,1,0,2,()=>false,upstairs);
  assert.ok(p.x+.22<1.982-.293-.023,`exhibit edge at ${z}`);
  if(z<L-.8)assert.ok(p.x>1.40);
  assert.equal(p.y,second);
 }
});
