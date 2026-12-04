import {execFileSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {marca, rutaTargeta} from './packages/hemeroteca/targetes.mjs';

const converter = fileURLToPath(new URL('./targeta.php',import.meta.url));
export async function* imatgesTargetes(articles, media) {
  const sources = new Set([marca.src]);
  for (const article of articles) if (article.image?.src) sources.add(article.image.src);
  for (const src of sources) {
    const bytes = src.startsWith('/media/')
      ? Buffer.from(media[src],'base64')
      : await readFile(new URL('..'+src,import.meta.url));
    const jpeg = execFileSync('php',[converter,src === marca.src ? 'marca' : 'article'],{input:bytes});
    yield [rutaTargeta(src),jpeg];
  }
}
