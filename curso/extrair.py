"""Extrai questões objetivas das listas do material do curso (texto em ../material_txt/c) -> extraidas.json

Cada arquivo tem seu próprio estilo de numeração; o marcador de início de questão é escolhido por arquivo,
do mais específico ao mais genérico. Ruído de slides (cabeçalhos repetidos) é removido.
"""
import json, re, glob, os
SRC = os.path.join(os.path.dirname(__file__), "..", "material_txt", "c")
MARCAS = [
    ("questao", re.compile(r"^\s*QUEST[ÃA]O\s*-?\s*(\d{1,3})\b\s*(.*)$")),
    ("ano", re.compile(r"^\s*(\d{1,3})\s+(Ano:\s*\d{4}.*)$")),
    ("parbanca", re.compile(r"^\s*(\d{1,3})\s*\)?\s*(\([A-Za-zÀ-ú\s\-\.]+/\s*\d{4}\).*)$")),
    ("bancatraco", re.compile(r"^\s*(\d{1,3})\s*[\.\)]\s*([A-Z][A-Za-z\.]{1,15}(?: [A-Z][A-Za-z\.]{0,15}){0,3}\s*-\s*\d{4}\s*-.*)$")),
    ("detonando", re.compile(r"^\s*(\d{1,3})\s*[\.\)]\s*((?:QUEST[ÃA]O DETONANDO|[A-Z][A-Za-z\.]{1,15}(?: [A-Z][A-Za-z\.]{0,15}){0,3}\s*-\s*\d{4}).*)$")),
    ("generico", re.compile(r"^\s*(\d{1,3})\s*[\)\.\-–]\s+(\S.*)$")),
]
ALT_P = re.compile(r"^\s*\(?([A-Ea-e])[\)\.]\s*(\S.*)$")
ALT_S = re.compile(r"^\s*([A-E])\s+(\S.*)$")
GABI = re.compile(r"(?i)^\s*(?:letra|gabarito\s*:?|resposta\s*:?|gab\.?\s*:?)\s*([A-E])\b")
RUIDO = re.compile(r"(?i)profjairoteixeira|^\s*\d*\s*MATEM[ÁA]TICA PROF\..*|PRINC[ÍI]PIOS DE CONTAGEM$|PROBABILIDADES$|I N F O R M [ÁA] T I C A")

def norm(s): return re.sub(r"\s+", " ", s).strip()

def fonte(t):
    m = re.search(r"Ano:\s*(\d{4})\s*Banca:\s*([^\s]+)", t)
    if m: return m.group(2), int(m.group(1))
    m = re.search(r"\(([A-Za-zÀ-ú\-\s\.]+?)\s*/\s*(\d{4})\)", t) or re.search(r"\b([A-Z][A-Za-z\-\.]{2,})\s*-\s*(\d{4})\s*-", t)
    if m: return m.group(1).strip(), int(m.group(2))
    return None, None

def tabela_gab(linhas):
    g = {}
    for i, l in enumerate(linhas):
        if re.search(r"(?i)gabarito", l):
            nums, lets = [], []
            for l2 in linhas[i + 1:i + 40]:
                s = l2.strip()
                if s and re.fullmatch(r"[\d\s]+", s): nums += [int(x) for x in s.split()]
                elif s and re.fullmatch(r"(?:[A-Ea-e](?:\s+|$))+", s + " "): lets += s.upper().split()
                for m in re.finditer(r"(\d{1,3})\s*[-–\.:)]?\s+([A-Ea-e])\b", l2): g[int(m.group(1))] = m.group(2).upper()
            for n, x in zip(nums, lets): g[n] = x
    return g

def preparar(t):
    out = []
    for l in t.splitlines():
        if RUIDO.search(l):
            l = RUIDO.sub(" ", l)
        # quebra questão/alternativas embutidas no meio da linha
        for p in re.split(r"\s(?=\d{1,2}\)\s*\([A-Z][A-Za-z\-\s\.]*/\s*\d{4}\))|\s(?=[a-e]\)\s)", l):
            if p.strip(): out.append(p)
    return out

def extrair(arq):
    linhas = preparar(open(arq, encoding="utf-8").read())
    gab = tabela_gab(linhas)
    estilo = next(((n, rx) for n, rx in MARCAS if sum(1 for l in linhas if rx.match(l)) >= 3), MARCAS[-1])
    nome, INI = estilo
    usa_p = sum(1 for l in linhas if re.match(r"^\s*\(?[Bb][\)\.]", l)) >= sum(1 for l in linhas if re.match(r"^\s*B\s+\S", l))
    qs, cur = [], None
    for l in linhas:
        m = INI.match(l)
        if m:
            n = int(m.group(1))
            aceita = nome != "generico" or cur is None or len(cur["alts"]) >= 4 or n == cur["num"] + 1
            if aceita:
                if cur: qs.append(cur)
                cur = {"num": n, "enun": [m.group(2)], "alts": [], "gab": None}
                continue
        if cur is None: continue
        g = GABI.match(l)
        if g and len(cur["alts"]) >= 4: cur["gab"] = g.group(1).upper(); continue
        a = (ALT_P if usa_p else ALT_S).match(l)
        k = len(cur["alts"])
        if a and k < 5 and a.group(1).upper() == "ABCDE"[k] and (k or cur["enun"]):
            cur["alts"].append(a.group(2)); cur["cont"] = 0; continue
        if cur["alts"]:
            if len(cur["alts"]) >= 4 and re.match(r"^\s*(GABARITO|\d{1,3}\s*$)", l): continue
            cur["cont"] = cur.get("cont", 0) + 1
            if len(cur["alts"]) >= 4 and (cur["cont"] > 4 or re.fullmatch(r"[A-ZÀ-Ú\s\d\.,–-]{6,}", l.strip())): cur["fim"] = True
            if not cur.get("fim"): cur["alts"][-1] += " " + l.strip()
        else: cur["enun"].append(l.strip())
    if cur: qs.append(cur)
    out = []
    for q in qs:
        if len(q["alts"]) < 4: continue
        e = norm(" ".join(q["enun"]))
        b, a = fonte(e)
        alts = [norm(re.split(r"\s(?:\d{1,3}\s+)?(?:GABARITO|O que você aprendeu|Atenção:|Leia o texto)", x)[0]) for x in q["alts"]]
        out.append({"num": q["num"], "enunciado": e, "alts": alts, "gab": q["gab"] or gab.get(q["num"]), "banca": b, "ano": a, "estilo": nome})
    return out

if __name__ == "__main__":
    res = {}
    for f in sorted(glob.glob(os.path.join(SRC, "*.txt"))):
        qs = extrair(f)
        if qs: res[os.path.basename(f)] = qs
    json.dump(res, open(os.path.join(os.path.dirname(__file__), "extraidas.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    tot = 0
    for k, v in res.items():
        tot += len(v); print(f"{len(v):4d} q · gab {sum(1 for q in v if q['gab']):3d} · {v[0]['estilo']:10s} · {k[:70]}")
    print("total", tot)
