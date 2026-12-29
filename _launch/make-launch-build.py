#!/usr/bin/env python3
"""Create an indexable production copy of this site for Cloudflare Pages.
Usage: python3 _launch/make-launch-build.py ../launch-site
"""
import json, os, shutil, sys
L = os.path.dirname(os.path.abspath(__file__))
src = os.path.dirname(L)
dst = os.path.abspath(sys.argv[1])
if os.path.exists(dst): sys.exit(f"{dst} already exists")
if dst.startswith(src + os.sep): sys.exit("Choose an output folder outside the repository")
shutil.copytree(src, dst, ignore=shutil.ignore_patterns('.git', '.gitignore', '*.md', 'redirects.csv', 'research', 'private', '_launch', 'site.css', '.nojekyll', 'become-a-precinct-chair'))
for d, _, fs in os.walk(dst):
    for f in fs:
        p = os.path.join(d, f)
        if f == 'index.html':
            s = open(p, encoding='utf-8').read()
            s = s.replace('content="noindex, nofollow"', 'content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"')
            s = s.replace('<p class="note">Draft for review before launch.</p>', '')
            s = s.replace('This preview does not run analytics', 'This site does not run analytics')
            # Keep Cloudflare email obfuscation from rewriting the address the forms rely on.
            s = s.replace('</head><body>', '</head><body><!--email_off-->').replace('</body></html>', '<!--/email_off--></body></html>')
            assert 'noindex' not in s and '/mikemontes-precinct-chair/' not in s, p
            open(p, 'w', encoding='utf-8').write(s)
        elif f == '404.html':
            s = open(p, encoding='utf-8').read().replace('/mikemontes-precinct-chair/', '/')
            open(p, 'w', encoding='utf-8').write(s)
r = os.path.join(dst, 'robots.txt')
s = ''.join(l for l in open(r) if not l.startswith('#'))
open(r, 'w').write(s)
for f in ('_redirects', '_headers'): shutil.copy(os.path.join(L, f), os.path.join(dst, f))
# Shared "/*" header block for the worker.
common, block = {}, None
for line in open(os.path.join(L, '_headers')):
    if not line.strip() or line.startswith('#'): continue
    if not line.startswith(' '): block = line.strip(); continue
    if block == '/*':
        k, v = line.strip().split(':', 1); common[k] = v.strip()
w = open(os.path.join(L, 'worker.js')).read()
w = w.replace('__IDS__', json.dumps(json.load(open(os.path.join(L, 'wp-ids.json'))))).replace('__HEADERS__', json.dumps(common, indent=1))
open(os.path.join(dst, '_worker.js'), 'w').write(w)
json.dump({'version': 1, 'include': ['/', '/index.php'], 'exclude': []}, open(os.path.join(dst, '_routes.json'), 'w'))
print("Launch build written to", dst)
