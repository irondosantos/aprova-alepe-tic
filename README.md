# Aprova ALEPE TIC

Resolvedor de questões para o concurso de **Analista Legislativo — Tecnologia da Informação** da Assembleia Legislativa de Pernambuco, construído a partir dos editais e das provas de Assembleias Legislativas.

## Como usar

Abra `app/index.html` no navegador (duplo clique). O app não precisa de instalação nem de servidor. O progresso fica salvo no navegador; use **⚙ → Exportar progresso** para fazer backup.

| Tela | O que faz |
|---|---|
| Painel | Recomenda o próximo tópico (peso × o quanto falta dominar) e inicia uma **sessão 20/80** cronometrada: 20% de teoria, 80% de questões |
| Trilha | 25 tópicos em dois blocos: **Conhecimentos Gerais** (Português, RLM, Constitucional, Administrativo, AFO, Penal, Processo Penal, Informática, Processo Legislativo) e **TI**, em ordem de peso e dificuldade |
| Questões | Resolvedor com filtros (tópico, origem, banca, formato, situação). Origem: provas reais, inéditas, **listas do curso preparatório**, **atualidades da semana** ou **simulado ALEPE**. Mostra assunto, texto de apoio, gabarito e comentário |
| Provas reais | 42 provas (2020–2026) para resolver inteiras, na ordem oficial e com cronômetro |
| Simulado | Sorteio ponderado por peso, filtrável por conteúdo (gerais/TI), origem e banca |
| Curso | Notas de estudo de 9 matérias (45 aulas) na sequência do curso preparatório da ALEPE, com link para as questões das listas |
| Atualidades | Lotes semanais de questões inéditas sobre notícias de TIC cobráveis em Assembleia, com as fontes |
| Discursivas | 12 discursivas **reais** (FGV/ALEGO 2026 e IDECAN/ALECE 2026) e 7 estudos de caso inéditos, com correção pelo espelho ou opcionalmente por IA |
| Revisão | Fila com as questões erradas |
| Editais | Editais analisados e provas incorporadas |

## Banco de questões

| Origem | Quantidade |
|---|---|
| Questões **reais** com gabarito oficial e comentário | 1.676 |
| Simulado preparatório ALEPE (estilo FGV, **gabarito elaborado pelo app**) | 65 |
| Questões **inéditas** de TI e de conhecimentos gerais (explicação por alternativa) | 173 |
| **Atualidades TIC da semana** (lote de 07 a 13/12/2026) | 12 |
| Questões de provas públicas usadas nas **listas do curso preparatório** (206 com gabarito elaborado pelo app) | 426 |
| **Total** | **2.352** |

### Provas reais incorporadas

| Banca | Provas |
|---|---|
| FGV | ALEAM 2025 (Analista de Sistema, Programador, Redes, Técnico de Apoio ao Usuário, Design — só gerais e informática) · ALERO 2026 (ADS, Banco de Dados, Redes, Engenharia de Computação) · ALEGO 2026 (5 cargos) · ALEMA 2023 (Sistemas, Redes) · ALETO 2024 (Sistemas, Desenvolvedor, Suporte de Infraestrutura, Web Designer, Suporte Técnico, Design — só gerais e informática) · ALEP/PR 2024 (Desenvolvimento) · ALESC 2024 (Sistemas) · Senado Federal 2022 (Análise de Sistemas; Consultor de Comunicações e TI) · Câmara dos Deputados 2024 (Consultor Área XIV) · Câmara Municipal de Fortaleza 2024 (Informática) |
| FCC | ALEAP 2020 (Banco de Dados, Desenvolvimento, Segurança da Informação, Redes) |
| VUNESP | ALESP 2022 (Infraestrutura, Suporte, DBA, Desenvolvimento, Webdesigner) · Câmara de Olímpia 2022 (Analista de Sistemas) |
| FUMARC | ALMG 2023 (Desenvolvimento de Sistemas — 4 alternativas, gabarito após recursos) |
| IBGP | Câmara Municipal de Porto Velho 2026 |
| IDECAN | ALECE 2026 (Análise de Dados) — **gabarito preliminar** |

