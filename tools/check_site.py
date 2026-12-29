"""Offline integrity checks for the static site. No external requests."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]


class Check(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.local, self.fragments = [], [], []
        self.kinds, self.filters, self.cards = set(), set(), []
        self.controls, self.details, self.h1 = set(), 0, 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'h1':
            self.h1 += 1
        if 'id' in a:
            self.ids.append(a['id'])
        if 'data-kind' in a:
            self.kinds.update(a['data-kind'].split())
            assert tag == 'article' and a.get('id')
            self.cards.append(a['id'])
        if 'data-filter' in a:
            self.filters.add(a['data-filter'])
            assert tag == 'button' and a.get('aria-pressed') in ('true', 'false')
        if tag == 'details':
            self.details += 1
        if tag == 'label' and a.get('for'):
            self.controls.add(a['for'])
        if tag == 'html':
            assert a.get('lang') == 'en'
        if tag == 'img':
            assert 'alt' in a and a.get('width') and a.get('height')
        for key in ('src', 'href'):
            if not a.get(key):
                continue
            value = a[key]
            r = urlsplit(value)
            if r.scheme:
                assert r.scheme in ('https', 'mailto'), value
            elif r.path:
                self.local.append(r.path)
            elif r.fragment:
                self.fragments.append(r.fragment)

page = Check()
page.feed((ROOT / 'index.html').read_text())
assert page.h1 == 1
assert len(page.ids) == len(set(page.ids)), 'Duplicate id'
assert set(page.fragments) <= set(page.ids), 'Broken section navigation'
assert page.filters == page.kinds | {'all'}, 'Unmatched filter'
assert page.details == len(page.cards), 'Each project needs native details'
assert page.controls <= set(page.ids), 'Broken label target'
assert {'theme', 'project-search', 'project-count', 'no-results', 'clear-filters'} <= set(page.ids)
for path in page.local:
    asset = (ROOT / path).resolve()
    assert ROOT in asset.parents and asset.is_file(), path
for file in (ROOT / 'assets').glob('*.svg'):
    xml = ET.parse(file).getroot()
    assert xml.tag.endswith('svg') and 'viewBox' in xml.attrib, file.name
    assert not any(e.tag.endswith('script') for e in xml.iter()), file.name
assert (ROOT / '.nojekyll').is_file()
print(f'PASS: {len(page.ids)} unique IDs, {len(page.fragments)} anchored links, {len(page.local)} local references, {len(page.cards)} project case studies, {len(page.filters)} filters.')
