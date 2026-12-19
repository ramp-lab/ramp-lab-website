"use client";

/**
 * Orbit Hero — ported from floo.design via 21st.dev (MIT).
 * https://21st.dev/@floodesign/components/orbit-cards-hero
 *
 * An editorial serif headline over a portrait wrapped in a slowly spinning 3D ring of curved glass cards
 * and photo tiles, with floating note cards, connector lines that draw in, a rotating badge and a staggered
 * blur-in entrance.
 *
 * Changes from the original:
 * - Fonts come from next/font (`--font-inter`, `--font-newsreader` set in app/layout.tsx) instead of ~90 KB
 *   of inlined base64; images live in /public/orbit instead of data URIs.
 * - All copy is a prop (ring cards, floating cards, badge, corners, CTAs with hrefs); the built-in nav is
 *   optional so the site navbar can sit on top.
 * - Below 768px the headline/CTAs render as normal responsive text and the stage is cropped to the orbit,
 *   instead of the whole 1440px design shrinking to an unreadable size.
 * - The stage is scaled before first paint (no layout jump), and the ring holds still for
 *   prefers-reduced-motion.
 */

import { Fragment, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";

const ASSET = "/orbit";
const IMG = {
  portrait: `${ASSET}/portrait.webp`,
  m: `${ASSET}/tile-m.webp`,
  n: `${ASSET}/tile-n.webp`,
  h: `${ASSET}/tile-h.webp`,
};

// Desktop: the design is a fixed 1440x981 stage scaled to the section's width.
// Mobile: only the orbit (x 340-1120, y 440-981 of the stage) is shown, scaled to the width.
const STAGE_W = 1440;
const STAGE_H = 981;
const CROP = { x: 340, y: 440, w: 780, h: STAGE_H - 440 };
const MOBILE_MQ = "(max-width: 767px)";

const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{--oh-sans:var(--font-inter,Inter),system-ui,sans-serif;--oh-serif:var(--font-newsreader,Newsreader),Georgia,serif;position:relative;width:100%;background:var(--oh-bg,#fbfaf7);color:#111;font-family:var(--oh-sans);-webkit-font-smoothing:antialiased}
.oh a{color:inherit;text-decoration:none}
.oh .oh-gap{height:max(0px,calc(var(--oh-clear,0px) - 9.1vw))}
.oh .oh-frame{position:relative;width:100%;aspect-ratio:${STAGE_W}/${STAGE_H};overflow:hidden}
.oh .oh-stage{position:absolute;left:0;top:0;width:${STAGE_W}px;height:${STAGE_H}px;transform:scale(var(--oh-s,1));transform-origin:0 0;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh .abs{position:absolute}
.oh .oh-m{display:none}

/* nav (optional) */
.oh .logo{left:84px;top:30px;font-size:22px;font-weight:600;letter-spacing:-.035em;line-height:28px}
.oh .logo sup{font-size:10px;font-weight:500;vertical-align:top;position:relative;top:-1px;margin-left:1px;line-height:inherit}
.oh .menu{left:50%;translate:-50% 0;top:26px;height:38px;border-radius:19px;background:#fbfaf7;box-shadow:inset 0 0 0 1px #ebe9e4,0 1px 2px rgba(0,0,0,.03);display:flex;align-items:center;padding:0 4px}
.oh .menu a{height:30px;padding:0 16px;border-radius:15px;display:grid;place-items:center;font-size:13.4px;font-weight:500;color:#1b1b1b;letter-spacing:-.01em;transition:background .25s}
.oh .menu a:hover{background:#f1efea}
.oh .menu a.on{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.06),0 4px 10px -4px rgba(0,0,0,.08)}
.oh .app{right:83px;top:26px;height:38px;padding:0 20px;border-radius:19px;background:#151515;color:#fff;display:flex;align-items:center;justify-content:center;gap:7px;font-size:13.5px;font-weight:500;letter-spacing:-.01em}
.oh .app svg,.oh .btn svg{width:12px;height:12px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .app:hover svg{transform:translate(2px,-2px)}

/* headline */
.oh .h1{left:0;right:0;top:131px;text-align:center;font-family:var(--oh-serif);color:#121212;font-weight:500}
.oh .h1 .l1{display:block;font-weight:500;font-size:101.8px;line-height:88px;font-variation-settings:'opsz' 72;letter-spacing:-.077em;word-spacing:.09em;transform:translateX(-4.5px) scaleX(.935)}
.oh .h1 .l2{display:block;font-style:italic;font-weight:400;font-size:98.4px;line-height:88px;font-variation-settings:'opsz' 72;letter-spacing:-.072em;word-spacing:.09em;transform:translateX(2.5px) scaleX(.987)}
.oh .sub{left:0;right:0;top:325px;text-align:center;font-size:16.5px;line-height:21.5px;color:#7d7c78;letter-spacing:-.01em}
.oh .ctas{left:0;right:0;top:392px;display:flex;justify-content:center;gap:15px}
.oh .btn{height:48px;border-radius:24px;display:inline-flex;align-items:center;justify-content:center;gap:10px;font-size:15.5px;font-weight:500;letter-spacing:-.015em;cursor:pointer;white-space:nowrap}
.oh .go{padding:0 24px;background:#141414;color:#fff;box-shadow:0 10px 24px -12px rgba(0,0,0,.5)}
.oh .go:hover svg{transform:translateX(3px)}
.oh .watch{padding:0 24px 0 14px;background:#fdfcfa;box-shadow:inset 0 0 0 1px #ecebe7,0 6px 18px -12px rgba(0,0,0,.18);transition:box-shadow .25s}
.oh .watch:hover{box-shadow:inset 0 0 0 1px #d9d7d2,0 10px 22px -12px rgba(0,0,0,.22)}
.oh .watch i{width:21px;height:21px;border-radius:50%;background:#141414;color:#fff;display:grid;place-items:center}
.oh .watch i svg{width:8px;height:8px}
.oh .watch i svg.play{margin-left:1.5px}
.oh .watch:hover i svg.arr{transform:translate(1px,-1px)}

/* centre: the head in its orbit of cards */
.oh .scene{left:0;top:0;width:${STAGE_W}px;height:${STAGE_H}px;perspective:1980px;perspective-origin:907px 747px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .man{position:absolute;left:359px;top:462px;width:720px;height:537px;max-width:none;transform:translateZ(0)}
.oh .ringwrap{position:absolute;left:729px;top:689px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(30,30,30,.15);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#efefed,#f8f8f7 42%,#e3e3e1);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
.oh .pn.tile{background:#ccc center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)}
.oh .pn.drk{background:linear-gradient(90deg,#2c2c2c,#8d8d8d 65%,#d9d9d7)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:#ebebe9!important;box-shadow:none}
.oh .pn i{position:absolute;left:20px;top:50%;width:27px;height:27px;margin-top:-13.5px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:58px;font-size:19.5px;font-weight:500;letter-spacing:-.025em;color:#191919;line-height:20px;white-space:nowrap}
.oh .pn small{position:absolute;left:58px;font-size:10.4px;color:#7d7c79;letter-spacing:-.005em;white-space:nowrap}
.oh .ic-g{background:linear-gradient(150deg,#e2fc94,#acdf40)}.oh .ic-p{background:linear-gradient(150deg,#d2c3ff,#9c84f4)}.oh .ic-o{background:linear-gradient(150deg,#ffc996,#ff964a)}.oh .ic-b{background:linear-gradient(150deg,#b9d4ff,#5e8ff0)}.oh .ic-k{background:linear-gradient(150deg,#ffc0d2,#ef6f98)}.oh .ic-t{background:linear-gradient(150deg,#a8f0de,#38c4a2)}
.oh .lines{left:0;top:0;width:${STAGE_W}px;height:${STAGE_H}px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#cfcdc8;stroke-width:1.1}
.oh .lines .pulse{stroke:#8f8d88;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both}
.oh .lines .pulse.r{animation-delay:4.4s}

/* floating cards */
.oh .card{position:absolute;border-radius:24px;background:#fdfdfc;box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px rgba(0,0,0,.035),0 22px 40px -22px rgba(40,35,25,.28)}
.oh .cardL{left:110px;top:264px;width:201px;height:197px;transform:rotate(-6deg)}
.oh .cardR{left:1137px;top:366px;width:187px;height:185px;transform:rotate(8deg);border-radius:22px}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .cardL .wave{position:absolute;left:30px;top:31px;width:33px;height:33px;border-radius:50%;background:#f0efec;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#151515;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4,.oh .card .t{position:absolute;font-size:17.5px;line-height:20.5px;font-weight:500;letter-spacing:-.025em;color:#151515}
.oh .card p{position:absolute;font-size:13.5px;line-height:17px;color:#8c8b88;letter-spacing:-.01em}
.oh .cardL .t{left:31px;top:83px}.oh .cardL p{left:31px;top:128px}
.oh .cardR .t{left:27px;top:81px}.oh .cardR p{left:25px;top:129px}
.oh .stack{position:absolute;left:30px;top:26px;display:flex}
.oh .stack i{width:30px;height:30px;border-radius:50%;background-color:#ccc;background-position:center;background-size:cover;box-shadow:0 0 0 2px #fdfdfc;margin-right:-8px;display:grid;place-items:center}
.oh .stack i svg{width:13px;height:13px}
.oh .stack i.ph{filter:grayscale(.25)}
.oh .stack i.plus{background:#fff;font-style:normal;font-size:17px;font-weight:300;color:#222;box-shadow:0 4px 12px -4px rgba(0,0,0,.18),0 0 0 2px #fdfdfc}

/* badge */
.oh .badge{left:1265px;top:165px;width:90px;height:90px}
.oh .badge .orb{width:90px;height:90px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:var(--oh-sans);font-size:8.6px;font-weight:600;letter-spacing:.2em;fill:#232323}
.oh .badge .star{position:absolute;left:30.5px;top:30.5px;width:29px;height:29px}

/* corners */
.oh .tl-line{left:84px;top:731px;width:29px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .trusted{left:84px;top:747px;font-size:15.5px;line-height:19.5px;color:#7d7c78;letter-spacing:-.01em}
.oh .avs{left:84px;top:803px;display:flex}
.oh .avs i{width:32px;height:32px;border-radius:50%;background:#bbb center/cover;box-shadow:0 0 0 2.5px #fbfaf7;margin-right:-8px;filter:grayscale(.2)}
.oh .avs i.plus{background:#fff;display:grid;place-items:center;font-style:normal;font-size:20px;font-weight:300;color:#1d1d1d;box-shadow:0 6px 16px -6px rgba(0,0,0,.22),0 0 0 2.5px #fbfaf7;filter:none}
.oh .br-star{left:1271px;top:771px;width:22px;height:24px}
.oh .br-line{left:1224px;top:814px;width:28px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .calm{left:1270px;top:810px;font-size:16.2px;line-height:18.5px;color:#7d7c78;letter-spacing:-.01em}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-drop{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
@keyframes oh-head{from{opacity:0;transform:translateY(70px) scale(.96);filter:blur(14px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-16deg) translate(-30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(-6deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(18deg) translate(30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(8deg);filter:none}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1.2deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.4deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.78) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .in-nav{animation:oh-drop .8s cubic-bezier(.2,.8,.2,1) .1s both}
.oh .h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .25s both}
.oh .h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .42s both}
.oh .sub{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .62s both}
.oh .go{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .78s both}
.oh .watch{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .86s both}
.oh .man{animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .45s both}
.oh .ringwrap{animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .7s both}
.oh .st,.oh .path{animation:oh-facein 1.2s ease .9s both}
.oh .cardL{animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) 1.05s both}
.oh .cardR{animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.2s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2.2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.6s infinite}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.3s cubic-bezier(.5,0,.2,1) 1.5s both}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) 1s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 2s infinite}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.25s both}
.oh .avs i{animation:oh-pop .6s cubic-bezier(.2,1.4,.4,1) both}
.oh .avs i:nth-child(1){animation-delay:1.4s}.oh .avs i:nth-child(2){animation-delay:1.48s}.oh .avs i:nth-child(3){animation-delay:1.56s}.oh .avs i:nth-child(4){animation-delay:1.64s}.oh .avs i:nth-child(5){animation-delay:1.74s}

/* mobile: responsive text on top, the stage cropped to the orbit below */
@media ${MOBILE_MQ}{
  .oh .oh-gap{display:none}
  .oh .oh-m{display:block;padding:calc(var(--oh-clear,0px) + 28px) 22px 8px;text-align:center}
  .oh .oh-m .h1m{font-family:var(--oh-serif);color:#121212;font-size:clamp(36px,10.4vw,66px);line-height:.95;letter-spacing:-.055em;text-wrap:balance}
  .oh .oh-m .h1m span{display:block;font-weight:500;font-variation-settings:'opsz' 72;animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .2s both}
  .oh .oh-m .h1m span+span{font-style:italic;font-weight:400;animation-delay:.35s}
  .oh .oh-m .subm{margin:20px auto 0;max-width:34em;font-size:15.5px;line-height:1.5;color:#7d7c78;letter-spacing:-.01em;animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .5s both}
  .oh .oh-m .ctam{margin-top:26px;display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
  .oh .oh-m .btn{height:46px;font-size:15px}
  .oh .oh-frame{aspect-ratio:${CROP.w}/${CROP.h}}
  .oh .oh-stage{transform:scale(var(--oh-s,1)) translate(-${CROP.x}px,-${CROP.y}px)}
  .oh .oh-stage>:not(.scene){display:none}
}

/* screenshots, ?still and reduced motion: show the settled design */
.oh.still *,.oh.still *::before{animation:none!important}
.oh.still .lines .pulse{display:none}
@media (prefers-reduced-motion:reduce){.oh *,.oh *::before{animation:none!important}.oh .lines .pulse{display:none}}
`;

// Scales the stage before first paint (SSR); the layout effect takes over after hydration.
const PRE_SCALE = `(function(){try{var f=document.currentScript.previousElementSibling;var m=matchMedia(${JSON.stringify(
  MOBILE_MQ
)}).matches;f.style.setProperty("--oh-s",String(f.clientWidth/(m?${CROP.w}:${STAGE_W})))}catch(e){}})()`;

const CHAT =
  '<svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="#fff"/></svg>';

export interface OrbitCard {
  title: string;
  text: string;
}

type PanelKind = "card" | "tile" | "drk" | "glass";
// [angle, arc, y, height, kind, extra]
type Panel = [number, number, number, number, PanelKind, unknown?];

const ICONS = ["ic-g", "ic-p", "ic-o", "ic-b", "ic-k", "ic-t"];

function buildPanels(cards: OrbitCard[]): Panel[] {
  const c = (i: number, hazy = false) => {
    const card = cards[i % cards.length];
    return [ICONS[i], card.title, card.text, hazy ? "h" : undefined];
  };
  return [
    [-18.1, 33.5, -34.3, 84.2, "card", c(0, true)],
    [-4.9, 29.2, 102, 74.5, "card", c(1)],
    [47.3, 38.9, 43.6, 74.1, "card", c(2)],
    [-41.5, 29.6, 86.4, 89.7, "tile", "m"],
    [44.3, 29, 157.6, 75.6, "tile", "n"],
    [-103.8, 24, -30, 92, "card", c(3)],
    [112.6, 20.8, -22, 90, "drk"],
    [-105.2, 21, 90.9, 73, "tile", "h"],
    [-127.3, 16, 72.5, 78, "glass"],
    [115.5, 25, 120, 70, "card", c(4)],
    [150, 22, -30, 92, "card", c(5)],
    [178, 26, 70, 84, "tile", "m"],
    [-150, 22, -25, 100, "glass"],
    [-175, 18, 150, 50, "glass"],
  ];
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

function inner(k: PanelKind, x: unknown, W: string, H: number) {
  if (k === "card") {
    const [icon, title, text, hazy] = x as [string, string, string, string?];
    const hz = hazy
      ? "background:linear-gradient(90deg,rgba(251,251,250,.96) 38%,rgba(251,251,250,.3)),url(" + IMG.h + ") center/cover;"
      : "";
    return (
      '<div class="pn glass" style="width:' + W + "px;height:" + H + "px;" + hz + '"><div class="ct"><i class="' + icon + '">' + CHAT +
      '</i><b style="top:' + (H / 2 - 21) + 'px">' + esc(title) + '</b><small style="top:' + (H / 2 + 4) + 'px">' + esc(text) +
      "</small></div></div>"
    );
  }
  if (k === "tile") {
    const key = x as "m" | "n" | "h";
    return (
      '<div class="pn tile" style="width:' + W + "px;height:" + H + "px;background-image:url(" + IMG[key] + ");background-position:" +
      (key === "n" ? "70% 100%" : "50% 40%") + '"></div>'
    );
  }
  return '<div class="pn ' + k + '" style="width:' + W + "px;height:" + H + 'px"></div>';
}

const Arrow = ({ d, className }: { d: string; className?: string }) => (
  <svg className={className} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Renders "\n" in a string as <br />. */
const Lines = ({ text }: { text: string }) => (
  <>
    {text.split("\n").map((line, i) => (
      <Fragment key={i}>
        {i > 0 && <br />}
        {line}
      </Fragment>
    ))}
  </>
);

const StackIcon = ({ i }: { i: number }) => {
  const paths = [
    "M4.5 3.5 2 6l2.5 2.5M7.5 3.5 10 6 7.5 8.5", // code
    "M2.5 9.5 3 7.5 8 2.5l1.5 1.5-5 5-2 .5Z", // pen
    "M3.5 1.5h3.5l2 2v7h-5.5zM5 6h3M5 8h3", // doc
  ];
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[i % paths.length]} />
    </svg>
  );
};

export interface OrbitHeroProps {
  /** Brand and links for the built-in nav. Set `showNav={false}` when the page has its own navbar. */
  brand?: string;
  showNav?: boolean;
  navLinks?: { label: string; href: string; active?: boolean }[];
  navCta?: { label: string; href: string };
  /** Space (px) a fixed site navbar needs above the headline; the hero adds only what's missing. */
  navClearance?: number;

  titleLine1?: string;
  titleLine2?: string;
  /** Use "\n" for the line break. */
  subtitle?: string;
  primaryCta?: string;
  primaryHref?: string;
  secondaryCta?: string;
  secondaryHref?: string;
  /** Icon in the dark circle on the secondary button. */
  secondaryIcon?: "play" | "arrow";

  /** Six short cards on the ring. Titles ~6 characters, text ~14 characters (the smallest panels are narrow). */
  ringCards?: OrbitCard[];
  /** Seconds for one full turn of the card ring. */
  ringSeconds?: number;
  portraitSrc?: string;
  portraitAlt?: string;

  /** Floating note cards. Use "\n" for line breaks. */
  leftCard?: OrbitCard;
  rightCard?: OrbitCard;
  /** Photos for the right card's stack; without them it shows three coloured icons. */
  rightCardAvatars?: string[];

  /** Text on the rotating badge (~30 characters fits the circle). */
  badgeText?: string;
  /** Bottom-left note ("\n" for line breaks) and optional avatar stack under it. */
  cornerNote?: string;
  cornerAvatars?: string[];
  /** Bottom-right note. */
  cornerTagline?: string;

  /** Extra content under the mobile CTAs (hidden on desktop). */
  mobileExtra?: ReactNode;
  className?: string;
}

export function OrbitHero({
  brand = "Mindly",
  showNav = true,
  navLinks = [
    { label: "Features", href: "#" },
    { label: "How it works", href: "#" },
    { label: "Integrations", href: "#", active: true },
    { label: "Pricing", href: "#" },
  ],
  navCta = { label: "Get the app", href: "#" },
  navClearance = 0,
  titleLine1 = "A clearer mind",
  titleLine2 = "for a brighter you.",
  subtitle = "Mindly helps you capture ideas, organize your thoughts,\nand stay focused — all in one beautiful space.",
  primaryCta = "Get started free",
  primaryHref = "#",
  secondaryCta = "Watch video",
  secondaryHref = "#",
  secondaryIcon = "play",
  ringCards = [
    { title: "Focus", text: "Deep work, bigger results." },
    { title: "Ideas", text: "Capture everything." },
    { title: "Plan", text: "Turn ideas into action." },
    { title: "Notes", text: "Jot it down." },
    { title: "Goals", text: "Track progress." },
    { title: "Calm", text: "Breathe, reset." },
  ],
  ringSeconds = 46,
  portraitSrc = IMG.portrait,
  portraitAlt = "",
  leftCard = { title: "Turn thoughts\ninto progress.", text: "Capture, organise and\ndo more." },
  rightCard = { title: "Ideas, anytime,\nanywhere.", text: "Sync across all\nyour devices." },
  rightCardAvatars = [],
  badgeText = "A MORE FOCUSED YOU • EVERYDAY —",
  cornerNote = "Trusted by 50,000+\ncreators worldwide.",
  cornerAvatars = [],
  cornerTagline = "Less chaos.\nMore clarity.",
  mobileExtra,
  className,
}: OrbitHeroProps) {
  const root = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const ringKey = JSON.stringify(ringCards);

  // Scale the stage to the frame's width (cropped to the orbit on small screens).
  useLayoutEffect(() => {
    const frame = frameRef.current!;
    const mq = window.matchMedia(MOBILE_MQ);
    const update = () => frame.style.setProperty("--oh-s", String(frame.clientWidth / (mq.matches ? CROP.w : STAGE_W)));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(frame);
    mq.addEventListener("change", update);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", update);
    };
  }, []);

  // A ring of curved glass panels around the head. Each panel is cut into thin vertical strips placed on a
  // cylinder (R), so it bends. The ring is tilted (pitch/roll on .orb) and seen from below.
  useLayoutEffect(() => {
    const rootEl = root.current!,
      spin = spinRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (navigator.webdriver || /[?&]still/.test(location.search) || reduce) rootEl.classList.add("still");
    const R = 339,
      MAXSTEP = 3.4,
      SPEED = 360 / ringSeconds;
    spin.innerHTML = "";
    spin.parentNode!.querySelector(".path")?.remove();
    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText =
      "width:" + 2 * (R + 3) + "px;height:" + 2 * (R + 3) + "px;left:" + -(R + 3) + "px;top:" + -(R + 3) + "px;transform:translateY(-52px) rotateX(90deg)";
    spin.parentNode!.insertBefore(path, spin);
    const panels = buildPanels(JSON.parse(ringKey) as OrbitCard[]).map((p) => {
      const [phi, arc, y, H, k] = p,
        n = Math.ceil(arc / MAXSTEP),
        d = arc / n,
        rad = Math.PI / 180,
        W = R * arc * rad,
        slice = W / n,
        chord = 2 * R * Math.sin((d * rad) / 2) + 1.2,
        el = document.createElement("div");
      let html = "";
      el.className = "pnl";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html +=
          '<div class="st" style="width:' + chord.toFixed(2) + "px;height:" + H + "px;left:" + (-chord / 2).toFixed(2) + "px;top:" + (y - H / 2) +
          "px;transform:rotateY(" + a.toFixed(3) + "deg) translateZ(" + (R * Math.cos((d * rad) / 2)).toFixed(2) +
          'px)"><div style="position:absolute;top:0;left:' + (-(i * slice) - (chord - slice) / 2).toFixed(2) + 'px">' +
          inner(k, p[5], W.toFixed(1), H) + "</div></div>";
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });
    const place = (a: number) => {
      spin.style.transform = "rotateY(" + a.toFixed(2) + "deg)";
      panels.forEach((p) => {
        const b = Math.cos(((p.phi + a) * Math.PI) / 180) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.el.classList.toggle("bk", b);
        }
      });
    };
    place(0);
    if (rootEl.classList.contains("still")) return () => path.remove();
    let raf = 0;
    const t0 = performance.now();
    const f = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(f);
    };
    f(t0);
    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [ringSeconds, ringKey]);

  const secondaryGlyph =
    secondaryIcon === "play" ? (
      <svg className="play" viewBox="0 0 8 8" aria-hidden="true">
        <path d="M1 .6v6.8L7 4z" fill="#fff" />
      </svg>
    ) : (
      <Arrow className="arr" d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" />
    );

  const extLink = (href: string) =>
    /^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

  const ctas = (
    <>
      <Link className="btn go" href={primaryHref} {...extLink(primaryHref)}>
        {primaryCta} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
      </Link>
      <Link className="btn watch" href={secondaryHref} {...extLink(secondaryHref)}>
        <i>{secondaryGlyph}</i>
        {secondaryCta}
      </Link>
    </>
  );

  return (
    <section
      ref={root}
      className={"oh" + (className ? " " + className : "")}
      style={{ "--oh-clear": navClearance + "px" } as CSSProperties}
    >
      <style>{CSS}</style>

      {/* Small screens: the copy as normal, readable text. */}
      <div className="oh-m">
        <h1 className="h1m">
          <span>{titleLine1}</span>
          <span>{titleLine2}</span>
        </h1>
        <p className="subm">{subtitle.replace(/\n/g, " ")}</p>
        <div className="ctam">{ctas}</div>
        {mobileExtra}
      </div>

      <div className="oh-gap" />
      <div className="oh-frame" ref={frameRef} suppressHydrationWarning>
        <div className="oh-stage">
          {showNav && (
            <>
              <Link className="abs logo in-nav" href="/">
                {brand}
                <sup>°</sup>
              </Link>
              <nav className="abs menu in-nav">
                {navLinks.map((l) => (
                  <Link key={l.label} href={l.href} className={l.active ? "on" : undefined}>
                    {l.label}
                  </Link>
                ))}
              </nav>
              <Link className="abs app in-nav" href={navCta.href}>
                {navCta.label} <Arrow d="M3 9L9 3M4 3h5v5" />
              </Link>
            </>
          )}

          <h1 className="abs h1">
            <span className="l1">{titleLine1}</span>
            <span className="l2">{titleLine2}</span>
          </h1>
          <p className="abs sub">
            <Lines text={subtitle} />
          </p>
          <div className="abs ctas">{ctas}</div>

          <svg className="abs lines" viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} aria-hidden="true">
            <path className="base" style={{ "--len": "240" } as CSSProperties} d="M219 446C219 520 262 598 420 612" />
            <path className="base" style={{ "--len": "230" } as CSSProperties} d="M1216 548C1214 604 1176 646 1016 662" />
            <path className="pulse" d="M219 446C219 520 262 598 420 612" />
            <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
          </svg>
          <div className="abs scene" aria-hidden="true">
            <div className="world">
              {/* eslint-disable-next-line @next/next/no-img-element -- positioned inside a 3D scene */}
              <img className="man" src={portraitSrc} alt={portraitAlt} fetchPriority="high" decoding="async" />
              <div className="ringwrap">
                <div className="orb">
                  <div className="spin" ref={spinRef} />
                </div>
              </div>
            </div>
          </div>

          <div className="card cardL">
            <div className="float">
              <span className="wave" aria-hidden="true">
                <b />
                <b />
                <b />
                <b />
                <b />
              </span>
              <p className="t">
                <Lines text={leftCard.title} />
              </p>
              <p>
                <Lines text={leftCard.text} />
              </p>
            </div>
          </div>
          <div className="card cardR">
            <div className="float">
              <span className="stack" aria-hidden="true">
                {rightCardAvatars.length
                  ? rightCardAvatars.map((a) => <i key={a} className="ph" style={{ backgroundImage: `url(${a})` }} />)
                  : ["ic-g", "ic-p", "ic-o"].map((c, i) => (
                      <i key={c} className={c}>
                        <StackIcon i={i} />
                      </i>
                    ))}
                <i className="plus">+</i>
              </span>
              <p className="t">
                <Lines text={rightCard.title} />
              </p>
              <p>
                <Lines text={rightCard.text} />
              </p>
            </div>
          </div>

          <div className="abs badge" aria-hidden="true">
            <svg className="orb" viewBox="0 0 90 90">
              <defs>
                <path id="oh-circ" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" />
              </defs>
              <text>
                <textPath href="#oh-circ" startOffset="0" textLength="222">
                  {badgeText}
                </textPath>
              </text>
            </svg>
            <svg className="star" viewBox="-15 -15 30 30">
              <path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#141414" />
            </svg>
          </div>

          <span className="abs tl-line corner" />
          <p className="abs trusted corner">
            <Lines text={cornerNote} />
          </p>
          {cornerAvatars.length > 0 && (
            <div className="abs avs" aria-hidden="true">
              {cornerAvatars.map((a) => (
                <i key={a} style={{ backgroundImage: `url(${a})` }} />
              ))}
              <i className="plus">+</i>
            </div>
          )}

          <svg className="abs br-star" viewBox="-11 -12 22 24" aria-hidden="true">
            <path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" fill="#141414" />
          </svg>
          <span className="abs br-line corner" />
          <p className="abs calm corner">
            <Lines text={cornerTagline} />
          </p>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: PRE_SCALE }} />
    </section>
  );
}

export default OrbitHero;