- **Não incluídas:** questões anuladas; questões que dependem de figura, tabela, tira, sublinhado ou fórmula perdidos na extração do PDF; questões de inglês; especialidades fora de TIC (design gráfico, comunicação social, ciência política); gerais repetidas entre cargos do mesmo concurso (publicadas uma vez, mas presentes na prova completa).
- **Simulado ALEPE:** caderno preparatório sem gabarito oficial. As respostas foram resolvidas para o app e as de Regimento foram conferidas na Resolução ALEPE nº 1.891/2023 (Regimento Interno) e na Resolução nº 646/2003 (Código de Ética).
- Os **comentários** das questões reais foram elaborados para o app. Quando o gabarito oficial é discutível, o comentário diz isso.

### Atualizar as questões reais

```
cd provas                # provas de 2025–2026
python extrair.py && python extrair2.py && python montar.py     # → app/js/data/questoes-reais.js

cd ../provas2            # provas da pasta provas_ALE-PE (2020–2026)
python extrair3.py       # cadernos e gabaritos → extraidas/*.json
python montar2.py        # extraídas + anotacoes/*.txt → app/js/data/questoes-reais-2.js
python checar.py         # procura ruído de extração remanescente
```

Cada linha de `anotacoes/*.txt` segue o formato `número|tópico|assunto|comentário[|enunciado substituto[|alternativas separadas por " ;; "]][|GAB=X]` ou `número|SKIP|motivo`. Nunca use `|` dentro do comentário. Um enunciado que começa com `+` é acrescentado antes do original (útil para resumir um esquema que estava em figura). `GAB=X` só é usado no simulado, que não tem gabarito oficial. Os builders interrompem se alguma questão válida ficar sem anotação.

Os gabaritos são lidos com cuidado para não invadir o cargo seguinte no mesmo PDF (FUMARC: corte no próximo `CADERNO`; VUNESP: corte no próximo `NNN. PROVA`).

### Material do curso preparatório

As apostilas do curso (`material/`) são material licenciado e **não são versionadas** (`material/`, `material_txt/` e `curso/extraidas.json` estão no `.gitignore`). No app entram apenas:

- notas de estudo escritas pelo app, seguindo a sequência de aulas (`app/js/data/material-curso*.js`);
- as questões de **provas públicas** das listas (FGV, FCC etc.), com assunto e comentário próprios.

```
cd curso
python extrair.py && python dedup.py   # material_txt/c → extraidas.json (local)
python montar.py                       # extraidas.json + anotacoes/*.txt → app/js/data/questoes-curso.js
```

Formato da anotação: `chave|tópico|assunto|comentário[|enunciado substituto][|alternativas ;; separadas][|GAB=X]` ou `chave|SKIP|motivo`. Questões que dependem de tabela/figura perdida ou ambíguas foram puladas.

### Atualidades da semana

As questões ficam em `app/js/data/questoes-semana.js`. Para publicar uma nova semana, acrescente um objeto em `window.SEMANAS` (id, período, título e fontes) e as questões com `semana: "<id>"`, `fonte` (URL da notícia) e `exp` com uma explicação por alternativa.

## Estrutura

```
app/                         aplicativo (HTML + JS, sem build)
  js/data/topicos*.js        tópicos, pesos e teoria (TI e gerais)
  js/data/questoes-*.js      questões inéditas
  js/data/questoes-reais.js  GERADO — provas 2025–2026 (provas/)
  js/data/questoes-reais-2.js GERADO — provas 2020–2026 e simulado (provas2/)
  js/data/questoes-semana.js atualidades TIC semanais
  js/data/questoes-curso.js  GERADO — listas do curso preparatório (curso/)
  js/data/material-curso*.js notas de estudo por matéria/aula
  js/data/discursivas*.js    discursivas inéditas e reais
editais/                     editais baixados (2014–2025)
provas/                      cadernos 2025–2026, extratores e anotações
provas_ALE-PE/               cadernos e gabaritos enviados pelo usuário (2020–2026)
provas2/                     extrator, anotações e builder dessas provas
curso/                       extrator, anotações e builder das listas do curso (apostilas fora do git)
```
