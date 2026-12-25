import {L,W} from './survey.js';
import {plates} from './plates.js';
const views={
 hall:{id:40,record:'139527p',title:'Central Hall · East doorway',
 photo:'Unpainted fluted columns flanking a carved doorway, with the closed rail visible beyond.',
 model:'Painted columns framing the same opening. The open gate gives a view of the presiding chair.',
 note:'Trace the column shafts up to the arch, then look through the doorway. In 1959 the paint had been stripped for restoration. The rail looks continuous; here the two gates shown on the plan stand open.'},
 tower:{id:90,record:'139577p',title:'Tower Stairhall · South landing',
 photo:'An arched window above the half landing, flanked by narrower lights and framed portraits on the side walls.',
 model:'The model’s three-part window and painted pilasters above a dark wood handrail.',
 note:'Follow the handrail across the landing. The centre light rises through the cornice, with curved bars meeting in the arch. The model simplifies the carving and leaves out the paintings visible in 1959.'},
 assembly:{id:75,record:'139562p',title:'Assembly Room · North wall',
 photo:'Three tall sash windows separated by fluted pilasters. A rail runs toward the left window, past desks and chairs.',
 model:'Three sash windows between flat panels, with Windsor chairs and green-covered desks in front.',
 note:'Count the four panes across each sash. The pilasters and deep cornice in the photograph differ from the panels and curved ceiling on measured sheet 29, followed here. The desks are arranged for the visit.'}
};
const $=id=>document.getElementById(id);
export function comparison(p,stop){
 const dialog=$('comparison'),pair=$('pair'),layer=$('layer'),mix=$('opacity');
 function opacity(){pair.style.setProperty('--opacity',mix.value/100)}
 function overlay(on){
  layer.setAttribute('aria-pressed',on);pair.classList.toggle('layered',on);
  mix.parentNode.hidden=!on;if(on){mix.value=50;opacity()}
 }
 function select(key){
  const v=views[key],{width,height}=plates[key];
  dialog.querySelectorAll('[data-room]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.room===key));
  const figure=(url,label,alt)=>`<figure><figcaption>${label}</figcaption><img src="./plates/${url}" width="${width}" height="${height}" alt="${alt}"></figure>`;
  pair.style.setProperty('--ratio',width/height);pair.dataset.view=key;
  pair.innerHTML=figure(`photo-${v.id}.jpg`,`HABS ${v.id} · 1959`,v.photo)+figure(`${key}.webp`,'Model',v.model);
  $('insight').innerHTML=`<strong>${v.title}.</strong> ${v.note}`;
  $('credit').innerHTML=`<a target="_blank" rel="noopener" href="https://www.loc.gov/pictures/collection/hh/item/pa0939.photos.${v.record}/">Photograph ${v.id}</a> by Jack E. Boucher, February 1959 · Historic American Buildings Survey, Library of Congress, Prints &amp; Photographs Division. Model camera position estimated. <a href="./SOURCES.md" target="_blank" rel="noopener">Survey notes</a>`;
 }
 $('compare').onclick=()=>{stop();overlay(false);select(p.z>L||p.y>0?'tower':p.x<W?'hall':'assembly');dialog.showModal();dialog.scrollTop=0};
 for(const b of dialog.querySelectorAll('[data-room]'))b.onclick=()=>select(b.dataset.room);
 layer.onclick=()=>overlay(!pair.classList.contains('layered'));mix.oninput=opacity;
 $('return').onclick=()=>dialog.close();dialog.onclose=()=>$('compare').focus({preventScroll:true});
}
