
(()=>{
  const track=document.getElementById('galleryList');
  if(!track||track.classList.contains('sbg-track'))return;
  const slider=document.createElement('div'),viewport=document.createElement('div'),controls=document.createElement('div');
  slider.className='sbg-slider';viewport.className='sbg-viewport';controls.className='sbg-controls';
  track.before(slider);slider.append(viewport,controls);viewport.append(track);track.classList.add('sbg-track');
  slider.setAttribute('role','region');slider.setAttribute('aria-roledescription','carousel');
  const btn=(name)=>{const el=document.createElement('button');el.type='button';el.textContent=name;return el};
  const prev=btn('❮'),next=btn('❯'),pause=btn('Ⅱ'),count=document.createElement('span');
  count.className='sbg-count';controls.append(prev,count,next,pause);
  const dialog=document.createElement('dialog');dialog.className='sbg-lightbox';
  const close=btn('✕'),large=document.createElement('img'),caption=document.createElement('p');
  dialog.append(close,large,caption);document.body.append(dialog);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let slides=[],index=0,paused=reduce.matches,hover=false,visible=false,timer,restoreFocus=null,touch=null,ignoreClick=0;
  const ml=()=>document.documentElement.lang==='ml';
  function labels(){
    slider.setAttribute('aria-label',ml()?'ഫോട്ടോ ഗാലറി':'Photo gallery');
    prev.setAttribute('aria-label',ml()?'മുമ്പത്തെ ചിത്രം':'Previous photo');
    next.setAttribute('aria-label',ml()?'അടുത്ത ചിത്രം':'Next photo');
    const p=paused?(ml()?'തുടരുക':'Play'):(ml()?'നിർത്തുക':'Pause');
    pause.textContent=(paused?'▶ ':'Ⅱ ')+p;pause.setAttribute('aria-label',p);
    close.setAttribute('aria-label',ml()?'അടയ്ക്കുക':'Close image');
    dialog.setAttribute('aria-label',ml()?'വലിയ ചിത്രം':'Enlarged photo');
  }
  function show(i,instant=false){
    if(!slides.length)return;
    const old=index;index=(i+slides.length)%slides.length;
    if(instant||Math.abs(index-old)>1){track.style.transition='none';}
    track.style.transform='translateX('+(-index*100)+'%)';
    slides.forEach((slide,n)=>{
      slide.setAttribute('aria-hidden',String(index!==n));
      const image=slide.querySelector('img');
      if(image)image.tabIndex=index===n?0:-1;
    });
    count.textContent=(index+1)+' / '+slides.length;
    if(instant||Math.abs(index-old)>1){void track.offsetWidth;track.style.removeProperty('transition');}
  }
  function schedule(){
    clearTimeout(timer);
    if(slides.length<2||paused||hover||!visible||document.hidden||dialog.open||slider.contains(document.activeElement))return;
    timer=setTimeout(()=>{show(index+1);schedule()},3000);
  }
  function refresh(){
    slides=Array.from(track.children).filter(el=>el.classList.contains('gallery-item'));
    controls.hidden=slides.length<2;
    slides.forEach(slide=>{
      const img=slide.querySelector('img');
      if(img){img.setAttribute('role','button');img.setAttribute('aria-label',(img.alt||'Photo')+(ml()?' — വലുതാക്കി കാണുക':' — enlarge'));}
    });
    labels();if(slides.length){show(Math.min(index,slides.length-1),true);}else{index=0;track.style.transform='translateX(0)';count.textContent='0 / 0';}schedule();
  }
  function move(step){show(index+step);schedule()}
  prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  pause.addEventListener('click',()=>{paused=!paused;labels();schedule()});
  slider.addEventListener('mouseenter',()=>{hover=true;schedule()});
  slider.addEventListener('mouseleave',()=>{hover=false;schedule()});
  slider.addEventListener('focusin',schedule);slider.addEventListener('focusout',()=>setTimeout(schedule,0));
  slider.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);if(e.target.matches('img'))slides[index]?.querySelector('img')?.focus({preventScroll:true});}
  });
  viewport.addEventListener('touchstart',e=>{const p=e.changedTouches[0];touch={x:p.clientX,y:p.clientY};},{passive:true});
  viewport.addEventListener('touchend',e=>{
    if(!touch)return;const p=e.changedTouches[0],dx=p.clientX-touch.x,dy=p.clientY-touch.y;touch=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){ignoreClick=Date.now()+400;move(dx<0?1:-1);}
  },{passive:true});
  viewport.addEventListener('touchcancel',()=>{touch=null},{passive:true});
  function enlarge(img){
    if(Date.now()<ignoreClick||!img.closest('.gallery-item')||typeof dialog.showModal!=='function')return;
    restoreFocus=img;large.src=img.currentSrc||img.src;large.alt=img.alt;
    caption.textContent=img.closest('.gallery-item').querySelector('h3')?.textContent||'';
    dialog.showModal();close.focus();schedule();
  }
  track.addEventListener('click',e=>{if(e.target.matches('.gallery-item img'))enlarge(e.target)});
  track.addEventListener('keydown',e=>{if(e.target.matches('.gallery-item img')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();enlarge(e.target)}});
  close.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{large.removeAttribute('src');if(restoreFocus?.isConnected)restoreFocus.focus({preventScroll:true});schedule()});
  new MutationObserver(refresh).observe(track,{childList:true});
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule()},{threshold:0.15}).observe(viewport);
  document.addEventListener('visibilitychange',schedule);
  reduce.addEventListener?.('change',()=>{if(reduce.matches)paused=true;labels();schedule()});
  refresh();
})();
