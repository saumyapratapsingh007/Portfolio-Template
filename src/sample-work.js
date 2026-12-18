import { driveSamples } from './drive-samples.js';
const host = document.querySelector('.sample-work__grid');
const css = document.createElement('link'); css.rel='stylesheet';css.href='src/sample-carousel.css';document.head.append(css);
host.className='samples-cylinder';host.replaceChildren();
host.tabIndex=0;host.setAttribute('aria-label','Video samples. Use left and right arrows to browse.');
const stage=document.createElement('div');stage.className='samples-stage';host.append(stage);
const controls=document.createElement('div');controls.className='samples-controls';
controls.innerHTML='<button type="button" aria-label="Previous video">←</button><span aria-live="polite"></span><button type="button" aria-label="Next video">→</button>';
host.append(controls);
const dialog=document.createElement('dialog');dialog.className='samples-player';dialog.setAttribute('aria-label','Sample video player');
dialog.innerHTML='<button type="button" autofocus>Close ×</button><div></div><a target="_blank" rel="noopener noreferrer">Open in Google Drive ↗</a>';document.body.append(dialog);
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>dialog.querySelector('div').replaceChildren());
let selected=0,startX=null;
function openVideo(i){const item=driveSamples[i];const frame=document.createElement('iframe');frame.src=`https://drive.google.com/file/d/${item.id}/preview`;frame.title=`Sample ${i+1}`;frame.allow='autoplay; fullscreen; picture-in-picture';frame.allowFullscreen=true;dialog.querySelector('div').replaceChildren(frame);dialog.querySelector('a').href=`https://drive.google.com/file/d/${item.id}/view`;dialog.showModal();}
function render(){stage.replaceChildren();for(let offset=-3;offset<=3;offset++){const i=(selected+offset+driveSamples.length)%driveSamples.length;const item=driveSamples[i];const card=document.createElement('button');card.type='button';card.className='samples-film';card.style.setProperty('--offset',offset);card.setAttribute('aria-label',`Play sample ${i+1}`);card.tabIndex=offset===0?0:-1;
const img=document.createElement('img');img.src=`https://drive.google.com/thumbnail?id=${item.id}&sz=w600`;img.alt='';img.draggable=false;const play=document.createElement('span');play.textContent='▶';card.append(img,play);card.onclick=()=>offset===0?openVideo(i):move(offset);stage.append(card);}controls.querySelector('span').textContent=`${selected+1} / ${driveSamples.length}`;}
function move(delta){selected=(selected+delta+driveSamples.length)%driveSamples.length;render();}
controls.firstElementChild.onclick=()=>move(-1);controls.lastElementChild.onclick=()=>move(1);
host.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}});
stage.addEventListener('pointerdown',e=>{startX=e.clientX;});
stage.addEventListener('pointerup',e=>{if(startX!==null&&Math.abs(e.clientX-startX)>35){move(e.clientX<startX?1:-1);}startX=null;});stage.addEventListener('pointercancel',()=>startX=null);
render();
