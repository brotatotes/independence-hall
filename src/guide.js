import {available,audible,toggle} from './steps.js';
import {H,L,W,E,S,chamber as c} from './survey.js';
import {tables,seats} from './furnishings.js';
const history='https://www.nps.gov/inde/learn/historyculture/places-independencehall.htm';
import {plan as floor,upperFurniture,oval,ovalZ,upstairsRoom} from './upper-plan.js';
import {court,second} from './extension.js';
import {tower} from './stairway.js';
const sheet=i=>`https://cdn.loc.gov/service/pnp/habshaer/pa/pa0900/pa0939/sheet/000${i}v.jpg`;
const link=(url,label)=>`<a target="_blank" rel="noopener" href="${url}">${label}</a>`;
const stops=[
 ['hall','The doorway east','Start on the herringbone brick. Fluted columns divide the wall into three arches. Only the middle one leads through. Look under the curling pediment and you can already see the presiding chair, almost on the doorway’s axis.',sheet(26),'HABS · Hall elevations'],
 ['assembly','Beyond the rail','The floor changes from brick to pine. This was the Assembly Room of the Pennsylvania State House. Here the Second Continental Congress adopted the Declaration of Independence in 1776. In 1787, delegates met in this room to frame the Constitution.',history,'National Park Service · Independence Hall'],
 ['north','Light for the desks','Face north toward Chestnut Street. Three windows light the desks from this side, with another three behind you. The deep, angled panels beside each sash open the view into the room. Look for the papers and ink on the green cloth. These seats suggest a working session, not a recorded seating plan.',sheet(29),'HABS · Assembly Room walls'],
 ['chair','A sun on the chair','Look for the small sun carved into the chair back. George Washington presided over the Constitutional Convention here. Benjamin Franklin famously saw a rising, rather than a setting, sun. Turn around to see how far the chair is from the rail.',history,'National Park Service · Rising Sun chair'],
 ['reverse','Looking back','The low rail divides the room, with its gate in line with the two open door leaves. Follow the aisle back to the brick floor. The soft gray screens mark the limits of this visit, not historical walls.',sheet('09'),'HABS · First-floor plan'],
 ['court','Supreme Court Room','Cross the arcade to the west. This was Pennsylvania’s courtroom, not the Supreme Court of the United States. The raised bench faces the public across a wooden bar. To approach, use either opening beside the middle rail. Notice how the boxed seating steps up on both sides.',sheet(32),'HABS · Courtroom elevations'],
 ['tower','Tower Stairhall','Look across the stairwell to the great arched window. Its sill is above the long landing halfway up. To climb, turn left here and walk beside the curled newel. Turn right at the next three landings, then left through the arch. Or use Next stop for the lobby.',sheet(35),'HABS · Tower Stairhall'],
 ['lobby','Second-floor Lobby','Look north through the arch. The windows beyond belong to the Long Gallery. To your left, a pair of open doors leads into the Governor’s Council Chamber. The smaller stair on the right continues beyond this visit.',sheet(40),'HABS · Lobby walls'],
 ['gallery','Long Gallery','Look along the whole north side of the State House. Nine windows face Chestnut Street. Fireplaces mark the ends of this hundred-foot room. Look left for the arch and two pedimented doorways. The tables, benches and hanging lights suggest an earlier furnished view.',sheet(43),'HABS · North wall and east fireplace'],
 ['council','Governor’s Council Chamber','Look over the oval table toward the fireplace. The two sloping halves of the pediment above it stop short of meeting. The carpet, gathered cloth and window hangings take their cue from an older photograph, not an inventory of a specific meeting.',sheet(41),'HABS · Council Chamber'],
 ['committee','Committee of Assembly Chamber','This smaller chamber is at the east end. Compare the tall panel above its fireplace with the broken pediment in the Council Chamber. The writing tables are an interpretation. To return to the main stairs, walk through the double doors, turn left in the gallery and take the central arch.',sheet(42),'HABS · Committee Chamber']
];
const $=s=>document.querySelector(s),panel=$('aside'),page=$('#page');
const level=p=>(p.y||0)>=second/2;
function plan(upper){
 const rect=(x,z,w,h,col='#fff9eb')=>`<rect x="${x}" y="${z}" width="${w}" height="${h}" fill="${col}"/>`;
 const r=(x,z,w,h)=>rect(x-w/2,z-h/2,w,h,'#927c5c');
 const label=(x,z,t)=>`<text x="${x}" y="${z}">${t}</text>`;
 const {end,north,front,back,lobby,council,committee,doors}=floor;
 const {wall,south,inner,near,far}=tower;
 const rooms=upper?rect(-end,north,2*end,back-north)+rect(-end,front,end+council,L-front)+rect(committee,front,end-committee,L-front)+rect(-lobby,front,lobby+1.98,L-front):
 rect(court.west,-court.side,court.depth,2*court.side)+rect(-H,-L,2*H,2*L,'#f7ebd5')+rect(W,-S,E-W,2*S);
 const details=upper?doors.map(x=>rect(x-.65,back-.15,1.3,front-back+.3)).join('')+rect(council-.12,floor.mid-.64,-lobby-council+.24,1.28)+`<ellipse cx="${oval}" cy="${ovalZ}" rx="2.27" ry=".84" fill="#927c5c"/>`+upperFurniture.map(v=>r(...v)).join(''):
 rect(H-.11,-.67,W-H+.22,1.34)+r(E-c.daisDepth/2,c.focal,c.daisDepth,c.daisWidth)+[-1,1].map(s=>r(c.bar,s*(S+.7)/2,.14,S-.7)).join('')+tables.map(t=>r(t.x,t.z,t.w,t.depth)).join('')+seats.map(t=>r(t.x,t.z,.33,.33)).join('')+[-3.02,0,3.02].map(z=>rect(court.east-.17,z-1,.92,2)).join('')+r(court.west+1,0,2,11.6)+r(court.east-court.bar,0,.18,3.3);
 const labels=upper?label(0,-3.24,'Long Gallery')+label(-9.43,1.57,'Council')+label(-.57,3.26,'Lobby')+label(10,1.07,'Committee'):label(0,-3.63,'Hall')+label(10,-.91,'Assembly')+label(-9.8,-3.5,'Court');
 const number=upper?'10':'09';
 return `<h2>${upper?'Second':'First'} floor</h2><p class="note">North is up. The arrow shows where you are facing.</p>
 <svg class="map" data-upper="${upper}" viewBox="-17 -7.7 34 24" role="img" aria-label="${upper?'Long Gallery, lobby and both chambers':'Court, Central Hall and Assembly Room'}, with tower stair to the south"><g stroke-width=".17">${rooms}${rect(-wall,L,wall*2,south-L)}
 <g stroke="none">${details}${rect(-.84,L-.2,1.68,.43)}${rect(-inner,near,inner*2,far-near,'#d4c2a2')}
 <g fill="#173738" font-size="1.08" font-family="Georgia" text-anchor="middle">${labels}${label(0,11.33,'Stair')}</g></g>
 <g id="marker" stroke="white" stroke-width=".12" fill="#ac4028"><path d="M1.21 0 -.69 -.69 -.34 0 -.69 .69Z"/></g></g></svg>
 <p class="note">Simplified from ${link(sheet(number),'HABS sheet '+Number(number))}. Choose a viewpoint on either floor:</p><div class="stops">${stops.map(([id,name])=>`<button data-jump="${id}">${name}</button>`).join('')}</div>`;
}
const help=()=>`<h2>How to visit</h2><p>Walk through the open doors to the green desks. Drag to turn and tilt. On touchscreens, use the circular pad to walk while dragging elsewhere to look.</p><p>Use W A S D to walk, ↑ ↓ for forward and back, ← → to turn and Q E to look up and down. R resets. Escape closes a panel.</p><p>Guide takes you to each stop. Plan shows your position. To go upstairs, face the tall window through the south arch. Turn left just inside, before the curled rail. Walk up and turn right at each landing, then left through the upper arch. Going down, turn right as you enter from the lobby and follow the rail to your left.</p>${available?`<button class="primary" id="sound" aria-pressed="${audible()}">Footsteps: ${audible()?'on':'off'}</button>`:''}<h2>About this model</h2><p>Philadelphia’s Pennsylvania State House, interpreted from the ${link('https://www.loc.gov/item/pa0939/','Historic American Buildings Survey')} (PA-1430, Library of Congress). The architecture follows the measured drawings. Colors, carvings, lighting and furniture placement are interpretations, not a snapshot of 1776.</p><p>${link('./SOURCES.md','Measurements, photographs & credits')}<br>${link(history,'National Park Service history')}</p>`;
export function exhibit(jump,stopInput,p){
 let selected='',index=0,origin,speech;
 const synth=window.speechSynthesis;
 function silence(){if(speech){speech.onend=speech.onerror=null;synth.cancel();speech=null}}
 // Reading the guide must not pull a visitor off the stairs. Only
 // explicit viewpoint controls move the camera, never a panel change.
 function here(){
  if(p.z>L)return 'tower';
  if(p.y===second){
   const room=upstairsRoom(p.x,p.z);
   return room==='Long Gallery'?'gallery':room==='Second-floor Lobby'?'lobby':p.x<0?'council':'committee';
  }
  return p.x<-H?'court':p.x<W?'hall':(['north','chair','reverse'].includes(stops[index][0])?stops[index][0]:'assembly');
 }
 function show(type,move=false){
  stopInput();silence();selected=type;panel.hidden=!type;$('#instructions').hidden=true;
  document.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.page===type));
  if(!type){origin?.focus({preventScroll:true});return}
  if(type==='guide'&&!move)index=stops.findIndex(([key])=>key===here());
  const [id,name,text,url,caption]=stops[index];
  $('#section').textContent=type==='guide'?`Stop ${index+1} of ${stops.length}`:type==='plan'?'Floor plan':'Visitor notes';
  if(type==='guide'){
   if(move)jump(id);
   page.innerHTML=`<h2>${name}</h2><p>${text}</p><div class="note">${link(url,caption)}</div><div class="actions"><button id="prev" ${index?'':'hidden'}>Back</button><button id="viewpoint" data-jump="${id}">Face view</button><button id="speak" hidden>Listen</button><button class="primary" id="next">${index===stops.length-1?'Finish':'Next stop'}</button></div>`;
   voices();
  }else page.innerHTML=type==='plan'?plan(level(p)):help();
  if(type==='plan')update(p);panel.scrollTop=0;$('#close').focus({preventScroll:true});
 }
 function voice(){return synth?.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang))}
 function voices(){if(selected==='guide')$('#speak').hidden=!voice()}
 synth?.addEventListener('voiceschanged',voices);
 document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{origin=b;show(selected===b.dataset.page?'':b.dataset.page)});
 $('#close').onclick=()=>show('');
 page.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='sound'){
   const on=toggle();b.textContent=`Footsteps: ${on?'on':'off'}`;b.setAttribute('aria-pressed',on);
  }
  if(b.dataset.jump){jump(b.dataset.jump);show('')}
  if(b.id==='next'){if(index===stops.length-1){index=0;show('')}else{index++;show('guide',true)}}
  if(b.id==='prev'&&index){index--;show('guide',true)}
  if(b.id==='speak'){
   if(speech){silence();b.textContent='Listen';return}
   const v=voice();if(!v)return;
   speech=new SpeechSynthesisUtterance(stops[index][2]);speech.voice=v;speech.lang=v.lang;
   speech.onend=speech.onerror=()=>{b.textContent='Listen';speech=null};b.textContent='Stop';synth.speak(speech);
  }
 };
 const close=()=>{if(selected)show('')};
 addEventListener('keydown',e=>{if(e.key==='Escape')close()});addEventListener('pagehide',silence);
 return {close,update,reset(){index=0;close()}};function update(p){
  if(selected!=='plan')return;
  if($('.map')?.dataset.upper!==String(level(p)))page.innerHTML=plan(level(p));
  $('#marker')?.setAttribute('transform',`translate(${p.x} ${p.z}) rotate(${p.yaw*180/Math.PI})`)}
}
