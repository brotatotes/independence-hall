import {plan} from './upper-plan.js';
import {H,W,L,portal} from './survey.js';
import * as T from 'three';
// On slow GPUs, preserve the path, walls and furniture while walking.
// Use the same instance matrices with coarser curves and vertex lighting.
// The full grain and volumetric contacts return as soon as motion stops.
export function motionLevel(scene){
 const elements=[],material=new T.ShaderMaterial({
  vertexShader:`varying vec3 shade;
   void main(){
    vec3 a=instanceMatrix[0].xyz,b=instanceMatrix[1].xyz,c=instanceMatrix[2].xyz;
    vec3 n=normalize(mat3(instanceMatrix)*(normal/vec3(dot(a,a),dot(b,b),dot(c,c))));
    vec4 p=instanceMatrix*vec4(position,1.);
    vec3 light=vec3(.45,.38,.32)+vec3(-.049,.039,.13)*n.y;
    light+=vec3(.38,.34,.29)*max(0.,dot(n,normalize(vec3(-4,7,5))));
    vec3 d=vec3(-1.25,3.2,-2.)-p.xyz;
    light+=vec3(.76,.88,1.)*min(.94,12./max(.1,dot(d,d)))*max(0.,dot(normalize(d),n));
    light+=.24*smoothstep(3.4,5.6,p.x);
    shade=instanceColor*light*mix(.64,1.,smoothstep(0.,.45,p.y));
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`varying vec3 shade;void main(){gl_FragColor=vec4(shade,1.);
   #include <colorspace_fragment>
  }`
 });
 for(const mesh of [...scene.children]){
  if(!mesh.isInstancedMesh)continue;
  const k=mesh.name;
  let g=mesh.geometry;
  if(k==='ovoid')g=new T.OctahedronGeometry(1);
  if(k.startsWith('lathe'))g=new T.CylinderGeometry(parseFloat(k.slice(5)),1,1,6);
  if(k.startsWith('bead'))g=new T.TorusGeometry(1,parseFloat(k.slice(4)),3,10,k.endsWith('true')?Math.PI:Math.PI*2);
  if(k==='fluted')g=new T.CylinderGeometry(.92,1,1,16).translate(0,.5,0);
  // Compact the full-quality and moving batches independently from
  // immutable source transforms. Always cull against full-size bounds;
  // coarse curved meshes can be inset relative to the real profile.
  const low=new T.InstancedMesh(g,material,mesh.count),matrix=new T.Matrix4();
  low.instanceColor=mesh.instanceColor.clone().setUsage(T.DynamicDrawUsage);
  low.instanceMatrix.setUsage(T.DynamicDrawUsage);low.visible=false;
  low.frustumCulled=false;scene.add(low);
  mesh.geometry.computeBoundingBox();const bounds=[];
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix);bounds.push(mesh.geometry.boundingBox.clone().applyMatrix4(matrix));
  }
  mesh.frustumCulled=false;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.instanceColor.setUsage(T.DynamicDrawUsage);
  elements.push({mesh,low,bounds,matrices:mesh.instanceMatrix.array.slice(),colors:mesh.instanceColor.array.slice()});
 }
 const surfaces=scene.children.filter(m=>m.isMesh&&!m.isInstancedMesh).map(m=>[m,new T.Box3().setFromObject(m)]);
 const clip=new T.Matrix4(),frustum=new T.Frustum();
 return (quick,camera)=>{
  camera.updateMatrixWorld();frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  for(const [m,b] of surfaces)m.visible=!behindWall(b,camera.position);
  for(const {mesh,low,bounds,matrices,colors} of elements){
   mesh.visible=low.visible=false;
   const target=quick?low:mesh,M=target.instanceMatrix.array,C=target.instanceColor.array;
   let n=0;
   for(let i=0;i<bounds.length;i++){
    const b=bounds[i];if(!frustum.intersectsBox(b)||behindWall(b,camera.position))continue;
    for(let k=0;k<16;k++)M[n*16+k]=matrices[i*16+k];
    for(let k=0;k<3;k++)C[n*3+k]=colors[i*3+k];
    n++;
   }
   target.count=n;target.visible=n>0;
   // Three otherwise uploads the full building-wide storage, even when
   // only a few rows made it into this frame. The visible rows are dense.
   if(n)for(const attribute of [target.instanceMatrix,target.instanceColor]){
    attribute.clearUpdateRanges();
    attribute.addUpdateRange(0,n*attribute.itemSize);
    attribute.needsUpdate=true;
   }
  }
 };
}
// A part entirely across the wall can only be seen through the opening.
// Test its bounding box against the fan of rays from the eye to the jambs.
function behindWall({min,max},eye){
 // The recessed south glazing extends 62 cm past the finish face.
 // Cut at the tower end of the 68 cm passage, beyond those sashes.
 const plane=L+.66,dz=plane-eye.z;
 // Main block floors have no open well. A ray between them can only
 // cross the slab outside the main block, in the tower.
 if(eye.z<=L&&max.z<=plane){
  if(eye.y<6&&min.y>=6.4||eye.y>6.45&&max.y<=6.1)return true;
 }
 // Look through the three openings in the gallery partition. Use
 // conservative box projections at both faces so even very oblique
 // glimpses of trim through one doorway are retained. Side partitions
 // stop at the gallery: never apply them to rays from the gallery.
 if(eye.y>6.45&&min.y>6.4&&eye.z<=L&&max.z<=plane){
  if(blocked(eye.x,eye.z,min.x,max.x,min.z,max.z,plan.front,galleryDoors)||
     blocked(eye.x,eye.z,min.x,max.x,min.z,max.z,plan.back,galleryDoors))return true;
  if(eye.z>plan.front&&min.z>plan.front){
   if(eye.x<plan.committee-.2?min.x>plan.committee-.2:max.x<plan.committee-.2)return true;
   if(blocked(eye.z,eye.x,min.z,max.z,min.x,max.x,plan.council,councilDoor))return true;
  }
 }
 // Only the two north arches connect the tower to the main block.
 if(Math.abs(dz)>.01&&(dz>0?min.z>plane:max.z<plane)){
  const a=(min.z-eye.z)/dz,b=(max.z-eye.z)/dz;
  const left=-1.05-eye.x,right=1.05-eye.x;
  if(max.x<eye.x+Math.min(left*a,left*b)||min.x>eye.x+Math.max(right*a,right*b))return true;
  if(eye.z<plane){
   if(eye.y<6&&min.y>eye.y+(4.71-eye.y)*Math.max(a,b))return true;
   if(eye.y>6.45&&max.y<eye.y+(6.44-eye.y)*Math.max(a,b))return true;
  }
 }
 // The east portal wall stops at the hall ceiling and south end.
 if(eye.y>=6||max.y>=6||eye.z>L||max.z>L)return false;
 const middle=(H+W)/2,dx=middle-eye.x;
 if(Math.abs(dx)<.01||(dx>0?min.x<=middle:max.x>=middle))return false;
 const a=(min.x-eye.x)/dx,b=(max.x-eye.x)/dx,r=portal.width/2+.01;
 const left=-r-eye.z,right=r-eye.z;
 return max.z<eye.z+Math.min(left*a,left*b)||min.z>eye.z+Math.max(right*a,right*b)||
   min.y>eye.y+(portal.height+.01-eye.y)*Math.max(a,b);
}

const galleryDoors=plan.doors.map(x=>[x,x===0?.88:.66]),councilDoor=[[plan.mid,.66]];
function blocked(u,v,left,right,near,far,wall,openings){
 const d=wall-v;
 if(Math.abs(d)<.01||(d>0?near<=wall:far>=wall))return false;
 const a=(near-v)/d,b=(far-v)/d;
 for(const [x,r] of openings){
  const lo=x-r-u,hi=x+r-u;
  if(right>=u+Math.min(lo*a,lo*b)&&left<=u+Math.max(hi*a,hi*b))return false;
 }
 return true;
}
