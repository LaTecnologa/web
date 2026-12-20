// Sense dialog, els enllaços porten al relat complet, en ordre de data.
(() => {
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
  const [previous,next]=reader.querySelectorAll('[data-step]');
  let index=-1;
  let opener;
  stories.hidden=true;

  function openDay(i,trigger) {
    if(!pages[i]) return;
    if(!reader.open) opener=trigger||links[i];
    links[index]?.classList.remove('opening');
    index=i;
    const link=links[i];
    link.classList.add('seen','opening');
    const page=pages[i].cloneNode(true);
    page.removeAttribute('id');
    const heading=page.querySelector('h2');
    heading.id='ad-date';
    content.replaceChildren(page);
    previous.disabled=i===0;
    next.disabled=i===pages.length-1;
    if(!reader.open) reader.showModal();
    reader.scrollTop=0;
    heading.focus({preventScroll:true});
    history.replaceState(history.state,'',link.hash);
  }

  for(const anchor of document.querySelectorAll('.advent a[href^="#dia-"]')) {
    anchor.setAttribute('aria-haspopup','dialog');
    anchor.addEventListener('click',event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openDay(pages.findIndex(page=>'#'+page.id===anchor.hash),anchor);
    });
  }
  previous.addEventListener('click',()=>openDay(index-1));
  next.addEventListener('click',()=>openDay(index+1));
  reader.addEventListener('click',event=>{
    if(event.target!==reader) return;
    const box=reader.getBoundingClientRect();
    if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) reader.close();
  });
  reader.addEventListener('close',()=>{
    if(reader.open) return;
    links[index]?.classList.remove('opening');
    history.replaceState(history.state,'',location.pathname+location.search);
    if(document.activeElement===document.body) opener?.focus();
  });
  function followHash() {
    const i=links.findIndex(link=>link.hash===location.hash);
    if(i>=0) openDay(i);
    else if(reader.open) reader.close();
  }
  window.addEventListener('hashchange',followHash);
  followHash();
})();
