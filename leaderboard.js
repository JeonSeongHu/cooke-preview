/*
 * Leaderboard page (leaderboard.html). Layout after the RoboCasa and RoboMME leaderboards: a header with the counts,
 * track tabs, a mode switch, two tables ranked by S and by C (pooled S, C, optional B and W and per-task columns), the two human references,
 * notes, and the benchmark, evaluation and submission sections. Numbers: leaderboard-board.js; copy:
 * leaderboard-copy.js; task names and lines: content.js. 12-02 (user): two tables side by side, ranked by S and by C
 * (the paper does not rank the agents); per-task columns behind a switch. Always the light theme.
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
  const fmt = (k, v) => (k === "R" ? sec(v) : pc1(v));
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
  // 12-02 (user): model rows in the yellow-box design. A round logo per model (a second, small one for the planner
  // or agent paired with a VLA), neutral type chips, plain rank numbers, "Open weights" as text.
  const MARKS = {
    astra: ["openai"], argon: ["gemini"], "opus-5.5": ["claude"], "fable-5.2": ["claude"],
    molmoact2: ["molmo"], "molmoact2+astra": ["molmo", "openai"], "molmoact2+seq": ["molmo", "planner"],
    pi05: ["pi"], "pi05+astra": ["pi", "openai"], "pi05+seq": ["pi", "planner"],
  };
  const mark = (name) => `<img src="media/leaderboard-marks/${name}.svg" alt="" draggable="false">`;
  const brand = (m) => {
    const [main, partner] = MARKS[m.id] || ["policy"];
    return `<span class="lb-brand${partner ? " has-partner" : ""}" data-track="${m.track}" data-model="${m.id}" aria-hidden="true">${mark(main)}${partner ? `<span class="lb-brand-partner">${mark(partner)}</span>` : ""}</span>`;
  };
  const humanMark = (pair) => pair
    ? `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="2.7"/><circle cx="16" cy="8" r="2.7"/><path d="M2.5 18v-1.5c0-2.5 2.2-4.3 5.5-4.3s5.5 1.8 5.5 4.3V18m.5-5.7c.6-.1 1.3-.1 2-.1 3.3 0 5.5 1.8 5.5 4.3V18"/></svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.25"/><path d="M5.5 19v-1.2c0-2.8 2.7-4.8 6.5-4.8s6.5 2 6.5 4.8V19"/></svg>`;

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
        <div class="lb-split" id="lb-split">${L.ranks.map(([k, l]) => `<div class="lb-half"><h3 class="lb-rankhead">${l} <small>${L.heads[k][1]}</small></h3>
          <div class="lb-card"><div class="lb-scroll"><table class="lb-table" data-rank="${k}"></table></div></div></div>`).join("")}</div>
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
  const tables = $$("#lb-split table");
  let track = "all";
  let mode = L.defaultMode;
  let showTasks = false; // 12-02 (user): the per-task columns make the table wide; hidden until asked for

  const helps = (c) => c && c[0] > 0 && c[1] < 1;

  const valueOf = (m, key, metric) => {
    const c = m.modes[mode];
    if (!c) return null;
    if (key in IDX) return c.all ? c.all[IDX[key]] : null;
    const t = c.tasks[key];
    return t ? t[IDX[metric]] : null;
  };
  // 12-02 (user): each table has one fixed order (S or C, best first); its ranked column is marked.
  const head = (key, label, extra, rank) => `<th scope="col" class="lb-num${extra}${key === rank ? " is-rank" : ""}"${key === rank ? ' aria-sort="descending"' : ""}><span class="lb-h">${label}</span></th>`;

  const drawOne = (table) => {
    const metric = table.dataset.rank, sort = { key: metric };
    const POOL = pool(), np = POOL.flatMap(([, ks]) => ks).length;
    const TASKS = showTasks ? D.tasks : [];
    const rows = D.models.filter((m) => track === "all" || m.track === track);
    const has = rows.filter((m) => !m.pending && m.modes[mode]);
    const rest = rows.filter((m) => !has.includes(m));
    has.sort((x, y) => {
      const a = valueOf(x, sort.key, metric), b = valueOf(y, sort.key, metric);
      if (a == null) return 1;
      if (b == null) return -1;
      if (a === b && sort.key !== "S") return (valueOf(y, "S", metric) ?? -99) - (valueOf(x, "S", metric) ?? -99); // ties (often C = 0%): higher S first
      return b - a;
    });
    const H = L.heads;
    const tcount = TASKS.length;
    const model = (m, i) => `<td class="lb-rank">${i == null ? "" : i + 1}</td>
      <th scope="row" class="lb-model"><div class="lb-model-in">${brand(m)}<div class="lb-model-copy"><b>${m.name}</b><span class="lb-model-meta">${m.org.replace(/\s*\u00b7\s*/g, " / ")}${m.open ? " · Open weights" : ""}</span></div></div></th>
      <td class="lb-type"><span class="lb-badge ${typeClass(m.type)}">${m.type}</span></td>`;
    const body = has.map((m, i) => {
      const c = m.modes[mode];
      const all = c.all;
      return `<tr data-id="${m.id}" title="Watch ${m.name}'s episodes"${i < 3 ? ` class="is-top is-top${i + 1}"` : ""}>${model(m, i)}
        ${POOL.map(([, ks], gi) => ks.map((k, j) => { const v = all && all[IDX[k]]; const cls = `lb-num${k === metric ? " lb-s is-rank" : ""}${j === 0 ? " lb-g" : ""}${helps(all) ? " is-help" : ""}`; return `<td class="${cls}">${k === "S" ? `<span>${fmt("S", v)}</span>` : fmt(k, v)}</td>`; }).join("")).join("")}
        ${TASKS.map((t) => { const v = c.tasks[t.id]; const g = t === TASKS[0] ? " lb-g" : ""; return v ? `<td class="lb-num lb-t${g}${helps(v) ? " is-help" : ""}" title="${v[3]} runs">${fmt(metric, v[IDX[metric]])}</td>` : `<td class="lb-num lb-t lb-na${g}">${L.pendingTask}</td>`; }).join("")}
      </tr>`;
    }).join("");
    const muted = rest.map((m) => `<tr class="lb-off" data-id="${m.id}">${model(m, null)}<td colspan="${np + tcount}" class="lb-offnote">${m.pending ? L.pending : L.notRun}</td></tr>`).join("");
    const hhB = D.refs.hhB;
    const noneHelped = !has.some((m) => (m.modes[mode].all?.[IDX.S] ?? 0) > 0);
    const ref = (name, vals, per) => `<tr class="lb-ref"><td class="lb-rank"></td><th scope="row" class="lb-model"><div class="lb-model-in"><span class="lb-human-icon">${humanMark(name === L.refs.hh)}</span><div class="lb-model-copy"><b>${name}</b></div></div></th><td class="lb-type"></td>
      ${POOL.flatMap(([, ks]) => ks).map((k, j, arr) => `<td class="lb-num${k === "S" ? " lb-s" : ""}${k === metric ? " is-rank" : ""}${["S", "B", "C"].includes(k) ? " lb-g" : ""}">${k === "S" ? `<span>${fmt("S", vals.S)}</span>` : vals[k] == null ? "–" : fmt(k, vals[k])}</td>`).join("")}
      ${TASKS.map((t, i) => `<td class="lb-num lb-t${i ? "" : " lb-g"}">${per(t.id)}</td>`).join("")}</tr>`;
    // Fixed column widths (leaderboard.css): the model column takes what is left, so the table never outgrows its card.
    const cols = `<colgroup><col class="c-rank"><col class="c-model"><col class="c-type"><col class="c-s">${showBW ? '<col class="c-b"><col class="c-w">' : ""}<col class="c-c">${TASKS.map(() => '<col class="c-t">').join("")}</colgroup>`;
    table.innerHTML = `<caption>${L.modeNames[mode]}</caption>${cols}
      <thead>
        <tr class="lb-groups"><th colspan="3"></th>${POOL.map(([g, ks]) => `<th colspan="${ks.length}" scope="colgroup" class="lb-g"></th>`).join("")}${tcount ? `<th colspan="${tcount}" scope="colgroup" class="lb-gap-l lb-t lb-g">${L.cols.tasks} · ${H[metric][2]} ${metric} ${H[metric][1]}</th>` : ""}</tr>
        <tr>
          <th scope="col" class="lb-rank">${L.cols.n}</th><th scope="col" class="lb-model">${L.cols.model}</th><th scope="col" class="lb-type">${L.cols.type}</th>
          ${POOL.flatMap(([, ks]) => ks).map((k, j, arr) => head(k, `<span class="lb-hname">${H[k][2]}</span>${H[k][0]} <small>${H[k][1]}</small>`, ["S", "B", "C"].includes(k) ? " lb-g" : "", metric)).join("")}
          ${TASKS.map((t, j) => head(t.id, t.name, j === 0 ? " lb-gap-l lb-t lb-g" : " lb-t", metric)).join("")}
        </tr>
      </thead>
      <tbody class="lb-refs" aria-label="${L.refs.title}">
        ${ref(L.refs.hh, { S: 1, B: hhB.all, W: 0 }, (k) => fmt(metric, { S: 1, B: hhB[k], W: 0 }[metric] ?? null))}
        <tr class="lb-refgap"${noneHelped ? "" : ' aria-hidden="true"'}><td colspan="${3 + np + tcount}">${noneHelped ? L.refs.none : ""}</td></tr>
        ${ref(L.refs.h, { S: 0, B: 1, W: 0 }, () => fmt(metric, { S: 0, B: 1, W: 0 }[metric] ?? null))}
      </tbody>
      <tbody>${body}${muted}</tbody>`;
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
  $("#lb-split").addEventListener("click", (e) => { const tr = e.target.closest("tbody tr[data-id]"); if (tr) openEp(tr.dataset.id); });
  $("#lb-hat").addEventListener("click", (e) => { const g = e.target.closest(".hat-m"); if (g) openEp(g.dataset.id); });
  $("#lb-hat").addEventListener("keydown", (e) => { const g = e.target.closest(".hat-m"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openEp(g.dataset.id); } });
  const draw = () => {
    $("#lb-split").classList.toggle("has-tasks", showTasks);
    $("#lb-split").classList.toggle("has-bw", showBW);
    tables.forEach(drawOne);
    drawHat();
  };

  // 12-02 (user): two switches above the tables, "+ Per task" and "+ B, W"; they apply to both tables.
  const toggle = (id, get, set, on, off) => $(id).addEventListener("click", (e) => {
    set(!get()); e.currentTarget.setAttribute("aria-pressed", String(get())); e.currentTarget.textContent = get() ? on : off; draw();
  });
  toggle("#lb-tasks", () => showTasks, (v) => { showTasks = v; }, L.hideTasks, L.showTasks);
  toggle("#lb-bwbtn", () => showBW, (v) => { showBW = v; }, L.hideBW, L.showBW);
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
