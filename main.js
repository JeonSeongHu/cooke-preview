/* Renders the page from content.js, then wires up motion. Copy changes belong in content.js. */
(() => {
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const minus = (n, d = 2) => n.toFixed(d).replace("-", "−");

  /* ---------- Shared markup ---------- */

  /* COOK·E logo (projectpage/cook-E.png, cut out by projectpage/make_cooke_logo.py): brown letters for the cream
   * theme, cream letters for night mode and the red footer. The face's eyes are erased from the PNGs and drawn here
   * so they can blink; their positions come from media/hero_logo-eyes.json. The E's robot arm is its own layer
   * (hero_logo-arm.png, cut from the same PNGs, which are kept as hero_logo-noarm.png) so it can wave: it turns
   * about its shoulder joint at (1227, 126). Only the logo in Figure 1 waves (teaser.css). */
  const wordmark = () => `<span class="wm" role="img" aria-label="COOK·E"><svg viewBox="0 0 1400 248" aria-hidden="true">
    <image class="wm-day" href="media/hero_logo-noarm.png" width="1400" height="248"/>
    <image class="wm-arm" href="media/hero_logo-arm.png" x="1200" y="56" width="200" height="116"/>
    <g class="wm-eye" fill="#fefdfd"><ellipse cx="560.84" cy="97.38" rx="10.82" ry="18.03"/><ellipse cx="635.68" cy="97.38" rx="10.52" ry="18.03"/></g>
  </svg></span>`;

  const awning = () => `<div class="awning" aria-hidden="true">${"<i></i>".repeat(20)}</div>`;

  const media = (m) => {
    if (m.src) {
      const isVideo = /\.(mp4|webm|mov)(\?|$)/i.test(m.src);
      const el = isVideo
        ? `<video src="${m.src}" ${m.poster ? `poster="${m.poster}"` : ""} muted loop playsinline ${m.autoplay ? (m.defer ? 'preload="none"' : 'autoplay preload="auto"') : 'preload="metadata"'} aria-label="${m.label}"></video>`
        : `<img src="${m.src}" alt="${m.label}" loading="lazy">`;
      const style = m.ratio ? ` style="aspect-ratio:${m.ratio}"` : "";
      return `<div class="media${m.plate ? " is-plate" : ""}"${style}>${el}</div>`;
    }
    return `<div class="media"><div class="ph${m.poster ? " has-poster" : ""}"${m.poster ? ` style="--poster:url('${m.poster}')"` : ""}>
      ${m.timecode ? '<span class="ph-tc" aria-hidden="true">00:00.0</span>' : ""}
      <span class="ph-tag">Video placeholder</span>
      <span class="ph-title">${m.label}</span>
      ${m.spec ? `<span class="ph-spec">${m.spec}</span>` : ""}
    </div></div>`;
  };

  // Section opening: a plain, numbered title, then the section's claim and text.
  const head = ({ n, title, claim, body, badge }) => `<header class="sec-head">
    <h2>${n ? `<span class="sec-no">${pad(n)}</span>` : ""}${title}</h2>
    ${badge ? `<span class="badge">${badge}</span>` : ""}
    ${claim ? `<p class="claim">${claim}</p>` : ""}
    ${body ? `<p class="lede">${body}</p>` : ""}
  </header>`;

  const schematic = (html) => `<figure class="fig sch-fig" data-r>${html}</figure>`;

  const glyph = (k) => `<svg class="g g-${k}" viewBox="0 0 16 16" aria-label="${C.gap.table.legend[k]}" role="img">${
    k === "y" ? '<path d="M2.5 8.5 6.5 12.5 13.5 3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
    : k === "h" ? '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 2a6 6 0 0 0 0 12z" fill="currentColor"/>'
    : '<path d="M4.5 4.5l7 7M11.5 4.5l-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
  }</svg>`;

  // 12-03 (user): link buttons show an icon and their name only (no small print under them).
  const ICON = {
    Paper: '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20z"/><path d="M14 3.5V8h4M9.5 12h6M9.5 15h6M9.5 18h4"/>',
    Code: '<path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15"/>',
    Leaderboard: '<path d="M4 20.5h16M6 20.5v-6h3.5v6M10.25 20.5V9h3.5v11.5M14.5 20.5v-8.5H18v8.5"/><path d="m12 3.5.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 5.6l2-.3z"/>',
    Data: '<ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>',
    Video: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m10.5 9.5 4 2.5-4 2.5z"/>',
  };
  const icon = (label) => (ICON[label] ? `<svg class="btn-ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[label]}</svg>` : "");
  const button = (l) => l.href
    ? `<a class="btn" href="${l.href}">${icon(l.label)}<span>${l.label}</span></a>`
    : `<span class="btn is-off" aria-disabled="true">${icon(l.label)}<span>${l.label}</span></span>`;

  const playIcons = `<svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>`;
  const track = (id, label) => `<div class="ro-track"${id ? ` id="${id}"` : ""} role="slider" tabindex="0" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><b></b></div>`;

  // A small switch: an optional label, then one button per option.
  const seg = (cls, label, options) => `<div class="seg is-sm ${cls}" role="group" aria-label="${label}">${label ? `<span class="seg-label" aria-hidden="true">${label}</span>` : ""}${options.map(([v, l], i) => `<button type="button" data-v="${v}" aria-pressed="${i === 0}">${l}</button>`).join("")}</div>`;

  // One task player: the video with its controls and a line on the task, beside it the dialogue and
  // a small timeline. The task players below fill in the video, the speeds, and the dialogue.
  // 12-01 (user): only the simulation video and the dialogue; the real runs have their own player below (realRollouts).
  const player = (t, rw) => {
    const sw = C.tasks.switches;
    return `<div class="tp">
      <div class="tp-main">
        <div class="tp-media"></div>
        <div class="ro-bar">
          <button class="ro-play is-playing" type="button" aria-label="Pause">${playIcons}</button>
          ${track("", "Playback position")}
        </div>
        <div class="tp-ctl">
          ${seg("tp-lat", sw.lat.label, sw.lat.options)}
          ${seg("tp-comm", sw.comm.label, sw.comm.options)}
          <div class="seg is-sm tp-speed" role="group" aria-label="Playback speed" hidden style="display:none"></div>
        </div>
        <p class="tp-line"><b>${t.behavior}</b>${t.line}</p>
        <p class="tp-meta"></p>
      </div>
      <div class="tp-side"><div class="tp-side-in">
        <div class="ro-chat">
          <p class="ro-chat-head"><b>${C.tasks.chat.title}</b><span class="ro-count"></span></p>
          <ol class="ro-log" aria-live="polite"></ol>
        </div>
        <div class="tl">
          <p class="tl-head"><span>${C.tasks.timeline.title}</span><b class="tl-mode"></b></p>
          <canvas class="tl-canvas" role="img" aria-label="Schematic timeline of human and robot activity in the selected latency mode"></canvas>
          <p class="tl-read"></p>
        </div>
      </div></div>
    </div>`;
  };

  /* ---------- Sections ---------- */

  /* [label, id, section number, also shown in the short top bar] */
  const navItems = [
    ["TL;DR", "tldr", 0, true], ["Video", "demo", 0, false], ["Benchmark", "benchmark-cards", 1, true],
    ["Rollout episodes", "tasks", 2, true], ["Main results", "results", 3, true], ["Robot failures", "failures", 4, true], ["Robot contributions", "contrib", 5, true], ["Hazardous failures", "hazards", 6, true],
    ["Resources", "resources", 0, false],
    /* Not on the page at the moment: ["Metrics", "metrics"], ["Real world", "real"], ["Motivation", "gap"]. */
  ];

  const matrix = (() => {
    const t = C.gap.table;
    const grouped = t.columns.reduce((acc, c) => {
      const last = acc[acc.length - 1];
      if (last && last.name === c.group) last.span += 1;
      else acc.push({ name: c.group, span: 1 });
      return acc;
    }, []);
    const cells = (s) => [...s].map((k) => `<td>${glyph(k)}</td>`).join("");
    const body = t.groups.map((g) => `
      <tr class="m-sec"><td colspan="8">${g.name}</td></tr>
      ${g.rows.map(([n, s]) => `<tr><td>${n}</td>${cells(s)}</tr>`).join("")}
    `).join("");
    return `<div class="matrix">
      <div class="matrix-scroll"><table>
        <thead>
          <tr class="m-grp"><th></th>${grouped.map((g) => `<th colspan="${g.span}">${g.name}</th>`).join("")}</tr>
          <tr><th>Benchmark</th>${t.columns.map((c) => `<th>${c.name}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${body}
          <tr class="m-gap"><td colspan="8"></td></tr>
          <tr class="m-ours"><td>${t.ours[0]}</td>${cells(t.ours[1])}</tr>
        </tbody>
      </table></div>
      <div class="matrix-legend">${["y", "h", "n"].map((k) => `<span>${glyph(k)}${t.legend[k]}</span>`).join("")}</div>
      <p class="matrix-cap"><b>Table 1.</b> ${t.caption}</p>
    </div>`;
  })();

  // Paper-style authors: names with superscript affiliation numbers, then the numbered affiliations.
  // A plain string (e.g. "Authors withheld during anonymous review") still shows as one line.
  const authorBlock = (h) => {
    if (!Array.isArray(h.authors)) return `<p class="hero-authors">${h.authors || ""}</p>`;
    const tags = h.authors.map((a, i) =>
      `<span class="hero-author">${a.name}<sup>${(a.aff || []).join(",")}${a.mark || ""}</sup>${i < h.authors.length - 1 ? "," : ""}</span>`);
    // Optional fixed rows (content.js hero.authorRows, e.g. [8, 7, 8]): each row is one line on wide screens; narrower
    // screens wrap the names as usual (styles.css .hero-author-row).
    const rows = Array.isArray(h.authorRows) && h.authorRows.reduce((x, y) => x + y, 0) === tags.length ? h.authorRows : null;
    let k = 0;
    const names = rows ? rows.map((n) => `<span class="hero-author-row">${tags.slice(k, k += n).join(" ")}</span>`).join(" ") : tags.join(" ");
    // Affiliations: transparent logos, each with its number(s).
    const list = h.affiliations || [];
    const hasLogos = list.some((f) => f.logo);
    const seen = new Map();
    list.forEach((f) => {
      const key = f.logo || `text:${f.no}`;
      if (seen.has(key)) seen.get(key).nos.push(f.no); else seen.set(key, { ...f, nos: [f.no] });
    });
    const affs = [...seen.values()].map((f) => f.logo
      ? `<span class="hero-logo"><sup>${f.nos.join(",")}</sup><img src="${f.logo}" alt="${f.name}" title="${f.name}" style="--h:${f.h || 50}" loading="eager"></span>`
      : `<span class="hero-aff"><sup>${f.nos.join(",")}</sup>${f.name}</span>`).join(" ");
    const notes = (h.authorNotes || []).map((n) => `<span class="hero-aff"><sup>${n.mark}</sup>${n.text}</span>`).join(" ");
    return `<p class="hero-authors is-list">${names}</p>${affs ? `<p class="hero-affs${hasLogos ? " has-logos" : ""}">${affs}</p>` : ""}${notes ? `<p class="hero-affs hero-notes">${notes}</p>` : ""}`;
  };

  const hero = `<section class="hero" id="top">
    <div class="hero-media">${media({ ...C.hero.media, defer: !!document.querySelector(".ck-overlay") })}<div class="hero-shade"></div></div>
    ${awning()}
    <div class="hero-body wrap">
      <h1>${wordmark()}</h1>
      <p class="hero-exp">${C.hero.expansion || "<b>CO</b>llaborative <b>O</b>pen <b>K</b>itchen-<b>E</b>valuation"}</p>
      <p class="hero-title">${C.hero.title}</p>
      ${authorBlock(C.hero)}
      <div class="btns">${C.hero.links.map((l) => button(l)).join("")}<a class="hero-lb" href="${C.hero.leaderboard.href}">${icon(C.hero.leaderboard.label)}<b>${C.hero.leaderboard.label}</b></a></div>
    </div>
  </section>`;

  // Interactive copy of the paper's Figure 1 (teaser.js). Not on the page at the moment: TL;DR, the demo video and
  // the rollout players cover its panels. To show it again, put ${figure1} back into <main> below.
  const figure1 = window.TEASER && window.TEASER_DATA && window.LEADERBOARD
    ? `<section class="sec-fig1" id="figure1" aria-label="Figure 1"><div class="wrap">${TEASER.markup(TEASER_DATA, { wordmark })}</div></section>`
    : "";

  // TL;DR right under the hero: three lines. The paper's abstract follows the demo video (abstractSec).
  const T = C.tldr;
  const tldr = `<section class="pad tldr" id="tldr"><div class="wrap">
    ${T.question ? `<h2 class="tldr-q">${T.question}</h2>` : `<h2 class="kr-title">${T.kicker}</h2>`} <!-- 12-03 (user): no "TL;DR" label above the question -->
    <dl class="tldr-rows">${T.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    ${T.stats.length ? `<ul class="kr-stats">${T.stats.map((x) => `<li data-r><b>${x.value}</b><span>${x.label}</span></li>`).join("")}</ul>` : ""}
  </div></section>`;

  // The demo video, right under the TL;DR (the Video button points here). It plays only when the reader starts it.
  const DM = C.demo;
  // Centred at 60% of the page width, with no heading: the body starts below it.
  const demos = `<section class="dm" id="demo" aria-label="${DM.kicker}">
    <div class="dm-frame">
      <video src="${DM.src}" poster="${DM.poster}" playsinline preload="metadata" aria-label="${DM.label}"></video>
      <button type="button" class="dm-play" aria-label="${DM.play}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg><span>${DM.play}</span></button>
    </div>
    ${DM.note ? `<p class="dm-note" lang="ko">${DM.note}</p>` : ""}
  </section>`;

  // 12-01 (user): the paper's abstract as its own section under the demo video, as on recent project pages
  // (OpenVLA, Mobile ALOHA, DROID): a plain heading and one open paragraph that starts with the paper's question.
  const abstractSec = `<section class="pad abs" id="abstract"><div class="wrap">
    <h2 class="kr-title">${C.abstract.kicker}</h2>
    <p class="abs-text"><strong>${C.abstract.lead}</strong> ${C.abstract.body}</p>
  </div></section>`;

  const KR = C.keyResults;
  // Key results as a race: one line per team, filled at the team's average pace (raceLines() below).
  const keyResults = `<section class="pad kr" id="key-results"><div class="wrap">
    <h2 class="kr-title">${KR.kicker}</h2>
    <p class="kr-claim">${KR.claim}</p>
    <ol class="kr-race" id="kr-race">${KR.lanes.map((l, i) => `<li class="${i > 1 ? "is-robot" : ""}">
      <span class="kr-lbl">${l}</span>
      <span class="kr-track"><i></i></span>
      <b class="kr-rank"></b>
    </li>`).join("")}</ol>
    <p class="kr-note">${KR.note} <button type="button" class="kr-replay" id="kr-replay">↻ ${KR.replay}</button></p>
  </div></section>`;

  const overview = `<section class="pad" id="overview"><div class="wrap">
    ${head({ title: C.overview.kicker, body: C.overview.body })}
    ${schematic(FIG.overview.html(C.overview, C.tasks.items), C.overview.caption)}
  </div></section>`;

  const B = C.benchmark;
  const gap = `<section class="pad" id="gap"><div class="wrap">
    ${head({ n: 6, title: C.gap.kicker, claim: C.gap.heading })}
    <ol class="gap-list">${C.gap.items.map((it, i) => `<li><div class="gap-t"><span>${pad(i + 1)}</span><h3>${it.title}</h3></div><p>${it.body}</p></li>`).join("")}</ol>
    ${matrix}
    <div class="bm" id="benchmark">
      <h3 class="bm-claim">${B.heading}</h3>
      <p class="lede">${B.body}</p>
      <div class="principles">${B.principles.map((p) => `<article class="principle"><span>${p.role}</span><h3>${p.name}</h3><p>${p.body}</p></article>`).join("")}</div>
      ${schematic(FIG.decision.html(B.decision))}
      <dl class="setup" aria-label="${B.setup.title}">${B.setup.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      <div class="hsim" id="human-sim">
        <h3>${B.human.title}</h3>
        <p class="hsim-lead">${B.human.lead}</p>
        <ol class="hsim-steps">${B.human.steps.map(([name, tone, line], i) => `<li class="t-${tone}"><b><span>${pad(i + 1)}</span>${name}</b><p>${line}</p></li>`).join("")}</ol>
      </div>
    </div>
  </div></section>`;

  // Real-robot overhead footage, shown right under the simulation players so both kinds of rollout sit near the top.
  const realFootage = `<div class="rw-block" data-r>
      <div class="rw-head"><h3>Real-world footage</h3></div>
      <p class="lede">${C.real.body}</p>
      <div class="rw-slider">
        <div class="rw-stage">
          ${C.real.items.map((v, i) => `<figure class="rw-slide"${i ? " hidden" : ""}>
            <video src="${v.src}" poster="${v.poster}" muted playsinline preload="metadata" aria-label="${v.name}, real-world run with ${v.robot}, overhead camera"></video>
            <figcaption><b>${v.name}</b><span>${v.robot}, ${v.mode}, Comm. on, ${C.real.speed}</span></figcaption>
          </figure>`).join("")}
          <button class="rw-nav is-prev" type="button" aria-label="Previous video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
          <button class="rw-nav is-next" type="button" aria-label="Next video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        </div>
        <div class="rw-dots" role="group" aria-label="Real-world video">${C.real.items.map((v, i) => `<button type="button" data-v="${i}" aria-pressed="${i === 0}">${v.name}</button>`).join("")}</div>
      </div>
    </div>`;

  const P = C.tasks.prompts;
  // 12-01 (user): under the simulation player, the same layout for the real robot with a real participant: the overhead
  // video on the left, the trial's dialogue on the right (content-real.js, cut from Rollout Studio trials). Wired by realPlayers().
  const RR = window.CONTENT_REAL || null;
  const MODEL = (k) => C.tasks.models[k ? k[0].toUpperCase() + k.slice(1) : ""] || k;
  const realRollouts = RR?.rollouts?.items?.length ? `<div class="rr" id="tasks-real" data-r>
    <header class="rr-head"><span class="cb-role">${RR.rollouts.role}</span><h3>${RR.rollouts.title}</h3><p>${RR.rollouts.body}</p></header>
    <div class="panel tasks-panel rr-panel">
      <div class="tabs" id="rr-tabs" role="group" aria-label="Real-world task">
        ${RR.rollouts.items.map((it, i) => `<button type="button" data-v="${i}" aria-pressed="${i === 0}"><b>${pad(C.tasks.items.findIndex((t) => t.name === it.task) + 1)}</b>${it.task}</button>`).join("")}
      </div>
      ${RR.rollouts.items.map((it, i) => `<article class="rr-task"${i ? " hidden" : ""}><div class="tp">
        <div class="tp-main">
          <div class="tp-media">${media({ src: it.clips.on.src, poster: it.clips.on.poster, label: `${it.task}: real robot with ${MODEL(it.robot)} and a real participant` })}<span class="ro-tag rr-speed">${RR.rollouts.tag}, ${it.clips.on.speed}×</span><span class="ro-tag ro-model">${MODEL(it.robot)}</span></div>
          <div class="ro-bar">
            <button class="ro-play is-playing" type="button" aria-label="Pause">${playIcons}</button>
            ${track("", "Playback position")}
          </div>
          <div class="tp-ctl"><div class="seg is-sm rr-latseg" role="group" aria-label="${C.tasks.switches.lat.label}"><span class="seg-label" aria-hidden="true">${C.tasks.switches.lat.label}</span>${C.tasks.switches.lat.options.map(([v, l]) => v === "free" ? `<button type="button" disabled aria-pressed="false" title="${RR.rollouts.latFree || ""}">${l}</button>` : `<button type="button" aria-pressed="true" tabindex="-1">${l}</button>`).join("")}</div>
            ${seg("rr-comm", C.tasks.switches.comm.label, C.tasks.switches.comm.options)}
            <span class="rr-lat">${RR.rollouts.latency}</span></div>
          <p class="tp-line"><b>${it.task}</b>${RR.rollouts.line}</p>
        </div>
        <div class="tp-side"><div class="tp-side-in">
          <div class="ro-chat">
            <p class="ro-chat-head"><b>${C.tasks.chat.title}</b><span class="ro-count"></span></p>
            <ol class="ro-log" aria-live="polite"></ol>
          </div>
        </div></div>
      </div></article>`).join("")}
    </div>
  </div>` : "";

  const tasks = `<section class="pad" id="tasks"><div class="wrap">
    ${head({ n: 2, title: C.tasks.kicker, claim: C.tasks.heading, body: C.tasks.body })}
    ${window.TURNTABLE ? `<button type="button" class="tt-btn" id="tt-btn" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>${C.tasks.turntable.button}</button>` : ""}
    ${"" /* The robot prompt and settings fold is not on the page at the moment. */}
    <details class="ev-more" hidden>
      <summary>${P.title}</summary>
      <div class="ev-grid">
        <blockquote class="ev-quote">
          ${P.robot.map((l) => `<p>${l}</p>`).join("")}
          <p class="ev-switch"><b>+ Comm. on</b>${P.on}</p>
          <p class="ev-switch"><b>+ Comm. off</b>${P.off}</p>
        </blockquote>
        <dl class="ev-settings">${P.settings.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      </div>
    </details>
    <div class="panel tasks-panel" data-r>
      <div class="tabs" id="task-tabs" role="group" aria-label="Task">
        ${C.tasks.items.map((t, i) => `<button type="button" data-v="${i}" aria-pressed="${i === 0}"><b>${pad(i + 1)}</b>${t.name}</button>`).join("")}
      </div>
      ${C.tasks.items.map((t, i) => `<article class="task"${i ? " hidden" : ""}>${player(t)}</article>`).join("")}
    </div>
    ${realRollouts}
  </div></section>`;

  const tex = (list) => list.map((src) => `<div class="tex" data-tex="${src}">${src}</div>`).join("");
  // A card per metric: which direction is better, then the formula, then the values that match the two references
  // (human-alone H, two humans H-H), set apart from the rest.
  const metricCard = (m) => `<article class="mt-card">
    <h3>${m.name}</h3>
    ${m.better ? `<p class="mt-dir">${/Higher/.test(m.better) ? "↑" : "↓"} ${m.better}</p>` : ""}
    <p class="mt-short">${m.short}</p>
    ${tex(m.tex)}
    <p class="mt-where">${m.where}</p>
    <ul class="stops">${m.stops.map(([k, v, tone, ref]) => `<li class="t-${tone}${ref ? " is-ref" : ""}"><b>${k}</b><span>${ref ? `<em>${ref}</em>` : ""}${v}</span></li>`).join("")}</ul>
  </article>`;
  const metrics = `<section class="pad" id="metrics"><div class="wrap">
    ${head({ n: 2, title: C.metrics.kicker, claim: C.metrics.heading, body: C.metrics.body })}
    <div class="mt-grid is-3">${metricCard(C.metrics.score)}${metricCard(C.metrics.burden)}${metricCard(C.metrics.delay)}</div>
  </div></section>`;

  // 04 Results: the paper's Table 8, one row per policy averaged over the four modes, columns grouped into
  // team, human and robot as in the paper.
  // 03 Results: tiny animated glyphs for the metric cards (proposal F, 11-30). Illustrations of what each metric measures.
  const MK_GLYPH = {
    D: `<div class="mk-boxes">${Array.from({ length: 10 }, () => "<i></i>").join("")}</div><small>done, out of time</small>`,
    S: `<svg viewBox="0 0 200 60" preserveAspectRatio="none"><path d="M0 58 L70 8 L200 3" class="is-two"/><path d="M0 58 L130 6 L200 3" class="is-one"/><path d="M0 58 L60 47 L120 37 L200 20" class="is-rob"/></svg><small><b class="c-two">two humans</b>, <b class="c-one">one human</b>, <b class="c-rob">with robot</b></small>`,
    B: `<div class="mk-bars"><div>one human<i data-w="80"></i></div><div>two humans<i data-w="40"></i></div><div>with robot<i data-w="94" class="is-rob"></i></div></div>`,
    W: `<div class="mk-stack"><i data-w="55" class="is-blk"></i><i data-w="25" class="is-wai"></i><i data-w="12" class="is-fix"></i></div><small>blocked, waiting, fixing</small>`,
    C: `<div class="mk-stack"><i data-w="18" class="is-robot"></i><i data-w="82" class="is-human"></i></div><small>robot, human</small>`,
    R: `<div class="mk-stack is-tall"><i data-w="72" class="is-think"></i><i data-w="10" class="is-move"></i></div><small>thinking, then a short move</small>`,
  };
  const RS2 = C.results;
  const RT = RS2.table;
  // 11-30: one set of rows per mode ("avg" = the averaged table); the switch above the table shows one set.
  const rtVals = (mode, name, vals) => mode === "avg" ? vals : (RT.byMode?.[mode]?.[name] || vals.map(() => null));
  const rtRows = (RT.modes || [["avg"]]).map(([mode]) => RT.groups.map((g) => `<tbody data-mode="${mode}"${mode === "avg" ? "" : " hidden"}${g.ref ? ' class="rt-ref"' : ""}>
    ${g.ref ? "" : `<tr class="rt-group"><th colspan="7" scope="rowgroup">${g.name}</th></tr>`}
    ${g.rows.map(([name, vals]) => `<tr><th scope="row">${name}</th>${(g.ref ? vals : rtVals(mode, name, vals)).map((v, i) => `<td${i === 1 ? ' class="rt-s"' : ""}>${v ?? RT.na}</td>`).join("")}</tr>`).join("")}
  </tbody>`).join("")).join("");
  const results = `<section class="pad" id="results"><div class="wrap">
    ${head({ n: 3, title: RS2.kicker, claim: RS2.claim, body: RS2.body })}
    <div class="rt">
      ${RS2.keyNames ? `<div class="mk mk-groups" aria-label="The six metrics">${RT.cols.map(([g, cs]) => `<div class="mk-group"><p class="mk-g">${g}</p>${cs.map(([k]) => {
        const [, dir, v] = RS2.keys.find(([x]) => x === k) || [k, "", ""];
        return `<div class="mk-item"><h4>${RS2.keyNames[k]}</h4><p>${v}</p></div>`;
      }).join("")}</div>`).join("")}</div>` : `<dl class="rt-keys">${RS2.keys.map(([k, dir, v]) => `<div><dt>${k} <i>${dir}</i></dt><dd>${v}</dd></div>`).join("")}</dl>`}
      ${RT.modes ? `<div class="rt-modes" role="group" aria-label="Mode">${RT.modes.map(([k, lab], i) => `<button type="button" data-mode="${k}" aria-pressed="${i === 0}">${lab}</button>`).join("")}</div>` : ""}
      <div class="rt-scroll"><table class="rt-table">
        <thead>
          <tr><th rowspan="2" scope="col">${RT.policy}</th>${RT.cols.map(([g, cs]) => `<th colspan="${cs.length}" scope="colgroup">${g}</th>`).join("")}</tr>
          <tr>${RT.cols.map(([, cs]) => cs.map(([k, dir]) => `<th scope="col">${(RS2.keyNames || {})[k] || k} <i>${dir}</i></th>`).join("")).join("")}</tr>
        </thead>
        ${rtRows}
      </table></div>
      <p class="rt-note">${RT.note}</p>
      <a class="btn rt-lb" href="leaderboard.html">${icon("Leaderboard")}<span>See the full leaderboard</span></a>
    </div>
    <ul class="rs-takeaways">${RS2.takeaways.map((t) => `<li>${t}</li>`).join("")}</ul>
  </div></section>`;

  // 04 Robot failures (12-01, user: same layout as 05): one grid of clip cards, filtered by failure type, task and
  // agent. Each sim/real case (content-results.js simReal) gives two adjacent cards with their own notes; the real-only
  // failures (content-real.js) join the grid. Real clips play at 16x. Wired by failGrid().
  const SR = C.simReal;
  const FL = C.failures;
  const FAIL_ORDER = ["Sandwich", "Canapé", "Fruit Skewer", "S'mores", "Cleanup"];
  // 12-01 (user): simulation cards say which latency setting the clip is from, so they compare with the real ones.
  const latOf = (mode) => (/aware/i.test(mode || "") ? "latency-aware" : /free/i.test(mode || "") ? "latency-free" : "");
  const SETTINGS = [["all", "All settings"], ["sim-free", "Sim, latency-free"], ["sim-aware", "Sim, latency-aware"], ["real", "Real, latency-aware"]];
  const settingOf = (sim, mode) => (!sim ? "real" : latOf(mode) === "latency-aware" ? "sim-aware" : "sim-free");
  const agentKey = (name) => (/molmo|π|pi0|vla/i.test(name) ? "vla" : ["astra", "argon", "opus", "fable"].find((k) => name.toLowerCase().includes(k)) || "other");
  const failCards = (() => {
    const out = [], ti = (t) => FL.items.findIndex((x) => x.key === t);
    const seen = new Set(); // 12-01: a real clip reused by several sim cases is shown once
    (SR?.items || []).forEach((it, n) => ["sim", "real"].forEach((k, j) => {
      const m = it[k]; if (!m || seen.has(m.src)) return;
      seen.add(m.src);
      const real = k === "real" && !it.labels;
      const lab = it.labels?.[j] || (real ? "Real" : "Sim");
      out.push({ type: it.type, task: it.task, sim: !real, set: settingOf(!real, m.mode), robot: m.robot, rk: agentKey(m.robot), // 12-02 (user): latency-aware clips play at 16x, latency-free ones at 4x; "Sim"/"Real" top left, "latency · speed" top right
        tag: lab, tagR: real || latOf(m.mode) === "latency-aware" ? "latency-aware, 16×" : `${latOf(m.mode)}, ${m.speed || "4×"}`,
        rate: real ? 16 / (parseFloat(m.speed) || 16) : latOf(m.mode) === "latency-aware" ? 16 / (parseFloat(m.speed) || 4) : 1, src: m.src, poster: m.poster, cap: m.note || it.cap, sub: `${m.robot}, ${m.mode}`, n, j });
    }));
    (RR?.failures?.items || []).forEach((it, n) => out.push({ type: it.type, task: it.task, sim: false, set: "real", robot: MODEL(it.robot), rk: agentKey(MODEL(it.robot)),
      tag: "Real", tagR: "latency-aware, 16×", rate: 16 / it.speed, src: it.src, poster: it.poster, cap: it.cap, sub: `${MODEL(it.robot)}, ${FL.realOnly}`, n: 1e4 + n, j: 0 }));
    return out.sort((a, b) => ti(a.type) - ti(b.type) || FAIL_ORDER.indexOf(a.task) - FAIL_ORDER.indexOf(b.task) || a.n - b.n || a.j - b.j);
  })();
  // 12-03 (user: "tidy the page"): each failure filter is a compact menu, so the four fit in one row.
  const fseg = (id, label, opts) => `<label class="fsel"><span class="fsel-k">${label}</span><select id="${id}">${opts.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const failures = `<section class="pad" id="failures"><div class="wrap">
    ${head({ n: 4, title: FL.kicker, claim: FL.claim })}
    <div class="cbx fxg" data-r>
      <div class="fsel-row">${fseg("fxg-types", "Failure type", [["all", "All failures"], ...FL.items.filter((x) => failCards.some((c) => c.type === x.key)).map((x) => [x.key, x.tab || x.name])])}
      ${fseg("fxg-tasks", "Task", [["all", "All tasks"], ...FAIL_ORDER.filter((t) => failCards.some((c) => c.task === t)).map((t) => [t, t])])}
      ${fseg("fxg-sets", "Setting", SETTINGS.filter(([v]) => v === "all" || failCards.some((c) => c.set === v)))}
      ${fseg("fxg-agents", "Agent", [["all", "All agents"], ...["astra", "argon", "opus", "fable", "vla"].filter((k) => failCards.some((c) => c.rk === k)).map((k) => [k, k === "vla" ? FL.vlaLabel : MODEL(k)])])}<span class="cbx-count"></span></div>
      <p class="fxg-line" hidden></p>
      <p class="cbx-none" hidden>${FL.none}</p>
      <div class="rf-grid cbx-grid">${failCards.map((c) => `<figure class="rf-card fxg-card" data-type="${c.type}" data-task="${c.task}" data-robot="${c.rk}" data-set="${c.set}">
        <div class="fx-vid${c.sim ? " is-sim" : ""}"><video src="${c.src}" data-poster="${c.poster}"${c.rate !== 1 ? ` data-rate="${c.rate}"` : ""} muted loop playsinline preload="none" aria-label="${c.task}: ${c.cap}"></video><span class="fx-tag">${c.tag}</span><span class="fx-tag fx-tag-r">${c.tagR}</span><span class="fx-meta">${c.tag}, ${c.task}, ${c.robot}</span></div>
        <figcaption><b>${(FL.items.find((x) => x.key === c.type) || {}).tab || c.type}</b><span class="cap-full">${c.cap}</span></figcaption>
      </figure>`).join("")}</div>
    </div>
    <p class="fx-foot">${FL.foot || ""}</p>
  </div></section>`;

  // 06 Real world: the setup from above (after the paper's Fig. 7), in the same soft style as the decision-loop kitchen.
  const rwSetup = (L) => {
    const cap = (x1, y1, x2, y2) => `<path class="k-cap-o" d="M${x1} ${y1}L${x2} ${y2}"/><path class="k-cap-i" d="M${x1} ${y1}L${x2} ${y2}"/>`;
    return `<svg class="rws-svg" viewBox="0 0 400 250" role="img" aria-label="${L.robot} on the left and the ${L.human.toLowerCase()} on the right, both reaching into the ${L.space.toLowerCase()}; a ${L.head.toLowerCase()} above the robot and ${L.wrist.toLowerCase()} on its grippers.">
      <rect class="rws-table" x="100" y="46" width="200" height="164" rx="10"/>
      <text class="rws-in" x="200" y="203">${L.space}</text>
      <rect class="rws-item" x="176" y="100" width="48" height="26" rx="5"/><circle class="rws-item" cx="176" cy="160" r="9"/><circle class="rws-item" cx="224" cy="160" r="9"/>
      <g class="k-arm t-robot">${cap(62, 108, 138, 100)}<circle class="rws-cam" cx="142" cy="100" r="3.5"/></g>
      <g class="k-arm t-robot">${cap(62, 156, 146, 164)}<circle class="rws-cam" cx="150" cy="165" r="3.5"/></g>
      <rect class="k-body t-robot" x="40" y="86" width="24" height="92" rx="8"/>
      <rect class="rws-head" x="45" y="64" width="14" height="10" rx="2"/>
      <g class="k-arm is-human t-human">${cap(328, 112, 266, 104)}<circle class="k-hand" cx="264" cy="104" r="6"/></g>
      <g class="k-arm is-human t-human">${cap(328, 152, 258, 160)}<circle class="k-hand" cx="256" cy="160" r="6"/></g>
      <rect class="k-body t-human" x="324" y="98" width="22" height="66" rx="11"/>
      <circle class="k-head t-human" cx="335" cy="131" r="9"/>
      <text class="rws-lbl" x="52" y="198">${L.robot.replace(" robot", "")}</text><text class="rws-lbl rws-sub" x="52" y="212">robot</text>
      <text class="rws-lbl" x="335" y="198">${L.human}</text>
      <path class="rws-lead" d="M52 64V42"/><text class="rws-lbl rws-sub" x="52" y="36">${L.head}</text>
      <path class="rws-lead" d="M142 95V42"/><text class="rws-lbl rws-sub" x="142" y="36">${L.wrist}</text>
    </svg>`;
  };
  // 06 Real world: task difficulty in simulation and the real world, least affected on top; lines join each task.
  const rwOrder = (O) => {
    const y = (i) => 44 + i * 34;
    const L = 200, R = 330; // right edge of the simulation names, left edge of the real-world names
    const lines = O.sim.map((t, i) => { const j = O.real.indexOf(t); return `<path class="rwo-line${i !== j ? " is-swap" : ""}" d="M${L + 10} ${y(i) - 4}C${(L + R) / 2} ${y(i) - 4} ${(L + R) / 2} ${y(j) - 4} ${R - 10} ${y(j) - 4}"/>`; }).join("");
    return `<svg class="rwo-svg" viewBox="0 0 460 210" role="img" aria-label="${O.note}">
      <text class="rwo-h" x="${L}" y="16" text-anchor="end">${O.cols[0]}</text><text class="rwo-h" x="${R}" y="16">${O.cols[1]}</text>
      ${lines}
      ${O.sim.map((t, i) => `<text class="rwo-t${O.real.indexOf(t) !== i ? " is-swap" : ""}" x="${L}" y="${y(i)}" text-anchor="end">${t}</text>`).join("")}
      ${O.real.map((t, j) => `<text class="rwo-t${O.sim.indexOf(t) !== j ? " is-swap" : ""}" x="${R}" y="${y(j)}">${t}</text>`).join("")}
      <text class="rwo-k" x="0" y="${y(0)}">${O.top}</text><text class="rwo-k" x="0" y="${y(4)}">${O.bottom}</text>
      <path class="rwo-arrow" d="M8 ${y(0) + 10}V${y(4) - 16}"/><path class="rwo-arrow" d="M4 ${y(4) - 21}L8 ${y(4) - 15}L12 ${y(4) - 21}"/>
    </svg>`;
  };

  const RW = C.realWorld;
  const real = `<section class="pad" id="real"><div class="wrap">
    ${head({ n: 5, title: RW.kicker, claim: RW.claim, body: RW.body, badge: RW.badge })}
    <ul class="kr-stats is-2">${RW.stats.map((x) => `<li data-r><b>${x.value}</b><span>${x.label}</span></li>`).join("")}</ul>
    <div class="rwx" data-r>
      <figure class="rws">${rwSetup(RW.setup.labels)}<figcaption>${RW.setup.caption}</figcaption></figure>
      <div class="rwc">${[RW.compare.same, RW.compare.diff].map(([t, items], i) => `<div class="${i ? "is-diff" : ""}"><h3>${t}</h3><ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>
    </div>
    <div class="rwo-row" data-r>
      <figure class="rwo">
        <figcaption><b>${RW.order.title}</b></figcaption>
        ${rwOrder(RW.order)}
        <p>${RW.order.note}</p>
      </figure>
      <ul class="rwr-points">${RW.points.map((x) => `<li>${x}</li>`).join("")}</ul>
    </div>
    <p class="kr-note">${RW.note}</p>
  </div></section>`;

  const resources = `<section class="pad" id="resources"><div class="wrap">
    ${head({ title: C.resources.kicker, claim: C.resources.heading })}
    <div class="rs-links">${C.resources.links.map((l) => l.href
      ? `<a class="rs-link" href="${l.href}">${icon(l.label)}<b>${l.label}</b></a>`
      : `<div class="rs-link">${icon(l.label)}<b>${l.label}</b></div>`).join("")}</div>
    ${C.resources.citation ? `<p class="citation">${C.resources.citation}</p>` : ""}
  </div>
  <footer class="foot"><div class="wrap foot-in">${wordmark()}${C.resources.footer ? `<p>${C.resources.footer}</p>` : ""}</div></footer>
  </section>`;

  // 01 Benchmark: one row per contribution (text beside one still visual, sides alternating), then Table 1 folded.
  const K = C.contrib;
  const rowVisual = (r) => {
    if (r.kind === "tasks") return `<div class="cb-thumbs">${C.tasks.items.map((t, i) => `<button type="button" data-v="${i}" aria-label="${r.go}: ${t.name}"><span class="cb-img"><img src="${r.thumbs[i]}" alt="" loading="lazy"></span><span class="cb-name">${t.name}</span></button>`).join("")}</div>`;
    if (r.kind === "human" && window.PARTNER && r.anim) return PARTNER.markup(r.anim);
    if (r.kind === "human") return `<div class="cr-human">
        <img src="${r.image}" alt="${r.alt}" loading="lazy">
        <ol>${(r.steps || C.benchmark.human.steps).map(([name, tone, line], i) => `<li class="t-${tone}"><b><span>${pad(i + 1)}</span>${name}</b><p>${line}</p></li>`).join("")}</ol>
      </div>`;
    // Four evaluation modes: the animated panel (modes.js); the plain table is the fallback.
    if (r.kind === "modes" && window.MODES && r.anim) return MODES.markup(r.anim);
    if (r.kind === "modes") return `<table class="cr-modes">
        <thead><tr><th></th>${r.cols.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead>
        <tbody>${r.rows.map(([k, note, cells]) => `<tr><th scope="row"><b>${k}</b><span>${note}</span></th>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>`;
    if (r.kind === "real" && window.REALROW && r.cycle) return REALROW.markup(r.cycle);
    if (r.kind === "real") return `<div class="cr-pair" role="img" aria-label="${r.alt}">${r.pair.map(([src, tag]) => `<figure><img src="${src}" alt="" loading="lazy"><span class="ro-tag">${tag}</span></figure>`).join("")}</div>`;
    return "";
  };
  const contrib = `<section class="pad" id="benchmark-cards"><div class="wrap">
    ${head({ n: 1, title: K.kicker, claim: C.benchmark.heading })}
    <div class="cr">
      ${K.rows.map((r, i) => `<article class="cr-row is-${r.kind}">
        <div class="cr-text">
          <span class="cb-role">${r.role}</span>
          <h3>${r.title}</h3>
          <p>${r.body}</p>
          ${r.kind === "tasks" ? `<dl class="cb-chips">${C.benchmark.principles.map((p) => `<div title="${p.body}"><dt>${p.role}</dt><dd>${p.name}</dd></div>`).join("")}</dl>` : ""}
          ${r.facts ? `<dl class="cb-chips">${r.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
        </div>
        <div class="cr-media">${rowVisual(r)}</div>
      </article>`).join("")}
    </div>
    ${"" /* 12-03 (user): the "How COOK·E compares with existing benchmarks (Table 1)" toggle is gone. */}
  </div></section>`;

  // 05 Robot contributions (12-01, user): the subtasks the agents do finish on their own, simulation and real world.
  const CB = window.CONTENT_CONTRIB || null;
  const contribSec = CB?.items?.length ? `<section class="pad" id="contrib"><div class="wrap">
    ${head({ n: 5, title: CB.kicker, claim: CB.claim, body: CB.body })}
    <div class="cbx" data-r>
      <div class="seg cbx-tabs" id="cbx-tabs" role="group" aria-label="${CB.filterLabel}">${[["all", CB.all], ...C.tasks.items.map((t) => [t.name, t.name])].filter(([v]) => v === "all" || CB.items.some((it) => it.task === v)).map(([v, l], i) => `<button type="button" data-v="${v}" aria-pressed="${i === 0}">${l}</button>`).join("")}</div>
      ${fseg("cbx-sets", "Setting", SETTINGS.filter(([v]) => v === "all" || CB.items.some((it) => settingOf(it.side === "sim", it.mode) === v)))}
      <div class="cbx-row"><div class="seg cbx-tabs" id="cbx-agents" role="group" aria-label="${CB.agentLabel}">${[["all", CB.allAgents], ...["astra", "argon", "opus", "fable"].filter((k) => CB.items.some((it) => it.robot === k)).map((k) => [k, MODEL(k)])].map(([v, l], i) => `<button type="button" data-v="${v}" aria-pressed="${i === 0}">${l}</button>`).join("")}</div>${new Set(CB.items.map((it) => it.kind || "subtask")).size > 1 ? `<div class="seg cbx-tabs" id="cbx-kinds" role="group" aria-label="${CB.kindLabel}">${CB.kinds.map(([v, l], i) => `<button type="button" data-v="${v}" aria-pressed="${i === 0}">${l}</button>`).join("")}</div>` : ""}<span class="cbx-count"></span></div>
      <p class="cbx-none" hidden>${CB.none}</p>
      <div class="rf-grid cbx-grid">${CB.items.map((it) => `<figure class="rf-card cbx-card" data-task="${it.task}" data-robot="${it.robot}" data-kind="${it.kind || "subtask"}" data-set="${settingOf(it.side === "sim", it.mode)}">
        <div class="fx-vid${it.side === "sim" ? " is-sim" : ""}"><video src="${it.src}" data-poster="${it.poster}"${it.side === "real" || latOf(it.mode) === "latency-aware" ? ` data-rate="${16 / it.speed}"` : ""} muted loop playsinline preload="none" aria-label="${it.task}: ${it.cap}"></video><span class="fx-tag">${it.side === "sim" ? CB.sim : CB.real}</span><span class="fx-tag fx-tag-r">${it.side === "sim" && latOf(it.mode) !== "latency-aware" ? `${latOf(it.mode)}, ${it.speed}×` : "latency-aware, 16×"}</span><span class="fx-meta">${it.side === "sim" ? CB.sim : CB.real}, ${it.task}, ${MODEL(it.robot)}</span></div>
        <figcaption><b>${it.subtask}</b><span class="cap-full">${it.cap}</span></figcaption>
      </figure>`).join("")}</div>
    </div>
  </div></section>` : "";

  // 06 Hazardous failures (12-02, user): real-world moments in which a failure is physical (content-hazard.js). The
  // cards are .rf-card, so the clips play while on screen and open magnified on a click like those of 04 and 05.
  // 12-02 (user): every clip plays at HZ_X times real time, with no speed toggle. A clip encoded at `speed` plays at
  // rate HZ_X / speed (data-rate, which the magnified view keeps too), and the tag shows HZ_X.
  const HZ = window.CONTENT_HAZARD || null, HZ_X = 4;
  const hazardSec = HZ?.items?.length ? `<section class="pad" id="hazards"><div class="wrap">
    ${head({ n: 6, title: HZ.kicker, claim: HZ.claim, body: HZ.body })}
    <div class="rf-grid hz-grid" data-r>${HZ.items.map((it) => `<figure class="rf-card hz-card">
      <div class="fx-vid"><video src="${it.src}" data-poster="${it.poster}" data-rate="${HZ_X / it.speed}" muted loop playsinline preload="none" aria-label="${it.task}: ${it.title}"></video><span class="fx-tag">${HZ.tag}</span><span class="fx-tag fx-tag-r">${latOf(it.mode)}, ${HZ_X}×</span><span class="fx-meta">${HZ.tag}, ${it.task}, ${MODEL(it.robot)}</span></div>
      <figcaption><b>${it.title}</b><span class="cap-full">${it.cap}</span></figcaption>
    </figure>`).join("")}</div>
  </div></section>` : "";

  // 12-03 (user): the same top bar as the leaderboard page: the wordmark on the left, the leaderboard link on the right.
  $("#app").innerHTML = `
    <header class="site-top"><div class="site-top-in">
      <a class="site-home" href="#top" aria-label="COOK·E, back to top">${wordmark()}</a>
      <nav class="site-links" aria-label="Pages"><a class="site-link" href="leaderboard.html">Leaderboard →</a></nav>
    </div></header>
    <nav class="nav" aria-label="Sections"><div class="wrap nav-in">
      <a class="nav-wm" href="#top" aria-label="Back to top">${wordmark()}</a>
      <ul>${navItems.map(([l, id, n, top]) => `<li${top ? "" : ' class="is-minor"'}><a href="#${id}">${n ? `<b>${pad(n)}</b>` : ""}<span>${l}</span></a></li>`).join("")}</ul>
    </div></nav>
    <main>${hero}${tldr}${demos}${contrib}${tasks}${results}${failures}${contribSec}${hazardSec}${resources}</main>`;

  /* ---------- Equations ---------- */

  // Typeset with KaTeX when it has loaded; otherwise the LaTeX source stays as plain text.
  $$(".tex").forEach((el) => {
    if (window.katex) katex.render(el.dataset.tex, el, { displayMode: true, throwOnError: false });
  });

  /* ---------- Figures ---------- */

  if ($("#fig1")) TEASER.wire($("#fig1"), TEASER_DATA);
  if ($("#ov")) FIG.overview.init($("#ov"), C.overview); // the overview is not on the page at the moment
  if ($("#dl")) FIG.decision.init($("#dl"));

  // Canvas and SVG drawings are in px, so they read the root size that scales the CSS.
  const rootScale = () => parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;

  /* ---------- In-page links ---------- */

  // Smooth scrolling is set per click: as a page-wide CSS rule, it breaks ScrollTrigger's measuring.
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    e.preventDefault();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    $(link.getAttribute("href")).scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    history.pushState(null, "", link.getAttribute("href"));
  });

  /* ---------- Toggles ---------- */

  const segment = (el, onChange) => {
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      $$("button", el).forEach((x) => x.setAttribute("aria-pressed", x === b));
      onChange(b.dataset.v);
    });
  };

  const scrubber = (el, seek) => {
    let dragging = false;
    const at = (e) => {
      const r = el.getBoundingClientRect();
      return clamp((e.clientX - r.left) / r.width, 0, 1);
    };
    el.addEventListener("pointerdown", (e) => {
      dragging = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-drag");
      seek(at(e));
    });
    el.addEventListener("pointermove", (e) => { if (dragging) seek(at(e)); });
    const end = () => { dragging = false; el.classList.remove("is-drag"); };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 0.05, ArrowLeft: -0.05 }[e.key];
      if (step == null) return;
      e.preventDefault();
      seek(clamp(Number(el.style.getPropertyValue("--p") || 0) + step, 0, 1));
    });
  };
  const showPosition = (el, f) => {
    el.style.setProperty("--p", f);
    el.setAttribute("aria-valuenow", Math.round(f * 100));
  };

  const taskPanels = $$(".task");
  let restartTask = () => {};
  segment($("#task-tabs"), (v) => {
    taskPanels.forEach((el, i) => { el.hidden = i !== Number(v); });
    restartTask(Number(v));
    ScrollTrigger.refresh();
  });

  /* ---------- Video playback only while visible ---------- */

  // Safari only autoplays a video that is muted as a property, which markup set by innerHTML does not always give.
  const playMuted = (v) => { v.muted = true; return v.play().catch(() => {}); };
  // Videos start on their own as they scroll into view and pause when they leave; one the reader paused stays paused.
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) e.target.pause();
      else if (!e.target.dataset.held) playMuted(e.target);
    });
  }, { threshold: 0.35 });

  /* ---------- Real-world players (12-01) ---------- */

  // The 02 real-world player: one trial per task; the dialogue follows the video's time (content-real.js).
  (function realPlayers() {
    const arts = $$(".rr-task");
    if (!arts.length) return;
    const at = (x) => `${Math.floor(x / 60)}:${pad(Math.floor(x % 60))}`;
    const who = RR.rollouts.who;
    const ks = arts.map((el, i) => ({ el, it: RR.rollouts.items[i], comm: "on", clip: RR.rollouts.items[i].clips.on, v: $("video", el), log: $(".ro-log", el), count: $(".ro-count", el), play: $(".ro-play", el), track: $(".ro-track", el), shown: 0 }));
    const sync = (k) => {
      const d = k.v.duration, t = k.v.currentTime, lines = k.clip.dialogue;
      if (Number.isFinite(d) && d > 0) showPosition(k.track, t / d);
      const due = lines.filter(([a0]) => a0 <= t + 0.05).length;
      if (due < k.shown) { k.log.innerHTML = ""; k.shown = 0; }
      for (; k.shown < due; k.shown += 1) {
        const [, w, tt, text, x] = lines[k.shown];
        const li = document.createElement("li");
        li.className = `ro-msg is-${w}`;
        li.innerHTML = `<p class="ro-meta"><b>${who[w]}</b><span>${at(tt)}${x && x.ko ? `, ${RR.rollouts.translated}` : ""}</span></p><p>${text}</p>`;
        k.log.append(li);
        k.log.scrollTo({ top: k.log.scrollHeight, behavior: "smooth" });
      }
      k.count.textContent = lines.length ? `${k.shown} / ${lines.length}` : "";
      if (!lines.length && !k.log.children.length) k.log.innerHTML = `<li class="ro-empty">${RR.rollouts.silent}</li>`;
    };
    // 12-01 (user): comm. on / off switch; each task has one real trial per setting (same robot).
    const load = (k) => {
      k.clip = k.it.clips[k.comm] || k.it.clips.on;
      k.v.src = k.clip.src; k.v.poster = k.clip.poster;
      $(".rr-speed", k.el).textContent = `${RR.rollouts.tag}, ${k.clip.speed}×`;
      k.log.innerHTML = ""; k.shown = 0; k.v.currentTime = 0;
      if (!k.v.dataset.held && !k.el.hidden) playMuted(k.v);
      sync(k);
    };
    const state = (k) => { k.play.classList.toggle("is-playing", !k.v.paused); k.play.setAttribute("aria-label", k.v.paused ? "Play" : "Pause"); };
    ks.forEach((k) => {
      ["timeupdate", "seeked", "loadedmetadata"].forEach((e) => k.v.addEventListener(e, () => sync(k)));
      ["play", "pause"].forEach((e) => k.v.addEventListener(e, () => state(k)));
      k.play.addEventListener("click", () => {
        if (k.v.paused) { delete k.v.dataset.held; playMuted(k.v); } else { k.v.dataset.held = "1"; k.v.pause(); }
      });
      scrubber(k.track, (f) => { if (Number.isFinite(k.v.duration)) { k.v.currentTime = f * k.v.duration; sync(k); } });
      videoObserver.observe(k.v);
      segment($(".rr-comm", k.el), (m) => { k.comm = m; load(k); });
      sync(k);
    });
    segment($("#rr-tabs"), (v) => {
      ks.forEach((k, i) => {
        const on = i === Number(v);
        k.el.hidden = !on;
        if (!on) k.v.pause();
        else { k.v.currentTime = 0; k.log.innerHTML = ""; k.shown = 0; if (!k.v.dataset.held) playMuted(k.v); sync(k); }
      });
      ScrollTrigger.refresh();
    });
  })();

  // 04: the extra real-world failure clips play while on screen.
  $$(".rf-card video, .pt-fig video").forEach((v) => {
    if (v.dataset.rate) { v.defaultPlaybackRate = Number(v.dataset.rate); v.playbackRate = Number(v.dataset.rate); } // 12-01 (user): real clips in 04 at 16x
    videoObserver.observe(v);
  }); // 12-01: also the partner clip in 01

  // 12-01 (user): a click on a clip card (04 extra real-world failures, 05 contributions) opens it magnified, with its
  // tags and caption; Esc, the close button or a click outside the clip closes it.
  (function clipZoom() {
    const cards = $$(".rf-card");
    if (!cards.length) return;
    const box = document.createElement("dialog");
    box.className = "zoom";
    box.innerHTML = `<div class="zoom-in"><button type="button" class="zoom-x" aria-label="Close">×</button><div class="zoom-vid"><video muted loop playsinline controls></video><span class="fx-tag"></span><span class="fx-tag fx-tag-r"></span><span class="fx-meta"></span></div><p class="zoom-cap"></p></div>`;
    document.body.append(box);
    const zv = $("video", box);
    const close = () => { zv.pause(); box.close(); };
    $(".zoom-x", box).addEventListener("click", close);
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    box.addEventListener("close", () => zv.pause());
    cards.forEach((c) => {
      const v = $("video", c);
      v.closest(".fx-vid").classList.add("is-zoomable");
      v.closest(".fx-vid").addEventListener("click", () => {
        zv.src = v.currentSrc || v.src; zv.poster = v.poster || v.dataset.poster || "";
        const r = Number(v.dataset.rate) || 1;
        zv.defaultPlaybackRate = r; zv.playbackRate = r;
        $(".fx-tag", box).textContent = $(".fx-tag", c)?.textContent || "";
        $(".fx-tag-r", box).textContent = $(".fx-tag-r", c)?.textContent || "";
        $(".fx-meta", box).textContent = $(".fx-meta", c)?.textContent || "";
        $(".zoom-cap", box).innerHTML = $("figcaption", c)?.innerHTML || "";
        box.showModal();
        zv.currentTime = 0; zv.playbackRate = r; playMuted(zv);
      });
    });
  })();

  // 12-01 (user): a long clip grid shows one page of two rows (8 clips); the ‹ › arrows step to the previous or next 8.
  // A filter change goes back to the first page. pager(grid) returns show(matchedCards).
  const PAGE = 8;
  const arrow = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  // 12-01 (user, 2nd): the arrows sit at the far left and right of the grid, centred on its height; the position
  // ("9–16 of 74") sits next to the clip count.
  const pager = (grid, countEl) => {
    const bar = document.createElement("div");
    bar.className = "cbx-stage";
    grid.before(bar);
    bar.append(grid);
    bar.insertAdjacentHTML("beforeend", `<button type="button" class="cbx-arrow is-prev" data-d="-1" aria-label="Previous 8 clips">${arrow("M15 5l-7 7 7 7")}</button><button type="button" class="cbx-arrow is-next" data-d="1" aria-label="Next 8 clips">${arrow("M9 5l7 7-7 7")}</button>`);
    const pos = document.createElement("span");
    pos.className = "cbx-pos"; pos.setAttribute("aria-live", "polite");
    countEl.after(pos);
    let page = 0, list = [];
    const pages = () => Math.max(1, Math.ceil(list.length / PAGE));
    const draw = () => {
      list.forEach((c, i) => { c.hidden = Math.floor(i / PAGE) !== page; if (c.hidden) $("video", c).pause(); });
      const many = list.length > PAGE;
      $$(".cbx-arrow", bar).forEach((b) => { b.hidden = !many; });
      pos.hidden = !many;
      const a = page * PAGE + 1, b = Math.min(list.length, (page + 1) * PAGE);
      pos.textContent = `showing ${a}–${b}`;
      $("[data-d='-1']", bar).disabled = page === 0;
      $("[data-d='1']", bar).disabled = page >= pages() - 1;
      ScrollTrigger.refresh();
    };
    bar.addEventListener("click", (e) => {
      const b = e.target.closest(".cbx-arrow"); if (!b || b.disabled) return;
      page = Math.min(pages() - 1, Math.max(0, page + Number(b.dataset.d)));
      draw();
      const top = grid.getBoundingClientRect().top;
      if (top < 0) grid.scrollIntoView({ block: "start", behavior: "smooth" }); // keep the new page in view
      list.slice(page * PAGE, (page + 1) * PAGE).forEach((c) => { const v = $("video", c); if (!v.dataset.held && v.getBoundingClientRect().top < innerHeight) playMuted(v); });
    });
    return (matched) => { list = matched; page = 0; draw(); };
  };

  // 05: the task filter for the contribution clips.
  (function contribGrid() {
    const tabs = $("#cbx-tabs");
    if (!tabs) return;
    const cards = $$(".cbx-card"), none = $(".cbx-none");
    cards.forEach((c) => videoObserver.observe($("video", c)));
    // 12-01 (user): filter by task and by agent; both apply together.
    const f = { task: "all", robot: "all", kind: "all", set: "all" };
    const show = pager($("#contrib .cbx-grid"), $("#contrib .cbx-count"));
    const apply = () => {
      const m = [];
      cards.forEach((c) => {
        const on = (f.task === "all" || c.dataset.task === f.task) && (f.robot === "all" || c.dataset.robot === f.robot) && (f.kind === "all" || c.dataset.kind === f.kind) && (f.set === "all" || c.dataset.set === f.set);
        c.hidden = !on; if (on) m.push(c);
        if (!on) $("video", c).pause();
      });
      const n = m.length;
      show(m);
      none.hidden = n > 0;
      $("#contrib .cbx-count").textContent = `${n} ${n === 1 ? CB.clip : CB.clips}`;
      ScrollTrigger.refresh();
    };
    segment(tabs, (v) => { f.task = v; apply(); });
    segment($("#cbx-agents"), (v) => { f.robot = v; apply(); });
    if ($("#cbx-kinds")) segment($("#cbx-kinds"), (v) => { f.kind = v; apply(); });
    segment($("#cbx-sets"), (v) => { f.set = v; apply(); });
    apply();
  })();

  /* ---------- Task players ---------- */

  // Each task has one player: the rollout of the selected mode, its dialogue, a schematic timeline
  // of the latency mode, and the task drawing, all following the video. A mode with no rollout
  // shows the task's poster and runs the drawing on a timer.
  (function taskPlayers() {
    const T = C.tasks;
    const TL = T.timeline;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const INTRO = 2;   // seconds before the first step, for tasks with no `sync.intro`
    const STEP = 1.6;  // seconds per step while a mode has no video
    const HOLD = 3;    // seconds the finished drawing stays before a video-less mode starts over
    const clockText = (s) => `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}`;

    /* Timeline. The x axis is simulated time; the playhead is the video's position mapped to wall
     * clock. Latency on: the world never stops, a new request goes out when the last answer returns,
     * and the arm keeps moving meanwhile. Latency off: the world stops for each answer, then runs
     * `every` s until the next request. */
    const humanBlocks = [];
    for (let t = 0; t < TL.span;) for (const d of TL.human) { humanBlocks.push([t, t + d]); t += d + TL.pause; }
    const period = Math.max(TL.every, TL.latency);
    const wallSpan = (lat) => (lat === "aware" ? TL.span : (TL.span / TL.every) * (TL.latency + TL.every));
    const position = (lat, wall) => {
      if (lat === "aware") {
        const into = (wall - TL.latency) % period;
        return { sim: wall, thinking: true, moving: wall >= TL.latency && into < Math.min(TL.motion, period) };
      }
      const cycle = TL.latency + TL.every;
      const n = Math.floor(wall / cycle);
      const into = wall - n * cycle;
      return { sim: Math.min(TL.span, n * TL.every + clamp(into - TL.latency, 0, TL.every)), thinking: into < TL.latency, moving: into >= TL.latency };
    };
    let colors = null;
    const color = (name) => {
      if (!colors) colors = {};
      if (!(name in colors)) colors[name] = getComputedStyle(document.body).getPropertyValue(name);
      return colors[name];
    };
    document.addEventListener("themechange", () => { colors = null; });

    const drawTimeline = (k, frac) => {
      const cv = k.canvas;
      const { width: W, height: H } = cv.getBoundingClientRect();
      if (!W) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
      }
      const ctx = cv.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const s = rootScale();
      const wall = clamp(frac, 0, 1) * wallSpan(k.lat);
      const { sim, thinking, moving } = position(k.lat, wall);
      const left = 46 * s;
      const laneH = 14 * s;
      const hy = 2 * s;
      const ry = hy + laneH + 8 * s;
      const X = (t) => left + (t / TL.span) * (W - left - 2);
      const bar = (x, y, w, h) => {
        const width = Math.max(w, 0.5);
        ctx.beginPath();
        ctx.roundRect(x, y, width, h, Math.min(2, width / 2));
        ctx.fill();
      };

      ctx.clearRect(0, 0, W, H);
      ctx.font = `500 ${10 * s}px "Google Sans Flex", sans-serif`;
      ctx.textBaseline = "middle";
      for (let t = 0; t <= TL.span; t += 10) {
        ctx.fillStyle = color("--line");
        ctx.fillRect(X(t), hy, 1, ry + laneH - hy);
        ctx.fillStyle = color("--muted");
        ctx.textAlign = t === 0 ? "left" : t + 10 > TL.span ? "right" : "center";
        ctx.fillText(`${t}s`, X(t), ry + laneH + 10 * s);
      }
      ctx.textAlign = "left";
      ctx.fillStyle = color("--human");
      ctx.fillText(TL.lanes.human, 0, hy + laneH / 2);
      ctx.fillStyle = color("--robot");
      ctx.fillText(TL.lanes.robot, 0, ry + laneH / 2);

      // Human: work still ahead is faint, work done is solid.
      ctx.fillStyle = color("--f-human");
      for (const [a, b] of humanBlocks) {
        const e = Math.min(b, TL.span);
        ctx.globalAlpha = 0.18;
        bar(X(a), hy, X(e) - X(a), laneH);
        ctx.globalAlpha = 1;
        if (Math.min(sim, e) > a) bar(X(a), hy, X(Math.min(sim, e)) - X(a), laneH);
      }
      // Robot: latency on stacks inference (upper strip) over motion (lower strip); latency off
      // marks each pause for an answer with a red tick.
      if (k.lat === "aware") {
        for (let t = 0; t < sim; t += period) {
          ctx.fillStyle = color("--f-think");
          bar(X(t) + 1, ry, X(Math.min(t + TL.latency, sim)) - X(t) - 2, laneH * 0.42);
          if (sim > t + TL.latency) {
            ctx.fillStyle = color("--f-robot");
            bar(X(t + TL.latency), ry + laneH * 0.5, X(Math.min(t + TL.latency + Math.min(TL.motion, period), sim)) - X(t + TL.latency), laneH * 0.5);
          }
        }
      } else {
        ctx.fillStyle = color("--f-robot");
        bar(X(0), ry, X(sim) - X(0), laneH);
        ctx.fillStyle = color("--f-tomato");
        for (let t = 0; t <= sim; t += TL.every) ctx.fillRect(X(t) - 0.75, ry - 2, 1.5, laneH + 4);
      }
      const frozen = k.lat === "free" && thinking;
      ctx.strokeStyle = frozen ? color("--tomato") : color("--fg");
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(X(sim), hy - 2);
      ctx.lineTo(X(sim), ry + laneH + 2);
      ctx.stroke();

      const st = TL.states;
      const text = `${TL.read.sim} ${clockText(sim)}, ${TL.read.wall} ${clockText(wall)}, ${k.lat === "aware" ? (moving ? st.thinkMove : st.think) : frozen ? st.paused : st.running}`;
      if (text !== k.readText) {
        k.readText = text;
        k.read.textContent = text;
        k.read.classList.toggle("is-paused", frozen);
      }
    };

    /* Player state */
    const tasks = T.items.map((t, i) => {
      const el = taskPanels[i];
      const steps = t.flow.steps.length * (t.sync?.rounds ?? 1);
      const intro = t.sync?.intro ?? INTRO;
      return {
        t, el, steps, intro,
        tf: $(".tf", el), slot: $(".tp-media", el), log: $(".ro-log", el), count: $(".ro-count", el),
        canvas: $(".tl-canvas", el), read: $(".tl-read", el), modeTag: $(".tl-mode", el), meta: $(".tp-meta", el),
        play: $(".ro-play", el), track: $(".ro-track", el), speed: $(".tp-speed", el),
        lat: T.switches.lat.options[0][0], comm: T.switches.comm.options[0][0],
        clip: null, video: null, length: intro + (steps + 1) * STEP + HOLD,
        // Videos start on their own even with reduced motion (the reader can pause them); only the drawn clock stays still.
        clock: 0, held: false, rate: 1, phase: null, shown: 0, said: 0, readText: "",
      };
    });

    // -1 is the layout before anyone acts, steps is the finished task.
    const phaseAt = (k, time, d) => {
      if (k.video && k.clip?.at) return Math.min(k.steps, k.clip.at.filter((a) => time >= a).length - 1);
      if (time < k.intro) return -1;
      const per = k.video ? (d - k.intro) / (k.steps + 1) : STEP; // a video's last slot shows the finished task
      return Math.min(k.steps, Math.floor((time - k.intro) / per));
    };
    const duration = (k) => {
      if (!k.video) return k.length;
      return k.video.readyState > 0 && Number.isFinite(k.video.duration) ? k.video.duration : null;
    };

    const follow = (k) => k.log.scrollTo({ top: k.log.scrollHeight, behavior: reduced ? "auto" : "smooth" });
    const syncChat = (k, time) => {
      const lines = k.clip?.dialogue;
      if (!lines) return;
      const due = lines.filter(([a]) => a <= time + 0.05).length;
      if (due < k.shown) { k.log.innerHTML = ""; k.shown = 0; } // the clip looped or was dragged back
      for (; k.shown < due; k.shown += 1) {
        const [, who, sim, text] = lines[k.shown];
        const li = document.createElement("li");
        li.className = `ro-msg is-${who}`;
        li.innerHTML = `<p class="ro-meta"><b>${k.clip.who[who]}</b><span>${clockText(sim)}</span></p><p>${text}</p>`;
        k.log.append(li);
      }
      k.count.textContent = lines.length ? `${k.shown} / ${lines.length}` : ""; // 12-01: no "0 / 0" with comm. off
      if (k.shown !== k.said) { k.said = k.shown; follow(k); }
    };

    const show = (k) => {
      const d = duration(k);
      if (d == null) return;
      const time = k.video ? k.video.currentTime : k.clock;
      const phase = phaseAt(k, time, d);
      if (phase !== k.phase) {
        k.phase = phase;
        if (k.tf) FIG.taskPhase(k.tf, k.t, phase);
      }
      showPosition(k.track, time / d);
      syncChat(k, time);
      drawTimeline(k, time / d);
    };

    const state = (k) => {
      const paused = k.video ? k.video.paused : k.held;
      k.play.classList.toggle("is-playing", !paused);
      k.play.setAttribute("aria-label", paused ? "Play" : "Pause");
    };

    // Loads the rollout of the selected mode, or the placeholder when there is none.
    const open = (k) => {
      const names = T.modeNames;
      // `clips` is keyed by latency and communication; a mode with no recorded run shows the placeholder.
      const mode = `${names[k.lat]}, ${names[k.comm]}`;
      const id = k.t.clips?.[`${k.lat}-${k.comm}`];
      k.clip = id ? C.rollouts[id] : null;
      if (k.video) { videoObserver.unobserve(k.video); k.video.pause(); }
      k.slot.innerHTML = k.clip
        ? `${media({ src: k.clip.src, poster: k.clip.poster, label: k.clip.label })}<span class="ro-tag">${k.clip.view}</span><span class="ro-tag ro-model">${T.models[k.clip.robot] || k.clip.robot}</span>`
        : media({ src: "", poster: k.t.poster, label: `${k.t.name}: ${mode}`, spec: T.pending });
      k.video = $("video", k.slot);
      k.meta.textContent = "";
      k.meta.hidden = true; // 12-01 (user): no "<model> with the simulated human · public recipe" line under the video
      k.modeTag.textContent = mode;
      k.rate = 1;
      // 11-30 (user): no speed buttons; rollouts always play at their recorded 4x (playback rate 1).
      k.speed.innerHTML = "";
      k.shown = 0;
      k.said = 0;
      k.phase = null;
      k.readText = "";
      // 12-01: a comm.-off rollout has no messages (empty dialogue); say so instead of leaving the panel blank.
      k.log.innerHTML = !k.clip ? `<li class="ro-empty">${T.chat.none}</li>` : k.clip.dialogue?.length ? "" : `<li class="ro-empty">${T.chat.off}</li>`;
      k.count.textContent = "";
      k.clock = reduced ? k.intro + k.steps * STEP : 0;
      if (k.video) {
        const v = k.video;
        if (k.held) v.dataset.held = "1";
        v.addEventListener("play", () => state(k));
        v.addEventListener("pause", () => state(k));
        v.addEventListener("loadedmetadata", () => show(k));
        videoObserver.observe(v);
      }
      state(k);
      show(k);
    };

    tasks.forEach((k) => {
      k.play.addEventListener("click", () => {
        k.held = !(k.video ? k.video.paused : k.held);
        if (k.video) {
          if (k.held) { k.video.dataset.held = "1"; k.video.pause(); }
          else { delete k.video.dataset.held; playMuted(k.video); }
        }
        state(k);
      });
      segment($(".tp-lat", k.el), (v) => { k.lat = v; open(k); });
      segment($(".tp-comm", k.el), (v) => { k.comm = v; open(k); });
      segment(k.speed, (v) => {
        k.rate = Number(v);
        if (k.video) k.video.playbackRate = k.rate;
      });
      scrubber(k.track, (f) => {
        const d = duration(k);
        if (d == null) return;
        if (k.video) k.video.currentTime = f * d;
        else k.clock = f * d;
        show(k);
      });
      open(k);
    });

    restartTask = (i) => {
      tasks.forEach((k, j) => { if (j !== i && k.video) k.video.pause(); });
      const k = tasks[i];
      if (!reduced) k.clock = 0;
      k.phase = null;
      if (k.video) {
        k.video.currentTime = 0;
        if (!k.held) playMuted(k.video);
      }
      show(k);
    };

    let visible = false;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 }).observe($(".tasks-panel"));
    // About a screen before the player arrives, buffer the shown task's video so it starts as soon as it is in view.
    let near = false;
    const buffer = () => {
      const k = tasks.find((x) => !x.el.hidden);
      if (!near || !k || !k.video || k.video.preload === "auto") return;
      k.video.preload = "auto";
      if (k.video.readyState === 0 && k.video.paused) k.video.load(); // load() restarts a video, so never on one that plays
    };
    new IntersectionObserver(([e]) => { near = e.isIntersecting; buffer(); }, { rootMargin: "300px 0px" }).observe($(".tasks-panel")); // 12-03 (user: performance): 300 px ahead, not a full screen

    let prev = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.1, (now - prev) / 1000);
      prev = now;
      const k = tasks.find((x) => !x.el.hidden);
      if (k && visible) {
        if (!k.video && !k.held && !reduced) k.clock = (k.clock + dt * k.rate) % k.length;
        buffer();
        show(k);
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  })();

  /* ---------- Metrics: collaboration against burden ---------- */

  // Points start on "Human alone" and move out the first time the plot comes into view. The mode
  // switches move them; the task chips change the task. The axes fit the points shown.
  /* ---------- Key results: the race ----------
   * Time to finish relative to one person alone (1): two people take T_HH / T_H; a team with a robot takes
   * 1 − S · (1 − T_HH / T_H). Both are averaged over the five tasks and four agents with communication on, latency-free
   * and latency-aware. Every line fills at its own pace; the rank shows when it finishes. */
  (function raceLines() {
    const D = window.LEADERBOARD;
    const ol = $("#kr-race");
    if (!ol) return; // key results are not on the page at the moment
    const ids = D.tasks.map((t) => t.id);
    const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
    const ratio = (t) => KR.ref[t][1] / KR.ref[t][0];
    const team = (m) => mean(ids.flatMap((t) => D.sb[t][m].map(([S]) => 1 - S * (1 - ratio(t)))));
    const times = [mean(ids.map(ratio)), 1, team("free-on"), team("aware-on")];
    const order = times.map((_, i) => i).sort((a, b) => times[a] - times[b]);
    const lis = [...ol.children];
    lis.forEach((li, i) => {
      li.style.setProperty("--t", times[i].toFixed(3));
      li.querySelector(".kr-rank").textContent = KR.ranks[order.indexOf(i)];
    });
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SEC = 3; // seconds for one person alone
    let timers = [];
    const run = () => {
      timers.forEach(clearTimeout);
      ol.classList.remove("is-run");
      lis.forEach((li) => li.classList.remove("is-done"));
      void ol.offsetWidth; // restart the transitions
      ol.classList.add("is-run");
      timers = lis.map((li, i) => setTimeout(() => li.classList.add("is-done"), still ? 0 : times[i] * SEC * 1000));
    };
    ol.style.setProperty("--sec", `${SEC}s`);
    if (still) run();
    else new IntersectionObserver(([e], obs) => { if (e.isIntersecting) { obs.disconnect(); run(); } }, { threshold: 0.6 }).observe(ol);
    $("#kr-replay").addEventListener("click", run);
  })();

  /* ---------- 05 Why robots fail: W bars grow on first view ---------- */
  (function wBars() {
    const segs = $$("#wb-rows .wb-track i");
    if (!segs.length || $(".wb").hidden) return; // the W chart is not on the page at the moment
    const MAX = 60;
    const grow = () => segs.forEach((el, i) => {
      el.style.transitionDelay = `${Math.floor(i / 3) * 120 + (i % 3) * 60}ms`;
      el.style.width = `${(Number(el.dataset.w) / MAX) * 100}%`;
    });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { grow(); return; }
    new IntersectionObserver(([e], obs) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      grow();
    }, { threshold: 0.35 }).observe($("#wb-rows"));
  })();

  /* ---------- Demo candidates (temporary): every draft listed in media/demovideo/demos.json ---------- */
  // The hero loop starts at once, behind the intro door, and pauses only while the hero is scrolled away.
  const heroVideo = $(".hero-media video");
  if (heroVideo) {
    // 12-03 (user: performance): while the 3D intro plays, the hero loop waits; it starts loading when the door begins
    // to open (about 1.5 s in) or when the intro hands over, whichever comes first. Without the intro it starts at once.
    const startHero = () => {
      if (heroVideo.dataset.started) return;
      heroVideo.dataset.started = "1";
      heroVideo.autoplay = true;
      heroVideo.preload = "auto";
      playMuted(heroVideo);
      heroVideo.addEventListener("canplay", () => { if (heroVideo.paused) playMuted(heroVideo); }, { once: true });
      videoObserver.observe(heroVideo);
    };
    if (heroVideo.preload === "none" && window.COOKE_INTRO) Promise.race([window.COOKE_INTRO.entering, new Promise((r) => setTimeout(r, 1500))]).then(startHero);
    else startHero();
  }

  // 12-03 (user: performance): clip-card posters (Robot failures, Robot contributions, Hazardous failures) load only when
  // the card comes within about a screen of the viewport, and cards added later by the filters are watched as well.
  const posterIO = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const v = e.target;
    if (v.dataset.poster) { v.poster = v.dataset.poster; delete v.dataset.poster; }
    posterIO.unobserve(v);
  }), { rootMargin: "100% 0px" });
  const watchPosters = (root) => root.querySelectorAll("video[data-poster]").forEach((v) => posterIO.observe(v));
  watchPosters(document);
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => {
    if (n.nodeType !== 1) return;
    if (n.matches("video[data-poster]")) posterIO.observe(n);
    watchPosters(n);
  }))).observe($("#app"), { childList: true, subtree: true });

  // Real runs beside the simulation players: play while in view, like the other videos.
  $$(".tp-real video").forEach((v) => videoObserver.observe(v));
  // 03 Results: the metric cards animate when they come into view (proposal F).
  // 03 Results: the mode switch shows one set of table rows.
  $(".rt-modes")?.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $$(".rt-modes button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $$(".rt-table tbody").forEach((tb) => { tb.hidden = tb.dataset.mode !== b.dataset.mode; });
  });

  (function setupMetricCards() {
    const root = $(".mk");
    if (!root) return;
    const run = (on) => {
      root.classList.toggle("is-run", on);
      $$("[data-w]", root).forEach((i) => { i.style.width = on ? `${i.dataset.w}%` : "0"; });
      $$(".mk-boxes i", root).forEach((b, j) => { b.className = ""; if (on) setTimeout(() => { b.className = j < 7 ? "is-ok" : "is-no"; }, 110 * j); });
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return run(true);
    new IntersectionObserver((es) => es.forEach((e) => run(e.isIntersecting)), { threshold: 0.35 }).observe(root);
  })();

  // 04: filters for the failure grid (type, task, agent), applied together.
  (function failGrid() {
    const root = $("#failures .fxg");
    if (!root) return;
    const cards = $$(".fxg-card", root), none = $(".cbx-none", root), line = $(".fxg-line", root), count = $(".cbx-count", root);
    const f = { type: "all", task: "all", robot: "all", set: "all" };
    const show = pager($(".cbx-grid", root), count);
    const apply = () => {
      const m = [];
      cards.forEach((c) => {
        const on = (f.type === "all" || c.dataset.type === f.type) && (f.task === "all" || c.dataset.task === f.task) && (f.robot === "all" || c.dataset.robot === f.robot) && (f.set === "all" || c.dataset.set === f.set);
        c.hidden = !on; if (on) m.push(c);
        if (!on) $("video", c).pause();
      });
      const n = m.length;
      show(m);
      none.hidden = n > 0;
      count.textContent = `${n} ${n === 1 ? "clip" : "clips"}`;
      line.hidden = f.type === "all";
      if (!line.hidden) line.textContent = FL.items.find((x) => x.key === f.type)?.line || "";
      ScrollTrigger.refresh();
    };
    const pick = (id, set) => $(id).addEventListener("change", (e) => { set(e.target.value); apply(); });
    pick("#fxg-types", (v) => { f.type = v; });
    pick("#fxg-tasks", (v) => { f.task = v; });
    pick("#fxg-agents", (v) => { f.robot = v; });
    pick("#fxg-sets", (v) => { f.set = v; });
    apply();
  })();

  (function realSlider() {
    const slides = $$(".rw-slide");
    if (!slides.length) return; // the slider is not on the page at the moment
    const dots = $(".rw-dots");
    let at = 0;
    const go = (i) => {
      at = (i + slides.length) % slides.length;
      slides.forEach((el, j) => {
        el.hidden = j !== at;
        if (j !== at) $("video", el).pause();
      });
      $$("button", dots).forEach((b, j) => b.setAttribute("aria-pressed", j === at));
      const v = $("video", slides[at]);
      v.currentTime = 0;
      playMuted(v);
    };
    slides.forEach((el) => {
      const v = $("video", el);
      videoObserver.observe(v);
      v.addEventListener("ended", () => go(at + 1));
    });
    $(".rw-nav.is-prev").addEventListener("click", () => go(at - 1));
    $(".rw-nav.is-next").addEventListener("click", () => go(at + 1));
    segment(dots, (v) => go(Number(v)));
  })();

  /* ---------- Demo video: one big play button over the poster; the browser's controls come with playback ---------- */

  (() => {
    const btn = $(".dm-play"), v = $("#demo video");
    if (!btn || !v) return;
    btn.addEventListener("click", () => {
      v.controls = true;
      btn.hidden = true;
      v.play().catch(() => {});
      v.focus();
    });
  })();

  /* ---------- Benchmark: the four modes panel plays while on screen ---------- */

  const modesRow = C.contrib.rows.find((r) => r.kind === "modes");
  $$(".cr-media .md").forEach((el) => MODES.wire(el, modesRow.anim));
  // 11-30: the human partner's decision loop and the five tasks in simulation and the real world (partner.js).
  const humanRow = C.contrib.rows.find((r) => r.kind === "human"), realRow = C.contrib.rows.find((r) => r.kind === "real");
  if (window.PARTNER) $$(".cr-media .pt").forEach((el) => PARTNER.wire(el, humanRow.anim));
  if (window.REALROW) $$(".cr-media .rr").forEach((el) => REALROW.wire(el, realRow.cycle));

  /* ---------- Benchmark cards: a task thumbnail opens that task's rollout ---------- */

  $(".cb-thumbs")?.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $(`#task-tabs button[data-v="${b.dataset.v}"]`)?.click();
    $("#tasks").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  /* ---------- Rollouts: the 360° scene viewer opens on the task in view ---------- */

  // The button stays hidden until the turntable renders are in media/turntable/ (turntable.js whenRendered).
  if ($("#tt-btn")) window.TURNTABLE.whenRendered(() => { $("#tt-btn").hidden = false; });
  $("#tt-btn")?.addEventListener("click", () => {
    const on = $('#task-tabs button[aria-pressed="true"]');
    window.TURNTABLE.open(on ? Number(on.dataset.v) : 0);
  });

  /* ---------- Scroll motion ---------- */

  gsap.registerPlugin(ScrollTrigger);

  const nav = $(".nav");
  // The rail (and the narrow-screen bar) appears once the hero has passed.
  ScrollTrigger.create({
    trigger: ".hero", start: "bottom 10%",
    onEnter: () => nav.classList.add("is-on"),
    onLeaveBack: () => nav.classList.remove("is-on"),
  });
  // The side rail steps aside for the closing block.
  ScrollTrigger.create({
    trigger: "#resources", start: "top 55%",
    onToggle: (self) => nav.classList.toggle("is-end", self.isActive),
  });

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    // Opening: the awning drops, then the title block fades in.
    const opening = gsap.timeline({ defaults: { ease: "power3.out" }, paused: !!window.COOKE_INTRO })
      .from(".hero .awning i", { scaleY: 0, duration: 0.6, stagger: { each: 0.015, from: "center" } })
      .from(".hero-body > *", { autoAlpha: 0, duration: 0.6 }, "-=.3");
    // After the door intro (intro.js): the hero image waits slightly enlarged behind the door and settles as the
    // visitor walks through, so the walk carries on into the page; the opening plays once they are inside.
    const intro = window.COOKE_INTRO;
    if (intro) {
      const settle = gsap.fromTo(".hero-media", { scale: 1.12 }, { scale: 1, duration: 2, ease: "power2.out", paused: true });
      intro.entering.then(() => settle.play());
      intro.entered.then(() => opening.play());
    }

    // Large figures fade in once.
    gsap.set("[data-r]", { autoAlpha: 0 });
    ScrollTrigger.batch("[data-r]", {
      start: "top 92%", once: true,
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, duration: 0.5, ease: "power2.out", overwrite: true }),
    });

    // Benchmark rows come in once, like chapters: the text from its own side, the visual from the other side
    // a beat later. Stacked (narrow screens) they rise a little instead.
    $$(".cr-row").forEach((row) => {
      const side = row.classList.contains("is-flip") ? 1 : -1; // where the text sits: -1 left, 1 right
      const stacked = matchMedia("(max-width: 760px)").matches;
      const text = $(".cr-text", row), visual = $(".cr-media", row);
      gsap.set([text, visual], { autoAlpha: 0 });
      ScrollTrigger.create({
        trigger: row, start: "top 85%", once: true,
        onEnter: () => {
          const from = (s) => (stacked ? { x: 0, y: 18 } : { x: 28 * s, y: 0 });
          gsap.fromTo(text, from(side), { x: 0, y: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out" });
          gsap.fromTo(visual, from(-side), { x: 0, y: 0, autoAlpha: 1, duration: 0.6, delay: 0.12, ease: "power2.out" });
        },
      });
    });
  });

  // Nav highlights the current section.
  navItems.forEach(([, id]) => {
    const link = $(`.nav a[href="#${id}"]`);
    ScrollTrigger.create({
      trigger: `#${id}`, start: "top 50%", end: "bottom 50%",
      onToggle: (self) => link.classList.toggle("is-active", self.isActive),
    });
  });

  $$(".ev-more").forEach((d) => d.addEventListener("toggle", () => ScrollTrigger.refresh()));
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  $$("img").forEach((img) => img.addEventListener("load", () => ScrollTrigger.refresh()));
  $$("video").forEach((v) => v.addEventListener("loadedmetadata", () => ScrollTrigger.refresh()));
})();
