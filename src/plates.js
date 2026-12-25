// Level lens and a shifted principal point. Distances in metres, intrinsics
// in pixels of each uncropped Library of Congress plate. +z faces south.
export const plates={
 hall:{width:464,height:640,x:-2.36,y:1.64,z:0,yaw:0,f:498,cx:235,cy:372},
 tower:{width:640,height:466,x:0,y:8.83,z:7.62,yaw:Math.PI/2,f:437,cx:323,cy:57},
 assembly:{width:1024,height:741,x:8.12,y:1.59,z:4.02,yaw:-Math.PI/2,f:879,cx:373,cy:507}
};
export function frame(camera,plate){
 const {width,height,x,y,z,yaw,f,cx,cy}=plate;
 camera.position.set(x,y,z);camera.rotation.set(0,-Math.PI/2-yaw,0,'YXZ');
 camera.aspect=width/height;camera.fov=360/Math.PI*Math.atan(height/(2*f));
 camera.setViewOffset(width,height,width/2-cx,height/2-cy,width,height);
}
