/*
 * 12-02 (user, after the RoboDojo leaderboard): click a model (a badge on the chef or a row in a table) to watch its
 * rollouts: per task the median of five by team efficiency S, or all five (a switch), in the chosen mode, as the simulator's
 * robot head camera at 4x (leaderboard-rollouts.js; not Isaac renders). A click on a video opens it enlarged.
 * 12-02 (user): the project page's clips of the model ("From the project page") are no longer shown here.
 * A link like leaderboard.html#model=astra(&mode=aware-on) opens the dialog. EPISODES.open(id, mode).
 */
window.EPISODES = (() => {
  const D = window.BOARD, RO = window.BOARD_ROLLOUTS || {}, L = window.BOARD_COPY || {};
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MODES = ["free-off", "free-on", "aware-off", "aware-on"];
  const modeName = (k) => (L.modeNames || {})[k] || k;

  const dlg = document.createElement("dialog");
  dlg.className = "ep-dlg";
  dlg.setAttribute("aria-labelledby", "ep-title");
  const zoom = document.createElement("dialog"); // the enlarged video
  zoom.className = "ep-zoom";
  zoom.setAttribute("aria-label", "Enlarged rollout");
  document.body.append(dlg, zoom);

  // 12-02 (user): a switch shows the median rollout per task, or all five (rollout order; the median is marked).
  const card = (t, r, mode, title, med) => r
    ? `<figure class="ep-card${med ? " is-med" : ""}"><button type="button" class="ep-vid" data-src="${esc(r.src)}" data-poster="${esc(r.poster)}" data-title="${esc(t.name)}, ${esc(modeName(mode))}, ${esc(title.toLowerCase())}" aria-label="Enlarge: ${esc(t.name)}, ${esc(title)}">
        <video src="${esc(r.src)}" poster="${esc(r.poster)}" muted loop playsinline preload="none"></video><span class="ep-zoomi" aria-hidden="true">⤢</span>${med ? '<span class="ep-medtag">median</span>' : ""}</button>
        <figcaption><span class="ep-task">${esc(t.name)}</span><b>${esc(title)}</b></figcaption></figure>`
    : `<figure class="ep-card is-none"><div class="ep-vid"></div><figcaption><span class="ep-task">${esc(t.name)}</span><b>Not run in this mode</b></figcaption></figure>`;
  const cards = (id, mode, all) => all
    ? D.tasks.map((t) => { const g = RO[id]?.[t.id]?.[mode];
        return `<div class="ep-row"><p class="ep-rowhead">${esc(t.name)}</p><div class="ep-grid ep-five">${g ? g.runs.map((r, k) => card(t, r, mode, `Rollout ${k + 1}`, k === g.median)).join("") : card(t, null, mode)}</div></div>`; }).join("")
    : `<div class="ep-grid ep-rgrid">${D.tasks.map((t) => { const g = RO[id]?.[t.id]?.[mode]; return card(t, g && g.runs[g.median], mode, "Median rollout of five", false); }).join("")}</div>`;

  // 12-03 (user): the head shows the model's rank by collaboration score and its numbers in the mode shown in the dialog
  // (a model with C = 0.0% takes no rank, as in the table), and both follow the dialog's mode switch.
  const RK = window.BOARD_RANK;
  const pc1 = (v) => (v == null ? "–" : `${(Math.abs(v) < 5e-4 ? 0 : v * 100).toFixed(1).replace("-", "−")}%`);
  const fmtP = (v) => (v == null ? "–" : v < 100 ? v.toFixed(2) : v.toFixed(0));
  const zeroC = (cells) => Math.round((cells?.all?.[RK.IDX.C] ?? 0) * 1000) === 0;
  const rankIn = (id, mode) => {
    if (!RK) return "";
    let n = 0;
    for (const r of RK.order({ models: D.models, mode, key: "P", track: "all", hhB: D.refs.hhB, modes: D.modes })) {
      if (r.kind !== "model") continue;
      if (zeroC(r.cells)) { if (r.m.id === id) return ""; continue; }
      n += 1;
      if (r.m.id === id) return String(n);
    }
    return "";
  };
  const statsIn = (m, mode) => {
    const all = m.modes[mode]?.all, val = (k) => (all && RK ? RK.valueOfCell(all, k) : null);
    const H = L.heads || {};
    return [[(H.P || [])[0] || "Collaboration score", fmtP(val("P"))], [(H.S || [])[2] || "Team efficiency", pc1(val("S"))], [(H.C || [])[2] || "Robot contribution", pc1(val("C"))]];
  };
  const paintHead = (m, mode) => {
    const rk = rankIn(m.id, mode), el = $(".ep-rank", dlg);
    if (el) { el.textContent = rk || "–"; el.classList.toggle("is-none", !rk); el.setAttribute("aria-label", rk ? `Rank ${rk} by collaboration score in this mode` : "Not ranked in this mode"); }
    const dl = $(".ep-stats", dlg);
    if (dl) dl.innerHTML = statsIn(m, mode).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  };
  let io = null;
  const stagger = (root) => root.querySelectorAll(".ep-card").forEach((c, i) => c.style.setProperty("--i", Math.min(i, 12)));
  const observe = (root) => root.querySelectorAll("video").forEach((v) => io.observe(v));
  const open = (id, want, info = {}) => {
    const m = D.models.find((x) => x.id === id);
    if (!m) return;
    const avail = MODES.filter((k) => D.tasks.some((t) => RO[id]?.[t.id]?.[k]?.runs?.length));
    let mode = avail.includes(want) ? want : avail[0], all = false;
    dlg.innerHTML = `<div class="ep-in">
      <header class="ep-head">
        <div class="ep-id"><span class="ep-rank" title="Rank by collaboration score in this mode"></span>${info.brand || (window.COOKE_BRAND ? window.COOKE_BRAND(m) : "")}
          <div><h2 id="ep-title">${esc(m.name)}</h2><p class="ep-sub">${esc(m.org.replace(/\s*\u00b7\s*/g, " / "))}, ${esc(m.type)}</p></div></div>
        <dl class="ep-stats"></dl>
        <button type="button" class="ep-close" aria-label="Close">×</button></header>
      ${avail.length ? `<section class="ep-sec ep-roll">
        <p class="ep-note">Five rollouts per task and mode, seen through the robot's head camera in the simulator, at 4×. “Median” shows the median one by team efficiency S; “All five” shows every rollout. Click a video to enlarge it.${avail.length < 4 ? " A VLA alone has no message channel, so it runs with communication off only." : ""}</p>
        <div class="ep-ctl"><div class="seg is-sm ep-modes" role="group" aria-label="Mode">${avail.map((k) => `<button type="button" data-v="${k}" aria-pressed="${k === mode}">${esc(modeName(k))}</button>`).join("")}</div>
        <div class="seg is-sm ep-all" role="group" aria-label="Rollouts"><button type="button" data-a="0" aria-pressed="true">Median</button><button type="button" data-a="1" aria-pressed="false">All five</button></div></div>
        <div class="ep-body">${cards(id, mode, all)}</div></section>`
        : `<p class="ep-empty">No rollouts of ${esc(m.name)} yet.</p>`}
    </div>`;
    $(".ep-close", dlg).addEventListener("click", () => dlg.close());
    stagger(dlg);
    paintHead(m, mode);
    io?.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }), { root: dlg, threshold: 0.35 });
    observe(dlg);
    const redraw = () => {
      const body = $(".ep-body", dlg);
      body.querySelectorAll("video").forEach((v) => { io.unobserve(v); v.pause(); });
      body.innerHTML = cards(id, mode, all);
      stagger(body);
      paintHead(m, mode);
      observe(body);
      history.replaceState(null, "", `#model=${encodeURIComponent(id)}&mode=${mode}`);
    };
    const seg = $(".ep-modes", dlg);
    seg?.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-v]");
      if (!b || b.dataset.v === mode) return;
      mode = b.dataset.v;
      seg.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      redraw();
    });
    const segA = $(".ep-all", dlg);
    segA?.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-a]");
      if (!b || (b.dataset.a === "1") === all) return;
      all = b.dataset.a === "1";
      segA.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      redraw();
    });
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    history.replaceState(null, "", `#model=${encodeURIComponent(id)}${mode ? `&mode=${mode}` : ""}`);
  };

  // A click on a rollout opens it enlarged, from where the small one is, with controls.
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) { dlg.close(); return; } // the backdrop
    const b = e.target.closest("button.ep-vid");
    if (!b) return;
    const small = b.querySelector("video");
    zoom.innerHTML = `<div class="ep-zin"><button type="button" class="ep-close" aria-label="Close">×</button>
      <video src="${b.dataset.src}" poster="${b.dataset.poster}" controls autoplay muted loop playsinline></video><p class="ep-ztitle">${b.dataset.title}, median rollout of five</p></div>`;
    const big = $("video", zoom);
    big.addEventListener("loadedmetadata", () => { if (small && small.currentTime) big.currentTime = small.currentTime; }, { once: true });
    $(".ep-close", zoom).addEventListener("click", () => zoom.close());
    zoom.showModal();
  });
  zoom.addEventListener("click", (e) => { if (e.target === zoom) zoom.close(); });
  zoom.addEventListener("close", () => { $("video", zoom)?.pause(); zoom.innerHTML = ""; });
  dlg.addEventListener("close", () => {
    io?.disconnect();
    dlg.querySelectorAll("video").forEach((v) => v.pause());
    if (/^#model=/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  });
  const fromHash = () => { const m = /^#model=([^&]+)(?:&mode=([\w-]+))?$/.exec(location.hash); if (m) open(decodeURIComponent(m[1]), m[2]); };
  window.addEventListener("hashchange", fromHash);
  setTimeout(fromHash, 0);
  return { open };
})();
