import {buildPages} from './layout.mjs';

export function escapeText(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}

export function createPublication(articles, options = {}) {
  const pages = buildPages(articles, options);
  const index = new Map(pages.map(page => [page.path, page]));
  if (index.size !== pages.length) throw new Error('Hi ha dues pàgines amb la mateixa ruta.');
  const dated = [...articles].sort((a,b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path));

  function feed(origin) {
    const address = path => escapeText(new URL(path, origin).href);
    const items = dated.map(article => {
      const link = address(article.path);
      const date = new Date(article.date + 'T12:00:00Z').toUTCString();
      return '<item><title>'+escapeText(article.title)+'</title><link>'+link+
        '</link><guid>'+link+'</guid><pubDate>'+date+'</pubDate><description>'+
        escapeText(article.summary)+'</description></item>';
    });
    return '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>La Tecnòloga</title><link>'+
      address('/')+'</link><description>La revista tecnològica digital en català</description><language>ca</language>'+
      items.join('')+'</channel></rss>';
  }
  function sitemap(origin) {
    return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
      pages.map(page => '<url><loc>'+escapeText(new URL(page.path,origin).href)+'</loc></url>').join('')+'</urlset>';
  }
  const aliases = new Map([['/monografic/', '/'], ['/feed/', '/rss.xml']]);
  for (const article of articles) {
    for (const path of article.aliases ?? []) aliases.set(path, article.path);
  }
  // Publicacions inserides amb WordPress i fitxa antiga de la imatge adjunta.
  for (const path of [
    '/2020/04/28/luis-montero-maquines-logica-occidental-masculina-domini/',
    '/2020/04/28/luis-montero-maquinas-logica-occidental-masculina-dominio/',
    '/2020/04/01/coronawhy-big-data-nous-horitzons-recerca/',
    '/2020/02/19/10-motius-resistencia-digital/', '/2020/01/03/intelligencia-artificial-els-dilemes-etics-del-2020/',
    '/2020/05/23/una-antropologia-del-futur/', '/2019/11/16/edward-snowden-project-tor/'
  ]) {
    if (index.has(path)) aliases.set(path+'embed/', path);
  }
  const facial = '/2019/10/07/reconeixement-facial/';
  if (index.has(facial)) aliases.set(facial+'security-wall-graffiti-black-wallpaper-preview/', facial);
  for (const {path} of pages) {
    if (path.startsWith('/category/')) aliases.set(path.replace('/category/', '/seccions/'), path);
  }
  function redirect(path) {
    if (path === '/feed/index.xml') return '/rss.xml';
    const normalized = path.replace(/index\.html$/, '').replace(/\/?$/, '/');
    if (aliases.has(normalized)) return aliases.get(normalized);
    const clean = path.replace(/index\.html$/,'');
    if (clean !== path && index.has(clean)) return clean;
    if (!path.endsWith('/') && index.has(path+'/')) return path+'/';
    return null;
  }
  return {articleCount: articles.length, pages, aliases, getPage: path => index.get(path), feed, sitemap, redirect};
}
