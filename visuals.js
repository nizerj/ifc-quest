/**
 * IFC Quest — Visual Explanation Renderer (visuals.js)
 * Renders crisp SVG charts, tables, formula cards, timelines, and pedagogical diagrams
 * inside the post-answer correction panel.
 */
(function (global) {
  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Rich text formatter for question stems, supporting texts, alternatives and corrections.
   * Safe (escapes HTML first) and renders:
   *  - Pipe tables (| col | col |) into responsive styled HTML tables
   *  - **bold** -> <strong class="hl-bold">
   *  - __underlined__ -> <u class="hl-under">
   *  - *italic* -> <em>
   *  - `code` -> <code class="inline-code">
   *  - ____ (3+ underscores) -> styled fill-in-the-blank line
   */
  function formatInline(raw) {
    let s = esc(raw);
    // Inline code first (protect content inside backticks)
    const codeTokens = [];
    s = s.replace(/`([^`\n]+)`/g, (_, inner) => {
      const idx = codeTokens.length;
      codeTokens.push(`<code class="inline-code">${inner}</code>`);
      return `\u0000CODE${idx}\u0000`;
    });
    // Fill-in-the-blank lines (3 or more underscores)
    s = s.replace(/_{3,}/g, '<span class="blank-line" aria-label="lacuna"></span>');
    // Combined bold+underline ***__text__*** or __**text**__
    // Bold: **text**
    s = s.replace(/\*\*([^\s*](?:[^*\n]*?[^\s*])?)\*\*/g, '<strong class="hl-bold">$1</strong>');
    // Underline: __text__ (strictly 2 underscores around non-underscore text)
    s = s.replace(/(?<!_)__([^\s_](?:[^_\n]*?[^\s_])?)__(?!_)/g, '<u class="hl-under">$1</u>');
    // Italic: *text* (avoid math multiplication like 2 * 3)
    s = s.replace(/(^|[\s([{"'“—-])\*([^\s*](?:[^*\n]*?[^\s*])?)\*(?=[\s.,;:!?)\]}"'”]|$)/g, '$1<em>$2</em>');
    // Restore code tokens
    s = s.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)]);
    return s;
  }

  function isPipeRow(line) {
    const t = line.trim();
    if (!t.includes("|")) return false;
    // Must have at least 2 cells separated by |
    const cells = t.replace(/^\||\|$/g, "").split("|");
    return cells.length >= 2 && cells.some(c => c.trim().length > 0);
  }

  function isSepRow(line) {
    const t = line.trim().replace(/^\||\|$/g, "");
    const parts = t.split("|").map(p => p.trim());
    return parts.length >= 2 && parts.every(p => /^:?-{2,}:?$/.test(p));
  }

  function buildInlineTable(lines) {
    const cleaned = lines.filter(l => !isSepRow(l));
    if (!cleaned.length) return "";
    const parseRow = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());
    const headerCells = parseRow(cleaned[0]);
    const bodyRows = cleaned.slice(1).map(parseRow);
    return `<div class="inline-table-wrap"><table class="v-table inline-table">
      <thead><tr>${headerCells.map(h => `<th>${formatInline(h)}</th>`).join("")}</tr></thead>
      <tbody>${bodyRows.map(r => `<tr>${r.map(c => `<td>${formatInline(c)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
  }

  function formatRichText(text) {
    if (text === null || text === undefined) return "";
    const lines = String(text).replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let i = 0;
    while (i < lines.length) {
      // Detect a contiguous block of >= 2 pipe rows as a real HTML table
      if (isPipeRow(lines[i]) && i + 1 < lines.length && (isPipeRow(lines[i + 1]) || isSepRow(lines[i + 1]))) {
        const tblLines = [];
        while (i < lines.length && (isPipeRow(lines[i]) || isSepRow(lines[i]))) {
          tblLines.push(lines[i]);
          i++;
        }
        out.push(buildInlineTable(tblLines));
      } else {
        out.push(formatInline(lines[i]));
        i++;
      }
    }
    // Join non-table lines with <br>, avoiding extra <br> directly around tables
    let html = "";
    for (let k = 0; k < out.length; k++) {
      const cur = out[k];
      const isTbl = cur.startsWith('<div class="inline-table-wrap">');
      if (k > 0) {
        const prevIsTbl = out[k - 1].startsWith('<div class="inline-table-wrap">');
        if (!isTbl && !prevIsTbl) html += "<br>";
      }
      html += cur;
    }
    return html;
  }

  function renderTable(v) {
    const headers = Array.isArray(v.headers) ? v.headers : [];
    const rows = Array.isArray(v.rows) ? v.rows : [];
    if (!headers.length && !rows.length) return "";
    return `
      <div class="visual-card">
        <div class="visual-title">📋 ${formatInline(v.title || "Tabela Explicativa")}</div>
        <div class="inline-table-wrap">
          <table class="v-table">
            ${headers.length ? `<thead><tr>${headers.map(h => `<th>${formatInline(h)}</th>`).join("")}</tr></thead>` : ""}
            <tbody>
              ${rows.map(r => `<tr>${(Array.isArray(r) ? r : [r]).map(c => `<td>${formatInline(c)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function renderBar(v) {
    const labels = Array.isArray(v.labels) ? v.labels : [];
    const values = Array.isArray(v.values) ? v.values.map(Number) : [];
    if (!labels.length || !values.length) return "";
    const maxVal = Math.max(...values.map(x => Math.abs(x) || 0), 1);
    const unit = v.unit ? ` ${v.unit}` : "";
    const maxLblLen = Math.max(...labels.map(l => String(l).length), 8);
    const padL = Math.min(220, Math.max(125, maxLblLen * 6.5 + 14));
    const padR = 84;
    const barMaxW = 300;
    const rowH = 32;
    const svgW = Math.round(padL + barMaxW + padR);
    const svgH = labels.length * rowH + 22;

    const bars = labels.map((lbl, i) => {
      const val = values[i] ?? 0;
      const w = Math.max(6, (Math.abs(val) / maxVal) * barMaxW);
      const y = 10 + i * rowH;
      const isHL = v.highlight === i;
      const fill = isHL ? "#16a34a" : "#2563eb";
      const sLbl = String(lbl);
      const shortLbl = sLbl.length > 32 ? sLbl.slice(0, 31) + "…" : sLbl;
      const valStr = Number.isInteger(val) ? String(val) : String(val).replace(".", ",");
      return `
        <text x="${padL - 10}" y="${y + 16}" text-anchor="end" font-size="11" font-weight="${isHL ? "700" : "500"}" fill="#1e293b">${esc(shortLbl)}</text>
        <rect x="${padL}" y="${y + 3}" width="${w.toFixed(1)}" height="19" rx="5" fill="${fill}" opacity="${isHL ? "1" : "0.82"}"/>
        <text x="${(padL + w + 7).toFixed(1)}" y="${y + 17}" font-size="11" font-weight="700" fill="${isHL ? "#15803d" : "#0f172a"}">${esc(valStr)}${esc(unit)}</text>
      `;
    }).join("");

    return `
      <div class="visual-card">
        <div class="visual-title">📊 ${formatInline(v.title || "Gráfico Comparativo")}</div>
        <div class="v-svg-wrap">
          <svg viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;padding:6px;border:1px solid #e2e8f0;">
            ${bars}
          </svg>
        </div>
      </div>`;
  }

  function renderLine(v) {
    const pts = Array.isArray(v.points) ? v.points : [];
    if (pts.length < 2) return "";
    const ys = pts.map(p => Number(p.y));
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const spanY = maxY - minY || 1;
    const padL = 54, padR = 26, padT = 22, padB = 34;
    const W = 520, H = 200;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const coords = pts.map((p, i) => {
      const cx = padL + (i / (pts.length - 1)) * plotW;
      const cy = padT + plotH - ((Number(p.y) - minY) / spanY) * plotH;
      return { cx, cy, x: p.x, y: p.y };
    });

    const poly = coords.map(c => `${c.cx.toFixed(1)},${c.cy.toFixed(1)}`).join(" ");
    const gridY = [0, 0.5, 1].map(t => {
      const yPos = padT + plotH * (1 - t);
      const val = (minY + spanY * t).toFixed(spanY < 10 ? 1 : 0);
      return `
        <line x1="${padL}" y1="${yPos.toFixed(1)}" x2="${W - padR}" y2="${yPos.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="4,3"/>
        <text x="${padL - 8}" y="${(yPos + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#64748b">${val}</text>
      `;
    }).join("");

    const dots = coords.map(c => `
      <circle cx="${c.cx.toFixed(1)}" cy="${c.cy.toFixed(1)}" r="4.2" fill="#15803d" stroke="#ffffff" stroke-width="1.5"/>
      <text x="${c.cx.toFixed(1)}" y="${(c.cy - 8).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">${esc(c.y)}</text>
      <text x="${c.cx.toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="10" fill="#475569">${esc(c.x)}</text>
    `).join("");

    return `
      <div class="visual-card">
        <div class="visual-title">📈 ${esc(v.title || "Gráfico de Evolução")}</div>
        <div class="v-svg-wrap">
          <svg viewBox="0 0 ${W} ${H}" width="${W}" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;">
            ${gridY}
            <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#94a3b8"/>
            <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#94a3b8"/>
            <polyline fill="none" stroke="#16a34a" stroke-width="2.6" points="${poly}"/>
            ${dots}
            ${v.yLabel ? `<text x="12" y="${padT - 8}" font-size="9.5" font-weight="700" fill="#475569">${esc(v.yLabel)}</text>` : ""}
            ${v.xLabel ? `<text x="${W - padR}" y="${H - 2}" text-anchor="end" font-size="9.5" font-weight="700" fill="#475569">${esc(v.xLabel)}</text>` : ""}
          </svg>
        </div>
      </div>`;
  }

  function renderFormula(v) {
    const steps = Array.isArray(v.steps) ? v.steps : [];
    if (!steps.length && !v.highlight) return "";
    return `
      <div class="visual-card">
        <div class="visual-title">🧮 ${esc(v.title || "Desenvolvimento Passo a Passo")}</div>
        <div class="v-formula-steps">
          ${steps.map(s => `<div class="v-step">${esc(s)}</div>`).join("")}
          ${v.highlight ? `<div class="v-formula-hl">${esc(v.highlight)}</div>` : ""}
        </div>
      </div>`;
  }

  function renderTimeline(v) {
    const events = Array.isArray(v.events) ? v.events : [];
    if (!events.length) return "";
    return `
      <div class="visual-card">
        <div class="visual-title">🗓️ ${esc(v.title || "Linha do Tempo")}</div>
        <div class="v-timeline">
          ${events.map(e => `
            <div class="v-tl-item">
              <span class="v-tl-year">${esc(e.year || "")}</span>
              <span class="v-tl-label">${esc(e.label || "")}</span>
            </div>`).join("")}
        </div>
      </div>`;
  }

  function renderDiagram(v) {
    const p = v.params || {};
    const kind = v.kind || "";
    let svg = "";

    if (kind === "pitagoras") {
      const b = p.b ?? "b", c = p.c ?? "c", a = p.a ?? "a";
      svg = `<svg viewBox="0 0 340 165" width="330" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border-radius:8px;">
        <polygon points="75,130 255,130 75,30" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/>
        <rect x="75" y="116" width="14" height="14" fill="none" stroke="#15803d" stroke-width="1.6"/>
        <text x="58" y="84" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">${esc(b)}</text>
        <text x="165" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">${esc(c)}</text>
        <text x="182" y="72" font-size="12.5" font-weight="800" fill="#dc2626">${esc(a)}</text>
        <text x="275" y="45" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">a² = b² + c²</text>
      </svg>`;
    } else if (kind === "retangulo") {
      const base = p.base ?? "b", alt = p.altura ?? "h", area = p.area ?? "A = b · h";
      svg = `<svg viewBox="0 0 350 140" width="340" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border-radius:8px;">
        <rect x="65" y="22" width="210" height="82" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/>
        <text x="170" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#14532d">${esc(area)}</text>
        <text x="170" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">${esc(base)}</text>
        <text x="290" y="67" font-size="11.5" font-weight="700" fill="#0f172a">${esc(alt)}</text>
      </svg>`;
    } else if (kind === "circulo") {
      const r = p.r ?? "r", area = p.area ?? "A = π · r²";
      svg = `<svg viewBox="0 0 330 145" width="320" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border-radius:8px;">
        <circle cx="110" cy="72" r="52" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/>
        <circle cx="110" cy="72" r="3" fill="#0f172a"/>
        <line x1="110" y1="72" x2="162" y2="72" stroke="#dc2626" stroke-width="2.2"/>
        <text x="136" y="65" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">${esc(r)}</text>
        <text x="245" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">${esc(area)}</text>
        <text x="245" y="84" text-anchor="middle" font-size="11" fill="#475569">C = 2 · π · r</text>
      </svg>`;
    } else if (kind === "paralelepipedo") {
      const a = p.a ?? "a", b = p.b ?? "b", c = p.c ?? "c", vol = p.volume ?? "V = a · b · c";
      svg = `<svg viewBox="0 0 360 145" width="350" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border-radius:8px;">
        <polygon points="50,48 160,48 192,24 82,24" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/>
        <rect x="50" y="48" width="110" height="68" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
        <polygon points="160,48 192,24 192,92 160,116" fill="#86efac" stroke="#15803d" stroke-width="1.8"/>
        <text x="105" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${esc(a)}</text>
        <text x="190" y="114" font-size="11" font-weight="700" fill="#0f172a">${esc(b)}</text>
        <text x="38" y="86" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">${esc(c)}</text>
        <text x="278" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">${esc(vol)}</text>
        <text x="278" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1565c0">1 m³ = 1.000 L</text>
      </svg>`;
    } else if (kind === "calor") {
      svg = `<svg viewBox="0 0 540 96" width="520" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border-radius:8px;">
        <rect x="6" y="8" width="170" height="80" rx="8" fill="#fff7ed" stroke="#f97316"/>
        <text x="91" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">CONDUÇÃO</text>
        <text x="91" y="48" text-anchor="middle" font-size="9.5" fill="#334155">Sólidos (molécula a molécula)</text>
        <text x="91" y="68" text-anchor="middle" font-size="9" fill="#9a3412">Ex.: cabo metálico da panela</text>
        <rect x="185" y="8" width="170" height="80" rx="8" fill="#eff6ff" stroke="#2563eb"/>
        <text x="270" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">CONVECÇÃO</text>
        <text x="270" y="48" text-anchor="middle" font-size="9.5" fill="#334155">Líquidos e gases (densidade)</text>
        <text x="270" y="68" text-anchor="middle" font-size="9" fill="#1e40af">Ex.: ar quente sobe, frio desce</text>
        <rect x="364" y="8" width="170" height="80" rx="8" fill="#fef2f2" stroke="#dc2626"/>
        <text x="449" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">IRRADIAÇÃO</text>
        <text x="449" y="48" text-anchor="middle" font-size="9.5" fill="#334155">Ondas EM (ocorre no vácuo)</text>
        <text x="449" y="68" text-anchor="middle" font-size="9" fill="#991b1b">Ex.: calor do Sol / fogão solar</text>
      </svg>`;
    } else if (kind === "atomo") {
      svg = `<svg viewBox="0 0 380 130" width="360" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border-radius:8px;">
        <ellipse cx="95" cy="65" rx="68" ry="26" fill="none" stroke="#0891b2" stroke-width="1.5" transform="rotate(28 95 65)"/>
        <ellipse cx="95" cy="65" rx="68" ry="26" fill="none" stroke="#0891b2" stroke-width="1.5" transform="rotate(-28 95 65)"/>
        <circle cx="95" cy="65" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="95" y="69" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">p⁺ n⁰</text>
        <circle cx="152" cy="95" r="5" fill="#1565c0"/>
        <circle cx="38" cy="36" r="5" fill="#1565c0"/>
        <text x="190" y="34" font-size="11" font-weight="800" fill="#dc2626">• Próton (p⁺): Núcleo (+1)</text>
        <text x="190" y="60" font-size="11" font-weight="800" fill="#475569">• Nêutron (n⁰): Núcleo (0)</text>
        <text x="190" y="86" font-size="11" font-weight="800" fill="#1565c0">• Elétron (e⁻): Eletrosfera (−1)</text>
        <text x="190" y="112" font-size="10.5" font-weight="700" fill="#0f172a">Z = nº prótons  |  A = Z + N</text>
      </svg>`;
    } else if (kind === "fotossintese") {
      svg = `<svg viewBox="0 0 520 115" width="500" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border-radius:8px;">
        <rect x="8" y="8" width="504" height="44" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
        <text x="260" y="25" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">FOTOSSÍNTESE (Cloroplasto — armazena energia)</text>
        <text x="260" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">6 CO₂ + 6 H₂O + Luz Solar  ──▶  C₆H₁₂O₆ (Glicose) + 6 O₂</text>
        <rect x="8" y="62" width="504" height="44" rx="8" fill="#eff6ff" stroke="#2563eb"/>
        <text x="260" y="79" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">RESPIRAÇÃO CELULAR (Mitocôndria — libera ATP)</text>
        <text x="260" y="97" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">C₆H₁₂O₆ (Glicose) + 6 O₂  ──▶  6 CO₂ + 6 H₂O + Energia (ATP)</text>
      </svg>`;
    } else if (kind === "celula") {
      svg = `<svg viewBox="0 0 520 112" width="500" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border-radius:8px;">
        <rect x="8" y="8" width="246" height="96" rx="8" fill="#fff7ed" stroke="#ea580c"/>
        <text x="131" y="27" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">PROCARIONTE (Bactérias)</text>
        <text x="131" y="48" text-anchor="middle" font-size="9.5" fill="#334155">• Sem núcleo organizado (DNA solto)</text>
        <text x="131" y="66" text-anchor="middle" font-size="9.5" fill="#334155">• Sem organelas membranosas</text>
        <text x="131" y="84" text-anchor="middle" font-size="9.5" fill="#334155">• Sempre unicelular (Reino Monera)</text>
        <rect x="266" y="8" width="246" height="96" rx="8" fill="#ecfeff" stroke="#0891b2"/>
        <text x="389" y="27" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">EUCARIONTE (Animais, Plantas, Fungos)</text>
        <text x="389" y="48" text-anchor="middle" font-size="9.5" fill="#334155">• Núcleo definido (carioteca)</text>
        <text x="389" y="66" text-anchor="middle" font-size="9.5" fill="#334155">• Mitocôndrias, retículo, complexo de Golgi</text>
        <text x="389" y="84" text-anchor="middle" font-size="9.5" fill="#15803d">• Vegetal: + Parede Celular + Cloroplastos</text>
      </svg>`;
    } else if (kind === "punnett") {
      svg = `<svg viewBox="0 0 340 110" width="320" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border-radius:8px;">
        <rect x="12" y="10" width="120" height="90" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
        <line x1="52" y1="10" x2="52" y2="100" stroke="#94a3b8"/><line x1="92" y1="10" x2="92" y2="100" stroke="#94a3b8"/>
        <line x1="12" y1="40" x2="132" y2="40" stroke="#94a3b8"/><line x1="12" y1="70" x2="132" y2="70" stroke="#94a3b8"/>
        <text x="32" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">Aa×Aa</text>
        <text x="72" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">A</text>
        <text x="112" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">a</text>
        <text x="32" y="59" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">A</text>
        <text x="32" y="89" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">a</text>
        <text x="72" y="59" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">AA</text>
        <text x="112" y="59" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">Aa</text>
        <text x="72" y="89" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">Aa</text>
        <text x="112" y="89" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">aa</text>
        <text x="152" y="38" font-size="11" font-weight="800" fill="#15803d">75% Dominante (AA, Aa)</text>
        <text x="152" y="62" font-size="11" font-weight="800" fill="#dc2626">25% Recessivo (aa)</text>
        <text x="152" y="86" font-size="10" fill="#475569">Proporção fenotípica 3 : 1</text>
      </svg>`;
    } else if (kind === "massas_ar") {
      return renderTable({
        title: v.title || "As 5 Massas de Ar do Brasil",
        headers: ["Massa de Ar", "Origem", "Característica"],
        rows: [
          ["mEc (Equatorial Continental)", "Amazônia (floresta)", "Quente e ÚMIDA (exceção!)"],
          ["mEa (Equatorial Atlântica)", "Oceano Atlântico", "Quente e ÚMIDA"],
          ["mTc (Tropical Continental)", "Região do Chaco (interior)", "Quente e SECA (única seca!)"],
          ["mTa (Tropical Atlântica)", "Oceano Atlântico", "Quente e ÚMIDA"],
          ["mPa (Polar Atlântica)", "Oceano Atlântico Sul", "Fria e ÚMIDA"],
        ]
      });
    } else {
      return "";
    }

    return `
      <div class="visual-card">
        <div class="visual-title">📐 ${esc(v.title || "Esquema Visual")}</div>
        <div class="v-svg-wrap">${svg}</div>
      </div>`;
  }

  function renderVisual(visual) {
    if (!visual || typeof visual !== "object") return "";
    switch (visual.type) {
      case "table": return renderTable(visual);
      case "bar": return renderBar(visual);
      case "line": return renderLine(visual);
      case "formula": return renderFormula(visual);
      case "timeline": return renderTimeline(visual);
      case "diagram": return renderDiagram(visual);
      default: return "";
    }
  }

  global.IFCVisuals = { renderVisual, esc, formatRichText, formatInline };
})(window);
