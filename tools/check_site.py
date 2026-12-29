"""Offline structural and link integrity checks for the generated Hugo site."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import sys
import struct
from xml.etree import ElementTree as ET

ROOT = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]).resolve()
PROJECTS = {'risc-v', 'video-captioning', 'koode', 'study-space', 'sitesense', 'tuxcode'}
NOTES = {'risc-v-verification', 'video-captioning-workflow'}
PAGES = {'index.html', '404.html', 'about/index.html', 'projects/index.html', 'research/index.html', 'writing/index.html'}
PAGES |= {f'projects/{p}/index.html' for p in PROJECTS}
PAGES |= {f'writing/{p}/index.html' for p in NOTES}

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.links, self.assets, self.cards = [], [], [], {}
        self.emails = []
        self.filters, self.labels = set(), set()
        self.lang, self.h1 = None, 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'html': self.lang = a.get('lang')
        if tag == 'h1': self.h1 += 1
        if 'id' in a: self.ids.append(a['id'])
        if 'data-kind' in a:
            assert tag == 'article' and a.get('id')
            self.cards[a['id']] = set(a['data-kind'].split())
        if 'data-filter' in a:
            assert tag == 'button' and a.get('aria-pressed') in ('true', 'false')
            self.filters.add(a['data-filter'])
        if tag == 'label' and a.get('for'): self.labels.add(a['for'])
        if tag == 'img': assert 'alt' in a and a.get('width') and a.get('height')
        for key in ('src', 'href'):
            if not a.get(key): continue
            value = a[key]
            r = urlsplit(value)
            local_asset = key == 'src' or (tag == 'link' and a.get('rel') in ('stylesheet', 'icon'))
            if local_asset:
                assert not r.scheme and not r.netloc, f'External runtime asset: {value}'
                self.assets.append(value)
            elif tag == 'a':
                if r.scheme == 'mailto':
                    assert value == 'mailto:akhilneelamparambil@gmail.com', f'Unapproved contact link: {value}'
                    self.emails.append(value)
                else:
                    assert not r.scheme or r.scheme == 'https', f'Unsupported link: {value}'
                if not r.scheme and not r.netloc: self.links.append(value)

def parse(path):
    page = Page()
    page.feed((ROOT/path).read_text())
    assert page.lang == 'en' and page.h1 == 1, (path, 'language/heading')
    assert len(page.ids) == len(set(page.ids)), (path, 'duplicate ID')
    assert page.labels <= set(page.ids), (path, 'broken label target')
    return page

def resolve(path, value):
    u = urlsplit(value)
    name = unquote(u.path)
    if not name: target = ROOT/path
    elif name.startswith('/'): target = ROOT/name.lstrip('/')
    else: target = ROOT/Path(path).parent/name
    if target.is_dir(): target /= 'index.html'
    target = target.resolve()
    assert ROOT in target.parents, (path, value, 'outside site')
    assert target.is_file(), (path, value, 'broken local path')
    return target.relative_to(ROOT).as_posix(), unquote(u.fragment)

pages = {path:parse(path) for path in sorted(PAGES)}
total_links = 0
assert all(len(page.emails) == (2 if path == 'about/index.html' else 1) for path, page in pages.items()), 'Missing or duplicate approved contact link'
for path, page in pages.items():
    for value in page.assets + page.links:
        target, fragment = resolve(path, value)
        if fragment and target in pages:
            assert fragment in pages[target].ids, (path, value, 'broken anchor')
        total_links += 1

archive=pages['projects/index.html']
assert set(archive.cards) == PROJECTS | {'lightsaber'}
assert archive.filters == {'all', 'hardware', 'ai', 'software', 'research'}
assert set.union(*archive.cards.values()) == archive.filters-{'all'}
assert {'theme','project-search','project-count','clear-filters','no-results'} <= set(archive.ids)
assert PROJECTS | {'top','work','about','research','cvip','qip','lightsaber','research-lightsaber','contact','writing'} <= set(pages['index.html'].ids)
assert {'cvip','qip','lightsaber'} <= set(pages['research/index.html'].ids), 'Missing research entries'
legacy = {
    'index.html': {'elsewhere'},
    'writing/index.html': {'elsewhere'},
    'projects/risc-v/index.html': {'implementation', 'instruction-dependencies', 'verification'},
    'projects/sitesense/index.html': {'digital-twin', 'implementation', 'recognition'},
    'projects/study-space/index.html': {'course-context', 'integration', 'scope'},
    'projects/tuxcode/index.html': {'implementation', 'language-environments', 'team'},
    'projects/koode/index.html': {'event-extraction', 'message-review', 'scope'},
    'projects/video-captioning/index.html': {'frame-selection', 'local-inference', 'output'},
    'writing/risc-v-verification/index.html': {'a-program-as-a-test', 'passing-simulation-is-not-timing-closure', 'when-forwarding-isnt-enough'},
    'writing/video-captioning-workflow/index.html': {'an-interface-not-just-a-chat-response', 'choosing-a-compact-visual-input', 'running-the-model-locally'},
}
for path, anchors in legacy.items():
    assert anchors <= set(pages[path].ids), (path, 'missing legacy article anchors')
for file in (ROOT/'assets').glob('*.svg'):
    svg = ET.parse(file).getroot()
    assert svg.tag.endswith('svg') and 'viewBox' in svg.attrib and not any(e.tag.endswith('script') for e in svg.iter())
diagram = ROOT / 'assets' / 'riscv-pipeline-documentation.png'
with diagram.open('rb') as image:
    header = image.read(24)
assert header[:8] == b'\x89PNG\r\n\x1a\n' and header[12:16] == b'IHDR'
assert struct.unpack('>II', header[16:24]) == (980, 211), 'Unexpected diagram dimensions'
for filename in ('newsreader-latin.woff2', 'inter-latin.woff2', 'jetbrains-mono-latin.woff2'):
    asset = ROOT / 'assets' / 'fonts' / filename
    assert asset.read_bytes()[:4] == b'wOF2', (filename, 'invalid local font')
for filename in ('newsreader-OFL.txt', 'inter-OFL.txt', 'jetbrainsmono-OFL.txt'):
    assert 'SIL OPEN FONT LICENSE' in (ROOT / 'assets' / 'fonts' / filename).read_text(), filename
assert (ROOT/'robots.txt').is_file()
assert (ROOT/'sitemap.xml').is_file()
print(f'PASS: {len(pages)} pages, {total_links} checked local references, 6 project cases + Lightsaber research, 2 notes, 5 filters, legacy home anchors, local runtime assets.')
