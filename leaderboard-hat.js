/*
 * 12-02 (user): the figure above the two tables. First a chef's hat (models at their team efficiency S); then, at the
 * user's request, a chef after an illustration they shared (a robot mouse on a puffy toque, a faceless chef, a
 * neckerchief, an apron, a striped shirt; the models along the bottom), redrawn flat in the COOK·E logo colours: the
 * apron brown like the letters, the head a chocolate-chip cookie like the first O, the neckerchief tomato like the
 * second O, the mouse metal like the logo's robot arm. Brown outline with a white edge, as in the logo.
 * HAT.draw(host, items, opts): items = [{ id, name, type, S }]; the models sit on the apron in rank order (S, best first).
 * Badges and text are sized in screen pixels (k = px per unit), so more models fit as small badges, as on RoboDojo.
 * The chef's-hat version is in git history (commit 02e3956).
 */
window.HAT = (() => {
  const W = 2000, H = 1000;
  const BROWN = "#4f3127", APRON = "#5b3a2b", TOMATO = "#cf3a2c", COOKIE = "#e3a35f", CREAM = "#fdfaf5", SHIRT = "#fbf3e6";
  const METAL = "#c3c8cd", METAL_D = "#8d949b";
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const short = (name) => {
    const base = /^π/.test(name) ? "π" : /^MolmoAct/.test(name) ? "M" : name.split(" ").filter((w) => /^[A-Za-z]/.test(w)).pop().slice(0, 2);
    return base + (/ \+ Planner/.test(name) ? "+P" : / \+ GPT-6 Astra/.test(name) ? "+A" : "");
  };
  const TONE = { "Agent": ["#fbe1da", "#9f2f1c"], "VLA": ["#dcebf7", "#24577e"], "VLA + planner": ["#d9efe3", "#1d6b49"] };
  const RING = ["#d4a32a", "#9aa1a8", "#b8733e"];

  const PUFFS = [[760, 400, 115], [1240, 400, 115], [880, 320, 125], [1120, 320, 125], [1000, 285, 135]];
  const BRIM = "M700 470 Q1000 395 1300 470 Q1312 540 1230 570 Q1000 612 770 570 Q690 540 700 470Z";
  const HEAD = "M878 520 L1122 520 L1122 646 Q1122 694 1062 704 L938 704 Q878 694 878 646Z";
  const SHIRT_P = "M40 1000 Q70 712 560 664 Q1000 704 1440 664 Q1930 712 1960 1000Z";
  const APRON_P = "M650 760 Q1000 744 1350 760 L1505 1000 L495 1000Z";
  const SCARF = "M858 688 Q1000 742 1142 688 L1154 728 Q1000 792 846 728Z";

  const scene = () => {
    const edge = (d, w = 22) => `<path d="${d}" fill="#fff" stroke="#fff" stroke-width="${w}" stroke-linejoin="round"/>`;
    const stripes = Array.from({ length: 74 }, (_, i) => `<path d="M${40 + i * 26} 640 Q${40 + i * 26 + (i * 26 + 40 - 1000) * 0.06} 820 ${40 + i * 26} 1000"/>`).join("");
    const chips = [[924, 590, 9], [988, 620, 8], [1050, 584, 9], [1086, 642, 7], [948, 664, 7], [1016, 670, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${BROWN}"/>`).join("");
    const puffs = (a) => PUFFS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`).join("");
    const rivets = [[970, 92], [1006, 84], [1044, 92], [1066, 120], [986, 150], [1040, 152]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${METAL_D}"/>`).join("");
    return `
      <defs>
        <clipPath id="ck-shirt"><path d="${SHIRT_P}"/></clipPath>
        <filter id="ck-sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="${BROWN}" flood-opacity=".22"/></filter>
      </defs>
      <rect width="${W}" height="${H}" fill="#f8efe2"/>
      <circle cx="1000" cy="440" r="470" fill="#f2e3cd"/>
      ${edge(SHIRT_P, 20)}
      <path d="${SHIRT_P}" fill="${SHIRT}" stroke="${BROWN}" stroke-width="7" stroke-linejoin="round"/>
      <g clip-path="url(#ck-shirt)" fill="none" stroke="#ead9bf" stroke-width="3">${stripes}</g>
      <path d="M190 1000 Q236 878 420 836 M1810 1000 Q1764 878 1580 836" fill="none" stroke="${BROWN}" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/>
      <path d="M700 772 L812 668 M1300 772 L1188 668" stroke="${BROWN}" stroke-width="44" stroke-linecap="round"/>
      <path d="M700 772 L812 668 M1300 772 L1188 668" stroke="${APRON}" stroke-width="32" stroke-linecap="round"/>
      <path d="${APRON_P}" fill="${APRON}" stroke="${BROWN}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M676 790 Q1000 776 1324 790" fill="none" stroke="#8a5c44" stroke-width="3" stroke-dasharray="4 9" stroke-linecap="round"/>
      ${edge(HEAD)}
      <path d="${HEAD}" fill="${COOKIE}" stroke="${BROWN}" stroke-width="7" stroke-linejoin="round"/>${chips}
      <path d="M1122 600 a16 16 0 0 0 -2 30 a14 14 0 0 0 2 24" fill="#f8efe2" stroke="${BROWN}" stroke-width="6" stroke-linejoin="round"/>
      ${edge(SCARF)}
      <path d="${SCARF}" fill="${TOMATO}" stroke="${BROWN}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M1140 736 L1236 832 L1192 846Z M1140 736 L1262 788 L1236 822Z" fill="${TOMATO}" stroke="${BROWN}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="1146" cy="734" r="22" fill="${TOMATO}" stroke="${BROWN}" stroke-width="6"/>
      ${puffs(`fill="#fff" stroke="#fff" stroke-width="24"`)}${edge(BRIM, 24)}
      ${puffs(`fill="${BROWN}" stroke="${BROWN}" stroke-width="12"`)}<path d="${BRIM}" fill="${BROWN}" stroke="${BROWN}" stroke-width="12" stroke-linejoin="round"/>
      ${PUFFS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${CREAM}" stroke="${BROWN}" stroke-width="5"/>`).join("")}
      <path d="${BRIM}" fill="${CREAM}" stroke="${BROWN}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M740 540 Q1000 590 1260 540 Q1240 566 1226 570 Q1000 610 774 570 Q756 560 740 540Z" fill="#efe6da"/>
      <ellipse cx="950" cy="214" rx="48" ry="20" fill="#fff" transform="rotate(-22 950 214)"/>
      <ellipse cx="716" cy="350" rx="26" ry="12" fill="#fff" transform="rotate(-40 716 350)"/>
      <g class="ck-mouse">
        <path d="M1086 128 Q1166 126 1176 70 Q1182 22 1142 30" fill="none" stroke="${METAL_D}" stroke-width="9" stroke-linecap="round"/>
        <path d="M1086 128 Q1166 126 1176 70 Q1182 22 1142 30" fill="none" stroke="${METAL}" stroke-width="4" stroke-dasharray="7 6" stroke-linecap="round"/>
        <circle cx="938" cy="62" r="31" fill="${METAL}" stroke="${BROWN}" stroke-width="5"/><circle cx="938" cy="62" r="17" fill="#e7a08f"/>
        <circle cx="986" cy="50" r="37" fill="${METAL}" stroke="${BROWN}" stroke-width="5"/><circle cx="986" cy="50" r="21" fill="#e7a08f"/>
        <path d="M1092 122 Q1092 70 1012 68 Q952 68 926 102 L846 118 L930 134 Q962 170 1012 170 Q1092 170 1092 122Z" fill="${METAL}" stroke="${BROWN}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M1032 72 Q1046 120 1030 168 M930 134 Q990 128 1090 128" fill="none" stroke="${METAL_D}" stroke-width="3"/>
        ${rivets}
        <circle cx="846" cy="118" r="7" fill="${BROWN}"/>
        <circle cx="930" cy="108" r="7" fill="${TOMATO}"/>
        ${[[968, 168], [1056, 168]].map(([x, y]) => `<path d="M${x} ${y} l-10 22 M${x} ${y} l12 22" stroke="${METAL_D}" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="11" fill="#d7dbdf" stroke="${BROWN}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="3.5" fill="${METAL_D}"/>`).join("")}
      </g>
      <g class="hat-ms"></g>`;
  };

  // The models sit on the apron and shirt in rank order (best first), left to right, in as many rows as needed.
  const layout = (items, z) => {
    const left = 230, right = 1770, top = 862, rowH = Math.max(2 * z.r + 16, 58);
    const gap = z.r * 0.9, wOf = (m, i) => 2 * (i === 0 ? z.r0 : z.r) + (z.names ? m.name.length * z.fs * 0.56 + 8 / z.k + 14 : 0);
    const rows = [[]]; let x = 0;
    items.forEach((m, i) => {
      const w = wOf(m, i);
      if (rows[rows.length - 1].length && x + w > right - left) { rows.push([]); x = 0; }
      rows[rows.length - 1].push([m, i, w]); x += w + gap;
    });
    const out = [], y0 = Math.min(top, H - z.r - 14 - (rows.length - 1) * rowH);
    rows.forEach((row, ri) => {
      const total = row.reduce((s, [, , w]) => s + w, 0) + gap * (row.length - 1);
      let cx = 1000 - total / 2;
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
    const z = { k, r: Math.max(12 / k, 20), r0: Math.max(15 / k, 26), fs: 12 / k, fs0: 13 / k, code: 9 / k, names: k >= 0.45 };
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
        ${z.names ? `<rect x="${(m.r - 2).toFixed(1)}" y="${(-m.fs * 0.85).toFixed(1)}" width="${(tw + 16 / k).toFixed(1)}" height="${(m.fs * 1.7).toFixed(1)}" rx="${(5 / k).toFixed(1)}" fill="#fff" stroke="${BROWN}" stroke-opacity=".16" stroke-width="${(1 / k).toFixed(1)}" filter="url(#ck-sh)"/>
          <text class="hat-name${m.rank === 0 ? " is-top" : ""}" x="${(m.r + 8 / k).toFixed(1)}" y="${(m.fs * 0.36).toFixed(1)}" style="font-size:${m.fs.toFixed(1)}px">${esc(m.name)}</text>` : ""}
        <circle r="${m.r.toFixed(1)}" fill="${bg}" stroke="${ring || "#fff"}" stroke-width="${((ring ? 2.6 : 2) / k).toFixed(1)}" filter="url(#ck-sh)"/>
        <text class="hat-code" y="${(z.code * 0.36).toFixed(1)}" fill="${fg}" style="font-size:${(m.short.length > 2 ? z.code * 0.85 : z.code).toFixed(1)}px">${esc(m.short)}</text>`;
      const at = `translate(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px)`;
      if (!el) {
        el = document.createElementNS("http://www.w3.org/2000/svg", "g");
        el.setAttribute("class", "hat-m"); el.dataset.id = m.id;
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
