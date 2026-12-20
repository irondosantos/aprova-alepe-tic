"""Junta curso/extraidas.json + curso/anotacoes/*.txt e gera app/js/data/questoes-curso.js.

As listas do curso preparatório reúnem questões de concursos públicos (FGV, IBFC, AOCP...).
Só entra no app o que foi anotado: enunciado e alternativas da prova pública, com comentário escrito para o app.
O texto teórico do curso NÃO é copiado (material licenciado) — ver material-curso.js, escrito com palavras próprias.

Formato da anotação: chave|tópico|assunto|comentário[|enunciado substituto ("+texto" = prefixo)[|alternativas ;; separadas]][|GAB=X]
                     chave|SKIP|motivo
A chave é a mesma do dump.py (num, ou numb/numc quando o número se repete no arquivo).
"""
import hashlib, html, json, re, sys, unicodedata
from pathlib import Path

BASE = Path(__file__).parent
APP = BASE.parent / "app" / "js" / "data"
sys.path.insert(0, str(BASE))
from dump import d as EXTRAIDAS, chaves  # noqa: E402

# anotação -> (trecho do nome do arquivo extraído, matéria, gabarito da lista?)
ARQUIVOS = [
    ("port-c1", "Língua Portuguesa - Caderno", "Língua Portuguesa", True),
    ("rlm-q1", "Lógico - Questões 1", "Raciocínio Lógico", True),
    ("rlm-comb", "Análise Combinatória", "Raciocínio Lógico", False),
    ("rlm-prob", "Probabilidades", "Raciocínio Lógico", False),
    ("fin-q1", "TÓPICOS--1--a--4", "Direito Financeiro e AFO", False),
    ("fin-cred", "Wilson_Créditos Adicionais", "Direito Financeiro e AFO", False),
    ("fin-qcred", "QUESTÕES--CRÉDITOS--ADICIONAIS", "Direito Financeiro e AFO", False),
    ("fin-desp", "QUESTÕES--DESPESA", "Direito Financeiro e AFO", False),
    ("fin-rec", "QUESTÕES--RECEITA", "Direito Financeiro e AFO", False),
    ("fin-t3", "QUESTÕES--_TÓPICO--3", "Direito Financeiro e AFO", False),
    ("fin-lrf", "LRF_PARTE--1", "Direito Financeiro e AFO", False),
    ("fin-rap", "Restos a Pagar", "Direito Financeiro e AFO", False),
    ("fin-ciclo", "TÓPICO--3_CICLO", "Direito Financeiro e AFO", False),
    ("fin-teoria", "TÓPICO--3_TEORIA", "Direito Financeiro e AFO", False),
    ("info", "MICHERLON SANTOS_", "Informática", False),
    ("info-docx", "MICHERLON--SANTOS.docx", "Informática", False),
    ("penal-3", "Direito Penal 3", "Direito Penal", False),
    ("penal-4", "Direito Penal 4", "Direito Penal", False),
    ("procpenal-2111", "Processual Penal 21.11", "Direito Processual Penal", False),
    ("procpenal-2612", "Processual Penal 26.12", "Direito Processual Penal", False),
    ("procpenal-2811", "Processual Penal 28.11", "Direito Processual Penal", False),
    ("procpenal-3110", "Processual Penal 31.10", "Direito Processual Penal", False),
    ("adm-q1", "Direito Administrativo - Questões 1", "Direito Administrativo", True),
    ("adm-c2", "Direito Administrativo_Caderno 2", "Direito Administrativo", True),
    ("const-c1", "Constitucional_Caderno 1", "Direito Constitucional", True),
]
TOPICOS = {"port", "rlm", "const", "adm", "leg", "fin", "info", "penal", "procpenal"}

