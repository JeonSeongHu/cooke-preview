/*
 * 12-02 try-out (leaderboard-chef.html, not linked): after a mock-up the user shared. A flat chef in the COOK·E logo
 * style (the red smiley as the face, a cookie neckerchief, a tall toque with the logo's robot arm on top) with the models
 * on its apron in rank order, and one table: Overall, team efficiency S and robot contribution C over all five tasks,
 * then Overall per task; human metrics (B, W) behind a button. Every value in percent.
 * "Overall" = the mean of S and C (in percent). It is a page-only summary, not a metric of the paper.
 */
(() => {
  const D = window.BOARD;
  const L = window.BOARD_COPY;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const IDX = { S: 0, B: 1, W: 2, C: 4 };
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pc = (v) => (v == null ? "–" : `${(Math.abs(v) < 5e-4 ? 0 : v * 100).toFixed(1).replace("-", "−")}%`);
  const neg = (v) => (v != null && v < -5e-4 ? " is-neg" : "");
  const overall = (cell) => (cell ? (cell[IDX.S] + cell[IDX.C]) / 2 : null);
  const BROWN = "#4f3127", TOMATO = "#cf3a2c", COOKIE = "#e3a35f", HAT = "#fdfaf5", SHADE = "#efe6da";
  const TONE = { "Agent": ["#fbe1da", "#9f2f1c"], "VLA": ["#dcebf7", "#24577e"], "VLA + planner": ["#d9efe3", "#1d6b49"] };
  const RING = ["#d4a32a", "#9aa1a8", "#b8733e"];
  const short = (name) => {
    const base = /^π/.test(name) ? "π" : /^MolmoAct/.test(name) ? "M" : name.split(" ").filter((w) => /^[A-Za-z]/.test(w)).pop().slice(0, 2);
    return base + (/ \+ Planner/.test(name) ? "+P" : / \+ GPT-6 Astra/.test(name) ? "+A" : "");
  };
  const seg = (id, label, options, on) => `<div class="seg is-sm" id="${id}" role="group" aria-label="${label}">${options.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === on}">${l}</button>`).join("")}</div>`;

  /* ---------- The chef ---------- */
  const chef = () => {
    const W = 1200, H = 820;
    const stripes = Array.from({ length: 50 }, (_, i) => `<path d="M${40 + i * 23} 520 V${H}" />`).join("");
    const chips = [[560, 584], [596, 600], [634, 588], [668, 598], [528, 598]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${BROWN}"/>`).join("");
    const puffs = [[512, 196, 74], [688, 196, 74], [600, 160, 96]];
    const hatBody = "M466 214 Q512 242 556 218 Q600 252 644 218 Q688 242 734 214 L724 352 L476 352Z";
    const hatBand = "M472 340 Q600 356 728 340 L728 398 Q600 416 472 398Z";
    const hatShapes = (a) => puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`).join("") + `<path d="${hatBody}" ${a}/><path d="${hatBand}" ${a}/>`;
    return `<svg class="chef-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A chef in the COOK·E style; the models sit on the apron in rank order, best first.">
      <defs><clipPath id="chef-shirt"><path d="M90 ${H} Q110 610 380 560 Q600 600 820 560 Q1090 610 1110 ${H}Z"/></clipPath>
        <filter id="chef-sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="${BROWN}" flood-opacity=".22"/></filter></defs>
      <circle cx="600" cy="400" r="330" fill="#f2e6d4"/>
      <path d="M90 ${H} Q110 610 380 560 Q600 600 820 560 Q1090 610 1110 ${H}Z" fill="#fbf5ea" stroke="${BROWN}" stroke-width="6"/>
      <g clip-path="url(#chef-shirt)" stroke="#eadcc6" stroke-width="2.5">${stripes}</g>
      <path d="M300 640 Q330 720 316 ${H} M900 640 Q870 720 884 ${H}" fill="none" stroke="${BROWN}" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>
      <path d="M408 618 L792 618 L812 ${H} L388 ${H}Z" fill="#5b3a2b" stroke="${BROWN}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M440 620 L486 560 M760 620 L714 560" stroke="#5b3a2b" stroke-width="20" stroke-linecap="round"/>
      <rect x="520" y="660" width="160" height="64" rx="10" fill="#6b4532"/>
      <path d="M528 672 H672" stroke="#8a5c44" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>
      <circle cx="600" cy="476" r="96" fill="${TOMATO}"/>
      <path d="M552 494 Q600 536 648 494" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>
      <path d="M504 560 Q600 612 696 560 L706 590 Q600 646 494 590Z" fill="${COOKIE}" stroke="${BROWN}" stroke-width="5" stroke-linejoin="round"/>${chips}
      <path d="M676 598 L730 664 L700 668 Z M676 598 L752 640 L734 662 Z" fill="${COOKIE}" stroke="${BROWN}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="680" cy="600" r="17" fill="${COOKIE}" stroke="${BROWN}" stroke-width="5"/>
      ${hatShapes(`fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round"`)}
      ${hatShapes(`fill="${BROWN}" stroke="${BROWN}" stroke-width="10" stroke-linejoin="round"`)}
      ${puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${HAT}" stroke="${BROWN}" stroke-width="5"/>`).join("")}
      <path d="${hatBody}" fill="${HAT}"/>
      ${[500, 538, 576, 624, 662, 700].map((x) => `<path d="M${x + (x - 600) * 0.04} 246 L${x} 340" stroke="${BROWN}" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>`).join("")}
      <path d="M466 214 Q512 242 556 218 Q600 252 644 218 Q688 242 734 214" fill="none" stroke="${BROWN}" stroke-width="5" stroke-linecap="round"/>
      <path d="${hatBand}" fill="${HAT}" stroke="${BROWN}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M480 386 Q600 404 720 386 L720 394 Q600 412 480 394Z" fill="${SHADE}"/>
      <ellipse cx="566" cy="104" rx="30" ry="13" fill="#fff" transform="rotate(-26 566 104)"/>
      <g class="chef-arm">
        <path d="M630 66 L676 22 L728 40" fill="none" stroke="#8d949b" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M630 66 L676 22 L728 40" fill="none" stroke="#c3c8cd" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="612" y="60" width="36" height="14" rx="5" fill="#8d949b"/>
        ${[[630, 66], [676, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#d7dbdf" stroke="#6f767d" stroke-width="4"/><circle cx="${x}" cy="${y}" r="3.5" fill="#6f767d"/>`).join("")}
        <path d="M728 40 q14 -4 18 -18 M728 40 q18 2 26 14" fill="none" stroke="#8d949b" stroke-width="8" stroke-linecap="round"/>
      </g>
      <g class="chef-ms"></g>
    </svg>`;
  };
  const chefModels = (svg, items) => {
    const g = $(".chef-ms", svg);
    const per = Math.min(5, Math.ceil(items.length / 2)) || 1;
    g.innerHTML = items.map((m, i) => {
      const row = Math.floor(i / per), col = i % per, n = Math.min(per, items.length - row * per);
      const span = 1100, x = 50 + span * (col + 0.5) / n - 80, y = 680 + row * 84 + (col % 2 ? 10 : 0);
      const [bg, fg] = TONE[m.type] || ["#eee", BROWN];
      const w = m.name.length * 6.9 + 20, ring = RING[i];
      return `<g transform="translate(${x} ${y})"><title>${esc(m.name)}: Overall ${pc(m.o)}</title>
        <rect x="18" y="-15" width="${w}" height="30" rx="7" fill="#fff" stroke="${BROWN}" stroke-opacity=".18" filter="url(#chef-sh)"/>
        <text class="chef-name" x="${30}" y="5">${esc(m.name)}</text>
        <circle r="24" fill="${bg}" stroke="${ring || "#fff"}" stroke-width="${ring ? 4 : 3}" filter="url(#chef-sh)"/>
        <text class="chef-code" y="5" fill="${fg}" font-size="${m.short.length > 2 ? 12 : 14}">${esc(m.short)}</text></g>`;
    }).join("");
  };

  /* ---------- Page ---------- */
  let track = "all", mode = L.defaultMode, showHuman = false;
  $("#app").innerHTML = `
    <header class="lb-top"><div class="lb-wrap lb-top-in"><a class="lb-back" href="leaderboard.html">← Current leaderboard</a><span class="chef-tag">Try-out</span></div></header>
    <main>
      <section class="lb-board" id="board"><div class="lb-wrap">
        <figure class="chef-card">${chef()}</figure>
        <div class="lb-bar">
          <div class="lb-tabs" role="tablist">${L.tracks.map(([k, l], i) => `<button type="button" role="tab" data-v="${k}" aria-selected="${i === 0}">${l}</button>`).join("")}</div>
          <div class="lb-ctl"><label><span>${L.modeLabel}</span>${seg("lb-mode", L.modeLabel, Object.entries(L.modeNames), L.defaultMode)}</label></div>
        </div>
        <div class="ct-card">
          <div class="ct-top"><button type="button" class="ct-human" aria-pressed="false">Show human metrics</button></div>
          <div class="lb-scroll"><table class="ct-table" id="ct-table"></table></div>
        </div>
        <ul class="lb-notes">
          <li>Every value is in percent. Team efficiency S: 0% matches human alone (H), 100% matches two humans (H-H); below 0% means less progress over time than one human alone. Robot contribution C: the robot's share of the finished task units.</li>
          <li>“Overall” is the mean of S and C, a summary for this page only (not a metric of the paper). Rows are ranked by it.</li>
        </ul>
      </div></section>
    </main>`;

  const draw = () => {
    const rows = D.models.filter((m) => (track === "all" || m.track === track) && !m.pending && m.modes[mode]?.all)
      .map((m) => ({ ...m, c: m.modes[mode], o: overall(m.modes[mode].all), short: short(m.name) }))
      .sort((a, b) => b.o - a.o);
    const off = D.models.filter((m) => (track === "all" || m.track === track) && !rows.some((r) => r.id === m.id));
    chefModels($(".chef-svg"), rows);
    const hm = showHuman ? ["B", "W"] : [];
    const nAll = 3 + hm.length, T = D.tasks;
    const beat = rows.filter((m) => m.c.all[IDX.S] > 0).length;
    const head = `<thead>
      <tr class="ct-groups"><th colspan="2"></th><th colspan="${nAll}" class="ct-g">All five tasks</th><th colspan="${T.length}" class="ct-g">Overall by task</th></tr>
      <tr><th class="ct-rank">Rank</th><th class="ct-model">Partner model</th><th class="ct-num ct-g is-rank">Overall <i>↓</i></th><th class="ct-num">Team efficiency</th><th class="ct-num">Robot contribution</th>
        ${hm.map((k) => `<th class="ct-num">${L.heads[k][2]}</th>`).join("")}
        ${T.map((t, i) => `<th class="ct-num${i ? "" : " ct-g"}">${t.name}</th>`).join("")}</tr></thead>`;
    const ref = (name, icon, s, b) => `<tr class="ct-ref"><td></td><th scope="row" class="ct-model"><span class="ct-ico">${icon}</span><b>${name}</b></th>
      <td class="ct-num ct-g">–</td><td class="ct-num"><b>${pc(s)}</b></td><td class="ct-num">–</td>${hm.map((k) => `<td class="ct-num">${k === "B" ? pc(b) : pc(0)}</td>`).join("")}${T.map((t, i) => `<td class="ct-num${i ? "" : " ct-g"}">–</td>`).join("")}</tr>`;
    const two = `<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><circle cx="16" cy="9" r="2.6"/><path d="M3.5 19c.6-3.6 2.8-5.4 5.5-5.4s4.9 1.8 5.5 5.4M14 14.2c2.6-.3 4.8 1.3 5.6 4.8"/></svg>`;
    const one = `<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.2"/><path d="M6.5 19c.6-3.6 2.8-5.4 5.5-5.4s4.9 1.8 5.5 5.4"/></svg>`;
    const body = rows.map((m, i) => {
      const a = m.c.all;
      return `<tr${i < 3 ? ` class="is-top${i + 1}"` : ""}><td class="ct-rank">${i + 1}</td>
        <th scope="row" class="ct-model"><span class="ct-badge" style="background:${(TONE[m.type] || [])[0]};color:${(TONE[m.type] || [])[1]};${RING[i] ? `box-shadow:0 0 0 3px ${RING[i]}` : ""}">${esc(m.short)}</span>
          <span class="ct-who"><b>${esc(m.name)}</b><span><em class="ct-type">${m.type}</em> ${esc(m.org)}${m.open ? " · Open weights" : ""}</span></span></th>
        <td class="ct-num ct-g is-rank${neg(m.o)}"><b>${pc(m.o)}</b></td><td class="ct-num${neg(a[IDX.S])}">${pc(a[IDX.S])}</td><td class="ct-num"><b>${pc(a[IDX.C])}</b></td>
        ${hm.map((k) => `<td class="ct-num">${pc(a[IDX[k]])}</td>`).join("")}
        ${T.map((t, j) => { const v = overall(m.c.tasks[t.id]); return `<td class="ct-num${j ? "" : " ct-g"}${neg(v)}">${pc(v)}</td>`; }).join("")}</tr>`;
    }).join("");
    const muted = off.map((m) => `<tr class="ct-off"><td class="ct-rank">–</td><th scope="row" class="ct-model"><span class="ct-who"><b>${esc(m.name)}</b><span>${esc(m.org)}</span></span></th><td colspan="${nAll + T.length}">${m.pending ? L.pending : L.notRun}</td></tr>`).join("");
    $("#ct-table").innerHTML = `<caption>${L.modeNames[mode]}</caption>${head}
      <tbody class="ct-refs"><tr class="ct-refhead"><th colspan="${2 + nAll + T.length}">Human baselines</th></tr>
        ${ref("Two humans (H-H)", two, 1, D.refs.hhB.all)}
        <tr class="ct-verdict"><td colspan="${2 + nAll + T.length}">${beat ? `${beat} of ${rows.length} models beat human alone (H) in team efficiency.` : "No model reached human alone (H) in team efficiency."}</td></tr>
        ${ref("Human alone (H)", one, 0, 1)}</tbody>
      <tbody>${body}${muted}</tbody>`;
  };

  $(".ct-human").addEventListener("click", (e) => { showHuman = !showHuman; e.currentTarget.setAttribute("aria-pressed", String(showHuman)); e.currentTarget.textContent = showHuman ? "Hide human metrics" : "Show human metrics"; draw(); });
  $("#lb-mode").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("#lb-mode button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); mode = b.dataset.v; draw(); });
  $(".lb-tabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$(".lb-tabs button").forEach((x) => x.setAttribute("aria-selected", String(x === b))); track = b.dataset.v; draw(); });
  draw();
})();
