import json
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

snapshot = json.loads(Path('_revista/publicacio.json').read_bytes())
withdrawn = set(snapshot['withdrawn'])
if not withdrawn:
    sys.exit(0)
catalogue = json.loads(Path('_revista/content/hemeroteca.json').read_bytes())
hidden = {path for a in catalogue if a['path'] in withdrawn for path in [a['path'], *a.get('aliases', [])]}
for file in Path('.').rglob('index.xml'):
    if file.parts[0].startswith(('.', '_')):
        continue
    path = '/' + file.as_posix()
    if any(path.startswith(prefix) for prefix in hidden):
        file.unlink()
        continue
    original = file.read_bytes()
    def keep(match):
        item = ElementTree.fromstring(b'<rss ' + namespaces + b'>' + match[0] + b'</rss>')[0]
        for tag in ('link', 'guid'):
            address = urlsplit(item.findtext(tag, ''))
            if address.hostname in ('tecnologa.cat', 'www.tecnologa.cat') and address.path.rstrip('/')+'/' in hidden:
                return b''
        return match[0]
    root = re.search(rb'<rss\s+([^>]+)>', original)
    if root:
        namespaces = root[1]
        updated = re.sub(rb'<item(?:\s[^>]*)?>.*?</item>', keep, original, flags=re.S)
        if updated != original:
            file.write_bytes(updated)
