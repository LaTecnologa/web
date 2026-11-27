import catalogue from '../content/hemeroteca.json' with {type:'json'};
import {createPublication} from '../packages/hemeroteca/publication.mjs';

export const publication = createPublication(catalogue, {
  publicSite: true,
  measurementId: 'G-JC52C3P30K'
});
