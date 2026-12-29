#!/usr/bin/env python3
"""Create an indexable production copy of this site.
Usage: python3 _launch/make-launch-build.py ../launch-site
"""
import os, re, shutil, sys
src = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
dst = os.path.abspath(sys.argv[1])
if os.path.exists(dst): sys.exit(f"{dst} already exists")
shutil.copytree(src, dst, ignore=shutil.ignore_patterns('.git', '*.md', 'redirects.csv', 'research', '_launch', 'site.css', '.nojekyll'))
for d, _, fs in os.walk(dst):
    for f in fs:
        p = os.path.join(d, f)
        if f == 'index.html':
            s = open(p, encoding='utf-8').read()
            s = s.replace('content="noindex, nofollow"', 'content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"')
            open(p, 'w', encoding='utf-8').write(s)
        elif f == '404.html':
            s = open(p, encoding='utf-8').read().replace('/mikemontes-precinct-chair/', '/')
            open(p, 'w', encoding='utf-8').write(s)
r = os.path.join(dst, 'robots.txt')
s = ''.join(l for l in open(r) if not l.startswith('#'))
open(r, 'w').write(s)
shutil.copy(os.path.join(src, '_launch', '_redirects'), os.path.join(dst, '_redirects'))
print("Launch build written to", dst)
