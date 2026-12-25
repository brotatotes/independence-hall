import {test} from 'node:test';
import assert from 'node:assert/strict';
import {hall,assembly,inch} from './survey.js';
test('printed spans in sheet 9, with the front on the north',()=>{
 assert.deepEqual([hall.eastWest,hall.northSouth,assembly.eastWest,assembly.northSouth].map(x=>Math.round(x/inch)),[239,473,484,462]);
 assert.ok(Math.abs(hall.eastWest - 6.0706)<1e-8);
 assert.ok(Math.abs(assembly.eastWest - 12.2936)<1e-8);
});
