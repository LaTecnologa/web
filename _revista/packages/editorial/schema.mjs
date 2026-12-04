import {externalURL} from './references.mjs';
export const RENDERER_VERSION = '0.1.0';
export const genres = Object.freeze(['Notícies', 'Anàlisis', 'A fons', 'Diàlegs']);
export const genreSlugs = Object.freeze(['noticies', 'analisis', 'a-fons', 'dialegs']);
export const archiveURL = 'https://tecnologa.cat/';
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const idPattern = /^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,127}$/;

function check(condition, label) {
  if (!condition) throw new TypeError('Valor editorial invàlid: ' + label);
}

function shape(value, keys) {
  check(value && typeof value === 'object' && !Array.isArray(value), 'objecte');
  check(Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key)), 'camps de ' + keys.join(', '));
}

function words(value, label) {
  check(typeof value === 'string' && value.trim() && value.length <= 50000 && !/<\/?[a-z!][^>]*>/i.test(value) && !/[\x00-\x08\x0b-\x1f]/u.test(value), label);
}
function date(value) {
  check(typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value), 'data');
  const parsed = new Date(value + 'T12:00:00Z');
  check(Number.isFinite(parsed.valueOf()) && parsed.toISOString().startsWith(value + 'T'), 'data');
}
function list(value, label) {
  check(Array.isArray(value) && value.length > 0 && value.length <= 500, label);
}
function fieldsText(value, keys) {
  keys.forEach(key => words(value[key], key));
}
export function validateBlock(block) {
  switch (block?.type) {
    case 'paragraph':
    case 'heading':
    case 'subheading':
    case 'quote':
      shape(block, ['type', 'text']);
      words(block.text, 'text');
      break;
    case 'image':
      shape(block, ['type', 'src', 'alt', 'credit']);
      fieldsText(block, ['alt', 'credit']);
      check(typeof block.src === 'string' && /^(?:\/media\/[a-f0-9]{64}|\/recursos\/[a-z0-9][a-z0-9-]*\.(?:avif|webp|jpg|jpeg|png))$/.test(block.src), 'recurs');
      break;
    case 'table':
      shape(block, ['type', 'title', 'unit', 'source', 'rows']);
      fieldsText(block, ['title', 'unit', 'source']);
      list(block.rows, 'files');
      for (const row of block.rows) {
        shape(row, ['label', 'value']);
        words(row.label, 'etiqueta');
        check(Number.isFinite(row.value), 'valor');
      }
      break;
    default: throw new TypeError('Tipus de bloc desconegut');
  }
}
export function validateArticle(article) {
  const optional=['subtitle','brief'].filter(key=>Object.hasOwn(article??{},key));
  const lists=['related','bibliography'].filter(key=>Object.hasOwn(article??{},key));
  shape(article, [...lists,...optional,'id', 'revisionId', 'title', 'slug', 'summary', 'genre', 'byline', 'date', 'blocks']);
  fieldsText(article, ['id', 'revisionId', 'title', 'slug', 'summary', 'genre', 'byline']);
  fieldsText(article,optional);
  check(idPattern.test(article.id) && idPattern.test(article.revisionId), 'identificador');
  check(slugPattern.test(article.slug), 'slug');
  check(genres.includes(article.genre), 'gènere');
  date(article.date);
  list(article.blocks, 'blocs');
  article.blocks.forEach(validateBlock);
  for (const key of lists) {
    const entries=article[key];
    check(Array.isArray(entries) && entries.length<=500,key);
    const seen=new Set();
    for (const item of entries) {
      shape(item,['href','label']);
      words(item.label,'etiqueta de referència');
      const href=item.href;
      const internal=typeof href==='string' && /^\/(?:[a-z0-9-]+\/)+$/u.test(href) && href!=='/articles/'+article.slug+'/';
      check((key==='related' ? internal : externalURL(href)) && !seen.has(href),key);
      seen.add(href);
    }
  }
  return article;
}
export function validateEdition(edition, articles) {
  shape(edition, ['title', 'date', 'variant', 'sections', 'navigation']);
  words(edition.title, 'títol de portada');
  date(edition.date);
  check(['ordinaria', 'monografic'].includes(edition.variant), 'variant');
  list(edition.sections, 'seccions');
  const allowedRoutes = new Set(['/', '/monografic/', archiveURL, ...genreSlugs.map(slug => '/seccions/' + slug + '/')]);
  const selected = new Set();
  for (const section of edition.sections) {
    shape(section, ['title', 'articles']);
    words(section.title, 'secció');
    list(section.articles, 'selecció');
    for (const revision of section.articles) {
      check(typeof revision === 'string' && idPattern.test(revision) && !selected.has(revision), 'revisió de portada');
      selected.add(revision);
    }
  }
  list(edition.navigation, 'navegació');
  for (const link of edition.navigation) {
    shape(link, ['label', 'href']);
    words(link.label, 'enllaç');
    check(allowedRoutes.has(link.href), 'destí de navegació');
  }
  if (articles !== undefined) {
    list(articles, 'articles');
    articles.forEach(validateArticle);
    for (const key of ['id', 'revisionId', 'slug']) {
      check(new Set(articles.map(article => article[key])).size === articles.length, key + ' duplicat');
    }
    const ids = new Set(articles.map(article => article.revisionId));
    check([...selected].every(revision => ids.has(revision)), 'referència trencada');
  }
  return edition;
}