# marcas de autoria/página do material (nunca vão para o app)
RUIDO = [
    r"@\w[\w.]*", r"\bProf\.\s+Micherlon\s+Santos\b", r"(?:ALEPE|DIREITO PENAL|PROCESSO PENAL|DIREITO PROCESSUAL PENAL)\s+–\s+PROF\.[^@]*",
    r"Suporte pelo WhatsApp:\s*\(\d+\)\s*[\d.\-]+", r"danilooomelo", r"Resumaço prof\.\s*\w+", r"---\s*slide\s*\d+", r"\s-\s\d{1,2}\s-(?=\s|$)",
]
RUIDO_RE = re.compile("|".join(RUIDO), re.I)
# título de seção em caixa alta grudado depois do fim de uma alternativa (ex.: "18. 2) TIPOS DE PROBLEMAS", "monitor. SOFTWARE")
SECAO_ALT = re.compile(r"(?<=[.;:!?\d)%])\s+(?:\d\)\s+|\d\.\d\.?\s+|TÓPICO\s+\d+:\s*)?[A-ZÁÉÍÓÚÂÊÔÃÕÇ]{4,}(?:[\s\-–:]+[A-ZÁÉÍÓÚÂÊÔÃÕÇ“”\"()]{2,})*\b.*$", re.S)
ALT_REPETIDA = re.compile(r"\s+\(?[A-E]\)\s.*$", re.S)  # alternativas seguintes repetidas dentro da última
SECAO_ENUN = re.compile(r"\s\d\)\s+[A-ZÁÉÍÓÚÂÊÔÃÕÇ][A-ZÁÉÍÓÚÂÊÔÃÕÇ ]{5,}[A-ZÁÉÍÓÚÂÊÔÃÕÇ](?=\s)")
BANCA_RE = [
    re.compile(r"Ano:\s*(\d{4})\s*Banca:\s*([A-Za-zÀ-ú./ ]+?)\s+Órgão"),
    re.compile(r"\(([A-Z][A-Za-z./ ]{1,25})\s*/\s*(\d{4})"),
    re.compile(r"^\(?([A-Z][A-Za-z./ ]{1,30}?)\s+-\s+(\d{4})\s+-"),
]


def limpo(s):
    s = RUIDO_RE.sub(" ", s)
    return re.sub(r"\s{2,}", " ", s).strip(" -–")


def limpar_alt(s, ultima):
    s = limpo(s)
    s = SECAO_ALT.sub("", s)
    if ultima:
        s = ALT_REPETIDA.sub("", s)
    return s.strip()


def banca_ano(q):
    if q.get("banca") and q.get("ano"):
        return q["banca"], q["ano"]
    e = q["enunciado"]
    for i, rx in enumerate(BANCA_RE):
        m = rx.search(e)
        if m:
            a, b = m.groups()
            return (b.strip(), int(a)) if i == 0 else (a.strip(), int(b))
    m = re.match(r"\(?(FGV|FCC|CESPE|CEBRASPE|VUNESP|IDECAN|IBFC|CESGRANRIO|IADES|QUADRIX|AOCP|INSTITUTO AOCP|FUMARC|IBGP|CONSULPLAN|SELECON)\b", e)
    if m:
        return m.group(1), None
    return "—", None


def separar_alt_a(enun, alts):
    """Na extração, quando o enunciado continua em frase iniciada por "A", o "A)" engole o artigo e a 1ª alternativa
    recebe o resto do enunciado: "Lei nº X ... é: A inconstitucional, ..." -> devolve o trecho ao enunciado."""
    a = alts[0]
    ms = list(re.finditer(r"\s+A\s+(?=\S)", a))
    if len(a) > 50 and ms:
        m = ms[-1]
        if m.start() >= 30:
            return enun.rstrip() + " A " + a[: m.start()].strip(), [a[m.end():].strip()] + alts[1:]
    return enun, alts


def ler_anotacoes(nome):
    res = {}
    for linha in (BASE / "anotacoes" / f"{nome}.txt").read_text(encoding="utf-8").splitlines():
        if not linha.strip() or linha.startswith("#"):
            continue
        partes = linha.split("|")
        k = partes[0].strip()
        if partes[1] == "SKIP":
            res[k] = {"skip": partes[2] if len(partes) > 2 else ""}
            continue
        gab = [p for p in partes[4:] if re.fullmatch(r"GAB=[A-E]", p.strip())]
        partes = [p for p in partes if p not in gab]
        a = {"t": partes[1], "assunto": partes[2], "com": partes[3]}
        if gab:
            a["gab"] = gab[0].strip()[-1]
        if len(partes) > 4 and partes[4].strip():
            a["enun"] = partes[4]
        if len(partes) > 5 and partes[5].strip():
            a["alts"] = [x.strip() for x in partes[5].split(" ;; ")]
        res[k] = a
    return res


