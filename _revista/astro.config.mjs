import {defineConfig} from 'astro/config';
import {cp} from 'node:fs/promises';

export default defineConfig({
  site:'https://tecnologa.cat',
  trailingSlash:'always',
  output:'static',
  integrations:[{
    name:'recursos-publicats',
    hooks:{'astro:build:done':async ({dir}) => {
      for (const path of ['marca','hemeroteca-img','preferencies.js']) {
        await cp(new URL('../'+path,import.meta.url),new URL(path,dir),{recursive:true});
      }
    }}
  }]
});
