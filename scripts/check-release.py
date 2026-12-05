#!/usr/bin/env python3
"""Read-only checks against a built AsaanDesk export; never deploys or edits it.

Usage: python check_release.py /absolute/path/to/export
GTM's static check covers the historical homepage regression only. It does not
replace consent/runtime validation, GA4 DebugView, or Google index inspection.
"""
import argparse
import hashlib
import json
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ORIGIN = 'https://asaandesk.com'


class Document(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.canonicals = []
        self.robots = []
        self.refresh = []
        self.hrefs = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'link' and a.get('rel') == 'canonical':
            self.canonicals.append(a.get('href'))
        if tag == 'meta' and a.get('name', '').lower() in ('robots', 'googlebot'):
            self.robots.append(a.get('content', '').lower())
        if tag == 'meta' and a.get('http-equiv', '').lower() == 'refresh':
            self.refresh.append(a.get('content', ''))
        if tag == 'a':
            self.hrefs.append(a.get('href', ''))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('export', type=Path)
    args = parser.parse_args()
    results = []

    def check(name, passed, detail):
        results.append({'check': name, 'pass': bool(passed), 'detail': detail})

    def pages(route):
        rel = route.strip('/')
        candidates = [args.export / 'index.html'] if not rel else [
            args.export / (rel + '.html'), args.export / rel / 'index.html']
        found = [p for p in candidates if p.is_file()]
        check(route + ' exists', found, [str(p.relative_to(args.export)) for p in found])
        return [(p, p.read_text(encoding='utf-8')) for p in found]

    routes = ['/', '/calculators/date-calculator', '/calculators/weight-calculator',
              '/tools/pdf-maker', '/product/brand']
    for route in routes:
        for path, html in pages(route):
            doc = Document(html)
            name = str(path.relative_to(args.export))
            canonical_ok = doc.canonicals == [ORIGIN + route]
            if route == '/':
                canonical_ok = doc.canonicals in ([ORIGIN], [ORIGIN + '/'])
            check(name + ' canonical', canonical_ok, doc.canonicals)
            check(name + ' indexable', not any(
                re.search(r'\b(noindex|none)\b', r) for r in doc.robots), doc.robots)
            check(name + ' brand links', not any(
                h.split('?')[0].rstrip('/') in ('/product/brand-management',
                    ORIGIN + '/product/brand-management') for h in doc.hrefs),
                'The verified destination is /product/brand')
            if route == '/':
                loaders = len(re.findall(r'googletagmanager\.com/gtm\.js', html))
                check('homepage existing GTM loader', loaders == 1 and 'GTM-N3F7F4R9' in html,
                      {'loader_count': loaders, 'expected_container': 'GTM-N3F7F4R9',
                       'scope': 'Inline loader regression check; runtime receipt still required'})

    # These two routes are access/removal fallbacks, not equivalent page moves.
    excluded_migrations = {'/admin', '/tools/medical-certificate'}
    redirects = json.loads((args.export / 'vercel.json').read_text())['redirects']
    for rule in redirects:
        if rule['source'] in excluded_migrations:
            continue
        target = rule['destination']
        for path, html in pages(rule['source']):
            doc = Document(html)
            name = str(path.relative_to(args.export))
            check(name + ' migration destination',
                  doc.canonicals == [ORIGIN + target], doc.canonicals)
            check(name + ' migration does not request removal',
                  not any(re.search(r'\b(noindex|none)\b', r) for r in doc.robots), doc.robots)
            check(name + ' immediate static redirect',
                  any(re.fullmatch(r'\s*0\s*;\s*url\s*=\s*(?:https://asaandesk\.com)?'
                                   + re.escape(target) + r'\s*', r, re.I)
                      for r in doc.refresh), doc.refresh)
            check(name + ' fallback link', target in doc.hrefs, doc.hrefs)
        for path, html in pages(target):
            doc = Document(html)
            name = str(path.relative_to(args.export))
            check(name + ' migration target canonical',
                  doc.canonicals == [ORIGIN + target], doc.canonicals)
            check(name + ' migration target indexable',
                  not any(re.search(r'\b(noindex|none)\b', r) for r in doc.robots), doc.robots)
            check(name + ' migration target has no further redirect', not doc.refresh, doc.refresh)

    sitemap = args.export / 'sitemap.xml'
    sitemap_issues = []
    url_count = 0
    if sitemap.is_file():
        ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
        for entry in ET.parse(sitemap).getroot():
            loc = entry.find('s:loc', ns)
            if loc is None or not loc.text:
                sitemap_issues.append({'issue': 'missing loc'})
                continue
            url = loc.text
            url_count += 1
            parsed = urlsplit(url)
            rel = unquote(parsed.path).strip('/')
            if parsed.scheme != 'https' or parsed.netloc != 'asaandesk.com' or '..' in Path(rel).parts:
                sitemap_issues.append({'url': url, 'issue': 'unexpected URL'})
                continue
            candidates = [args.export / 'index.html'] if not rel else [
                args.export / (rel + '.html'), args.export / rel / 'index.html']
            found = [p for p in candidates if p.is_file()]
            if not found:
                sitemap_issues.append({'url': url, 'issue': 'missing export file'})
            for file in found:
                with file.open(encoding='utf-8') as handle:
                    head = handle.read(32768).split('</head>', 1)[0]
                doc = Document(head)
                if len(doc.canonicals) != 1 or doc.canonicals[0].rstrip('/') != url.rstrip('/'):
                    sitemap_issues.append({'url': url, 'issue': 'canonical mismatch', 'file': str(file)})
                if any(re.search(r'\b(noindex|none)\b', r) for r in doc.robots):
                    sitemap_issues.append({'url': url, 'issue': 'noindex in sitemap', 'file': str(file)})
    check('sitemap export consistency', sitemap.is_file() and url_count > 0 and not sitemap_issues,
          {'urls_checked': url_count, 'issues': sitemap_issues})

    overlay = Path(__file__).resolve().parents[1] / 'maintenance/audit-20261205/overlay.json'
    check('audited fixes manifest exists', overlay.is_file(), str(overlay))
    if overlay.is_file():
        manifest = json.loads(overlay.read_text())
        for requirement in manifest['entrypoints']:
            page = args.export / requirement['path']
            check('audited entrypoint retained: ' + requirement['path'] + ' -> ' + requirement['contains'],
                  page.is_file() and requirement['contains'] in page.read_text(),
                  'A new build must port these fixes and update the audited entrypoints')
        for entry in manifest['files']:
            asset = args.export / entry['path']
            digest = hashlib.sha256(asset.read_bytes()).hexdigest() if asset.is_file() else None
            check('audited fix retained: ' + entry['path'], digest == entry['after_sha256'],
                  'Patched asset verified' if digest == entry['after_sha256'] else
                  'Missing or changed build: port and retest the fix before updating its manifest')

    print(json.dumps({'export': str(args.export), 'passed': all(r['pass'] for r in results),
                      'checks': results}, indent=2))
    return 0 if all(r['pass'] for r in results) else 1


if __name__ == '__main__':
    raise SystemExit(main())
