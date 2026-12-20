// Conhecimentos gerais cobrados dos cargos de Analista de TI nas Assembleias.
// Pesos: na ALEPE 2014 (FCC), os Conhecimentos Gerais valeram 50 das 100 questões objetivas
// (Português, Inglês, Regimento Interno, Dir. Constitucional, Dir. Administrativo, Dir. Financeiro e Raciocínio Lógico);
// nas provas FGV 2025–2026, 40 de 70–80 questões.
window.TOPICOS.forEach(t => { t.grupo = "ti"; });
window.TOPICOS.push(
  {
    id: "port", grupo: "gerais", nome: "Língua Portuguesa", incidencia: 7, peso: 10, dificuldade: 3,
    editais: ["ALEPE 2014", "ALESC 2024", "ALEAM 2025", "ALERO 2026", "ALEGO 2026", "ALECE 2026", "ALEMS 2025"],
    teoria: `
<h3>O que mais cai (FCC e FGV)</h3>
<ul>
<li><b>Interpretação</b>: distinguir o que o texto diz do que o leitor supõe. Desconfie de alternativas com “sempre”, “exclusivamente”, “explicitamente defende”. Tipologia: narrativo (ações no tempo), descritivo (características, cenário), dissertativo (argumentos), injuntivo (instruções/ordens), expositivo/informativo.</li>
<li><b>Coesão</b>: referencial (pronomes, sinônimos, hiperônimos, nominalização: “trabalhar → o trabalho”, elipse) e sequencial (conectivos). Anáfora retoma; catáfora antecipa.</li>
<li><b>Conectivos</b>: adversativos (mas, porém, contudo), concessivos (embora, ainda que, por mais que, sem + infinitivo), causais (porque, já que, por + infinitivo), conclusivos (logo, portanto), finais (para que, a fim de).</li>
</ul>
<h3>Gramática</h3>
<ul>
<li><b>Concordância</b>: “haver” = existir é impessoal (“Houve problemas”, “Deve haver vagas”); silepse (concordância ideológica) de pessoa (“Os brasileiros somos...”), número e gênero.</li>
<li><b>Regência</b>: assistir (= ver) <i>a</i>; aspirar (= desejar) <i>a</i>; implicar (= acarretar) sem preposição; preferir algo <i>a</i> algo; agradecer algo <i>a</i> alguém; referir-se <i>a</i> (“a cujo”, “à qual”).</li>
<li><b>Crase</b>: a + a. Proibida antes de masculino, verbo, pronomes pessoais/indefinidos (ninguém, toda), “a” no singular + plural. Facultativa antes de possessivo feminino e nomes próprios femininos.</li>
<li><b>Pronomes relativos</b>: “cujo” indica posse e não admite artigo depois (cuja mãe, não “cuja a mãe”); preposição exigida pelo verbo vai antes do relativo (“o projeto em que confiávamos”).</li>
<li><b>Acentuação</b>: proparoxítonas sempre; paroxítonas terminadas em l, n, r, x, ps, ã(s), ão(s), i(s), us, um, uns, ditongo; oxítonas em a(s), e(s), o(s), em, ens. Pós-Acordo: sem acento em “ideia”, “heroico” (ditongos abertos ei/oi em paroxítonas). Atenção à prosódia: rubrica, pudico, ínterim, recorde.</li>
<li><b>Pontuação</b>: não se separa sujeito de verbo nem verbo de complemento; adjunto adverbial deslocado pode ser isolado; oração adjetiva explicativa vem entre vírgulas, restritiva não.</li>
<li><b>Paralelismo</b>: estruturas coordenadas devem ter mesma forma sintática e sentido compatível (“não só... mas também”).</li>
</ul>
<p class="pegadinha">Pegadinhas FGV: frases literárias (Machado, Aluísio Azevedo) com perguntas de estilística — pleonasmo, prosopopeia, eufemismo, ambiguidade. Leia todas as alternativas: o “exceto/incorreta” muda tudo.</p>`
  },
  {
    id: "const", grupo: "gerais", nome: "Direito Constitucional (CF e Constituição de PE)", incidencia: 6, peso: 8, dificuldade: 2,
    editais: ["ALEPE 2014", "ALEGO 2026", "ALEAM 2025", "ALESC 2024", "ALEMS 2025", "ALECE 2026"],
    teoria: `
<h3>Pontos de maior incidência</h3>
<ul>
<li><b>Direitos fundamentais (art. 5º)</b>: brasileiro nato nunca é extraditado; o naturalizado só por crime comum antes da naturalização ou tráfico de drogas (LI). Remédios: HC (locomoção), MS (direito líquido e certo), HD (dados pessoais), MI (falta de norma), ação popular (qualquer cidadão).</li>
<li><b>Cláusulas pétreas (art. 60, §4º)</b>: forma federativa; voto direto, secreto, universal e periódico; separação dos Poderes; direitos e garantias individuais. Emenda: iniciativa de 1/3 da Câmara ou do Senado, Presidente ou mais da metade das Assembleias; aprovação em 2 turnos por 3/5 em cada Casa.</li>
<li><b>Poder Legislativo estadual (art. 27)</b>: deputados = triplo da representação na Câmara; atingido 36, soma-se o número de federais acima de 12. Pernambuco tem 25 deputados federais → 36 + 13 = <b>49 deputados estaduais</b>. Mandato de 4 anos; imunidades e regras dos federais aplicam-se aos estaduais.</li>
<li><b>Processo legislativo (arts. 59–69)</b>: espécies (EC, LC, LO, LD, MP, DL, resolução). LC exige maioria absoluta; LO, maioria simples. Sanção tácita em 15 dias úteis; veto total ou parcial (texto integral de artigo, parágrafo, inciso ou alínea), apreciado em 30 dias, derrubado por maioria absoluta. Pelo princípio da simetria, as Constituições estaduais seguem o modelo.</li>
<li><b>Competências exclusivas do Congresso (art. 49)</b>: autorizar referendo e convocar plebiscito; sustar atos normativos do Executivo que exorbitem do poder regulamentar; julgar contas do Presidente.</li>
<li><b>Administração pública (art. 37)</b>: LIMPE; concurso público; autarquia criada por lei específica; EP, SEM e fundação autorizadas por lei; estabilidade após 3 anos + avaliação especial (art. 41); perda do cargo por sentença transitada, PAD ou avaliação periódica; extinto o cargo → disponibilidade.</li>
<li><b>Fiscalização (arts. 70–75)</b>: controle externo pelo Legislativo com auxílio do Tribunal de Contas (TCE-PE no âmbito estadual).</li>
<li><b>STF originário (art. 102, I)</b>: conflitos entre a União e Estados ou entre Estados.</li>
</ul>
<p class="pegadinha">Pegadinhas: o naturalizado não perde a proteção por crime hediondo posterior à naturalização; plebiscito é convocado pelo Congresso (decreto legislativo); não renovação de concessão de rádio/TV exige 2/5 do Congresso em votação nominal.</p>`
  },
  {
    id: "adm", grupo: "gerais", nome: "Direito Administrativo e Legislação (14.133, LAI, Improbidade)", incidencia: 7, peso: 8, dificuldade: 2,
    editais: ["ALEPE 2014", "ALEGO 2026", "ALERO 2026", "ALECE 2026", "ALEAM 2025", "ALESC 2024", "ALEMS 2025"],
    teoria: `
<h3>Lei 14.133/2021 (licitações e contratos)</h3>
<ul>
<li>Modalidades: pregão, concorrência, concurso, leilão, diálogo competitivo. Critérios: menor preço, maior desconto, melhor técnica/conteúdo artístico, técnica e preço, maior lance, maior retorno econômico.</li>
<li>Planejamento: ETP, termo de referência, anteprojeto (obras/serviços de engenharia, sem detalhar materiais), projeto básico e executivo. Procedimentos auxiliares: credenciamento, pré-qualificação, PMI (chamamento público), SRP, registro cadastral.</li>
<li>Recursos (art. 165): 3 dias úteis contra julgamento, habilitação, anulação/revogação e extinção unilateral do contrato.</li>
</ul>
<h3>Improbidade (Lei 8.429/92 com a Lei 14.230/2021)</h3>
<ul><li>Só há improbidade <b>dolosa</b>. Art. 9 (enriquecimento ilícito), art. 10 (dano ao erário), art. 11 (princípios — rol taxativo, exige fim de obter proveito indevido; sanções: multa e proibição de contratar, sem perda da função). Indisponibilidade de bens considera a estimativa de dano da inicial, sem a multa; substituível a requerimento do réu.</li></ul>
<h3>LAI (Lei 12.527/2011)</h3>
<ul><li>Publicidade é regra; transparência ativa (divulgar sem pedido) e passiva. Prazo: 20 dias + 10 prorrogáveis. Classificação: ultrassecreta 25, secreta 15, reservada 5 anos. Órgão responde diretamente por danos, com regresso contra o agente. Na ALEPE, a Lei estadual 15.224/2013 regula o acesso à informação.</li></ul>
<h3>Processo administrativo (Lei 9.784/99 — modelo das leis estaduais)</h3>
<ul><li>Recurso em 10 dias, decidido em 30 (prorrogáveis); no máximo 3 instâncias; sem efeito suspensivo como regra; dirigido a autoridade incompetente → não conhecido, indica-se a competente e devolve-se o prazo.</li></ul>
<h3>Atos e poderes</h3>
<ul><li>Atributos: presunção de legitimidade, imperatividade, autoexecutoriedade, tipicidade. Anulação (ilegalidade, efeitos ex tunc, prazo de 5 anos se favorável ao destinatário de boa-fé) × revogação (conveniência e oportunidade, ex nunc, só pela própria Administração). Poderes: hierárquico, disciplinar, regulamentar, de polícia.</li></ul>
<p class="pegadinha">Pegadinhas: “tomada de preços” e “convite” não existem mais; improbidade culposa foi extinta; a revogação não cabe ao Judiciário sobre atos de outro Poder.</p>`
  },
  {
    id: "rlm", grupo: "gerais", nome: "Raciocínio Lógico-Matemático", incidencia: 6, peso: 7, dificuldade: 2,
    editais: ["ALEPE 2014", "ALESC 2024", "ALEAM 2025", "ALERO 2026", "ALEGO 2026", "Câmara PVH 2026"],
    teoria: `
<h3>Lógica proposicional</h3>
<ul>
<li>Condicional p → q só é falsa quando V → F. Equivalências: p → q ≡ ~q → ~p ≡ ~p ∨ q.</li>
<li>Negações: ~(p ∧ q) ≡ ~p ∨ ~q; ~(p ∨ q) ≡ ~p ∧ ~q (De Morgan); <b>~(p → q) ≡ p ∧ ~q</b>; ~(p ↔ q) ≡ p ⊻ q.</li>
<li>Quantificadores: negação de “Todo A é B” = “Algum A não é B”; de “Nenhum A é B” = “Algum A é B”.</li>
<li>Argumentos válidos: modus ponens, modus tollens, silogismo hipotético, dilema construtivo (p→q, r→s, p∨r ⊢ q∨s).</li>
</ul>
<h3>Matemática</h3>
<ul>
<li>Porcentagem sucessiva: multiplicar fatores (60% de 60% = 36%). Lucro sobre custo total.</li>
<li>Proporção: direta (y = kx), inversa (y = k/x), com o quadrado (y = kx²).</li>
<li>Combinatória: permutação n!; com repetição n!/(a!b!...); combinação C(n,k); “não juntos” = total − juntos (bloco).</li>
<li>Probabilidade: favoráveis/possíveis; sem reposição, multiplicar com denominadores decrescentes; “um de cada” em qualquer ordem → multiplicar por 2.</li>
<li>Princípio da casa dos pombos: n objetos em k gavetas → alguma com ⌈n/k⌉.</li>
<li>Sequências: escreva os 6–7 primeiros termos e procure o período.</li>
</ul>
<p class="pegadinha">Pegadinhas: “Todos os A não são B” não é negação de “Nenhum A é B”; na fila, “há x pessoas antes” significa que a pessoa é a (x+1)ª.</p>`
  },
  {
    id: "leg", grupo: "gerais", nome: "Processo Legislativo, Regimento e Estatuto (ALEPE/PE)", incidencia: 7, peso: 6, dificuldade: 2,
    editais: ["ALEPE 2014 (Regimento Interno, Constituição de PE, Lei 6.123/68)", "Todas as Assembleias cobram o regimento próprio"],
    teoria: `
<h3>Por que estudar</h3>
<p>Todas as Assembleias cobram seu Regimento Interno e a legislação estadual (Constituição do Estado, estatuto dos servidores). Na ALEPE 2014, o edital trazia: Regimento Interno, Constituição de Pernambuco, Lei Estadual 6.123/68 (Estatuto dos Funcionários Públicos Civis de PE) e Lei 15.224/2013 (acesso à informação na ALEPE). <b>Leia os textos atualizados no site da ALEPE</b> (legis.alepe.pe.gov.br) quando sair o edital.</p>
<h3>Estrutura comum dos regimentos</h3>
<ul>
<li><b>Mesa Diretora</b>: Presidente (representa a Casa em juízo ou fora dele), Vice-Presidentes, Secretários. Mandato de 2 anos.</li>
<li><b>Comissões</b>: permanentes (técnicas, por tema — ex.: Constituição, Legislação e Justiça; Finanças) e temporárias (especiais, CPI, de representação). CPI: requerimento de 1/3 dos membros, fato determinado, prazo certo (art. 58, § 3º, da CF).</li>
<li><b>Blocos parlamentares e lideranças</b>; proporcionalidade partidária na composição das comissões.</li>
<li><b>Sessões</b>: ordinárias, extraordinárias, solenes; divididas em Pequeno/Grande Expediente e <b>Ordem do Dia</b> (discussão e votação).</li>
<li><b>Proposições</b>: PEC, projetos de lei ordinária e complementar, projetos de resolução (matéria interna da Casa, sem sanção) e de decreto legislativo (competência exclusiva, sem sanção), requerimentos, indicações, emendas (supressiva, aditiva, modificativa, substitutiva, aglutinativa), pareceres.</li>
<li><b>Tramitação</b>: leitura → comissões (parecer) → Plenário (discussão e votação) → redação final → sanção/veto do Governador (lei) ou promulgação (resolução/decreto legislativo). Regimes: ordinário, prioridade, urgência.</li>
<li><b>Quóruns</b>: maioria simples (dos presentes, presente a maioria absoluta), maioria absoluta (LC, derrubada de veto), 3/5 (PEC).</li>
</ul>
<h3>Estatuto dos servidores (formas de provimento)</h3>
<ul><li>Nomeação; readaptação (limitação física/mental); reversão (retorno do aposentado); reintegração (invalidada a demissão); recondução (inabilitação em estágio de outro cargo); aproveitamento (retorno do disponível).</li></ul>
<p class="pegadinha">Pegadinhas: resolução e decreto legislativo não vão à sanção; reintegração ≠ readaptação; CPI não julga nem pune — encaminha conclusões ao Ministério Público.</p>`
  },
  {
    id: "legest", grupo: "gerais", nome: "Legislação e realidade de outros estados (provas reais)", incidencia: 0, peso: 1, dificuldade: 1,
    editais: ["ALEAM 2025", "ALERO 2026", "ALEGO 2026", "ALECE 2026", "Câmara de Porto Velho 2026"],
    teoria: `
<p>Este tópico reúne as questões reais de <b>legislação específica e realidade regional de outros estados</b> (Amazonas, Rondônia, Goiás, Ceará, Porto Velho). Elas foram mantidas porque fazem parte das provas, mas <b>não cairão na ALEPE</b> com esse conteúdo.</p>
<p>Use-as para conhecer o <b>estilo</b> das bancas ao cobrar legislação local — formato que a ALEPE repetirá com o Regimento Interno, a Constituição de Pernambuco e o Estatuto dos servidores de PE. Por isso o peso na trilha é mínimo.</p>`
  },
  {
    id: "fin", grupo: "gerais", nome: "AFO e Finanças Públicas (Lei 4.320 e LRF)", incidencia: 0, peso: 6, dificuldade: 3,
    editais: ["ALEPE 2014 (Direito Financeiro nos Conhecimentos Gerais)", "Curso preparatório ALEPE"],
    teoria: `
<h3>Por que estudar</h3>
<p>O curso preparatório da ALEPE dedica um bloco inteiro a Administração Financeira e Orçamentária. A matéria é muito "decoreba de lei": PPA/LDO/LOA (art. 165 da CF), Lei 4.320/64 e LRF.</p>
<h3>O essencial</h3>
<ul>
<li><b>PPA</b> 4 anos; <b>LDO</b> metas e prioridades + Anexos de Metas e Riscos Fiscais; <b>LOA</b> fiscal, investimento das estatais e seguridade.</li>
<li><b>Receita</b>: previsão → lançamento → arrecadação → recolhimento (regime de caixa). <b>Despesa</b>: empenho → liquidação → pagamento (regime de competência).</li>
<li><b>Créditos adicionais</b>: suplementar (reforço), especial (sem dotação, lei específica), extraordinário (urgente e imprevisível, por MP).</li>
<li><b>Restos a pagar</b>: empenhados e não pagos até 31/12 (processados = liquidados).</li>
<li><b>LRF</b>: pessoal até 60% da RCL nos estados (Legislativo + TCE 3%); limite prudencial de 95%; limitação de empenho bimestral.</li>
</ul>
<p>Veja as notas completas em <a href="#/material/fin">Material do curso → AFO</a>.</p>
<p class="pegadinha">Pegadinha: o lançamento não ocorre em todas as receitas; a LOA pode autorizar créditos suplementares e operações de crédito sem ferir a exclusividade.</p>`
  },
  {
    id: "info", grupo: "gerais", nome: "Noções de Informática (usuário)", incidencia: 0, peso: 4, dificuldade: 1,
    editais: ["Curso preparatório ALEPE", "Conhecimentos básicos de cargos não TI"],
    teoria: `
<p>Informática de usuário (hardware, Windows, navegadores, e-mail, segurança e Google Workspace). Para o cargo de TI é revisão rápida, mas as questões do curso ajudam a fixar portas de e-mail, atalhos e tipos de malware.</p>
<ul>
<li><b>SMTP</b> envia; <b>POP3</b> baixa; <b>IMAP</b> sincroniza (143/993).</li>
<li><b>Cco</b> oculta destinatários; Responder a todos não inclui os de Cco.</li>
<li>Worm se propaga sozinho; vírus precisa de hospedeiro; ransomware sequestra dados.</li>
<li>Software livre: 4 liberdades (executar, estudar, redistribuir, modificar e distribuir).</li>
</ul>
<p>Veja as notas completas em <a href="#/material/info">Material do curso → Informática</a>.</p>`
  },
  {
    id: "penal", grupo: "gerais", nome: "Direito Penal", incidencia: 0, peso: 4, dificuldade: 2,
    editais: ["Curso preparatório ALEPE"],
    teoria: `
<ul>
<li><b>Tempo do crime</b>: atividade; <b>lugar</b>: ubiquidade (LUTA).</li>
<li>Lei mais benéfica retroage, mesmo após o trânsito em julgado; leis temporárias e excepcionais são ultra-ativas.</li>
<li>Crimes contra a Administração: <b>exigir</b> = concussão; <b>solicitar/receber</b> = corrupção passiva; interesse pessoal = prevaricação; peculato culposo admite extinção da punibilidade pela reparação antes da sentença irrecorrível.</li>
<li>Funcionário público penal (art. 327) é conceito amplo: inclui quem exerce função transitória e sem remuneração.</li>
</ul>
<p>Veja as notas completas em <a href="#/material/penal">Material do curso → Direito Penal</a>.</p>`
  },
  {
    id: "procpenal", grupo: "gerais", nome: "Direito Processual Penal", incidencia: 0, peso: 4, dificuldade: 2,
    editais: ["Curso preparatório ALEPE"],
    teoria: `
<ul>
<li>Lei processual tem aplicação imediata (tempus regit actum); normas mistas retroagem se benéficas.</li>
<li>Inquérito: escrito, sigiloso, inquisitivo, dispensável e indisponível (o delegado não arquiva).</li>
<li>Ação penal: denúncia em 5 dias (preso) ou 15 (solto); decadência de 6 meses; renúncia unilateral × perdão bilateral.</li>
<li>Preventiva nunca de ofício; revisão a cada 90 dias. Temporária: 5 + 5 dias (hediondos 30 + 30).</li>
</ul>
<p>Veja as notas completas em <a href="#/material/procpenal">Material do curso → Processo Penal</a>.</p>`
  }
);
