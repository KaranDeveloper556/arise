import pdfplumber,sys,json
p=pdfplumber.open(sys.argv[1])
rows=[]
for pg in p.pages:
    words=pg.extract_words(extra_attrs=['size'])
    lines={}
    for w in words:
        lines.setdefault((round(w['top']),round(w['size'],1)),[]).append(w)
    for (top,size),ws in sorted(lines.items()):
        ws.sort(key=lambda w:w['x0'])
        rows.append((size,' '.join(w['text'] for w in ws)))
domains=[];cur=None;sub=None
for size,t in rows:
    if size in (6.0,24.0): continue
    if size==16.5:
        cur={'name':t,'intro':'','subcategories':[]};domains.append(cur);sub=None;continue
    if size==13.5:
        sub={'name':t,'items':[]};cur['subcategories'].append(sub);continue
    if sub is None: cur['intro']=(cur['intro']+' '+t).strip()
    else: sub['items'].append(t)
json.dump(domains,open(sys.argv[2],'w'),indent=1)
for d in domains:
    print(d['name'],sum(len(s['items']) for s in d['subcategories']),[s['name'] for s in d['subcategories']])
