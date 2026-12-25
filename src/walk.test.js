import {registerHooks} from 'node:module';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pose,poses,boundaries,move} from './walk.js';
import {E,chamber as c} from './survey.js';
registerHooks({resolve(specifier,context,next){return next(specifier==='three'?new URL('../vendor/three.module.js',import.meta.url).href:specifier,context)}});
const {furnish,tables,seats}=await import('./furnishings.js');furnish();const clear=boundaries(tables,seats);
test('all guide poses clear the room and objects',()=>{
 for(const [name,[x,z]] of Object.entries(poses))assert.ok(clear(x,z),name);
 for(const {x,z} of [...seats,...tables])assert.ok(!clear(x,z));
});
test('walk east through both openings and back without tunnelling',()=>{
 const p=pose('hall');move(p,1,0,20,clear);assert.ok(Math.abs(E-c.daisDepth-p.x-.22)<.04);
 move(p,-1,0,20,clear);assert.ok(p.x< -2&&p.x> -2.7);
});
test('off-axis wall, rail and desk block direct travel',()=>{
 const p=pose('hall');p.z=2;move(p,1,0,8,clear);assert.ok(p.x>2&&p.x<3);
 p.x=5;move(p,1,0,8,clear);assert.ok(p.x>6&&p.x<c.bar);
 p.x=8.2;p.z=0;move(p,0,1,4,clear);assert.ok(p.z>.6&&p.z<1.12);
});
