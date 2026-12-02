/*
 * 12-02 (user): the figure above the two tables. History: a chef's hat with the models at their team efficiency S
 * (commit 02e3956), then a flat redrawing of a chef illustration the user shared (e1208c5), then, at the user's request
 * ("use this outline, only change its colours to COOK·E style"), that illustration itself, recoloured by
 * projectpage/build/chef_recolor.py into media/leaderboard_chef.webp; 12-02 later: a new tall-toque chef the user supplied,
 * used as is (media/leaderboard_chef_v3.webp).
 * HAT.draw(host, items, opts): items = [{ id, name, type, S }]; the models sit along the bottom in rank order (S, best
 * first). Badges and text are sized in screen pixels (k = px per unit), so more models fit as small badges.
 */
window.HAT = (() => {
  const W = 1536, H = 1024; // 12-02 (user): the chef illustration the user supplied (projectpage/leadeboard_chef_img.png), used as is
  const BROWN = "#4f3127";
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const short = (name) => {
    const base = /^π/.test(name) ? "π" : /^MolmoAct/.test(name) ? "M" : name.split(" ").filter((w) => /^[A-Za-z]/.test(w)).pop().slice(0, 2);
    return base + (/ \+ Planner/.test(name) ? "+P" : / \+ GPT-6 Astra/.test(name) ? "+A" : "");
  };
  const TONE = { "Agent": ["#fbe1da", "#9f2f1c"], "VLA": ["#dcebf7", "#24577e"], "VLA + planner": ["#d9efe3", "#1d6b49"] };
  const RING = ["#d4a32a", "#9aa1a8", "#b8733e"];


  // 12-02 (user: "the kitchen brigade is not pretty; use this outline, only change its colours to COOK·E style"):
  // the user's illustration itself, recoloured (projectpage/build/chef_recolor.py: the button and the logo badges baked
  // into it painted out; terracotta -> tomato, peach -> cream).
  const scene = () => `
      <defs><filter id="ck-sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="${BROWN}" flood-opacity=".22"/></filter></defs>
      <image href="media/leaderboard_chef_v3.webp?v=20261202b" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/>
      <g class="hat-ms"></g>`;

  // The models sit on the apron and shirt in rank order (best first), left to right, in as many rows as needed.
  const layout = (items, z) => {
    // 12-02 (user: "smaller and compact, like the RoboDojo mountain"): small circles, small names, tight gaps and rows.
    const left = 372, right = W - 372, top = 872, rowH = 2 * z.r + 6 / z.k; // on the flat part of the apron (x 352-1170 at y 880)
    const gap = 6 / z.k, wOf = (m, i) => 2 * (i === 0 ? z.r0 : z.r) + (z.names ? m.name.length * (i === 0 ? z.fs0 : z.fs) * 0.56 + 12 / z.k : 0);
    const rows = [[]]; let x = 0;
    items.forEach((m, i) => {
      const w = wOf(m, i);
      if (rows[rows.length - 1].length && x + w > right - left) { rows.push([]); x = 0; }
      rows[rows.length - 1].push([m, i, w]); x += w + gap;
    });
    const out = [], y0 = Math.min(top, H - z.r - 8 / z.k - (rows.length - 1) * rowH);
    rows.forEach((row, ri) => {
      const total = row.reduce((s, [, , w]) => s + w, 0) + gap * (row.length - 1);
      let cx = W / 2 - total / 2;
      row.forEach(([m, i, w]) => {
        const r = i === 0 ? z.r0 : z.r;
        out.push({ ...m, short: m.short || short(m.name), x: cx + r, y: y0 + ri * rowH, r, rank: i, fs: i === 0 ? z.fs0 : z.fs });
        cx += w + gap;
      });
    });
    return out;
  };

  const draw = (host, items, opts = {}) => {
    host._hat = [items, opts];
    const wpx = host.clientWidth || 1200, k = wpx / W;
    const z = { k, r: Math.max(8.5 / k, 14), r0: Math.max(10.5 / k, 18), fs: 10 / k, fs0: 11 / k, code: 6.5 / k, names: k >= 0.45 };
    const key = k.toFixed(2), first = !host.dataset.key;
    if (host.dataset.key !== key) {
      host.innerHTML = `<svg class="hat-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || "")}">${scene()}</svg>`;
      host.dataset.key = key;
      if (!host._ro) {
        let t = 0;
        host._ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => draw(host, ...host._hat), 120); });
        host._ro.observe(host);
      }
    }
    const g = host.querySelector(".hat-ms");
    const placed = layout([...items].sort((a, b) => b.S - a.S), z);
    const seen = new Set();
    placed.forEach((m) => {
      seen.add(m.id);
      let el = g.querySelector(`[data-id="${m.id}"]`);
      const [bg, fg] = TONE[m.type] || ["#eee", BROWN];
      const ring = RING[m.rank];
      const tw = m.name.length * m.fs * 0.56 + 8 / k;
      const inner = `<title>${m.rank + 1}. ${esc(m.name)}: team efficiency S = ${(m.S * 100).toFixed(1).replace("-", "−")}%</title>
        ${z.names ? `<rect x="${(m.r - 2 / k).toFixed(1)}" y="${(-m.fs * 0.8).toFixed(1)}" width="${(tw + 6 / k).toFixed(1)}" height="${(m.fs * 1.6).toFixed(1)}" rx="${(4 / k).toFixed(1)}" fill="#fff" stroke="${BROWN}" stroke-opacity=".16" stroke-width="${(1 / k).toFixed(1)}" filter="url(#ck-sh)"/>
          <text class="hat-name${m.rank === 0 ? " is-top" : ""}" x="${(m.r + 4 / k).toFixed(1)}" y="${(m.fs * 0.36).toFixed(1)}" style="font-size:${m.fs.toFixed(1)}px">${esc(m.name)}</text>` : ""}
        <circle r="${m.r.toFixed(1)}" fill="${bg}" stroke="${ring || "#fff"}" stroke-width="${((ring ? 2.6 : 2) / k).toFixed(1)}" filter="url(#ck-sh)"/>
        <text class="hat-code" y="${(z.code * 0.36).toFixed(1)}" fill="${fg}" style="font-size:${(m.short.length > 2 ? z.code * 0.85 : z.code).toFixed(1)}px">${esc(m.short)}</text>`;
      const at = `translate(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px)`;
      if (!el) {
        el = document.createElementNS("http://www.w3.org/2000/svg", "g");
        el.setAttribute("class", "hat-m"); el.dataset.id = m.id;
        el.setAttribute("tabindex", "0"); el.setAttribute("role", "button"); el.setAttribute("aria-label", `${m.name}: watch its episodes`);
        g.appendChild(el);
        if (first) {
          el.style.transform = `translate(${m.x.toFixed(1)}px, ${H + 60}px)`; el.style.opacity = "0";
          requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transform = at; el.style.opacity = "1"; }));
        } else { el.style.transform = at; }
      } else { el.style.transform = at; el.style.opacity = "1"; }
      el.innerHTML = inner;
    });
    g.querySelectorAll(".hat-m").forEach((el) => { if (!seen.has(el.dataset.id)) el.style.opacity = "0"; });
  };
  return { draw, short };
})();
