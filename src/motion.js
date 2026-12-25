import {H,W,portal} from './survey.js';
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
  // The static batches span both rooms. On limited GPUs compact each
  // moving batch to the visible instances, without touching the originals.
  const low=new T.InstancedMesh(g,material,mesh.count),matrix=new T.Matrix4();
  low.instanceColor=mesh.instanceColor.clone().setUsage(T.DynamicDrawUsage);
  low.instanceMatrix.setUsage(T.DynamicDrawUsage);low.visible=false;
  low.frustumCulled=false;scene.add(low);
  g.computeBoundingBox();const bounds=[];
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix);bounds.push(g.boundingBox.clone().applyMatrix4(matrix));
  }
  elements.push({mesh,low,bounds});
 }
 const clip=new T.Matrix4(),frustum=new T.Frustum(),m=new T.Matrix4(),color=new T.Color();
 return (quick,camera)=>{
  if(quick){camera.updateMatrixWorld();frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))}
  for(const {mesh,low,bounds} of elements){
   mesh.visible=!quick;low.visible=quick;
   if(!quick)continue;
   let n=0;
   for(let i=0;i<bounds.length;i++){
    const b=bounds[i];if(!frustum.intersectsBox(b)||behindWall(b,camera.position))continue;
    mesh.getMatrixAt(i,m);mesh.getColorAt(i,color);low.setMatrixAt(n,m);low.setColorAt(n++,color);
   }
   low.count=n;low.visible=n>0;
   if(n){low.instanceMatrix.needsUpdate=true;low.instanceColor.needsUpdate=true}
  }
 };
}
// A part entirely across the wall can only be seen through the opening.
// Test its bounding box against the fan of rays from the eye to the jambs.
function behindWall({min,max},eye){
 const middle=(H+W)/2,dx=middle-eye.x;
 if(Math.abs(dx)<.01||(dx>0?min.x<=middle:max.x>=middle))return false;
 const a=(min.x-eye.x)/dx,b=(max.x-eye.x)/dx,r=portal.width/2+.01;
 const left=-r-eye.z,right=r-eye.z;
 return max.z<eye.z+Math.min(left*a,left*b)||min.z>eye.z+Math.max(right*a,right*b)||
   min.y>eye.y+(portal.height+.01-eye.y)*Math.max(a,b);
}
