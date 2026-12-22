import {writeFile} from 'node:fs/promises';
import {publication} from './src/publication.mjs';

await writeFile('advent/index.html',publication.getPage('/advent/').html());
