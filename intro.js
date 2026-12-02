/* Door intro for the COOK·E page. The chef and the brass mouse of the leaderboard picture
 * (media/leaderboard_chef_v4.webp) are redrawn here as SVG, part by part, so they can be animated like a cartoon:
 * the chef pops up behind the counter and lands with a squash, the tall hat wobbles like jelly, the mouse leaps
 * off the hat, whacks the sign from Closed to Open with its spatula and backflips home, and the door whips aside
 * with everything on it trailing behind.
 *
 * It plays on every load. A click, tap, key or scroll plays the rest at 4× speed, and so does "Skip intro".
 * It does not run with prefers-reduced-motion, without GSAP, or while window.COOKE_INTRO_OFF is set (index.html).
 * Hand-off to main.js: window.COOKE_INTRO.entering resolves as the door starts to leave (the hero image settles),
 * and .entered when the door is gone (the awning drops and the title comes in). The menu card lists the tasks
 * from content.js (tasks.items). */
(() => {
  const root = document.documentElement;
  const unpend = () => root.classList.remove("intro-pending");
  if (window.COOKE_INTRO_OFF || matchMedia("(prefers-reduced-motion: reduce)").matches || !window.gsap) { unpend(); return; }

  // The door always opens onto the top of the page: a reload must not bring back the last scroll position, and a
  // section link (#results) is followed only once the intro has ended (see finish).
  try { history.scrollRestoration = "manual"; } catch { /* not supported */ }
  const toTop = () => scrollTo(0, 0);
  toTop();
  addEventListener("load", toTop, { once: true });

  const C = window.CONTENT || {};
  const tasks = C.tasks?.items || [];

  let entering;
  let entered;
  window.COOKE_INTRO = {
    entering: new Promise((resolve) => { entering = resolve; }),
    entered: new Promise((resolve) => { entered = resolve; }),
  };

  /* ---------- Drawing (stage units: 1000 × 1000, the counter's top edge at y = 860) ---------- */

  const INK = "#4f3127";
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

  // The dishes go on the menu. Cleanup is the house's own chore, so it sits under a rule as a to-do.
  const chore = (t) => /clean/i.test(t.name);
  const dishes = tasks.filter((t) => !chore(t));
  const chores = tasks.filter(chore);
  let menu = "";
  if (tasks.length) {
    let y = 258;
    const line = (cls, s) => { const t = `<text class="${cls}" x="676" y="${y}">${esc(s)}</text>`; y += 28; return t; };
    let rows = line("t-head", "Today's menu") + dishes.map((t) => line("t-item", t.name)).join("");
    if (chores.length) {
      rows += `<path d="M676 ${y - 10}H824" stroke="${INK}" stroke-opacity=".28" stroke-width="1.5"/>`;
      y += 20;
      rows += line("t-head", "To do") + chores.map((t) => line("t-item", t.name)).join("");
    }
    menu = `<g class="s-menu">
      <rect x="652" y="216" width="196" height="${y - 28 + 22 - 216}" rx="7" fill="#fffdfa" stroke="${INK}" stroke-width="2.2"/>
      ${rows}<circle cx="750" cy="216" r="7" fill="#c9973f"/></g>`;
  }

  // The fluted crown of the hat: seven flutes with round tops.
  const crown = `M402 472V314${"a14 14 0 0 1 28 0".repeat(7)}V472Z`;
  const flutes = [430, 458, 486, 514, 542, 570].map((x) => `M${x} 318V462`).join("");

  const mouse = `<g class="c-mouse"><g class="c-mouse-r"><g class="c-mouse-s">
      <path d="M522 262C556 274 590 254 584 222C580 202 558 206 562 222" fill="none" stroke="#b47a30" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M494 266L486 296M516 266L524 296" stroke="#a66c28" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="481" cy="297" rx="10" ry="5.5" fill="#b47a30"/><ellipse cx="529" cy="297" rx="10" ry="5.5" fill="#b47a30"/>
      <path d="M527 238C546 242 546 258 530 264" fill="none" stroke="#b47a30" stroke-width="5.5" stroke-linecap="round"/>
      <ellipse cx="505" cy="248" rx="25" ry="29" fill="url(#ci-brass)"/>
      <path d="M505 222V276" stroke="#a66c28" stroke-width="1.6" opacity=".7"/>
      <circle cx="496" cy="241" r="4" fill="#f6a02c"/><circle cx="514" cy="241" r="4" fill="#f6a02c"/>
      <g class="c-arm">
        <path d="M487 238L459 222" stroke="#b47a30" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M462 230L446 190" stroke="#e2531c" stroke-width="7" stroke-linecap="round"/>
        <g transform="rotate(-22 444 186)">
          <rect x="429" y="140" width="30" height="42" rx="5" fill="#bdb7b0"/>
          <path d="M437 149V172M444 149V172M451 149V172" stroke="#faf6f5" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M444 182V190" stroke="#a9a29b" stroke-width="5"/>
        </g>
        <circle cx="460" cy="223" r="5" fill="#a66c28"/>
      </g>
      <g class="c-mhead">
        <circle cx="496" cy="170" r="16" fill="#c98d3a"/><circle cx="496" cy="170" r="10.5" fill="#f08a3c"/>
        <circle cx="525" cy="177" r="16" fill="#c98d3a"/><circle cx="525" cy="177" r="10.5" fill="#f08a3c"/>
        <path d="M484 186L452 204L486 217Z" fill="#c98d3a" stroke="#c98d3a" stroke-width="5" stroke-linejoin="round"/>
        <ellipse cx="502" cy="201" rx="24" ry="21" fill="url(#ci-brass)"/>
        <circle cx="450" cy="204" r="5" fill="#8c5a20"/>
        <path d="M489 198q6 -7 12 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M468 211q10 8 19 1" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    </g></g></g>`;

  const el = document.createElement("div");
  el.className = "intro";
  el.innerHTML = `
    <div class="intro-door" aria-hidden="true"><div class="intro-wall">
      <svg class="intro-stage" viewBox="0 0 1000 1000">
        <defs>
          <linearGradient id="ci-hat" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#f5dcb6"/><stop offset=".28" stop-color="#fdf3e1"/><stop offset=".7" stop-color="#fcefd8"/><stop offset="1" stop-color="#f1d5ab"/></linearGradient>
          <linearGradient id="ci-brim" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fef4e3"/><stop offset="1" stop-color="#f6ddb6"/></linearGradient>
          <linearGradient id="ci-skin" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e88a40"/><stop offset=".55" stop-color="#f9a95c"/></linearGradient>
          <radialGradient id="ci-shirt" cx=".5" cy=".1" r=".9"><stop offset="0" stop-color="#fdebcd"/><stop offset=".7" stop-color="#fbdcae"/><stop offset="1" stop-color="#f3c78f"/></radialGradient>
          <linearGradient id="ci-apron" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f58636"/><stop offset="1" stop-color="#f47a2e"/></linearGradient>
          <radialGradient id="ci-brass" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#e6bb6c"/><stop offset=".6" stop-color="#c98d3a"/><stop offset="1" stop-color="#a66c28"/></radialGradient>
          <pattern id="ci-stripe" width="15" height="10" patternUnits="userSpaceOnUse"><path d="M7 0V10" stroke="#e7b680" stroke-width="1.6" opacity=".7"/></pattern>
          <clipPath id="ci-body"><path d="M420 566C330 580 210 640 165 740C138 800 134 870 150 980H850C866 870 862 800 835 740C790 640 670 580 580 566Z"/></clipPath>
        </defs>

        <g class="s-sign">
          <path d="M222 314L290 264L358 314" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="290" cy="263" r="7" fill="#c9973f"/>
          <g class="s-card">
            <g class="s-closed"><rect x="203" y="313" width="174" height="92" rx="7" fill="#fffdfa" stroke="${INK}" stroke-width="2.2"/><text class="t-sign" x="290" y="373">Closed</text></g>
            <g class="s-open"><rect x="203" y="313" width="174" height="92" rx="7" fill="#f6893c" stroke="${INK}" stroke-width="2.2"/><text class="t-sign" x="290" y="373">Open</text></g>
          </g>
        </g>
        ${menu}

        <g class="c-chef">
          <g class="c-body">
            <path d="M420 566C330 580 210 640 165 740C138 800 134 870 150 980H850C866 870 862 800 835 740C790 640 670 580 580 566Z" fill="url(#ci-shirt)"/>
            <rect x="120" y="560" width="760" height="420" fill="url(#ci-stripe)" clip-path="url(#ci-body)"/>
            <path d="M228 700C212 760 214 820 226 880M772 700C788 760 786 820 774 880" fill="none" stroke="#e2ad76" stroke-width="5" stroke-linecap="round" opacity=".7"/>
            <path d="M420 560L446 566L398 664L360 664Z" fill="#f47a2e"/><path d="M580 560L554 566L602 664L640 664Z" fill="#f47a2e"/>
            <path d="M360 656H640C664 704 724 806 764 980H236C276 806 336 704 360 656Z" fill="url(#ci-apron)"/>
            <path d="M362 660H638" stroke="#e36d24" stroke-width="3" stroke-linecap="round" opacity=".6"/>
          </g>
          <g class="c-head">
            <path d="M428 486H572L580 548C580 590 420 590 420 548Z" fill="url(#ci-skin)"/>
            <path d="M406 554C450 598 550 598 594 554L598 578C552 626 448 626 402 578Z" fill="#ef5f24"/>
            <g class="c-tails">
              <path d="M556 600C540 626 532 652 546 676C566 662 576 632 568 602Z" fill="#d94e18"/>
              <path d="M562 598C588 614 618 640 626 670C598 670 574 642 558 608Z" fill="#ef5f24"/>
            </g>
            <ellipse cx="561" cy="598" rx="16" ry="14" fill="#e2531c"/>
          </g>
          <g class="c-hat">
            <path d="${crown}" fill="url(#ci-hat)"/>
            <path d="${flutes}" stroke="#eccb9b" stroke-width="3" stroke-linecap="round" opacity=".75"/>
            <rect x="394" y="458" width="212" height="44" rx="13" fill="url(#ci-brim)"/>
            <path d="M406 498H594" stroke="#e9c896" stroke-width="3" stroke-linecap="round" opacity=".7"/>
            ${mouse}
          </g>
        </g>

        <g class="s-pow" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round">
          <path d="M392 300L410 282M398 322L424 320M384 284L390 258"/>
        </g>

        <rect x="-3000" y="860" width="7000" height="700" fill="#f3e7d6"/>
        <path d="M-3000 860H4000" stroke="${INK}" stroke-width="2.4"/>
      </svg>
      <i class="intro-grain"></i>
    </div><i class="intro-edge"></i></div>
    <button class="intro-skip" type="button">Skip intro</button>`;
  document.body.append(el);
  root.classList.add("intro-running");
  unpend();

  const $ = (s) => el.querySelector(s);
  const $$ = (s) => [...el.querySelectorAll(s)];
  const door = $(".intro-door");
  const chef = $(".c-chef");
  const hat = $(".c-hat");
  const tails = $(".c-tails");
  const mouseXY = $(".c-mouse");   // where the mouse is
  const mouseR = $(".c-mouse-r");  // how it is turned
  const mouseS = $(".c-mouse-s");  // squash and stretch, about its feet
  const arm = $(".c-arm");
  const sign = $(".s-sign");
  const card = $(".s-card");
  const pow = $(".s-pow");
  const menuCard = $$(".s-menu");

  // The browser bar takes the wall colour while the intro runs.
  const meta = document.querySelector('meta[name="theme-color"]');
  const themeColor = meta?.content;
  if (meta) meta.content = "#faf6f5";

  /* ---------- Ending and skipping ---------- */

  let started = false;
  let fast = false;
  let finished = false;
  let safety = 0;
  const KEYS = new Set([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"]);
  const onKey = (e) => { if (KEYS.has(e.key)) e.preventDefault(); hurry(); };
  const onScroll = (e) => { e.preventDefault(); hurry(); };

  const finish = () => {
    if (finished) return;
    finished = true;
    entering();
    entered();
    root.classList.remove("intro-running");
    clearTimeout(safety);
    removeEventListener("keydown", onKey, true);
    removeEventListener("wheel", onScroll);
    removeEventListener("touchmove", onScroll);
    tl.kill();
    el.remove();
    // main.js keeps the theme's colour in data-page while the intro runs (night mode can change it meanwhile).
    if (meta) meta.content = meta.dataset.page || themeColor;
    removeEventListener("load", toTop);
    const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  };

  /* ---------- Timeline ---------- */

  // Pivots, in stage units: the chef squashes about the counter, the hat about its brim, the mouse about its feet.
  gsap.set(chef, { svgOrigin: "500 900", y: 1200, scaleX: 0.88, scaleY: 1.18 });
  gsap.set(hat, { svgOrigin: "500 498", scaleY: 1.18, scaleX: 0.93 });
  gsap.set(tails, { svgOrigin: "561 598", rotation: -70 });
  gsap.set(mouseR, { svgOrigin: "505 240" });
  gsap.set(mouseS, { svgOrigin: "505 300" });
  gsap.set(arm, { svgOrigin: "487 238" });
  gsap.set(sign, { svgOrigin: "290 263" });
  gsap.set(card, { svgOrigin: "290 359" });
  gsap.set($(".s-open"), { autoAlpha: 0 });
  gsap.set(pow, { svgOrigin: "378 312", scale: 0, autoAlpha: 0 });
  gsap.set(menuCard, { svgOrigin: "750 216", scale: 0, rotation: -18 });
  gsap.set(door, { transformOrigin: "50% 100%" });

  const POP = 0.1;    // the chef pops up
  const LAND = 0.52;  // and lands
  const HOP = 1.3;    // the mouse crouches, then leaps
  const HIT = 1.72;   // the spatula meets the sign
  const HOME = 2.14;  // the mouse is back on the hat
  const PULL = 2.42;  // the door draws back
  const GO = 2.62;    // and goes
  // Where the mouse hangs in the air to hit the sign, from its place on the hat.
  const AIR = { x: -52, y: -6 };

  const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" }, onComplete: finish });

  // 1. The chef pops up from behind the counter, stretched, overshoots, and lands with a squash.
  tl.to(chef, { y: -34, duration: 0.3, ease: "power3.out" }, POP)
    .to(chef, { y: 0, duration: 0.12, ease: "power2.in" }, POP + 0.3)
    .to(chef, { scaleX: 1.13, scaleY: 0.84, duration: 0.11, ease: "power2.out" }, LAND - 0.1)
    .to(chef, { scaleX: 1, scaleY: 1, duration: 0.9, ease: "elastic.out(1.1, 0.34)" }, LAND + 0.01)
    // The hat trails behind on the way up, flattens on landing, then wobbles like jelly.
    .to(hat, { scaleX: 1.22, scaleY: 0.58, duration: 0.12, ease: "power2.in" }, LAND - 0.08)
    .to(hat, { scaleX: 1, scaleY: 1, duration: 1.15, ease: "elastic.out(1.05, 0.2)" }, LAND + 0.04)
    .to(hat, { skewX: -15, duration: 0.14, ease: "sine.out" }, LAND - 0.02)
    .to(hat, { skewX: 0, duration: 1.1, ease: "elastic.out(1.3, 0.17)" }, LAND + 0.12)
    // The mouse is thrown up by the landing and comes down with a squash of its own.
    .to(mouseXY, { y: -58, duration: 0.24, ease: "power2.out" }, LAND + 0.06)
    .to(arm, { rotation: 55, duration: 0.24 }, LAND + 0.06)
    .to(mouseXY, { y: 0, duration: 0.22, ease: "power2.in" }, LAND + 0.3)
    .to(arm, { rotation: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" }, LAND + 0.5)
    .to(mouseS, { scaleX: 1.3, scaleY: 0.66, duration: 0.07 }, LAND + 0.5)
    .to(mouseS, { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1.2, 0.3)" }, LAND + 0.57)
    // The neckerchief flies up and flutters down; the sign and the menu card feel the thump.
    .to(tails, { rotation: 0, duration: 1.2, ease: "elastic.out(1.2, 0.22)" }, LAND)
    .to(sign, { rotation: 9, duration: 0.1, ease: "sine.out" }, LAND)
    .to(sign, { rotation: 0, duration: 1.1, ease: "elastic.out(1, 0.22)" }, LAND + 0.1)
    .to(menuCard, { scale: 1, duration: 0.5, ease: "back.out(2.4)" }, LAND + 0.08)
    .to(menuCard, { rotation: 0, duration: 1.2, ease: "elastic.out(1.2, 0.2)" }, LAND + 0.08)

    // 2. The mouse crouches, leaps off the hat winding up the spatula, and whacks the sign.
    .to(mouseS, { scaleX: 1.28, scaleY: 0.62, duration: 0.15, ease: "power2.out" }, HOP)
    .to(hat, { scaleY: 0.93, duration: 0.15 }, HOP)
    .to(mouseS, { scaleX: 0.8, scaleY: 1.3, duration: 0.1, ease: "power2.out" }, HOP + 0.16)
    .to(mouseS, { scaleX: 1, scaleY: 1, duration: 0.2 }, HOP + 0.26)
    .to(hat, { scaleY: 1, duration: 0.7, ease: "elastic.out(1.4, 0.2)" }, HOP + 0.16)
    .to(mouseXY, { x: AIR.x, duration: 0.26, ease: "power1.out" }, HOP + 0.16)
    .to(mouseXY, { y: AIR.y - 44, duration: 0.17, ease: "power2.out" }, HOP + 0.16)
    .to(mouseXY, { y: AIR.y, duration: 0.09, ease: "power1.in" }, HOP + 0.33)
    .to(mouseR, { rotation: 14, duration: 0.24 }, HOP + 0.16)
    .to(arm, { rotation: 62, duration: 0.22, ease: "power2.out" }, HOP + 0.14)
    .to(arm, { rotation: -58, duration: 0.07, ease: "power3.in" }, HIT - 0.07)
    .to(mouseR, { rotation: -16, duration: 0.07, ease: "power3.in" }, HIT - 0.07)
    // The sign is knocked away, spins over to Open and swings to rest; ink ticks mark the hit.
    .to(pow, { scale: 1, autoAlpha: 1, duration: 0.09, ease: "back.out(3)" }, HIT)
    .to(pow, { scale: 1.5, autoAlpha: 0, duration: 0.2, ease: "power1.in" }, HIT + 0.12)
    .to(sign, { rotation: 34, duration: 0.13, ease: "power2.out" }, HIT)
    .to(sign, { rotation: 0, duration: 1.3, ease: "elastic.out(1.2, 0.2)" }, HIT + 0.13)
    .to(card, { scaleX: 0, duration: 0.08, ease: "power1.in" }, HIT)
    .set($(".s-closed"), { autoAlpha: 0 }, HIT + 0.08)
    .set($(".s-open"), { autoAlpha: 1 }, HIT + 0.08)
    .to(card, { scaleX: 1, duration: 0.6, ease: "elastic.out(1.2, 0.3)" }, HIT + 0.08)
    // It bounces off the hit into a backflip and lands on the hat, which squashes under it.
    .to(mouseXY, { x: 0, duration: 0.36, ease: "power1.inOut" }, HIT + 0.06)
    .to(mouseXY, { y: -104, duration: 0.19, ease: "power2.out" }, HIT + 0.06)
    .to(mouseXY, { y: 0, duration: 0.17, ease: "power2.in" }, HIT + 0.25)
    .to(mouseR, { rotation: 360, duration: 0.36, ease: "power1.inOut" }, HIT + 0.06)
    .set(mouseR, { rotation: 0 }, HOME)
    .to(arm, { rotation: 0, duration: 0.5, ease: "elastic.out(1, 0.35)" }, HIT + 0.2)
    .to(mouseS, { scaleX: 1.34, scaleY: 0.6, duration: 0.07 }, HOME)
    .to(mouseS, { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1.3, 0.3)" }, HOME + 0.07)
    .to(hat, { scaleX: 1.1, scaleY: 0.8, duration: 0.08 }, HOME)
    .to(hat, { scaleX: 1, scaleY: 1, duration: 0.8, ease: "elastic.out(1.3, 0.2)" }, HOME + 0.08)
    .to(chef, { scaleX: 1.02, scaleY: 0.97, duration: 0.08 }, HOME)
    .to(chef, { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1.2, 0.3)" }, HOME + 0.08)

    // 3. The door draws back a little, then whips off to the left, leaning, with the hat, the neckerchief, the
    //    sign and the menu card trailing behind (the hero image settles behind it, main.js).
    .to(door, { xPercent: 2.4, duration: 0.2, ease: "sine.inOut" }, PULL)
    .to(hat, { rotation: -9, skewX: 6, duration: 0.2, ease: "sine.inOut" }, PULL)
    .to(sign, { rotation: 12, duration: 0.2, ease: "sine.inOut" }, PULL)
    .to(menuCard, { rotation: 10, duration: 0.2, ease: "sine.inOut" }, PULL)
    .addLabel("open", GO)
    .call(() => entering(), null, "open")
    .to($(".intro-skip"), { autoAlpha: 0, duration: 0.15 }, "open")
    .to(door, { xPercent: 0, x: () => -(innerWidth + innerHeight * 0.16 + 60), skewX: -7, duration: 0.6, ease: "power2.in" }, "open")
    .to(hat, { rotation: 17, skewX: -16, duration: 0.4, ease: "power2.out" }, "open")
    .to(tails, { rotation: -62, duration: 0.35 }, "open")
    .to(mouseR, { rotation: 20, duration: 0.3 }, "open")
    .to(arm, { rotation: 70, duration: 0.3 }, "open")
    .to(sign, { rotation: -38, duration: 0.4 }, "open")
    .to(menuCard, { rotation: -30, duration: 0.4 }, "open");

  const start = () => { if (!started) { started = true; tl.play(); } };
  function hurry() {
    if (!fast) { fast = true; tl.timeScale(4); }
    start();
  }

  addEventListener("keydown", onKey, true);
  addEventListener("wheel", onScroll, { passive: false });
  addEventListener("touchmove", onScroll, { passive: false });
  el.addEventListener("pointerdown", hurry);
  $(".intro-skip").addEventListener("click", hurry);
  safety = setTimeout(finish, 12000);

  // Start once the sign's font is in, or after 0.8 s, whichever comes first.
  let fonts = Promise.resolve();
  try { fonts = Promise.all([document.fonts.load('600 1em "Google Sans Flex"'), document.fonts.load('450 1em "Google Sans Flex"')]); } catch { /* no font loading API */ }
  Promise.race([fonts.catch(() => {}), new Promise((r) => setTimeout(r, 800))]).then(() => setTimeout(start, 120));
})();
