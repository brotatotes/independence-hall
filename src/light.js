import * as T from 'three';
// Bin solid woodwork at five centimetres. A mip pyramid gives several
// neighbourhood sizes for soft ambient contact, without screen-space halos.
const nx=656, ny=240, nz=448, cells=20;
let volume;
const mat=new T.Matrix4(),inv=new T.Matrix4(),half=new T.Vector3(.5,.5,.5);
const bounds=new T.Box3(),low=new T.Vector3(),high=new T.Vector3();
function fill(m,round){
 volume??=new Uint8Array(nx*ny*nz);
 mat.copy(m);if(round)mat.scale(new T.Vector3(2,1,2));
 bounds.min.copy(half).negate();bounds.max.copy(half);bounds.applyMatrix4(mat);
 low.copy(bounds.min).multiplyScalar(cells).floor();high.copy(bounds.max).multiplyScalar(cells).ceil();
 const a=inv.copy(mat).invert().elements;
 for(let k=Math.max(-128,low.z);k<Math.min(nz-128,high.z);k++)for(let j=Math.max(0,low.y);j<Math.min(ny,high.y);j++){
  const z=(k+.5)/cells,y=(j+.5)/cells,start=((k+128)*ny+j)*nx+328;
  const u=a[4]*y+a[8]*z+a[12],v=a[5]*y+a[9]*z+a[13],w=a[6]*y+a[10]*z+a[14];
  for(let i=Math.max(-328,low.x);i<Math.min(328,high.x);i++){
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
// Generate exactly the four scales we sample. At each step the three
// dimensions are even, so an eight-voxel mean gives the same box filter
// without asking the driver to generate a deep 3-D mip chain at startup.
function reduceGrid(data,w,h,d){
 const out=new Uint8Array(data.length/8),stride=w*h;
 let i=0;
 for(let k=0;k<d;k+=2)for(let j=0;j<h;j+=2)for(let x=0;x<w;x+=2){
  const a=k*stride+j*w+x,b=a+stride;
  out[i++]=(data[a]+data[a+1]+data[a+w]+data[a+w+1]+data[b]+data[b+1]+data[b+w]+data[b+w+1]+4)>>3;
 }
 return out;
}
export function joinery(){
 const contacts=[];
 for(let scale=1;scale<=8;scale*=2){
  const w=nx/scale,h=ny/scale,d=nz/scale;
  volume=reduceGrid(volume,w,h,d);
  const map=new T.Data3DTexture(volume,w/2,h/2,d/2);
  map.format=T.RedFormat;map.type=T.UnsignedByteType;
  map.magFilter=map.minFilter=T.LinearFilter;map.generateMipmaps=false;map.needsUpdate=true;
  contacts.push(map);
 }
 volume=null;
 const texels=new Uint8Array(256*256);let seed=37;
 for(let i=0;i<texels.length;i++){
  seed=seed*16807%2147483647;texels[i]=Math.floor(256*seed/2147483647);
 }
 const grain=new T.DataTexture(texels,256,256,T.RedFormat);
 grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.magFilter=T.LinearFilter;grain.minFilter=T.LinearMipmapLinearFilter;grain.generateMipmaps=true;grain.needsUpdate=true;
 const mat=new T.MeshLambertMaterial();
 mat.onBeforeCompile=s=>{
  contacts.forEach((value,i)=>s.uniforms[`solid${i}`]={value});
  s.uniforms.grain={value:grain};
  const vars='varying vec3 localPoint; varying vec3 face;\n';
  s.vertexShader=vars+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   localPoint=(instanceMatrix*vec4(transformed,1.)).xyz;
   face=normalize(mat3(instanceMatrix)* (normal / vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz))));`);
  s.fragmentShader=vars+`uniform highp sampler3D solid0,solid1,solid2,solid3;uniform sampler2D grain;
  vec3 gridUV(vec3 p){return (p+vec3(16.4,0.,6.4))/vec3(32.8,12.,22.4);}
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
  vec3 p=localPoint,n=normalize(face);
  float occ=.57*texture(solid0,gridUV(p+n*.062)).r+.56*texture(solid1,gridUV(p+n*.127)).r+.61*texture(solid2,gridUV(p+n*.253)).r+.62*texture(solid3,gridUV(p+n*.49)).r;
  float foot=smoothstep(0.,.4,p.y);
  float dim=1.-.46*smoothstep(4.4,6.1,abs(p.z))*(1.-smoothstep(6.1,7.5,p.z))*(1.-smoothstep(3.,4.,abs(p.x)))*(1.-smoothstep(6.,6.5,p.y));
  vec2 wood=vec2(p.x+p.z*.872,p.y+.169*p.z+.063*p.x);
  float fibres=texture2D(grain,wood*vec2(.475,.046)).r-.5;
  float surface=texture2D(grain,wood*.75).r-.5;
  float patina=texture2D(grain,wood*.037).r-.5;
  // Soft reflected light across the west bench and in the deep jambs.
  // Confine it to the court instead of adding global point lights.
  if(p.x< -3.56 && p.y<6.1 && p.z<6.2){
   vec3 delta=vec3(-11.6,3.8,smoothstep(-.95,.95,p.z)*7.3-3.65)-p;
   float bounce=max(0.,dot(n,delta/max(.1,length(delta))))*min(1.,7./(.4+dot(delta,delta)));
   vec3 tint=mix(vec3(.57,.73,.97),vec3(1.,.79,.53),smoothstep(-2.,2.,p.z));
   outgoingLight*=1.+tint*(.11+.84*bounce)*smoothstep(3.56,6.,-p.x);
  }
  if(p.y>=6.44 && p.z<6.12){
   float south=step(-.31,p.z);
   vec3 d=vec3(3.43*floor(p.x/3.43+.5),9.22,mix(-6.22,5.86,south))-p;
   float bounce=max(0.,dot(n,normalize(d)))*min(1.,9./(.42+dot(d,d)));
   outgoingLight*=1.08+mix(vec3(.77,.98,1.32),vec3(1.42,1.22,.87),south)*bounce;
  }
  if(p.z>6.4){
   // Light across the high central well, cool from the side sashes,
   // warm at the south landing. Keep the room below the return in shade.
   vec3 d=vec3(0.,6.85,14.91)-p;
   vec3 e=vec3(mix(-4.,4.,smoothstep(-1.,1.,p.x)),mix(mix(2.58,4.72,smoothstep(-1.,1.,p.x)),8.7,smoothstep(4.75,6.7,p.y)),10.96)-p;
   float a=max(0.,dot(n,normalize(d)))*min(1.,15./(.2+dot(d,d)));
   float b=max(0.,dot(n,normalize(e)))*min(1.,8./(.2+dot(e,e)));
   outgoingLight*=mix(vec3(.71),vec3(1.08),smoothstep(1.,4.,p.y))+vec3(1.24,.99,.68)*a+vec3(.75,.89,1.13)*b;
  }
  outgoingLight*=1.+.089*fibres+.134*surface+.055*patina;
  outgoingLight*=max(.27,1.03-.66*occ)*mix(.51,1.,foot)*dim;
  #include <opaque_fragment>`);
 };
 return mat;
}
