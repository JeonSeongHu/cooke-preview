/*
 * Leaderboard page (leaderboard.html). Layout after the RoboCasa and RoboMME leaderboards: a header with the counts,
 * track tabs, a mode switch, one table (pooled S, B and W, then one task metric per column), the two human references,
 * notes, and the benchmark, evaluation and submission sections. Numbers: leaderboard-board.js; copy:
 * leaderboard-copy.js; task names and lines: content.js. Rows are sorted by S (the paper does not rank the agents);
 * any column head re-sorts. Always the light theme.
 */
(() => {
  const C = window.CONTENT;
  const D = window.BOARD;
  const L = window.BOARD_COPY;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const num = (v, d = 2) => (v == null ? "–" : v.toFixed(d).replace("-", "−"));
  const pct = (v) => (v == null ? "–" : `${Math.round(v * 100)}%`);
  const sec = (v) => (v == null ? "–" : v < 1 ? v.toFixed(2) : v.toFixed(1));
  const fmt = (k, v) => (k === "W" || k === "C" || k === "D" ? pct(v) : k === "R" ? sec(v) : num(v));
  const IDX = { S: 0, B: 1, W: 2, C: 4, D: 5, R: 6 };
  // 11-30: the pooled block follows the project page's Results table: Team D S · Human B W · Robot C R.
  // 11-30 (user): D and R left out. 12-01 (user): B and W hidden by default (ranking uses S or C); a button in the
  // table head shows them.
  let showBW = false;
  const pool = () => [["team", ["S"]], ...(showBW ? [["human", ["B", "W"]]] : []), ["robot", ["C"]]];
  document.body.dataset.theme = "cream";

  const wordmark = () => `<span class="wm" role="img" aria-label="COOK·E"><svg viewBox="0 0 1400 248" aria-hidden="true">
    <image class="wm-day" href="media/hero_logo.png" width="1400" height="248"/>
    <g class="wm-eye" fill="#fefdfd"><ellipse cx="560.84" cy="97.38" rx="10.82" ry="18.03"/><ellipse cx="635.68" cy="97.38" rx="10.52" ry="18.03"/></g>
  </svg></span>`;
  const seg = (id, label, options, on) => `<div class="seg is-sm" id="${id}" role="group" aria-label="${label}">${options.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === on}">${l}</button>`).join("")}</div>`;
  const typeClass = (t) => ({ "Agent": "is-agent", "VLA": "is-vla", "VLA + planner": "is-plan", "VLA + oracle plan": "is-oracle" }[t] || "");

  const ready = D.models.filter((m) => !m.pending);
  const counts = { all: D.models.length, agents: D.models.filter((m) => m.track === "agents").length, vla: D.models.filter((m) => m.track === "vla").length };

  $("#app").innerHTML = `
    <a class="skip" href="#board">Skip to the leaderboard</a>
    <header class="lb-top"><div class="lb-wrap lb-top-in">
      <a class="lb-home" href="index.html" aria-label="COOK·E project page">${wordmark()}</a>
      <a class="lb-back" href="index.html">← Project page</a>
    </div></header>
    <main>
      <section class="lb-hero"><div class="lb-wrap">
        <p class="lb-kicker">COOK·E</p>
        <h1>Leaderboard</h1>
        <p class="lb-sub">${L.sub}</p>
        <dl class="lb-stats">
          <div><dt>${L.stats.tasks}</dt><dd>${D.tasks.length}</dd></div>
          <div><dt>${L.stats.models}</dt><dd>${ready.length}</dd></div>
          <div><dt>${L.stats.modes}</dt><dd>${D.modes.filter((k) => k !== "avg").length}</dd></div>
          <div><dt>${L.stats.runs}</dt><dd>${D.runs}</dd></div>
        </dl>
        <div class="lb-actions">${L.buttons.map((b) => `<a class="lb-btn${b.primary ? " is-primary" : ""}" href="${b.href}">${b.label}</a>`).join("")}<span class="lb-updated">${L.updated} ${D.updated}</span></div>
      </div></section>

      <section class="lb-board" id="board"><div class="lb-wrap">
        <div class="lb-bar">
          <div class="lb-tabs" role="tablist">${L.tracks.map(([k, l], i) => `<button type="button" role="tab" data-v="${k}" aria-selected="${i === 0}">${l}<span>${counts[k]}</span></button>`).join("")}</div>
          <div class="lb-ctl">
            <label><span>${L.modeLabel}</span>${seg("lb-mode", L.modeLabel, Object.entries(L.modeNames), L.defaultMode)}</label>
            <label><span>${L.rankLabel}</span>${seg("lb-rankby", L.rankLabel, L.ranks, "S")}</label>
          </div>
        </div>
        <div class="lb-card"><div class="lb-scroll"><table class="lb-table" id="lb-table"></table></div></div>
        <ul class="lb-notes">${L.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
      </div></section>

      <section class="lb-about"><div class="lb-wrap lb-about-grid">
        ${L.sections.map((s, i) => `<article class="lb-sec" id="${s.id}">
          <p class="lb-no">${String(i + 1).padStart(2, "0")}</p>
          <h2>${s.title}${s.tag ? ` <span class="lb-tag">${s.tag}</span>` : ""}</h2>
          ${s.body ? `<p>${s.body}</p>` : ""}
          ${s.tasks ? `<ul class="lb-taskchips">${C.tasks.items.map((t) => `<li><b>${t.name}</b><span>${t.behavior}</span></li>`).join("")}</ul>` : ""}
          ${s.items ? `<dl class="lb-defs">${s.items.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
        </article>`).join("")}
      </div></section>
    </main>
    <footer class="lb-foot"><div class="lb-wrap">${wordmark()}<p>${C.resources.footer}</p></div></footer>`;

  /* ---------- Table ---------- */
  const table = $("#lb-table");
  let track = "all";
  let mode = L.defaultMode;
  let metric = "S";
  let sort = { key: "S", dir: "desc" };

  const helps = (c) => c && c[0] > 0 && c[1] < 1;

  const valueOf = (m, key) => {
    const c = m.modes[mode];
    if (!c) return null;
    if (key in IDX) return c.all ? c.all[IDX[key]] : null;
    const t = c.tasks[key];
    return t ? t[IDX[metric]] : null;
  };
  const better = (key) => (["S", "C", "D"].includes(key in IDX ? key : metric) ? "desc" : "asc");

  const head = (key, label, extra = "") => {
    const on = sort.key === key;
    const arrow = on ? (sort.dir === "asc" ? "↑" : "↓") : "";
    return `<th scope="col" class="lb-num${extra}" aria-sort="${on ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}"><button type="button" data-key="${key}" title="${L.sortHint}">${label}<i aria-hidden="true">${arrow}</i></button></th>`;
  };

  const draw = () => {
    const POOL = pool(), np = POOL.flatMap(([, ks]) => ks).length;
    if (!showBW && (sort.key === "B" || sort.key === "W")) { sort = { key: "S", dir: "desc" }; metric = "S"; syncRank(); }
    const rows = D.models.filter((m) => track === "all" || m.track === track);
    const has = rows.filter((m) => !m.pending && m.modes[mode]);
    const rest = rows.filter((m) => !has.includes(m));
    has.sort((x, y) => {
      const a = valueOf(x, sort.key), b = valueOf(y, sort.key);
      if (a == null) return 1;
      if (b == null) return -1;
      if (a === b && sort.key !== "S") return (valueOf(y, "S") ?? -99) - (valueOf(x, "S") ?? -99); // ties (often C = 0%): higher S first
      return (sort.dir === "asc" ? 1 : -1) * (a - b);
    });
    const H = L.heads;
    const tcount = D.tasks.length;
    const model = (m, i) => `<td class="lb-rank">${i == null ? "" : i < 3 ? `<span class="lb-medal">${i + 1}</span>` : i + 1}</td>
      <th scope="row" class="lb-model"><b>${m.name}</b><span>${m.org}${m.open ? ` <em class="lb-open">${L.cols.open}</em>` : ""}</span></th>
      <td class="lb-type"><span class="lb-badge ${typeClass(m.type)}">${m.type}</span></td>`;
    const body = has.map((m, i) => {
      const c = m.modes[mode];
      const all = c.all;
      return `<tr${i < 3 ? ` class="is-top is-top${i + 1}"` : ""}>${model(m, i)}
        ${POOL.map(([, ks], gi) => ks.map((k, j) => { const v = all && all[IDX[k]]; const cls = `lb-num${k === "S" ? " lb-s" : ""}${j === 0 ? " lb-g" : ""}${helps(all) ? " is-help" : ""}`; return `<td class="${cls}">${k === "S" ? `<span>${num(v)}</span>` : fmt(k, v)}</td>`; }).join("")).join("")}
        ${D.tasks.map((t) => { const v = c.tasks[t.id]; const g = t === D.tasks[0] ? " lb-g" : ""; return v ? `<td class="lb-num lb-t${g}${helps(v) ? " is-help" : ""}" title="${v[3]} runs">${fmt(metric, v[IDX[metric]])}</td>` : `<td class="lb-num lb-t lb-na${g}">${L.pendingTask}</td>`; }).join("")}
      </tr>`;
    }).join("");
    const muted = rest.map((m) => `<tr class="lb-off">${model(m, null)}<td colspan="${np + tcount}" class="lb-offnote">${m.pending ? L.pending : L.notRun}</td></tr>`).join("");
    const hhB = D.refs.hhB;
    const ref = (name, vals, per) => `<tr class="lb-ref"><td class="lb-rank"></td><th scope="row" class="lb-model"><b>${name}</b></th><td class="lb-type"></td>
      ${POOL.flatMap(([, ks]) => ks).map((k, j, arr) => `<td class="lb-num${k === "S" ? " lb-s" : ""}${["S", "B", "C"].includes(k) ? " lb-g" : ""}">${k === "S" ? `<span>${num(vals.S)}</span>` : vals[k] == null ? "–" : fmt(k, vals[k])}</td>`).join("")}
      ${D.tasks.map((t, i) => `<td class="lb-num lb-t${i ? "" : " lb-g"}">${per(t.id)}</td>`).join("")}</tr>`;
    // Fixed column widths (leaderboard.css): the model column takes what is left, so the table never outgrows its card.
    const cols = `<colgroup><col class="c-rank"><col class="c-model"><col class="c-type"><col class="c-s">${showBW ? '<col class="c-b"><col class="c-w">' : ""}<col class="c-c">${D.tasks.map(() => '<col class="c-t">').join("")}</colgroup>`;
    table.innerHTML = `<caption>${L.modeNames[mode]}</caption>${cols}
      <thead>
        <tr class="lb-groups"><th colspan="3" class="lb-bwcell"><button type="button" class="lb-bw" aria-pressed="${showBW}">${showBW ? L.hideBW : L.showBW}</button></th>${POOL.map(([g, ks]) => `<th colspan="${ks.length}" scope="colgroup" class="lb-g">${L.cols[g]}</th>`).join("")}<th colspan="${tcount}" scope="colgroup" class="lb-gap-l lb-t lb-g">${L.cols.tasks} · ${H[metric][2]} ${metric} ${H[metric][1]}</th></tr>
        <tr>
          <th scope="col" class="lb-rank">${L.cols.n}</th><th scope="col" class="lb-model">${L.cols.model}</th><th scope="col" class="lb-type">${L.cols.type}</th>
          ${POOL.flatMap(([, ks]) => ks).map((k, j, arr) => head(k, `${H[k][0]} <small>${H[k][1]}</small>`, ["S", "B", "C"].includes(k) ? " lb-g" : "")).join("")}
          ${D.tasks.map((t, j) => head(t.id, t.name, j === 0 ? " lb-gap-l lb-t lb-g" : " lb-t")).join("")}
        </tr>
      </thead>
      <tbody class="lb-refs">
        <tr class="lb-refhead"><th colspan="${3 + np + tcount}" scope="rowgroup">${L.refs.title}</th></tr>
        ${ref(L.refs.h, { S: 0, B: 1, W: 0 }, () => fmt(metric, { S: 0, B: 1, W: 0 }[metric] ?? null))}
        ${ref(L.refs.hh, { S: 1, B: hhB.all, W: 0 }, (k) => fmt(metric, { S: 1, B: hhB[k], W: 0 }[metric] ?? null))}
      </tbody>
      <tbody>${body}${muted}</tbody>`;
  };

  table.addEventListener("click", (e) => {
    if (e.target.closest(".lb-bw")) { showBW = !showBW; draw(); $(".lb-bw", table).focus(); return; }
    const b = e.target.closest("button[data-key]");
    if (!b) return;
    const key = b.dataset.key;
    sort = sort.key === key ? { key, dir: sort.dir === "asc" ? "desc" : "asc" } : { key, dir: better(key) };
    if (key === "S" || key === "C") metric = key;
    syncRank();
    draw();
    $(`button[data-key="${key}"]`, table).focus();
  });
  const segment = (el, onChange) => el.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("button", el).forEach((x) => x.setAttribute("aria-pressed", x === b));
    onChange(b.dataset.v);
  });
  // 11-30: "Rank by" S or C sorts the rows best first; a click on a column head updates the switch.
  const syncRank = () => $$("#lb-rankby button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.v === sort.key)));
  segment($("#lb-rankby"), (v) => { sort = { key: v, dir: "desc" }; metric = v; draw(); }); // the per-task columns show the ranked metric
  segment($("#lb-mode"), (v) => { mode = v; draw(); });
  // 11-30 (user): no "Task columns" switch; the per-task columns always show S.
  $(".lb-tabs").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $$(".lb-tabs button").forEach((x) => x.setAttribute("aria-selected", x === b));
    track = b.dataset.v;
    draw();
  });
  draw();
})();
