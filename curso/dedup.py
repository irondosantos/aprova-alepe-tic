import json,re,unicodedata,hashlib,glob,os
def chave(s):
    s=unicodedata.normalize("NFD",s.lower()); s=re.sub(r"[^a-z0-9]","",s); s=re.sub(r"^(ano\d{4}banca\w+?orgao|\(?[a-z]+\d{4}\)?)","",s)
    return hashlib.md5(s[:180].encode()).hexdigest()
d=json.load(open('extraidas.json',encoding='utf-8'))
# chaves já no app
app=set()
for f in glob.glob('../app/js/data/questoes*.js'):
    t=open(f,encoding='utf-8').read()
    for m in re.finditer(r'"?enunciado"?\s*:\s*"((?:[^"\\]|\\.){40,})"',t): app.add(chave(re.sub(r'<[^>]+>|&[a-z#0-9]+;',' ',m.group(1))))
seen={}; out={}; nd=na=0
for arq,qs in sorted(d.items(), key=lambda kv: -sum(1 for q in kv[1] if q["gab"])/len(kv[1])):
    for q in qs:
        k=chave(re.sub(r"^.*?(Prova:.*?\s-\s[^-]*-\s[^-]*?\s|\)\s)", "", q['enunciado'][:300], count=1)+q['enunciado'][300:]) if False else chave(q['enunciado'][-400:])
        if k in app: q['dup']='app'; na+=1
        elif k in seen: q['dup']=seen[k]; nd+=1
        else: seen[k]=f"{arq[:40]}#{q['num']}"
    out[arq]=qs
json.dump(out,open('extraidas.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
for arq,qs in sorted(out.items()):
    u=[q for q in qs if not q.get('dup')]
    if u: print(f"{len(u):4d} únicas · gab {sum(1 for q in u if q['gab']):3d} · {arq[:80]}")
print('dup internas',nd,'já no app',na,'únicas',sum(1 for qs in out.values() for q in qs if not q.get('dup')))
