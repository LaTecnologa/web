import {defineConfig} from 'astro/config';
import {articles} from './src/publication.mjs';
import snapshot from './publicacio.json' with {type:'json'};
import {imatgesTargetes} from './imatges-targetes.mjs';
import {cp,mkdir,writeFile} from 'node:fs/promises';

export default defineConfig({
  site:'https://tecnologa.cat',
  trailingSlash:'always',
  output:'static',
  integrations:[{
    name:'recursos-publicats',
    hooks:{'astro:build:done':async ({dir}) => {
      await mkdir(new URL('targetes/',dir),{recursive:true});
      for await (const [path,jpeg] of imatgesTargetes(articles,snapshot.media)) {
        await writeFile(new URL('.'+path,dir),jpeg);
      }
      for (const path of ['marca','hemeroteca-img','preferencies.js']) {
        await cp(new URL('../'+path,import.meta.url),new URL(path,dir),{recursive:true});
      }
    }}
  }]
});
