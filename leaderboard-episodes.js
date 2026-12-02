/*
 * 12-02 (user, after the RoboDojo leaderboard): click a model (a badge on the chef or a row in a table) to watch its
 * episodes. A dialog gathers every clip the project page already shows for that model:
 *   - full episodes: 02 Rollout Episodes (Isaac Sim renders) and the real-world player,
 *   - failures: 04 Robot Failures (sim and real) and the real-only failures,
 *   - contributions: 05 Robot Contributions.
 * Data: content.js, content-results.js, content-real.js, content-contrib.js (no new media). A link like
 * leaderboard.html#model=astra(&mode=aware-on) opens the dialog for that model. 12-02: the model's own rollouts come first
 * (leaderboard-rollouts.js: the median of five per task and mode, simulator head camera, not Isaac).
 * EPISODES.open(id), EPISODES.count(id).
 */
window.EPISODES = (() => {
  const C = window.CONTENT || {}, D = window.BOARD, RR = window.CONTENT_REAL, CB = window.CONTENT_CONTRIB;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Any spelling of a model on the page -> the leaderboard's model id.
  const idOf = (name) => {
    const n = String(name || "").toLowerCase().replace(/\(vla\)/g, "").trim();
    const add = /\+\s*(gpt-6\s*)?astra/.test(n) ? "+astra" : /\+\s*planner/.test(n) ? "+seq" : "";
    if (/molmoact/.test(n)) return "molmoact2" + add;
    if (/^(π|pi)\s*0\.?5/.test(n)) return "pi05" + add;
    if (/astra/.test(n)) return "astra";
    if (/argon/.test(n)) return "argon";
    if (/opus/.test(n)) return "opus-5.5";
    if (/fable/.test(n)) return "fable-5.2";
    return n;
  };
  const latOf = (mode) => (/latency-aware|aware/.test(mode || "") ? "latency-aware" : "latency-free");
  const commOf = (mode) => (/comm\.?\s*off|silent|-off\b/.test(mode || "") ? "comm. off" : /comm\.?\s*on|talk|-on\b/.test(mode || "") ? "comm. on" : "");
  const typeName = (k) => ((C.failures?.items || []).find((x) => x.key === k) || {}).tab || ({ manip: "Imprecise manipulation", planning: "Insufficient planning", latency: "High inference latency", vla: "VLA baseline" }[k] || k);

  // Collect every clip once, per model.
  const byModel = {};
  const seen = new Set();
  const add = (name, group, c) => {
    if (!c.src || seen.has(group + c.src + idOf(name))) return;
    seen.add(group + c.src + idOf(name));
    (byModel[idOf(name)] ||= { full: [], fail: [], contrib: [] })[group].push(c);
  };
  // 02 full episodes, simulation (one clip per task and mode)
  (C.tasks?.items || []).forEach((t) => Object.entries(t.clips || {}).forEach(([mk, cid]) => {
    const r = (C.rollouts || {})[cid];
    if (!r) return;
    const [lat, comm] = mk.split("-");
    add(r.robot, "full", { src: r.src, poster: r.poster, task: t.name, title: "Full episode", tag: `Sim · 4× · latency-${lat} · comm. ${comm}`, cap: t.line || "" });
  }));
  // 02 full episodes, real world
  (RR?.rollouts?.items || []).forEach((it) => Object.entries(it.clips || {}).forEach(([comm, c]) => {
    add(it.robot, "full", { src: c.src, poster: c.poster, task: it.task, title: "Full episode, real world", tag: `Real · ${c.speed}× · latency-aware · comm. ${comm}`, cap: RR.rollouts.line || "" });
  }));
  // 04 failures with a sim and a real side
  (C.simReal?.items || []).forEach((it) => ["sim", "real"].forEach((side) => {
    const m = it[side];
    if (!m) return;
    const real = side === "real";
    add(m.robot, "fail", { src: m.src, poster: m.poster, task: it.task, title: typeName(it.type), cap: m.note || it.cap,
      rate: real ? 16 / (parseFloat(m.speed) || 16) : 1,
      tag: real ? `Real · 16× · latency-aware${commOf(m.mode) ? " · " + commOf(m.mode) : ""}` : `Sim · 4× · ${latOf(m.mode)}${commOf(m.mode) ? " · " + commOf(m.mode) : ""}` });
  }));
  // 04 real-only failures
  (RR?.failures?.items || []).forEach((it) => add(it.robot, "fail", { src: it.src, poster: it.poster, task: it.task, title: typeName(it.type), cap: it.cap,
    rate: 16 / (it.speed || 16), tag: "Real · 16× · latency-aware" }));
  // 05 contributions
  (CB?.items || []).forEach((it) => {
    const real = it.side === "real";
    add(it.robot, "contrib", { src: it.src, poster: it.poster, task: it.task, title: it.subtask, cap: it.cap, rate: real ? 16 / (it.speed || 16) : 1,
      tag: real ? `Real · 16× · latency-aware${commOf(it.mode) ? " · " + commOf(it.mode) : ""}` : `Sim · ${it.speed}× · ${latOf(it.mode)}${commOf(it.mode) ? " · " + commOf(it.mode) : ""}` });
  });
  const count = (id) => { const m = byModel[id]; return m ? m.full.length + m.fail.length + m.contrib.length : 0; };

  /* ---------- Dialog ---------- */
  const dlg = document.createElement("dialog");
  dlg.className = "ep-dlg";
  dlg.setAttribute("aria-labelledby", "ep-title");
  document.body.appendChild(dlg);
  const GROUPS = [["full", "Full episodes", "The whole episode, from the project page's rollout players."],
    ["fail", "Failures", "From 04 Robot Failures."], ["contrib", "Contributions", "From 05 Robot Contributions: subtasks finished and getting out of the way."]];
  const card = (c) => `<figure class="ep-card"><div class="ep-vid"><video src="${esc(c.src)}" poster="${esc(c.poster)}" muted loop playsinline preload="none" data-rate="${c.rate || 1}" aria-label="${esc(c.task)}: ${esc(c.title)}"></video>${c.tag ? `<span class="ep-tag">${esc(c.tag)}</span>` : ""}</div>
    <figcaption><span class="ep-task">${esc(c.task)}</span><b>${esc(c.title)}</b><span class="ep-cap">${esc(c.cap)}</span></figcaption></figure>`;
  // 12-02 (user): the model's own rollouts first: per task, the median rollout of five by S in the chosen mode, as the
  // simulator's head camera (leaderboard-rollouts.js; not Isaac renders). The project page's clips follow.
  const RO = window.BOARD_ROLLOUTS || {}, L = window.BOARD_COPY || {};
  const MODES = ["free-off", "free-on", "aware-off", "aware-on"];
  const modeName = (k) => (L.modeNames || {})[k] || k;
  const rollCards = (id, mode) => D.tasks.map((t) => {
    const r = RO[id]?.[t.id]?.[mode];
    return r ? card({ src: r.src, poster: r.poster, task: t.name, title: "Median rollout of five", tag: "", cap: "" }) // the clip shows its camera, sim time, 4x and mode itself
      : `<figure class="ep-card is-none"><div class="ep-vid"></div><figcaption><span class="ep-task">${esc(t.name)}</span><b>Not run in this mode</b></figcaption></figure>`;
  }).join("");
  let io = null;
  const observe = (root) => root.querySelectorAll("video").forEach((v) => {
    v.addEventListener("loadedmetadata", () => { v.playbackRate = v.defaultPlaybackRate = parseFloat(v.dataset.rate) || 1; });
    io.observe(v);
  });
  const open = (id, want) => {
    const m = D.models.find((x) => x.id === id);
    if (!m) return;
    const g = byModel[id] || { full: [], fail: [], contrib: [] };
    const n = count(id);
    const avail = MODES.filter((k) => D.tasks.some((t) => RO[id]?.[t.id]?.[k]));
    let mode = avail.includes(want) ? want : avail[0];
    dlg.innerHTML = `<div class="ep-in">
      <header class="ep-head"><div><p class="ep-kicker">Episodes</p><h2 id="ep-title">${esc(m.name)}</h2><p class="ep-sub">${esc(m.org)} · ${esc(m.type)}</p></div>
        <button type="button" class="ep-close" aria-label="Close">×</button></header>
      ${avail.length ? `<section class="ep-sec ep-roll"><h3>Rollouts</h3>
        <p class="ep-note">Per task, the median rollout of the five by team efficiency S, seen through the robot's head camera in the simulator, at 4×.${avail.length < 4 ? " A VLA alone has no message channel, so it runs with communication off only." : ""}</p>
        <div class="seg is-sm ep-modes" role="group" aria-label="Mode">${avail.map((k) => `<button type="button" data-v="${k}" aria-pressed="${k === mode}">${esc(modeName(k))}</button>`).join("")}</div>
        <div class="ep-grid ep-rgrid">${rollCards(id, mode)}</div></section>` : ""}
      ${n ? `<h3 class="ep-from">From the project page <span>${n}</span></h3>` + GROUPS.filter(([k]) => g[k].length).map(([k, title, note]) => `<section class="ep-sec"><h3>${title} <span>${g[k].length}</span></h3><p class="ep-note">${note}</p>
        <div class="ep-grid">${g[k].map(card).join("")}</div></section>`).join("") : ""}
      <p class="ep-more"><a href="index.html#tasks">More on the project page →</a></p>
    </div>`;
    $(".ep-close", dlg).addEventListener("click", () => dlg.close());
    io?.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { v.playbackRate = v.defaultPlaybackRate = parseFloat(v.dataset.rate) || 1; v.play().catch(() => {}); } else v.pause();
    }), { root: dlg, threshold: 0.35 });
    observe(dlg);
    const seg = $(".ep-modes", dlg);
    seg?.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-v]");
      if (!b || b.dataset.v === mode) return;
      mode = b.dataset.v;
      seg.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const grid = $(".ep-rgrid", dlg);
      grid.querySelectorAll("video").forEach((v) => { io.unobserve(v); v.pause(); });
      grid.innerHTML = rollCards(id, mode);
      observe(grid);
      history.replaceState(null, "", `#model=${encodeURIComponent(id)}&mode=${mode}`);
    });
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    history.replaceState(null, "", `#model=${encodeURIComponent(id)}${mode ? `&mode=${mode}` : ""}`);
  };
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // click on the backdrop
  dlg.addEventListener("close", () => {
    io?.disconnect();
    dlg.querySelectorAll("video").forEach((v) => v.pause());
    if (/^#model=/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  });
  const fromHash = () => { const m = /^#model=([^&]+)(?:&mode=([\w-]+))?$/.exec(location.hash); if (m) open(decodeURIComponent(m[1]), m[2]); };
  window.addEventListener("hashchange", fromHash);
  setTimeout(fromHash, 0);
  return { open, count };
})();
