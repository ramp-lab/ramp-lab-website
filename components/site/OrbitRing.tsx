"use client";

/**
 * OrbitRing — the hero's spinning ring of curved glass cards and photo tiles, as a standalone piece
 * that can orbit any centre content (a product mock, a card, the logo...).
 *
 * Built on a fixed 1000x620 stage with the hero's exact geometry (R = 339, same tilt and perspective),
 * then scaled to the container width, so card text keeps the hero's proportions at any size.
 * Content passed as `center` is laid out in stage pixels and sits at z = 0: front cards pass in front of
 * it, back cards behind.
 */

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "./HeroKit";

export interface RingCard {
  title: string;
  text: string;
}

const W = 1000;
const H = 620;
const CX = 500;
const CY = 345;
const R = 339;
const IMG = { m: "/orbit/tile-m.webp", n: "/orbit/tile-n.webp", h: "/orbit/tile-h.webp" };
const ICONS = ["ic-g", "ic-p", "ic-o", "ic-b", "ic-k", "ic-t"];
const CHAT =
  '<svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="#fff"/></svg>';

type Kind = "card" | "tile" | "drk" | "glass";
type Panel = [number, number, number, number, Kind, unknown?];

function panels(cards: RingCard[]): Panel[] {
  const c = (i: number, hazy = false) => {
    const card = cards[i % cards.length];
    return [ICONS[i % ICONS.length], card.title, card.text, hazy];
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

function inner(k: Kind, x: unknown, w: string, h: number) {
  if (k === "card") {
    const [icon, title, text, hazy] = x as [string, string, string, boolean];
    const hz = hazy
      ? "background:linear-gradient(90deg,rgba(251,251,250,.96) 38%,rgba(251,251,250,.3)),url(" + IMG.h + ") center/cover;"
      : "";
    return (
      '<div class="or-pn glass" style="width:' + w + "px;height:" + h + "px;" + hz + '"><div class="ct"><i class="' + icon + '">' + CHAT +
      '</i><b style="top:' + (h / 2 - 21) + 'px">' + esc(title) + '</b><small style="top:' + (h / 2 + 4) + 'px">' + esc(text) + "</small></div></div>"
    );
  }
  if (k === "tile") {
    const key = x as "m" | "n" | "h";
    return (
      '<div class="or-pn tile" style="width:' + w + "px;height:" + h + "px;background-image:url(" + IMG[key] + ");background-position:" +
      (key === "n" ? "70% 100%" : "50% 40%") + '"></div>'
    );
  }
  return '<div class="or-pn ' + k + '" style="width:' + w + "px;height:" + h + 'px"></div>';
}

const CSS = `
.or{position:relative;width:100%;margin-inline:auto;aspect-ratio:${W}/${H};overflow:visible}
.or .or-stage{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform:scale(var(--or-s,1));transform-origin:0 0;pointer-events:none}
.or .or-scene{position:absolute;inset:0;perspective:1980px;perspective-origin:${CX + 178}px ${CY + 58}px}
.or .or-world{position:absolute;inset:0;transform-style:preserve-3d}
.or .or-center{position:absolute;left:${CX}px;top:${CY}px;transform:translate(-50%,-58%) translateZ(0);pointer-events:auto}
.or .or-ringwrap{position:absolute;left:${CX}px;top:${CY}px;width:0;height:0;transform-style:preserve-3d}
.or .or-orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.or .or-spin,.or .or-pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.or .or-path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(30,30,30,.15);clip-path:inset(0 0 50% 0)}
.or .or-st{position:absolute;overflow:hidden}
.or .or-pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden;font-family:var(--font-inter),Inter,system-ui,sans-serif}
.or .or-pn.glass{background:linear-gradient(100deg,#efefed,#f8f8f7 42%,#e3e3e1);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
.or .or-pn.tile{background:#ccc center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)}
.or .or-pn.drk{background:linear-gradient(90deg,#2c2c2c,#8d8d8d 65%,#d9d9d7)}
.or .or-pn .ct{position:absolute;inset:0;transition:opacity .35s}
.or .bk .or-pn .ct{opacity:0}
.or .bk .or-pn,.or .bk .or-pn.tile,.or .bk .or-pn.drk{background:#ebebe9!important;box-shadow:none}
.or .or-pn i{position:absolute;left:20px;top:50%;width:27px;height:27px;margin-top:-13.5px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.or .or-pn i svg{width:13px;height:13px}
.or .or-pn b{position:absolute;left:58px;font-size:19.5px;font-weight:500;letter-spacing:-.025em;color:#191919;line-height:20px;white-space:nowrap}
.or .or-pn small{position:absolute;left:58px;font-size:10.4px;color:#7d7c79;letter-spacing:-.005em;white-space:nowrap}
.or .or-pn .ic-g{background:linear-gradient(150deg,#e2fc94,#acdf40)}.or .or-pn .ic-p{background:linear-gradient(150deg,#d2c3ff,#9c84f4)}.or .or-pn .ic-o{background:linear-gradient(150deg,#ffc996,#ff964a)}.or .or-pn .ic-b{background:linear-gradient(150deg,#b9d4ff,#5e8ff0)}.or .or-pn .ic-k{background:linear-gradient(150deg,#ffc0d2,#ef6f98)}.or .or-pn .ic-t{background:linear-gradient(150deg,#a8f0de,#38c4a2)}
@keyframes or-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes or-facein{from{opacity:0}to{opacity:1}}
@keyframes or-rise{from{opacity:0;translate:0 50px;filter:blur(14px)}to{opacity:1;translate:0 0;filter:none}}
.or.or-armed:not(.or-in) .or-ringwrap,.or.or-armed:not(.or-in) .or-center{opacity:0}
.or.or-in .or-ringwrap{animation:or-ringin 1.8s cubic-bezier(.2,.8,.2,1) .15s both}
.or.or-in .or-st,.or.or-in .or-path{animation:or-facein 1.2s ease .3s both}
.or.or-in .or-center{animation:or-rise 1.3s cubic-bezier(.2,.8,.2,1) both}
@media (prefers-reduced-motion:reduce){.or *{animation:none!important}}
`;

const PRE_SCALE = `(function(){try{var f=document.currentScript.previousElementSibling;f.style.setProperty("--or-s",String(f.clientWidth/${W}))}catch(e){}})()`;

export function OrbitRing({
  cards,
  center,
  seconds = 46,
  maxWidth = 900,
  className,
}: {
  /** Six short cards (title ~6 chars, text ~14 chars; the smallest panels are narrow). */
  cards: RingCard[];
  /** Centre content, laid out in stage pixels (the stage is 1000px wide; keep it under ~560px wide). */
  center?: ReactNode;
  /** Seconds per full turn. */
  seconds?: number;
  /** Largest rendered width in px. */
  maxWidth?: number;
  className?: string;
}) {
  const { ref, armed, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });
  const spinRef = useRef<HTMLDivElement>(null);
  const key = JSON.stringify(cards);

  // Scale the stage to the container width.
  useLayoutEffect(() => {
    const el = ref.current!;
    const update = () => el.style.setProperty("--or-s", String(el.clientWidth / W));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  // Build the ring: each panel is cut into thin vertical strips placed on a cylinder, so it bends.
  useLayoutEffect(() => {
    const spin = spinRef.current!;
    const still =
      navigator.webdriver || /[?&]still/.test(location.search) || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const MAXSTEP = 3.4,
      SPEED = 360 / seconds;
    spin.innerHTML = "";
    spin.parentNode!.querySelector(".or-path")?.remove();
    const path = document.createElement("div");
    path.className = "or-path";
    path.style.cssText =
      "width:" + 2 * (R + 3) + "px;height:" + 2 * (R + 3) + "px;left:" + -(R + 3) + "px;top:" + -(R + 3) + "px;transform:translateY(-52px) rotateX(90deg)";
    spin.parentNode!.insertBefore(path, spin);
    const built = panels(JSON.parse(key) as RingCard[]).map((p) => {
      const [phi, arc, y, h, k] = p,
        n = Math.ceil(arc / MAXSTEP),
        d = arc / n,
        rad = Math.PI / 180,
        w = R * arc * rad,
        slice = w / n,
        chord = 2 * R * Math.sin((d * rad) / 2) + 1.2,
        el = document.createElement("div");
      let html = "";
      el.className = "or-pnl";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html +=
          '<div class="or-st" style="width:' + chord.toFixed(2) + "px;height:" + h + "px;left:" + (-chord / 2).toFixed(2) + "px;top:" + (y - h / 2) +
          "px;transform:rotateY(" + a.toFixed(3) + "deg) translateZ(" + (R * Math.cos((d * rad) / 2)).toFixed(2) +
          'px)"><div style="position:absolute;top:0;left:' + (-(i * slice) - (chord - slice) / 2).toFixed(2) + 'px">' +
          inner(k, p[5], w.toFixed(1), h) + "</div></div>";
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });
    const place = (a: number) => {
      spin.style.transform = "rotateY(" + a.toFixed(2) + "deg)";
      built.forEach((p) => {
        const b = Math.cos(((p.phi + a) * Math.PI) / 180) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.el.classList.toggle("bk", b);
        }
      });
    };
    place(0);
    if (still) return () => path.remove();
    // Only animate while on screen.
    let raf = 0,
      running = false,
      angle = 0,
      last = 0;
    const f = (now: number) => {
      angle += ((now - last) / 1000) * SPEED;
      last = now;
      place(angle);
      raf = requestAnimationFrame(f);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(f);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(spin.closest(".or")!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [seconds, key]);

  return (
    <>
      <style>{CSS}</style>
      <div
        ref={ref}
        suppressHydrationWarning
        className={cn("or", armed && "or-armed", inView && "or-in", className)}
        style={{ maxWidth } as CSSProperties}
      >
        <div className="or-stage">
          <div className="or-scene">
            <div className="or-world">
              {center && <div className="or-center">{center}</div>}
              <div className="or-ringwrap" aria-hidden="true">
                <div className="or-orb">
                  <div className="or-spin" ref={spinRef} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: PRE_SCALE }} />
    </>
  );
}