def chave_texto(s):
    s = unicodedata.normalize("NFD", s.lower())
    return hashlib.md5(re.sub(r"[^a-z0-9]", "", s)[-300:].encode()).hexdigest()


def main():
    saida, faltas, vistos, avisos = [], [], set(), []
    for nome, trecho, materia, gab_lista in ARQUIVOS:
        arq = next((k for k in EXTRAIDAS if trecho in k), None)
        if not arq:
            faltas.append(f"{nome}: arquivo '{trecho}' não encontrado")
            continue
        anot = ler_anotacoes(nome)
        usadas = set()
        for k, q in zip(chaves(EXTRAIDAS[arq]), EXTRAIDAS[arq]):
            if q.get("dup"):
                continue
            a = anot.get(k)
            if a is None:
                faltas.append(f"{nome} #{k}: sem anotação")
                continue
            usadas.add(k)
            if "skip" in a:
                continue
            if a["t"] not in TOPICOS:
                faltas.append(f"{nome} #{k}: tópico inválido {a['t']}")
                continue
            gab = a.get("gab") or q.get("gab")
            if not gab:
                faltas.append(f"{nome} #{k}: sem gabarito")
                continue
            enun = SECAO_ENUN.sub(" ", limpo(q["enunciado"]))
            alts = [limpar_alt(x, i == len(q["alts"]) - 1) for i, x in enumerate(q["alts"])]
            if "alts" not in a:
                enun, alts = separar_alt_a(enun, alts)
            else:
                alts = a["alts"]
            if "enun" in a:
                enun = (a["enun"][1:].strip() + " " + enun).strip() if a["enun"].startswith("+") else a["enun"]
            if len(alts) not in (4, 5) or any(not x for x in alts):
                faltas.append(f"{nome} #{k}: {len(alts)} alternativas / vazia")
                continue
            if "ABCDE".index(gab) >= len(alts):
                faltas.append(f"{nome} #{k}: gabarito {gab} fora das alternativas")
                continue
            for x in alts:
                if len(x) > 600:
                    avisos.append(f"{nome} #{k}: alternativa longa ({len(x)})")
            ch = chave_texto(enun)
            if ch in vistos:
                continue
            vistos.add(ch)
            banca, ano = banca_ano(q)
            elaborado = not gab_lista or ("gab" in a and q.get("gab") and a["gab"] != q["gab"]) or not q.get("gab")
            item = dict(id=f"curso-{nome}-{k}", t=a["t"], assunto=a["assunto"], banca=banca, tipo="me", dif=2, real=True, curso=True,
                        prova=f"{banca} {ano}" if ano else banca,
                        base=f"Lista do curso preparatório · {materia} · questão {k}" + (f" · {banca} {ano}" if ano else ""),
                        enunciado=html.escape(enun), alts=[html.escape(x) for x in alts], correta="ABCDE".index(gab), exp=[],
                        com=html.escape(a["com"]),
                        obs="Gabarito e comentário elaborados pelo app" if elaborado else "Gabarito da lista, conferido; comentário do app")
            if elaborado:
                item["gabApp"] = True
            saida.append(item)
        sobra = set(anot) - usadas
        if sobra:
            avisos.append(f"{nome}: anotações sem questão correspondente: {sorted(sobra)}")
    if faltas:
        print(f"PROBLEMAS ({len(faltas)}):", *faltas, sep="\n  ")
        sys.exit(1)
    js = ("// GERADO por curso/montar.py — questões de concursos públicos reunidas nas listas do curso preparatório ALE-PE.\n"
          "// Enunciados e alternativas das provas públicas; comentários escritos para este app. Não editar à mão.\n"
          f"window.QUESTOES = (window.QUESTOES || []).concat({json.dumps(saida, ensure_ascii=False, indent=0)});\n")
    (APP / "questoes-curso.js").write_text(js, encoding="utf-8")
    por_t = {}
    for q in saida:
        por_t[q["t"]] = por_t.get(q["t"], 0) + 1
    print(f"{len(saida)} questões publicadas;", dict(sorted(por_t.items(), key=lambda x: -x[1])))
    print(f"gabarito elaborado pelo app: {sum(1 for q in saida if q.get('gabApp'))}")
    for a in avisos:
        print("aviso:", a)


if __name__ == "__main__":
    main()
