/*
 * Leaderboard page (leaderboard.html). Layout after the RoboCasa and RoboMME leaderboards: a header with the counts,
 * track tabs, a mode switch, one table (partner score P, pooled S, C, optional B and W and per-task columns) with the
 * two human references in place, notes, and the benchmark, evaluation and submission sections. Numbers:
 * leaderboard-board.js; order and P: leaderboard-rank.js; copy: leaderboard-copy.js; task names and lines: content.js.
 * 12-02 (user): two tables side by side, ranked by S and by C (the paper does not rank the agents); per-task columns
 * behind a switch. 12-02 later (user): one table, ranked by P by default; a click on a metric head re-ranks by that
 * metric; the references sit where their value puts them, without a rank. Always the light theme.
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
  // 12-02 (user): every metric in percent. S x 100 (H = 0%, H-H = 100%, below 0% = worse than one human alone),
  // B x 100 (H = 100%), C and W are shares already; one decimal.
  const pc1 = (v) => (v == null ? "–" : `${(Math.abs(v) < 5e-4 ? 0 : v * 100).toFixed(1).replace("-", "−")}%`);
  // P is a score, not a share: two decimals below 100, none from 100 (H-H = 100).
  const fmtP = (v) => (v == null ? "–" : v < 100 ? v.toFixed(2) : v.toFixed(0));
  const fmt = (k, v) => (k === "R" ? sec(v) : k === "P" ? fmtP(v) : pc1(v));
  const R = window.BOARD_RANK;
  const IDX = R.IDX;
  // 11-30: the pooled block follows the project page's Results table: Team D S · Human B W · Robot C R.
  // 11-30 (user): D and R left out. 12-01 (user): B and W hidden by default (ranking uses S or C); a button in the
  // table head shows them. 12-02 (user): the partner score P first.
  let showBW = false;
  const pool = () => [["partner", ["P"]], ["team", ["S"]], ...(showBW ? [["human", ["B", "W"]]] : []), ["robot", ["C"]]];
  const groupFirst = (k) => ["P", "S", "B", "C"].includes(k); // the first column of each group: a line before it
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
            <label><span>${L.showLabel}</span><span class="lb-toggles"><button type="button" class="lb-bw" id="lb-tasks" aria-pressed="false">${L.showTasks}</button><button type="button" class="lb-bw" id="lb-bwbtn" aria-pressed="false">${L.showBW}</button></span></label>
          </div>
        </div>
        <figure class="lb-hatcard"><figcaption class="lb-hathead"><div><h2>${L.hat.title}</h2><p id="lb-hatsub"></p></div><span class="lb-hatdate">${D.updated}</span></figcaption><div id="lb-hat"></div></figure>
        <div class="lb-split lb-merged" id="lb-split"><div class="lb-half"><h3 class="lb-rankhead" id="lb-rankhead"></h3>
          <p class="lb-refnote">${L.refs.note}</p>
          <div class="lb-card"><div class="lb-scroll"><table class="lb-table" id="lb-table"></table></div></div></div></div>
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
  let track = "all";
  let mode = L.defaultMode;
  let showTasks = false; // 12-02 (user): the per-task columns make the table wide; hidden until asked for
  // 12-02 (user): one table, ranked by P by default; a click on a metric head re-ranks by it (P, S, C best = highest,
  // B, W best = lowest; ties by S). The order is kept across modes and tracks.
  let sortKey = "P";

  const helps = (c) => c && c[0] > 0 && c[1] < 1;
  const H = L.heads;
  const rankTitle = (k) => (L.ranks.find(([x]) => x === k) || [k, `Ranked by ${k}`])[1];
  // A sortable metric head: a button; the head of the current order carries aria-sort and the tint.
  const head = (k, key) => {
    const on = k === key;
    return `<th scope="col" class="lb-num${groupFirst(k) ? " lb-g" : ""}${on ? " is-rank" : ""}"${on ? ` aria-sort="${R.DIR[k] > 0 ? "descending" : "ascending"}"` : ""}><button type="button" class="lb-sortbtn" data-sort="${k}" title="${L.sortHint}"><span class="lb-h${H[k][2] ? "" : " lb-hfull"}">${H[k][2] ? `<span class="lb-hname">${H[k][2]}</span>` : ""}${H[k][0]} <small>${H[k][1]}</small></span></button></th>`;
  };
  // A pooled value: S and P in a span. 12-02 (user): P = 0 is a number like any other P ("0.00"),
  // muted, with the reason in its tooltip.
  const pooled = (k, v, cls) => {
    const p0 = k === "P" && v === 0;
    return `<td class="${cls}${p0 ? " lb-p0" : ""}"${p0 ? ` title="${L.noContributionHint}"` : ""}>${k === "S" || k === "P" ? `<span>${fmt(k, v)}</span>` : fmt(k, v)}</td>`;
  };

  const drawTable = () => {
    const table = $("#lb-table"), key = sortKey;
    const POOL = pool(), KEYS = POOL.flatMap(([, ks]) => ks), np = KEYS.length;
    const TASKS = showTasks ? D.tasks : [];
    const tcount = TASKS.length;
    const rows = R.order({ models: D.models, mode, key, track, hhB: D.refs.hhB, modes: D.modes });
    const model = (m, i) => `<td class="lb-rank">${i == null ? "" : i < 3 ? `<span class="lb-medal">${i + 1}</span>` : i + 1}</td>
      <th scope="row" class="lb-model"><b>${m.name}</b><span>${m.org}${m.open ? ` <em class="lb-open">${L.cols.open}</em>` : ""}</span></th>
      <td class="lb-type"><span class="lb-badge ${typeClass(m.type)}">${m.type}</span></td>`;
    const modelRow = ({ m, cells, rank }) => {
      const i = rank - 1, all = cells.all;
      return `<tr data-id="${m.id}" title="Watch ${m.name}'s episodes"${i < 3 ? ` class="is-top is-top${i + 1}"` : ""}>${model(m, i)}
        ${KEYS.map((k) => pooled(k, R.valueOfCell(all, k), `lb-num${k === key ? " lb-s is-rank" : ""}${groupFirst(k) ? " lb-g" : ""}${helps(all) ? " is-help" : ""}`)).join("")}
        ${TASKS.map((t) => {
          const v = cells.tasks && cells.tasks[t.id], g = t === TASKS[0] ? " lb-g" : "";
          if (!v) return `<td class="lb-num lb-t lb-na${g}">${L.pendingTask}</td>`;
          const x = R.valueOfCell(v, key);
          return `<td class="lb-num lb-t${g}${helps(v) ? " is-help" : ""}${key === "P" && x === 0 ? " lb-p0" : ""}" title="${v[3]} runs">${fmt(key, x)}</td>`;
        }).join("")}
      </tr>`;
    };
    const offRow = ({ m }) => `<tr class="lb-off" data-id="${m.id}">${model(m, null)}<td colspan="${np + tcount}" class="lb-offnote">${m.pending ? L.pending : L.notRun}</td></tr>`;
    // 12-02 (user): the references sit among the models where their value puts them, drawn apart and without a rank.
    // 12-02 (user): the reference's C cell reads "–" (robot contribution has no meaning for two humans); its C
    // value (50%) still places the row when the table is ranked by C.
    const refShown = (k, x) => (k === "C" || x == null ? "–" : fmt(k, x));
    const refRow = ({ ref, v }) => `<tr class="lb-ref lb-inplace"><td class="lb-rank"></td><th scope="row" class="lb-model"><b>${ref === "h" ? L.refs.h : L.refs.hh}</b></th><td class="lb-type"><span class="lb-reftag">${L.refs.tag}</span></td>
      ${KEYS.map((k) => `<td class="lb-num${k === "S" || k === "P" ? " lb-s" : ""}${k === key ? " is-rank" : ""}${groupFirst(k) ? " lb-g" : ""}">${(k === "S" || k === "P") && v[k] != null ? `<span>${refShown(k, v[k])}</span>` : refShown(k, v[k])}</td>`).join("")}
      ${TASKS.map((t, i) => `<td class="lb-num lb-t${i ? "" : " lb-g"}">${refShown(key, R.refValues(ref, D.refs.hhB, t.id)[key] ?? null)}</td>`).join("")}</tr>`;
    const body = rows.map((r) => (r.kind === "model" ? modelRow(r) : r.kind === "ref" ? refRow(r) : offRow(r))).join("");
    // Column widths: leaderboard.css ("column widths"); Model or the task columns take what is left.
    const cols = `<colgroup><col class="c-rank"><col class="c-model"><col class="c-type"><col class="c-p"><col class="c-s">${showBW ? '<col class="c-b"><col class="c-w">' : ""}<col class="c-c">${TASKS.map(() => '<col class="c-t">').join("")}</colgroup>`;
    // The column counts for the table's minimum width (leaderboard.css, "column widths").
    table.style.setProperty("--lb-np", np);
    table.style.setProperty("--lb-nt", tcount);
    $("#lb-rankhead").innerHTML = `${rankTitle(key)} <small>${H[key][1]}</small>`;
    table.innerHTML = `<caption>${L.modeNames[mode]}</caption>${cols}
      <thead>
        <tr class="lb-groups"><th colspan="3"></th>${POOL.map(([, ks]) => `<th colspan="${ks.length}" scope="colgroup" class="lb-g"></th>`).join("")}${tcount ? `<th colspan="${tcount}" scope="colgroup" class="lb-gap-l lb-t lb-g">${L.cols.tasks} · ${H[key][2] ? `${H[key][2]} ${key}` : H[key][0]} ${H[key][1]}</th>` : ""}</tr>
        <tr>
          <th scope="col" class="lb-rank">${L.cols.n}</th><th scope="col" class="lb-model">${L.cols.model}</th><th scope="col" class="lb-type">${L.cols.type}</th>
          ${KEYS.map((k) => head(k, key)).join("")}
          ${TASKS.map((t, j) => `<th scope="col" class="lb-num${j === 0 ? " lb-gap-l lb-t lb-g" : " lb-t"}"><span class="lb-h">${t.name}</span></th>`).join("")}
        </tr>
      </thead>
      <tbody>${body}</tbody>`;
  };
  // 12-02 (user): the chef's hat (leaderboard-hat.js) follows the track tabs and the mode switch.
  const drawHat = () => {
    if (!window.HAT) return;
    const items = D.models.filter((m) => (track === "all" || m.track === track) && !m.pending && m.modes[mode]?.all)
      .map((m) => ({ id: m.id, name: m.name, type: m.type, S: m.modes[mode].all[IDX.S] }));
    $("#lb-hatsub").textContent = L.hat.sub(items.length, L.modeNames[mode]);
    HAT.draw($("#lb-hat"), items, { label: L.hat.alt });
  };
  // 12-02 (user, after RoboDojo): a click on a model (a table row or a badge on the chef) opens its episodes.
  const openEp = (id) => window.EPISODES && id && EPISODES.open(id, mode === "avg" ? undefined : mode); // opens on the mode shown here
  // A click on a metric head re-ranks the table by it (a button, so Enter and Space work too); the focus stays on it.
  $("#lb-split").addEventListener("click", (e) => {
    const b = e.target.closest("thead button[data-sort]");
    if (b) { sortKey = b.dataset.sort; draw(); $(`#lb-table thead button[data-sort="${sortKey}"]`)?.focus(); return; }
    const tr = e.target.closest("tbody tr[data-id]"); if (tr) openEp(tr.dataset.id);
  });
  $("#lb-hat").addEventListener("click", (e) => { const g = e.target.closest(".hat-m"); if (g) openEp(g.dataset.id); });
  $("#lb-hat").addEventListener("keydown", (e) => { const g = e.target.closest(".hat-m"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openEp(g.dataset.id); } });
  const draw = () => {
    $("#lb-split").classList.toggle("has-tasks", showTasks);
    $("#lb-split").classList.toggle("has-bw", showBW);
    drawTable();
    drawHat();
  };

  // 12-02 (user): two switches above the table, "+ Per task" and "+ B, W".
  const toggle = (id, get, set, on, off) => $(id).addEventListener("click", (e) => {
    set(!get()); e.currentTarget.setAttribute("aria-pressed", String(get())); e.currentTarget.textContent = get() ? on : off; draw();
  });
  toggle("#lb-tasks", () => showTasks, (v) => { showTasks = v; }, L.hideTasks, L.showTasks);
  // Hiding B and W while the table is ranked by one of them goes back to the default order (P).
  toggle("#lb-bwbtn", () => showBW, (v) => { showBW = v; if (!v && (sortKey === "B" || sortKey === "W")) sortKey = "P"; }, L.hideBW, L.showBW);
  const segment = (el, onChange) => el.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("button", el).forEach((x) => x.setAttribute("aria-pressed", x === b));
    onChange(b.dataset.v);
  });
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
