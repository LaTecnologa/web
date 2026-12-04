// Executeu des de l'arrel del repositori que GitHub Pages serveix.
import {readFile, writeFile, mkdir, unlink} from 'node:fs/promises';
import {dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {imatgesTargetes} from './imatges-targetes.mjs';
import {articles,publication,receipt} from './src/publication.mjs';
import {escapeText} from './packages/hemeroteca/publication.mjs';
import snapshot from './publicacio.json' with {type:'json'};

const origin = 'https://tecnologa.cat';
const files = new Map();
function add(path, content) {
  if (!/^\/(?:[\w%-]+\/)*(?:[\w%-]+(?:\.xml)?)?$/.test(path)) throw Error('Ruta invàlida '+path);
  const name = path.slice(1) + (path.endsWith('/') ? 'index.html' : '');
  if (files.has(name)) throw Error('Fitxer duplicat '+name);
  files.set(name,content);
}
for (const page of publication.pages) add(page.path,page.html());
for (const [path,target] of publication.aliases) {
  const href=escapeText(target);
  add(path,'<!doctype html><title>Redirecting to: '+href+'</title><meta http-equiv="refresh" content="0;url='+href+'"><meta name="robots" content="noindex"><link rel="canonical" href="'+origin+href+'"><body>\t<a href="'+href+'">Redirecting from <code>'+escapeText(path)+'</code> to <code>'+href+'</code></a></body>');
}
add('/rss.xml',publication.feed(origin));
add('/feed/index.xml',publication.feed(origin));
add('/sitemap.xml',publication.sitemap(origin));
for (const [path,data] of Object.entries(snapshot.media)) {
  const bytes=Buffer.from(data,'base64');
  if (path!=='/media/'+createHash('sha256').update(bytes).digest('hex')) throw Error('Imatge malmesa.');
  add(path,bytes);
}
for await (const [path,jpeg] of imatgesTargetes(articles,snapshot.media)) files.set(path.slice(1),jpeg);
const inventory='_revista/fitxers-gestionats.json';
const previous=JSON.parse(await readFile(inventory,'utf8'));
for (const name of previous) {
  if (!/^(?:[\w%-]+\/)*(?:index\.html|[\w%-]+\.xml)$|^media\/[a-f0-9]{64}$|^targetes\/[a-f0-9]{64}\.jpg$/.test(name)) throw Error('Inventari invàlid.');
  if (!files.has(name)) await unlink(name).catch(e=>{if(e.code!=='ENOENT')throw e;});
}
for(const [name,data] of files) {
  await mkdir(dirname(name),{recursive:true});
  await writeFile(name,data);
}
await writeFile(inventory,JSON.stringify([...files.keys()].sort(),null,2)+'\n');
await writeFile('publicacio.json',JSON.stringify(receipt)+'\n');
