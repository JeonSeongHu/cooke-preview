/*
 * 12-02 (user): the figure above the two tables. History: a chef's hat with the models at their team efficiency S
 * (commit 02e3956), then a flat redrawing of a chef illustration the user shared (e1208c5), then, at the user's request
 * ("use this outline, only change its colours to COOK·E style"), that illustration itself, recoloured by
 * projectpage/build/chef_recolor.py into media/leaderboard_chef.webp; 12-02 later: a new tall-toque chef the user supplied,
 * used as is (media/leaderboard_chef_v3.webp); 12-02 later still: a portrait version with a longer apron and a mouse
 * holding a spatula (media/leaderboard_chef_v4.webp).
 * 12-02 (user: "the models cannot be told apart", then "the axis goes up"): a vertical S axis on the chef, -150% at the
 * bottom edge, 0% at the brim of the toque and 100% at its top. Human only (0%) and Human - Human (100%) are orange dashed lines across the
 * figure, and each model sits at its S; its name and score (a bare number) show on hover or focus.
 * HAT.draw(host, items, opts): items = [{ id, name, track, marks, S }]. Sizes are in screen pixels (k = px per unit).
 */
window.HAT = (() => {
  // 12-02 (user): the portrait chef (media/leaderboard_chef_v4.webp, 1024 x 1536) fills the canvas width, but at first
  // only the old figure's height (down to the top of the apron) shows. The long apron below appears only when the axis
  // runs further down; the stretched strip is used only past the picture's own bottom edge.
  const W = 1536, IMG_W = 1024, IMG_H = 1536, S = W / IMG_W; // canvas width; image size; image units -> canvas units
  const IW = W, IH = IMG_H * S, IX = 0, H = 1000; // the image box on the canvas; the height shown at first (12-03, user: much shorter, down to the top of the apron)
  const Y_HH = 170 * S, Y_ZERO = 392 * S, Y_BOT = H - 40; // 100% at the top of the toque, 0% at its brim, -150% near the first bottom
  const AXIS_X = 196, LINE_X1 = W - 150;
  const BROWN = "#4f3127", ORANGE = "#f2a33a", ORANGE_TEXT = "#b0650a";
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pct = (v) => `${(v * 100).toFixed(1).replace("-", "−")}%`;
  const tickText = (v) => (v >= 1 ? String(Math.round(v)) : String(+v.toPrecision(1)));
  const fmtP = (v) => (v == null ? "–" : v < 100 ? v.toFixed(2) : v.toFixed(0));
  const short = (name) => name;

  // 12-02 (user: "0% at the bottom of the hat, -150% at the very bottom"): the toque runs from 0% (its brim) to 100%
  // (its top), and the body below from 0% down to -150% (the bottom edge). 12-02 (user: "just continue it downwards"):
  // a score below -150% extends the axis under the illustration at the same scale, and the figure grows to fit it.
  // 12-03 (user: "the axis is not linear"): a linear axis for the models, from 0 near the bottom edge to a round
  // maximum at the brim of the toque (5 when every model scores under about 4.5, else 10, 20 or 50), with evenly spaced
  // ticks. Human - Human (100) lies far off that scale: it sits at the top of the toque, past a break in the axis.
  const Y_BREAK = (Y_HH + Y_ZERO) / 2;
  const scaleFor = (items) => {
    const top = Math.max(0, ...items.map((m) => m.P || 0));
    const max = [5, 10, 20, 50, 100].find((n) => n >= top * 1.1) || 100;
    const step = { 5: 1, 10: 2, 20: 5, 50: 10, 100: 20 }[max];
    const y = (v) => (v >= 100 ? Y_HH : Y_BOT - (Y_BOT - Y_ZERO) * Math.min(v, max) / max);
    const ticks = [];
    for (let v = 0; v <= max + 1e-9; v += step) ticks.push(v);
    return { ticks, y, lo: 0, max };
  };

  // 12-02 (user: "extend the bottom with an orange-like noise pattern"): when the axis runs below the illustration, the
  // illustration's bottom rows are stretched down (apron orange in the middle, shirt cream at the sides) under a light
  // paper grain, and the fade moves to the new bottom edge. The height animates with the badges (0.7 s).
  const ART = "media/leaderboard_chef_v4.webp?v=20261202a", FADE = 72;
  const SEAM = 40, EXT_TOP = IH - SEAM; // past the picture's bottom edge the strip overlaps its last rows and fades in
  const scene = () => `
      <defs>
        <filter id="ck-sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="${BROWN}" flood-opacity=".22"/></filter>
        <filter id="ck-grain" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix type="matrix" values="0 0 0 0 .31  0 0 0 0 .19  0 0 0 0 .15  0 0 0 .7 -.27"/></filter>
        <filter id="ck-hblur" x="-2%" y="0" width="104%" height="1"><feGaussianBlur stdDeviation="7 0"/></filter>
        <linearGradient id="ck-seam" gradientUnits="userSpaceOnUse" x1="0" y1="${EXT_TOP}" x2="0" y2="${EXT_TOP + SEAM}"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
        <mask id="ck-ms" maskUnits="userSpaceOnUse" x="0" y="${EXT_TOP}" width="${W}" height="6000"><rect y="${EXT_TOP}" width="${W}" height="6000" fill="url(#ck-seam)"/></mask>
        <linearGradient id="ck-fh"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".09" stop-color="#fff"/><stop offset=".91" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="ck-fv" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${H}"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop class="fv-a" offset="${FADE / H}" stop-color="#fff"/><stop class="fv-b" offset="${1 - FADE / H}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <mask id="ck-mh" class="hat-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect x="${IX}" width="${IW}" height="${H}" fill="url(#ck-fh)"/></mask>
        <mask id="ck-mv" class="hat-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#ck-fv)"/></mask>
      </defs>
      <g class="hat-art" mask="url(#ck-mv)" style="mix-blend-mode:darken"><g mask="url(#ck-mh)"> <!-- darken: the picture's near-white paper becomes exactly the page colour; the chef stays as drawn -->
        <image href="${ART}" x="${IX}" width="${IW}" height="${IH}"/>
        <g mask="url(#ck-ms)">
          <g filter="url(#ck-hblur)"><svg class="hat-ext" x="${IX}" y="${EXT_TOP}" width="${IW}" height="0" viewBox="0 ${IMG_H - 8} ${IMG_W} 6" preserveAspectRatio="none"><image href="${ART}" width="${IMG_W}" height="${IMG_H}"/></svg></g>
          <rect class="hat-grain" x="${IX}" y="${EXT_TOP}" width="${IW}" height="0" fill="#000" filter="url(#ck-grain)" style="mix-blend-mode:multiply"/>
        </g>
      </g></g>
      <g class="hat-axis"></g>
      <g class="hat-ms"></g>`;

  // Sets the figure to a given height (viewBox units): the stretched strip, the grain, the masks and the fade follow.
  const setHeight = (host, vb) => {
    const svg = host.querySelector(".hat-svg");
    if (!svg) return;
    host._vb = vb;
    const ext = vb > IH + 0.5 ? vb - EXT_TOP : 0;
    svg.setAttribute("viewBox", `0 0 ${W} ${vb.toFixed(1)}`);
    svg.querySelector(".hat-ext").setAttribute("height", ext.toFixed(1));
    svg.querySelector(".hat-grain").setAttribute("height", ext.toFixed(1));
    svg.querySelectorAll(".hat-mask").forEach((m) => { m.setAttribute("height", vb.toFixed(1)); m.firstElementChild.setAttribute("height", vb.toFixed(1)); });
    svg.querySelector("#ck-fv").setAttribute("y2", vb.toFixed(1));
    svg.querySelector(".fv-a").setAttribute("offset", (FADE / vb).toFixed(4));
    svg.querySelector(".fv-b").setAttribute("offset", (1 - FADE / vb).toFixed(4));
  };
  const ease = (x) => 1 - Math.pow(1 - x, 4); // close to the badges' cubic-bezier(.2, .8, .2, 1)
  const growTo = (host, target) => {
    if (host._vbTarget === target) return;
    host._vbTarget = target;
    cancelAnimationFrame(host._raf);
    const from = host._vb || H, t0 = performance.now(), dur = 700;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(from - target) < 1) { setHeight(host, target); return; }
    const step = (now) => {
      const x = Math.min(1, (now - t0) / dur);
      setHeight(host, from + (target - from) * ease(x));
      if (x < 1) host._raf = requestAnimationFrame(step);
    };
    host._raf = requestAnimationFrame(step);
  };

  // 12-02 (user, after a reference drawing): each model is a little mouse seen from above with a round white belly that
  // holds its logo. 12-02 (user: "a bit creepy; no outlines, more natural"): no ink lines, soft cream fur, short limbs with
  // round paws, a thin tail and two-tone ears; then (user) no limbs or ears, only the snout and the tail. Units are the belly
  // radius r; the belly centre is the model's point.
  const M_INK = "#c98f55", M_FUR = "#f3cf98", M_FUR_D = "#e6b77a", M_BELLY = "#fffaf3";
  const mouse = (r, rot = 0) => {
    const n = (v) => (v * r).toFixed(1);
    const tail = `M${n(0.04)} ${n(1.32)} C${n(0.3)} ${n(1.8)} ${n(0.1)} ${n(2.12)} ${n(-0.3)} ${n(2.3)}`;
    return `<g class="hat-mouse" filter="url(#ck-sh)" transform="rotate(${rot.toFixed(1)})">
      <path d="${tail}" fill="none" stroke="${M_FUR_D}" stroke-width="${n(0.11)}" stroke-linecap="round"/>
      <path d="M${n(-0.6)} ${n(-0.9)} C${n(-0.46)} ${n(-1.55)} ${n(-0.2)} ${n(-2.08)} ${n(-0.06)} ${n(-2.26)} Q${n(0)} ${n(-2.34)} ${n(0.06)} ${n(-2.26)} C${n(0.2)} ${n(-2.08)} ${n(0.46)} ${n(-1.55)} ${n(0.6)} ${n(-0.9)} Z" fill="${M_FUR}"/>
      <circle cx="0" cy="${n(-2.27)}" r="${n(0.08)}" fill="${M_INK}"/>
      <ellipse cy="${n(-0.02)}" rx="${n(1.24)}" ry="${n(1.38)}" fill="${M_FUR}"/>
      <circle r="${n(1)}" fill="${M_BELLY}"/>
    </g>`;
  };

  const draw = (host, items, opts = {}) => {
    host._hat = [items, opts];
    const wpx = host.clientWidth || 1200, k = wpx / W;
    const key = k.toFixed(2), first = !host.dataset.key;
    if (host.dataset.key !== key) {
      host.innerHTML = `<svg class="hat-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || "")}">${scene()}</svg>`;
      host.dataset.key = key;
      const keep = host._vbTarget;
      host._vb = H; host._vbTarget = null;
      if (keep) setHeight(host, keep);
      if (!host._ro) {
        let t = 0, lastW = host.clientWidth;
        host._ro = new ResizeObserver(() => {
          if (host.clientWidth === lastW) return; // the figure's own height changes do not redraw it
          lastW = host.clientWidth;
          clearTimeout(t); t = setTimeout(() => draw(host, ...host._hat), 120);
        });
        host._ro.observe(host);
      }
    }
    const r = Math.max(19 / k, 23), fs = 15 / k, tfs = 14 / k, gap = 6 / k, sw = 1.5 / k; // r: the mouse's belly (logo) radius
    const { ticks, y, lo } = scaleFor(items);
    const yLow = y(lo);
    growTo(host, Math.max(H, Math.ceil(yLow + r * 2.5 + 24 / k)));

    // The axis with its ticks on the left, and the two human baselines across the figure.
    host.querySelector(".hat-axis").innerHTML = `
      <line x1="${AXIS_X}" x2="${AXIS_X}" y1="${yLow.toFixed(1)}" y2="${(Y_BREAK + 9 / k).toFixed(1)}" stroke="${BROWN}" stroke-opacity=".55" stroke-width="${sw.toFixed(2)}"/>
      <line x1="${AXIS_X}" x2="${AXIS_X}" y1="${(Y_BREAK - 9 / k).toFixed(1)}" y2="${Y_HH}" stroke="${BROWN}" stroke-opacity=".55" stroke-width="${sw.toFixed(2)}"/>
      ${[1, -1].map((s) => `<line x1="${(AXIS_X - 6 / k).toFixed(1)}" x2="${(AXIS_X + 6 / k).toFixed(1)}" y1="${(Y_BREAK + s * 6 / k + 3 / k).toFixed(1)}" y2="${(Y_BREAK + s * 6 / k - 3 / k).toFixed(1)}" stroke="${BROWN}" stroke-opacity=".55" stroke-width="${sw.toFixed(2)}"/>`).join("")}
      <line x1="${(AXIS_X - 7 / k).toFixed(1)}" x2="${AXIS_X}" y1="${Y_HH}" y2="${Y_HH}" stroke="${BROWN}" stroke-opacity=".55" stroke-width="${sw.toFixed(2)}"/>
      <text class="hat-tick" x="${(AXIS_X - 11 / k).toFixed(1)}" y="${(Y_HH + tfs * 0.36).toFixed(1)}" style="font-size:${tfs.toFixed(1)}px">100</text>
      ${ticks.map((t) => `<line x1="${(AXIS_X - 7 / k).toFixed(1)}" x2="${AXIS_X}" y1="${y(t).toFixed(1)}" y2="${y(t).toFixed(1)}" stroke="${BROWN}" stroke-opacity=".55" stroke-width="${sw.toFixed(2)}"/>
        <text class="hat-tick" x="${(AXIS_X - 11 / k).toFixed(1)}" y="${(y(t) + tfs * 0.36).toFixed(1)}" style="font-size:${tfs.toFixed(1)}px">${tickText(t)}</text>`).join("")}
      <text class="hat-axisname" x="${(AXIS_X - 11 / k).toFixed(1)}" y="${(Y_HH - 18 / k).toFixed(1)}" style="font-size:${(tfs * .9).toFixed(1)}px">Collaboration score</text>
      ${[[100, "Human - Human"]].map(([v, name]) => `<line x1="${AXIS_X}" x2="${LINE_X1}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" stroke="${ORANGE}" stroke-width="${(2 / k).toFixed(2)}" stroke-dasharray="${(6 / k).toFixed(1)} ${(5 / k).toFixed(1)}"/>
        <text class="hat-base" x="${LINE_X1}" y="${(y(v) - 7 / k).toFixed(1)}" fill="${ORANGE_TEXT}" style="font-size:${fs.toFixed(1)}px">${name}</text>`).join("")}`;

    // Models: a little mouse seen from above, its belly holding the logo, at its S; its name and score appear on hover
    // or focus (12-02, user). A mouse that would overlap a higher-scoring one moves one column to the right.
    // 12-02 (user: "spread them left and right a little more"): the apron's width is split into one slot per model; the
    // slots are dealt in a fixed shuffled order (from the ids), with a little play inside each slot, and a mouse still
    // steps aside while it would overlap a higher-scoring one.
    const jitter = (id, salt = 7) => { let h = salt; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 9973; return (h / 9973) * 2 - 1; };
    const SPREAD = 300, stepX = 2.9 * r;
    const dealt = [...items].sort((a, b) => jitter(a.id, 29) - jitter(b.id, 29)).map((m) => m.id);
    const slotX = (m) => {
      const n = Math.max(1, items.length), i = dealt.indexOf(m.id);
      return W / 2 - SPREAD + (2 * SPREAD) * (i + 0.5 + jitter(m.id, 13) * 0.25) / n;
    };
    const done = [];
    const placed = [...items].sort((a, b) => b.P - a.P).map((m) => {
      const cy = y(m.P);
      let cx = items.length > 1 ? slotX(m) : W / 2;
      const out = Math.sign(cx - W / 2) || 1;
      for (let i = 0; i < 24 && done.some((o) => Math.abs(o.cx - cx) < stepX && Math.abs(o.cy - cy) < 4.7 * r); i += 1) {
        cx += (i % 2 ? -out : out) * stepX * (i + 1); // try one side, then the other, further each time
      }
      const p = { ...m, cx, cy };
      done.push(p);
      return p;
    });

    const g = host.querySelector(".hat-ms");
    const seen = new Set();
    // 12-02 (user): each mouse still faces up, leaning its snout towards the middle of the group (at most 30 degrees),
    // plus a small fixed tilt of its own (from its id, so it does not change between redraws). The logo stays upright.
    const mid = placed.length ? { x: placed.reduce((s, m) => s + m.cx, 0) / placed.length, y: placed.reduce((s, m) => s + m.cy, 0) / placed.length } : { x: 0, y: 0 };
    const facing = (m) => {
      const lean = Math.max(-30, Math.min(30, (mid.x - m.cx) / (4 * r) * 30)); // 0 deg = snout up
      return lean + jitter(m.id) * 12;
    };
    placed.forEach((m, rank) => {
      seen.add(m.id);
      let el = g.querySelector(`[data-id="${m.id}"]`);
      const ring = m.id === "fable-5.2" ? "#cca3bc" : m.track === "agents" ? "#adbed9" : "#bdaddc";
      const [main, partner] = m.marks || ["policy"];
      const logo = (name, cx, cy, s) => `<image href="media/leaderboard-marks/${name}.svg" x="${(cx - s / 2).toFixed(1)}" y="${(cy - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}"/>`;
      const pr = r * 0.46, pc = r * 0.68;
      const tw = (m.name.length + fmtP(m.P).length + 1) * fs * 0.56 + 14 / k;
      const label = `${m.name}, collaboration score ${fmtP(m.P)}: watch its episodes`;
      const inner = `<title>${rank + 1}. ${esc(m.name)}: collaboration score ${fmtP(m.P)}</title>
        ${mouse(r, facing(m))}
        ${partner ? logo(main, -r * 0.12, -r * 0.12, r * 1.15) : logo(main, 0, 0, r * 1.3)}
        ${partner ? `<circle cx="${pc.toFixed(1)}" cy="${pc.toFixed(1)}" r="${pr.toFixed(1)}" fill="#fff" stroke="${M_FUR_D}" stroke-width="${(1.4 / k).toFixed(1)}"/>${logo(partner, pc, pc, pr * 1.3)}` : ""}
        <g class="hat-tip"><rect x="${(-tw / 2).toFixed(1)}" y="${(-r * 2.55 - gap - fs * 1.6).toFixed(1)}" width="${tw.toFixed(1)}" height="${(fs * 1.6).toFixed(1)}" rx="${(4 / k).toFixed(1)}" fill="#fff" stroke="${BROWN}" stroke-opacity=".16" stroke-width="${(1 / k).toFixed(1)}"/>
          <text class="hat-name" x="0" y="${(-r * 2.55 - gap - fs * 0.45).toFixed(1)}" style="font-size:${fs.toFixed(1)}px">${esc(m.name)} <tspan class="hat-score">${fmtP(m.P)}</tspan></text></g>`;
      const at = `translate(${m.cx.toFixed(1)}px, ${m.cy.toFixed(1)}px)`;
      if (!el) {
        el = document.createElementNS("http://www.w3.org/2000/svg", "g");
        el.setAttribute("class", "hat-m"); el.dataset.id = m.id;
        el.setAttribute("tabindex", "0"); el.setAttribute("role", "button");
        g.appendChild(el);
        el.addEventListener("pointerenter", () => g.appendChild(el)); // the hovered badge and its name go on top
        el.addEventListener("focus", () => g.appendChild(el));
        if (first) {
          el.style.transform = `translate(${m.cx.toFixed(1)}px, ${H + 60}px)`; el.style.opacity = "0";
          requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transform = at; el.style.opacity = "1"; }));
        } else { el.style.transform = at; }
      } else { el.style.transform = at; el.style.opacity = "1"; }
      el.setAttribute("aria-label", label);
      el.innerHTML = inner;
    });
    g.querySelectorAll(".hat-m").forEach((el) => { const on = seen.has(el.dataset.id); el.style.pointerEvents = on ? "" : "none"; if (!on) el.style.opacity = "0"; });
  };
  return { draw, short };
})();
