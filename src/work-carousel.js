import { CARDS } from './scene4/layout4.js';
import { categoryVideos } from './work-catalog.js';
const css = document.createElement('link');
css.rel = 'stylesheet'; css.href = new URL('./work-carousel.css', import.meta.url).href;
document.head.append(css);
const dialog = document.createElement('dialog');
dialog.className = 'work-browser';
dialog.setAttribute('aria-labelledby', 'workTitle');
dialog.innerHTML = `<header class="work-browser__head"><div><p class="work-eyebrow">CREATIVE WORK <span>/ SELECTED FILMS</span></p><h2 id="workTitle"></h2></div><button class="work-close" aria-label="Close category">✕</button></header>
<div class="work-empty" hidden><p>No matching videos in this collection yet.</p><p>Explore the other Creative Work panels.</p></div>
<div class="work-content"><div class="work-cylinder" aria-roledescription="carousel" aria-label="Category videos"><div class="work-ring"></div></div>
<div class="work-navigation"><button data-move="-1" aria-label="Previous video">←</button><p class="work-position" aria-live="polite" aria-atomic="true"></p><button data-move="1" aria-label="Next video">→</button></div>
<p class="work-caption"></p><p class="work-hint">Drag to explore · Select the centre film to play</p></div>
<div class="work-player" hidden><button class="work-back">← Back to films</button><div class="work-screen"></div><a class="work-original" target="_blank" rel="noopener noreferrer">Open video in Drive ↗</a></div>`;
document.body.append(dialog);
const $ = selector => dialog.querySelector(selector);
let videos = [], cards = [], selected = 0, origin, startX = null, moved = false, previousOverflow;
function stopPlayer() { $('.work-screen').replaceChildren(); $('.work-player').hidden = true; $('.work-content').hidden = !videos.length; }
function arrange() {
  const n = videos.length;
  const radius = Math.min(430, Math.max(245, dialog.clientWidth * .40));
  cards.forEach((card, i) => {
    let offset = (i - selected + n) % n;
    if (offset > n / 2) offset -= n;
    const angle = offset * 42;
    const radians = angle * Math.PI / 180;
    // Persistent elements let the browser interpolate every turn, including wraparound.
    card.style.transform = `translate3d(${Math.sin(radians) * radius}px,0,${(Math.cos(radians)-1)*radius}px) rotateY(${angle}deg)`;
    card.style.opacity = Math.abs(offset) <= 2 ? (offset === 0 ? '1' : '.5') : '0';
    card.style.zIndex = String(10-Math.abs(offset));
    card.style.pointerEvents = Math.abs(offset) <= 2 ? 'auto' : 'none';
    card.tabIndex = offset === 0 ? 0 : -1;
    card.setAttribute('aria-hidden', String(Math.abs(offset)>2));
    card.setAttribute('aria-label', `${offset === 0 ? 'Play' : 'Select'} ${videos[i].label}`);
    card.classList.toggle('is-current', offset === 0);
    if (Math.abs(offset)<=2) { const img=card.querySelector('img'); if (!img.src) img.src=img.dataset.src; }
  });
  $('.work-position').textContent = `${String(selected+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}`;
  $('.work-caption').textContent = videos[selected]?.label || '';
  dialog.querySelectorAll('[data-move]').forEach(b=>b.disabled=n<2);
}
function move(delta) { if (videos.length && $('.work-player').hidden) { selected=(selected+delta+videos.length)%videos.length; arrange(); } }
function play() {
  const video=videos[selected];
  $('.work-content').hidden=true; $('.work-player').hidden=false;
  const frame=document.createElement('iframe');
  frame.src=`https://drive.google.com/file/d/${video.id}/preview`;
  frame.title=video.label; frame.allow='autoplay; fullscreen'; frame.allowFullscreen=true;
  $('.work-screen').replaceChildren(frame);
  $('.work-original').href=`https://drive.google.com/file/d/${video.id}/view`;
  $('.work-back').focus();
}
function openCategory(index, trigger) {
  origin=trigger; videos=categoryVideos(index); selected=0;
  $('#workTitle').textContent=CARDS[index]?.title || 'Creative Work';
  stopPlayer(); $('.work-empty').hidden=videos.length>0;
  cards=videos.map((video,i)=>{
    const card=document.createElement('button'); card.type='button'; card.className='work-film';
    const img=document.createElement('img'); img.alt=''; img.dataset.src=`https://drive.google.com/thumbnail?id=${video.id}&sz=w640`; img.draggable=false;
    img.addEventListener('error',()=>{img.hidden=true;});
    const label=document.createElement('span'); label.className='work-film__label'; label.textContent=video.label;
    const icon=document.createElement('span'); icon.className='work-film__play'; icon.textContent='▷'; icon.setAttribute('aria-hidden','true');
    card.append(img,icon,label);
    card.addEventListener('click',()=>{if(moved)return; if(selected===i)play();else {selected=i;arrange();}});
    return card;
  });
  dialog.classList.add('is-opening');
  $('.work-ring').replaceChildren(...cards);
  previousOverflow=document.body.style.overflow; document.body.style.overflow='hidden';
  dialog.showModal(); arrange(); $('.work-close').focus();
  requestAnimationFrame(()=>requestAnimationFrame(()=>dialog.classList.remove('is-opening')));
}
document.addEventListener('click',e=>{const card=e.target.closest('.g-card');if(card)openCategory(Number(card.dataset.i),card);});
$('.work-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{stopPlayer();document.body.style.overflow=previousOverflow||'';origin?.focus({preventScroll:true});});
$('.work-back').addEventListener('click',()=>{stopPlayer();cards[selected]?.focus();});
dialog.querySelectorAll('[data-move]').forEach(b=>b.addEventListener('click',()=>move(Number(b.dataset.move))));
dialog.addEventListener('keydown',e=>{if(!$('.work-player').hidden)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});
const cylinder=$('.work-cylinder');
cylinder.addEventListener('pointerdown',e=>{startX=e.clientX;moved=false;});
cylinder.addEventListener('pointermove',e=>{if(startX!==null&&Math.abs(e.clientX-startX)>12)moved=true;});
function endDrag(e){if(startX===null)return;const distance=e.clientX-startX;startX=null;if(Math.abs(distance)>35){moved=true;move(distance<0?1:-1);}setTimeout(()=>{moved=false;},0);}
cylinder.addEventListener('pointerup',endDrag);cylinder.addEventListener('pointerleave',e=>{if(startX!==null)endDrag(e);});
cylinder.addEventListener('pointercancel',()=>{startX=null;moved=false;});
window.addEventListener('resize',()=>{if(dialog.open)arrange();});
