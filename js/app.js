(function () {
  "use strict";

  // ---------------------------------------------------------------- estado
  const CHAVE = "aprova-alepe-tic-v1";
  const LETRAS = ["A", "B", "C", "D", "E"];
  const MODELO_IA = "claude-opus-5-5";

  function carregar() {
    try {
      const s = JSON.parse(localStorage.getItem(CHAVE));
      if (s && typeof s === "object") return Object.assign(estadoVazio(), s);
    } catch (e) { /* armazenamento indisponível */ }
    return estadoVazio();
  }
  function estadoVazio() {
    return { resp: {}, revisao: [], disc: {}, extras: [], cfg: { apiKey: "", tema: "auto" }, historico: [] };
  }
  let S = carregar();
  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) { /* ignora */ }
    atualizarBadge();
  }

  const TOP = window.TOPICOS;
  const topico = id => TOP.find(t => t.id === id);
  const todas = () => window.QUESTOES.concat(S.extras || []);
  const questao = id => todas().find(q => q.id === id);
  const BANCAS = () => [...new Set(todas().map(q => q.banca))].sort();

  // ---------------------------------------------------------------- utilidades
  const $ = sel => document.querySelector(sel);
  const app = $("#app");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const chipBanca = b => (!b || b === "—") ? "" : `<span class="chip ${norm(b)}">${esc(b)}</span>`;
  const estrelas = n => "●".repeat(n) + "○".repeat(3 - n);
  function embaralhar(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Embaralha as alternativas de múltipla escolha na exibição (cada explicação acompanha sua alternativa),
  // para que a posição do gabarito não vicie o estudo. A ordem fica estável até a próxima rodada.
  let perm = new Map();
  function visao(q) {
    // questões reais mantêm a ordem oficial da prova (comentários citam as letras e há itens do tipo "nenhuma das anteriores")
    if (q.tipo === "ce" || q.real) return q;
    if (!perm.has(q.id)) perm.set(q.id, embaralhar(q.alts.map((_, i) => i)));
    const p = perm.get(q.id);
    return Object.assign({}, q, { alts: p.map(i => q.alts[i]), exp: q.exp ? p.map(i => q.exp[i]) : [], correta: p.indexOf(q.correta) });
  }

  function registrar(q, acertou) {
    const r = S.resp[q.id] || { tent: 0, acertos: 0 };
    r.tent++; if (acertou) r.acertos++;
    r.ultima = acertou; r.data = Date.now();
    S.resp[q.id] = r;
    const i = S.revisao.indexOf(q.id);
    if (!acertou && i < 0) S.revisao.push(q.id);
    if (acertou && i >= 0) S.revisao.splice(i, 1);
    S.historico.push({ q: q.id, t: q.t, ok: acertou, d: Date.now() });
    if (S.historico.length > 2000) S.historico = S.historico.slice(-2000);
    salvar();
  }

  function dominio(tid) {
    const qs = todas().filter(q => q.t === tid);
    const resp = qs.filter(q => S.resp[q.id]);
    const certas = resp.filter(q => S.resp[q.id].ultima).length;
    return { total: qs.length, reais: qs.filter(q => q.real).length, respondidas: resp.length, certas, taxa: pct(certas, resp.length), cobertura: pct(resp.length, qs.length) };
  }
  // prioridade = peso do tema × quanto falta dominar (cobertura e acerto)
  function prioridade(t) {
    const d = dominio(t.id);
    const dom = (d.cobertura / 100) * (d.taxa / 100);
    return t.peso * (1 - dom) + t.dificuldade * 0.3;
  }
  function proximoTopico() { return TOP.slice().sort((a, b) => prioridade(b) - prioridade(a))[0]; }

  function atualizarBadge() {
    const b = $("#badgeRev");
    if (!b) return;
    b.hidden = !S.revisao.length; b.textContent = S.revisao.length;
  }

  // ---------------------------------------------------------------- cronômetro de sessão 20/80
  let crono = null;
  function iniciarSessao(tid, minutos) {
    const total = minutos * 60, teoria = Math.round(total * 0.2);
    crono = { tid, inicio: Date.now(), total, teoria, avisou: false };
    location.hash = `#/topico/${tid}`;
    tickCrono();
  }
  function pararSessao() { crono = null; $("#cronoBar").hidden = true; }
  function tickCrono() {
    const bar = $("#cronoBar");
    if (!crono) { bar.hidden = true; return; }
    const pass = Math.floor((Date.now() - crono.inicio) / 1000);
    if (pass >= crono.total) {
      bar.hidden = false;
      bar.innerHTML = `<span class="fase">Sessão concluída!</span><span>Veja seu desempenho no painel.</span><span class="spacer"></span><button class="btn sm" id="cronoFim">Fechar</button>`;
      $("#cronoFim").onclick = pararSessao;
      return;
    }
    const naTeoria = pass < crono.teoria;
    if (!naTeoria && !crono.avisou) {
      crono.avisou = true;
      if (location.hash.startsWith("#/topico/")) location.hash = `#/questoes?t=${crono.tid}`;
    }
    const resta = naTeoria ? crono.teoria - pass : crono.total - pass;
    const mm = String(Math.floor(resta / 60)).padStart(2, "0"), ss = String(resta % 60).padStart(2, "0");
    bar.hidden = false;
    bar.innerHTML = `<span class="fase">${naTeoria ? "Fase 1 · Teoria (20%)" : "Fase 2 · Questões (80%)"}</span>
      <span>${esc(topico(crono.tid).nome)}</span><div class="barra"><i style="width:${pct(pass, crono.total)}%"></i></div>
      <span>${mm}:${ss}</span>
      ${naTeoria ? `<button class="btn sm" id="cronoPular">Ir para questões</button>` : ""}
      <button class="btn sm" id="cronoParar">Encerrar</button>`;
    const p = $("#cronoPular");
    if (p) p.onclick = () => { crono.inicio = Date.now() - crono.teoria * 1000; crono.avisou = true; location.hash = `#/questoes?t=${crono.tid}`; tickCrono(); };
    $("#cronoParar").onclick = pararSessao;
  }
  setInterval(tickCrono, 1000);

  // ---------------------------------------------------------------- PAINEL
  function vPainel() {
    const qs = todas();
    const resp = Object.keys(S.resp).filter(id => questao(id));
    const certas = resp.filter(id => S.resp[id].ultima).length;
    const prox = proximoTopico();
    const ranking = TOP.slice().sort((a, b) => prioridade(b) - prioridade(a)).slice(0, 5);
    const discFeitas = Object.keys(S.disc).length;
    const reais = qs.filter(q => q.real && !q.simulado);
    const porBanca = {}; reais.forEach(q => porBanca[q.banca] = (porBanca[q.banca] || 0) + 1);
    const bancas = Object.keys(porBanca).sort((a, b) => porBanca[b] - porBanca[a]);
    const anel = TOP.slice().sort((a, b) => prioridade(b) - prioridade(a)).slice(0, 8);
    const semana = (window.SEMANAS || []).slice().sort((a, b) => b.id.localeCompare(a.id))[0];
    const qSemana = semana ? qs.filter(q => q.semana === semana.id).length : 0;
    const dp = dominio(prox.id);
    app.innerHTML = `
      <section class="palco" aria-labelledby="tituloPalco">
        <svg class="selo-giro" viewBox="0 0 120 120" aria-hidden="true">
          <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs>
          <g class="giro"><text><textPath href="#circ" textLength="272" lengthAdjust="spacing">ALEPE · ANALISTA DE TI · CONCURSO 2027 ·</textPath></text></g>
          <text class="selo-estrela" x="60" y="68" text-anchor="middle">✦</text>
        </svg>
        <h1 id="tituloPalco" class="titulo-palco">Estude o que cai,<br><em>resolva o que já caiu.</em></h1>
        <p class="lead">${qs.length.toLocaleString("pt-BR")} questões de provas legislativas de TI, com gabarito comentado, teoria enxuta e o método 20/80 — salvas no seu navegador.</p>
        <div class="palco-acoes">
          <div class="pilula-sessao">
            <label for="dur" class="sr-only">Duração da sessão</label>
            <select id="dur"><option value="25">25 min</option><option value="50" selected>50 min</option><option value="90">90 min</option></select>
            <button class="btn pri" id="iniciar">Iniciar sessão 20/80 <span aria-hidden="true">→</span></button>
          </div>
          <a class="btn" href="#/provas"><span class="play" aria-hidden="true">▶</span> Resolver uma prova real</a>
        </div>

        <div class="orbita" aria-hidden="true">
          <div class="halo"></div>
          <div class="anel" style="--n:${anel.length}">
            ${anel.map((t, i) => { const d = dominio(t.id); return `<a class="vidro" tabindex="-1" href="#/topico/${t.id}" style="--i:${i}">
              <span class="vidro-ico">${esc(t.nome.slice(0, 1))}</span>
              <b>${esc(t.nome.replace(/\s*\(.*\)$/, ""))}</b>
              <small>peso ${t.peso}/10 · domínio ${d.taxa}%</small></a>`; }).join("")}
          </div>
        </div>

        <svg class="fio fio-esq" viewBox="0 0 200 120" aria-hidden="true"><path d="M2 2 C 10 90, 120 110, 198 116"/></svg>
        <svg class="fio fio-dir" viewBox="0 0 200 120" aria-hidden="true"><path d="M198 2 C 190 90, 80 110, 2 116"/></svg>

        <article class="flutua flutua-esq">
          <span class="flutua-ico" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          <p class="flutua-rotulo">Próximo tópico</p>
          <h2>${esc(prox.nome)}</h2>
          <p class="muted">Peso ${prox.peso}/10 · domínio ${dp.taxa}% em ${dp.cobertura}% das questões.</p>
          <a class="link-seta" href="#/topico/${prox.id}">Ver teoria <span aria-hidden="true">→</span></a>
        </article>
        ${semana ? `<article class="flutua flutua-dir">
          <span class="monos" aria-hidden="true"><i>DAD</i><i>IA</i><i>SEG</i><b>+</b></span>
          <p class="flutua-rotulo">Atualidades da semana</p>
          <h2>${qSemana} questões sobre o que aconteceu em TIC.</h2>
          <p class="muted">${esc(semana.periodo)}</p>
          <a class="link-seta" href="#/semana">Abrir lote <span aria-hidden="true">→</span></a>
        </article>` : ""}

        <div class="canto canto-esq">
          <hr>
          <p>${reais.length.toLocaleString("pt-BR")} questões reais<br>de ${(window.PROVAS_REAIS || []).length} provas.</p>
          <span class="monos">${bancas.slice(0, 4).map(b => `<i title="${esc(b)}">${esc(b.slice(0, 3))}</i>`).join("")}${bancas.length > 4 ? `<b title="${esc(bancas.slice(4).join(", "))}">+${bancas.length - 4}</b>` : ""}</span>
        </div>
        <div class="canto canto-dir">
          <span class="estrela" aria-hidden="true">✦</span>
          <hr>
          <p>Menos chute.<br>Mais gabarito.</p>
        </div>
      </section>

      <section class="faixa-stats" aria-label="Seu progresso">
        <div><b>${resp.length}</b><span>de ${qs.length.toLocaleString("pt-BR")} resolvidas</span></div>
        <div><b>${pct(certas, resp.length)}%</b><span>de acerto na última tentativa</span></div>
        <div><b>${S.revisao.length}</b><span>na fila de revisão</span></div>
        <div><b>${discFeitas}<small>/${window.DISCURSIVAS.length}</small></b><span>discursivas treinadas</span></div>
      </section>

      <div class="grid g2 painel-baixo">
        <div class="card">
          <div class="row"><h2 style="margin:0">Onde concentrar o estudo agora</h2><span class="spacer"></span><a class="btn sm" href="#/trilha">Ver trilha completa</a></div>
          <p class="muted">Ordem calculada por peso nos editais × o quanto falta dominar.</p>
          ${ranking.map(t => { const d = dominio(t.id); return `
            <div class="linha-topico">
              <div><b>${esc(t.nome)}</b><div class="muted">acerto ${d.taxa}% · ${d.respondidas}/${d.total} resolvidas</div></div>
              <div class="barra"><i style="width:${d.taxa * d.cobertura / 100}%"></i></div>
              <a class="btn sm" href="#/topico/${t.id}">Estudar</a>
            </div>`; }).join("")}
        </div>
        <div class="card aviso">
          <p class="flutua-rotulo">Situação do concurso ALEPE</p>
          <ul>${window.SITUACAO_ALEPE.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
      </div>`;
    $("#iniciar").onclick = () => iniciarSessao(prox.id, +$("#dur").value);
  }

  // ---------------------------------------------------------------- TRILHA
  function vTrilha() {
    const bloco = (titulo, desc, lista) => `
      <h2 style="margin-top:1.5rem">${titulo}</h2><p class="sub">${desc}</p>
      <div class="card" style="padding:0">
        ${lista.map((t, i) => { const d = dominio(t.id); return `
          <div class="trilha-item" style="${i ? "border-top:1px solid var(--line)" : ""}">
            <div class="pos">${String(i + 1).padStart(2, "0")}</div>
            <div>
              <h3>${esc(t.nome)}</h3>
              <div class="muted">${t.grupo === "ti" ? `${t.incidencia}/7 editais` : `${t.editais.length} editais/provas`} · dificuldade ${estrelas(t.dificuldade)} · ${d.total} questões (${d.reais} reais)</div>
            </div>
            <div class="metric">
              <span>Peso ${t.peso}/10</span><div class="barra peso"><i style="width:${t.peso * 10}%"></i></div>
              <span>Domínio ${d.taxa}% (${d.cobertura}% visto)</span><div class="barra"><i style="width:${d.taxa * d.cobertura / 100}%"></i></div>
            </div>
            <div class="acao row"><a class="btn sm" href="#/topico/${t.id}">Teoria</a><a class="btn sm pri" href="#/questoes?t=${t.id}">Questões</a></div>
          </div>`; }).join("")}
      </div>`;
    const porPeso = g => TOP.filter(t => t.grupo === g).sort((a, b) => b.peso - a.peso || b.dificuldade - a.dificuldade);
    app.innerHTML = `
      <p class="rotulo">${TOP.length} tópicos · em ordem de peso</p><h1>Trilha de <em>estudo</em></h1>
      <p class="sub">Ordem de <b>peso</b> (incidência nos editais e número de questões nas provas) e, no mesmo peso, de <b>dificuldade</b>. Na ALEPE 2014, Conhecimentos Gerais e Específicos valeram 50 questões cada — estude os dois blocos em paralelo.</p>
      ${bloco("Conhecimentos Gerais", "Português, Raciocínio Lógico, Direito Constitucional e Administrativo, AFO, Penal e Processo Penal, Informática, Processo Legislativo e Regimento.", porPeso("gerais"))}
      ${bloco("Conhecimentos Específicos de TI", "Conteúdos recorrentes nos editais de TIC das Assembleias (ALEPE 2014, ALESC 2024, ALEAM 2025, ALEMS 2025, ALEP-PR 2024, ALETO 2023, ALESP 2022) e nas provas 2025–2026.", porPeso("ti"))}`;
  }

  // ---------------------------------------------------------------- TÓPICO (teoria = 20%)
  function vTopico(id) {
    const t = topico(id);
    if (!t) return vNaoEncontrado();
    const d = dominio(id);
    const nDisc = window.DISCURSIVAS.filter(x => x.t === id).length;
    app.innerHTML = `
      <p><a href="#/trilha">← Trilha</a></p>
      <p class="rotulo">Teoria enxuta · 20% da sessão</p><h1>${esc(t.nome)}</h1>
      <p class="sub">Peso ${t.peso}/10 · ${t.incidencia} de 7 editais · dificuldade ${estrelas(t.dificuldade)}</p>
      <div class="card">
        <div class="split"><div class="t">Teoria 20%</div><div class="q">Questões 80%</div></div>
        <p class="muted" style="margin:.6rem 0 0">Leia a síntese abaixo com atenção, mas sem se alongar: a fixação vem das questões e dos comentários de cada alternativa.</p>
      </div>
      <article class="card teoria">${t.teoria}</article>
      <div class="card">
        <div class="row">
          <div><b>Editais em que aparece:</b> <span class="muted">${t.editais.map(esc).join(" · ")}</span></div>
          <span class="spacer"></span>
          ${nDisc ? `<a class="btn" href="#/discursivas">Discursivas do tema (${nDisc})</a>` : ""}
          ${materia(id) ? `<a class="btn" href="#/material/${id}">Material do curso (${materia(id).aulas.length} aulas)</a>` : ""}
          <a class="btn pri" href="#/questoes?t=${id}">Resolver ${d.total} questões →</a>
        </div>
      </div>`;
  }

  // ---------------------------------------------------------------- RESOLVEDOR
  let fila = null; // { lista: [ids], i, acertos, respondidas, origem }

  function parseQuery() {
    const q = location.hash.split("?")[1] || "";
    return Object.fromEntries(new URLSearchParams(q));
  }

  const origemDe = q => q.curso ? "curso" : q.semana ? "semana" : q.simulado ? "simulado" : q.real ? "real" : "inedita";
  function vQuestoes() {
    const p = parseQuery();
    const filtros = { t: p.t || "", banca: p.banca || "", tipo: p.tipo || "", status: p.status || "", origem: p.origem || "" };
    const chaveFila = JSON.stringify(filtros);
    if (!fila || fila.origem !== chaveFila) {
      let lista = todas().filter(q =>
        (!filtros.t || q.t === filtros.t) && (!filtros.banca || q.banca === filtros.banca) && (!filtros.tipo || q.tipo === filtros.tipo) &&
        (!filtros.origem || origemDe(q) === filtros.origem) &&
        (filtros.status !== "nao" || !S.resp[q.id]) && (filtros.status !== "erradas" || (S.resp[q.id] && !S.resp[q.id].ultima)));
      // não resolvidas primeiro, depois erradas, depois acertadas
      const peso = q => (!S.resp[q.id] ? 0 : S.resp[q.id].ultima ? 2 : 1);
      lista = embaralhar(lista).sort((a, b) => peso(a) - peso(b));
      fila = { lista: lista.map(q => q.id), i: 0, acertos: 0, respondidas: 0, origem: chaveFila, filtros };
      perm = new Map();
    }
    renderQuestao();
  }

  function barraFiltros(f) {
    const opt = (v, l, sel) => `<option value="${v}" ${v === sel ? "selected" : ""}>${l}</option>`;
    return `<div class="filtros">
      <label class="campo">Tópico<select id="fT">${opt("", "Todos", f.t)}<optgroup label="Conhecimentos Gerais">${TOP.filter(t => t.grupo === "gerais").map(t => opt(t.id, esc(t.nome), f.t)).join("")}</optgroup><optgroup label="TI">${TOP.filter(t => t.grupo === "ti").map(t => opt(t.id, esc(t.nome), f.t)).join("")}</optgroup></select></label>
      <label class="campo">Origem<select id="fO">${opt("", "Todas", f.origem)}${opt("real", "Só provas reais", f.origem)}${opt("inedita", "Só inéditas", f.origem)}${opt("curso", "Listas do curso preparatório", f.origem)}${opt("semana", "Atualidades TIC da semana", f.origem)}${opt("simulado", "Simulado ALEPE (sem gabarito oficial)", f.origem)}</select></label>
      <label class="campo">Banca<select id="fB">${opt("", "Todas", f.banca)}${BANCAS().map(b => opt(b, b, f.banca)).join("")}</select></label>
      <label class="campo">Formato<select id="fTi">${opt("", "Todos", f.tipo)}${opt("me", "Múltipla escolha", f.tipo)}${opt("ce", "Certo/Errado", f.tipo)}</select></label>
      <label class="campo">Situação<select id="fS">${opt("", "Todas", f.status)}${opt("nao", "Não resolvidas", f.status)}${opt("erradas", "Erradas", f.status)}</select></label>
    </div>`;
  }
  function ligarFiltros() {
    const ir = () => {
      const qs = new URLSearchParams();
      [["t", "#fT"], ["origem", "#fO"], ["banca", "#fB"], ["tipo", "#fTi"], ["status", "#fS"]].forEach(([k, s]) => { const v = $(s).value; if (v) qs.set(k, v); });
      location.hash = "#/questoes" + (qs.toString() ? "?" + qs : "");
    };
    ["#fT", "#fO", "#fB", "#fTi", "#fS"].forEach(s => { $(s).onchange = ir; });
  }

  function htmlQuestao(q, num, total) {
    const t = topico(q.t);
    const texto = q.texto && window.TEXTOS && window.TEXTOS[q.texto];
    return `
      <div class="q-meta">
        <span class="progresso-sessao">Questão ${num} de ${total}</span><span class="spacer"></span>
        ${q.curso ? `<span class="chip real">Lista do curso</span>` : q.simulado ? `<span class="chip simulado">Simulado</span>` : q.semana ? `<span class="chip semana">Atualidade TIC</span>` : q.real ? `<span class="chip real">Prova real</span>` : `<span class="chip">Inédita</span>`}
        ${chipBanca(q.banca)}<span class="chip">${q.tipo === "ce" ? "Certo/Errado" : "Múltipla escolha"}</span>${q.real ? "" : `<span class="chip">dif. ${estrelas(q.dif)}</span>`}
      </div>
      <div class="assunto">${esc(t ? t.nome : q.t)} › ${esc(q.assunto)}</div>
      <div class="muted" style="margin-bottom:.6rem">${q.real ? "Fonte" : "Base"}: ${esc(q.base || "—")}${q.obs ? ` · <b>${esc(q.obs)}</b>` : ""}</div>
      ${texto ? `<details class="texto-apoio" open><summary>Texto de apoio</summary><div style="white-space:pre-line">${texto}</div></details>` : ""}
      <div class="enunciado" style="white-space:pre-line">${q.enunciado}</div>
      <div class="alts" id="alts">
        ${q.alts.map((a, i) => `<button class="alt" data-i="${i}"><span class="letra">${q.tipo === "ce" ? (i ? "E" : "C") : LETRAS[i]}</span><span>${a}</span></button>`).join("")}
      </div>
      <div id="fb"></div>`;
  }

  function corrigirNaTela(q, escolha, onNext, rotuloNext) {
    const certo = escolha === q.correta;
    document.querySelectorAll("#alts .alt").forEach(b => {
      const i = +b.dataset.i;
      b.disabled = true;
      if (i === q.correta) b.classList.add("certa");
      else if (i === escolha) b.classList.add("errada");
      if (q.exp && q.exp[i]) b.insertAdjacentHTML("beforeend", `<span class="exp">${q.exp[i]}</span>`);
    });
    const gab = q.tipo === "ce" ? (q.correta === 0 ? "CERTO" : "ERRADO") : LETRAS[q.correta];
    $("#fb").innerHTML = `
      <div class="resultado ${certo ? "ok" : "bad"}">${certo ? "✓ Você acertou." : `✗ Resposta incorreta. Gabarito${q.simulado ? " (elaborado pelo app — o simulado não tem gabarito oficial)" : q.gabApp ? " (elaborado pelo app — a lista do curso não trazia gabarito)" : q.curso ? " (da lista do curso, conferido)" : q.real ? " oficial" : ""}: ${gab}.`}
        <span style="font-weight:400"> Assunto: <b>${esc(q.assunto)}</b>.${certo ? "" : " A questão foi para a fila de revisão."}</span></div>
      ${q.com ? `<div class="comentario"><b>Comentário:</b> ${q.com}</div>` : ""}
      ${q.fonte ? `<p class="muted" style="margin-top:.6rem">Notícia de origem: <a href="${esc(q.fonte)}" target="_blank" rel="noopener">${esc(q.fonte.replace(/^https?:\/\//, "").split("/")[0])}</a></p>` : ""}
      <div class="row" style="margin-top:1rem"><span class="spacer"></span><button class="btn pri" id="prox">${rotuloNext}</button></div>`;
    $("#prox").onclick = onNext;
    $("#prox").focus();
    return certo;
  }

  function renderQuestao() {
    const f = fila.filtros;
    if (!fila.lista.length) {
      app.innerHTML = `<p class="rotulo">${todas().length.toLocaleString("pt-BR")} questões no banco</p><h1>Resolver <em>questões</em></h1>${barraFiltros(f)}<div class="card vazio">Nenhuma questão com esses filtros.</div>`;
      return ligarFiltros();
    }
    if (fila.i >= fila.lista.length) return resumoFila();
    const q = visao(questao(fila.lista[fila.i]));
    app.innerHTML = `<p class="rotulo">${todas().length.toLocaleString("pt-BR")} questões no banco</p><h1>Resolver <em>questões</em></h1>${barraFiltros(f)}
      <div class="card">${htmlQuestao(q, fila.i + 1, fila.lista.length)}</div>
      <p class="muted"><span id="placar">Sessão: ${fila.acertos}/${fila.respondidas} acertos</span> · <a href="#" id="encerrar">encerrar e ver resumo</a></p>`;
    ligarFiltros();
    $("#encerrar").onclick = e => { e.preventDefault(); resumoFila(); };
    document.querySelectorAll("#alts .alt").forEach(b => b.onclick = () => {
      const ok = corrigirNaTela(q, +b.dataset.i, () => { fila.i++; renderQuestao(); window.scrollTo(0, 0); },
        fila.i + 1 < fila.lista.length ? "Próxima questão →" : "Ver resumo");
      registrar(q, ok);
      fila.respondidas++; if (ok) fila.acertos++;
      $("#placar").textContent = `Sessão: ${fila.acertos}/${fila.respondidas} acertos`;
    });
  }

  function resumoFila() {
    const tx = pct(fila.acertos, fila.respondidas);
    app.innerHTML = `
      <p class="rotulo">Sessão encerrada</p><h1>Resumo da <em>sessão</em></h1>
      <div class="grid g3">
        <div class="card stat"><div class="n">${fila.respondidas}</div><div class="l">respondidas</div></div>
        <div class="card stat"><div class="n">${fila.acertos}</div><div class="l">acertos</div></div>
        <div class="card stat"><div class="n">${tx}%</div><div class="l">aproveitamento</div></div>
      </div>
      <div class="card"><p>${tx >= 80 ? "Excelente. Avance para o próximo tópico da trilha ou faça um simulado." : tx >= 60 ? "Bom caminho. Revise os comentários das questões erradas e refaça a fila de revisão." : "Volte à teoria do tópico (20%) e refaça as questões: o objetivo é entender o porquê de cada alternativa."}</p>
        <div class="row"><button class="btn" id="refazer">Nova rodada</button><a class="btn" href="#/revisao">Fila de revisão (${S.revisao.length})</a><a class="btn pri" href="#/">Painel</a></div></div>`;
    $("#refazer").onclick = () => { fila = null; vQuestoes(); };
  }

  // ---------------------------------------------------------------- REVISÃO
  function vRevisao() {
    const ids = S.revisao.filter(id => questao(id));
    if (!ids.length) {
      app.innerHTML = `<p class="rotulo">Questões que você errou</p><h1>Fila de <em>revisão</em></h1><div class="card vazio">Nenhuma questão pendente. As questões que você errar entram aqui e saem quando você acertá-las.</div>`;
      return;
    }
    let i = 0;
    const lista = embaralhar(ids);
    const render = () => {
      if (i >= lista.length) { app.innerHTML = `<p class="rotulo">Questões que você errou</p><h1>Fila de <em>revisão</em></h1><div class="card vazio">Rodada concluída. Restam ${S.revisao.length} questões na fila.<br><br><a class="btn pri" href="#/revisao">Nova rodada</a></div>`; return; }
      const q = visao(questao(lista[i]));
      app.innerHTML = `<p class="rotulo">Questões que você errou</p><h1>Fila de <em>revisão</em></h1><p class="sub">Acertou, a questão sai da fila.</p><div class="card">${htmlQuestao(q, i + 1, lista.length)}</div>`;
      document.querySelectorAll("#alts .alt").forEach(b => b.onclick = () => {
        const ok = corrigirNaTela(q, +b.dataset.i, () => { i++; render(); window.scrollTo(0, 0); }, "Próxima →");
        registrar(q, ok);
      });
    };
    render();
  }

  // ---------------------------------------------------------------- SIMULADO
  let sim = null;
  function vSimulado() {
    if (sim && !sim.fim) return renderSim();
    app.innerHTML = `
      <p class="rotulo">Sorteio ponderado por peso</p><h1>Simulado <em>cronometrado</em></h1>
      <p class="sub">Questões sorteadas proporcionalmente ao peso de cada tópico nos editais, sem correção imediata, como na prova.</p>
      <div class="card">
        <div class="filtros">
          <label class="campo">Número de questões<select id="sN"><option>20</option><option selected>40</option><option>60</option><option value="999">Todas</option></select></label>
          <label class="campo">Conteúdo<select id="sG"><option value="">Gerais + TI (como na prova)</option><option value="gerais">Só Conhecimentos Gerais</option><option value="ti">Só TI</option></select></label>
          <label class="campo">Origem<select id="sO"><option value="">Todas</option><option value="real">Só provas reais</option><option value="inedita">Só inéditas</option><option value="curso">Listas do curso preparatório</option><option value="semana">Atualidades TIC da semana</option><option value="simulado">Simulado ALEPE</option></select></label>
          <label class="campo">Banca<select id="sB"><option value="">Todas</option>${BANCAS().map(b => `<option>${b}</option>`).join("")}</select></label>
          <label class="campo">Tempo por questão<select id="sT"><option value="2.7">2,7 min (ritmo FCC/ALEPE)</option><option value="3" selected>3 min</option><option value="0">Sem cronômetro</option></select></label>
          <button class="btn pri" id="sGo">Iniciar simulado</button>
        </div>
        <p class="muted">Referência: a prova da ALEPE 2014 teve 100 objetivas + discursivas em 4h30. Para refazer uma prova real inteira, na ordem oficial, use a aba <a href="#/provas">Provas</a>.</p>
      </div>`;
    $("#sGo").onclick = () => {
      const n = +$("#sN").value, banca = $("#sB").value, tq = +$("#sT").value, grupo = $("#sG").value, origem = $("#sO").value;
      let pool = todas().filter(q => (!banca || q.banca === banca) && (!grupo || (topico(q.t) && topico(q.t).grupo === grupo)) &&
        (!origem || origemDe(q) === origem));
      // amostragem ponderada pelo peso do tópico
      const sorteio = [];
      pool = pool.slice();
      while (sorteio.length < Math.min(n, pool.length)) {
        const soma = pool.reduce((s, q) => s + (topico(q.t) ? topico(q.t).peso : 1), 0);
        let r = Math.random() * soma, k = 0;
        for (; k < pool.length; k++) { r -= topico(pool[k].t) ? topico(pool[k].t).peso : 1; if (r <= 0) break; }
        sorteio.push(pool.splice(Math.min(k, pool.length - 1), 1)[0].id);
      }
      sim = { ids: sorteio, resp: {}, i: 0, inicio: Date.now(), limite: tq ? Math.round(tq * 60 * sorteio.length) : 0, fim: false, titulo: "Simulado" };
      perm = new Map();
      renderSim();
    };
  }
  function iniciarProva(provaId) {
    const p = (window.PROVAS_REAIS || []).find(x => x.id === provaId);
    if (!p) return;
    if (sim && sim.timer) clearInterval(sim.timer);
    sim = { ids: p.ids.slice(), resp: {}, i: 0, inicio: Date.now(), limite: Math.round(3 * 60 * p.ids.length), fim: false, titulo: p.nome };
    perm = new Map();
    location.hash = "#/simulado";
  }

  // ---------------------------------------------------------------- PROVAS REAIS
  function vProvas() {
    const ps = window.PROVAS_REAIS || [];
    app.innerHTML = `
      <p class="rotulo">2020–2026 · gabarito oficial</p><h1>Provas <em>reais</em></h1>
      <p class="sub">${ps.length} provas de TI aplicadas por Assembleias, Câmaras, Senado e Câmara dos Deputados (FGV, FCC, VUNESP, FUMARC, IDECAN e IBGP), com <b>gabarito oficial</b> e comentário de cada questão. O simulado preparatório da ALEPE não tem gabarito oficial: o gabarito foi elaborado pelo app. Resolva a prova inteira, na ordem oficial e com cronômetro (3 min por questão). Questões anuladas, que dependem de figura ou de sublinhado perdido na extração não foram incluídas. Conhecimentos básicos comuns a vários cargos do mesmo concurso aparecem só uma vez.</p>
      <div class="card tabela-wrap"><table class="editais"><thead><tr><th>Prova</th><th>Questões</th><th>Seu desempenho</th><th></th></tr></thead><tbody>
      ${ps.map(p => { const resp = p.ids.filter(id => S.resp[id]); const ok = resp.filter(id => S.resp[id].ultima).length; return `<tr>
        <td><b>${esc(p.nome)}</b></td><td>${p.ids.length}</td>
        <td>${resp.length ? `${pct(ok, resp.length)}% de acerto em ${resp.length}` : `<span class="muted">não iniciada</span>`}</td>
        <td><button class="btn sm pri" data-prova="${p.id}">Resolver prova</button></td></tr>`; }).join("")}
      </tbody></table></div>
      <p class="muted">Algumas provas de 2025–2026 não puderam ser incluídas porque os cadernos não estavam disponíveis publicamente: ALEMS 2026 (FCC), ALES 2025 (IBGP) e ALECE 2026 — Desenvolvedor de Software (IDECAN). A ALECE — Análise de Dados usa o gabarito preliminar da banca.</p>`;
    document.querySelectorAll("[data-prova]").forEach(b => b.onclick = () => iniciarProva(b.dataset.prova));
  }
  function renderSim() {
    const q = visao(questao(sim.ids[sim.i]));
    const tempo = () => {
      if (!sim.limite) return "";
      const r = Math.max(0, sim.limite - Math.floor((Date.now() - sim.inicio) / 1000));
      return `${String(Math.floor(r / 60)).padStart(2, "0")}:${String(r % 60).padStart(2, "0")}`;
    };
    app.innerHTML = `
      <div class="row"><h1 style="margin:0">${esc(sim.titulo || "Simulado")}</h1><span class="spacer"></span><b id="simT" class="progresso-sessao">${tempo()}</b></div>
      <p class="muted">${Object.keys(sim.resp).length} de ${sim.ids.length} respondidas</p>
      <div class="card">${htmlQuestao(q, sim.i + 1, sim.ids.length)}
        <div class="row" style="margin-top:1rem">
          <button class="btn" id="ant" ${sim.i ? "" : "disabled"}>← Anterior</button><span class="spacer"></span>
          <button class="btn" id="seg" ${sim.i + 1 < sim.ids.length ? "" : "disabled"}>Próxima →</button>
          <button class="btn pri" id="entregar">Entregar simulado</button>
        </div>
      </div>
      <div class="card"><div class="row" style="gap:.3rem">${sim.ids.map((id, k) => `<button class="btn sm" data-k="${k}" style="min-width:2.4rem;${k === sim.i ? "border-color:var(--brand);" : ""}${sim.resp[id] !== undefined ? "background:var(--brand-soft)" : ""}">${k + 1}</button>`).join("")}</div></div>`;
    if (sim.resp[q.id] !== undefined) document.querySelector(`#alts .alt[data-i="${sim.resp[q.id]}"]`).classList.add("sel");
    document.querySelectorAll("#alts .alt").forEach(b => b.onclick = () => {
      sim.resp[q.id] = +b.dataset.i;
      if (sim.i + 1 < sim.ids.length) sim.i++;
      renderSim();
    });
    document.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { sim.i = +b.dataset.k; renderSim(); });
    $("#ant").onclick = () => { sim.i--; renderSim(); };
    $("#seg").onclick = () => { sim.i++; renderSim(); };
    $("#entregar").onclick = () => {
      const faltam = sim.ids.length - Object.keys(sim.resp).length;
      if (faltam && !confirm(`Ainda há ${faltam} questões sem resposta. Entregar mesmo assim?`)) return;
      entregarSim();
    };
    clearInterval(sim.timer);
    if (sim.limite) sim.timer = setInterval(() => {
      const el = $("#simT"); if (!el) return clearInterval(sim.timer);
      el.textContent = tempo();
      if (Date.now() - sim.inicio >= sim.limite * 1000) { clearInterval(sim.timer); alert("Tempo esgotado. O simulado será entregue."); entregarSim(); }
    }, 1000);
  }
  function entregarSim() {
    clearInterval(sim.timer);
    sim.fim = true;
    const porTop = {};
    let acertos = 0;
    sim.ids.forEach(id => {
      const q = visao(questao(id)), r = sim.resp[id], ok = r === q.correta;
      if (r !== undefined) registrar(q, ok);
      if (ok) acertos++;
      porTop[q.t] = porTop[q.t] || { n: 0, ok: 0 };
      porTop[q.t].n++; if (ok) porTop[q.t].ok++;
    });
    const min = Math.round((Date.now() - sim.inicio) / 60000);
    app.innerHTML = `
      <p class="rotulo">Gabarito comentado</p><h1>Resultado do <em>simulado</em></h1>
      <div class="grid g3">
        <div class="card stat"><div class="n">${acertos}/${sim.ids.length}</div><div class="l">acertos</div></div>
        <div class="card stat"><div class="n">${pct(acertos, sim.ids.length)}%</div><div class="l">aproveitamento</div></div>
        <div class="card stat"><div class="n">${min} min</div><div class="l">tempo total</div></div>
      </div>
      <div class="card"><h2>Desempenho por tópico</h2>
        ${Object.entries(porTop).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([t, v]) => `
          <div class="row" style="padding:.4rem 0;border-top:1px solid var(--line)"><div style="flex:1">${esc(topico(t).nome)}</div>
          <div style="width:160px"><div class="barra"><i style="width:${pct(v.ok, v.n)}%"></i></div></div><b style="width:4.5rem;text-align:right">${v.ok}/${v.n}</b>
          <a class="btn sm" href="#/topico/${t}">Teoria</a></div>`).join("")}
      </div>
      <div class="card"><h2>Gabarito comentado</h2><div id="gab"></div></div>
      <div class="row" style="margin-top:1rem"><button class="btn pri" id="novoSim">Novo simulado</button><a class="btn" href="#/revisao">Revisar erros</a></div>`;
    $("#gab").innerHTML = sim.ids.map((id, k) => {
      const q = visao(questao(id)), r = sim.resp[id], ok = r === q.correta;
      const L = i => (q.tipo === "ce" ? (i ? "E" : "C") : LETRAS[i]);
      return `<details style="padding:.5rem 0;border-top:1px solid var(--line)"><summary>${ok ? "✓" : "✗"} Questão ${k + 1} — ${esc(q.assunto)} <span class="muted">(sua: ${r === undefined ? "—" : L(r)} · gabarito: ${L(q.correta)})</span></summary>
        <div class="enunciado" style="margin-top:.6rem">${q.enunciado}</div>
        ${q.alts.map((a, i) => `<p style="margin:.3rem 0"><b>${L(i)})</b> ${a}${q.exp && q.exp[i] ? `<br><span class="muted">${q.exp[i]}</span>` : ""}</p>`).join("")}
        ${q.com ? `<div class="comentario"><b>Comentário:</b> ${q.com}</div>` : ""}</details>`;
    }).join("");
    $("#novoSim").onclick = () => { sim = null; vSimulado(); };
  }

  // ---------------------------------------------------------------- DISCURSIVAS
  function vDiscursivas() {
    app.innerHTML = `
      <p class="rotulo">Espelho da banca · correção opcional por IA</p><h1>Treino de <em>discursivas</em></h1>
      <p class="sub">Estudos de caso no modelo da FCC (ALEPE 2014: uma questão prática, nota 0–100, mínimo 50) e questões discursivas no modelo da FGV. Cada uma tem espelho de correção, padrão de resposta e critérios da banca.</p>
      ${[["Discursivas reais (FGV · ALEGO 2026 e IDECAN · ALECE 2026)", window.DISCURSIVAS.filter(d => d.real)], ["Discursivas inéditas (estudos de caso)", window.DISCURSIVAS.filter(d => !d.real)]].map(([titulo, lista]) => `
      <h2 style="margin-top:1.25rem">${titulo}</h2>
      <div class="grid g2">
        ${lista.map(d => { const feito = S.disc[d.id]; return `
          <div class="card">
            <div class="q-meta">${d.real ? `<span class="chip real">Prova real</span>` : ""}${chipBanca(d.banca)}<span class="chip">${esc(topico(d.t).nome)}</span>${feito && feito.nota != null ? `<span class="chip" style="background:var(--ok-soft);color:var(--ok)">última nota ${feito.nota}</span>` : ""}</div>
            <h3>${esc(d.titulo)}</h3>
            <p class="muted">${esc(d.fonte || d.formato)} · ${esc(d.linhas)}</p>
            <a class="btn pri sm" href="#/discursiva/${d.id}">${feito ? "Continuar" : "Responder"}</a>
          </div>`; }).join("")}
      </div>`).join("")}`;
  }

  function avaliarLocal(d, texto) {
    const n = norm(texto);
    const palavras = (texto.match(/\S+/g) || []).length;
    const paragrafos = texto.split(/\n\s*\n|\n/).filter(p => p.trim().length > 40).length;
    const itens = d.rubrica.map(r => {
      if (!r.grupos.length) {
        // item de expressão/organização: estimativa estrutural — o candidato ajusta pela autoavaliação
        let f = 0;
        if (palavras >= 150) f += 0.4; else if (palavras >= 80) f += 0.2;
        if (paragrafos >= 3) f += 0.4; else if (paragrafos >= 2) f += 0.2;
        if (/[a-c]\)/i.test(texto)) f += 0.2;
        return { r, pontos: Math.round(r.peso * Math.min(1, f)), achados: [], faltas: [], estrutural: true };
      }
      const achados = [], faltas = [];
      r.grupos.forEach(g => (g.some(term => n.includes(norm(term))) ? achados : faltas).push(g[0]));
      const frac = Math.min(1, achados.length / Math.max(1, Math.ceil(r.grupos.length * 0.7)));
      // citar o conceito não basta: a banca exige desenvolvimento. Respostas curtas têm o teto reduzido
      // (≈ 200 palavras correspondem a 20–30 linhas manuscritas).
      const desenvolvimento = 0.4 + 0.6 * Math.min(1, palavras / 200);
      return { r, pontos: Math.round(r.peso * frac * desenvolvimento), achados, faltas };
    });
    return { itens, total: itens.reduce((s, x) => s + x.pontos, 0), palavras, paragrafos, curta: palavras < 200 };
  }

  function vDiscursiva(id) {
    const d = window.DISCURSIVAS.find(x => x.id === id);
    if (!d) return vNaoEncontrado();
    const salvo = S.disc[id] || {};
    const crit = window.CRITERIOS_BANCA[d.banca];
    app.innerHTML = `
      <p><a href="#/discursivas">← Discursivas</a></p>
      <div class="q-meta">${chipBanca(d.banca)}<span class="chip">${esc(d.formato)}</span><span class="chip">${esc(d.linhas)}</span></div>
      <p class="rotulo">Discursiva</p><h1>${esc(d.titulo)}</h1>
      <div class="card enunciado">${d.enunciado}</div>
      <div class="card">
        <details><summary>Como a banca corrige — ${esc(crit.nome)}</summary>
          <p class="muted">${esc(crit.escala)}</p>
          <ul>${crit.blocos.map(b => `<li><b>${esc(b.nome)} (${b.peso}%)</b> — ${esc(b.desc)}</li>`).join("")}</ul>
          <p class="muted">${esc(crit.zero)}</p>
        </details>
      </div>
      <div class="card">
        <label class="campo" for="txt">Sua resposta (escreva como na folha definitiva: um parágrafo por quesito)</label>
        <textarea id="txt" placeholder="a) ...&#10;&#10;b) ...&#10;&#10;c) ...">${esc(salvo.texto || "")}</textarea>
        <div class="row" style="margin-top:.6rem">
          <span class="contador" id="cont"></span><span class="spacer"></span>
          <button class="btn" id="verPadrao">Ver padrão de resposta</button>
          <button class="btn pri" id="corrigir">Corrigir pelo espelho</button>
          <button class="btn" id="corrigirIA" title="Requer chave da API Anthropic em Configurações">Corrigir com IA</button>
        </div>
      </div>
      <div id="saida"></div>`;
    const txt = $("#txt");
    const contar = () => {
      const w = (txt.value.match(/\S+/g) || []).length;
      const linhas = Math.ceil(txt.value.length / 75); // ~75 caracteres por linha manuscrita
      $("#cont").textContent = `${w} palavras · ≈ ${linhas} linhas manuscritas`;
      S.disc[id] = Object.assign(S.disc[id] || {}, { texto: txt.value });
      salvar();
    };
    txt.oninput = contar; contar();
    $("#verPadrao").onclick = () => mostrarPadrao(d);
    $("#corrigir").onclick = () => {
      if ((txt.value.match(/\S+/g) || []).length < 30) { alert("Escreva sua resposta antes de corrigir (mínimo de 30 palavras)."); return; }
      mostrarCorrecao(d, txt.value);
    };
    $("#corrigirIA").onclick = () => corrigirComIA(d, txt.value);
  }

  function mostrarPadrao(d) {
    $("#saida").innerHTML = `
      <div class="card"><h2>Padrão de resposta (forma mais assertiva para a banca)</h2><div class="padrao">${d.padrao}</div>
        <h3 style="margin-top:1rem">Dicas de banca</h3><ul>${d.dicas.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
    $("#saida").scrollIntoView({ behavior: "smooth" });
  }

  function mostrarCorrecao(d, texto) {
    const av = avaliarLocal(d, texto);
    const minimo = d.banca === "FCC" ? 50 : 50;
    $("#saida").innerHTML = `
      <div class="card">
        <div class="row"><div><div class="muted">Nota estimada pelo espelho</div><div class="nota-grande" id="notaFinal">${av.total}</div></div>
          <span class="spacer"></span>
          <div class="muted" style="max-width:420px">A estimativa verifica se os conceitos esperados em cada quesito aparecem no seu texto. Confira com o padrão de resposta e ajuste a autoavaliação: a banca pontua conceitos <b>corretamente aplicados</b>, não apenas citados.</div></div>
        <p id="situacao"></p>
        ${av.curta ? `<p class="aviso" style="padding:.6rem 1rem">Resposta curta (${av.palavras} palavras): a pontuação foi limitada porque a banca exige desenvolvimento e aplicação ao caso, não apenas a citação dos conceitos. Mire em 20–30 linhas.</p>` : ""}
        <table class="rubrica"><thead><tr><th>Quesito do espelho</th><th>Conceitos</th><th style="width:150px">Pontos</th></tr></thead><tbody>
        ${av.itens.map((x, k) => `<tr>
          <td><b>${esc(x.r.item)}</b><div class="muted">${esc(x.r.desc)}</div></td>
          <td>${x.estrutural ? `<span class="muted">${av.palavras} palavras, ${av.paragrafos} parágrafos — avalie você mesmo</span>` :
            x.achados.map(a => `<span class="kw on">✓ ${esc(a)}</span>`).join("") + x.faltas.map(a => `<span class="kw off">✗ ${esc(a)}</span>`).join("")}</td>
          <td><input type="number" min="0" max="${x.r.peso}" value="${x.pontos}" data-k="${k}" class="ajuste" style="width:70px"> / ${x.r.peso}</td></tr>`).join("")}
        </tbody></table>
      </div>`;
    const recalcular = () => {
      let t = 0;
      document.querySelectorAll(".ajuste").forEach(i => { t += Math.max(0, Math.min(+i.max, +i.value || 0)); });
      $("#notaFinal").textContent = t;
      $("#situacao").innerHTML = t >= minimo ? `<span class="resultado ok" style="display:inline-block">Acima do mínimo (${minimo}/100) exigido pela banca.</span>` :
        `<span class="resultado bad" style="display:inline-block">Abaixo do mínimo (${minimo}/100). Reescreva cobrindo os conceitos marcados com ✗.</span>`;
      S.disc[d.id] = Object.assign(S.disc[d.id] || {}, { nota: t, data: Date.now() });
      salvar();
    };
    document.querySelectorAll(".ajuste").forEach(i => { i.oninput = recalcular; });
    recalcular();
    $("#saida").insertAdjacentHTML("beforeend", `<div class="card"><h2>Padrão de resposta</h2><div class="padrao">${d.padrao}</div>
      <h3 style="margin-top:1rem">Dicas de banca</h3><ul>${d.dicas.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`);
    $("#saida").scrollIntoView({ behavior: "smooth" });
  }

  // Correção opcional por IA (Claude). A chave fica apenas no navegador do usuário.
  async function corrigirComIA(d, texto) {
    if (!S.cfg.apiKey) { alert("Informe sua chave da API Anthropic em Configurações (⚙) para usar a correção por IA."); location.hash = "#/config"; return; }
    if ((texto.match(/\S+/g) || []).length < 30) { alert("Escreva sua resposta antes de corrigir (mínimo de 30 palavras)."); return; }
    const crit = window.CRITERIOS_BANCA[d.banca];
    const div = document.createElement("div");
    div.textContent = d.enunciado.replace(/<[^>]+>/g, " ");
    const enunciadoTxt = div.textContent;
    const padraoTxt = d.padrao.replace(/<[^>]+>/g, " ");
    $("#saida").innerHTML = `<div class="card"><b>Corrigindo com IA…</b> <span class="muted">isso pode levar até um minuto.</span></div>`;
    const schema = {
      type: "object", additionalProperties: false,
      required: ["nota_total", "itens", "expressao", "pontos_fortes", "melhorias", "resposta_modelo"],
      properties: {
        nota_total: { type: "integer", description: "Nota de 0 a 100" },
        itens: { type: "array", items: { type: "object", additionalProperties: false, required: ["quesito", "pontos", "maximo", "comentario"],
          properties: { quesito: { type: "string" }, pontos: { type: "integer" }, maximo: { type: "integer" }, comentario: { type: "string" } } } },
        expressao: { type: "object", additionalProperties: false, required: ["comentario", "erros"],
          properties: { comentario: { type: "string" }, erros: { type: "array", items: { type: "string" } } } },
        pontos_fortes: { type: "array", items: { type: "string" } },
        melhorias: { type: "array", items: { type: "string" } },
        resposta_modelo: { type: "string", description: "Reescrita da resposta do candidato no padrão mais assertivo para a banca, aproveitando o que ele escreveu" }
      }
    };
    const sistema = `Você é examinador de provas discursivas de concursos de Analista Legislativo de TI, com experiência nas bancas FCC e FGV. Corrija com o rigor de um examinador real: pontue conceitos tecnicamente corretos e aplicados ao caso concreto; não pontue termos citados sem explicação ou aplicados de forma errada; desconte imprecisões técnicas. Responda em português do Brasil.`;
    const prompt = `CRITÉRIOS DA BANCA (${crit.nome}): ${crit.escala}. ${crit.blocos.map(b => `${b.nome} (${b.peso}%): ${b.desc}`).join(" | ")}. ${crit.zero}

ENUNCIADO:
${enunciadoTxt}

ESPELHO DE CORREÇÃO (quesito — pontos máximos — o que se espera):
${d.rubrica.map(r => `- ${r.item} — ${r.peso} pts — ${r.desc}`).join("\n")}

PADRÃO DE RESPOSTA DE REFERÊNCIA:
${padraoTxt}

RESPOSTA DO CANDIDATO:
"""
${texto}
"""

Atribua pontos a cada quesito do espelho (a soma dos itens é a nota_total, de 0 a 100), aponte erros de expressão escrita, liste pontos fortes e melhorias objetivas, e escreva a resposta_modelo: a versão mais assertiva desta resposta para a banca ${d.banca}, dentro do limite de ${d.linhas}.`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": S.cfg.apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-beta": "server-side-fallback-2026-07-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify({
          model: MODELO_IA,
          max_tokens: 16000,
          fallbacks: "default",
          output_config: { effort: "high", format: { type: "json_schema", schema } },
          system: sistema,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error((data.error && data.error.message) || `HTTP ${res.status}`);
      if (data.stop_reason === "refusal") throw new Error("A IA recusou a solicitação. Tente a correção pelo espelho.");
      if (data.stop_reason === "max_tokens") throw new Error("A resposta da IA foi interrompida por limite de tamanho. Tente novamente.");
      const bloco = (data.content || []).find(b => b.type === "text");
      if (!bloco) throw new Error("Resposta da IA sem conteúdo de texto.");
      const r = JSON.parse(bloco.text);
      S.disc[d.id] = Object.assign(S.disc[d.id] || {}, { nota: r.nota_total, data: Date.now(), ia: r });
      salvar();
      $("#saida").innerHTML = `
        <div class="card">
          <div class="row"><div><div class="muted">Nota atribuída pela IA (${esc(d.banca)})</div><div class="nota-grande">${r.nota_total}</div></div><span class="spacer"></span>
          <span class="resultado ${r.nota_total >= 50 ? "ok" : "bad"}">${r.nota_total >= 50 ? "Acima" : "Abaixo"} do mínimo de 50/100</span></div>
          <table class="rubrica"><thead><tr><th>Quesito</th><th>Comentário do examinador</th><th>Pontos</th></tr></thead><tbody>
          ${r.itens.map(x => `<tr><td><b>${esc(x.quesito)}</b></td><td>${esc(x.comentario)}</td><td>${x.pontos}/${x.maximo}</td></tr>`).join("")}</tbody></table>
          <h3 style="margin-top:1rem">Expressão escrita</h3><p>${esc(r.expressao.comentario)}</p>
          ${r.expressao.erros.length ? `<ul>${r.expressao.erros.map(e => `<li>${esc(e)}</li>`).join("")}</ul>` : ""}
          <div class="grid g2"><div><h3>Pontos fortes</h3><ul>${r.pontos_fortes.map(e => `<li>${esc(e)}</li>`).join("")}</ul></div>
          <div><h3>O que melhorar</h3><ul>${r.melhorias.map(e => `<li>${esc(e)}</li>`).join("")}</ul></div></div>
        </div>
        <div class="card"><h2>Sua resposta reescrita no padrão da banca</h2><div class="padrao" style="white-space:pre-wrap">${esc(r.resposta_modelo)}</div></div>
        <div class="card"><h2>Padrão de resposta de referência</h2><div class="padrao">${d.padrao}</div></div>`;
    } catch (e) {
      $("#saida").innerHTML = `<div class="card"><div class="resultado bad">Não foi possível corrigir com IA: ${esc(e.message)}</div>
        <p class="muted">Verifique a chave em Configurações e sua conexão. A correção pelo espelho continua disponível.</p></div>`;
    }
  }


  // ---------------------------------------------------------------- MATERIAL DO CURSO
  const MATERIAL = window.MATERIAL_CURSO || [];
  const materia = id => MATERIAL.find(m => m.id === id);
  function vMaterial(id) {
    const qsCurso = t => todas().filter(q => q.curso && (!t || q.t === t)).length;
    if (!id) {
      app.innerHTML = `
        <p class="rotulo">Curso preparatório ALEPE</p><h1>Material <em>do curso</em></h1>
        <p class="sub">Notas de estudo organizadas pela sequência de aulas do curso preparatório para a ALEPE, escritas pelo app a partir da lei e da doutrina, e ${qsCurso().toLocaleString("pt-BR")} questões de provas públicas usadas nas listas do curso, com gabarito e comentário. As apostilas originais são material licenciado e não foram reproduzidas.</p>
        <div class="card" style="padding:0">
          ${MATERIAL.map((m, i) => `
            <div class="trilha-item" style="${i ? "border-top:1px solid var(--line)" : ""}">
              <div class="pos">${String(i + 1).padStart(2, "0")}</div>
              <div><h3>${esc(m.titulo)}</h3><div class="muted">${esc(m.resumo)}</div><div class="muted">${m.aulas.length} aulas · ${qsCurso(m.id)} questões das listas</div></div>
              <div class="acao row"><a class="btn sm" href="#/material/${m.id}">Estudar</a>${qsCurso(m.id) ? `<a class="btn sm pri" href="#/questoes?t=${m.id}&origem=curso">Questões</a>` : ""}</div>
            </div>`).join("")}
        </div>`;
      return;
    }
    const m = materia(id);
    if (!m) return vNaoEncontrado();
    const n = qsCurso(id);
    app.innerHTML = `
      <p><a href="#/material">← Material do curso</a></p>
      <p class="rotulo">Curso preparatório ALEPE · ${m.aulas.length} aulas</p><h1>${esc(m.titulo)}</h1>
      <p class="sub">${esc(m.resumo)}</p>
      ${m.aulas.map((a, i) => `
        <details class="card teoria"${i === 0 ? " open" : ""}>
          <summary><b>Aula ${i + 1} · ${esc(a.titulo)}</b></summary>
          ${a.html}
        </details>`).join("")}
      <div class="card"><div class="row">
        ${topico(id) ? `<a class="btn" href="#/topico/${id}">Teoria enxuta do tópico</a>` : ""}
        <span class="spacer"></span>
        ${n ? `<a class="btn pri" href="#/questoes?t=${id}&origem=curso">Resolver ${n} questões das listas →</a>` : `<a class="btn pri" href="#/questoes?t=${id}">Resolver questões do tema →</a>`}
      </div></div>`;
  }

  // ---------------------------------------------------------------- EDITAIS
  // ---------------------------------------------------------------- ATUALIDADES DA SEMANA
  function vSemana() {
    const lotes = (window.SEMANAS || []).slice().sort((a, b) => b.id.localeCompare(a.id));
    const qsDe = id => todas().filter(q => q.semana === id);
    app.innerHTML = `
      <p class="rotulo">TIC cobrável em Assembleia Legislativa</p><h1>Atualidades <em>da semana</em></h1>
      <p class="sub">Questões inéditas sobre o que aconteceu em tecnologia na semana e pode ser cobrado em concurso de Assembleia Legislativa: LGPD/ANPD, governo digital, segurança, regulação de IA e plataformas, processo legislativo. Cada questão cita a notícia de origem.</p>
      ${lotes.map(l => { const qs = qsDe(l.id); const resp = qs.filter(q => S.resp[q.id]); const ok = resp.filter(q => S.resp[q.id].ultima).length; return `
        <div class="card">
          <div class="row"><h2 style="margin:0">${esc(l.periodo)}</h2><span class="spacer"></span><span class="chip semana">${qs.length} questões</span></div>
          <p>${esc(l.titulo)}</p>
          <p class="muted">${resp.length ? `Seu desempenho: ${pct(ok, resp.length)}% em ${resp.length} respondidas.` : "Ainda não iniciado."}</p>
          <details><summary>Fontes (${l.fontes.length})</summary><ul>${l.fontes.map(f => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.titulo)}</a></li>`).join("")}</ul></details>
          <div class="row" style="margin-top:.8rem"><span class="spacer"></span><a class="btn pri" href="#/questoes?origem=semana">Resolver as questões da semana</a></div>
        </div>`; }).join("") || `<p class="muted">Nenhum lote publicado ainda.</p>`}`;
  }

  function vEditais() {
    // Contagem de incidência por tópico para o gráfico textual
    app.innerHTML = `
      <p class="rotulo">Base do conteúdo do app</p><h1>Editais <em>analisados</em></h1>
      <p class="sub">Editais de Assembleias Legislativas com cargos de TI. Os PDFs foram baixados para a pasta <code>editais/</code> do projeto.</p>
      <div class="aviso" style="margin-bottom:1rem"><b>ALEPE hoje</b><ul>${window.SITUACAO_ALEPE.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>
      <div class="card tabela-wrap">
        <table class="editais"><thead><tr><th>Órgão</th><th>Banca</th><th>Cargos de TI</th><th>Requisito</th><th>Provas</th></tr></thead><tbody>
        ${window.EDITAIS.map(e => `<tr>
          <td><b>${esc(e.orgao)}</b><br><span class="muted">${e.ano}${e.fonte === "noticia" ? " · via notícias" : ""}</span></td>
          <td>${chipBanca(e.banca)}</td>
          <td>${esc(e.cargos)}<details style="margin-top:.3rem"><summary class="muted" style="font-weight:500">conteúdo</summary><p class="muted">${esc(e.destaque)}</p></details></td>
          <td>${esc(e.requisito)}</td>
          <td>${esc(e.provas)}</td></tr>`).join("")}
        </tbody></table>
      </div>
      <div class="card"><h2>Incidência dos tópicos de TI</h2>
        ${TOP.filter(t => t.grupo === "ti").map(t => `<div class="row" style="padding:.3rem 0"><div style="flex:1;min-width:220px">${esc(t.nome)}</div>
          <div style="width:220px"><div class="barra peso"><i style="width:${pct(t.incidencia, 7)}%"></i></div></div><b style="width:3rem;text-align:right">${t.incidencia}/7</b></div>`).join("")}
      </div>
      <div class="card"><h2>Provas reais incorporadas (2025–2026)</h2>
        <p class="muted">Cadernos e gabaritos oficiais baixados para a pasta <code>provas/</code> do projeto; questões extraídas e comentadas.</p>
        <ul>${(window.PROVAS_REAIS || []).map(p => `<li>${esc(p.nome)} — ${p.ids.length} questões</li>`).join("")}</ul>
        <a class="btn pri sm" href="#/provas">Resolver provas reais</a>
      </div>`;
  }

  // ---------------------------------------------------------------- CONFIG
  function vConfig() {
    app.innerHTML = `
      <p class="rotulo">Progresso, tema e correção por IA</p><h1><em>Configurações</em></h1>
      <div class="card">
        <h2>Correção de discursivas por IA (opcional)</h2>
        <p class="muted">Usa a API da Anthropic (modelo ${MODELO_IA}) diretamente do seu navegador, com a sua chave. A chave fica salva só neste navegador. Cada correção é cobrada na sua conta da API.</p>
        <div class="row"><input type="password" id="key" placeholder="sk-ant-..." value="${esc(S.cfg.apiKey || "")}" style="flex:1;min-width:240px">
          <button class="btn pri" id="salvarKey">Salvar</button><button class="btn" id="limparKey">Remover</button></div>
      </div>
      <div class="card">
        <h2>Tema</h2>
        <div class="row"><select id="tema"><option value="auto">Automático</option><option value="light">Claro</option><option value="dark">Escuro</option></select></div>
      </div>
      <div class="card">
        <h2>Importar questões de provas anteriores</h2>
        <p class="muted">Cole um JSON com uma lista de questões no mesmo formato do banco (campos: id, t, assunto, banca, tipo "me" ou "ce", dif, enunciado, alts, correta, exp). Use para incluir questões reais das provas legislativas que você coletar.</p>
        <textarea id="imp" style="min-height:140px" placeholder='[{"id":"x01","t":"bd","assunto":"...","banca":"FCC","tipo":"me","dif":2,"base":"FCC 2014 AL-PE","enunciado":"...","alts":["...","...","...","...","..."],"correta":0,"exp":["...","...","...","...","..."]}]'></textarea>
        <div class="row" style="margin-top:.5rem"><button class="btn pri" id="btnImp">Importar</button><span class="muted">${(S.extras || []).length} questões importadas</span>
          ${(S.extras || []).length ? `<button class="btn sm" id="limparImp">Remover importadas</button>` : ""}</div>
      </div>
      <div class="card">
        <h2>Backup do progresso</h2>
        <div class="row"><button class="btn" id="exp">Exportar progresso (.json)</button>
          <label class="btn">Restaurar backup<input type="file" id="restaurar" accept=".json" hidden></label>
          <span class="spacer"></span><button class="btn" id="zerar" style="color:var(--bad)">Apagar todo o progresso</button></div>
      </div>`;
    $("#tema").value = S.cfg.tema || "auto";
    $("#tema").onchange = e => { S.cfg.tema = e.target.value; salvar(); aplicarTema(); };
    $("#salvarKey").onclick = () => { S.cfg.apiKey = $("#key").value.trim(); salvar(); alert("Chave salva neste navegador."); };
    $("#limparKey").onclick = () => { S.cfg.apiKey = ""; salvar(); vConfig(); };
    $("#btnImp").onclick = () => {
      try {
        const arr = JSON.parse($("#imp").value);
        if (!Array.isArray(arr)) throw new Error("O JSON deve ser uma lista [ ... ].");
        const ids = new Set(todas().map(q => q.id));
        let ok = 0;
        arr.forEach(q => {
          const valido = q && q.id && !ids.has(q.id) && topico(q.t) && Array.isArray(q.alts) && q.alts.length >= 2 &&
            Number.isInteger(q.correta) && q.correta >= 0 && q.correta < q.alts.length && q.enunciado;
          if (!valido) return;
          S.extras.push(Object.assign({ assunto: "Importada", banca: "FCC", tipo: q.alts.length === 2 ? "ce" : "me", dif: 2, exp: [] }, q));
          ids.add(q.id); ok++;
        });
        salvar(); fila = null;
        alert(`${ok} questões importadas (${arr.length - ok} ignoradas por formato inválido, tópico inexistente ou id repetido).`);
        vConfig();
      } catch (e) { alert("JSON inválido: " + e.message); }
    };
    const li = $("#limparImp"); if (li) li.onclick = () => { if (confirm("Remover todas as questões importadas?")) { S.extras = []; salvar(); fila = null; vConfig(); } };
    $("#exp").onclick = () => {
      const copia = Object.assign({}, S, { cfg: Object.assign({}, S.cfg, { apiKey: "" }) });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(copia, null, 2)], { type: "application/json" }));
      a.download = `aprova-alepe-progresso-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
    };
    $("#restaurar").onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(t => { const o = JSON.parse(t); const key = S.cfg.apiKey; S = Object.assign(estadoVazio(), o); S.cfg.apiKey = key; salvar(); fila = null; alert("Progresso restaurado."); vPainel(); location.hash = "#/"; })
        .catch(() => alert("Arquivo inválido."));
    };
    $("#zerar").onclick = () => { if (confirm("Apagar todo o progresso? Esta ação não pode ser desfeita.")) { const key = S.cfg.apiKey; S = estadoVazio(); S.cfg.apiKey = key; salvar(); fila = null; location.hash = "#/"; } };
  }

  function vNaoEncontrado() { app.innerHTML = `<div class="card vazio">Página não encontrada. <a href="#/">Voltar ao painel</a></div>`; }

  // ---------------------------------------------------------------- roteamento
  function aplicarTema() {
    const t = S.cfg.tema;
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
    else document.documentElement.removeAttribute("data-theme");
  }
  function rotear() {
    const h = location.hash.replace(/^#/, "") || "/";
    const [caminho] = h.split("?");
    const partes = caminho.split("/").filter(Boolean);
    const r = partes[0] || "painel";
    document.querySelectorAll("[data-r]").forEach(a => a.classList.toggle("ativo", a.dataset.r === r || (r === "topico" && a.dataset.r === "trilha") || (r === "discursiva" && a.dataset.r === "discursivas")));
    $("#nav").classList.remove("aberto");
    $("#menuBtn").setAttribute("aria-expanded", "false");
    if (r !== "simulado" && sim && sim.timer) clearInterval(sim.timer);
    const rotas = {
      painel: vPainel, trilha: vTrilha, questoes: vQuestoes, simulado: vSimulado, revisao: vRevisao,
      discursivas: vDiscursivas, editais: vEditais, config: vConfig, provas: vProvas, semana: vSemana,
      material: () => vMaterial(partes[1]),
      topico: () => vTopico(partes[1]), discursiva: () => vDiscursiva(partes[1])
    };
    (rotas[r] || vNaoEncontrado)();
    window.scrollTo(0, 0);
  }
  $("#menuBtn").onclick = () => {
    const n = $("#nav"); n.classList.toggle("aberto");
    $("#menuBtn").setAttribute("aria-expanded", String(n.classList.contains("aberto")));
  };
  window.addEventListener("hashchange", rotear);
  aplicarTema();
  atualizarBadge();
  rotear();
})();
