// Material do curso preparatório ALEPE — notas de estudo (parte 2).
// Síntese própria do app seguindo o programa do curso; não reproduz o material licenciado.
window.MATERIAL_CURSO = (window.MATERIAL_CURSO || []).concat([
  {
    id: "fin", titulo: "AFO e Finanças Públicas",
    resumo: "Sistema orçamentário, princípios, ciclo, receita, despesa, créditos adicionais, restos a pagar e LRF.",
    aulas: [
      { titulo: "Estado, sistema orçamentário e competências", html: `
<h3>Instrumentos (art. 165 da CF) — leis de iniciativa do Executivo</h3>
<table><tr><th>Lei</th><th>Conteúdo</th><th>Vigência</th></tr>
<tr><td><b>PPA</b></td><td>diretrizes, objetivos e metas para despesas de capital e programas de duração continuada, de forma regionalizada</td><td>4 anos (do 2º ano do mandato ao 1º do seguinte)</td></tr>
<tr><td><b>LDO</b></td><td>metas e prioridades, orienta a LOA, dispõe sobre alterações tributárias e política das agências financeiras de fomento; na LRF, traz os Anexos de Metas e de Riscos Fiscais</td><td>cerca de 18 meses (aprovada no 1º semestre, aplicada ao exercício seguinte)</td></tr>
<tr><td><b>LOA</b></td><td>orçamento fiscal, de investimento das estatais e da seguridade social</td><td>1 exercício</td></tr></table>
<p><b>Exercício financeiro</b> coincide com o ano civil (art. 34 da Lei 4.320/64).</p>
<p><b>Prazos federais</b> (ADCT art. 35 §2º, enquanto não houver a lei complementar): PPA e LOA enviados até <b>31/8</b> e devolvidos até o encerramento da sessão legislativa (22/12); LDO enviada até <b>15/4</b> e devolvida até o fim do 1º período (17/7). A sessão legislativa não é interrompida sem a aprovação da LDO.</p>
<p><b>Competência legislativa</b> sobre direito financeiro e orçamento é <b>concorrente</b> (art. 24 I e II): União edita normas gerais (Lei 4.320 e LRF).</p>
<p class="pegadinha">Matéria orçamentária não pode ser objeto de medida provisória, salvo créditos extraordinários (art. 62 §1º I d), nem de lei delegada (art. 68 §1º III).</p>` },
      { titulo: "Princípios orçamentários", html: `
<ul>
<li><b>Unidade</b>: um só orçamento por ente (a LOA tem três peças, mas é uma lei — "totalidade").</li>
<li><b>Universalidade</b>: todas as receitas e despesas constam da LOA.</li>
<li><b>Anualidade</b>: vigência de um exercício.</li>
<li><b>Exclusividade</b> (art. 165 §8º): a LOA não conterá dispositivo estranho à previsão da receita e à fixação da despesa — exceto autorização para créditos suplementares e operações de crédito, inclusive ARO.</li>
<li><b>Orçamento bruto</b>: receitas e despesas pelos valores totais, sem deduções.</li>
<li><b>Não afetação (não vinculação) de receitas de impostos</b> (art. 167 IV), com exceções: repartição constitucional, saúde, educação, administração tributária, garantias a operações de crédito.</li>
<li><b>Equilíbrio</b>, <b>especificação/discriminação</b> (vedadas dotações globais), <b>legalidade</b>, <b>publicidade</b>, <b>transparência</b>, <b>clareza</b>, <b>programação</b>.</li>
<li><b>Proibição do estorno</b>: vedada a transposição, remanejamento ou transferência de recursos sem autorização legislativa (art. 167 VI).</li>
</ul>` },
      { titulo: "Ciclo orçamentário e descentralizações", html: `
<p>Etapas: elaboração (Executivo) → discussão, votação e aprovação (Legislativo) → execução → controle e avaliação.</p>
<h3>Emendas ao projeto de LOA (art. 166 §3º)</h3>
<ul><li>Devem ser compatíveis com PPA e LDO.</li><li>Indicar recursos, admitidos apenas os provenientes de <b>anulação de despesa</b>, excluídas dotações de pessoal e encargos, serviço da dívida e transferências constitucionais.</li><li>Ou relacionar-se com correção de erros ou omissões, ou com dispositivos do texto do projeto.</li></ul>
<p>Emendas individuais impositivas: 2% da RCL (metade para saúde).</p>
<h3>Descentralizações</h3>
<table><tr><th></th><th>Crédito (orçamentário)</th><th>Financeira (dinheiro)</th></tr>
<tr><td>Mesmo órgão (interna)</td><td><b>Provisão</b></td><td><b>Sub-repasse</b></td></tr>
<tr><td>Órgãos distintos (externa)</td><td><b>Destaque</b></td><td><b>Repasse</b></td></tr>
<tr><td>Do órgão central ao setorial</td><td>—</td><td><b>Cota</b> (programação financeira)</td></tr></table>
<p class="pegadinha">Descentralização de crédito não altera a LOA nem a finalidade da despesa.</p>` },
      { titulo: "Receita pública", html: `
<h3>Classificações</h3>
<ul>
<li><b>Orçamentária</b> (integra a LOA, pertence ao ente) × <b>extraorçamentária</b> (ingressos transitórios: cauções, depósitos, consignações, ARO, restos a pagar inscritos — compensatórios).</li>
<li><b>Categorias econômicas</b> (Lei 4.320, art. 11): <b>correntes</b> (tributária, contribuições, patrimonial, agropecuária, industrial, serviços, transferências correntes, outras) e <b>de capital</b> (operações de crédito, alienação de bens, amortização de empréstimos, transferências de capital, outras).</li>
<li>Efetiva (aumenta o patrimônio líquido — a maioria das correntes) × não efetiva (operação de crédito, alienação).</li>
</ul>
<h3>Estágios</h3>
<p><b>Previsão</b> (planejamento) → <b>Lançamento</b> (identifica devedor e valor — só para receitas que o exigem, como IPTU) → <b>Arrecadação</b> (pagamento pelo contribuinte aos agentes arrecadadores) → <b>Recolhimento</b> (entrega ao Tesouro, princípio da unidade de tesouraria).</p>
<p>Pertencem ao exercício as receitas nele <b>arrecadadas</b> (regime de caixa — art. 35 I).</p>
<p class="pegadinha">Modalidades de lançamento: de ofício, por declaração e por homologação.</p>` },
      { titulo: "Despesa pública", html: `
<h3>Classificação por natureza: C.G.MM.EE.dd</h3>
<p><b>C</b>ategoria econômica (3 corrente, 4 capital) · <b>G</b>rupo de natureza (1 pessoal, 2 juros, 3 outras correntes, 4 investimentos, 5 inversões financeiras, 6 amortização) · <b>MM</b> modalidade de aplicação (90 aplicação direta, 30 a estados, 40 a municípios…) · <b>EE</b> elemento (30 material de consumo, 39 serviços de PJ, 52 equipamentos…).</p>
<p>Investimento (obras, equipamentos) × inversão financeira (aquisição de imóveis já em uso, títulos, participação em empresas já constituídas).</p>
<h3>Estágios (Lei 4.320)</h3>
<p>(Fixação na LOA) → <b>Empenho</b> (ato que cria a obrigação de pagamento pendente ou não de condição; é prévio, vedada despesa sem empenho — art. 60) → <b>Liquidação</b> (verificação do direito do credor com base nos títulos comprobatórios — art. 63) → <b>Pagamento</b> (ordem de pagamento + entrega do numerário).</p>
<h3>Modalidades de empenho</h3>
<ul><li><b>Ordinário</b>: valor exato, pagamento único.</li><li><b>Estimativo</b>: valor não previamente determinável (água, luz, telefone).</li><li><b>Global</b>: valor conhecido, pago em parcelas (contratos, aluguéis).</li></ul>
<p>Pertencem ao exercício as despesas nele legalmente <b>empenhadas</b> (regime de competência).</p>` },
      { titulo: "Créditos adicionais", html: `
<table><tr><th>Espécie</th><th>Finalidade</th><th>Autorização / abertura</th><th>Recursos</th></tr>
<tr><td>Suplementar</td><td>reforçar dotação existente</td><td>autorização em lei (pode estar na própria LOA); aberto por decreto</td><td>indicação obrigatória</td></tr>
<tr><td>Especial</td><td>despesa sem dotação específica</td><td>lei específica; aberto por decreto</td><td>indicação obrigatória</td></tr>
<tr><td>Extraordinário</td><td>despesas imprevisíveis e urgentes (guerra, comoção interna, calamidade)</td><td>medida provisória (União) ou decreto com comunicação ao Legislativo</td><td>indicação dispensada</td></tr></table>
<p><b>Fontes</b> (art. 43 da Lei 4.320): superávit financeiro do balanço anterior, excesso de arrecadação, anulação parcial ou total de dotações e operações de crédito; também a reserva de contingência e recursos sem despesa correspondente (art. 166 §8º CF).</p>
<p><b>Vigência</b>: no exercício em que forem abertos. Especiais e extraordinários autorizados nos <b>últimos 4 meses</b> podem ser reabertos no exercício seguinte, pelo saldo (art. 167 §2º).</p>` },
      { titulo: "Restos a pagar e despesas de exercícios anteriores", html: `
<ul>
<li><b>Restos a pagar</b>: despesas empenhadas e não pagas até 31/12 (art. 36). <b>Processados</b> = já liquidadas; <b>não processados</b> = empenhadas e não liquidadas.</li>
<li>A inscrição gera receita extraorçamentária no exercício da inscrição; o pagamento é despesa extraorçamentária no exercício seguinte.</li>
<li>Prescrição: 5 anos.</li>
<li><b>Despesas de exercícios anteriores (DEA)</b> (art. 37): despesas de exercícios encerrados, com dotação suficiente, não processadas na época; restos a pagar com prescrição interrompida; compromissos reconhecidos após o encerramento. Pagas à conta de dotação específica do orçamento corrente.</li>
<li>LRF art. 42: nos últimos dois quadrimestres do mandato, o titular não pode contrair obrigação que não possa ser cumprida integralmente dentro dele, ou que tenha parcelas no exercício seguinte sem disponibilidade de caixa.</li>
</ul>` },
      { titulo: "Lei de Responsabilidade Fiscal (LC 101/2000)", html: `
<ul>
<li><b>Pilares</b>: planejamento, transparência, controle e responsabilização; ação planejada e transparente para prevenir riscos e corrigir desvios.</li>
<li><b>RCL</b>: receitas correntes menos transferências constitucionais aos municípios (no caso dos estados) e contribuições previdenciárias dos servidores; apurada somando o mês de referência e os 11 anteriores.</li>
<li><b>LDO</b>: Anexo de Metas Fiscais (metas de resultado primário/nominal, dívida, para o exercício e os 2 seguintes) e Anexo de Riscos Fiscais (passivos contingentes).</li>
<li><b>LOA</b>: reserva de contingência definida na LDO, com base na RCL.</li>
<li><b>Limitação de empenho</b> (art. 9º): se a receita puder não comportar as metas, ao fim de cada <b>bimestre</b>, os Poderes limitam empenho e movimentação financeira em 30 dias. Não se limitam obrigações constitucionais e legais, nem o serviço da dívida.</li>
<li><b>Despesa com pessoal</b> (art. 19/20): União 50% da RCL; estados e municípios 60%. Nos estados: Legislativo (com TCE) 3%, Judiciário 6%, MP 2%, Executivo 49%.</li>
<li>Limite <b>prudencial</b> = 95% do limite: veda aumentos, criação de cargos, horas extras etc. Ultrapassado o limite, eliminar o excedente em 2 quadrimestres (1/3 no primeiro).</li>
<li>Relatórios: RREO (bimestral) e RGF (quadrimestral, assinado pelos chefes de cada Poder).</li>
</ul>
<p class="pegadinha">É nulo o ato que aumente despesa com pessoal nos 180 dias anteriores ao fim do mandato (art. 21).</p>` }
    ]
  },
  {
    id: "info", titulo: "Noções de Informática",
    resumo: "Hardware, software, Windows, navegadores, e-mail, segurança (malware) e Google Workspace.",
    aulas: [
      { titulo: "Hardware, memórias e periféricos", html: `
<ul>
<li><b>CPU</b>: unidade de controle, ULA (cálculos) e registradores. Clock em GHz; núcleos permitem processamento paralelo.</li>
<li><b>Memórias</b>: registradores → cache (L1/L2/L3) → RAM (volátil, principal) → armazenamento secundário (HD, SSD, pendrive — não voláteis). ROM: somente leitura, guarda o firmware (BIOS/UEFI).</li>
<li><b>Periféricos</b>: entrada (teclado, mouse, scanner, microfone), saída (monitor, impressora, caixa de som), entrada e saída (touchscreen, multifuncional, modem, pendrive).</li>
<li><b>Unidades</b>: 1 byte = 8 bits; KB, MB, GB, TB (múltiplos de 1024 em base binária).</li>
<li>Barramentos e portas: USB, HDMI (áudio e vídeo digital), DisplayPort, Ethernet (RJ-45).</li>
</ul>` },
      { titulo: "Software e licenças", html: `
<ul>
<li>Software básico (sistema operacional), aplicativo e utilitário.</li>
<li><b>Software livre</b> — as 4 liberdades (FSF): 0 executar para qualquer propósito; 1 estudar e adaptar (exige acesso ao código-fonte); 2 redistribuir cópias; 3 distribuir versões modificadas. Software livre pode ser vendido.</li>
<li>Freeware (gratuito, não necessariamente aberto), shareware/trial (teste por tempo ou funções limitadas), proprietário, código aberto (open source — foco técnico).</li>
</ul>` },
      { titulo: "Windows: atalhos, Explorador e Lixeira", html: `
<table><tr><th>Atalho</th><th>Ação</th></tr>
<tr><td>Win + E</td><td>abre o Explorador de Arquivos</td></tr>
<tr><td>Win + D</td><td>mostra/oculta a área de trabalho</td></tr>
<tr><td>Win + L</td><td>bloqueia o computador</td></tr>
<tr><td>Win + V</td><td>histórico da área de transferência</td></tr>
<tr><td>Win + Shift + S</td><td>captura de parte da tela</td></tr>
<tr><td>Alt + Tab</td><td>alterna janelas</td></tr>
<tr><td>Ctrl + Shift + Esc</td><td>Gerenciador de Tarefas</td></tr>
<tr><td>F2</td><td>renomear</td></tr>
<tr><td>Shift + Delete</td><td>exclui permanentemente (sem Lixeira)</td></tr></table>
<ul><li>Arrastar arquivo entre pastas da <b>mesma unidade</b> = mover; para <b>outra unidade</b> = copiar. Ctrl força copiar; Shift força mover.</li>
<li>Itens de unidades removíveis e de rede, em regra, não vão para a Lixeira.</li>
<li>Nomes de arquivo não podem conter <code>\\ / : * ? " &lt; &gt; |</code> (barra invertida, barra, dois-pontos, asterisco, interrogação, aspas, menor, maior e a barra vertical).</li></ul>` },
      { titulo: "Navegadores, busca e cookies", html: `
<ul>
<li>Navegação anônima/privada: não guarda histórico, cookies e dados de formulário <b>no dispositivo</b> após fechar — mas não esconde a navegação do provedor, do empregador nem dos sites.</li>
<li><b>Cookies</b>: pequenos arquivos que o site grava no navegador para manter sessão e preferências; cookies de terceiros servem a rastreamento/publicidade.</li>
<li>Atalhos comuns: Ctrl+T nova aba, Ctrl+Shift+T reabre aba fechada, Ctrl+Shift+N (Chrome/Edge) ou Ctrl+Shift+P (Firefox) janela anônima, Ctrl+H histórico, Ctrl+J downloads, Ctrl+D favoritar.</li>
<li><b>Operadores de busca</b> (Google): "frase exata", -excluir, site:alepe.pe.gov.br, filetype:pdf, OR, * coringa, intitle:.</li>
<li>HTTPS = HTTP + TLS (cadeado indica conexão cifrada e certificado válido, não que o site é honesto).</li>
</ul>` },
      { titulo: "Correio eletrônico", html: `
<ul>
<li><b>SMTP</b> envia (porta 25; 587 com submissão autenticada; 465 com TLS).</li>
<li><b>POP3</b> recebe baixando as mensagens para o dispositivo (110; 995 com SSL/TLS) — em regra, remove do servidor.</li>
<li><b>IMAP</b> acessa mantendo as mensagens no servidor, sincronizando pastas entre dispositivos (143; <b>993</b> com SSL/TLS).</li>
<li><b>Para</b>: destinatário principal; <b>Cc</b> (com cópia): todos veem; <b>Cco</b> (cópia oculta): os demais não veem quem está em Cco.</li>
<li>Responder × Responder a todos (inclui Cc, nunca os de Cco); Encaminhar envia a mensagem (com anexos) a terceiros.</li>
</ul>` },
      { titulo: "Segurança: malware e golpes", html: `
<table><tr><th>Praga</th><th>Característica</th></tr>
<tr><td>Vírus</td><td>infecta arquivos/programas e depende de execução do hospedeiro</td></tr>
<tr><td>Worm</td><td>propaga-se sozinho pela rede explorando vulnerabilidades, sem hospedeiro</td></tr>
<tr><td>Cavalo de Troia</td><td>aparenta ser útil e executa funções maliciosas ocultas</td></tr>
<tr><td>Ransomware</td><td>criptografa dados e exige resgate</td></tr>
<tr><td>Spyware / keylogger / screenlogger</td><td>espiona; captura teclas / telas</td></tr>
<tr><td>Backdoor</td><td>garante retorno do invasor</td></tr>
<tr><td>Bot / botnet</td><td>máquina controlada remotamente, usada em DDoS e spam</td></tr>
<tr><td>Rootkit</td><td>esconde a presença do invasor e de outros malwares</td></tr></table>
<p><b>Golpes</b>: phishing (página/mensagem falsa para capturar dados), pharming (redireciona via DNS envenenado), engenharia social, golpe do falso suporte/QR code.</p>
<p>Defesas: antivírus atualizado, firewall (filtra tráfego, não remove vírus), autenticação em dois fatores, backup (regra 3-2-1), atualização do sistema.</p>` },
      { titulo: "Google Workspace", html: `
<ul>
<li><b>Drive</b>: armazenamento e compartilhamento com níveis leitor, comentarista e editor; link "qualquer pessoa com o link".</li>
<li><b>Docs</b> (texto), <b>Planilhas</b> (fórmulas iniciam com =, ex.: =SOMA(A1:A10), =PROCV), <b>Apresentações</b>, <b>Formulários</b> (respostas em planilha), <b>Agenda</b>, <b>Meet</b>, <b>Gmail</b> (marcadores em vez de pastas; uma mensagem pode ter vários marcadores).</li>
<li>Edição colaborativa em tempo real, histórico de versões e salvamento automático.</li>
</ul>` }
    ]
  },
  {
    id: "penal", titulo: "Direito Penal",
    resumo: "Lei penal no tempo e no espaço, crimes contra a vida e crimes contra a Administração Pública.",
    aulas: [
      { titulo: "Lei penal no tempo", html: `
<ul>
<li>Regra: <b>tempus regit actum</b>; a lei penal não retroage, <b>salvo para beneficiar</b> o réu (art. 5º XL CF; art. 2º CP).</li>
<li><b>Abolitio criminis</b>: lei nova deixa de considerar o fato crime — cessam a execução e os efeitos <b>penais</b> da sentença; os efeitos civis (dever de indenizar) permanecem.</li>
<li><b>Novatio legis in mellius</b>: lei nova mais benéfica retroage, mesmo após trânsito em julgado (aplicação pelo juízo da execução — Súmula 611 STF).</li>
<li><b>Novatio legis in pejus</b> e <b>novatio legis incriminadora</b>: não retroagem.</li>
<li><b>Continuidade normativo-típica</b>: a conduta é revogada num tipo, mas migra para outro (ex.: atentado violento ao pudor incorporado ao estupro) — não há abolitio.</li>
<li><b>Leis temporárias e excepcionais</b> (art. 3º): são ultra-ativas — aplicam-se aos fatos praticados durante sua vigência mesmo após sua autorrevogação.</li>
<li><b>Tempo do crime</b> (art. 4º): teoria da <b>atividade</b> — momento da ação ou omissão, ainda que outro seja o do resultado.</li>
<li>Súmula 711 STF: no crime continuado ou permanente, aplica-se a lei mais grave se sua vigência é anterior à cessação da continuidade ou da permanência.</li>
</ul>` },
      { titulo: "Lei penal no espaço", html: `
<ul>
<li><b>Territorialidade</b> (art. 5º), temperada por tratados. Território por extensão: embarcações e aeronaves públicas brasileiras onde estiverem; privadas brasileiras em alto-mar ou espaço aéreo correspondente.</li>
<li><b>Lugar do crime</b> (art. 6º): teoria da <b>ubiquidade</b> — onde ocorreu a ação/omissão, no todo ou em parte, ou onde se produziu ou deveria produzir-se o resultado. (Mnemônico LUTA: Lugar = Ubiquidade, Tempo = Atividade.)</li>
<li><b>Extraterritorialidade incondicionada</b> (art. 7º I): crimes contra a vida ou liberdade do Presidente; contra o patrimônio ou a fé pública da União, DF, estados, municípios, empresas públicas, SEM, autarquias e fundações; contra a Administração Pública, por quem está a seu serviço; genocídio quando o agente é brasileiro ou domiciliado no Brasil.</li>
<li><b>Condicionada</b> (art. 7º II): crimes que o Brasil se obrigou a reprimir por tratado, praticados por brasileiro, ou em aeronaves/embarcações privadas brasileiras no estrangeiro não julgados lá — exige entrada do agente no território, dupla tipicidade, extraditabilidade, não ter sido absolvido/punido no estrangeiro.</li>
</ul>` },
      { titulo: "Crimes contra a vida", html: `
<ul>
<li><b>Homicídio</b> (art. 121): simples; privilegiado (relevante valor social/moral ou violenta emoção logo após injusta provocação — redução de 1/6 a 1/3); qualificado (motivo torpe/fútil, meio cruel, recurso que dificulta a defesa, para assegurar outro crime, contra agentes de segurança etc.) — hediondo. Culposo admite perdão judicial quando as consequências atingem o próprio agente de forma grave.</li>
<li>O <b>feminicídio</b> passou a ser crime autônomo (art. 121-A, Lei 14.994/2024), com pena de 20 a 40 anos.</li>
<li><b>Induzimento, instigação ou auxílio a suicídio ou a automutilação</b> (art. 122) — pena aumenta se o meio é a internet/rede social.</li>
<li><b>Infanticídio</b> (art. 123): mãe, sob influência do estado puerperal, durante ou logo após o parto. Coautor responde também por infanticídio (circunstância elementar comunica-se).</li>
<li><b>Aborto</b> (arts. 124–128): autoaborto ou consentido (124), por terceiro sem (125) ou com consentimento (126). Não se pune (128): aborto necessário (risco de vida da gestante) e resultante de estupro, com consentimento. STF (ADPF 54): anencefalia.</li>
<li>Crimes dolosos contra a vida são julgados pelo <b>Tribunal do Júri</b>.</li>
</ul>` },
      { titulo: "Crimes contra a Administração Pública", html: `
<ul>
<li><b>Funcionário público</b> para fins penais (art. 327): quem exerce cargo, emprego ou função pública, ainda que transitoriamente ou sem remuneração; equiparado quem trabalha em entidade paraestatal ou empresa contratada/conveniada para atividade típica. Aumento de 1/3 para ocupantes de cargo em comissão ou função de direção.</li>
<li><b>Peculato</b> (312): apropriar-se ou desviar bem de que tem posse em razão do cargo (peculato-apropriação/desvio) ou subtraí-lo valendo-se da facilidade do cargo (peculato-furto). <b>Culposo</b> (§2º): reparação do dano antes da sentença irrecorrível extingue a punibilidade; depois, reduz a pena pela metade.</li>
<li><b>Concussão</b> (316): <b>exigir</b> vantagem indevida. <b>Corrupção passiva</b> (317): solicitar, receber ou aceitar promessa. <b>Corrupção ativa</b> (333): particular oferece ou promete. Exigir → concussão; pedir → corrupção passiva.</li>
<li><b>Prevaricação</b> (319): retardar ou deixar de praticar ato de ofício, ou praticá-lo contra a lei, para satisfazer <b>interesse ou sentimento pessoal</b>. <b>Corrupção passiva privilegiada</b> (317 §2º): ceder a pedido ou influência de outrem.</li>
<li><b>Condescendência criminosa</b> (320): deixar, por indulgência, de responsabilizar subordinado. <b>Advocacia administrativa</b> (321): patrocinar interesse privado perante a Administração.</li>
<li><b>Inserção de dados falsos em sistema de informações</b> (313-A) e <b>modificação não autorizada de sistema</b> (313-B) — de interesse da área de TI.</li>
<li><b>Violação de sigilo funcional</b> (325), inclusive facilitar acesso de pessoas não autorizadas a sistemas mediante senha.</li>
</ul>` }
    ]
  },
  {
    id: "procpenal", titulo: "Direito Processual Penal",
    resumo: "Lei processual no tempo e no espaço, inquérito policial, ação penal e prisões/cautelares.",
    aulas: [
      { titulo: "Lei processual penal no tempo e no espaço", html: `
<ul>
<li><b>Tempo</b> (art. 2º CPP): princípio da aplicação imediata (<b>tempus regit actum</b>), sem prejuízo da validade dos atos já realizados. A lei processual pura não retroage nem é ultra-ativa.</li>
<li>Normas <b>híbridas/mistas</b> (conteúdo penal e processual — ex.: representação, ANPP) seguem a regra penal: retroagem se benéficas.</li>
<li><b>Espaço</b> (art. 1º): territorialidade absoluta (lex fori) — no Brasil aplica-se o CPP, ressalvados tratados, prerrogativas constitucionais, justiça militar, crimes de responsabilidade e legislação especial.</li>
<li>Interpretação extensiva e analógica são admitidas, bem como o suplemento dos princípios gerais do direito (art. 3º).</li>
</ul>` },
      { titulo: "Inquérito policial", html: `
<ul>
<li><b>Características</b>: escrito, sigiloso (mas o defensor tem acesso aos elementos já documentados — Súmula Vinculante 14), inquisitivo (sem contraditório pleno), oficioso, indisponível (a autoridade policial <b>não pode arquivar</b> — art. 17), dispensável (a denúncia pode basear-se em outras peças), discricionário na condução.</li>
<li><b>Instauração</b> (art. 5º): ação pública incondicionada — de ofício, por requisição do juiz ou do MP, ou a requerimento do ofendido; condicionada — só com representação; privada — só a requerimento de quem pode propor a ação.</li>
<li><b>Diligências</b> (art. 6º): ir ao local preservando-o, apreender objetos, ouvir ofendido e indiciado, reconhecimento, exame de corpo de delito, identificação, vida pregressa. Reprodução simulada (art. 7º), desde que não contrarie a moralidade ou a ordem pública.</li>
<li><b>Prazos</b> (art. 10): 10 dias com indiciado preso; 30 dias solto (prorrogável). Na Justiça Federal: 15 + 15 (preso).</li>
<li><b>Arquivamento</b> (art. 28, redação da Lei 13.964/2019 conforme o STF nas ADIs 6298 e outras): o MP ordena/promove o arquivamento e comunica à vítima, ao investigado e à autoridade policial, submetendo-o ao controle judicial; a vítima pode pedir revisão à instância superior do MP em 30 dias.</li>
<li><b>Desarquivamento</b> (art. 18; Súmula 524 STF): com notícia de novas provas. Arquivamento por atipicidade ou extinção da punibilidade faz coisa julgada material.</li>
</ul>` },
      { titulo: "Ação penal", html: `
<ul>
<li><b>Pública incondicionada</b> (regra), <b>pública condicionada</b> (à representação do ofendido ou à requisição do Ministro da Justiça) e <b>privada</b> (exclusiva, personalíssima e subsidiária da pública — esta cabe quando o MP não oferece denúncia no prazo).</li>
<li><b>Princípios da pública</b>: obrigatoriedade (mitigada pela transação e pelo ANPP), indisponibilidade (o MP não desiste — art. 42), oficialidade, divisibilidade (posição do STF). <b>Da privada</b>: oportunidade, disponibilidade, indivisibilidade (a queixa contra um obriga ao processo de todos — art. 48).</li>
<li><b>Prazo da denúncia</b> (art. 46): 5 dias réu preso, 15 dias solto.</li>
<li><b>Decadência</b> (art. 38): 6 meses do dia em que o ofendido souber quem é o autor, para queixa ou representação.</li>
<li><b>Renúncia</b> (antes da ação, unilateral, estende-se a todos), <b>perdão</b> (durante a ação, bilateral — precisa ser aceito), <b>perempção</b> (art. 60: desídia do querelante, como deixar de promover o andamento por 30 dias).</li>
<li>A representação é retratável até o oferecimento da denúncia (art. 25).</li>
<li><b>ANPP</b> (art. 28-A): infração sem violência ou grave ameaça, pena mínima inferior a 4 anos, confissão formal e circunstanciada; não cabe em violência doméstica, se cabível transação, ou a reincidente.</li>
<li>Súmula 714 STF: crime contra a honra de servidor em razão das funções — legitimidade <b>concorrente</b> do ofendido (queixa) e do MP (mediante representação).</li>
</ul>` },
      { titulo: "Prisões e medidas cautelares", html: `
<ul>
<li><b>Flagrante</b> (art. 302): próprio (cometendo ou acaba de cometer), impróprio (perseguido logo após) e presumido (encontrado logo depois com objetos que façam presumir a autoria). Qualquer do povo <b>pode</b>; autoridades <b>devem</b> prender. Audiência de custódia em 24 h.</li>
<li><b>Preventiva</b> (arts. 311–316): decretada pelo juiz a requerimento do MP, do querelante, do assistente ou por representação da autoridade policial — <b>nunca de ofício</b> (Lei 13.964/2019). Pressupostos: prova da existência do crime e indício suficiente de autoria + perigo gerado pelo estado de liberdade. Fundamentos: garantia da ordem pública ou econômica, conveniência da instrução, aplicação da lei penal. Cabe em crimes dolosos com pena máxima superior a 4 anos, reincidência, violência doméstica. Revisão da necessidade a cada <b>90 dias</b> (art. 316, parágrafo único).</li>
<li><b>Temporária</b> (Lei 7.960/89): só na fase de investigação; 5 dias prorrogáveis por mais 5 (crimes hediondos: 30 + 30). Requer imprescindibilidade para o inquérito e indícios de autoria nos crimes do rol; o STF (ADI 4109) exigiu requisitos cumulativos e vedou a decretação só pela falta de residência fixa.</li>
<li><b>Domiciliar substitutiva</b> (art. 318): maior de 80 anos, extremamente debilitado, imprescindível aos cuidados de menor de 6 anos ou deficiente, gestante, mulher com filho até 12 anos, homem único responsável por filho até 12 anos.</li>
<li><b>Cautelares diversas</b> (art. 319): comparecimento periódico, proibição de acesso a lugares, de contato, de ausentar-se da comarca, recolhimento noturno, suspensão de função pública, internação provisória, fiança, monitoração eletrônica.</li>
</ul>` }
    ]
  },
  {
    id: "leg", titulo: "Legislação ALEPE",
    resumo: "Regimento Interno (Resolução 1.891/2023), Plano de Cargos (Lei 15.160/2013) e Código de Ética Parlamentar (Resolução 646/2003).",
    aulas: [
      { titulo: "Regimento Interno: legislatura, sessões e posse", html: `
<p>O Regimento Interno vigente da ALEPE é a <b>Resolução nº 1.891, de 18 de janeiro de 2023</b>.</p>
<ul>
<li><b>Legislatura</b>: 4 anos. No início de cada uma, há <b>sessões preparatórias</b> para a posse dos deputados e a eleição da Mesa para o primeiro biênio.</li>
<li><b>Sessão legislativa ordinária</b>: de 1º de fevereiro a 30 de junho e de 1º de agosto a 21 de dezembro.</li>
<li>O mandato começa com a <b>posse</b>, que deve ocorrer em até 30 dias, prorrogáveis por igual período. Quem não toma posse no prazo é considerado renunciante.</li>
<li><b>Vacância</b>: falecimento, renúncia ou perda do mandato. A renúncia não depende de aprovação e torna-se irretratável após a publicação no Diário Oficial.</li>
<li>Suspensão do exercício por incapacidade civil absoluta, com manutenção do subsídio. O regimento disciplina também as hipóteses de licença (saúde, interesse particular, missão etc.).</li>
</ul>` },
      { titulo: "Regimento Interno: lideranças e Mesa Diretora", html: `
<ul>
<li><b>Líder</b>: porta-voz da bancada (partido ou bloco), indicado pela maioria absoluta dos membros da bancada no início da 1ª e da 3ª sessão legislativa da legislatura.</li>
<li><b>Mesa Diretora</b>: Presidente, 1º e 2º Vice-Presidentes, 1º a 4º Secretários e 7 Suplentes. Mandato de 2 anos (biênio).</li>
<li>Membros da Mesa <b>não podem</b> ser líderes (salvo se únicos representantes do partido), integrar a Comissão de Ética nem presidir comissão permanente.</li>
<li>Compete à Mesa, entre outras atribuições, <b>promulgar as emendas à Constituição Estadual</b> e propor projetos de resolução sobre a organização da Casa. O <b>Presidente</b> representa a Assembleia, dirige os trabalhos e a polícia da Casa.</li>
</ul>
<p class="pegadinha">Emenda constitucional estadual é promulgada pela Mesa, não vai à sanção do Governador.</p>` },
      { titulo: "Plano de Cargos e Carreiras — Lei 15.160/2013", html: `
<ul>
<li>O ingresso na carreira efetiva ocorre no <b>primeiro nível do subsídio da classe inicial</b> do cargo.</li>
<li>O edital pode prever áreas de seleção distintas por especialidade, treinamento específico e restrições inerentes ao cargo.</li>
<li>A carreira se organiza em <b>quatro classes</b>, com cargos únicos distinguidos pelas especialidades (redação dada pela Lei 18.469/2023).</li>
<li>A progressão entre níveis e a promoção entre classes dependem de tempo e de avaliação de desempenho — leia o texto atualizado no portal da ALEPE quando sair o edital.</li>
</ul>` },
      { titulo: "Código de Ética Parlamentar — Resolução 646/2003", html: `
<ul>
<li>Estabelece os princípios éticos e as regras de decoro para o exercício do mandato de deputado estadual e rege o processo disciplinar.</li>
<li><b>Princípios</b>: democracia, moralidade, legalidade, representatividade, compromisso social, respeito à vontade da maioria, isonomia, transparência, boa-fé e eficiência.</li>
<li>Cria a <b>Comissão de Ética Parlamentar</b>, da qual membros da Mesa não podem participar.</li>
<li><b>Penalidades</b> (da mais leve à mais grave): censura escrita; suspensão temporária do exercício do mandato (30 dias; 90 dias para quem já foi suspenso na mesma legislatura); perda do mandato declarada pela <b>Mesa</b>; perda do mandato decidida pelo <b>Plenário</b>.</li>
<li>A censura <b>verbal</b> é aplicada pelo Presidente durante a sessão (atribuição regimental), à parte do rol do Código.</li>
</ul>` }
    ]
  }
]);
