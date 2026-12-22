import test from 'node:test';
import {compactHeaderStyles} from '../packages/hemeroteca/styles.mjs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('publica una peça amb seccions i subapartats i la incorpora als índexs', async t => {
  const root = await mkdtemp(join(tmpdir(), 'revista-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const builder = join(root, '_revista');
  await mkdir(join(builder, 'content'), { recursive: true });
  for (const name of ['packages', 'src', 'desplega.mjs', 'imatges-targetes.mjs', 'targeta.php']) {
    await cp(new URL('../' + name, import.meta.url), join(builder, name), { recursive: true });
  }
  await mkdir(join(root, 'marca'));
  await cp(new URL('../../marca/capcalera.png', import.meta.url), join(root, 'marca/capcalera.png'));
  const path = '/articles/peca-de-prova/';
  const article = {
    id: 'prova', revisionId: 'v1', slug: 'peca-de-prova', genre: 'A fons',
    date: '2026-01-15', byline: 'Redacció', title: 'Peça de prova', summary: 'Resum de prova.',
    blocks: [
      { type: 'heading', text: 'Primera secció' },
      { type: 'subheading', text: 'Preguntes & respostes' },
      { type: 'paragraph', text: 'Text del subapartat.' }
    ]
  };
  const snapshot = { id: 'edicio-prova', articles: [article], featured: [path], withdrawn: [], media: {} };
  await writeFile(join(builder, 'content/hemeroteca.json'), '[]');
  const story = {title:'Avís de prova',summary:'Resum.',local:'Impacte.',sources:[{url:'https://example.org/',label:'Font'}]};
  await writeFile(join(builder, 'content/advent-2026.json'), JSON.stringify({days:{1:[story]}}));
  await writeFile(join(builder, 'fitxers-gestionats.json'), '[]');
  await writeFile(join(builder, 'publicacio.json'), JSON.stringify(snapshot));
  execFileSync(process.execPath, ['_revista/desplega.mjs'], { cwd: root });
  const html = await readFile(join(root, path, 'index.html'), 'utf8');
  assert.match(html, /<h2>Primera secció<\/h2><h3>Preguntes &amp; respostes<\/h3><p>Text del subapartat\.<\/p>/);
  for (const index of ['index.html', 'category/a-fons/index.html', 'hemeroteca/index.html']) {
    assert.ok((await readFile(join(root, index), 'utf8')).includes('href="' + path + '"'), index);
  }
  const receipt = JSON.parse(await readFile(join(root, 'publicacio.json'), 'utf8'));
  assert.equal(receipt.id, snapshot.id);
  assert.deepEqual(receipt.rows, [{ path, title: article.title }]);

  await t.test('la portada i les pàgines interiors enllacen la icona de la revista', async () => {
    const icon = await readFile(new URL('../../marca/favicon.png', import.meta.url));
    assert.deepEqual([icon.readUInt32BE(16), icon.readUInt32BE(20)], [64, 64]);
    for (const index of ['index.html', path + 'index.html', 'category/a-fons/index.html', 'hemeroteca/index.html', 'advent/index.html']) {
      const head = (await readFile(join(root, index), 'utf8')).split('</head>')[0];
      assert.ok(head.includes('<link rel="icon" type="image/png" sizes="64x64" href="/marca/favicon.png">'), index);
      assert.ok(head.includes('<link rel="apple-touch-icon" href="/marca/favicon.png">'), index);
    }
  });

  await t.test('les peces comparteixen la barra prima del calendari i conserven el peu complet', async () => {
    for (const index of ['index.html', path + 'index.html', 'category/a-fons/index.html', 'hemeroteca/index.html', 'advent/index.html']) {
      const page = await readFile(join(root, index), 'utf8');
      const calendar = index === 'advent/index.html';
      assert.equal(page.includes(compactHeaderStyles), calendar || index === path + 'index.html', index);
      assert.equal(page.includes('.h-foot-grid{display:none}'), calendar, index);
    }
  });

  await t.test('l’anunci enllaça al calendari i només s’obren les dates disponibles', async () => {
    for (const index of ['index.html', path + 'index.html', 'category/a-fons/index.html', 'hemeroteca/index.html']) {
      const page = await readFile(join(root, index), 'utf8');
      assert.match(page, /class="ad-promo" href="\/advent\/"/);
      const strip = page.indexOf('class="ad-strip" href="/advent/"');
      if (index === 'index.html') {
        assert.ok(page.indexOf('</header>') < strip && strip < page.indexOf('class="h-wrap h-home"'));
      } else {
        assert.equal(strip, -1, index);
      }
      assert.doesNotMatch(page, /29n\.tecnologa\.cat|Brúixola/);
    }
    const calendar = await readFile(join(root, 'advent/index.html'), 'utf8');
    assert.equal(calendar.match(/class="ad-door"/g).length, 31);
    assert.equal(calendar.match(/<a class="ad-door"/g).length, 1);
    assert.match(calendar, /href="#dia-1"/);
    assert.match(calendar, /Avís de prova/);
    assert.match(calendar, /src="\/marca\/advent-lector\.js"/);
    assert.doesNotMatch(calendar, /class="ad-strip"/);
    assert.match(await readFile(join(root, 'sitemap.xml'), 'utf8'), /https:\/\/tecnologa\.cat\/advent\//);
  });

  await t.test('genera les targetes de marca i de peça i en retira les que deixen de publicar-se', async () => {
    async function cardImage(pagePath) {
      const html = await readFile(join(root, pagePath, 'index.html'), 'utf8');
      const head = html.split('</head>')[0];
      const url = new URL(head.match(/<meta property="og:image" content="([^"]+)">/)[1]);
      assert.equal(url.origin, 'https://tecnologa.cat');
      assert.match(url.pathname, /^\/targetes\/[a-f0-9]{64}\.jpg$/);
      assert.ok(head.includes('<meta name="twitter:image" content="' + url.href + '">'));
      const bytes = await readFile(join(root, url.pathname));
      assert.deepEqual([...bytes.subarray(0, 3)], [255, 216, 255]);
      return url.pathname;
    }
    const brand = await cardImage('/');
    assert.equal(await cardImage('/advent/'), brand);
    assert.equal(await cardImage(path), brand);

    const base64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGOQM3IDAAEIAJdlV1jTAAAAAElFTkSuQmCC';
    const src = '/media/' + createHash('sha256').update(Buffer.from(base64,'base64')).digest('hex');
    article.blocks.push({type:'image',src,alt:'Fotografia de prova',credit:'Redacció'});
    snapshot.media[src] = base64;
    await writeFile(join(builder, 'publicacio.json'), JSON.stringify(snapshot));
    execFileSync(process.execPath, ['_revista/desplega.mjs'], { cwd: root });
    const featured = await cardImage(path);
    assert.notEqual(featured, brand);
    assert.equal(await cardImage('/'), brand);

    snapshot.articles = [];
    snapshot.featured = [];
    snapshot.media = {};
    await writeFile(join(builder, 'publicacio.json'), JSON.stringify(snapshot));
    execFileSync(process.execPath, ['_revista/desplega.mjs'], { cwd: root });
    await assert.rejects(readFile(join(root, featured)), {code:'ENOENT'});
    assert.equal(await cardImage('/'), brand);
  });

  await t.test('respecta les quatre destacades i el seu ordre entre dinou rutes', async () => {
    const articles = Array.from({length:19}, (_, i) => ({
      ...article, id:'p'+i, revisionId:'r'+i, slug:'peca-'+i, title:'Peça '+i,
      blocks:[{type:'paragraph', text:'Cos de prova.'}]
    }));
    const featured = articles.map(a => '/articles/'+a.slug+'/');
    const group = (slug, paths) => ({slug, slots:paths.map(path => ({path}))});
    const selected = [featured[6], featured[3], featured[5], featured[4]];
    const home = {groups:[
      group('carousel', featured.slice(0,3)), group('featured', selected),
      group('a-fons', featured.slice(7))
    ]};
    await writeFile(join(builder, 'publicacio.json'), JSON.stringify({
      id:'portada', articles, featured, home, withdrawn:[], media:{}
    }));
    execFileSync(process.execPath, ['_revista/desplega.mjs'], {cwd:root});
    const html = await readFile(join(root, 'index.html'), 'utf8');
    const block = html.split('<section class="h-features">')[1].split('</section>')[0];
    assert.deepEqual([...block.matchAll(/href="(.*?)"/g)].map(m => m[1]), selected);
    assert.match(html, /property="og:image"/);
  });
});
