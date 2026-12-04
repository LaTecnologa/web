import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('publica una peça amb seccions i subapartats i la incorpora als índexs', async t => {
  const root = await mkdtemp(join(tmpdir(), 'revista-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const builder = join(root, '_revista');
  await mkdir(join(builder, 'content'), { recursive: true });
  for (const name of ['packages', 'src', 'desplega.mjs']) {
    await cp(new URL('../' + name, import.meta.url), join(builder, name), { recursive: true });
  }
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
});
