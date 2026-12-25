// Sheet 29 east elevation. Local x is south, z is projection from the wall.
import {at,box,ball,line,post,bead,panel,frameBox,molding,shaft,paint,mid,edge,shadow,recess,high,black} from './atelier.js';
import {chamber as c} from './survey.js';
const sides=[-1,1];
function hearth(){
 const stone=0xc3bdb1,rim=0xeeeadc,iron=0x302724;
 box(0x484039,0,.017,.446,2.275,.034,.912);
 // Deep dark fire chamber with visible side returns and a segmental arch.
 box(0x201915,0,.48,.017,.97,.94,.034);
 box(0x33251d,0,.045,.29,.91,.028,.51);
 for(const s of sides){
  box(0x523529,s*.432,.392,.209,.076,.776,.41);
  box(0x695047,s*.658,.676,.23,.49,1.352,.46);
  box(stone,s*1.03,.824,.229,.236,1.648,.478);
  box(rim,s*.925,.68,.487,.047,1.36,.04);
  box(0x999187,s*1.145,.818,.446,.034,1.636,.065);
  // Veins in the marble legs.
  for(let i=0;i<5;i++){
   let v=.138+i*.263+.068*Math.sin(i*7.32+s*8);
   for(let j=0;j<6;j++){
    const y=v+.024*Math.sin(j*2.97+i*12.1+s*i*3.62)+.015*Math.sin(i*13.1+s*5.13);line(i%2?0xb6b2ab:0xd1cdc4,s*(.961+.027*j),v,s*(.988+.027*j),y,.469,.004,.003);v=y;
   }
  }
  for(const x of [.32]){
   post(iron,s*x,.27,.64,.018,.444,1,8);ball(iron,s*x,.497,.64,.035,.041,.035);
   post(iron,s*x,.401,.64,.034,.026);box(iron,s*x,.132,.5,.049,.045,.425);
   bead(iron,s*x,.058,.677,.105,.142,true,.94);
  }
 }
 box(0x60483b,0,1.114,.23,.849,.485,.46);
 for(const s of sides)for(let j=0;j<8;j++){
  const t=(j+.5)*.052,lo=.574+.337*Math.sqrt(1-(t/.432)**2);
  box(0x7c4a39,s*t,(lo+.937)/2,.232,.054,.937-lo,.452);
 }
 const bricks=[0x835244,0x9f644d,0x845948,0x986653,0xa06851,0x85503b];
 for(let i=0;i<17;i++){
  const y=.073+i*.078;
  for(let j=-5;j<5;j++){
   const l=Math.max(-.91,j*.238+.119*(i%2)),r=Math.min(.91,(j+1)*.238+.119*(i%2));
   for(const s of sides){const a=Math.max(y<.905?.41:0,s===1?l:-r),b=s===1?r:-l;
    if(b-a>.012)box(bricks[(i*3+j+6)%6],s*(a+b)/2,y,.453,b-a-.007,.071,.031);
   }
  }
 }
 for(let i=-10;i<=10;i++){
  const t=i*.121,x=.432*Math.sin(t),y=.56+.338*Math.cos(t);
  box(i%2?0x724336:0x925c46,x,y,.398,.057,.099,.188,0,0,-t*.858);
 }
 for(const s of sides)for(let j=0;j<9;j++)box(bricks[j%6],s*.42,.075+j*.075,.395,.058,.069,.163);
 box(stone,0,1.492,.237,1.879,.328,.482);
 molding(0,1.603,.008,2.346,[[.038,.494,0x9f9b90],[.04,.522,rim]]);
 for(const s of sides){line(rim,s*.9,1.33,s*.22,1.37,.484,.036,.037);line(0x928b7e,s*.086,1.31,s*.162,1.607,.498,.017,.045)}
 for(let j=-2;j<=2;j++)box(j===0?rim:stone,j*.05,1.466,.499,.051,.311,.072,0,0,-j*.073);
 for(const d of [-.978,0,.978]){panel(d,1.963,.014,d?.352:1.415,.353);panel(d,3.141,.014,d?.317:1.401,1.743)}
}
function vine(x,y,r,s){
 let u=x+s*r,v=y;
 for(let i=1;i<=30;i++){
  const t=i*.31,d=r*(1-i/34),p=x+s*d*Math.cos(t),q=y+d*Math.sin(t);
  line(edge,u,v,p,q,.279,.016,.029);
  if(i<16&&i%3===1)ball(i%2?high:paint,p,q,.28,.014,.044,.023,0,0,s*t+.41);
  u=p;v=q;
 }
}
function tabernacle(){
 molding(0,.315,0,1.94,[[.166,.235,mid],[.056,.211,high],[.425,.179,paint],[.058,.199,mid],[.046,.247,edge]]);
 frameBox(mid,0,2.258,.102,1.802,2.401,.143,.197);
 frameBox(edge,0,2.258,.204,1.779,2.392,.035,.059);
 panel(0,2.18,.071,1.522,2.073);frameBox(edge,0,2.18,.145,1.474,2.023,.024,.036);
 box(shadow,0,3.491,.161,1.799,.288,.182);
 for(const s of sides){
  box(paint,s*.818,3.498,.236,.184,.319,.112);
  for(let i=-1;i<=1;i++)box(edge,s*.82+.054*i,3.508,.298,.03,.245,.042);
  frameBox(edge,s*.838,3.26,.199,.234,.29,.036,.075);
  vine(s*.556,3.493,.105,s);vine(s*.319,3.486,.097,-s);vine(s*.085,3.411,.055,s);
  for(let j=0;j<9;j++)ball(edge,s*(.185+.061*j),3.48+.068*Math.sin(j*1.32),.264,.049,.015,.017,0,0,.88*Math.cos(j*1.32)*s);
  // Broken raking cornice with egg-and-dart returns.
  for(const [y,d,col,t] of [[3.695,.244,mid,.093],[3.762,.29,edge,.066],[3.809,.343,high,.031]])line(col,s*1.064,y,s*.251,y+.343,d,t,.172);
  for(let i=0;i<12;i++)ball(edge,s*(.94-i*.055),3.699+i*.023,.337,.021,.032,.023,0,0,-s*.45);
 }
 for(let i=-6;i<=6;i++){
  const t=i*.155;line(i%2?high:edge,0,3.388,.15*Math.sin(t),3.459+.149*Math.cos(t),.302,.019,.045);
  ball(high,.15*Math.sin(t),3.459+.149*Math.cos(t),.303,.017,.018,.028);
 }
 molding(0,3.611,0,2.02,[[.035,.286,edge],[.07,.333,recess],[.045,.395,edge],[.023,.42,high]]);
 for(let i=-17;i<=17;i++)ball(edge,i*.055,3.678,.336,.021,.035,.022);
}
export function eastWall(){
 for(const d of [-4.29,-1.34,1.34,4.29]){
  const x=d+c.focal;
  box(paint,x,.165,.219,.569,.33,.5);shaft(x,.212,.313,4.369,.193);
  for(const s of sides){bead(edge,x+s*.199,4.229,.431,.069,.22);ball(mid,x+s*.199,4.229,.434,.052,.052,.034)}
  molding(x,4.33,.144,.623,[[.092,.378,edge],[.177,.337,mid],[.068,.377,high],[.104,.422,paint],[.067,.442,edge]]);
 }
 for(const z of c.hearth)at(z,0,0,0,hearth);
 at(c.focal,0,0,0,tabernacle);
 for(const s of sides)panel(s*5.246,3.47,.009,1.197,1.065);
}
