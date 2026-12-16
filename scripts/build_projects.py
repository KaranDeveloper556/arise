import pdfplumber,sys,json,re
p=pdfplumber.open(sys.argv[1])
projects={};flag_rows=[];overview=[]
for i,pg in enumerate(p.pages):
    for t in pg.extract_tables():
        for r in t:
            r=[(c or '').replace('\n',' ').strip() for c in r]
            if len(r)==4 and r[0].isdigit():
                projects[int(r[0])]={'level':int(r[0]),'name':r[1],'build':r[2],'stack':r[3]}
            elif len(r)==2 and r[0] in ('Frontend','Backend','Database','AI','Testing','DevOps','Infrastructure'):
                flag_rows.append((i+1,r))
            elif len(r)==5 and r[0].isdigit():
                overview.append(r)
print(len(projects),sorted(set(range(1,101))-set(projects)))
print(len(flag_rows)); print(overview)
text='\n'.join(pg.extract_text() for pg in p.pages)
json.dump({'projects':[projects[k] for k in sorted(projects)],'flag_rows':flag_rows,'overview':overview},open(sys.argv[2],'w'),indent=1)
open(sys.argv[3],'w').write(text)
