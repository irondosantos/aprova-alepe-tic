// Material do curso preparatório ALEPE — notas de estudo.
// Roteiro (sequência de aulas) segue o programa lecionado no curso; o texto é
// uma síntese própria do app, com base na lei seca e na doutrina majoritária.
// Não reproduz o material licenciado do curso.
window.MATERIAL_CURSO = (window.MATERIAL_CURSO || []).concat([
  {
    id: "port", titulo: "Língua Portuguesa",
    resumo: "Ortografia e acentuação, morfologia (classes de palavras) e verbos — a base que a FGV explora em correção gramatical e reescrita.",
    aulas: [
      { titulo: "Acentuação, hífen e ortografia", html: `
<h3>Regras de acentuação (pós-Acordo de 1990)</h3>
<ul>
<li><b>Oxítonas</b>: acentuam-se as terminadas em <i>a(s), e(s), o(s), em, ens</i> — sofá, você, avô, armazém, parabéns.</li>
<li><b>Paroxítonas</b>: acentuam-se as terminadas em <i>l, n, r, x, ps, ã(s), ão(s), i(s), us, um, uns, ditongo oral</i> — fácil, hífen, caráter, tórax, bíceps, órfã, órgão, júri, vírus, álbum, história. <b>Não</b> se acentuam as terminadas em <i>a, e, o, em, ens</i> (casa, item, itens, hifens).</li>
<li><b>Proparoxítonas</b>: todas são acentuadas (lâmpada, médico, polêmica).</li>
<li><b>Monossílabos tônicos</b> em <i>a, e, o</i>: pá, pé, pó, más, três.</li>
<li><b>Hiatos i/u tônicos</b> sozinhos na sílaba (ou com s): saída, saúde, baú. Não levam acento se seguidos de <i>nh</i> (rainha) ou se forem paroxítonas precedidas de ditongo (feiura, baiuca).</li>
<li><b>Ditongos abertos</b> <i>éi, ói</i>: acentuados só em oxítonas e monossílabos (papéis, herói, dói); nas paroxítonas caíram (ideia, assembleia, heroico, jiboia).</li>
<li><b>Caíram</b>: acento em <i>êe/ôo</i> (creem, leem, voo, enjoo) e o trema (exceto nomes próprios estrangeiros).</li>
<li><b>Diferenciais que ficaram</b>: pôr (verbo) × por; pôde (passado) × pode; têm/vêm (plural) × tem/vem; facultativo em fôrma/forma e dêmos/demos. Caíram: para (verbo), pelo, polo, pera.</li>
<li>Derivados de <i>ter/vir</i>: ele detém / eles detêm; ele intervém / eles intervêm.</li>
</ul>
<h3>Hífen com prefixos</h3>
<ul>
<li>Usa-se hífen quando o 2º elemento começa por <b>h</b> (anti-higiênico, super-homem) ou quando o prefixo termina na <b>mesma vogal</b> que inicia o 2º elemento (micro-ondas, anti-inflamatório).</li>
<li>Vogais diferentes juntam: autoestrada, extraoficial, infraestrutura. Exceção: <i>co</i> geralmente aglutina (cooperar, coordenar).</li>
<li>Prefixo terminado em vogal + <b>r/s</b>: dobra-se a consoante (antirrábico, contrassenso, minissaia).</li>
<li>Sempre com hífen: <i>ex-, vice-, pós-, pré-, pró-</i> (tônicos), <i>além-, aquém-, recém-, sem-</i>. Com <i>sub</i> antes de <i>r</i>: sub-reitor; <i>circum/pan</i> antes de vogal, m, n, h: pan-americano.</li>
</ul>
<h3>Os porquês</h3>
<table><tr><th>Forma</th><th>Uso</th><th>Exemplo</th></tr>
<tr><td>por que</td><td>pergunta (= por qual motivo) ou "pelo qual"</td><td>Por que faltou? / A rua por que passei.</td></tr>
<tr><td>por quê</td><td>no fim de frase, antes de pontuação</td><td>Faltou por quê?</td></tr>
<tr><td>porque</td><td>explicação/causa (= pois)</td><td>Faltou porque adoeceu.</td></tr>
<tr><td>porquê</td><td>substantivo (vem com determinante)</td><td>Não sei o porquê da falta.</td></tr></table>
<p class="pegadinha">Pegadinhas: "têm" e "vêm" só no plural; "ideia" e "heroico" não têm mais acento, mas "herói" e "papéis" têm; "para" (verbo) perdeu o acento.</p>` },
      { titulo: "Morfologia: classes de palavras", html: `
<h3>As 10 classes</h3>
<p>Variáveis: substantivo, adjetivo, artigo, numeral, pronome, verbo. Invariáveis: advérbio, preposição, conjunção, interjeição. A classe depende do <b>contexto</b> (a mesma palavra muda de classe).</p>
<h3>Adjetivo × advérbio</h3>
<ul>
<li>Adjetivo caracteriza substantivo e concorda com ele: "Ela está <i>meia</i> cansada" é erro — aqui é advérbio (= um pouco), invariável: "meio cansada". "Comi <i>meia</i> pizza" — numeral/adjetivo, concorda.</li>
<li>Advérbio modifica verbo, adjetivo ou outro advérbio e não flexiona: "Elas falaram <i>alto</i>"; "Os preços estão <i>caros</i>" (adjetivo) × "custam <i>caro</i>" (advérbio).</li>
<li><i>Bastante</i>: adjetivo quando acompanha substantivo (bastantes provas); advérbio com adjetivo/verbo (bastante difíceis).</li>
</ul>
<h3>Pronomes</h3>
<ul>
<li><b>Pessoais</b> retos (eu, tu, ele…) são sujeito; oblíquos átonos (me, te, se, o, a, lhe…) são complemento. Com verbo transitivo direto: o/a (vi-o); indireto: lhe (obedeci-lhe).</li>
<li><b>Demonstrativos</b>: <i>este</i> (perto de quem fala / o que vou dizer / tempo presente), <i>esse</i> (perto do ouvinte / o que já foi dito), <i>aquele</i> (distante). Em retomada de dois termos: <i>este</i> = o último citado, <i>aquele</i> = o primeiro.</li>
<li><b>Relativos</b> retomam um antecedente e introduzem oração adjetiva: que, quem, o qual, onde (lugar físico), cujo (posse — concorda com o possuído e <b>não admite artigo depois</b>: "o autor cujo livro li", nunca "cujo o").</li>
<li>A preposição exigida pelo verbo da oração adjetiva vai <b>antes do relativo</b>: "O cargo <i>a que</i> aspiro" (aspirar a); "A lei <i>de que</i> gosto".</li>
</ul>
<h3>Preposições e conjunções</h3>
<ul>
<li>Preposições ligam termos com relação de subordinação (a, ante, após, até, com, contra, de, desde, em, entre, para, perante, por, sem, sob, sobre, trás). Seu valor semântico (causa, finalidade, lugar…) é muito cobrado.</li>
<li>Conjunções <b>coordenativas</b>: aditivas (e, nem), adversativas (mas, porém, contudo, todavia, entretanto, no entanto), alternativas (ou…ou), conclusivas (logo, portanto, pois depois do verbo), explicativas (pois antes do verbo, porque, que).</li>
<li><b>Subordinativas</b> adverbiais: causais (porque, já que, visto que), concessivas (embora, ainda que, mesmo que — verbo no subjuntivo), condicionais (se, caso), conformativas (conforme, segundo), consecutivas (tão…que), finais (para que, a fim de que), proporcionais (à medida que), temporais (quando, assim que), comparativas.</li>
</ul>
<p class="pegadinha">Pegadinha FGV: trocar um conectivo por outro "equivalente" que muda o sentido (ex.: "embora" → "porque") ou que exige outro modo verbal ("embora seja" × "porque é").</p>` },
      { titulo: "Verbos: tempos, correlação e vozes", html: `
<h3>Modos e tempos</h3>
<ul>
<li><b>Indicativo</b> (certeza): presente, pretérito perfeito (fiz), imperfeito (fazia), mais-que-perfeito (fizera), futuro do presente (farei) e do pretérito (faria).</li>
<li><b>Subjuntivo</b> (hipótese): presente (que eu faça), imperfeito (se eu fizesse), futuro (quando eu fizer).</li>
<li><b>Imperativo</b> afirmativo e negativo; formas nominais: infinitivo, gerúndio, particípio.</li>
</ul>
<h3>Correlação verbal</h3>
<ul>
<li>Se + imperfeito do subjuntivo → futuro do pretérito: "Se eu <i>estudasse</i>, <i>passaria</i>."</li>
<li>Quando/se + futuro do subjuntivo → futuro do presente: "Quando eu <i>passar</i>, <i>comemorarei</i>."</li>
<li>Presente do indicativo na principal → presente do subjuntivo na subordinada: "Exijo que você <i>venha</i>."</li>
</ul>
<h3>Irregulares e derivados (cobrança clássica)</h3>
<ul>
<li>Derivados de <b>vir</b>: intervir → ele <b>interveio</b>, se ele <b>interviesse</b>, quando ele <b>intervier</b> (nunca "interviu", "intervisse").</li>
<li>Derivados de <b>ter</b>: manter, deter, conter → se ele <b>mantivesse</b>, quando ele <b>detiver</b>.</li>
<li>Derivados de <b>ver</b>: prever, rever. O futuro do subjuntivo de <i>ver</i> é <b>vir</b> (quando eu vir), logo: quando eu <b>previr</b>, se ele <b>revir</b> (nunca "quando eu prever"). Regra prática: conjugue o verbo-base e acrescente o prefixo.</li>
<li>Derivados de <b>pôr</b>: propor, compor, supor → se ele <b>propusesse</b>, quando ele <b>propuser</b>.</li>
<li><b>Requerer</b> não segue querer: eu requeiro, ele requereu. <b>Reaver</b> só tem as formas em que "haver" tem <i>v</i>: nós reavemos, ele reouve.</li>
<li><b>Abundantes</b> (dois particípios): regular com ter/haver (tinha aceitado, elegido, imprimido), irregular com ser/estar (foi aceito, eleito, impresso). Ganhar, gastar e pagar usam hoje o irregular com ambos (ganho, gasto, pago).</li>
</ul>
<h3>Vozes verbais</h3>
<ul>
<li><b>Ativa</b>: sujeito pratica. <b>Passiva analítica</b>: ser + particípio ("O projeto foi aprovado pela Mesa"). <b>Passiva sintética</b>: VTD + se ("Aprovou-se o projeto" / "Aprovaram-se os projetos" — o verbo concorda com o sujeito paciente).</li>
<li>Com verbo transitivo indireto o <i>se</i> é índice de indeterminação e o verbo fica no singular: "Precisa-se de técnicos".</li>
<li>Na transposição ativa → passiva, o tempo verbal se mantém no verbo <i>ser</i>: "A Mesa aprovará" → "será aprovado".</li>
</ul>
<h3>Pronominais</h3>
<p><i>Lembrar-se de / esquecer-se de</i> (com pronome, exigem "de"); sem pronome, são transitivos diretos: "Lembrei o prazo" / "Lembrei-me do prazo". "Lembrei-me o prazo" e "Lembrei do prazo" (na norma estrita) são condenados.</p>
<p class="pegadinha">Pegadinha: "Vendem-se casas" (plural, passiva sintética) × "Trata-se de questões" (singular, VTI).</p>` }
    ]
  },
  {
    id: "rlm", titulo: "Raciocínio Lógico-Matemático",
    resumo: "Princípios de contagem, análise combinatória e probabilidade — o núcleo das questões de RLM em Assembleias.",
    aulas: [
      { titulo: "Princípios de contagem", html: `
<h3>Princípio multiplicativo (E)</h3>
<p>Se uma decisão tem etapas sucessivas e independentes, com n<sub>1</sub>, n<sub>2</sub>, … possibilidades, o total é <b>n<sub>1</sub> × n<sub>2</sub> × …</b>. Ex.: 3 camisas e 4 calças → 12 combinações de roupa.</p>
<h3>Princípio aditivo (OU)</h3>
<p>Se a tarefa pode ser feita por caminhos <b>mutuamente exclusivos</b>, somam-se as possibilidades. Ex.: escolher 1 livro entre 5 de Direito ou 3 de TI → 8.</p>
<h3>Método prático</h3>
<ol><li>Desenhe os "tracinhos" (uma posição por etapa).</li><li>Comece pela posição com <b>restrição</b> (ex.: "o número deve ser par", "não pode começar por zero").</li><li>Multiplique.</li></ol>
<p>Ex.: senhas de 3 dígitos distintos com 0–9 que não começam com 0: 9 × 9 × 8 = 648.</p>
<p class="pegadinha">Quando a restrição é "pelo menos um", calcule o <b>complementar</b>: total − (nenhum).</p>` },
      { titulo: "Arranjo, combinação e permutação", html: `
<h3>A pergunta-chave: a ordem importa?</h3>
<ul>
<li><b>Sim</b> → arranjo/permutação. Ex.: presidente e vice (trocar as pessoas muda o resultado).</li>
<li><b>Não</b> → combinação. Ex.: comissão de 3 pessoas (o grupo {A,B,C} é o mesmo em qualquer ordem).</li>
</ul>
<h3>Fórmulas</h3>
<ul>
<li>Permutação simples: <b>P<sub>n</sub> = n!</b></li>
<li>Arranjo: <b>A(n,p) = n!/(n−p)!</b> — na prática, multiplique p fatores decrescentes a partir de n: A(10,3) = 10·9·8 = 720.</li>
<li>Combinação: <b>C(n,p) = n!/[p!(n−p)!]</b> — o arranjo dividido por p!: C(10,3) = 720/6 = 120. Propriedade: C(n,p) = C(n, n−p).</li>
</ul>
<h3>Permutações especiais</h3>
<ul>
<li><b>Com repetição</b> (anagramas com letras repetidas): n!/(a!·b!·…). ALEPE → 5!/(2!) = 60 (letra E repetida).</li>
<li><b>Circular</b> (pessoas ao redor de mesa): (n−1)!.</li>
<li><b>Em bloco</b> ("A e B sempre juntos"): trate o bloco como 1 elemento e multiplique pelas permutações internas: (n−1)!·2!.</li>
<li><b>Complementar</b> ("A e B nunca juntos"): total − juntos.</li>
<li><b>Combinação com repetição</b> (escolher p itens de n tipos, podendo repetir — ex.: 4 sorvetes de 3 sabores): C(n+p−1, p).</li>
</ul>
<p class="pegadinha">Comissões com cargos (presidente, secretário) = arranjo; comissões sem cargos = combinação. "Pelo menos 1 mulher" = total − só homens.</p>` },
      { titulo: "Probabilidade", html: `
<h3>Definição clássica</h3>
<p><b>P(A) = casos favoráveis / casos possíveis</b>, com espaço amostral equiprovável. 0 ≤ P ≤ 1.</p>
<h3>Regras</h3>
<ul>
<li><b>Complementar</b>: P(não A) = 1 − P(A). Use em "pelo menos um".</li>
<li><b>União (OU)</b>: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Se mutuamente exclusivos, P(A ∩ B) = 0.</li>
<li><b>Interseção (E)</b>: P(A ∩ B) = P(A)·P(B|A). Se independentes, P(A)·P(B).</li>
<li><b>Condicional</b>: P(A|B) = P(A ∩ B)/P(B) — o espaço amostral <b>encolhe</b> para B. Em tabelas, divida pela linha/coluna da condição dada.</li>
<li><b>Sem reposição</b>: o denominador diminui a cada retirada (3/10 · 2/9…).</li>
</ul>
<h3>Distribuição binomial</h3>
<p>n repetições independentes, cada uma com sucesso p: <b>P(k sucessos) = C(n,k)·p<sup>k</sup>·(1−p)<sup>n−k</sup></b>. Ex.: probabilidade de exatamente 2 caras em 4 lances: C(4,2)·(1/2)<sup>4</sup> = 6/16 = 3/8.</p>
<p class="pegadinha">Não esqueça o fator C(n,k): "exatamente 2 acertos" pode ocorrer em várias ordens.</p>` }
    ]
  },
  {
    id: "const", titulo: "Direito Constitucional",
    resumo: "Teoria da Constituição, princípios fundamentais (arts. 1º a 4º) e direitos e garantias fundamentais.",
    aulas: [
      { titulo: "Teoria da Constituição", html: `
<h3>Concepções</h3>
<ul>
<li><b>Sociológica</b> (Lassalle): a constituição real é a soma dos fatores reais de poder; a escrita seria "folha de papel".</li>
<li><b>Política</b> (Schmitt): decisão política fundamental do titular do poder constituinte; distingue constituição (matérias essenciais) de leis constitucionais.</li>
<li><b>Jurídica</b> (Kelsen): norma fundamental, topo da pirâmide normativa; sentido lógico-jurídico (norma hipotética) e jurídico-positivo.</li>
</ul>
<h3>Classificação da CF/88</h3>
<p>Escrita, codificada, <b>promulgada</b> (democrática), <b>rígida</b> (alteração por processo mais difícil — art. 60), formal, analítica (extensa), dogmática, eclética (compromissória), dirigente (traça programas ao Estado), normativa (segundo Loewenstein, busca efetividade).</p>
<h3>Elementos da Constituição</h3>
<ul>
<li>Orgânicos (estrutura do Estado e dos Poderes), limitativos (direitos individuais), socioideológicos (direitos sociais, ordem econômica), de estabilização constitucional (intervenção, estado de defesa e de sítio, ADI), formais de aplicabilidade (preâmbulo, ADCT, art. 5º §1º).</li>
</ul>
<h3>Eficácia das normas (José Afonso da Silva)</h3>
<ul>
<li><b>Plena</b>: aplicação imediata e integral (ex.: art. 2º).</li>
<li><b>Contida</b> (restringível): aplicação imediata, mas a lei pode restringir (ex.: art. 5º XIII — liberdade profissional).</li>
<li><b>Limitada</b>: depende de lei para produzir todos os efeitos — de princípio institutivo ou programáticas (ex.: direito de greve do servidor, art. 37 VII).</li>
</ul>
<h3>Princípios de interpretação</h3>
<p>Unidade da constituição (não há hierarquia entre normas originárias), efeito integrador, máxima efetividade, justeza/conformidade funcional (o intérprete não altera a repartição de funções), concordância prática/harmonização (ponderar sem sacrificar totalmente um bem), força normativa (Hesse). Técnica: <b>interpretação conforme</b> — entre vários sentidos, escolhe-se o compatível com a CF.</p>
<p class="pegadinha">O preâmbulo não tem força normativa (STF) e não é parâmetro de controle; normas originárias não podem ser declaradas inconstitucionais.</p>` },
      { titulo: "Princípios fundamentais (arts. 1º a 4º)", html: `
<h3>Art. 1º — Fundamentos (SO-CI-DI-VA-PLU)</h3>
<p><b>SO</b>berania, <b>CI</b>dadania, <b>DI</b>gnidade da pessoa humana, <b>VA</b>lores sociais do trabalho e da livre iniciativa, <b>PLU</b>ralismo político. Forma de Estado federativa; forma de governo republicana; regime democrático. Todo poder emana do povo, exercido por representantes eleitos ou diretamente.</p>
<h3>Art. 2º — Separação dos Poderes</h3><p>Legislativo, Executivo e Judiciário, independentes e harmônicos entre si (cláusula pétrea, art. 60 §4º III).</p>
<h3>Art. 3º — Objetivos (verbos: CON-GA-ERRA-PRO)</h3>
<p><b>Con</b>struir sociedade livre, justa e solidária; <b>ga</b>rantir o desenvolvimento nacional; <b>erra</b>dicar a pobreza e a marginalização e reduzir desigualdades sociais e regionais; <b>pro</b>mover o bem de todos, sem preconceitos.</p>
<h3>Art. 4º — Relações internacionais</h3>
<p>Independência nacional, prevalência dos direitos humanos, autodeterminação dos povos, não intervenção, igualdade entre os Estados, defesa da paz, solução pacífica dos conflitos, repúdio ao terrorismo e ao racismo, cooperação entre os povos, concessão de asilo político. Parágrafo único: integração latino-americana.</p>
<p class="pegadinha">Confusão clássica: "garantir o desenvolvimento nacional" é <b>objetivo</b> (art. 3º), não fundamento; "independência nacional" é princípio das relações internacionais (art. 4º), não fundamento (o fundamento é a soberania).</p>` },
      { titulo: "Direitos e garantias fundamentais", html: `
<h3>Características</h3>
<p>Historicidade, universalidade, inalienabilidade, imprescritibilidade, irrenunciabilidade (o exercício pode deixar de ocorrer, mas não se renuncia ao direito), <b>relatividade</b> (nenhum é absoluto — colidem e se ponderam), concorrência e aplicabilidade imediata (art. 5º §1º).</p>
<h3>Dimensões (gerações)</h3>
<ul><li>1ª: liberdade — direitos civis e políticos (abstenção do Estado).</li><li>2ª: igualdade — direitos sociais, econômicos e culturais (prestações).</li><li>3ª: fraternidade — difusos (meio ambiente, paz, desenvolvimento).</li></ul>
<h3>Destinatários e eficácia</h3>
<p>Brasileiros e estrangeiros residentes, mas o STF estende a estrangeiros não residentes e a pessoas jurídicas no que couber. Aplicam-se também nas relações privadas (<b>eficácia horizontal</b>).</p>
<h3>Remédios constitucionais</h3>
<table><tr><th>Remédio</th><th>Protege</th><th>Notas</th></tr>
<tr><td>Habeas corpus</td><td>liberdade de locomoção</td><td>gratuito, qualquer pessoa impetra, sem advogado</td></tr>
<tr><td>Habeas data</td><td>acesso/retificação de dados pessoais em bancos públicos ou de caráter público</td><td>gratuito; exige prévia recusa administrativa</td></tr>
<tr><td>Mandado de segurança</td><td>direito líquido e certo não amparado por HC/HD</td><td>prazo de 120 dias; coletivo: partido com representação no CN, sindicato, entidade de classe, associação há 1 ano</td></tr>
<tr><td>Mandado de injunção</td><td>falta de norma regulamentadora que inviabiliza direito</td><td>Lei 13.300/2016</td></tr>
<tr><td>Ação popular</td><td>patrimônio público, moralidade, meio ambiente, patrimônio histórico</td><td>só o <b>cidadão</b> (eleitor); isento de custas salvo má-fé</td></tr></table>
<p class="pegadinha">Casa é asilo inviolável: sem consentimento, só em flagrante, desastre, para prestar socorro ou, <b>durante o dia</b>, por determinação judicial.</p>` }
    ]
  },
  {
    id: "adm", titulo: "Direito Administrativo",
    resumo: "Dez resumos: princípios, organização, atos, poderes, licitações (14.133), contratos, responsabilidade civil, controle e agentes públicos.",
    aulas: [
      { titulo: "Princípios da Administração", html: `
<p>Expressos no art. 37 da CF: <b>LIMPE</b> — Legalidade (o administrador só faz o que a lei permite), Impessoalidade (finalidade pública e vedação de promoção pessoal), Moralidade (probidade, boa-fé; Súmula Vinculante 13 veda nepotismo), Publicidade (transparência; sigilo só por segurança da sociedade/Estado ou intimidade), Eficiência (EC 19/98).</p>
<p>Implícitos/reconhecidos: supremacia e indisponibilidade do interesse público, razoabilidade e proporcionalidade, autotutela (Súmula 473 STF: anular atos ilegais e revogar inconvenientes), continuidade do serviço público, segurança jurídica, motivação.</p>
<p class="pegadinha">Nepotismo não alcança cargos de natureza política (secretários, ministros), salvo fraude.</p>` },
      { titulo: "Organização administrativa", html: `
<ul>
<li><b>Desconcentração</b>: distribuição interna de competências dentro da mesma pessoa jurídica (cria órgãos, sem personalidade). <b>Descentralização</b>: transfere a outra pessoa (outorga por lei, ou delegação por contrato/ato).</li>
<li><b>Administração indireta</b>: autarquias (criadas por lei, direito público), fundações públicas, empresas públicas (capital 100% público, qualquer forma societária) e sociedades de economia mista (S.A., maioria do capital votante público). Lei <b>cria</b> autarquia; lei <b>autoriza</b> a criação de EP, SEM e fundação.</li>
<li>Agências reguladoras são autarquias em regime especial (mandato fixo dos dirigentes).</li>
<li>Terceiro setor (paraestatais): serviços sociais autônomos, OS, OSCIP — não integram a Administração.</li>
</ul>` },
      { titulo: "Atos administrativos", html: `
<p><b>Elementos</b> (COM-FI-FOR-M-OB): competência, finalidade, forma (vinculados), motivo e objeto (discricionários — o mérito).</p>
<p><b>Atributos</b> (PATI): presunção de legitimidade, autoexecutoriedade, tipicidade, imperatividade.</p>
<p><b>Extinção</b>: anulação (ilegalidade; efeitos ex tunc; pela Administração ou Judiciário; prazo de 5 anos para atos favoráveis — art. 54 da Lei 9.784/99), revogação (conveniência e oportunidade; ex nunc; só a Administração), cassação (descumprimento de condições pelo beneficiário), caducidade (lei nova incompatível), contraposição.</p>
<p><b>Convalidação</b>: vícios sanáveis de competência (não exclusiva) e forma (não essencial), sem lesão ao interesse público nem a terceiros (art. 55).</p>
<p class="pegadinha">O Judiciário não revoga atos de outro Poder, mas anula; motivo ≠ motivação (a motivação é a exposição escrita do motivo). Teoria dos motivos determinantes: o motivo declarado vincula a validade do ato.</p>` },
      { titulo: "Poderes administrativos", html: `
<ul>
<li><b>Vinculado e discricionário</b> (graus de liberdade).</li>
<li><b>Hierárquico</b>: dar ordens, fiscalizar, delegar e avocar dentro da mesma pessoa.</li>
<li><b>Disciplinar</b>: punir servidores e particulares com vínculo especial (contratados).</li>
<li><b>Regulamentar</b>: decretos para fiel execução da lei (art. 84 IV) e decretos autônomos (art. 84 VI).</li>
<li><b>De polícia</b>: limitar liberdade e propriedade em favor do interesse público; ciclo: ordem, consentimento, fiscalização, sanção. Pode ser delegado a pessoa jurídica de direito privado da Administração indireta, prestadora de serviço público em regime não concorrencial (STF, Tema 532), exceto a ordem.</li>
<li><b>Abuso de poder</b>: excesso (vai além da competência) ou desvio de finalidade.</li>
</ul>` },
      { titulo: "Licitações — Lei 14.133/2021", html: `
<p><b>Modalidades</b>: pregão (bens e serviços comuns, critério menor preço ou maior desconto), concorrência (obras, serviços especiais e de engenharia), concurso (trabalho técnico/científico/artístico), leilão (alienação) e <b>diálogo competitivo</b> (inovação tecnológica; diálogo com licitantes pré-selecionados). Tomada de preços e convite foram extintos.</p>
<p><b>Critérios de julgamento</b>: menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance (leilão), maior retorno econômico.</p>
<p><b>Fases</b> (art. 17): preparatória, divulgação do edital, apresentação de propostas e lances, julgamento, habilitação (regra: depois do julgamento), recursal, homologação.</p>
<p><b>Contratação direta</b>: inexigibilidade (competição inviável — fornecedor exclusivo, artista consagrado, serviço técnico especializado de notória especialização, credenciamento) e dispensa (rol taxativo do art. 75: valores baixos, emergência até 1 ano, licitação deserta etc.). Licitação dispensada: alienações do art. 76.</p>
<p><b>Agente de contratação</b> conduz o certame (servidor efetivo ou empregado público de preferência); no pregão é o pregoeiro; comissão de contratação de 3 membros quando cabível.</p>
<p class="pegadinha">Pregão não serve para obras nem serviços especiais; o diálogo competitivo não existe na Lei 8.666.</p>` },
      { titulo: "Contratos administrativos", html: `
<p>Cláusulas exorbitantes (prerrogativas da Administração): alteração unilateral (até 25% de acréscimo/supressão; 50% em reforma de edifício/equipamento para acréscimos), extinção unilateral, fiscalização, aplicação de sanções e ocupação provisória de bens.</p>
<p>Equilíbrio econômico-financeiro protegido: reajuste (índice), repactuação (serviços contínuos com mão de obra), revisão (fato imprevisível — teoria da imprevisão, fato do príncipe, caso fortuito).</p>
<p>Duração: serviços e fornecimentos contínuos até 5 anos, prorrogáveis até 10; contratos de receita ou investimento até 35 anos. Sanções (art. 156): advertência, multa, impedimento de licitar (até 3 anos, no ente) e declaração de inidoneidade (3 a 6 anos, todos os entes).</p>` },
      { titulo: "Responsabilidade civil do Estado", html: `
<p>Art. 37 §6º: pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem pelos danos que seus agentes, nessa qualidade, causarem a terceiros — <b>responsabilidade objetiva</b> (teoria do risco administrativo), com direito de regresso contra o agente em caso de dolo ou culpa.</p>
<ul><li>Excludentes: culpa exclusiva da vítima, caso fortuito/força maior, fato de terceiro. Culpa concorrente atenua.</li>
<li>Omissão: em regra, responsabilidade subjetiva (culpa do serviço), mas é objetiva quando o Estado tinha dever específico de agir (ex.: custódia de presos).</li>
<li>STF (Tema 940): a vítima aciona o Estado, não o agente diretamente (dupla garantia).</li></ul>` },
      { titulo: "Controle da Administração", html: `
<ul>
<li><b>Interno</b> (autotutela, hierarquia, controladorias) e <b>externo</b> (Legislativo com auxílio do Tribunal de Contas; Judiciário; controle social).</li>
<li>O TCE julga contas dos administradores, mas as contas anuais do <b>Governador</b> são julgadas pela Assembleia Legislativa, com parecer prévio do TCE.</li>
<li>Controle judicial: só legalidade (inclusive razoabilidade), nunca o mérito.</li>
<li>Recurso administrativo (Lei 9.784): prazo de 10 dias, dirigido à autoridade que decidiu, que pode reconsiderar em 5 dias; tramita no máximo por 3 instâncias; admite reformatio in pejus com ciência prévia do recorrente.</li>
</ul>` },
      { titulo: "Agentes públicos, Lei 8.112 e PAD", html: `
<ul>
<li>Espécies: agentes políticos, servidores (estatutários, empregados, temporários), militares, particulares em colaboração.</li>
<li>Formas de provimento (8.112): nomeação, promoção, readaptação, reversão, aproveitamento, reintegração, recondução. Estágio probatório de 3 anos para estabilidade (CF art. 41).</li>
<li>Vacância: exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável, falecimento.</li>
<li>Penalidades: advertência, suspensão (até 90 dias), demissão, cassação de aposentadoria, destituição de cargo em comissão/função.</li>
<li><b>PAD</b>: instauração, inquérito (instrução, defesa, relatório) e julgamento. Comissão de 3 servidores estáveis; prazo de 60 dias prorrogáveis por igual período. Sindicância: até 30 dias, pode resultar em arquivamento, advertência ou suspensão de até 30 dias.</li>
<li>Responsabilidades civil, penal e administrativa são independentes; a absolvição penal por inexistência do fato ou negativa de autoria afasta a administrativa.</li>
</ul>
<p class="pegadinha">Súmula Vinculante 5: a falta de defesa técnica por advogado no PAD não ofende a Constituição.</p>` }
    ]
  }
]);
