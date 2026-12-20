"""python dump.py <trecho do nome do arquivo> [ini fim] — questões únicas (não duplicadas), com chave num (ou numb, numc se repetido)"""
import json,sys
d=json.load(open('extraidas.json',encoding='utf-8'))
def chaves(qs):
    vis={}; out=[]
    for q in qs:
        n=str(q['num']); c=vis.get(n,0); vis[n]=c+1
        out.append(n+('' if c==0 else 'bcdefg'[c-1]))
    return out
if __name__=='__main__':
    arq=next(k for k in d if sys.argv[1] in k)
    ini,fim=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (0,999)
    print('######',arq)
    for k,q in zip(chaves(d[arq]),d[arq]):
        if q.get('dup') or not ini<=q['num']<=fim: continue
        print(f"### {k} [{q['gab']}] ({q['banca']} {q['ano']})\n{q['enunciado']}")
        for L,a in zip('ABCDE',q['alts']): print(f" {L}) {a}")
