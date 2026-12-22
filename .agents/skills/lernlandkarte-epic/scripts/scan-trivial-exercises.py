# Sucht in den Übungen von Explainer-Repos nach typischen Verrätern (Nachtrag 3 Epic Geschichte #546):
# Zahl in ordering, absurde Ablenker, richtige Option viel länger als die falschen, Signalwörter der Zeit,
# richtige Option meist an erster Stelle (die App mischt Einfachwahl auf den Seiten nicht).
# Aufruf: python3 -I scan-trivial-exercises.py <Ordner mit Klonen der Repos (Branch work)>
# Treffer sind Hinweise, keine Fehler: „gerade“ im Sinn von „ausgerechnet“ oder echte Panzer 1916 sind Fehlalarme.
import sys, os, re, yaml, glob, collections
ABSURD = re.compile(r'\b(Internet|Handy|Smartphone|Computer|Auto|Autos|Strom|Fernseh|Flugzeug|Pizza|Dinosaur)', re.I)
SIGNAL = re.compile(r'\b(gestern|morgen|nächste[nsr]? (Jahr|Woche)|gerade|übermorgen)\b', re.I)
def de(x):
    if isinstance(x, dict): return str(x.get('de', ''))
    return str(x or '')
def opts(q):
    o = q.get('options') or q.get('choices') or q.get('answers') or []
    out = []
    for e in o:
        if isinstance(e, dict): out.append((de(e.get('text', e)), bool(e.get('correct'))))
        else: out.append((de(e), False))
    return out
def walk(n):
    if isinstance(n, dict):
        if n.get('type') in ('single-choice', 'multiple-choice', 'true-false', 'ordering', 'matching', 'number'): yield n
        for v in n.values(): yield from walk(v)
    elif isinstance(n, list):
        for v in n: yield from walk(v)
res = collections.Counter(); hits = []
for repo in sorted(os.listdir(sys.argv[1])):
    for f in glob.glob(f'{sys.argv[1]}/{repo}/src/**/*.yaml', recursive=True):
        try: d = yaml.safe_load(open(f))
        except Exception: continue
        for q in walk(d):
            res[repo, 'n'] += 1
            t = q['type']; qid = q.get('id', '?'); text = de(q.get('text') or q.get('question'))
            if t == 'ordering':
                for it in q.get('items', []):
                    if re.search(r'\d', de(it)): hits.append((repo, qid, 'Zahl in ordering', de(it))); break
            o = opts(q)
            if o:
                for s, c in o:
                    if ABSURD.search(s): hits.append((repo, qid, 'absurder Ablenker?', s[:70]))
                corr = [s for s, c in o if c]; wrong = [s for s, c in o if not c]
                if t == 'single-choice' and len(corr) == 1:
                    res[repo, 'sc'] += 1; res[repo, 'erste'] += o[0][1]
                if len(corr) == 1 and wrong and len(corr[0]) > 1.6 * max(len(w) for w in wrong):
                    hits.append((repo, qid, 'richtige Option viel länger', corr[0][:70]))
            if SIGNAL.search(text) or any(SIGNAL.search(s) for s, _ in o):
                hits.append((repo, qid, 'Signalwort', text[:70]))
for r in sorted({k[0] for k in res}):
    sc = res[r, 'sc']; erste = res[r, 'erste']
    print(f'{r}: {res[r, "n"]} Übungen' + (f', richtige Option oben in {erste} von {sc} Einfachwahlen' if sc else ''))
    if sc >= 4 and erste / sc > 0.5: hits.append((r, '*', 'richtige Option meist oben', f'{erste}/{sc}'))
print('---', len(hits), 'Treffer')
for h in hits: print(' | '.join(h))
