import {adventPath,adventTitle,adventPromo,adventStrip,adventPage} from './advent.mjs';
import {archiveURL} from '../editorial/schema.mjs';
import {marca, rutaTargeta} from './targetes.mjs';
import { styles, compactHeaderStyles } from './styles.mjs';
import { infoPages, consentPanel } from './info.mjs';

const sections = [
  {label:'Notícies',slug:'noticies'}, {label:'Anàlisis',slug:'analisis'},
  {label:'A fons',slug:'a-fons'}, {label:'Diàlegs',slug:'dialegs'},
];
const menuTopics = ['intelligencia-artificial','ciberseguretat','privadesa','fake-news','societat','software','recerca','filosofia','llibres'];
const historicalLeads = [
  '/2020/09/28/que-es-la-mineria-de-dades/',
  '/2020/09/18/teresa-lopez-pellisa-enderrocant-masclisme-cibercultura/',
  '/2020/09/08/com-aprenen-les-maquines/',
];
const historicalFeatures = [
  '/2020/09/18/teresa-lopez-pellisa-enderrocant-masclisme-cibercultura/',
  '/2020/08/10/art-i-robots/',
  '/2020/06/14/silvia-puglisi-the-tor-project/',
];
const slogan = 'La revista tecnològica digital en català';
const dates = new Intl.DateTimeFormat('ca-ES',{ dateStyle:'long',timeZone:'UTC' });
const months = new Intl.DateTimeFormat('ca-ES',{ month:'long',year:'numeric',timeZone:'UTC' });
const sortLabels = new Intl.Collator('ca',{sensitivity:'base'});
const entities = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);
const categoryPath = slug => '/category/' + slug + '/';
const topicPath = slug => '/tag/' + slug + '/';
const dateText = value => dates.format(new Date(value.slice(0,10)+'T12:00:00Z'));
const monthText = value => months.format(new Date(value+'-01T12:00:00Z'));
const intro = article => article.summary || article.lead || '';
function excerpt(article,limit) {
  const text = intro(article).trim();
  if (text.length <= limit) return text;
  return text.slice(0,limit+1).replace(/\s+\S*$/,'').replace(/[,;:]$/,'')+'…';
}
function articleCategories(article) {
  if (article.categories?.length) return article.categories;
  return sections.filter(section=>(article.genres??[article.genre]).includes(section.label));
}
function genre(article) {
  return article.genre || articleCategories(article)[0]?.label || '';
}
function pagePath(path,number) {
  return number===1?path:path+'page/'+number+'/';
}
function meta(article) {
  const when=article.date ? '<time datetime="'+escape(article.date)+'">'+escape(dateText(article.date))+'</time>' : '';
  const author=article.byline ? '<b>'+escape(article.byline)+'</b>' : '';
  return '<div class="h-meta">'+[when,author].filter(Boolean).join(' · ')+'</div>';
}
function photo(image,css='',eager=false,decorative=false) {
  if(!image?.src) return '';
  return '<img class="'+css+'" src="'+escape(image.src)+'" alt="'+escape(decorative?'':image.alt)+'" decoding="async" loading="'+(eager?'eager':'lazy')+'"'+(image.width && image.height?' width="'+Number(image.width)+'" height="'+Number(image.height)+'"':'')+'>';
}
function social() {
  return '<ul class="h-social"><li><a href="https://x.com/latecnologa" aria-label="La Tecnòloga a X">𝕏</a></li><li><a href="https://www.instagram.com/latecnologa/" aria-label="La Tecnòloga a Instagram"><span class="h-insta" aria-hidden="true"></span></a></li></ul>';
}
function navLinks(path,topics,desktop) {
  const entries=[{label:'Portada',href:'/'},...sections.map(s=>({label:s.label,href:categoryPath(s.slug)})),{label:'Temes',href:'/temes/'},{label:'Qui som?',href:'/qui-som/'}];
  return entries.map(({label,href})=>{
    const current=path===href?' aria-current="page"':'';
    const drop=desktop && href==='/temes/' && topics.length;
    const sub=drop?'<ul class="h-drop">'+topics.map(t=>'<li><a href="'+topicPath(t.slug)+'">'+escape(t.label)+'</a></li>').join('')+'</ul>':'';
    const link='<a href="'+href+'"'+current+'>'+label+'</a>';
    return desktop?'<li'+(drop?' class="h-hastopics"':'')+'>'+link+sub+'</li>':link;
  }).join('');
}
function header(path,topics) {
  return '<header><details class="h-mobile"><summary><span class="h-burger" aria-hidden="true"></span>Menú</summary><nav aria-label="Navegació mòbil">'+navLinks(path,topics,false)+'</nav></details>'+
    '<div class="h-brand"><a href="/" aria-label="La Tecnòloga, portada"><img src="/marca/capcalera.png" width="2000" height="405" alt="La Tecnòloga"></a><p>'+slogan+'</p></div>'+
    '<nav class="h-nav" aria-label="Navegació principal"><div class="h-wrap h-nav-inner"><ul class="h-nav-list">'+navLinks(path,topics,true)+'</ul>'+social()+'</div></nav></header>';
}
function footer() {
  return '<footer class="h-foot"><div class="h-wrap h-foot-grid">'+
    '<section class="h-foot-about"><h2>La Tecnòloga</h2><p>La Tecnòloga escriu el present mirant l’endemà. Es capbussa en la vida que batega a la xarxa. Desxifra un món en constant transformació, mentre les lleis, l’ètica i el debat públic no li segueixen el ritme. Informa i, alhora, planteja preguntes fonamentals: cap a on anem? I, sobretot, cap a on volem anar?</p></section>'+
    '<section><h2>Seccions</h2><ul class="h-foot-links">'+sections.map(s=>'<li><a href="'+categoryPath(s.slug)+'">'+s.label+'</a></li>').join('')+'<li><a href="/temes/">Temes</a></li><li><a href="/hemeroteca/">Hemeroteca</a></li></ul></section>'+
    '<section><h2>Segueix-nos</h2><ul class="h-foot-links"><li><a href="https://x.com/latecnologa">X</a></li><li><a href="https://www.instagram.com/latecnologa/">Instagram</a></li><li><a href="/rss.xml">Canal RSS</a></li><li><a href="/qui-som/">Qui som?</a></li><li><a href="mailto:redaccio@tecnologa.cat">redaccio@tecnologa.cat</a></li></ul></section></div>'+
    '<div class="h-foot-floor"><div class="h-wrap"><span>© La Tecnòloga</span><a href="/avis-legal/">Avís legal</a><a href="/privacitat/">Privacitat</a><a href="/politica-de-galetes/">Política de galetes</a><a href="/politica-de-galetes/#preferencies" data-cookie-settings>Configura les galetes</a></div></div></footer>';
}
function imageMetadata(image) {
  const url = new URL(rutaTargeta(image.src),archiveURL).href;
  const alt = escape(image.alt);
  return '<meta property="og:image" content="'+url+'"><meta property="og:image:type" content="image/jpeg">'+
    '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'+
    '<meta property="og:image:alt" content="'+alt+'"><meta name="twitter:card" content="summary_large_image">'+
    '<meta name="twitter:image" content="'+url+'"><meta name="twitter:image:alt" content="'+alt+'">';
}
function documentPage(ctx,path,title,description,content,image) {
  const compactHeader=ctx.byPath.has(path) || path===adventPath;
  const pageStyles=path==='/' ? carouselStyles(ctx.home?.groups[0].slots.length??3) : compactHeader ? compactHeaderStyles : '';
  const label=title==='Portada'?'La Tecnòloga · '+slogan:escape(title)+' · La Tecnòloga';
  return '<!doctype html><html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+label+'</title><meta name="description" content="'+escape(description || slogan)+'"><meta property="og:title" content="'+label+'"><meta property="og:description" content="'+escape(description || slogan)+'">'+(image ? imageMetadata(image) : '')+'<link rel="icon" type="image/png" sizes="64x64" href="/marca/favicon.png"><link rel="apple-touch-icon" href="/marca/favicon.png"><link rel="alternate" type="application/rss+xml" href="/rss.xml" title="RSS de La Tecnòloga"><style>'+styles+pageStyles+'</style></head><body><a class="h-skip" href="#contingut">Salta al contingut</a>'+header(path,ctx.menuTopics)+'<main id="contingut">'+content+'</main>'+footer()+consentPanel(ctx.consent)+'</body></html>';
}
function topicLinks(topics) {
  return '<ul class="h-pills">'+topics.map(t=>'<li><a href="'+topicPath(t.slug)+'">'+escape(t.label)+'</a></li>').join('')+'</ul>';
}
function sidebar(ctx) {
  return '<aside class="h-side" aria-label="Més de La Tecnòloga">'+
    (ctx.adventLink ? adventPromo() : ctx.bruixolaURL ? '<section><h2>Brúixola electoral</h2>'+
    '<a class="h-banner" href="'+escape(ctx.bruixolaURL)+'"><span class="h-needle" aria-hidden="true"></span><strong>Brúixola 29N</strong><span class="h-banner-sub">Consulta i compara les propostes electorals.</span><span class="h-banner-action">Obre la Brúixola</span></a></section>' : '')+
    (ctx.menuTopics.length?'<section><h2>Temes</h2>'+topicLinks(ctx.menuTopics)+'</section>':'')+
    '<section><h2>Segueix La Tecnòloga</h2><ul class="h-sidelines"><li><a href="https://x.com/latecnologa">@latecnologa a X</a></li><li><a href="https://www.instagram.com/latecnologa/">La Tecnòloga a Instagram</a></li><li><a href="/rss.xml">Llegeix-nos per RSS</a></li></ul></section>'+
    (ctx.months.length?'<section><h2>Hemeroteca</h2><ul class="h-months">'+ctx.months.slice(0,4).map(m=>'<li><a href="/'+m.replace('-','/')+'/">'+escape(monthText(m))+'</a></li>').join('')+'</ul><a href="/hemeroteca/">Tota l’hemeroteca</a></section>':'')+'</aside>';
}
function columns(ctx,main) {
  return '<div class="h-columns"><div class="h-column">'+main+'</div>'+sidebar(ctx)+'</div>';
}
function chip(article) {
  return genre(article)?'<span class="h-chip">'+escape(genre(article))+'</span>':'';
}
function selected(all,paths,count,exclude=[]) {
  const first=paths.map(path=>all.find(a=>a.path===path)).filter(Boolean);
  return [...new Set([...first,...all])].filter(a=>!exclude.includes(a.path)).slice(0,count);
}
function carouselStyles(count) {
  return Array.from({length:count},(_,i)=>
    '.h-index-'+i+':checked~.h-slides .h-slide-'+i+'{display:grid}'+
    '.h-index-'+i+':checked~.h-dots label[for=h-radio-'+i+']:before{background:var(--accent)}'+
    '.h-index-'+i+':focus-visible~.h-dots label[for=h-radio-'+i+']{outline:3px solid #1670a8}'
  ).join('');
}
function hero(articles) {
  if(!articles.length) return '';
  if(articles.length===1){
    const a=articles[0];
    return '<article class="h-solo"><a href="'+escape(a.path)+'">'+photo(a.image,'',true,true)+'<div>'+chip(a)+'<h2>'+escape(a.title)+'</h2>'+meta(a)+'<p>'+escape(excerpt(a,220))+'</p></div></a></article>';
  }
  const inputs=articles.map((a,i)=>'<input type="radio" class="h-visually-hidden h-index-'+i+'" id="h-radio-'+i+'" name="h-hero" aria-label="'+escape(a.title)+'"'+(i===0?' checked':'')+'>').join('');
  const slides=articles.map((a,i)=>{
    function flank(delta) {
      const idx=(i+delta+articles.length)%articles.length;
      const next=articles[idx];
      return '<label class="h-flank '+(delta>0?'next':'previous')+'" for="h-radio-'+idx+'" title="'+escape(next.title)+'">'+photo(next.image,'',i===0,true)+'<span class="h-chevron" aria-hidden="true">'+(delta>0?'›':'‹')+'</span></label>';
    }
    return '<div class="h-slide h-slide-'+i+'">'+flank(-1)+'<a class="h-slide-main" href="'+escape(a.path)+'">'+photo(a.image,'',i===0,true)+'<div class="h-slide-caption">'+chip(a)+'<h2>'+escape(a.title)+'</h2>'+meta(a)+'<p>'+escape(excerpt(a,150))+'</p></div></a>'+flank(1)+'</div>';
  }).join('');
  const dots=articles.map((a,i)=>'<li><label for="h-radio-'+i+'" title="'+escape(a.title)+'"><span class="h-visually-hidden">'+escape(a.title)+'</span></label></li>').join('');
  return '<fieldset class="h-carousel"><legend class="h-visually-hidden">Tria la peça d’obertura</legend>'+inputs+'<div class="h-slides">'+slides+'</div><ul class="h-dots">'+dots+'</ul></fieldset>';
}
function features(articles) {
  if(!articles.length)return '';
  return '<section class="h-features"><div class="h-section-head"><h2>Destacats</h2></div><div class="h-feature-grid">'+articles.map(a=>a.image?.src?'<article><a class="h-feature" href="'+escape(a.path)+'">'+photo(a.image,'h-feature-image',false,true)+'<div class="h-feature-text">'+meta(a)+'<h3>'+escape(a.title)+'</h3></div></a><p class="h-features-intro">'+escape(excerpt(a,195))+'</p></article>':
    '<article class="h-feature-type"><p class="h-category-label">'+escape(genre(a))+'</p><h3><a href="'+escape(a.path)+'">'+escape(a.title)+'</a></h3>'+meta(a)+'<p>'+escape(excerpt(a,220))+'</p></article>').join('')+'</div></section>';
}
function line(a) {
  return '<article class="h-line'+(a.image?'':' no-img')+'">'+(a.image?'<a href="'+escape(a.path)+'" tabindex="-1" aria-hidden="true">'+photo(a.image,'',false,true)+'</a>':'')+'<div><h3><a href="'+escape(a.path)+'">'+escape(a.title)+'</a></h3>'+meta(a)+'</div></article>';
}
function sectionBlock(section,articles) {
  if(!articles.length)return '';
  const [first,...more]=articles;
  return '<section><div class="h-section-head"><h2>'+escape(section.label)+'</h2><a href="'+categoryPath(section.slug)+'">Totes les peces</a></div><div class="h-pair">'+
    '<article class="h-card"><a href="'+escape(first.path)+'">'+photo(first.image,'h-card-image',false,true)+'<h3>'+escape(first.title)+'</h3></a>'+meta(first)+'<p>'+escape(excerpt(first,300))+'</p></article>'+
    '<div>'+more.map(line).join('')+'</div></div></section>';
}
function home(ctx) {
  let leads,featured,blocks;
  if(ctx.home) {
    const {byPath}=ctx;
    const pieces=group=>group.slots.map(slot=>byPath.get(slot.path)).filter(Boolean);
    const [opening,highlights,...rest]=ctx.home.groups;
    leads=pieces(opening);
    featured=pieces(highlights);
    blocks=rest.map(group=>sectionBlock(sections.find(s=>s.slug===group.slug),pieces(group))).join('');
  } else {
    const candidates=ctx.featuredPaths?.map(path=>ctx.all.find(a=>a.path===path)).filter(Boolean);
    leads=candidates?candidates.filter(a=>a.image?.src).slice(0,3):selected(ctx.all.filter(a=>a.image?.src),historicalLeads,3);
    featured=candidates?candidates.filter(a=>a!==leads[0]):selected(ctx.all,historicalFeatures,3);
    blocks=sections.map(s=>sectionBlock(s,(ctx.categories.get(s.slug)?.articles??[]).slice(0,5))).join('');
  }
  return (ctx.adventLink ? adventStrip() : '')+
    '<div class="h-wrap h-home"><h1 class="h-visually-hidden">La Tecnòloga, portada</h1>'+hero(leads)+features(featured)+columns(ctx,blocks+'<p><a href="/hemeroteca/">Llegeix totes les peces de l’hemeroteca</a></p>')+'</div>';
}
function head(title,description='',crumb='') {
  return '<header class="h-page-head"><p class="h-breadcrumb"><a href="/">Portada</a>'+(crumb?' / '+crumb:'')+'</p><h1>'+escape(title)+'</h1>'+(description?'<p class="h-entry-sub">'+escape(description)+'</p>':'')+'</header>';
}
function pageContent(ctx,content) {
  return '<div class="h-wrap h-page">'+columns(ctx,content)+'</div>';
}
function articlePage(ctx,a) {
  const cats=articleCategories(a);
  const links=cats.map(c=>'<a href="'+categoryPath(c.slug)+'">'+escape(c.label)+'</a>').join(' · ');
  const topics=a.topics || [];
  // Les peces noves poden portar la fotografia dins d'un bloc amb el seu peu.
  const standalonePhoto=a.image && !(a.historical===false && a.bodyHtml.includes('src="'+escape(a.image.src)+'"'));
  const picture=standalonePhoto?'<figure class="h-lead-img">'+photo(a.image,'',true)+(a.image.credit?'<figcaption>'+escape(a.image.credit)+'</figcaption>':'')+'</figure>':'';
  const recent=a.historical===false;
  const brief=recent && a.brief ? '<section class="h-brief"><h2>En dues frases</h2><p>'+escape(a.brief)+'</p></section>' : '';
  const lead=recent && !a.subtitle && !brief && intro(a)?'<p class="h-story-lead">'+escape(intro(a))+'</p>':'';
  return pageContent(ctx,'<article lang="'+escape(a.language || 'ca')+'">'+head(a.title,recent?a.subtitle:'',links)+meta(a)+brief+lead+picture+'<div class="h-prose'+(recent?' h-prose-editorial':'')+'">'+a.bodyHtml+'</div>'+
    (topics.length?'<section class="h-article-tags"><h2>Temes</h2>'+topicLinks(topics)+'</section>':'')+'</article>');
}
function listCard(a) {
  return '<article class="h-listcard'+(a.image?'':' no-img')+'">'+(a.image?'<a href="'+escape(a.path)+'" tabindex="-1" aria-hidden="true">'+photo(a.image,'',false,true)+'</a>':'')+'<div><span class="h-category-label">'+escape(genre(a))+'</span><h2><a href="'+escape(a.path)+'">'+escape(a.title)+'</a></h2>'+meta(a)+'<p>'+escape(excerpt(a,360))+'</p></div></article>';
}
function pager(path,current,last) {
  if(last<2)return '';
  return '<nav class="h-pager" aria-label="Pàgines">'+Array.from({length:last},(_,i)=>i+1).map(n=>n===current?'<span aria-current="page" aria-label="Pàgina '+n+'">'+n+'</span>':'<a href="'+pagePath(path,n)+'" aria-label="Pàgina '+n+'">'+n+'</a>').join('')+'</nav>';
}
function groupByTag(all,field) {
  const groups=new Map();
  for(const article of all) {
    const labels=field==='categories'?articleCategories(article):article.topics??[];
    for(const label of labels) {
      if(!groups.has(label.slug))groups.set(label.slug,{label:label.label,slug:label.slug,articles:[]});
      groups.get(label.slug).articles.push(article);
    }
  }
  return groups;
}
function temporalIndex(groups) {
  return '<ul class="h-pills">'+groups.map(({value,href,label})=>'<li><a href="'+href+'">'+escape(label??value)+'</a></li>').join('')+'</ul>';
}

