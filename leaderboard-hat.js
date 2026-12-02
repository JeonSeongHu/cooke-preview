/*
 * 12-02 (user, after the RoboDojo leaderboard's mountain): "the chef's hat". Every model sits on a chef's hat at the
 * height of its pooled team efficiency S in the selected mode. The flag on top is two humans (S = 1); the dashed line is
 * one human alone (S = 0). Flat shapes in the COOK·E logo colours (brown, cookie, tomato, cream, the awning).
 * HAT.draw(svgHost, items, opts): items = [{ id, name, type, S }], sorted or not; opts = { flag, alone }.
 * Badges are keyed by id, so a mode switch slides them to their new height.
 */
window.HAT = (() => {
  const W = 1200, H = 880, CX = 600, BASE = 814;
  const TOP = 86, LOW = 790, SMIN = -2.5, SMAX = 1; // one fixed scale for every mode: S = 100% at the hat's top
  const yOf = (s) => LOW - (Math.max(SMIN, Math.min(SMAX, s)) - SMIN) / (SMAX - SMIN) * (LOW - TOP);
  const BROWN = "#4f3127", TOMATO = "#cf3a2c", CREAM = "#f3ebdd", HAT = "#fdfaf5", SHADE = "#efe6da";
  // 12-02 (user: "refer to these hats, a little taller"; teammate: taller upward): a tall toque, three puffs over a long
  // pleated body and a band, a brown outline with a white sticker edge, as in the logo's flat style.
  const PUFFS = [[456, 262, 104], [744, 262, 104], [600, 214, 128]];
  const SCALLOP = "M380 292 Q456 334 530 296 Q600 346 670 296 Q744 334 820 292";
  const BODY = SCALLOP + " Q834 500 800 720 L400 720 Q366 500 380 292Z";
  const BAND = "M384 708 Q600 728 816 708 L816 792 Q600 814 384 792Z";
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (v) => v.toFixed(2).replace("-", "−");

  // Half the hat's width at height y (for keeping badges on the hat).
  const half = (y) => {
    let h = 0;
    PUFFS.forEach(([x, cy, r]) => { const d = y - cy; if (Math.abs(d) < r) h = Math.max(h, Math.abs(x - CX) + Math.sqrt(r * r - d * d)); });
    if (y >= 292 && y <= 720) h = Math.max(h, y < 500 ? 226 + (y - 292) / 208 * 6 : 232 - (y - 500) / 220 * 32);
    if (y >= 708 && y <= 800) h = Math.max(h, 216);
    return h;
  };
  const pc = (v) => `${Math.round(v * 100)}%`.replace("-", "−");

  const short = (name) => {
    const base = /^π/.test(name) ? "π" : /^MolmoAct/.test(name) ? "M" : name.split(" ").filter((w) => /^[A-Za-z]/.test(w)).pop().slice(0, 2);
    const add = / \+ Planner/.test(name) ? "+P" : / \+ GPT-6 Astra/.test(name) ? "+A" : "";
    return base + add;
  };
  const TONE = { "Agent": ["#fbe1da", "#9f2f1c"], "VLA": ["#dcebf7", "#24577e"], "VLA + planner": ["#d9efe3", "#1d6b49"] };
  const RING = ["#d4a32a", "#9aa1a8", "#b8733e"];

  const scene = () => {
    const awning = Array.from({ length: 20 }, (_, i) => `<path d="M${i * 60} 0h60v10a30 17 0 0 1-60 0z" fill="${i % 2 ? CREAM : TOMATO}"/>`).join("");
    const shapes = (attr) => PUFFS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" ${attr}/>`).join("") + `<path d="${BODY}" ${attr}/><path d="${BAND}" ${attr}/>`;
    const pleats = Array.from({ length: 8 }, (_, i) => { const x = 432 + i * 48; return `<path d="M${CX + (x - CX) * 1.06} ${338 + Math.abs(x - CX) * -0.06} Q${CX + (x - CX) * 1.09} 520 ${x} 704" fill="none" stroke="${BROWN}" stroke-opacity=".26" stroke-width="3" stroke-linecap="round"/>`; }).join("");
    const alone = yOf(0);
    return `
      <defs><filter id="hat-sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="${BROWN}" flood-opacity=".22"/></filter></defs>
      ${awning}
      <rect y="${BASE}" width="${W}" height="${H - BASE}" fill="#6b4532"/><rect y="${BASE}" width="${W}" height="9" fill="#8a5c44"/>
      <ellipse cx="${CX}" cy="${BASE + 3}" rx="262" ry="12" fill="${BROWN}" opacity=".3"/>
      ${shapes(`fill="#fff" stroke="#fff" stroke-width="26" stroke-linejoin="round"`)}
      ${shapes(`fill="${BROWN}" stroke="${BROWN}" stroke-width="12" stroke-linejoin="round"`)}
      ${PUFFS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${HAT}" stroke="${BROWN}" stroke-width="5"/>`).join("")}
      <path d="${BODY}" fill="${HAT}"/>
      <path d="M772 340 Q822 500 792 714 L804 714 Q834 500 818 306Z" fill="${SHADE}" opacity=".8"/>
      ${pleats}
      <path d="${SCALLOP}" fill="none" stroke="${BROWN}" stroke-width="5" stroke-linecap="round"/>
      <path d="${BAND}" fill="${HAT}" stroke="${BROWN}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M392 730 Q600 750 808 730" fill="none" stroke="${BROWN}" stroke-opacity=".45" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/>
      <path d="M392 780 Q600 804 808 780 L808 790 Q600 810 392 790Z" fill="${SHADE}"/>
      <ellipse cx="552" cy="140" rx="44" ry="19" fill="#fff" transform="rotate(-28 552 140)"/>
      <ellipse cx="410" cy="218" rx="27" ry="12" fill="#fff" transform="rotate(-38 410 218)"/>
      <ellipse cx="790" cy="200" rx="15" ry="8" fill="#fff" opacity=".9" transform="rotate(30 790 200)"/>
      <path d="M${CX} ${TOP - 4} V34" stroke="${BROWN}" stroke-width="5" stroke-linecap="round"/>
      <path d="M${CX + 2} 34 L${CX + 54} 47 L${CX + 2} 62Z" fill="${TOMATO}"/>
      <g class="hat-cap"><text x="${CX - 16}" y="54" text-anchor="end">Two humans (H-H) · 100%</text></g>
      <path d="M${CX - half(alone) - 40} ${alone} H${CX + half(alone) + 40}" stroke="${BROWN}" stroke-width="2" stroke-dasharray="7 7" opacity=".55"/>
      <g class="hat-cap"><text x="${CX + half(alone) + 52}" y="${alone + 4}">Human alone (H) · 0%</text></g>
      ${[-1, -2].map((s) => `<g class="hat-tick"><path d="M${CX - half(yOf(s)) - 34} ${yOf(s)} h16" stroke="${BROWN}" stroke-width="1.5" opacity=".35"/><text x="${CX - half(yOf(s)) - 42}" y="${yOf(s) + 4}" text-anchor="end">${pc(s)}</text></g>`).join("")}
      <g class="hat-ms"></g>`;
  };

  // Greedy placement: best model first, as close to the centre line and its true height as the free space allows.
  const place = (items) => {
    const boxes = [], out = [];
    const fits = (b) => boxes.every((o) => b[0] > o[2] || b[2] < o[0] || b[1] > o[3] || b[3] < o[1]);
    items.forEach((it, i) => {
      const r = i === 0 ? 24 : 19, lw = it.name.length * (i === 0 ? 7.6 : 6.7), hw = Math.max(r + 4, lw / 2 + 4);
      const y0 = yOf(it.S);
      let best = null;
      for (const dy of [0, 10, -10, 20, -20, 30, -30, 42, -42, 56, -56, 72, -72]) {
        const y = y0 + dy, lim = Math.max(half(y) - hw - 6, 0);
        for (let k = 0; k <= 60 && !best; k++) {
          const dx = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 14;
          if (Math.abs(dx) > lim) continue;
          const b = [CX + dx - hw, y - r - 3, CX + dx + hw, y + r + 20];
          if (fits(b)) best = { x: CX + dx, y, b };
        }
        if (best) break;
      }
      if (!best) { const x = CX + (i % 2 ? 1 : -1) * (half(y0) + hw); best = { x, y: y0, b: [x - hw, y0 - r, x + hw, y0 + r + 20] }; }
      boxes.push(best.b);
      out.push({ ...it, short: it.short || short(it.name), x: best.x, y: best.y, r, rank: i });
    });
    return out;
  };

  const draw = (host, items, opts = {}) => {
    if (!host.dataset.ready) {
      host.innerHTML = `<svg class="hat-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || "")}">${scene()}</svg>`;
      host.dataset.ready = "1";
    }
    const g = host.querySelector(".hat-ms");
    const placed = place([...items].sort((a, b) => b.S - a.S));
    const seen = new Set();
    placed.forEach((m) => {
      seen.add(m.id);
      let el = g.querySelector(`[data-id="${m.id}"]`);
      const [bg, fg] = TONE[m.type] || ["#eee", BROWN];
      const ring = RING[m.rank];
      const inner = `<title>${esc(m.name)}: S = ${(m.S * 100).toFixed(1).replace("-", "−")}%</title>
        <circle r="${m.r}" fill="${bg}" stroke="${ring || "#fff"}" stroke-width="${ring ? 3.5 : 2.5}" filter="url(#hat-sh)"/>
        <text class="hat-code" y="${m.r > 20 ? 5 : 4.5}" fill="${fg}" font-size="${m.short.length > 2 ? 11 : 13}">${esc(m.short)}</text>
        <text class="hat-name${m.rank === 0 ? " is-top" : ""}" y="${m.r + 15}">${esc(m.name)}</text>`;
      if (!el) {
        el = document.createElementNS("http://www.w3.org/2000/svg", "g");
        el.setAttribute("class", "hat-m"); el.dataset.id = m.id;
        el.style.transform = `translate(${m.x}px, ${BASE + 40}px)`; el.style.opacity = "0";
        g.appendChild(el);
        requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transform = `translate(${m.x}px, ${m.y}px)`; el.style.opacity = "1"; }));
      } else {
        el.style.transform = `translate(${m.x}px, ${m.y}px)`; el.style.opacity = "1";
      }
      el.innerHTML = inner;
      if (m.rank === 0) g.appendChild(el); // the leader is drawn last, on top
    });
    g.querySelectorAll(".hat-m").forEach((el) => { if (!seen.has(el.dataset.id)) el.style.opacity = "0"; });
  };
  return { draw, short };
})();
