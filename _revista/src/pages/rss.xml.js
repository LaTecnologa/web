import { publication } from '../publication.mjs';
export function GET({site}) {
  return new Response(publication.feed(site), {headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
}
