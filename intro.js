/* Door intro for the COOK·E page, drawn in the look of the leaderboard's chef (media/leaderboard_chef_v3.webp).
 * A sliding door covers the page: the chef comes up behind the counter, the menu card comes in, the mouse on the
 * hat hops, the sign turns from Closed to Open, and the door slides aside with the chef to show the page.
 *
 * It plays on every load. A click, tap, key or scroll plays the rest at 4× speed, and so does "Skip intro".
 * It does not run with prefers-reduced-motion, without GSAP, or while window.COOKE_INTRO_OFF is set (index.html).
 * Hand-off to main.js: window.COOKE_INTRO.entering resolves as the door starts to slide (the hero image settles),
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

  /* ---------- Markup ---------- */

  // The dishes go on the menu. Cleanup is the house's own chore, so it sits under a rule as a to-do.
  const chore = (t) => /clean/i.test(t.name);
  const dishes = tasks.filter((t) => !chore(t));
  const chores = tasks.filter(chore);
  const list = (ts) => `<ul>${ts.map((t) => `<li>${t.name}</li>`).join("")}</ul>`;
  const menu = tasks.length ? `<div class="intro-menu"><div class="intro-list">
      <b>Today's menu</b>${list(dishes)}
      ${chores.length ? `<hr><b>To do</b>${list(chores)}` : ""}
    </div></div>` : "";

  const el = document.createElement("div");
  el.className = "intro";
  el.innerHTML = `
    <div class="intro-door" aria-hidden="true"><div class="intro-wall">
      <div class="intro-chef"><i></i><i class="is-patch"></i><i class="is-mouse"></i></div>
      <div class="intro-counter"></div>
      <div class="intro-sign">
        <i class="intro-peg"></i>
        <svg class="intro-cord" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M8 20L50 2L92 20"/></svg>
        <div class="intro-card">
          <div class="intro-face is-closed">Closed</div>
          <div class="intro-face is-open">Open</div>
        </div>
      </div>
      ${menu}
      </div><i class="intro-edge"></i>
    </div>
    <button class="intro-skip" type="button">Skip intro</button>`;
  document.body.append(el);
  root.classList.add("intro-running");
  unpend();

  const $ = (s) => el.querySelector(s);
  const $$ = (s) => [...el.querySelectorAll(s)];
  const door = $(".intro-door");
  const chef = $(".intro-chef");
  const mouse = $(".is-mouse");
  const patch = $(".is-patch");
  const sign = $(".intro-sign");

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

  gsap.set(chef, { yPercent: 100 });
  gsap.set(sign, { transformOrigin: "50% 0%" });
  gsap.set($$(".intro-list, .intro-list b, .intro-list li, .intro-list hr"), { autoAlpha: 0 });

  const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" }, onComplete: finish });
  // 1. The chef comes up behind the counter, and the menu card is pinned up line by line.
  tl.to(chef, { yPercent: 0, duration: 0.9, ease: "power3.out" }, 0.1)
    .to($$(".intro-list"), { autoAlpha: 1, duration: 0.35 }, 0.5)
    .fromTo($$(".intro-list"), { y: 10 }, { y: 0, duration: 0.5 }, 0.5)
    .to($$(".intro-list b, .intro-list li, .intro-list hr"), { autoAlpha: 1, duration: 0.3, stagger: 0.045 }, 0.62)
    // 2. The mouse hops on the hat, and the sign turns from Closed to Open and swings to rest on its cord.
    .set(patch, { opacity: 1 }, 1.0)
    .to(mouse, { yPercent: -2.6, duration: 0.17, ease: "power2.out" }, 1.0)
    .to(mouse, { yPercent: 0, duration: 0.36, ease: "bounce.out" }, 1.17)
    .set(patch, { opacity: 0 }, 1.54)
    .to(sign, { rotation: -7, duration: 0.18, ease: "sine.out" }, 1.08)
    .to($(".intro-card"), { rotationY: 180, duration: 0.55, ease: "back.out(1.6)" }, 1.18)
    .to(sign, { rotation: 0, duration: 1.1, ease: "elastic.out(1, 0.32)" }, 1.26)
    // 3. The door: a short pull the other way, then it slides aside with the chef (the hero image settles
    //    behind it, main.js). The overlay goes once the door has left the screen.
    .to(door, { xPercent: 1.1, duration: 0.26, ease: "sine.inOut" }, 1.78)
    .addLabel("open", 2.04)
    .call(() => entering(), null, "open")
    .to($(".intro-skip"), { autoAlpha: 0, duration: 0.2 }, "open")
    .to(door, { xPercent: 0, x: () => -(innerWidth + 40), duration: 0.95, ease: "power3.inOut" }, "open");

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

  // Start once the chef's picture and the font are in, or after 1.2 s, whichever comes first.
  const picture = new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = resolve;
    img.src = "media/leaderboard_chef_v3.webp";
  });
  let fonts = Promise.resolve();
  try { fonts = Promise.all([document.fonts.load('600 1em "Google Sans Flex"'), document.fonts.load('450 1em "Google Sans Flex"')]); } catch { /* no font loading API */ }
  Promise.race([Promise.all([picture, fonts.catch(() => {})]), new Promise((r) => setTimeout(r, 1200))]).then(() => setTimeout(start, 120));
})();
