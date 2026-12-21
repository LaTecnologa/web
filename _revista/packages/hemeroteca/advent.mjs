import {adventStyles,promoStyles,stripStyles} from './advent-styles.mjs';

export const adventPath='/advent/';
export const adventTitle='Calendari d’advent dels ciberatacs';
export const newsKinds={esdeveniment:'Esdeveniments',anunci:'Anuncis'};
export const factKinds={vulnerabilitat:'Vulnerabilitat',ciberatac:'Ciberatac',filtració:'Filtració'};
export const aiKinds={atac:'IA observada en l’atac',atribució:'IA segons l’entitat afectada',indicis:'Indicis d’IA en l’atac',recerca:'IA en la recerca'};
export const sourceKinds={original:'Font original','primera-ma':'De primera mà',context:'Context',propi:'A La Tecnòloga'};
const impact=['','Baixa','Moderada','Alta','Crítica'];

export const madrid=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'});
// Tot el desembre de 2026, Europe/Madrid és CET (UTC+1).
const openings=Array.from({length:31},(_,i)=>Date.parse('2026-12-'+String(i+1).padStart(2,'0')+'T08:00:00+01:00'));
export function calendarAt(entries,now=new Date()) {
  const days={};
  for(let day=1;day<=31 && openings[day-1]<=now;day++) days[day]=entries[day]??[];
  return {days};
}

export function adventStrip() {
  return `<style>${stripStyles}</style><a class="ad-strip" href="${adventPath}">
    <strong>Enguany, el tió demana doble autenticació.</strong>
    <span>Obre el calendari d’advent dels ciberatacs</span>
  </a>`;
}

export function adventPromo() {
  return `<style>${promoStyles}</style><section><h2>Especial de Nadal</h2>
    <a class="ad-promo" href="${adventPath}">
      <strong>Calendari d’advent <em>dels ciberatacs</em></strong>
      <span>El tió també ha canviat la contrasenya.</span>
      <b>Obre el calendari</b>
    </a></section>`;
}

const festive={24:'Nit de Nadal',25:'Nadal',26:'Sant Esteve',28:'Sants Innocents',31:'Cap d’any'};

// La barreja és sempre la mateixa, també als exemplars estàtics i sense JavaScript.
// Cada nivell de gravetat aporta una unitat de superfície. El lector mostra el mateix màxim.
const order=[14,3,26,8,19,1,25,11,30,6,16,24,9,21,4,28,2,18,23,12,7,31,15,5,27,17,10,29,20,13,22];
function windows(peaks) {
  const places=[];
  let seed=202612;
  const doors=order.map(day=>{
    seed=seed*16807%2147483647;
    const weight=peaks.has(day)?peaks.get(day)||1:1+seed/2147483647*3;
    return {day,weight};
  });
  // Provem els tres talls més equilibrats. Si una porta no arriba als 25 px,
  // agrupem pesos semblants per conservar-ne la superfície i facilitar el toc.
  function layout(width,height,prefix) {
    const rects=[];
    function split(items,x,y,w,h,min) {
      if(Math.min(w,h)<min) return false;
      if(items.length===1) {
        rects[items[0].day]=[x/width,y/height,w/width,h/height];
        return true;
      }
      const total=items.reduce((s,item)=>s+item.weight,0);
      let left=0;
      const cuts=items.slice(0,-1).map(({weight},i)=>{
        left+=weight;
        return {mid:i+1,share:left/total};
      });
      cuts.sort((a,b)=>Math.abs(a.share-.5)-Math.abs(b.share-.5));
      return cuts.slice(0,3).some(({mid,share})=>{
        const a=items.slice(0,mid),b=items.slice(mid);
        return w>h?
          split(a,x,y,w*share,h,min)&&split(b,x+w*share,y,w*(1-share),h,min):
          split(a,x,y,w,h*share,min)&&split(b,x,y+h*share,w,h*(1-share),min);
      });
    }
    if(!split(doors,0,0,width,height,25)) {
      const grouped=[...doors].sort((a,b)=>a.weight-b.weight);
      if(!split(grouped,0,0,width,height,25)) split(grouped,0,0,width,height,0);
    }
    rects.forEach((rect,day)=>{
      const values=rect.map((n,i)=>'--'+prefix+'xywh'[i]+':'+Number((100*n).toFixed(4))+'%');
      (places[day]??=[]).push(...values);
    });
  }
  // Mides interiors de la caixa als extrems petits de cada disseny (801 i 320 px).
  layout(424,252,'');
  layout(296,482,'m');
  return places;
}

