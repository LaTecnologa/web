import {adventStyles,promoStyles} from './advent-styles.mjs';

export const adventPath='/advent/';
export const adventTitle='Calendari d’advent dels ciberatacs';

export const madrid=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'});
export function calendarAt(entries,now=new Date()) {
  const date=madrid.format(now);
  const today=date.startsWith('2026-12-')?Number(date.slice(-2)):null;
  const through=today??(date<'2026-12-01'?0:31);
  const days={};
  for(let day=1;day<=through;day++) days[day]=entries[day]??[];
  return {days};
}

export function adventPromo() {
  return `<style>${promoStyles}</style><section><h2>Especial de Nadal</h2>
    <a class="ad-promo" href="${adventPath}">
      <span class="ad-baubles" aria-hidden="true"><i></i><i></i><i></i></span>
      <strong>Calendari d’advent <em>dels ciberatacs</em></strong>
      <span>El tió també ha canviat la contrasenya.</span>
      <b>Obre el calendari</b>
    </a></section>`;
}

// Dibuix de paper retallat. Les figures són decoratives i el contingut es pot llegir sense scripts.
const tio=`<div class="ad-tio" aria-hidden="true">
  <i class="ad-spark">✦</i><i class="ad-spark">✦</i><i class="ad-spark">✧</i>
  <div class="ad-log"></div><div class="ad-quilt"></div>
  <div class="ad-face"><i></i><b></b></div><div class="ad-hat"></div>
  <div class="ad-laptop"><i class="ad-lock"></i></div></div>`;
const ornaments=['fir','parcel','ball','heart','star','candle','sock','mail'];
const festive={24:'Nit de Nadal',25:'Nadal',26:'Sant Esteve',28:'Sants Innocents',31:'Cap d’any'};

function door(day,available) {
  const name=day+' de desembre'+(festive[day]?', '+festive[day]:'');
  const label=available?'Obre el '+name:name+', encara tancada';
  const face=`<span class="ad-leaf" aria-hidden="true">
    <strong>${day}</strong>
    <i class="ad-${available?ornaments[(day-1+Math.floor((day-1)/8)*3)%8]:'lock'}"></i>
    </span>`;
  return available
    ? `<a class="ad-door" aria-label="${label}" href="#dia-${day}">${face}</a>`
    : `<span class="ad-door" role="img" aria-label="${label}" title="S’obre el ${day} de desembre">${face}</span>`;
}

function story(item,esc) {
  const sources=item.sources.map(({url,label})=>{
    if(!/^https:\/\//.test(url)) throw new TypeError('Font del calendari invàlida.');
    return `<a href="${esc(url)}" rel="noreferrer">${esc(label)}</a>`;
  });
  return `<article><h3>${esc(item.title)}</h3><p>${esc(item.summary)}</p>
    <p>${esc(item.local)}</p><p class="ad-sources">${sources.join(' · ')}</p></article>`;
}

export function adventPage({days},esc) {
  const dates=Array.from({length:31},(_,i)=>i+1);
  const available=dates.filter(day=>days[day]);
  const last=available.at(-1);
  const sections=available.map(day=>{
    const title=day+' de desembre'+(festive[day]?' · '+festive[day]:'');
    const entries=days[day].map(item=>story(item,esc)).join('');
    return `<section class="ad-day" id="dia-${day}" tabindex="-1">
      <h2 tabindex="-1">${title}</h2>
      ${entries||'<p>La redacció encara no té cap novetat contrastada per a aquest dia.</p>'}
      <a class="ad-back" href="#finestretes">Torna al calendari</a></section>`;
  });
  return `<style>${adventStyles}</style>
    <div class="advent"><div class="h-wrap">
      <div class="ad-intro"><div>
        <p class="ad-kicker">Especial de Nadal <span>✦</span> Desembre 2026</p>
        <h1>Calendari d’advent <em>dels ciberatacs</em></h1>
        <p>Al tió, galetes. Al navegador, només les justes.</p>
      </div>${tio}</div>
      <div class="ad-tools" id="finestretes">
        <p>Obre una finestreta per descobrir què s’ha sabut aquell dia.</p>
        ${last?`<a href="#dia-${last}">Obre el ${last} de desembre</a>`:''}
      </div>
      <nav class="ad-grid" aria-label="Finestretes de desembre">${dates.map(day=>door(day,days[day])).join('')}</nav>
      <p class="ad-note">Seguim les filtracions de dades, els atacs i les vulnerabilitats des de Catalunya.
      Cada data indica quan es va fer pública la novetat. L’incident pot haver passat abans.</p>
    </div></div>
    <div class="ad-stories">${sections.join('')}</div>
    <dialog id="ad-reader" aria-labelledby="ad-date">
      <form method="dialog"><button aria-label="Tanca la finestreta">×</button></form>
      <div class="ad-content"></div>
      <nav aria-label="Canvia de dia"><button data-step="-1">Dia anterior</button><button data-step="1">Dia següent</button></nav>
    </dialog>
    <script defer src="/marca/advent.js"></script>`;
}
