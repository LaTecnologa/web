import { publication } from '../publication.mjs';
export function GET({site}) {
  return new Response(publication.sitemap(site), {headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
