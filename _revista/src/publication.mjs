import advent from '../content/advent-2026.json' with {type:'json'};
import catalogue from '../content/hemeroteca.json' with {type:'json'};
import snapshot from '../publicacio.json' with {type:'json'};
import {createPublication} from '../packages/hemeroteca/publication.mjs';
import {card} from '../packages/hemeroteca/from-cms.mjs';

export const hidden = catalogue.filter(article => snapshot.withdrawn.includes(article.path));
const historical = catalogue.filter(article => !snapshot.withdrawn.includes(article.path));
const paths = new Set([...historical.map(a => a.path), ...snapshot.articles.map(a => '/articles/'+a.slug+'/')]);
const current = snapshot.articles.map(article => card(article.related ? {
  ...article, related: article.related.filter(link => paths.has(link.href))
} : article));
export const articles = [...current, ...historical];
if (paths.size !== articles.length || !snapshot.featured.every(path => paths.has(path))) {
  throw new Error('La selecció conté adreces duplicades o desconegudes.');
}
export const receipt = {
  id: snapshot.id,
  rows: [...articles].sort((a,b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path)).map(({path,title}) => ({path,title}))
};
export const publication = createPublication(articles, {
  advent,
  publicSite: true, measurementId: 'G-JC52C3P30K',
  home: snapshot.home,
  featuredPaths: snapshot.featured.length ? snapshot.featured : undefined
});
