import {occupy,joinery} from './light.js';
import * as T from 'three';
// Wall-local coordinates: u to the visitor's right, y up, relief towards visitor.
export const east=-Math.PI/2, west=-east, south=Math.PI;
export const paint=0xb6b4a4, mid=0xaaa797, shadow=0x777469, edge=0xd9d3be, high=0xe7dec7,
  recess=0x938f80, plaster=0xece1cc, walnut=0x533020, black=0x322824;
const shapes=new Map(), batches=new Map();
let frame=new T.Matrix4();
export function at(x,y,z,a,fn){
 const old=frame;frame=old.clone().multiply(new T.Matrix4().makeRotationY(a).setPosition(x,y,z));fn();frame=old;
}
export function piece(key,make,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 if(!shapes.has(key))shapes.set(key,make());
 if(!batches.has(key))batches.set(key,[]);
 const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).scale(new T.Vector3(w,h,d)).setPosition(x,y,z);
 batches.get(key).push([frame.clone().multiply(m),new T.Color(color)]);
}
export function finish(scene){
 for(const [key,list] of batches)for(const [m] of list)occupy(key,m);
 const mat=joinery();
 for(const [key,list] of batches){const mesh=new T.InstancedMesh(shapes.get(key),mat,list.length);
 list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});mesh.castShadow=mesh.receiveShadow=true;mesh.name=key;scene.add(mesh)}
 batches.clear();
}
export const box=(...args)=>piece('block',()=>new T.BoxGeometry(),...args);
export const ball=(...args)=>piece('ovoid',()=>new T.SphereGeometry(1,9,6),...args);
export const post=(c,x,y,z,r,h,top=1,n=16)=>piece(`lathe${top}/${n}`,()=>new T.CylinderGeometry(top,1,1,n),c,x,y,z,r,h,r);
export function bead(c,x,y,z,r,t=.022,half=false,scale=1){
 piece(`bead${t}/${half}`,()=>new T.TorusGeometry(1,t,5,half?28:36,half?Math.PI:2*Math.PI),c,x,y,z,r,r*scale,r);
}
export function line(c,x,y,u,v,z,w,d=w){box(c,(x+u)/2,(y+v)/2,z,Math.hypot(u-x,v-y),w,d,0,0,Math.atan2(v-y,u-x))}
export function frameBox(c,x,y,z,w,h,b,deep){
 for(const i of [-1,1]){box(c,x+i*(w-b)/2,y,z,b,h,deep);box(c,x,y+i*(h-b)/2,z,w-2*b,b,deep)}
}
export function panel(x,y,z,w,h,c=paint){
 box(shadow,x,y,z+.006,w,h,.018);frameBox(edge,x,y,z+.032,w-.02,h-.02,.028,.047);
 box(mid,x,y,z+.022,w-.09,h-.09,.025);frameBox(recess,x,y,z+.032,w-.107,h-.107,.022,.019);
 box(c,x,y,z+.045,w-.156,h-.156,.034);
}
export function molding(x,y,z,w,items){for(const [h,d,c] of items){box(c,x,y+h/2,z+d/2,w,h,d);y+=h}}
export function crown(w,y){
 // Quarter-round plaster cove above the shelf, mitred at the wall corners.
 piece(`cove${w}`,()=>{
  const pos=[],idx=[];
  for(let i=0;i<=16;i++){
   const t=i*Math.PI/32,d=1.1*(1-Math.cos(t)),h=1.1*Math.sin(t);
   for(const s of [-1,1])pos.push(s*(w/2-d),h,d);
   const p=i*2;if(i)idx.push(p-2,p-1,p,p,p-1,p+1);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;
 },plaster,0,4.9,0,1,1,1);
 molding(0,y,0,w,[[.055,.13,shadow],[.05,.18,edge],[.12,.23,paint],[.046,.28,high],[.14,.3,mid],[.08,.39,edge],[.05,.43,mid],[.07,.48,plaster]]);
 for(let i=-w/2+.15;i<w/2;i+=.195)box(edge,i,y+.31,.332,.118,.134,.15);
}
export function shaft(x,z,bottom,top,r){
 const s=bottom+.32, t=top-.32;
 box(mid,x,bottom+.053,z,r*2.7,.106,r*2.7);
 for(const [y,k,h,c] of [[.12,1.32,.06,edge],[.176,1.22,.07,paint],[.224,1.12,.04,shadow],[.273,1.16,.068,edge],[.319,1.06,.036,high]])post(c,x,bottom+y,z,k*r,h,1,32);
 // Scalloped radial section: each groove has narrow lands and a concave flute.
 piece('fluted',()=>{
  const pos=[],idx=[],n=24*8;
  for(let i=0;i<n;i++){
   const a=i*2*Math.PI/n,k=1-.068*Math.sin(Math.PI*(i%8)/8);
   for(let j=0;j<2;j++)pos.push(Math.cos(a)*k*(1-.08*j),j,Math.sin(a)*k*(1-.08*j));
   const p=i*2,q=(p+2)%(n*2);idx.push(p,p+1,q,q,p+1,q+1);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;
 },paint,x,s,z,r,t-s,r);
 for(const [y,k,h,c] of [[.32,1,.045,mid],[.28,1.04,.035,high],[.2,1.1,.12,paint],[.11,1.26,.06,edge]])post(c,x,top-y,z,k*r,h,1,32);
 for(let j=0;j<20;j++){const a=j*Math.PI/10;ball(edge,x+Math.sin(a)*r*1.09,top-.2,z+Math.cos(a)*r*1.09,.026,.064,.026)}
 box(high,x,top-.042,z,r*2.86,.084,r*2.86);
}