function door(day,available,place) {
  const name=day+' de desembre'+(festive[day]?', '+festive[day]:'');
  const label=available?'Obre el '+name:name+', encara tancada';
  const panel=[0,5,2,2,1,8,4,2,6,5,0,7,8,1,2,4,7,5,8,0,0,1,6,4,1,8,0,5,6,7,4][day-1];
  const attrs=`class="ad-door" data-panel="${panel}" style="${place.join(';')}"`;
  const face=`<span class="ad-leaf" aria-hidden="true">
    <strong>${day}</strong>
    ${available?'':'<i class="ad-lock"></i>'}
    </span>`;
  return available
    ? `<a ${attrs} aria-label="${label}" href="#dia-${day}">${face}</a>`
    : `<span ${attrs} role="img" aria-label="${label}" title="S’obre el ${day} de desembre">${face}</span>`;
}

// L’ordre de redacció fixa els enllaços. El de lectura pot variar amb la gravetat.
function readingOrder(days) {
  const cases=new Map(),groups=new Map();
  for(const [date,entries] of Object.entries(days)) {
    const repetitions=new Map(),byKind=new Map();
    for(const item of entries) {
      const {caseId,news}=item;
      const n=(repetitions.get(caseId)??0)+1;
      repetitions.set(caseId,n);
      const id='dia-'+date+'-'+(caseId??'nota')+'-'+n;
      const entry={...item,id,date};
      if(caseId) {
        if(!cases.has(caseId)) cases.set(caseId,[]);
        cases.get(caseId).push(entry);
      }
      if(!byKind.has(news)) byKind.set(news,[]);
      byKind.get(news).push(entry);
    }
    const sections=[];
    for(const [news,items] of byKind) {
      items.sort((a,b)=>b.severity-a.severity);
      sections.push({news,items,top:items[0].severity??0});
    }
    groups.set(Number(date),sections.sort((a,b)=>b.top-a.top));
  }
  return {groups,cases};
}

