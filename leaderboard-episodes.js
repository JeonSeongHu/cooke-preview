/*
 * 12-02 (user, after the RoboDojo leaderboard): click a model (a badge on the chef or a row in a table) to watch its
 * rollouts. Per task, the median rollout of five by team efficiency S in the chosen mode, as the simulator's robot head
 * camera at 4x (leaderboard-rollouts.js; not Isaac renders). A click on a video opens it enlarged.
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

  const card = (t, r, mode) => r
    ? `<figure class="ep-card"><button type="button" class="ep-vid" data-src="${esc(r.src)}" data-poster="${esc(r.poster)}" data-title="${esc(t.name)} · ${esc(modeName(mode))}" aria-label="Enlarge: ${esc(t.name)}">
        <video src="${esc(r.src)}" poster="${esc(r.poster)}" muted loop playsinline preload="none"></video><span class="ep-zoomi" aria-hidden="true">⤢</span></button>
        <figcaption><span class="ep-task">${esc(t.name)}</span><b>Median rollout of five</b></figcaption></figure>`
    : `<figure class="ep-card is-none"><div class="ep-vid"></div><figcaption><span class="ep-task">${esc(t.name)}</span><b>Not run in this mode</b></figcaption></figure>`;
  const cards = (id, mode) => D.tasks.map((t) => card(t, RO[id]?.[t.id]?.[mode], mode)).join("");

  let io = null;
  const observe = (root) => root.querySelectorAll("video").forEach((v) => io.observe(v));
  const open = (id, want) => {
    const m = D.models.find((x) => x.id === id);
    if (!m) return;
    const avail = MODES.filter((k) => D.tasks.some((t) => RO[id]?.[t.id]?.[k]));
    let mode = avail.includes(want) ? want : avail[0];
    dlg.innerHTML = `<div class="ep-in">
      <header class="ep-head"><div><p class="ep-kicker">Rollouts</p><h2 id="ep-title">${esc(m.name)}</h2><p class="ep-sub">${esc(m.org)} · ${esc(m.type)}</p></div>
        <button type="button" class="ep-close" aria-label="Close">×</button></header>
      ${avail.length ? `<section class="ep-sec ep-roll">
        <p class="ep-note">Per task, the median rollout of the five by team efficiency S, seen through the robot's head camera in the simulator, at 4×. Click a video to enlarge it.${avail.length < 4 ? " A VLA alone has no message channel, so it runs with communication off only." : ""}</p>
        <div class="seg is-sm ep-modes" role="group" aria-label="Mode">${avail.map((k) => `<button type="button" data-v="${k}" aria-pressed="${k === mode}">${esc(modeName(k))}</button>`).join("")}</div>
        <div class="ep-grid ep-rgrid">${cards(id, mode)}</div></section>`
        : `<p class="ep-empty">No rollouts of ${esc(m.name)} yet.</p>`}
    </div>`;
    $(".ep-close", dlg).addEventListener("click", () => dlg.close());
    io?.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }), { root: dlg, threshold: 0.35 });
    observe(dlg);
    const seg = $(".ep-modes", dlg);
    seg?.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-v]");
      if (!b || b.dataset.v === mode) return;
      mode = b.dataset.v;
      seg.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const grid = $(".ep-rgrid", dlg);
      grid.querySelectorAll("video").forEach((v) => { io.unobserve(v); v.pause(); });
      grid.innerHTML = cards(id, mode);
      observe(grid);
      history.replaceState(null, "", `#model=${encodeURIComponent(id)}&mode=${mode}`);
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
      <video src="${b.dataset.src}" poster="${b.dataset.poster}" controls autoplay muted loop playsinline></video><p class="ep-ztitle">${b.dataset.title} · median rollout of five</p></div>`;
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
