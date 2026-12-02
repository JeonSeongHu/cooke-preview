/* Door intro for the COOK·E page. The chef and the brass mouse of the leaderboard picture
 * (media/leaderboard_chef_v4.webp) are redrawn here as SVG, part by part, with the soft airbrushed shading of the
 * picture, and animated like a cartoon: the chef pops up behind the counter and lands with a squash, the tall hat
 * wobbles like jelly, the mouse leaps off the hat, whacks the sign from Closed to Open with its spatula and
 * backflips home, and the door whips aside with everything on it trailing behind.
 *
 * Speed: each part's SVG (gradients, blurs, grain) is drawn ONCE into a canvas before the intro starts (bake).
 * While it plays, only transforms and opacity of HTML boxes change, each on its own compositor layer (intro.css).
 * If a part cannot be baked in time, its SVG is shown live in a plain form (no grain, no blurred shading).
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
  const blur = (id, s) => `<filter id="${id}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
  // Paper grain laid over a part's own shape. a and b set how much of the noise shows.
  const grain = (id, freq, a, b, seed) => `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="${seed}" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 .42  0 0 0 0 .22  0 0 0 0 .1  0 0 0 ${a} ${b}" result="g"/>
    <feComposite in="g" in2="SourceAlpha" operator="in" result="gi"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gi"/></feMerge></filter>`;
  const brass = (p) => `
    <radialGradient id="${p}-br" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#fff4d2"/><stop offset=".18" stop-color="#f6d591"/><stop offset=".52" stop-color="#d39a45"/><stop offset=".86" stop-color="#a36a25"/><stop offset="1" stop-color="#875317"/></radialGradient>`;
  const rivet = (x, y, r = 1.7) => `<circle cx="${x + 0.5}" cy="${y + 0.7}" r="${r + 0.2}" fill="#6a4212" opacity=".65"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f9dfa2"/>`;
  // A limb: a brass rod with a light line along its upper left side.
  const rod = (d, w) => `<path d="${d}" fill="none" stroke="#a8742b" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f3d08f" stroke-width="${w * 0.28}" stroke-linecap="round" transform="translate(-1 -1.2)" opacity=".85"/>`;

  /* The hat: a fluted crown, each flute rounded by its own light and shade, and a brim. */
  const drawHat = (g) => {
    const crown = `M404 476C398 422 394 362 398 318${"a14.57 13 0 0 1 29.14 0".repeat(7)}C606 362 602 422 596 476Z`;
    const flutes = Array.from({ length: 7 }, (_, i) => `<rect x="${(398 + 29.14 * i).toFixed(2)}" y="296" width="29.14" height="184" fill="url(#h-fl)"/>`).join("");
    return `<defs>
        <linearGradient id="h-cr" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#f1cb98"/><stop offset=".12" stop-color="#fbe6c6"/><stop offset=".36" stop-color="#fff5e4"/><stop offset=".7" stop-color="#fbe5c4"/><stop offset="1" stop-color="#e6ae70"/></linearGradient>
        <linearGradient id="h-fl" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#b9742c" stop-opacity=".3"/><stop offset=".2" stop-color="#fff" stop-opacity=".5"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#b06a24" stop-opacity=".34"/></linearGradient>
        <linearGradient id="h-top" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".2" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#b9742c" stop-opacity="0"/><stop offset="1" stop-color="#b9742c" stop-opacity=".34"/></linearGradient>
        <linearGradient id="h-bm" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff6e6"/><stop offset=".6" stop-color="#fbe4c0"/><stop offset="1" stop-color="#efc893"/></linearGradient>
        <linearGradient id="h-bs" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#c98440" stop-opacity=".22"/><stop offset=".2" stop-color="#c98440" stop-opacity="0"/><stop offset=".62" stop-color="#c98440" stop-opacity="0"/><stop offset="1" stop-color="#c2772e" stop-opacity=".5"/></linearGradient>
        <clipPath id="h-cc"><path d="${crown}"/></clipPath>
        ${blur("h-b2", 1.6)}${blur("h-b6", 6)}${grain("h-gr", 1.1, 0.2, -0.06, 3)}
      </defs>
      <g ${g ? 'filter="url(#h-gr)"' : ""}>
        <path d="${crown}" fill="url(#h-cr)"/>
        <g clip-path="url(#h-cc)">
          <g filter="url(#h-b2)">${flutes}</g>
          <path d="${crown}" fill="url(#h-top)"/>
          <path d="${crown}" fill="none" stroke="#c48038" stroke-opacity=".4" stroke-width="12" filter="url(#h-b6)"/>
        </g>
        <path d="M392 464Q500 453 608 464V494Q608 505 597 505Q500 513 403 505Q392 505 392 494Z" fill="url(#h-bm)"/>
        <path d="M392 464Q500 453 608 464V494Q608 505 597 505Q500 513 403 505Q392 505 392 494Z" fill="url(#h-bs)"/>
        <path d="M398 466Q500 456 602 466" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round" filter="url(#h-b2)"/>
      </g>`;
  };

  /* The chef below the hat: face and neck, striped shirt, apron with its straps, and the neckerchief's band. */
  const drawTorso = (g) => {
    const shirt = "M420 566C330 580 210 640 165 740C138 800 134 870 150 990H850C866 870 862 800 835 740C790 640 670 580 580 566Z";
    const apron = "M358 660Q500 650 642 660C666 708 726 810 768 990H232C274 810 334 708 358 660Z";
    const face = "M424 482H576C583 518 575 546 560 558L563 596H437L440 558C425 546 417 518 424 482Z";
    const band = "M404 552C448 590 552 590 596 552L601 578C554 622 446 622 399 578Z";
    // Stripes run down from the collar and bend outwards over the shoulders and sleeves.
    const stripes = Array.from({ length: 41 }, (_, i) => {
      const u = i / 20 - 1;
      return `M${(500 + u * 88).toFixed(1)} 560Q${(500 + u * 305).toFixed(1)} ${(600 + Math.abs(u) * 18).toFixed(1)} ${(500 + u * 376).toFixed(1)} 900`;
    }).join("");
    return `<defs>
        <radialGradient id="t-sh" cx=".34" cy=".12" r="1"><stop offset="0" stop-color="#fff4e2"/><stop offset=".5" stop-color="#fbe2bb"/><stop offset="1" stop-color="#eeb873"/></radialGradient>
        <linearGradient id="t-ap" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fd9141"/><stop offset=".5" stop-color="#f98433"/><stop offset="1" stop-color="#f37a2c"/></linearGradient>
        <linearGradient id="t-fc" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d8702a"/><stop offset=".22" stop-color="#f0903f"/><stop offset=".6" stop-color="#fdb26a"/><stop offset="1" stop-color="#ffc184"/></linearGradient>
        <linearGradient id="t-bd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ff8a4a"/><stop offset=".5" stop-color="#f4661f"/><stop offset="1" stop-color="#cf4b12"/></linearGradient>
        <linearGradient id="t-st" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ff9a52"/><stop offset="1" stop-color="#e96a22"/></linearGradient>
        <clipPath id="t-cs"><path d="${shirt}"/></clipPath><clipPath id="t-ca"><path d="${apron}"/></clipPath><clipPath id="t-cf"><path d="${face}"/></clipPath><clipPath id="t-cb"><path d="${band}"/></clipPath>
        ${blur("t-b2", 2)}${blur("t-b5", 5)}${blur("t-b10", 10)}${blur("t-b18", 18)}
        ${grain("t-gr", 1.1, 0.2, -0.06, 5)}${grain("t-fab", 1.5, 0.3, -0.1, 11)}
      </defs>
      <g ${g ? 'filter="url(#t-gr)"' : ""}>
        <path d="${shirt}" fill="url(#t-sh)"/>
        <g clip-path="url(#t-cs)">
          <path d="${stripes}" fill="none" stroke="#dc8a45" stroke-opacity=".5" stroke-width="1.5"/>
          <ellipse cx="300" cy="650" rx="90" ry="46" fill="#fff" opacity=".5" filter="url(#t-b18)" transform="rotate(-28 300 650)"/>
          <ellipse cx="712" cy="646" rx="70" ry="36" fill="#fff" opacity=".28" filter="url(#t-b18)" transform="rotate(28 712 646)"/>
          <path d="${shirt}" fill="none" stroke="#d48a3e" stroke-opacity=".38" stroke-width="30" filter="url(#t-b10)"/>
          <path d="M176 800Q214 818 252 804M186 836Q220 850 250 840M824 800Q786 818 748 804M814 836Q780 850 750 840" fill="none" stroke="#c9792f" stroke-opacity=".4" stroke-width="7" stroke-linecap="round" filter="url(#t-b5)"/>
          <path d="${apron}" fill="none" stroke="#b56a26" stroke-opacity=".32" stroke-width="20" filter="url(#t-b10)" transform="translate(0 4)"/>
          <path d="${band}" fill="#a85c1c" opacity=".45" filter="url(#t-b5)" transform="translate(2 12)"/>
        </g>
        <path d="M446 568L468 573L424 664L396 664Z" fill="#fde6c4"/><path d="M554 568L532 573L576 664L604 664Z" fill="#f6d6a8"/>
        <path d="M418 560L446 568L396 668L356 668Z" fill="url(#t-st)"/><path d="M582 560L554 568L604 668L644 668Z" fill="#e8651f"/>
        <g ${g ? 'filter="url(#t-fab)"' : ""}>
          <path d="${apron}" fill="url(#t-ap)"/>
          <g clip-path="url(#t-ca)">
            <ellipse cx="430" cy="760" rx="150" ry="120" fill="#ffc48a" opacity=".3" filter="url(#t-b18)"/>
            <path d="${apron}" fill="none" stroke="#c9520f" stroke-opacity=".3" stroke-width="40" filter="url(#t-b18)"/>
            <path d="M358 663Q500 653 642 663" fill="none" stroke="#ffb983" stroke-opacity=".8" stroke-width="3" filter="url(#t-b2)"/>
            <path d="M360 672Q500 662 640 672" fill="none" stroke="#c2500f" stroke-opacity=".3" stroke-width="5" filter="url(#t-b2)"/>
          </g>
        </g>
        <path d="${face}" fill="url(#t-fc)"/>
        <g clip-path="url(#t-cf)">
          <ellipse cx="500" cy="486" rx="92" ry="20" fill="#b4520f" opacity=".6" filter="url(#t-b10)"/>
          <ellipse cx="500" cy="560" rx="66" ry="8" fill="#cf6f25" opacity=".55" filter="url(#t-b5)"/>
          <path d="${face}" fill="none" stroke="#c96a22" stroke-opacity=".5" stroke-width="16" filter="url(#t-b5)"/>
          <ellipse cx="470" cy="532" rx="30" ry="16" fill="#ffd9a8" opacity=".45" filter="url(#t-b10)"/>
        </g>
        <path d="${band}" fill="url(#t-bd)"/>
        <g clip-path="url(#t-cb)">
          <path d="M402 566C450 606 550 606 598 566" fill="none" stroke="#b63c08" stroke-opacity=".55" stroke-width="5" filter="url(#t-b2)"/>
          <path d="M408 556C452 592 548 592 592 556" fill="none" stroke="#ffb07a" stroke-opacity=".75" stroke-width="6" filter="url(#t-b2)"/>
          <path d="M404 584C452 624 548 624 596 584" fill="none" stroke="#ff9458" stroke-opacity=".5" stroke-width="5" filter="url(#t-b2)"/>
        </g>
      </g>`;
  };

  /* The neckerchief's knot and its two tails, with their shadow on the apron. */
  const drawTails = (g) => {
    const a = "M556 600C540 626 530 654 546 682C568 664 578 632 568 602Z";
    const b = "M562 598C590 612 622 640 630 674C600 674 574 644 558 608Z";
    return `<defs>
        <linearGradient id="k-a" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ee6a26"/><stop offset="1" stop-color="#bf410c"/></linearGradient>
        <linearGradient id="k-b" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ff8f4e"/><stop offset=".6" stop-color="#ee6222"/><stop offset="1" stop-color="#d04a10"/></linearGradient>
        <radialGradient id="k-k" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffa468"/><stop offset=".5" stop-color="#ea5c1e"/><stop offset="1" stop-color="#ad3a08"/></radialGradient>
        ${blur("k-b1", 1.3)}${blur("k-b5", 5)}${grain("k-gr", 1.5, 0.3, -0.1, 8)}
      </defs>
      <g fill="#7a340a" opacity=".32" filter="url(#k-b5)" transform="translate(4 8)"><path d="${a}"/><path d="${b}"/></g>
      <g ${g ? 'filter="url(#k-gr)"' : ""}>
        <path d="${a}" fill="url(#k-a)"/>
        <path d="M560 608C552 632 545 654 548 674" fill="none" stroke="#9a3206" stroke-opacity=".55" stroke-width="2.4" filter="url(#k-b1)"/>
        <path d="M554 606C542 628 536 650 544 670" fill="none" stroke="#ff9a5e" stroke-opacity=".5" stroke-width="2.6" filter="url(#k-b1)"/>
        <path d="${b}" fill="url(#k-b)"/>
        <path d="M566 608C588 628 608 650 623 668" fill="none" stroke="#a83a08" stroke-opacity=".55" stroke-width="2.4" filter="url(#k-b1)"/>
        <path d="M574 604C598 618 618 640 627 664" fill="none" stroke="#ffc096" stroke-opacity=".7" stroke-width="3.4" filter="url(#k-b1)"/>
        <ellipse cx="561" cy="598" rx="17" ry="15" fill="url(#k-k)"/>
        <path d="M552 590Q562 598 556 610" fill="none" stroke="#a83a08" stroke-opacity=".5" stroke-width="2" filter="url(#k-b1)"/>
      </g>`;
  };

  /* The mouse: polished brass plates with seams and rivets, orange inner ears. Its spatula arm is a part of its own. */
  const drawMouse = () => {
    const tail = "M526 268C560 282 596 258 588 222C583 200 558 204 562 222";
    const ear = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#m-br)"/><circle cx="${x}" cy="${y}" r="${r - 4.6}" fill="url(#m-ear)"/><path d="M${x - r + 7} ${y - 3}A${r - 6} ${r - 6} 0 0 1 ${x + 2} ${y - r + 6}" fill="none" stroke="#b8440e" stroke-opacity=".45" stroke-width="2.2" stroke-linecap="round" filter="url(#m-b1)"/>`;
    return `<defs>${brass("m")}
        <radialGradient id="m-ear" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#ffb06a"/><stop offset=".6" stop-color="#f17f34"/><stop offset="1" stop-color="#cf5518"/></radialGradient>
        <radialGradient id="m-bt" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff6b8"/><stop offset=".45" stop-color="#ffc233"/><stop offset="1" stop-color="#e2800f"/></radialGradient>
        <radialGradient id="m-ns" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#f7d595"/><stop offset=".6" stop-color="#a8742b"/><stop offset="1" stop-color="#6f4614"/></radialGradient>
        ${blur("m-b1", 1)}${blur("m-b3", 2.6)}
      </defs>
      <path d="${tail}" fill="none" stroke="#a8742b" stroke-width="6.6" stroke-linecap="round"/>
      <path d="${tail}" fill="none" stroke="#7a4d16" stroke-opacity=".6" stroke-width="6.6" stroke-dasharray="1.2 6.4"/>
      <path d="${tail}" fill="none" stroke="#f8dc9c" stroke-opacity=".85" stroke-width="1.8" stroke-linecap="round" transform="translate(-1.2 -1.5)"/>
      ${ear(497, 168, 17)}
      ${rod("M495 276L487 294", 7)}${rod("M516 276L524 294", 7)}
      <ellipse cx="481" cy="298" rx="11" ry="5.6" fill="url(#m-br)"/><ellipse cx="530" cy="298" rx="11" ry="5.6" fill="url(#m-br)"/>
      ${rod("M531 240L547 249", 6.6)}${rod("M548 250L535 263", 6)}
      <circle cx="548" cy="250" r="4.8" fill="url(#m-br)"/><circle cx="533" cy="264" r="4.8" fill="url(#m-br)"/>
      <ellipse cx="505" cy="251" rx="27" ry="31" fill="url(#m-br)"/>
      <ellipse cx="493" cy="236" rx="7" ry="11" fill="#fff" opacity=".6" filter="url(#m-b3)" transform="rotate(24 493 236)"/>
      <path d="M479.5 247Q505 255 530.5 247" fill="none" stroke="#7a4d16" stroke-opacity=".75" stroke-width="1.3"/>
      <path d="M480 248.6Q505 256.6 530 248.6" fill="none" stroke="#ffe9b6" stroke-opacity=".7" stroke-width="1"/>
      <path d="M505 254V281" stroke="#7a4d16" stroke-opacity=".6" stroke-width="1.2"/><path d="M506.2 254V281" stroke="#ffe9b6" stroke-opacity=".5" stroke-width=".9"/>
      ${rivet(487, 254)}${rivet(523, 254)}${rivet(500, 262)}${rivet(500, 272)}${rivet(510, 262)}${rivet(510, 272)}
      <circle cx="496" cy="238" r="4.4" fill="url(#m-bt)"/><circle cx="514" cy="238" r="4.4" fill="url(#m-bt)"/>
      <circle cx="529" cy="238" r="6.6" fill="url(#m-br)"/><circle cx="516" cy="275" r="6.4" fill="url(#m-br)"/>
      <path d="M450 198C466 180 488 175 508 177C526 180 534 192 533 205C531 219 517 226 501 225C484 223 466 213 450 198Z" fill="url(#m-br)"/>
      <ellipse cx="487" cy="189" rx="11" ry="4.6" fill="#fff" opacity=".6" filter="url(#m-b3)" transform="rotate(-22 487 189)"/>
      <path d="M470 216C486 224 506 228 520 222" fill="none" stroke="#7a4d16" stroke-opacity=".5" stroke-width="3" filter="url(#m-b1)"/>
      <circle cx="449" cy="197" r="6" fill="url(#m-ns)"/>
      ${ear(527, 179, 18)}
      <path d="M490 198q6.5 -8 13 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M468 210q11 9 22 2" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
      ${rivet(519, 213, 1.4)}${rivet(524, 206, 1.4)}${rivet(512, 218, 1.4)}`;
  };

  const drawArm = () => `<defs>${brass("a")}
      <linearGradient id="a-st" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fdfcfb"/><stop offset=".34" stop-color="#cbc6c1"/><stop offset=".56" stop-color="#efedea"/><stop offset="1" stop-color="#a39e99"/></linearGradient>
      <pattern id="a-brush" width="60" height="2.2" patternUnits="userSpaceOnUse"><path d="M0 1H60" stroke="#fff" stroke-opacity=".55" stroke-width=".6"/></pattern>
    </defs>
    ${rod("M487 238L470 229", 6.6)}${rod("M469 228L458 216", 6)}
    <circle cx="469" cy="228" r="4.8" fill="url(#a-br)"/>
    <path d="M462 226L449 190" stroke="#b9480f" stroke-width="9.4" stroke-linecap="round"/><path d="M462 226L449 190" stroke="#f58a3e" stroke-width="6.6" stroke-linecap="round"/>
    <path d="M459.4 224L447 190" stroke="#ffc79a" stroke-opacity=".85" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M449 190L446 179" stroke="#8f8a85" stroke-width="4.4"/><path d="M448 190L445 179" stroke="#efedea" stroke-width="1.2"/>
    <g transform="rotate(-20 446 178)">
      <rect x="427" y="131" width="38" height="49" rx="7" fill="url(#a-st)" stroke="#8a8580" stroke-width=".9"/>
      <rect x="427" y="131" width="38" height="49" rx="7" fill="url(#a-brush)"/>
      <rect x="428.6" y="132.6" width="34.8" height="45.8" rx="5.6" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1"/>
      <g fill="#f4ece6" stroke="#7a7570" stroke-opacity=".7" stroke-width=".9"><rect x="434.6" y="139" width="4.8" height="27" rx="2.4"/><rect x="443.6" y="139" width="4.8" height="27" rx="2.4"/><rect x="452.6" y="139" width="4.8" height="27" rx="2.4"/></g>
    </g>
    <circle cx="458" cy="216" r="6.2" fill="url(#a-br)"/><path d="M454 213q4 -2 8 1M453.6 217q4 -2 8.6 1" fill="none" stroke="#7a4d16" stroke-opacity=".6" stroke-width="1"/>
    <circle cx="487" cy="238" r="6.6" fill="url(#a-br)"/>`;

  /* The sign's cord and its brass peg, with a faint shadow on the wall. */
  const drawCord = () => `<defs><radialGradient id="c-pg" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff0c4"/><stop offset=".5" stop-color="#d9a548"/><stop offset="1" stop-color="#96661f"/></radialGradient>${blur("c-b2", 2.2)}</defs>
    <path d="M222 314L290 264L358 314" fill="none" stroke="#4f3127" stroke-opacity=".25" stroke-width="3" filter="url(#c-b2)" transform="translate(2 5)"/>
    <path d="M222 314L290 264L358 314" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="291.5" cy="266" r="8" fill="#4f3127" opacity=".3" filter="url(#c-b2)"/><circle cx="290" cy="263" r="7.4" fill="url(#c-pg)"/>`;

  const drawPow = () => `<path d="M392 300L410 282M398 322L424 320M384 284L390 258" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;

  // name: [box (x, y, w, h in stage units), drawing].
  const PARTS = {
    cord: [[200, 240, 180, 90], drawCord],
    torso: [[110, 460, 780, 540], drawTorso],
    tails: [[490, 560, 180, 150], drawTails],
    hat: [[370, 270, 260, 260], drawHat],
    mouse: [[420, 135, 195, 180], drawMouse],
    arm: [[395, 115, 115, 140], drawArm],
    pow: [[370, 245, 70, 90], drawPow],
  };
  const part = (name) => {
    const [x, y, w, h] = PARTS[name][0];
    return `<i class="ip ip-${name}" style="left:${x / 10}%;top:${y / 10}%;width:${w / 10}%;height:${h / 10}%"></i>`;
  };
  const svgOf = (name, w, h, full) => {
    const [box, draw] = PARTS[name];
    let art = draw(full);
    // Shown live (not baked), a part must stay cheap to redraw: no grain, and the blurred shading is left out.
    if (!full) art = art.replace(/<(?:path|ellipse|circle)[^>]*filter="url\(#[a-z]-b\d+\)"[^>]*\/>/g, "").replace(/(<g[^>]*?) filter="url\(#[a-z]-b\d+\)"/g, "$1");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box.join(" ")}">${art}</svg>`;
  };

  /* ---------- Markup ---------- */

  // The dishes go on the menu. Cleanup is the house's own chore, so it sits under a rule as a to-do.
  const chore = (t) => /clean/i.test(t.name);
  const dishes = tasks.filter((t) => !chore(t));
  const chores = tasks.filter(chore);
  const list = (ts) => `<ul>${ts.map((t) => `<li>${esc(t.name)}</li>`).join("")}</ul>`;
  const menu = tasks.length ? `<div class="iw s-menu"><div class="s-list">
      <b>Today's menu</b>${list(dishes)}
      ${chores.length ? `<hr><b>To do</b>${list(chores)}` : ""}
    </div></div>` : "";

  const el = document.createElement("div");
  el.className = "intro";
  el.innerHTML = `
    <div class="intro-door" aria-hidden="true"><div class="intro-wall">
      <div class="intro-stage">
        <div class="iw s-sign">${part("cord")}
          <div class="s-card" style="left:20.3%;top:31.3%;width:17.4%;height:9.2%"><div class="s-face s-closed">Closed</div><div class="s-face s-open">Open</div></div>
        </div>
        ${menu}
        <div class="iw c-chef">${part("torso")}${part("tails")}
          <div class="iw c-hat">${part("hat")}
            <div class="iw c-mouse"><div class="iw c-mouse-r"><div class="iw c-mouse-s">${part("mouse")}${part("arm")}</div></div></div>
          </div>
        </div>
        ${part("pow")}
        <i class="intro-counter"></i><i class="intro-shade"></i>
      </div>
    </div><i class="intro-edge"></i></div>
    <button class="intro-skip" type="button">Skip intro</button>`;

  // Paper grain for the wall and the counter: one small tile each, made once.
  const tile = (r, g, b, amp) => {
    const n = 160;
    const c = document.createElement("canvas");
    c.width = c.height = n;
    const ctx = c.getContext("2d");
    const im = ctx.createImageData(n, n);
    for (let i = 0; i < n * n * 4; i += 4) {
      const v = (Math.random() + Math.random() - 1) * amp;
      im.data[i] = r + v; im.data[i + 1] = g + v * 0.92; im.data[i + 2] = b + v * 0.84; im.data[i + 3] = 255;
    }
    ctx.putImageData(im, 0, 0);
    return `url(${c.toDataURL("image/png")})`;
  };
  try {
    el.style.setProperty("--grain-wall", tile(250, 246, 245, 5));
    el.style.setProperty("--grain-counter", tile(243, 231, 214, 7));
  } catch { /* no canvas: flat colours */ }

  document.body.append(el);
  root.classList.add("intro-running");
  unpend();

  const $ = (s) => el.querySelector(s);
  const $$ = (s) => [...el.querySelectorAll(s)];
  const stage = $(".intro-stage");
  const door = $(".intro-door");
  const chef = $(".c-chef");
  const hat = $(".c-hat");
  const tails = $(".ip-tails");
  const mouseXY = $(".c-mouse");   // where the mouse is
  const mouseR = $(".c-mouse-r");  // how it is turned
  const mouseS = $(".c-mouse-s");  // squash and stretch, about its feet
  const arm = $(".ip-arm");
  const sign = $(".s-sign");
  const card = $(".s-card");
  const pow = $(".ip-pow");
  const shade = $(".intro-shade");
  const menuCard = $$(".s-menu");

  /* ---------- Baking: each part's SVG into a canvas, once ---------- */

  const baked = new Set();
  const bake = async (name) => {
    const [, , w, h] = PARTS[name][0];
    const k = (stage.clientWidth / 1000) * Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(1, Math.round(w * k));
    const H = Math.max(1, Math.round(h * k));
    const img = new Image();
    img.decoding = "async";
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgOf(name, W, H, true))}`;
    if (img.decode) await img.decode();
    else await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; });
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    c.getContext("2d").drawImage(img, 0, 0, W, H);
    if (finished) return;
    $(`.ip-${name}`).replaceChildren(c);
    baked.add(name);
  };
  // A part that is not baked when the intro starts (or cannot be) shows its SVG in a plain form.
  const plain = () => Object.keys(PARTS).forEach((name) => {
    if (!baked.has(name)) $(`.ip-${name}`).innerHTML = svgOf(name, "100%", "100%", false);
  });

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

  // Pivots. A group (.iw) is as large as the stage, so its pivot is a point of the stage in percent, and
  // xPercent / yPercent move it in tenths of a stage unit. A part's pivot is given in stage units.
  const pivot = (name, x, y) => { const [bx, by, bw, bh] = PARTS[name][0]; return `${((x - bx) / bw) * 100}% ${((y - by) / bh) * 100}%`; };
  gsap.set(chef, { transformOrigin: "50% 90%", yPercent: 120, scaleX: 0.88, scaleY: 1.18 });   // squashes about the counter
  gsap.set(hat, { transformOrigin: "50% 49.8%", scaleY: 1.18, scaleX: 0.93 });                // about its brim
  gsap.set(tails, { transformOrigin: pivot("tails", 561, 598), rotation: -70 });
  gsap.set(mouseR, { transformOrigin: "50.5% 24%" });
  gsap.set(mouseS, { transformOrigin: "50.5% 30%" });                                         // about its feet
  gsap.set(arm, { transformOrigin: pivot("arm", 487, 238) });
  gsap.set(sign, { transformOrigin: "29% 26.3%" });
  gsap.set(pow, { transformOrigin: pivot("pow", 378, 312), scale: 0 });
  gsap.set(menuCard, { transformOrigin: "75% 21.6%", scale: 0, rotation: -18 });
  gsap.set(door, { transformOrigin: "50% 100%" });

  const POP = 0.1;    // the chef pops up
  const LAND = 0.52;  // and lands
  const HOP = 1.3;    // the mouse crouches, then leaps
  const HIT = 1.72;   // the spatula meets the sign
  const HOME = 2.14;  // the mouse is back on the hat
  const PULL = 2.42;  // the door draws back
  const GO = 2.62;    // and goes
  // Where the mouse hangs in the air to hit the sign, from its place on the hat (percent of the stage).
  const AIR = { x: -5.2, y: -0.6 };

  const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" }, onComplete: finish });

  // 1. The chef pops up from behind the counter, stretched, overshoots, and lands with a squash.
  tl.to(chef, { yPercent: -3.4, duration: 0.3, ease: "power3.out" }, POP)
    .to(chef, { yPercent: 0, duration: 0.12, ease: "power2.in" }, POP + 0.3)
    .to(chef, { scaleX: 1.13, scaleY: 0.84, duration: 0.11, ease: "power2.out" }, LAND - 0.1)
    .to(chef, { scaleX: 1, scaleY: 1, duration: 0.9, ease: "elastic.out(1.1, 0.34)" }, LAND + 0.01)
    .to(shade, { opacity: 1, duration: 0.2 }, LAND - 0.1)
    // The hat trails behind on the way up, flattens on landing, then wobbles like jelly.
    .to(hat, { scaleX: 1.22, scaleY: 0.58, duration: 0.12, ease: "power2.in" }, LAND - 0.08)
    .to(hat, { scaleX: 1, scaleY: 1, duration: 1.15, ease: "elastic.out(1.05, 0.2)" }, LAND + 0.04)
    .to(hat, { skewX: -15, duration: 0.14, ease: "sine.out" }, LAND - 0.02)
    .to(hat, { skewX: 0, duration: 1.1, ease: "elastic.out(1.3, 0.17)" }, LAND + 0.12)
    // The mouse is thrown up by the landing and comes down with a squash of its own.
    .to(mouseXY, { yPercent: -5.8, duration: 0.24, ease: "power2.out" }, LAND + 0.06)
    .to(arm, { rotation: 55, duration: 0.24 }, LAND + 0.06)
    .to(mouseXY, { yPercent: 0, duration: 0.22, ease: "power2.in" }, LAND + 0.3)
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
    .to(mouseXY, { xPercent: AIR.x, duration: 0.26, ease: "power1.out" }, HOP + 0.16)
    .to(mouseXY, { yPercent: AIR.y - 4.4, duration: 0.17, ease: "power2.out" }, HOP + 0.16)
    .to(mouseXY, { yPercent: AIR.y, duration: 0.09, ease: "power1.in" }, HOP + 0.33)
    .to(mouseR, { rotation: 14, duration: 0.24 }, HOP + 0.16)
    .to(arm, { rotation: 62, duration: 0.22, ease: "power2.out" }, HOP + 0.14)
    .to(arm, { rotation: -58, duration: 0.07, ease: "power3.in" }, HIT - 0.07)
    .to(mouseR, { rotation: -16, duration: 0.07, ease: "power3.in" }, HIT - 0.07)
    // The sign is knocked away, spins over to Open and swings to rest; ink ticks mark the hit.
    .to(pow, { scale: 1, opacity: 1, duration: 0.09, ease: "back.out(3)" }, HIT)
    .to(pow, { scale: 1.5, opacity: 0, duration: 0.2, ease: "power1.in" }, HIT + 0.12)
    .to(sign, { rotation: 30, duration: 0.13, ease: "power2.out" }, HIT)
    .to(sign, { rotation: 0, duration: 1.3, ease: "elastic.out(1.2, 0.2)" }, HIT + 0.13)
    .to(card, { scaleX: 0, duration: 0.08, ease: "power1.in" }, HIT)
    .set($(".s-closed"), { visibility: "hidden" }, HIT + 0.08)
    .set($(".s-open"), { visibility: "visible" }, HIT + 0.08)
    .to(card, { scaleX: 1, duration: 0.6, ease: "elastic.out(1.2, 0.3)" }, HIT + 0.08)
    // It bounces off the hit into a backflip and lands on the hat, which squashes under it.
    .to(mouseXY, { xPercent: 0, duration: 0.36, ease: "power1.inOut" }, HIT + 0.06)
    .to(mouseXY, { yPercent: -10.4, duration: 0.19, ease: "power2.out" }, HIT + 0.06)
    .to(mouseXY, { yPercent: 0, duration: 0.17, ease: "power2.in" }, HIT + 0.25)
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

  const start = () => { if (!started) { started = true; plain(); tl.play(); } };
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

  // Start once the parts are baked (2.5 s at most), and the font is in and the page has loaded (1.2 s at most).
  const loaded = new Promise((r) => { if (document.readyState === "complete") r(); else addEventListener("load", r, { once: true }); });
  const baking = Promise.all(Object.keys(PARTS).map((name) => bake(name).catch(() => {})));
  let fonts = Promise.resolve();
  try { fonts = Promise.all([document.fonts.load('600 1em "Google Sans Flex"'), document.fonts.load('450 1em "Google Sans Flex"')]); } catch { /* no font loading API */ }
  // Before it starts, the chef is shown for a moment in place and all but transparent, so that the browser has
  // every layer drawn and uploaded; the first frames of the pop then only move them.
  const frame = () => new Promise((r) => requestAnimationFrame(r));
  const warm = async () => {
    if (started) return;
    gsap.set(chef, { yPercent: 0, opacity: 0.01 });
    gsap.set(menuCard, { scale: 1, opacity: 0.01 });
    await frame(); await frame();
    await new Promise((r) => setTimeout(r, 90));
    if (!started) { gsap.set(chef, { yPercent: 120, opacity: 1 }); gsap.set(menuCard, { scale: 0, opacity: 1 }); }
    await frame();
  };
  const within = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
  Promise.all([within(baking, 2500), within(Promise.all([fonts.catch(() => {}), loaded]), 1200)]).then(warm).then(start);
})();
