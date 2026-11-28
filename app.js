/**
 * IFC Quest — Interactive Study Game & Official Exam Simulator (app.js)
 * Modes:
 *  1) Modo Aleatório (with immediate rich correction + visuals)
 *  2) Modo por Conteúdo / Por Prova (Edital 2027 topics + mastery tracking)
 *  3) Modo Simulado Oficial (28 questions: 7 per area, countdown timer, NO immediate correction, full final report)
 */
(function () {
  "use strict";

  const STORAGE_KEY = "ifc_quest_progress_v1";
  const THEME_KEY = "ifc_quest_theme";
  const AREAS = ["Linguagens", "Matemática", "Ciências Humanas", "Ciências da Natureza"];
  const AREA_META = {
    "Linguagens":           { cls: "ling", color: "#1565c0", icon: "📘" },
    "Matemática":           { cls: "mat",  color: "#2e7d32", icon: "📗" },
    "Ciências Humanas":     { cls: "hum",  color: "#c62828", icon: "📕" },
    "Ciências da Natureza": { cls: "nat",  color: "#00838f", icon: "🧪" },
  };
  const LEVELS = [
    { min: 0,    name: "Calouro" },
    { min: 150,  name: "Estudante EMI" },
    { min: 450,  name: "Técnico Jr." },
    { min: 900,  name: "Federal Pleno" },
    { min: 1600, name: "Medalhista IFC" },
    { min: 2600, name: "Mestre do Edital" },
  ];

  const ALL_QUESTIONS = Array.isArray(window.IFC_QUESTIONS) ? window.IFC_QUESTIONS : [];
  const STUDY_GUIDE = Array.isArray(window.IFC_STUDY_GUIDE) ? window.IFC_STUDY_GUIDE : [];
  const { renderVisual, esc, formatRichText, formatInline } = window.IFCVisuals;

  // ==================== PERSISTENT STATE ====================
  let store = loadStore();

  function defaultStore() {
    return {
      xp: 0,
      streak: 0,
      bestStreak: 0,
      answered: {}, // { [qId]: { chosen, correct: bool, attempts: n } }
      simulados: [], // [{ date, score, total, pct, durationSec, areaStats }]
      reviewedTopics: {}, // { [topicCode]: true }
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      return Object.assign(defaultStore(), JSON.parse(raw));
    } catch {
      return defaultStore();
    }
  }

  function saveStore() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch {}
  }

  // ==================== SESSION STATE ====================
  let currentView = "home";
  let activeTopicTab = "Linguagens";
  let activeStudyArea = "ALL";
  let activeStudySearch = "";
  let activeStudyCode = null;

  // Practice mode state
  let practice = {
    title: "",
    queue: [],
    idx: 0,
    selected: null,
    submitted: false,
    hits: 0,
    misses: 0,
  };

  // Simulado mode state
  let sim = {
    questions: [], // 28 questions (7 per area)
    idx: 0,
    answers: {},   // { [0..27]: 'A'..'E' }
    flagged: {},   // { [0..27]: true }
    totalSec: 180 * 60,
    remainingSec: 180 * 60,
    timerId: null,
    finished: false,
    reviewFilter: "ALL",
    reviewIdx: 0,
  };

  // ==================== HELPERS ====================
  const $ = (id) => document.getElementById(id);

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return [h, m, r].map(n => String(n).padStart(2, "0")).join(":");
  }

  function getLevel(xp) {
    let lvl = LEVELS[0].name;
    for (const l of LEVELS) {
      if (xp >= l.min) lvl = l.name;
    }
    return lvl;
  }

  function showView(name) {
    currentView = name;
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const el = $(`view-${name}`);
    if (el) el.classList.add("active");
    // Show mobile bottom dock only on Home, Topics & Study views
    const dock = $("mobile-dock");
    if (dock) {
      const showDock = (name === "home" || name === "topics" || name === "study");
      dock.classList.toggle("visible-dock", showDock);
      document.body.classList.toggle("has-mobile-dock", showDock);
      dock.querySelectorAll(".dock-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.dock === name);
      });
    }
    closeSimDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
    updateHUD();
  }

  function openSimDrawer() {
    $("sim-sidebar")?.classList.add("mobile-open");
    $("sim-drawer-backdrop")?.classList.remove("hidden");
  }

  function closeSimDrawer() {
    $("sim-sidebar")?.classList.remove("mobile-open");
    $("sim-drawer-backdrop")?.classList.add("hidden");
  }

  function openConfirm(title, msg, onConfirm) {
    $("confirm-title").textContent = title;
    $("confirm-msg").textContent = msg;
    $("confirm-modal").classList.remove("hidden");
    const okBtn = $("confirm-ok");
    const cancelBtn = $("confirm-cancel");
    const bg = $("confirm-modal-bg");
    const cleanup = () => $("confirm-modal").classList.add("hidden");
    okBtn.onclick = () => { cleanup(); onConfirm(); };
    cancelBtn.onclick = cleanup;
    bg.onclick = cleanup;
  }

  function openImageZoom(src) {
    $("img-modal-src").src = src;
    $("img-modal").classList.remove("hidden");
  }

  // ==================== HUD & HOME DASHBOARD ====================
  function updateHUD() {
    $("hud-streak").textContent = store.streak;
    $("hud-xp").textContent = `${store.xp} XP`;
    $("hud-level").textContent = getLevel(store.xp);
  }

  function renderHome() {
    updateHUD();
    $("stat-total-q").textContent = ALL_QUESTIONS.length;
    const ansEntries = Object.values(store.answered);
    const ansCount = ansEntries.length;
    const hitCount = ansEntries.filter(a => a.correct).length;
    $("stat-answered").textContent = ansCount;
    $("stat-accuracy").textContent = ansCount ? `${Math.round((hitCount / ansCount) * 100)}%` : "0%";
    $("stat-sims").textContent = store.simulados.length;
    const revPill = $("home-reviewed-pill");
    if (revPill) {
      const revCnt = Object.keys(store.reviewedTopics || {}).filter(k => store.reviewedTopics[k]).length;
      revPill.textContent = `${revCnt} / ${STUDY_GUIDE.length} revisados`;
    }

    // Area counts on Topic Mode card
    const shortNames = {
      "Linguagens": "Linguagens",
      "Matemática": "Matemática",
      "Ciências Humanas": "Humanas",
      "Ciências da Natureza": "Natureza",
    };
    const pillsWrap = $("home-area-counts");
    pillsWrap.innerHTML = AREAS.map(ar => {
      const cnt = ALL_QUESTIONS.filter(q => q.area === ar).length;
      const meta = AREA_META[ar];
      const short = shortNames[ar] || ar;
      return `<span class="mini-pill p-${meta.cls}">${short}: ${cnt}</span>`;
    }).join("");

    // Area performance bars
    const areaChart = $("home-area-chart");
    areaChart.innerHTML = AREAS.map(ar => {
      const qs = ALL_QUESTIONS.filter(q => q.area === ar);
      let done = 0, right = 0;
      for (const q of qs) {
        const rec = store.answered[q.id];
        if (rec) { done++; if (rec.correct) right++; }
      }
      const pct = done ? Math.round((right / done) * 100) : 0;
      const meta = AREA_META[ar];
      return `
        <div class="area-bar-row">
          <div class="area-bar-top">
            <span>${meta.icon} ${ar}</span>
            <span>${done ? `${pct}% (${right}/${done})` : `0/${qs.length} feitas`}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pct}%; background:${meta.color};"></div>
          </div>
        </div>`;
    }).join("");

    // Simulado history
    const histEl = $("home-sim-history");
    $("sim-history-count").textContent = `${store.simulados.length} concluído(s)`;
    if (!store.simulados.length) {
      histEl.innerHTML = `<p class="empty-msg">Você ainda não concluiu nenhum simulado. Experimente o Modo Simulado (28 questões com cronômetro)!</p>`;
    } else {
      histEl.innerHTML = store.simulados.slice().reverse().slice(0, 8).map(s => {
        const badgeBg = s.pct >= 70 ? "#dcfce7;color:#15803d" : s.pct >= 50 ? "#fef3c7;color:#b45309" : "#fee2e2;color:#b91c1c";
        return `
          <div class="sim-hist-item">
            <div>
              <strong>${s.date}</strong>
              <div class="small-muted">Tempo: ${fmtTime(s.durationSec)}</div>
            </div>
            <span class="sim-hist-score" style="background:${badgeBg};">${s.score}/${s.total} (${s.pct}%)</span>
          </div>`;
      }).join("");
    }
  }

  // ==================== TOPIC / EXAM SELECTOR ====================
  function renderTopicSelector() {
    const container = $("topic-list-container");
    document.querySelectorAll("#topic-area-tabs .tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.area === activeTopicTab);
    });

    if (activeTopicTab === "PROVAS") {
      const years = [...new Set(ALL_QUESTIONS.map(q => q.ano))].sort((a, b) => b - a);
      container.innerHTML = years.map(yr => {
        const qs = ALL_QUESTIONS.filter(q => q.ano === yr).sort((a, b) => a.numero - b.numero);
        const done = qs.filter(q => store.answered[q.id]).length;
        const right = qs.filter(q => store.answered[q.id]?.correct).length;
        const pct = Math.round((done / qs.length) * 100);
        const anl = qs.filter(q => q.gabarito === "ANULADA").length;
        return `
          <div class="topic-card" data-exam-year="${yr}">
            <div class="topic-top">
              <span class="topic-code qb-year">PROVA ${yr}</span>
              <span class="topic-count">${qs.length} questões${anl ? ` (${anl} anul.)` : ""}</span>
            </div>
            <div class="topic-title">Exame de Classificação IFC ${yr}</div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:#1b5e20;"></div></div>
            <div class="topic-prog-text">
              <span>Progresso: ${done}/${qs.length}</span>
              <span>Acertos: ${done ? Math.round((right / done) * 100) + "%" : "—"}</span>
            </div>
          </div>`;
      }).join("");

      container.querySelectorAll("[data-exam-year]").forEach(card => {
        card.onclick = () => {
          const yr = Number(card.dataset.examYear);
          const qs = ALL_QUESTIONS.filter(q => q.ano === yr).sort((a, b) => a.numero - b.numero);
          startPractice(`Prova Oficial IFC ${yr}`, qs);
        };
      });
      return;
    }

    // Group questions by topic code inside selected area
    const areaQs = ALL_QUESTIONS.filter(q => q.area === activeTopicTab);
    const meta = AREA_META[activeTopicTab];
    const groups = new Map();
    for (const q of areaQs) {
      const key = q.topicoCodigo || "OUTROS";
      if (!groups.has(key)) groups.set(key, { code: key, name: q.topico, qs: [] });
      groups.get(key).qs.push(q);
    }
    const sortedGroups = [...groups.values()].sort((a, b) => b.qs.length - a.qs.length);

    // First card: ALL topics in this area
    const allDone = areaQs.filter(q => store.answered[q.id]).length;
    const allRight = areaQs.filter(q => store.answered[q.id]?.correct).length;
    const allPct = areaQs.length ? Math.round((allDone / areaQs.length) * 100) : 0;

    let html = `
      <div class="topic-card" data-all-area="${esc(activeTopicTab)}" style="border-top:4px solid ${meta.color};">
        <div class="topic-top">
          <span class="topic-code qb-${meta.cls}">ÁREA COMPLETA</span>
          <span class="topic-count">${areaQs.length} questões</span>
        </div>
        <div class="topic-title">${meta.icon} Todas de ${esc(activeTopicTab)}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${allPct}%;background:${meta.color};"></div></div>
        <div class="topic-prog-text">
          <span>Feitas: ${allDone}/${areaQs.length}</span>
          <span>Domínio: ${allDone ? Math.round((allRight / allDone) * 100) + "%" : "—"}</span>
        </div>
      </div>`;

    html += sortedGroups.map(g => {
      const done = g.qs.filter(q => store.answered[q.id]).length;
      const right = g.qs.filter(q => store.answered[q.id]?.correct).length;
      const pct = Math.round((done / g.qs.length) * 100);
      return `
        <div class="topic-card" data-topic-code="${esc(g.code)}">
          <div class="topic-top">
            <span class="topic-code qb-${meta.cls}">${esc(g.code)}</span>
            <span class="topic-count">${g.qs.length} questões</span>
          </div>
          <div class="topic-title">${esc(g.name)}</div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${meta.color};"></div></div>
          <div class="topic-prog-text">
            <span>Feitas: ${done}/${g.qs.length}</span>
            <span>Acerto: ${done ? Math.round((right / done) * 100) + "%" : "—"}</span>
          </div>
          <div class="study-card-actions">
            <button class="btn btn-ghost btn-sm" data-open-lesson="${esc(g.code)}">📖 Ver Teoria</button>
            <button class="btn btn-primary btn-sm" data-start-topic="${esc(g.code)}">🎯 Praticar</button>
          </div>
        </div>`;
    }).join("");

    container.innerHTML = html;

    container.querySelector("[data-all-area]").onclick = () => {
      startPractice(`${activeTopicTab} (Todos os Tópicos)`, shuffle(areaQs));
    };
    container.querySelectorAll("[data-open-lesson]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        openStudyGuide(btn.dataset.openLesson);
      };
    });
    container.querySelectorAll("[data-start-topic]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const g = groups.get(btn.dataset.startTopic);
        if (g) startPractice(`${g.code} • ${g.name}`, shuffle(g.qs));
      };
    });
    container.querySelectorAll("[data-topic-code]").forEach(card => {
      card.onclick = () => {
        const code = card.dataset.topicCode;
        const g = groups.get(code);
        if (g) startPractice(`${g.code} • ${g.name}`, shuffle(g.qs));
      };
    });
  }

  // ==================== STUDY GUIDE MODE (DIRECT TOPIC EXPLANATIONS) ====================
  function openStudyGuide(topicCode = null) {
    activeStudyCode = topicCode;
    showView("study");
    if (topicCode) renderStudyDetail(topicCode);
    else renderStudyBrowse();
  }

  function renderStudyBrowse() {
    activeStudyCode = null;
    $("study-browse-wrap").classList.remove("hidden");
    $("study-detail-wrap").classList.add("hidden");

    const revCnt = Object.keys(store.reviewedTopics || {}).filter(k => store.reviewedTopics[k]).length;
    $("study-progress-label").textContent = `${revCnt} de ${STUDY_GUIDE.length} tópicos do Edital 2027 marcados como revisados.`;

    document.querySelectorAll("#study-area-tabs .tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.sarea === activeStudyArea);
    });

    const term = activeStudySearch.trim().toLowerCase();
    const filtered = STUDY_GUIDE.filter(item => {
      if (activeStudyArea !== "ALL" && item.area !== activeStudyArea) return false;
      if (!term) return true;
      const hay = [item.code, item.title, item.area, item.resumo, item.pegadinhas, ...(item.pontos || [])].join(" ").toLowerCase();
      return hay.includes(term);
    });

    const grid = $("study-cards-grid");
    if (!filtered.length) {
      grid.innerHTML = `<p class="empty-msg">Nenhum conteúdo encontrado para "${esc(activeStudySearch)}".</p>`;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const meta = AREA_META[item.area] || AREA_META["Linguagens"];
      const qCount = ALL_QUESTIONS.filter(q => q.topicoCodigo === item.code).length;
      const isRev = Boolean(store.reviewedTopics?.[item.code]);
      return `
        <div class="topic-card ${isRev ? "study-card-reviewed" : ""}" data-study-open="${esc(item.code)}">
          <div class="topic-top">
            <span class="topic-code qb-${meta.cls}">${esc(item.code)} • ${esc(item.area.replace("Ciências ", ""))}</span>
            ${isRev ? `<span class="reviewed-pill">✓ Revisado</span>` : `<span class="topic-count">${qCount} questões IFC</span>`}
          </div>
          <div class="topic-title">${esc(item.title)}</div>
          <div class="study-card-snippet">${esc(item.resumo)}</div>
          <div class="study-card-actions">
            <button class="btn btn-teal btn-sm" data-study-read="${esc(item.code)}">📖 Ler Explicação</button>
            ${qCount ? `<button class="btn btn-ghost btn-sm" data-study-prac="${esc(item.code)}">🎯 ${qCount} Q</button>` : ""}
          </div>
        </div>`;
    }).join("");

    grid.querySelectorAll("[data-study-open]").forEach(card => {
      card.onclick = () => renderStudyDetail(card.dataset.studyOpen);
    });
    grid.querySelectorAll("[data-study-read]").forEach(btn => {
      btn.onclick = (e) => { e.stopPropagation(); renderStudyDetail(btn.dataset.studyRead); };
    });
    grid.querySelectorAll("[data-study-prac]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const code = btn.dataset.studyPrac;
        const item = STUDY_GUIDE.find(x => x.code === code);
        const qs = shuffle(ALL_QUESTIONS.filter(q => q.topicoCodigo === code));
        if (qs.length) startPractice(`${code} • ${item?.title || code}`, qs);
      };
    });
  }

  function renderStudyDetail(code) {
    const item = STUDY_GUIDE.find(x => x.code === code);
    if (!item) { renderStudyBrowse(); return; }
    activeStudyCode = code;

    $("study-browse-wrap").classList.add("hidden");
    const wrap = $("study-detail-wrap");
    wrap.classList.remove("hidden");

    const meta = AREA_META[item.area] || AREA_META["Linguagens"];
    const topicQs = ALL_QUESTIONS.filter(q => q.topicoCodigo === code);
    const validQs = topicQs.filter(q => q.gabarito !== "ANULADA");
    // Pick up to 3 most recent real IFC questions as solved examples
    const sampleQs = validQs.slice().sort((a, b) => b.ano - a.ano).slice(0, 3);
    const isRev = Boolean(store.reviewedTopics?.[code]);
    const areaTotal = ALL_QUESTIONS.filter(q => q.area === item.area).length || 1;
    const incidence = ((topicQs.length / areaTotal) * 100).toFixed(1).replace(".", ",");

    const visualHtml = renderVisual(item.visual);
    const examplesHtml = sampleQs.length
      ? sampleQs.map(q => `
          <details class="study-ex-item">
            <summary>
              <span>📝 IFC ${q.ano} • Q${String(q.numero).padStart(2, "0")} — ${esc(q.enunciado.slice(0, 95))}${q.enunciado.length > 95 ? "…" : ""}</span>
              <span class="q-badge qb-${meta.cls}">Gab: ${esc(q.gabarito)}</span>
            </summary>
            <div class="study-ex-body">
              ${q.textoApoio ? `<div class="texto-apoio" style="margin-bottom:4px;max-height:220px;">${formatRichText(q.textoApoio)}</div>` : ""}
              ${q.imagem ? `<div class="q-img-wrap" style="margin:4px 0;"><img src="${esc(q.imagem)}" class="zoomable-img" alt="Figura IFC ${q.ano} Q${q.numero}" /><span class="q-img-hint">🔍 Clique para ampliar</span></div>` : ""}
              <div class="rich-p"><strong>Enunciado:</strong> ${formatRichText(q.enunciado)}</div>
              <div class="rich-p"><strong>Alternativa correta (${esc(q.gabarito)}):</strong> ${formatInline(q.alternativas[q.gabarito])}</div>
              <div class="corr-block"><h4>✅ Resolução Passo a Passo</h4><div class="rich-p">${formatRichText(q.correcao)}</div></div>
              ${renderVisual(q.visual)}
              <div class="corr-tip"><strong>💡 Dica:</strong> ${formatInline(q.dica)}</div>
            </div>
          </details>`).join("")
      : `<p class="small-muted">Este tópico está previsto explicitamente no Anexo III do Edital 2027 como foco de atenção para a próxima prova.</p>`;

    // Prev / Next lesson navigation
    const idx = STUDY_GUIDE.findIndex(x => x.code === code);
    const prevItem = idx > 0 ? STUDY_GUIDE[idx - 1] : null;
    const nextItem = idx < STUDY_GUIDE.length - 1 ? STUDY_GUIDE[idx + 1] : null;

    wrap.innerHTML = `
      <div class="study-reader">
        <div class="study-reader-head srh-${meta.cls}">
          <div class="study-reader-top">
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;" id="btn-study-all">← Todos os Tópicos</button>
            <button class="btn btn-sm" style="background:${isRev ? "#22c55e" : "rgba(255,255,255,0.2)"};color:#fff;" id="btn-study-toggle-rev">
              ${isRev ? "✓ Tópico Revisado" : "○ Marcar como Revisado"}
            </button>
          </div>
          <h2>${meta.icon} ${esc(item.code)} — ${esc(item.title)}</h2>
          <div class="study-reader-meta">
            <span>📌 ${esc(item.editalRef)}</span>
            <span>📊 ${topicQs.length} questões nas provas do IFC (${incidence}% de ${esc(item.area)})</span>
          </div>
        </div>

        <div class="study-reader-body">
          <div class="study-section">
            <h4>📖 Resumo Direto ao Ponto</h4>
            <p>${esc(item.resumo)}</p>
          </div>

          <div class="study-section">
            <h4>🔑 Pontos-Chave, Fórmulas e Regras</h4>
            <ul class="study-bullets">
              ${item.pontos.map(pt => `<li>${esc(pt)}</li>`).join("")}
            </ul>
          </div>

          ${visualHtml}

          <div class="study-trap">
            <strong>⚠️ Pegadinhas Clássicas do IFC:</strong> ${esc(item.pegadinhas)}
          </div>

          <div class="study-section">
            <h4>🧪 Exemplos Reais Resolvidos do IFC (Clique para abrir)</h4>
            <div class="study-examples-list">${examplesHtml}</div>
          </div>

          <div class="study-cta-bar">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${prevItem ? `<button class="btn btn-ghost btn-sm" id="btn-study-prev">← ${esc(prevItem.code)}</button>` : ""}
              ${nextItem ? `<button class="btn btn-ghost btn-sm" id="btn-study-next">${esc(nextItem.code)} →</button>` : ""}
            </div>
            ${topicQs.length ? `<button class="btn btn-primary" id="btn-study-practice-now">🎯 Praticar as ${topicQs.length} Questões de ${esc(item.code)} →</button>` : ""}
          </div>
        </div>
      </div>`;

    bindImageZoom(wrap);
    $("btn-study-all").onclick = renderStudyBrowse;
    $("btn-study-toggle-rev").onclick = () => {
      if (!store.reviewedTopics) store.reviewedTopics = {};
      store.reviewedTopics[code] = !store.reviewedTopics[code];
      if (store.reviewedTopics[code]) store.xp += 10;
      saveStore();
      updateHUD();
      renderStudyDetail(code);
    };
    if ($("btn-study-prev")) $("btn-study-prev").onclick = () => { renderStudyDetail(prevItem.code); window.scrollTo({ top: 0, behavior: "smooth" }); };
    if ($("btn-study-next")) $("btn-study-next").onclick = () => { renderStudyDetail(nextItem.code); window.scrollTo({ top: 0, behavior: "smooth" }); };
    if ($("btn-study-practice-now")) {
      $("btn-study-practice-now").onclick = () => startPractice(`${item.code} • ${item.title}`, shuffle(topicQs));
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== SHARED QUESTION & CORRECTION RENDERERS ====================
  function renderQuestionCard(q, opts) {
    // opts: { mode: 'practice'|'simulado'|'review', selected, locked, displayNum, onSelect, onSubmit }
    const meta = AREA_META[q.area] || AREA_META["Linguagens"];
    const letters = ["A", "B", "C", "D", "E"];
    const isAnulada = q.gabarito === "ANULADA";
    const showResult = opts.mode === "review" || (opts.mode === "practice" && opts.locked);

    const optHtml = letters.map(L => {
      const text = q.alternativas?.[L] ?? "";
      let cls = "opt-btn";
      if (showResult) {
        if (!isAnulada && L === q.gabarito) cls += " correct";
        else if (opts.selected === L && (isAnulada || L !== q.gabarito)) cls += " wrong";
      } else if (opts.selected === L) {
        cls += " selected";
      }
      return `
        <button class="${cls}" data-letter="${L}" ${opts.locked ? "disabled" : ""}>
          <span class="opt-letter">${L}</span>
          <span class="opt-text">${formatInline(text)}</span>
        </button>`;
    }).join("");

    const numTag = opts.displayNum
      ? `Questão ${opts.displayNum} • IFC ${q.ano} (Q${String(q.numero).padStart(2, "0")})`
      : `IFC ${q.ano} • Q${String(q.numero).padStart(2, "0")}`;

    return `
      <div class="q-card">
        <div class="q-header">
          <div class="q-badges">
            <span class="q-badge qb-year">${esc(numTag)}</span>
            <span class="q-badge qb-${meta.cls}">${meta.icon} ${esc(q.area)}</span>
            ${isAnulada && opts.mode !== "simulado" ? `<span class="q-badge qb-anulada">ANULADA NO GABARITO</span>` : ""}
          </div>
          <span class="q-topic-label">${esc(q.topicoCodigo)} • ${esc(q.topico)}</span>
        </div>
        <div class="q-body">
          ${q.textoApoio ? `<div class="texto-apoio">${formatRichText(q.textoApoio)}</div>` : ""}
          ${q.imagem ? `
            <div class="q-img-wrap">
              <img src="${esc(q.imagem)}" alt="Figura oficial da questão ${esc(q.id)}" class="zoomable-img" />
              <span class="q-img-hint">🔍 Clique na imagem para ampliar</span>
            </div>` : ""}
          <div class="q-enunciado">${formatRichText(q.enunciado)}</div>
          <div class="options-list">${optHtml}</div>
          ${opts.mode === "practice" && !opts.locked ? `
            <div class="q-actions">
              <span class="kbd-hint">Atalhos: teclas A–E (ou 1–5) para escolher • Enter para confirmar</span>
              <button class="btn btn-primary" id="btn-confirm-answer" ${!opts.selected && !isAnulada ? "disabled" : ""}>
                ${isAnulada ? "Ver Explicação da Anulação →" : "Confirmar Resposta"}
              </button>
            </div>` : ""}
        </div>
      </div>`;
  }

  function renderCorrectionPanel(q, chosen, showNextBtn, nextLabel) {
    const isAnulada = q.gabarito === "ANULADA";
    const isCorrect = !isAnulada && chosen === q.gabarito;
    let bannerCls = "corr-bad";
    let bannerText = chosen
      ? `❌ Você marcou (${chosen}) • Gabarito Oficial: (${q.gabarito})`
      : `⚪ Questão em branco • Gabarito Oficial: (${q.gabarito})`;

    if (isAnulada) {
      bannerCls = "corr-anl";
      bannerText = `⚠️ Questão ANULADA Oficialmente pelo IFC — Entenda o Motivo e o Conteúdo`;
    } else if (isCorrect) {
      bannerCls = "corr-ok";
      bannerText = `✅ Excelente! Resposta Correta (${q.gabarito})`;
    }

    const visualHtml = renderVisual(q.visual);

    return `
      <div class="correction-card">
        <div class="corr-banner ${bannerCls}">
          <span>${bannerText}</span>
          <span style="font-size:0.82rem;opacity:0.92;">${esc(q.topicoCodigo)} • ${esc(q.area)}</span>
        </div>
        <div class="corr-body">
          <div class="corr-block">
            <h4>✅ Correção Passo a Passo</h4>
            <div class="rich-p">${formatRichText(q.correcao)}</div>
          </div>

          ${visualHtml}

          <div class="corr-block">
            <h4>📖 Explicação do Conteúdo (Base Edital 2027)</h4>
            <div class="rich-p">${formatRichText(q.explicacaoConteudo)}</div>
          </div>

          <div class="corr-block">
            <h4>🔎 Análise das Alternativas</h4>
            <div class="rich-p">${formatRichText(q.analiseAlternativas)}</div>
          </div>

          <div class="corr-tip">
            <strong>💡 Dica de Prova IFC:</strong> ${formatInline(q.dica)}
          </div>

          ${showNextBtn ? `
            <div style="display:flex;justify-content:flex-end;margin-top:4px;">
              <button class="btn btn-primary" id="btn-next-question">${nextLabel || "Próxima Questão →"}</button>
            </div>` : ""}
        </div>
      </div>`;
  }

  function bindImageZoom(root) {
    root.querySelectorAll(".zoomable-img").forEach(img => {
      img.onclick = () => openImageZoom(img.getAttribute("src"));
    });
  }

  // ==================== PRACTICE MODE (RANDOM & TOPIC) ====================
  function startPractice(title, queue) {
    if (!queue.length) {
      alert("Nenhuma questão encontrada para este filtro.");
      return;
    }
    practice = {
      title,
      queue,
      idx: 0,
      selected: null,
      submitted: false,
      hits: 0,
      misses: 0,
    };
    showView("practice");
    renderPracticeStep();
  }

  function renderPracticeStep() {
    const q = practice.queue[practice.idx];
    const total = practice.queue.length;
    $("practice-mode-title").textContent = practice.title;
    $("practice-counter").textContent = `Questão ${practice.idx + 1} de ${total}`;
    $("practice-hits").textContent = practice.hits;
    $("practice-misses").textContent = practice.misses;
    $("practice-progress-bar").style.width = `${((practice.idx + (practice.submitted ? 1 : 0)) / total) * 100}%`;

    const slot = $("practice-question-slot");
    slot.innerHTML = renderQuestionCard(q, {
      mode: "practice",
      selected: practice.selected,
      locked: practice.submitted,
    });
    bindImageZoom(slot);

    if (!practice.submitted) {
      slot.querySelectorAll(".opt-btn").forEach(btn => {
        btn.onclick = () => {
          practice.selected = btn.dataset.letter;
          renderPracticeStep();
        };
      });
      const confirmBtn = $("btn-confirm-answer");
      if (confirmBtn) confirmBtn.onclick = submitPracticeAnswer;
      $("practice-correction-slot").classList.add("hidden");
      $("practice-correction-slot").innerHTML = "";
    } else {
      const corrSlot = $("practice-correction-slot");
      const isLast = practice.idx >= total - 1;
      corrSlot.innerHTML = renderCorrectionPanel(
        q,
        practice.selected,
        true,
        isLast ? "Finalizar Sessão e Ver Home ✓" : "Próxima Questão →"
      );
      corrSlot.classList.remove("hidden");
      $("btn-next-question").onclick = nextPracticeQuestion;
    }
  }

  function submitPracticeAnswer() {
    const q = practice.queue[practice.idx];
    const isAnulada = q.gabarito === "ANULADA";
    if (!practice.selected && !isAnulada) return;
    practice.submitted = true;

    const correct = isAnulada || practice.selected === q.gabarito;
    if (correct) {
      practice.hits++;
      store.streak++;
      if (store.streak > store.bestStreak) store.bestStreak = store.streak;
      store.xp += isAnulada ? 5 : 15 + Math.min(10, store.streak);
    } else {
      practice.misses++;
      store.streak = 0;
      store.xp += 3; // learning XP
    }
    const prev = store.answered[q.id];
    store.answered[q.id] = {
      chosen: practice.selected,
      correct: correct || Boolean(prev?.correct),
      attempts: (prev?.attempts || 0) + 1,
    };
    saveStore();
    updateHUD();
    renderPracticeStep();
    setTimeout(() => {
      $("practice-correction-slot").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
  }

  function nextPracticeQuestion() {
    if (practice.idx < practice.queue.length - 1) {
      practice.idx++;
      practice.selected = null;
      practice.submitted = false;
      renderPracticeStep();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      renderHome();
      showView("home");
    }
  }

  // ==================== SIMULADO MODE (28 Q + TIMER, NO IMMEDIATE CORRECTION) ====================
  function buildSimuladoDeck(preferRecent) {
    const valid = ALL_QUESTIONS.filter(q => q.gabarito !== "ANULADA");
    const deck = [];
    for (const area of AREAS) {
      let pool = valid.filter(q => q.area === area);
      if (preferRecent) {
        const recent = shuffle(pool.filter(q => q.ano >= 2018));
        const older = shuffle(pool.filter(q => q.ano < 2018));
        pool = [...recent, ...older];
      } else {
        pool = shuffle(pool);
      }
      deck.push(...pool.slice(0, 7));
    }
    return deck; // 7 Ling + 7 Mat + 7 Hum + 7 Nat = 28 questions
  }

  function startSimulado() {
    const mins = Number($("sim-duration").value) || 180;
    const preferRecent = $("sim-prefer-recent").checked;
    const deck = buildSimuladoDeck(preferRecent);
    if (deck.length < 28) {
      alert(`Banco insuficiente para simulado completo (${deck.length} questões válidas).`);
      return;
    }

    stopSimTimer();
    sim = {
      questions: deck,
      idx: 0,
      answers: {},
      flagged: {},
      totalSec: mins * 60,
      remainingSec: mins * 60,
      timerId: null,
      finished: false,
      reviewFilter: "ALL",
      reviewIdx: 0,
    };

    showView("simulado");
    renderSimuladoStep();
    startSimTimer();
  }

  function startSimTimer() {
    updateTimerDisplay();
    sim.timerId = setInterval(() => {
      sim.remainingSec--;
      updateTimerDisplay();
      if (sim.remainingSec <= 0) {
        stopSimTimer();
        finishSimulado();
      }
    }, 1000);
  }

  function stopSimTimer() {
    if (sim.timerId) {
      clearInterval(sim.timerId);
      sim.timerId = null;
    }
  }

  function updateTimerDisplay() {
    $("sim-timer-display").textContent = fmtTime(sim.remainingSec);
    const box = $("sim-timer-box");
    box.classList.remove("warn", "danger");
    if (sim.remainingSec <= 300) box.classList.add("danger");
    else if (sim.remainingSec <= 1200) box.classList.add("warn");
  }

  function renderSimuladoStep() {
    const q = sim.questions[sim.idx];
    const answeredCount = Object.keys(sim.answers).length;
    $("sim-answered-label").textContent = `${answeredCount} / 28 respondidas`;

    const slot = $("sim-question-slot");
    slot.innerHTML = renderQuestionCard(q, {
      mode: "simulado",
      displayNum: sim.idx + 1,
      selected: sim.answers[sim.idx] || null,
      locked: false,
    });
    bindImageZoom(slot);

    slot.querySelectorAll(".opt-btn").forEach(btn => {
      btn.onclick = () => {
        sim.answers[sim.idx] = btn.dataset.letter;
        renderSimuladoStep();
      };
    });

    // Footer buttons
    $("btn-sim-prev").disabled = sim.idx === 0;
    $("btn-sim-next").innerHTML = sim.idx === 27 ? `Finalizar ✓` : `<span class="hide-xs">Próxima</span> →`;
    const flagBtn = $("btn-sim-flag");
    const isFlagged = Boolean(sim.flagged[sim.idx]);
    flagBtn.classList.toggle("flagged", isFlagged);
    flagBtn.innerHTML = isFlagged ? `🚩 <span class="hide-xs">Marcada</span>` : `🚩 <span class="hide-xs">Revisão</span>`;
    const openCardBtn = $("btn-sim-open-card");
    if (openCardBtn) openCardBtn.textContent = `📋 ${sim.idx + 1}/28`;

    // Sidebar Cartão-Resposta (grouped by 4 areas of 7 questions)
    const sections = [
      { label: "Linguagens (1–7)", cls: "ling", start: 0, end: 7 },
      { label: "Matemática (8–14)", cls: "mat", start: 7, end: 14 },
      { label: "Ciências Humanas (15–21)", cls: "hum", start: 14, end: 21 },
      { label: "Ciências da Natureza (22–28)", cls: "nat", start: 21, end: 28 },
    ];
    const navGrid = $("sim-nav-grid");
    navGrid.innerHTML = sections.map(sec => {
      let btns = "";
      for (let i = sec.start; i < sec.end; i++) {
        const ans = sim.answers[i];
        const flg = sim.flagged[i];
        let cls = "sim-num-btn";
        if (flg) cls += " flagged";
        else if (ans) cls += " answered";
        if (i === sim.idx) cls += " current";
        btns += `<button class="${cls}" data-sim-idx="${i}"><span>${i + 1}</span>${ans ? `<small>${ans}</small>` : ""}</button>`;
      }
      return `
        <div>
          <div class="sim-sec-title" style="color:${AREA_META[AREAS[Math.floor(sec.start/7)]].color};">${sec.label}</div>
          <div class="sim-grid-nums">${btns}</div>
        </div>`;
    }).join("");

    navGrid.querySelectorAll("[data-sim-idx]").forEach(b => {
      b.onclick = () => {
        sim.idx = Number(b.dataset.simIdx);
        closeSimDrawer();
        renderSimuladoStep();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });
  }

  function finishSimulado() {
    stopSimTimer();
    sim.finished = true;
    const elapsed = sim.totalSec - sim.remainingSec;

    let score = 0;
    const areaStats = {};
    const topicMisses = {};
    for (const ar of AREAS) areaStats[ar] = { right: 0, total: 0 };

    sim.questions.forEach((q, i) => {
      const chosen = sim.answers[i] || null;
      const isRight = chosen === q.gabarito;
      areaStats[q.area].total++;
      if (isRight) {
        score++;
        areaStats[q.area].right++;
      } else {
        const key = `${q.topicoCodigo}|${q.topico}|${q.area}`;
        topicMisses[key] = (topicMisses[key] || 0) + 1;
      }
      // Also record into global progress
      const prev = store.answered[q.id];
      store.answered[q.id] = {
        chosen,
        correct: isRight || Boolean(prev?.correct),
        attempts: (prev?.attempts || 0) + 1,
      };
    });

    const pct = Math.round((score / 28) * 100);
    store.xp += score * 18 + 40; // bonus for completing full simulado
    const nowStr = new Date().toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    store.simulados.push({ date: nowStr, score, total: 28, pct, durationSec: elapsed, areaStats });
    saveStore();

    renderSimuladoResults(score, pct, elapsed, areaStats, topicMisses, nowStr);
    showView("sim-results");
  }

  function renderSimuladoResults(score, pct, elapsed, areaStats, topicMisses, nowStr) {
    $("res-timestamp").textContent = `Simulado concluído em ${nowStr}`;
    const status = pct >= 75 ? "🏆 Excelente Nível!" : pct >= 55 ? "🎯 Bom Desempenho" : "📚 Foco na Revisão";
    $("res-hero").innerHTML = `
      <div class="res-stat"><strong>${score} / 28</strong><span>Questões Corretas</span></div>
      <div class="res-stat"><strong>${pct}%</strong><span>Aproveitamento Geral</span></div>
      <div class="res-stat"><strong>${fmtTime(elapsed)}</strong><span>Tempo Utilizado</span></div>
      <div class="res-stat"><strong style="font-size:1.25rem;padding-top:6px;">${status}</strong><span>Diagnóstico</span></div>
    `;

    // Area bars
    $("res-area-bars").innerHTML = AREAS.map(ar => {
      const st = areaStats[ar];
      const ap = st.total ? Math.round((st.right / st.total) * 100) : 0;
      const meta = AREA_META[ar];
      return `
        <div class="area-bar-row">
          <div class="area-bar-top">
            <span>${meta.icon} ${ar}</span>
            <span>${st.right}/${st.total} (${ap}%)</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${ap}%;background:${meta.color};"></div>
          </div>
        </div>`;
    }).join("");

    // Weak topics
    const weakEntries = Object.entries(topicMisses).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const weakEl = $("res-weak-topics");
    if (!weakEntries.length) {
      weakEl.innerHTML = `<p class="empty-msg">🎉 Gabaritou o simulado! Nenhum tópico com erro.</p>`;
    } else {
      weakEl.innerHTML = weakEntries.map(([key, cnt]) => {
        const [code, name, area] = key.split("|");
        return `
          <div class="weak-item">
            <div>
              <strong>${esc(code)} • ${esc(name)}</strong>
              <div class="small-muted">${esc(area)} — ${cnt} erro(s)/branco(s)</div>
            </div>
            <button class="btn btn-sm btn-primary" data-train-code="${esc(code)}">Treinar →</button>
          </div>`;
      }).join("");
      weakEl.querySelectorAll("[data-train-code]").forEach(btn => {
        btn.onclick = () => {
          const code = btn.dataset.trainCode;
          const qs = shuffle(ALL_QUESTIONS.filter(q => q.topicoCodigo === code));
          startPractice(`Reforço • ${code}`, qs);
        };
      });
    }

    // Review strip & filters
    sim.reviewFilter = "ALL";
    sim.reviewIdx = 0;
    const wrongCnt = sim.questions.filter((q, i) => sim.answers[i] && sim.answers[i] !== q.gabarito).length;
    const rightCnt = score;
    const blankCnt = sim.questions.filter((_, i) => !sim.answers[i]).length;

    const fPills = $("res-filter-pills");
    fPills.innerHTML = `
      <button class="fpill active" data-filter="ALL">Todas (28)</button>
      <button class="fpill" data-filter="WRONG">Erros (${wrongCnt})</button>
      <button class="fpill" data-filter="RIGHT">Acertos (${rightCnt})</button>
      <button class="fpill" data-filter="BLANK">Em Branco (${blankCnt})</button>
    `;
    fPills.querySelectorAll(".fpill").forEach(btn => {
      btn.onclick = () => {
        sim.reviewFilter = btn.dataset.filter;
        fPills.querySelectorAll(".fpill").forEach(b => b.classList.toggle("active", b === btn));
        renderSimReviewStrip();
      };
    });

    renderSimReviewStrip();
  }

  function renderSimReviewStrip() {
    const indices = [];
    sim.questions.forEach((q, i) => {
      const ans = sim.answers[i] || null;
      const isRight = ans === q.gabarito;
      const isBlank = !ans;
      if (
        sim.reviewFilter === "ALL" ||
        (sim.reviewFilter === "RIGHT" && isRight) ||
        (sim.reviewFilter === "WRONG" && !isBlank && !isRight) ||
        (sim.reviewFilter === "BLANK" && isBlank)
      ) {
        indices.push(i);
      }
    });

    const strip = $("res-question-pills");
    const detail = $("res-review-detail");
    if (!indices.length) {
      strip.innerHTML = "";
      detail.innerHTML = `<p class="empty-msg">Nenhuma questão nesta categoria.</p>`;
      return;
    }
    if (!indices.includes(sim.reviewIdx)) sim.reviewIdx = indices[0];

    strip.innerHTML = indices.map(i => {
      const q = sim.questions[i];
      const ans = sim.answers[i] || null;
      const cls = !ans ? "r-blank" : ans === q.gabarito ? "r-right" : "r-wrong";
      return `<button class="res-q-pill ${cls} ${i === sim.reviewIdx ? "active" : ""}" data-rev-idx="${i}">Q${i + 1}</button>`;
    }).join("");

    strip.querySelectorAll("[data-rev-idx]").forEach(btn => {
      btn.onclick = () => {
        sim.reviewIdx = Number(btn.dataset.revIdx);
        renderSimReviewStrip();
      };
    });

    const q = sim.questions[sim.reviewIdx];
    const chosen = sim.answers[sim.reviewIdx] || null;
    detail.innerHTML =
      renderQuestionCard(q, {
        mode: "review",
        displayNum: sim.reviewIdx + 1,
        selected: chosen,
        locked: true,
      }) +
      renderCorrectionPanel(q, chosen, false);
    bindImageZoom(detail);
  }

  // ==================== EVENT BINDINGS ====================
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    $("btn-theme").textContent = saved === "dark" ? "☀️" : "🌙";
    $("btn-theme").onclick = () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      $("btn-theme").textContent = next === "dark" ? "☀️" : "🌙";
    };
  }

  function bindEvents() {
    $("btn-home-logo").onclick = () => {
      if (currentView === "simulado" && !sim.finished) {
        openConfirm("Abandonar Simulado?", "Seu progresso e cronômetro deste simulado serão perdidos.", () => {
          stopSimTimer();
          renderHome();
          showView("home");
        });
      } else {
        renderHome();
        showView("home");
      }
    };

    // Random Mode
    $("btn-start-random").onclick = () => {
      const filter = $("random-year-filter").value;
      const skipCorrect = $("random-skip-correct").checked;
      let pool = ALL_QUESTIONS.slice();
      if (filter === "RECENT") pool = pool.filter(q => q.ano >= 2023);
      else if (filter !== "ALL") pool = pool.filter(q => q.ano === Number(filter));
      if (skipCorrect) {
        const unmastered = pool.filter(q => !store.answered[q.id]?.correct);
        if (unmastered.length) pool = unmastered;
      }
      const label = filter === "ALL" ? "Modo Aleatório (Todas as Provas)" : filter === "RECENT" ? "Modo Aleatório (2023–2025)" : `Modo Aleatório (IFC ${filter})`;
      startPractice(label, shuffle(pool));
    };

    // Topic Mode
    $("btn-open-topics").onclick = () => {
      renderTopicSelector();
      showView("topics");
    };
    $("btn-topics-back").onclick = () => { renderHome(); showView("home"); };
    document.querySelectorAll("#topic-area-tabs .tab-btn").forEach(btn => {
      btn.onclick = () => {
        activeTopicTab = btn.dataset.area;
        renderTopicSelector();
      };
    });

    // Study Guide Mode (Direct Topic Explanations)
    if ($("btn-open-study")) $("btn-open-study").onclick = () => openStudyGuide(null);
    if ($("btn-study-back")) $("btn-study-back").onclick = () => { renderHome(); showView("home"); };
    if ($("study-search")) {
      $("study-search").addEventListener("input", (e) => {
        activeStudySearch = e.target.value;
        renderStudyBrowse();
      });
    }
    document.querySelectorAll("#study-area-tabs .tab-btn").forEach(btn => {
      btn.onclick = () => {
        activeStudyArea = btn.dataset.sarea;
        renderStudyBrowse();
      };
    });

    // Practice exit
    $("btn-practice-exit").onclick = () => { renderHome(); showView("home"); };

    // Simulado buttons
    $("btn-start-simulado").onclick = startSimulado;
    $("btn-sim-prev").onclick = () => {
      if (sim.idx > 0) { sim.idx--; renderSimuladoStep(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    };
    $("btn-sim-next").onclick = () => {
      if (sim.idx < 27) { sim.idx++; renderSimuladoStep(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      else { $("btn-sim-finish").click(); }
    };
    $("btn-sim-flag").onclick = () => {
      sim.flagged[sim.idx] = !sim.flagged[sim.idx];
      renderSimuladoStep();
    };
    $("btn-sim-abort").onclick = () => {
      openConfirm("Sair do Simulado?", "O cronômetro será interrompido e este simulado não será salvo.", () => {
        stopSimTimer();
        renderHome();
        showView("home");
      });
    };
    $("btn-sim-finish").onclick = () => {
      const answered = Object.keys(sim.answers).length;
      const blank = 28 - answered;
      const msg = blank > 0
        ? `Você respondeu ${answered} de 28 questões (${blank} em branco). Deseja encerrar o simulado e ver sua correção completa?`
        : "Todas as 28 questões foram respondidas! Deseja encerrar o simulado e ver seu desempenho detalhado?";
      openConfirm("Finalizar Simulado?", msg, finishSimulado);
    };

    // Results buttons
    $("btn-results-home").onclick = () => { renderHome(); showView("home"); };
    $("btn-results-new-sim").onclick = startSimulado;

    // Reset progress
    $("btn-reset-progress").onclick = () => {
      openConfirm("Zerar todo o histórico?", "Isso apagará seu XP, sequência, questões respondidas e histórico de simulados.", () => {
        store = defaultStore();
        saveStore();
        renderHome();
      });
    };

    // Image modal close
    const closeImg = () => $("img-modal").classList.add("hidden");
    $("img-modal-close").onclick = closeImg;
    $("img-modal-x").onclick = closeImg;

    // Mobile Simulado Drawer (Cartão-Resposta)
    if ($("btn-sim-open-card")) $("btn-sim-open-card").onclick = openSimDrawer;
    if ($("btn-sim-close-card")) $("btn-sim-close-card").onclick = closeSimDrawer;
    if ($("sim-drawer-backdrop")) $("sim-drawer-backdrop").onclick = closeSimDrawer;

    // Mobile Bottom Navigation Dock
    document.querySelectorAll("#mobile-dock .dock-btn").forEach(btn => {
      btn.onclick = () => {
        const dest = btn.dataset.dock;
        if (dest === "home") { renderHome(); showView("home"); }
        else if (dest === "random") { $("btn-start-random").click(); }
        else if (dest === "topics") { renderTopicSelector(); showView("topics"); }
        else if (dest === "study") { openStudyGuide(null); }
        else if (dest === "simulado") { startSimulado(); }
      };
    });

    // Touch swipe left/right in Simulado mode
    let touchStartX = 0, touchStartY = 0;
    const simSlot = $("sim-question-slot");
    if (simSlot) {
      simSlot.addEventListener("touchstart", (e) => {
        if (e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        }
      }, { passive: true });
      simSlot.addEventListener("touchend", (e) => {
        if (currentView !== "simulado" || sim.finished || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          if (dx < 0 && sim.idx < 27) { sim.idx++; renderSimuladoStep(); window.scrollTo({ top: 0, behavior: "smooth" }); }
          else if (dx > 0 && sim.idx > 0) { sim.idx--; renderSimuladoStep(); window.scrollTo({ top: 0, behavior: "smooth" }); }
        }
      }, { passive: true });
    }

    // PWA Service Worker & Install Prompt
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
    let deferredPrompt = null;
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      const btn = $("btn-install-pwa");
      if (btn) {
        btn.classList.remove("hidden");
        btn.onclick = async () => {
          btn.classList.add("hidden");
          deferredPrompt.prompt();
          await deferredPrompt.userChoice;
          deferredPrompt = null;
        };
      }
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (!$("img-modal").classList.contains("hidden")) {
        if (e.key === "Escape") closeImg();
        return;
      }
      if (!$("confirm-modal").classList.contains("hidden")) return;

      const keyMap = { a: "A", b: "B", c: "C", d: "D", e: "E", "1": "A", "2": "B", "3": "C", "4": "D", "5": "E" };
      const letter = keyMap[e.key.toLowerCase()];

      if (currentView === "practice") {
        if (letter && !practice.submitted) {
          practice.selected = letter;
          renderPracticeStep();
        } else if (e.key === "Enter") {
          if (!practice.submitted) submitPracticeAnswer();
          else nextPracticeQuestion();
        }
      } else if (currentView === "simulado" && !sim.finished) {
        if (letter) {
          sim.answers[sim.idx] = letter;
          renderSimuladoStep();
        } else if (e.key === "ArrowRight" && sim.idx < 27) {
          sim.idx++; renderSimuladoStep();
        } else if (e.key === "ArrowLeft" && sim.idx > 0) {
          sim.idx--; renderSimuladoStep();
        }
      }
    });
  }

  // ==================== BOOTSTRAP ====================
  initTheme();
  bindEvents();
  renderHome();
  showView("home");
})();
