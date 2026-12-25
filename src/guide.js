import {available,audible,toggle} from './steps.js';
import {H,L,W,E,S,chamber as c} from './survey.js';
import {tables,seats} from './furnishings.js';
const history='https://www.nps.gov/inde/learn/historyculture/places-independencehall.htm';
const tour='https://www.nps.gov/inde/planyourvisit/independencehalltickets.htm';
const sheet=i=>`https://cdn.loc.gov/service/pnp/habshaer/pa/pa0900/pa0939/sheet/000${i}v.jpg`;
const link=(url,label)=>`<a target="_blank" rel="noopener" href="${url}">${label}</a>`;
const stops=[
 ['hall','The doorway east','Start on the herringbone brick. Fluted columns divide the wall into three arches. Only the middle one leads through. Look under the curling pediment and you can already see the presiding chair, almost on the doorway’s axis.',sheet(26),'HABS · Hall elevations'],
 ['assembly','Beyond the rail','The floor changes from brick to pine. This was the Assembly Room of the Pennsylvania State House. Here the Second Continental Congress adopted the Declaration of Independence in 1776. In 1787, delegates met in this room to frame the Constitution.',history,'National Park Service · Independence Hall'],
 ['north','Light for the desks','Face north toward Chestnut Street. Three windows light the desks from this side, with another three behind you. The deep, angled panels beside each sash open the view into the room. Look for the papers and ink on the green cloth. These seats suggest a working session, not a recorded seating plan.',tour,'National Park Service · Inside the rooms'],
 ['chair','A sun on the chair','Look for the small sun carved into the chair back. George Washington presided over the Constitutional Convention here. Benjamin Franklin famously saw a rising, rather than a setting, sun. Turn around to see how far the chair is from the rail.',history,'National Park Service · Rising Sun chair'],
 ['reverse','Looking back','The low rail divides the room, with its gate in line with the two open door leaves. Follow the aisle back to the brick floor. The soft gray screens mark the limits of this visit, not historical walls.',sheet('09'),'HABS · First-floor plan']
];
const $=s=>document.querySelector(s),panel=$('aside'),page=$('#page');
function plan(){
 const rect=(x,z,w,h,col)=>`<rect x="${x}" y="${z}" width="${w}" height="${h}" fill="${col}"/>`;
 const r=(x,z,w,h)=>rect(x-w/2,z-h/2,w,h,'#877657');
 return `<h2>First floor</h2><p class="note">North is up. The arrow marks your position and facing direction.</p>
 <svg class="map" viewBox="-4 -7.3 21 14.6" role="img" aria-label="Central Hall on the west, Assembly Room on the east, linked by a central doorway"><g stroke-width=".17">${rect(-H,-L,2*H,2*L,'#f7ebd5')}${rect(W,-S,E-W,2*S,'#fff9eb')}
 <g stroke="none">${rect(H-.11,-.67,W-H+.22,1.34,'#fff9eb')}${r(E-c.daisDepth/2,c.focal,c.daisDepth,c.daisWidth)}${[-1,1].map(s=>r(c.bar,s*(S+.7)/2,.14,S-.7)).join('')}${tables.map(t=>r(t.x,t.z,t.w,t.depth)).join('')}${seats.map(t=>r(t.x,t.z,.33,.33)).join('')}
 <g fill="#173738" font-size=".72" font-family="Georgia" text-anchor="middle"><text x="0" y="-3.6">Central Hall</text><text x="10" y="-5">Assembly Room</text></g></g>
 <g id="marker" stroke="white" stroke-width=".09" fill="#ac4028"><path d="M.99 0 -.55 -.58 -.32 0 -.55 .58Z"/></g></g></svg>
 <p class="note">Simplified from ${link(sheet('09'),'HABS sheet 9')}. Choose a viewpoint:</p><div class="stops">${stops.map(([id,name])=>`<button data-jump="${id}">${name}</button>`).join('')}</div>`;
}
const help=()=>`<h2>How to visit</h2><p>Walk through the open doors to the green desks. Drag to turn and tilt. On touchscreens, use the circular pad to walk while dragging elsewhere to look.</p><p>Use W A S D to walk, ↑ ↓ for forward and back, ← → to turn and Q E to look up and down. R resets. Escape closes a panel.</p><p>Guide takes you to each stop. Plan shows your position. Gray screens mark the end of the model.</p>${available?`<button class="primary" id="sound" aria-pressed="${audible()}">Footsteps: ${audible()?'on':'off'}</button>`:''}<h2>About this model</h2><p>Philadelphia’s Pennsylvania State House, interpreted from the ${link('https://www.loc.gov/item/pa0939/','Historic American Buildings Survey')} (PA-1430, Library of Congress). The architecture follows the measured drawings. Colors, carvings, lighting and furniture placement are interpretations, not a snapshot of 1776.</p><p>${link('./SOURCES.md','Measurements, photographs & credits')}<br>${link(history,'National Park Service history')}</p>`;
export function exhibit(jump,stopInput,p){
 let selected='',index=0,origin,speech;
 const synth=window.speechSynthesis;
 function silence(){if(speech){speech.onend=speech.onerror=null;synth.cancel();speech=null}}
 function show(type,focus=true){
  stopInput();silence();selected=type;panel.hidden=!type;$('#instructions').hidden=true;
  document.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.page===type));
  if(!type){origin?.focus({preventScroll:true});return}
  const [id,name,text,url,caption]=stops[index];
  $('#section').textContent=type==='guide'?`Stop ${index+1} of ${stops.length}`:type==='plan'?'Floor plan':'Visitor notes';
  if(type==='guide'){
   jump(id);page.innerHTML=`<h2>${name}</h2><p>${text}</p><div class="note">${link(url,caption)}</div><div class="actions"><button id="prev" ${index?'':'hidden'}>Back</button><button id="speak" hidden>Listen</button><button class="primary" id="next">${index===stops.length-1?'Finish':'Next stop'}</button></div>`;
   voices();
  }else page.innerHTML=type==='plan'?plan():help();
  if(type==='plan')update(p);panel.scrollTop=0;if(focus)$('#close').focus({preventScroll:true});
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
  if(b.id==='next'){if(index===stops.length-1){index=0;show('')}else{index++;show('guide')}}
  if(b.id==='prev'&&index){index--;show('guide')}
  if(b.id==='speak'){
   if(speech){silence();b.textContent='Listen';return}
   const v=voice();if(!v)return;
   speech=new SpeechSynthesisUtterance(stops[index][2]);speech.voice=v;speech.lang=v.lang;
   speech.onend=speech.onerror=()=>{b.textContent='Listen';speech=null};b.textContent='Stop';synth.speak(speech);
  }
 };
 const close=()=>{if(selected)show('')};
 addEventListener('keydown',e=>{if(e.key==='Escape')close()});addEventListener('pagehide',silence);
 return {close,update,reset(){index=0;close()}};function update(p){if(selected==='plan')$('#marker')?.setAttribute('transform',`translate(${p.x} ${p.z}) rotate(${p.yaw*180/Math.PI})`)}
}
