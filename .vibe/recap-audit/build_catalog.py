#!/usr/bin/env python3
"""Catalogue of the pages that "Loslegen" skips (leading recap pages of chapter 1) and of the first learning page.
Run from the directory that holds the cloned explainer repositories: python3 build_catalog.py > catalog.json"""
import re, os, json, yaml
EX = {'single-choice','language-task','matching','true-false','number','open-task','speaking-task','ordering','multiple-choice'}
def load(f):
    t = open(f).read()
    try: d = yaml.safe_load(t)
    except Exception: d = None
    return t, d
def tl(v, k='de'):
    return v.get(k) if isinstance(v, dict) else v
def rx(t, name): 
    m = re.search(rf'^{name}:\s*(.*)$', t, re.M); return m.group(1).strip().strip('"') if m else None
def types(t): 
    return re.findall(r'^\s*-?\s*type:\s*([a-z-]+)\s*$', t, re.M)
def info(path, t, d):
    ty = types(t)
    return {
        'file': path, 'parsed': d is not None,
        'title': tl(d.get('title')) if d else rx(t, 'title'),
        'recap': (d.get('recap') if d else rx(t, 'recap')),
        'competencies': d.get('competencies') if d else None,
        'scope': (d.get('scope') if d else None),
        'figures': ty.count('figure') + ty.count('labelled-figure'),
        'exercises': sum(1 for x in ty if x in EX),
        'interactive_other': sum(1 for x in ty if x in ('generated','vue-component')),
        'blocks': len(ty), 'chars': len(t),
    }
out = []
for r in sorted(os.listdir('.')):
    s = f'{r}/src'
    if not os.path.exists(f'{s}/app.yaml'): continue
    _, app = load(f'{s}/app.yaml')
    if not app: continue
    ch = (app.get('chapters') or [None])[0]
    if not ch: continue
    cp = f'{s}/{ch}/chapter.yaml'
    if not os.path.exists(cp): continue
    _, c = load(cp)
    pages = c.get('pages', [])
    lead, first, order = [], None, []
    for pg in pages:
        f = f'{s}/{ch}/{pg}.yaml'
        if not os.path.exists(f): continue
        t, d = load(f)
        i = info(f, t, d); order.append(pg)
        if i['recap'] and first is None: lead.append(i)
        elif first is None: first = i
    if not lead: continue
    out.append({'repo': r, 'chapter': ch, 'appIntro': tl(app.get('intro')),
                'chapterPages': order, 'skippedRecaps': lead, 'firstLearningPage': first,
                'verdict': None})
print(json.dumps(out, ensure_ascii=False, indent=1))
