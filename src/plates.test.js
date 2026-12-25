import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Vector3} from '../vendor/three.module.js';
import {plates,frame} from './plates.js';
import {H,S,chamber as c,arcade} from './survey.js';
// Landmarks read in the original full-frame scans, not from the renders.
function project(key){
 const plate=plates[key],camera=new PerspectiveCamera();
 frame(camera,plate);camera.updateMatrixWorld();
 return (x,y,z)=>{const q=new Vector3(x,y,z).project(camera);return [(1+q.x)*plate.width/2,(1-q.y)*plate.height/2]};
}
function near(a,b,limit){assert.ok(Math.abs(a-b)<=limit,`${a.toFixed(1)} vs ${b} ±${limit}`)}
test('HABS 40: shaft axes, spring and threshold',()=>{
 const xy=project('hall');
 near(xy(H-.145,2,-1.51)[0],90,6);near(xy(H-.145,2,1.51)[0],379,6);
 near(xy(H-.16,arcade.spring,1.03)[1],178,8);near(xy(H,0,0)[1],521,7);
});
test('HABS 75: three window axes, heads, sills and vanishing rail',()=>{
 const xy=project('assembly');
 for(const [i,x] of c.sash.entries()){
  const [u,v]=xy(x,c.head,-S-.43);near(u,[258,556,855][i],5);near(v,305,6);near(xy(x,c.sill,-S-.43)[1],533,6);
 }
 const [x0,y0]=xy(c.bar,c.rail,-S),[x1,y1]=xy(c.bar,c.rail,0);
 near((y1-y0)/(x1-x0),-.51,.06);
});
