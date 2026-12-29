#!/usr/bin/env python3
"""Check every row in redirects.csv and _launch/wp-ids.json with curl.
Usage: python3 _launch/test-redirects.py https://example.pages.dev > _launch/redirect-test.txt
Exit code 1 if anything fails.
"""
import csv, json, os, re, subprocess, sys, datetime
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlparse, urljoin
L = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(L)
HOST = sys.argv[1].rstrip('/')
PROD = 'https://mikemontesforprecinctchair.com'

def get(path):
    code, loc = '000', ''
    for _ in range(3):
        out = subprocess.run(['curl', '-s', '-o', '/dev/null', '-D', '-', '--max-time', '30', '-w', '%{http_code} %{redirect_url}', HOST + path], capture_output=True, text=True).stdout
        code, _, loc = out.rsplit('\n', 1)[-1].partition(' ')
        if code not in ('000', '429', '502', '503'): break
    robots = re.search(r'(?im)^x-robots-tag:\s*(.+?)\s*$', out)
    return code, loc, robots.group(1) if robots else ''

def rel(loc):
    u = urlparse(urljoin(HOST + '/', loc))
    return (u.path + ('?' + u.query if u.query else '')) if u.netloc == urlparse(HOST).netloc else loc

rows = list(csv.DictReader(open(os.path.join(ROOT, 'redirects.csv'), encoding='utf-8')))
cases = []
for i, r in enumerate(rows, 1):
    o, n = urlparse(r['old_url']).path, urlparse(r['new_url']).path
    cases.append(('csv', o, r['status'], n))
    if o.endswith('/') and o != '/': cases.append(('no-slash', o[:-1], '301', n))
for k, n in json.load(open(os.path.join(L, 'wp-ids.json'))).items(): cases.append(('wp-id', '/?p=' + k, '301', n))
first = next(iter(json.load(open(os.path.join(L, 'wp-ids.json'))).items()))
cases += [('pattern', '/?page_id=' + first[0], '301', first[1]), ('pattern', '/index.php?p=' + first[0], '301', first[1]),
          ('pattern', '/?cat=1', '301', '/news/'), ('pattern', '/page/7/', '301', '/news/'), ('pattern', '/category/any/page/3/', '301', '/news/'),
          ('pattern', '/tag/any/', '301', '/news/'), ('pattern', '/author/someone/', '301', '/news/'), ('pattern', '/wp-content/uploads/2020/01/x.jpg', '301', '/news/'),
          ('keep', '/contact/?topic=chair', '200', '/contact/?topic=chair'), ('keep', '/?utm_source=test', '200', '/?utm_source=test'),
          ('keep', '/denton-county-precinct-chairs/', '200', '/denton-county-precinct-chairs/'), ('keep', '/sitemap.xml', '200', '/sitemap.xml'),
          ('404', '/this-page-does-not-exist/', '404', ''), ('404', '/README.md', '404', '')]
finals = sorted({c[3] for c in cases if c[2] == '301'})
with ThreadPoolExecutor(12) as ex:
    res = list(ex.map(get, [c[1] for c in cases])); fin = dict(zip(finals, ex.map(get, finals)))
lines, tally, bad = [], {}, 0
for (kind, o, want, n), (code, loc, rob) in zip(cases, res):
    ok = code == want
    extra = ''
    if want == '301':
        got, end = rel(loc), fin[n][0]
        ok = ok and got == n and end == '200'; extra = f' -> {got} [{end}]' + ('' if got == n else f' EXPECTED {n}')
    if urlparse(HOST).hostname.endswith('.pages.dev') and want == '200' and 'noindex' not in rob: ok = False; extra += ' MISSING noindex'
    if HOST == PROD and 'noindex' in rob: ok = False; extra += ' UNEXPECTED noindex'
    t = tally.setdefault(kind, [0, 0]); t[0] += ok; t[1] += 1; bad += not ok
    lines.append(f"{'PASS' if ok else 'FAIL'}  {kind:<8} {code}  {o}{extra}")
n301 = sum(r['status'] == '301' for r in rows)
print(f'Redirect test against {HOST}')
print(f'Run: {datetime.datetime.now().astimezone():%Y-%m-%d %H:%M %Z}  (curl, one hop checked, then target fetched)')
print(f'redirects.csv: {len(rows)} rows = {n301} x 301 + {len(rows) - n301} kept URLs that must stay 200')
for k, (a, b) in tally.items(): print(f'  {k:<9} {a}/{b} passed')
print('RESULT:', 'ALL PASSED' if not bad else f'{bad} FAILED'); print()
print('\n'.join(sorted(lines, key=lambda s: not s.startswith('FAIL'))))
sys.exit(1 if bad else 0)