const eventDate=new Intl.DateTimeFormat('ca-ES',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const newsLabel={esdeveniment:'Esdeveniment',anunci:'Anunci'};
const severityLabel=(n,short=false)=>`<span class="ad-severity ad-s${n}"><i aria-hidden="true"></i>${short?impact[n]:'Gravetat '+impact[n].toLowerCase()}</span>`;
const quantity=(n,one,many)=>n+' '+(n===1?one:many);
const storyCount=n=>quantity(n,'notícia','notícies');
const facts={ciberatac:'ciberatacs',filtració:'filtracions',vulnerabilitat:'vulnerabilitats'};

// Cada cas aporta el fet i la gravetat de la seva notícia més greu. En els empats preval la primera.
function dayOverview(items,groups,peak,esc) {
  if(items.length<2) return '';
  const singleGroup=peak && groups.length===1;
  const total=singleGroup?items.length+' '+newsKinds[groups[0].news].toLowerCase():storyCount(items.length);
  const index=items.length>3?`<details class="ad-index"><summary>${total}<span class="h-visually-hidden">, índex de titulars</span></summary>
    ${groups.map(({news,items})=>`${singleGroup?'':'<strong>'+(newsKinds[news]??'Novetats')+'</strong>'}
      <ol>${items.map(item=>storyLink(item,esc,true)).join('')}</ol>`).join('')}</details>`:`<strong>${total}</strong>`;
  if(!peak) return index;
  const incidents=new Map();
  for(const item of items) {
    const previous=incidents.get(item.caseId);
    if(!previous || previous.severity<item.severity) incidents.set(item.caseId,item);
  }
  const cases=[...incidents.values()];
  const distinct=cases.length<items.length?`<strong>${quantity(cases.length,'cas','casos')}</strong>`:'';
  const kinds=Object.entries(facts).map(([fact,plural])=>{
    const n=cases.filter(item=>item.fact===fact).length;
    return n?`<span>${quantity(n,fact,plural)}</span>`:'';
  }).join('');
  const counts=[4,3,2,1].map(level=>{
    const n=cases.filter(item=>item.severity===level).length;
    return n?`<span class="ad-s${level}">${impact[level]} <b>${n}</b></span>`:'';
  }).join('');
  const news=groups.map(group=>quantity(group.items.length,newsLabel[group.news],newsKinds[group.news]).toLowerCase()).join(' i ');
  return `<div class="ad-overview">
    <div class="ad-totals">${index}${singleGroup?'':`<span>${news}</span>`}</div>
    <div class="ad-key"><div class="ad-facts">${distinct}${kinds}</div><div class="ad-levels">${counts}</div></div>
  </div>`;
}

function metadata(item,single) {
  if(!item.news) return '';
  const {severity,occurredOn}=item;
  const date=occurredOn && item.news==='anunci'
    ? `<span>Fet del <time datetime="${occurredOn}">${eventDate.format(new Date(occurredOn))}</time></span>`:'';
  const news=newsLabel[item.news],fact=factKinds[item.fact];
  const labels=single?`1 ${news.toLowerCase()} · 1 ${fact.toLowerCase()}`:`${news} · ${fact}`;
  return `<div class="ad-meta">
    <strong>${labels}</strong>${single?'':severityLabel(severity,true)}
    ${item.ai?`<span class="ad-ai">${aiKinds[item.ai]}</span>`:''}${date}</div>`;
}

function story(item,cases,esc,single) {
  const sources=item.sources.map(({url,label,kind})=>{
    if(!/^https:\/\//.test(url)) throw new TypeError('Font del calendari invàlida.');
    const role=kind?`<b>${sourceKinds[kind]}</b> `:'';
    return `<li>${role}<a href="${esc(url)}" rel="noreferrer">${esc(label)}</a></li>`;
  });
  const related=cases.get(item.caseId)?.filter(other=>other!==item)??[];
  const timeline=related.length?`<details class="ad-related"><summary>Més sobre el mateix cas (${related.length})</summary>
    <ol>${related.map(other=>storyLink(other,esc)).join('')}</ol></details>`:'';
  return `<article id="${esc(item.id)}">${metadata(item,single)}
    <h4>${esc(item.title)}</h4><p>${esc(item.summary)}</p><p>${esc(item.local)}</p>
    <ul class="ad-sources">${sources.join('')}</ul>${timeline}</article>`;
}

function storyGroup({news,items},peak,cases,esc,single) {
  const top=items.filter(item=>!peak || item.severity===peak);
  const rest=items.slice(top.length);
  const render=entries=>entries.map(item=>story(item,cases,esc,single)).join('');
  // Sense JavaScript cada bloc té el seu desplegable nadiu i conserva les àncores.
  const more=rest.length?`<details class="ad-extra"><summary>${storyCount(rest.length)} més de menys severitat</summary>${render(rest)}</details>`:'';
  return `<section class="ad-group"><h3 class="h-visually-hidden">${newsKinds[news]??'Novetats'}</h3>
    ${render(top)}${more}</section>`;
}

function storyLink(item,esc,index=false) {
  const intro=index?(item.severity?severityLabel(item.severity):''):`<b>${item.date} des. · ${newsLabel[item.news]}</b>`;
  return `<li><a href="#${esc(item.id)}">${intro} ${esc(item.title)}</a></li>`;
}

// Les guies i els balanços no són incidents. També respecten l’obertura de la finestreta.
const context={
  15:`<h3>Quantes notificacions hi ha?</h3>
    <p>L’Agència Espanyola de Protecció de Dades ha rebut més de 7.500 notificacions de violacions de dades personals en dotze mesos.
    Només a l’octubre en va rebre 1.576, més de cinc vegades les de l’octubre del 2025.
    L’Agència atribueix part de l’augment de la rapidesa i la complexitat dels atacs a la IA. No quantifica en quants hi ha intervingut.</p>
    <a href="https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/aepd-recuerda-necesidad-reforzar-medidas-seguridad-ante-incremento-brechas-datos-personales" rel="noreferrer">AEPD · Balanç del 15 de desembre</a>`,
  19:`<h3>Has rebut un missatge sospitós?</h3>
    <p>L’Agència de Ciberseguretat de Catalunya ha estrenat un assistent d’IA al web i a WhatsApp. Li pots mostrar una captura del missatge perquè t’expliqui quins indicis d’estafa hi veu i què pots fer.
    Segons l’Agència, el servei elimina les dades personals de la consulta abans d’analitzar-la.</p>
    <a href="https://ciberseguretat.gencat.cat/ca/actualitat/noticies/2026/assistent-IA-per-prevenir-estafes-digitals-protegir-ciutadania" rel="noreferrer">Agència de Ciberseguretat de Catalunya · Anunci del 19 de desembre</a>
    <a href="https://ciberseguretat.gencat.cat/ca/assistent-ciberseguretat" rel="noreferrer">Consulta l’assistent</a>`
};

function guide(cases,days,esc) {
  const stories=Array.from(cases.values()).flat().sort((a,b)=>a.date-b.date);
  const lists=Object.entries(aiKinds).map(([key,title])=>{
    const items=stories.filter(item=>item.ai===key);
    return items.length?`<h3>${title}</h3><ol>${items.map(item=>storyLink(item,esc)).join('')}</ol>`:'';
  }).join('');
  return `<div class="ad-guide">
    ${lists?`<details><summary>Quin paper hi té la intel·ligència artificial?</summary>
    <p>En alguns atacs s’ha pogut observar l’ús d’agents d’IA. En d’altres, l’atribució prové de l’entitat afectada o només hi ha indicis.
    Els investigadors també fan servir la IA per trobar fallades. Això, per si sol, no diu com s’ha produït un atac.</p>
    ${days[15]?.length?'<p><a href="#dia-15-context">Què ens diuen les xifres de Protecció de Dades?</a></p>':''}
    ${lists}</details>`:''}
    <details><summary>Com llegim les dates i la gravetat?</summary>
      <p>Un <b>esdeveniment</b> passa aquell dia. Un <b>anunci</b> explica què s’ha fet públic, encara que el fet sigui anterior.
      Seguim per separat les vulnerabilitats, els ciberatacs i les filtracions. Un mateix cas pot tenir diverses novetats.
      La data que mana és la de Barcelona.</p>
      <p>Valorem l’impacte de cada novetat sobre les persones i els serveis. Per a les vulnerabilitats també considerem el risc que s’aprofitin.
      La gravetat del dia és la de la notícia més greu. D’entrada veus totes les que tenen aquest nivell.
      El resum inclou les notícies plegades. Per comptar els casos per tipus de fet i gravetat, ens quedem amb la notícia més greu de cada cas aquell dia. Si empaten, comptem la primera.</p>
      <ul>${['Efecte limitat o servei restablert','Risc de frau o interrupció parcial','Dades sensibles, risc greu o afectació àmplia','Serveis essencials en perill o atacs massius en curs']
        .map((label,i)=>`<li>${severityLabel(i+1)} ${label}</li>`).join('')}</ul>
    </details></div>`;
}

export function adventPage({days,live=false},esc) {
  const dates=Array.from({length:31},(_,i)=>i+1);
  const available=dates.filter(day=>days[day]);
  const last=available.at(-1);
  const next=live && openings[available.length];
  const refresh=next?' data-opens-in="'+Math.max(0,next-Date.now())+'"':'';
  const {groups,cases}=readingOrder(days);
  const peaks=new Map(available.map(day=>[day,days[day].every(item=>item.severity)?groups.get(day)[0]?.top:0]));
  const places=windows(peaks);
  const all=Object.values(days).flat(),count=all.length;
  const caseCount=all.every(item=>item.caseId)?' · '+quantity(cases.size,'cas','casos'):'';
  const sections=available.map(day=>{
    const title=day+' de desembre'+(festive[day]?' · '+festive[day]:'');
    const blocks=groups.get(day);
    const peak=peaks.get(day);
    const entries=blocks.map(group=>storyGroup(group,peak,cases,esc,days[day].length===1)).join('');
    return `<section class="ad-day" id="dia-${day}">
      <div class="ad-heading"><h2>${title}</h2>${peak?severityLabel(peak):''}</div>
      ${dayOverview(days[day],blocks,peak,esc)}
      ${entries||'<p>La redacció encara no té cap novetat contrastada per a aquest dia.</p>'}
      ${entries && context[day]?`<aside class="ad-note" id="dia-${day}-context">${context[day]}</aside>`:''}
      <a class="ad-back" href="#finestretes">Torna al calendari</a></section>`;
  });
  return `<style>${adventStyles}</style>
    <div class="advent">
      <div class="ad-room" id="finestretes">
        <div class="ad-scene">
          <canvas aria-hidden="true" width="1536" height="1024"></canvas>
          <div class="ad-intro">
            <p class="ad-kicker">Desembre 2026</p>
            <h1>Calendari d’advent <em>dels ciberatacs</em></h1>
            <div class="ad-tools">
              ${count?`<span>${storyCount(count)}${caseCount}</span>`:''}
              ${last?`<a href="#dia-${last}">Obre el ${last} de desembre</a>`:''}
            </div>
          </div>
          <button class="ad-motion" type="button" hidden aria-label="Atura les animacions"></button>
        </div>
        <div class="ad-case"><nav class="ad-grid" aria-label="Finestretes de desembre">${dates.map(day=>door(day,days[day],places[day])).join('')}</nav></div>
      </div>
      <div class="h-wrap">
        <p>${next?'Cada dia a les 8 del matí, hora de Barcelona, s’obre una nova finestreta.':'Obre una finestreta per descobrir què s’ha sabut aquell dia.'}</p>
        ${guide(cases,days,esc)}
      </div>
    </div>
    <div class="ad-stories">${sections.join('')}</div>
    <dialog id="ad-reader" aria-labelledby="ad-date">
      <form method="dialog"><div class="ad-heading" aria-live="polite"></div><button aria-label="Tanca la finestreta"></button></form>
      <div class="ad-content">
        <button class="ad-toggle" hidden aria-expanded="false"></button>
      </div>
      <nav aria-label="Navega pel calendari">
        <button data-step="-1" aria-label="Dia anterior"><span>Dia anterior</span></button>
        <button data-step="1" aria-label="Dia següent"><span>Dia següent</span></button>
      </nav>
    </dialog>
    <script defer src="/marca/advent-escena.js"></script>
    <script defer src="/marca/advent-lector.js"${refresh}></script>`;
}
