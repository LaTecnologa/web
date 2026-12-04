import {escapeText} from './publication.mjs';
import {validateArticle,genres,genreSlugs} from '../editorial/schema.mjs';

import {linkedText,articleReferences} from '../editorial/references.mjs';

function blockHTML(b) {
  const e=escapeText;
  if (b.type==='image') return '<figure><img src="'+e(b.src)+'" alt="'+e(b.alt)+'"><figcaption>'+linkedText(b.credit,true)+'</figcaption></figure>';
  if (b.type==='table') {
    const rows=b.rows.map(row=>'<tr><th scope="row">'+e(row.label)+'</th><td>'+e(row.value)+'</td></tr>');
    return '<table><caption>'+e(b.title)+'</caption><thead><tr><th>Observació</th><th>'+e(b.unit)+'</th></tr></thead><tbody>'+rows.join('')+'</tbody></table><p>Font: '+linkedText(b.source)+'</p>';
  }
  const tag={paragraph:'p',heading:'h2',subheading:'h3',quote:'blockquote'}[b.type];
  return '<'+tag+'>'+linkedText(b.text)+'</'+tag+'>';
}

export function card(article) {
  validateArticle(article);
  const photo=article.blocks.find(b=>b.type==='image');
  return {
    id:article.id, path:'/articles/'+article.slug+'/', title:article.title, date:article.date,
    byline:article.byline, genre:article.genre, genres:[article.genre],
    categories:[{slug:genreSlugs[genres.indexOf(article.genre)],label:article.genre}],
    topics:[], summary:article.summary, subtitle:article.subtitle, brief:article.brief, bodyHtml:article.blocks.map(blockHTML).join('')+articleReferences(article),
    image:photo ? {src:photo.src,alt:photo.alt,credit:photo.credit} : null,
    language:'ca', historical:false
  };
}
