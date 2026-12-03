// Admet els enllaços Markdown amb etiqueta i els URL nus de les peces anteriors.
const links = /\[([^\[\]\n]+)\]\((https?:\/\/[^\s<>"()]+(?:\([^\s<>"()]*\)[^\s<>"()]*)*)\)|(https?:\/\/[^\s<>"«»]+)/gu;
const escape = text => String(text).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[c]);

export function externalURL(value) {
  if (typeof value !== 'string' || !/^https?:\/\//i.test(value) || /[\s\\<>"\u0000-\u001f]/u.test(value)) return false;
  try {
    const parsed = new URL(value);
    return Boolean(parsed.hostname) && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

export function inlineParts(text, caption=false) {
  const parts = [];
  let offset = 0;
  for (const match of text.matchAll(links)) {
    const [, label, target, raw] = match;
    let href = target ?? raw.replace(/[.,;:!?]+$/u,'');
    if (raw && href.endsWith(')') && !href.includes('(')) href=href.replace(/\)+$/u,'');
    if (!externalURL(href)) continue;
    parts.push(text.slice(offset, match.index));
    parts.push({label:label ?? (caption ? new URL(href).hostname.replace(/^www\./,'') : href), href});
    offset = match.index + (raw ? href.length : match[0].length);
  }
  parts.push(text.slice(offset));
  return parts;
}

function anchor({label,href}) {
  return '<a href="'+escape(href)+'">'+escape(label)+'</a>';
}

export function linkedText(text, caption=false) {
  return inlineParts(text,caption).map(part => typeof part==='string' ? escape(part) : anchor(part)).join('');
}

export function bibliography(article) {
  const items=new Map((article.bibliography ?? []).map(item => [item.href,item]));
  for (const block of article.blocks) {
    const caption=block.type==='image';
    const text=caption ? block.credit : block.text ?? block.source ?? '';
    for (const item of inlineParts(text,caption)) {
      if (typeof item==='string' || items.has(item.href)) continue;
      const label=caption ? 'Crèdit de la figura · '+item.label : item.label;
      items.set(item.href,{href:item.href,label});
    }
  }
  return [...items.values()];
}

export function articleReferences(article) {
  function section(title,items) {
    if (!items?.length) return '';
    return '<section><h2>'+title+'</h2><ul>'+items.map(item=>'<li>'+anchor(item)+'</li>').join('')+'</ul></section>';
  }
  return section('Articles relacionats',article.related)+section('Bibliografia',bibliography(article));
}