/** Fitxes de catàleg versionades. bodyHtml prové només de l'importador sanejat o del renderitzador CMS. */
export function buildPages(articles,options={}) {
  const all=[...articles].sort((a,b)=>b.date.localeCompare(a.date)||a.path.localeCompare(b.path));
  const categories=groupByTag(all,'categories');
  const topics=groupByTag(all,'topics');
  const monthKeys=[...new Set(all.map(a=>a.date.slice(0,7)))].sort().reverse();
  const years=[...new Set(monthKeys.map(m=>m.slice(0,4)))];
  const ctx={all,byPath:new Map(all.map(a=>[a.path,a])),categories,topics,months:monthKeys,menuTopics:menuTopics.map(s=>topics.get(s)).filter(Boolean),
    adventLink:options.adventLink || !!options.advent,home:options.home,featuredPaths:options.featuredPaths,bruixolaURL:options.bruixolaURL,
    consent:{measurementId:options.measurementId??'',publicSite:options.publicSite===true}};
  const pages=new Map();
  function add(path,title,description,render,image) {
    if(pages.has(path))throw new Error('Ruta de revista duplicada: '+path);
    pages.set(path,{path,title,html:()=>documentPage(ctx,path,title,description,render(),image)});
  }
  function listing(path,title,items,{archiveIndex=false,from=1}={}) {
    const size=10,last=Math.max(1,Math.ceil(items.length/size));
    for(let current=from;current<=last;current++){
      const suffix=current>1?' · Pàgina '+current:'';
      const pageItems=items.slice((current-1)*size,current*size);
      const description=items.length+' '+(items.length===1?'peça':'peces');
      add(pagePath(path,current),title+suffix,description,()=>pageContent(ctx,head(title+suffix,description)+
        (archiveIndex && current===1?temporalIndex(years.map(y=>({value:y,href:'/'+y+'/'}))):'')+
        '<div>'+pageItems.map(listCard).join('')+'</div>'+pager(path,current,last)));
    }
  }
  if(options.advent) add(adventPath,adventTitle,'Les filtracions de dades, els atacs i les vulnerabilitats del desembre de 2026, vistos des de Catalunya.',()=>adventPage(options.advent,escape),marca);
  add('/','Portada',slogan,()=>home(ctx),marca);
  listing('/','Totes les peces',all,{from:2});
  listing('/hemeroteca/','Hemeroteca',all,{archiveIndex:true});
  for(const year of years)listing('/'+year+'/','Hemeroteca de '+year,all.filter(a=>a.date.startsWith(year)));
  for(const month of monthKeys)listing('/'+month.replace('-','/')+'/','Hemeroteca · '+monthText(month),all.filter(a=>a.date.startsWith(month)));
  for(const section of sections)if(!categories.has(section.slug))categories.set(section.slug,{...section,articles:[]});
  for(const cat of categories.values())listing(categoryPath(cat.slug),cat.label,cat.articles);
  const byLabel=[...topics.values()].sort((a,b)=>sortLabels.compare(a.label,b.label));
  add('/temes/','Temes','Índex de temes de La Tecnòloga',()=>pageContent(ctx,head('Temes')+'<ul class="h-topiclist">'+byLabel.map(t=>'<li><a href="'+topicPath(t.slug)+'">'+escape(t.label)+'</a><small>'+t.articles.length+' '+(t.articles.length===1?'peça':'peces')+'</small></li>').join('')+'</ul>'));
  for(const topic of byLabel)listing(topicPath(topic.slug),topic.label,topic.articles);
  // Adreces de les signatures al WordPress original.
  const authors = {
    anna:'Anna Schnabel', 'anna-i-carles':'Carles Sala i Anna Schnabel', carles:'Carles Sala',
    tecnologa:'La Tecnòloga', termcat:'Termcat', 'peter-suechting':'Peter Suechting', 'luis-montero':'Luis Montero'
  };
  for (const [slug, name] of Object.entries(authors)) {
    const pieces = all.filter(article => article.byline === name || (slug === 'luis-montero' && article.byline === 'Luis Montero (prefaci)'));
    if (pieces.length) listing('/author/'+slug+'/', name, pieces);
  }
  for(const a of all)add(a.path,a.title,intro(a),()=>articlePage(ctx,a),a.image?.src ? a.image : marca);
  for(const [path,info] of Object.entries(infoPages(options.publicSite === true)))add(path,info.title,info.title,()=>pageContent(ctx,head(info.title)+'<div class="h-prose">'+info.html+'</div>'));
  return [...pages.values()];
}
