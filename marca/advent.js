// Sense dialog, els enllaços porten al relat complet, en ordre de data.
(() => {
  // Només la vista del CMS envia el temps que falta, segons el rellotge del servidor.
  const delay=Number(document.currentScript.dataset.opensIn);
  if(Number.isFinite(delay)) {
    const deadline=Date.now()+delay;
    let timer,reloading=false;
    function checkOpening() {
      clearTimeout(timer);
      if(reloading || document.hidden) return;
      const remaining=deadline-Date.now();
      if(remaining>0) {
        timer=setTimeout(checkOpening,Math.min(remaining,2147483647));
        return;
      }
      reloading=true;
      location.reload();
    }
    document.addEventListener('visibilitychange',checkOpening);
    window.addEventListener('pageshow',checkOpening);
    checkOpening();
  }
  const reader=document.querySelector('#ad-reader');
  if(!reader?.showModal) return;
  const stories=document.querySelector('.ad-stories');
  const pages=Array.from(stories.children);
  const links=Array.from(document.querySelectorAll('a.ad-door'));
  // Un exemplar estàtic només pot marcar el dia actual si ja està disponible.
  function markToday() {
    const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date());
    const today=date.startsWith('2026-12-') ? '#dia-'+Number(date.slice(-2)) : '';
    for(const link of links) {
      if(link.hash!==today) {
        link.removeAttribute('aria-current');
        link.querySelector('b')?.remove();
      } else if(!link.hasAttribute('aria-current')) {
        link.setAttribute('aria-current','date');
        const badge=document.createElement('b');
        badge.textContent='Avui';
        link.querySelector('.ad-leaf').append(badge);
      }
    }
  }
  markToday();
  document.addEventListener('visibilitychange',markToday);
  const content=reader.querySelector('.ad-content');
  const heading=reader.querySelector('.ad-heading');
  const toggle=reader.querySelector('.ad-toggle');
  const [previous,next]=reader.querySelectorAll('[data-step]');
  let index=-1;
  let opener;
  stories.hidden=true;
  // Porta i lector comparteixen la línia de temps. La tornada la recorre a la inversa.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const duration=480;
  const requests=[];
  let motion=[],busy=false;
  function flight(opening) {
    const link=links[index];
    const rect=link.getBoundingClientRect();
    if(rect.top<0||rect.bottom>innerHeight) link.scrollIntoView({block:'nearest',behavior:'instant'});
    const door=link.getBoundingClientRect(),box=reader.getBoundingClientRect();
    const x=door.left+door.width/2-box.left-box.width/2;
    const y=door.top+door.height/2-box.top-box.height/2;
    const inside='translate('+x+'px,'+y+'px) scale('+door.width/box.width+','+door.height/box.height+')';
    const options={duration,direction:opening?'normal':'reverse',fill:'both'};
    return [
      link.querySelector('.ad-leaf').animate([
        {transform:'rotateY(0)',easing:'ease-in-out'},
        {transform:'rotateY(-108deg)',offset:.3},
        {transform:'rotateY(-108deg)'}
      ],options),
      reader.animate([
        {transform:inside,opacity:0},
        {transform:inside,opacity:0,offset:.24},
        {transform:inside,opacity:1,offset:.3,easing:'cubic-bezier(.27,.08,.23,1)'},
        {transform:'translate(0,0) scale(1,1)',opacity:1}
      ],options)
    ];
  }
  function stopMotion() {
    for(const part of motion) part.cancel();
    motion=[];
  }
  async function play(opening) {
    reader.dataset.phase=opening?'opening':'closing';
    if(!motion.length) motion=flight(opening);
    else for(const part of motion) part.play();
    await Promise.all(motion.map(part=>part.finished));
    stopMotion();
    delete reader.dataset.phase;
  }

  // El desplaçament normal és del text. Un nou gest a l’extrem comença a recollir el lector.
  let distance=0,release;
  const edge=step=>step<0?content.scrollTop<=1:content.scrollTop+content.clientHeight>=content.scrollHeight-1;
  function clearTurn() {
    clearTimeout(release);
    distance=0;
    if(!busy) stopMotion();
  }
  async function settle(commit) {
    if(busy||!distance) return;
    if(commit) return advance(Math.sign(distance));
    distance=0;
    if(!motion.length) return;
    busy=true;
    for(const part of motion) part.reverse();
    await Promise.all(motion.map(part=>part.finished));
    stopMotion();
    busy=false;
    processRequests();
  }
  function pull(delta,limit) {
    const step=Math.sign(distance||delta);
    if(!pages[index+step]||!edge(step)) return false;
    if(step*(distance+delta)<=0) {clearTurn();return true}
    distance+=delta;
    if(!reduced.matches) {
      if(!motion.length) motion=flight(false);
      for(const part of motion) {
        part.pause();
        part.currentTime=duration*.36*Math.min(1,Math.abs(distance)/limit);
      }
    }
    return true;
  }
  let wheelTime=0,coasting=false,reading=false;
  reader.addEventListener('wheel',event=>{
    if(event.ctrlKey||event.shiftKey||Math.abs(event.deltaX)>=Math.abs(event.deltaY)) return;
    const idle=event.timeStamp-wheelTime;
    wheelTime=event.timeStamp;
    if(idle>170) coasting=reading=false;
    // Un sol impuls del trackpad no ha de poder saltar dues dates.
    if(coasting||busy) {event.preventDefault();return}
    if(!distance&&!content.contains(event.target)) return;
    const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?content.clientHeight:1);
    if(!distance&&!edge(Math.sign(delta))) reading=true;
    if(reading) return;
    if(!pull(delta,180)) return;
    event.preventDefault();
    clearTimeout(release);
    if(Math.abs(distance)>=180) {coasting=true;settle(true)}
    else release=setTimeout(()=>settle(Math.abs(distance)>=90),350);
  },{passive:false});

  let touch,dragging=false;
  content.addEventListener('touchstart',event=>{
    if(busy) return;
    clearTurn();
    dragging=false;
    const point=event.touches[0];
    touch=event.touches.length===1?{x:point.clientX,y:point.clientY,up:edge(-1),down:edge(1)}:null;
  },{passive:true});
  content.addEventListener('touchmove',event=>{
    if(!touch||event.touches.length!==1||!event.cancelable||busy) return;
    const point=event.touches[0],delta=touch.y-point.clientY;
    if(!dragging&&(Math.abs(delta)<=Math.abs(point.clientX-touch.x)||!(delta>0?touch.down:touch.up))) return;
    if(pull(delta,150)) {
      event.preventDefault();
      touch.y=point.clientY;
      dragging=true;
    }
  },{passive:false});
  content.addEventListener('touchend',()=>{if(dragging) settle(Math.abs(distance)>=75);touch=null});
  content.addEventListener('touchcancel',()=>{if(dragging) settle(false);touch=null});
  reader.addEventListener('keydown',event=>{
    if(event.ctrlKey||event.altKey||event.shiftKey||event.metaKey) return;
    const {key}=event;
    const step=['ArrowLeft','ArrowUp','PageUp'].includes(key)?-1:
      ['ArrowRight','ArrowDown','PageDown'].includes(key)?1:0;
    if(!step) return;
    event.preventDefault();
    if(key!=='ArrowLeft'&&key!=='ArrowRight'&&!edge(step)) {
      clearTurn();
      const amount=key.startsWith('Page')?content.clientHeight*.875:48;
      content.scrollBy({top:step*amount,behavior:'instant'});
    } else if(!event.repeat) advance(step);
  });

  // Punt de lectura per a les tecles de desplaçament i el primer Tab, sense fer enfocable el text.
  const cursor=document.createElement('span');
  cursor.className='h-visually-hidden';
  cursor.tabIndex=-1;
  cursor.setAttribute('role','group');
  function readFrom(target) {
    const label=target?.querySelector('h4,h3')||heading.querySelector('h2');
    cursor.setAttribute('aria-label',label.textContent);
    (target||content).prepend(cursor);
    cursor.focus({preventScroll:true});
    content.scrollTop=target?target.offsetTop:0;
  }

  // El lector té un sol control per als desplegables dels dos tipus de notícia.
  function expand(open) {
    let count=0;
    for(const extra of content.querySelectorAll('.ad-extra')) {
      count+=extra.querySelectorAll('article').length;
      extra.open=open;
      extra.hidden=!open;
      if(!extra.parentElement.querySelector(':scope > article')) extra.parentElement.hidden=!open;
    }
    toggle.hidden=!count;
    toggle.setAttribute('aria-expanded',String(open));
    if(!count) return;
    const news=count+(count===1?' notícia':' notícies');
    toggle.textContent=open?(count===1?'Amaga-la':'Amaga’n '+count):news+' més de menys severitat';
  }
  toggle.addEventListener('click',()=>{
    clearTurn();
    const open=toggle.getAttribute('aria-expanded')!=='true';
    expand(open);
    if(open) readFrom(content.querySelector('.ad-extra article'));
    else {
      toggle.focus({preventScroll:true});
      toggle.scrollIntoView({block:'nearest'});
    }
    history.replaceState(history.state,'',links[index].hash);
  });

  // Les pulsacions seguides parteixen de l’última data demanada, encara que la porta es mogui.
  function advance(step) {
    const from=requests.length?requests.at(-1).i:index;
    if(from!==null) openDay(from+step);
  }
  function openDay(i,trigger,hash) {
    if((i!==null&&!pages[i])||requests.at(-1)?.i===null) return;
    if(i===null) requests.splice(1);
    requests.push({i,trigger,hash});
    processRequests();
  }
  async function processRequests() {
    if(busy||!requests.length) return;
    busy=true;
    const {i,trigger,hash}=requests[0];
    clearTimeout(release);
    distance=0;
    touch=null;
    reading=false;
    const change=i!==index;
    const animate=!reduced.matches&&!!reader.animate;
    if(reader.open&&change) {
      if(animate) await play(false);
      links[index].classList.remove('opening');
    }
    stopMotion();
    if(i===null) {
      reader.close();
      history.replaceState(history.state,'',location.pathname+location.search);
      opener?.focus();
      index=-1;
    } else {
      if(!reader.open) opener=trigger||links[i];
      else if(change) opener=links[i];
      index=i;
      links[i].classList.add('seen','opening');
      showPage(i,hash);
      if(animate&&change) await play(true);
    }
    requests.shift();
    busy=false;
    processRequests();
  }

  function showPage(i,hash) {
    const page=pages[i].cloneNode(true);
    page.removeAttribute('id');
    let target;
    for(const section of page.querySelectorAll('[id]')) {
      if('#'+section.id===hash) target=section;
      section.removeAttribute('id');
    }
    const title=page.querySelector('.ad-heading');
    title.querySelector('h2').id='ad-date';
    heading.replaceChildren(...title.childNodes);
    title.remove();
    // El control tanca la llista de notícies i precedeix la nota de context, si n’hi ha.
    page.querySelector('.ad-note,.ad-back').before(toggle);
    const extras=Array.from(page.querySelectorAll('.ad-extra'));
    extras.forEach((extra,i)=>extra.id='ad-extra-'+i);
    if(extras.length) toggle.setAttribute('aria-controls',extras.map(extra=>extra.id).join(' '));
    else toggle.removeAttribute('aria-controls');
    content.replaceChildren(page);
    expand(!!target?.closest('.ad-extra'));
    previous.disabled=i===0;
    next.disabled=i===pages.length-1;
    if(!reader.open) reader.showModal();
    readFrom(target);
    history.replaceState(history.state,'',target?hash:links[i].hash);
  }

  function indexFor(hash) {
    const target=document.getElementById(hash.slice(1));
    return pages.indexOf(target?.closest('.ad-day'));
  }
  for(const anchor of document.querySelectorAll('.advent a[href^="#dia-"]'))
    anchor.setAttribute('aria-haspopup','dialog');
  function followLink(event) {
    const anchor=event.target.closest('a[href^="#dia-"]');
    if(!anchor || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const i=indexFor(anchor.hash);
    if(i<0) return;
    event.preventDefault();
    openDay(i,anchor,anchor.hash);
  }
  document.querySelector('.advent').addEventListener('click',followLink);
  content.addEventListener('click',followLink);
  previous.addEventListener('click',()=>advance(-1));
  next.addEventListener('click',()=>advance(1));
  // Interceptem tant la creu com Esc abans que el navegador retiri el diàleg.
  function dismiss(event) {
    event.preventDefault();
    openDay(null);
  }
  reader.addEventListener('cancel',dismiss);
  reader.querySelector('form').addEventListener('submit',dismiss);
  reader.addEventListener('click',event=>{
    if(event.target!==reader||busy) return;
    const box=reader.getBoundingClientRect();
    if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) dismiss(event);
  });
  function followHash() {
    const i=indexFor(location.hash);
    if(i>=0) openDay(i,undefined,location.hash);
    else if(reader.open) openDay(null);
  }
  window.addEventListener('hashchange',followHash);
  // En recarregar, el navegador busca primer l’àncora de la versió sense scripts.
  // Obrim després perquè no desplaci la lectura fora del diàleg.
  if(document.readyState==='complete') followHash();
  else window.addEventListener('pageshow',followHash,{once:true});
})();
