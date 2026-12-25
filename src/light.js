import * as T from 'three';
// Bin solid woodwork at five centimetres. A mip pyramid gives several
// neighbourhood sizes for soft ambient contact, without screen-space halos.
const nx=400, ny=128, nz=256, cells=20, volume=new Uint8Array(nx*ny*nz);
const mat=new T.Matrix4(),inv=new T.Matrix4(),half=new T.Vector3(.5,.5,.5);
const bounds=new T.Box3(),low=new T.Vector3(),high=new T.Vector3();
function fill(m,round){
 mat.copy(m);if(round)mat.scale(new T.Vector3(2,1,2));
 bounds.min.copy(half).negate();bounds.max.copy(half);bounds.applyMatrix4(mat);
 low.copy(bounds.min).multiplyScalar(cells).floor();high.copy(bounds.max).multiplyScalar(cells).ceil();
 const a=inv.copy(mat).invert().elements;
 for(let k=Math.max(-128,low.z);k<Math.min(128,high.z);k++)for(let j=Math.max(0,low.y);j<Math.min(128,high.y);j++){
  const z=(k+.5)/cells,y=(j+.5)/cells,start=((k+128)*ny+j)*nx+72;
  const u=a[4]*y+a[8]*z+a[12],v=a[5]*y+a[9]*z+a[13],w=a[6]*y+a[10]*z+a[14];
  for(let i=Math.max(-72,low.x);i<Math.min(328,high.x);i++){
   const x=(i+.5)/cells,X=u+a[0]*x,Y=v+a[1]*x,Z=w+a[2]*x;
   if(Math.abs(Y)<=.5&&(round?X*X+Z*Z<=.25:Math.max(Math.abs(X),Math.abs(Z))<=.5))volume[start+i]=255;
  }
 }
}
export function occupy(key,m){
 if(key==='block')fill(m,false);
 if(key==='fluted')fill(m.clone().multiply(new T.Matrix4().makeTranslation(0,.5,0)),true);
 if(key.startsWith('lathe'))fill(m,true);
}
export function joinery(){
 // The shader starts one level down. Box-filter the first level on the CPU
 // rather than uploading the unused 13 MB grid and asking GL to downsample.
 const samples=new Uint8Array(volume.length/8),stride=nx*ny;
 let i=0;
 for(let k=0;k<nz;k+=2)for(let j=0;j<ny;j+=2)for(let x=0;x<nx;x+=2){
  const a=k*stride+j*nx+x,b=a+stride;
  samples[i++]=(volume[a]+volume[a+1]+volume[a+nx]+volume[a+nx+1]+volume[b]+volume[b+1]+volume[b+nx]+volume[b+nx+1]+4)>>3;
 }
 const map=new T.Data3DTexture(samples,nx/2,ny/2,nz/2);map.format=T.RedFormat;map.type=T.UnsignedByteType;
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipMapNearestFilter;map.generateMipmaps=true;map.needsUpdate=true;
 const texels=new Uint8Array(256*256);let seed=37;
 for(let i=0;i<texels.length;i++){
  seed=seed*16807%2147483647;texels[i]=Math.floor(256*seed/2147483647);
 }
 const grain=new T.DataTexture(texels,256,256,T.RedFormat);
 grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.magFilter=T.LinearFilter;grain.minFilter=T.LinearMipmapLinearFilter;grain.generateMipmaps=true;grain.needsUpdate=true;
 const mat=new T.MeshLambertMaterial();
 mat.onBeforeCompile=s=>{
  s.uniforms.solid={value:map};s.uniforms.grain={value:grain};
  const vars='varying vec3 localPoint; varying vec3 face;\n';
  s.vertexShader=vars+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   localPoint=(instanceMatrix*vec4(transformed,1.)).xyz;
   face=normalize(mat3(instanceMatrix)* (normal / vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz))));`);
  s.fragmentShader=vars+`uniform highp sampler3D solid;uniform sampler2D grain;
  float nearby(vec3 p,float l){return textureLod(solid,(p+vec3(3.6,0.,6.4))/vec3(20.,6.4,12.8),l-1.).r;}
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
  vec3 p=localPoint,n=normalize(face);
  float occ=.57*nearby(p+n*.062,1.)+.56*nearby(p+n*.127,2.)+.61*nearby(p+n*.253,3.)+.62*nearby(p+n*.49,4.);
  float foot=smoothstep(0.,.4,p.y);
  float dim=1.-.46*smoothstep(4.4,6.1,abs(p.z))*(1.-smoothstep(3.,4.,p.x));
  vec2 wood=vec2(p.x+p.z*.872,p.y+.169*p.z+.063*p.x);
  float fibres=texture2D(grain,wood*vec2(.475,.046)).r-.5;
  float surface=texture2D(grain,wood*.75).r-.5;
  float patina=texture2D(grain,wood*.037).r-.5;
  outgoingLight*=1.+.089*fibres+.134*surface+.055*patina;
  outgoingLight*=max(.27,1.03-.66*occ)*mix(.51,1.,foot)*dim;
  #include <opaque_fragment>`);
 };
 return mat;
}
