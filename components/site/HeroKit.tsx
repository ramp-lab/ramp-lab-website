"use client";

/**
 * Hero kit — the Orbit hero's motifs as reusable pieces, so every section speaks the same language:
 * - FloatingNote: tilted paper card that pops in and gently floats (the hero's side cards)
 * - Connector: curved hairline that draws in on scroll, then carries a travelling pulse
 * - CornerNote: short dash + two muted lines (the hero's corner annotations)
 * - WaveIcon / StackIcon: the hero cards' little icons
 * Styles live in app/globals.css ("Hero kit" block).
 */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Adds an "in view" flag; `armed` is only set once an observer is attached, so no-JS still shows content. */
export function useInView<T extends Element>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [armed, setArmed] = useState(false);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    setArmed(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px", ...options }
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { ref, armed, inView };
}

/* ------------------------------------------------------------------ icons */

export function WaveIcon({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("wave-icon flex h-[33px] w-[33px] items-center justify-center gap-[2.4px] rounded-full bg-[#f0efec]", className)}
    >
      <b />
      <b />
      <b />
      <b />
      <b />
    </span>
  );
}

const STACK_PATHS = [
  "M4.5 3.5 2 6l2.5 2.5M7.5 3.5 10 6 7.5 8.5", // code
  "M2.5 9.5 3 7.5 8 2.5l1.5 1.5-5 5-2 .5Z", // pen
  "M3.5 1.5h3.5l2 2v7h-5.5zM5 6h3M5 8h3", // doc
];

/** Overlapping gradient chips with a "+" — the hero's right card stack. */
export function StackIcon({ tiles = ["ic-g", "ic-p", "ic-o"], className }: { tiles?: string[]; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex", className)}>
      {tiles.map((t, i) => (
        <i key={t + i} className={cn("icon-tile -mr-2 h-[30px] w-[30px] rounded-full shadow-[0_0_0_2px_#fdfdfc]", t)}>
          <svg viewBox="0 0 12 12" className="h-[13px] w-[13px]" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
            <path d={STACK_PATHS[i % STACK_PATHS.length]} />
          </svg>
        </i>
      ))}
      <i className="grid h-[30px] w-[30px] place-items-center rounded-full bg-white text-[17px] font-light not-italic text-[#222] shadow-[0_4px_12px_-4px_rgba(0,0,0,0.18),0_0_0_2px_#fdfdfc]">
        +
      </i>
    </span>
  );
}

/* ------------------------------------------------------------ FloatingNote */

export interface FloatingNoteProps {
  /** Tilt in degrees (softened below lg). */
  rotate?: number;
  /** Which float rhythm to use (alternate between neighbours). */
  float?: "a" | "b" | "none";
  icon?: ReactNode;
  title?: ReactNode;
  text?: ReactNode;
  children?: ReactNode;
  /** Entrance delay in ms. */
  delay?: number;
  className?: string;
  /** Classes for the card itself (padding, width). */
  cardClassName?: string;
  as?: "div" | "li" | "article";
}

/** Tilted paper card that pops in when scrolled into view, then floats — the hero's side cards. */
export function FloatingNote({
  rotate = 0,
  float = "a",
  icon,
  title,
  text,
  children,
  delay = 0,
  className,
  cardClassName,
  as = "div",
}: FloatingNoteProps) {
  const { ref, armed, inView } = useInView<HTMLDivElement>();
  const Tag = as as "div";
  return (
    <Tag ref={ref} className={cn("relative", className)}>
      <div
        className={cn("note-card", armed && !inView && "note-pre", inView && armed && "note-in")}
        style={{ "--r": `${rotate}deg`, animationDelay: delay ? `${delay}ms` : undefined } as CSSProperties}
      >
        <div
          className={cn(
            "h-full rounded-[inherit] p-7",
            float === "a" && "note-float-a",
            float === "b" && "note-float-b",
            cardClassName
          )}
        >
          {icon && <div className="mb-6">{icon}</div>}
          {title && <div className="text-[17.5px] font-medium leading-[1.17] tracking-[-0.025em] text-[#151515]">{title}</div>}
          {text && <div className="mt-3 text-[13.5px] leading-[1.3] tracking-[-0.01em] text-[#8c8b88]">{text}</div>}
          {children}
        </div>
      </div>
    </Tag>
  );
}

/* --------------------------------------------------------------- Connector */

/**
 * Curved hairline that draws in when scrolled into view, then sends a pulse along it.
 * Position it absolutely; `d` is in the svg's viewBox units (width x height).
 */
export function Connector({
  d,
  width,
  height,
  className,
  pulse = true,
  style,
}: {
  d: string;
  width: number;
  height: number;
  className?: string;
  pulse?: boolean;
  style?: CSSProperties;
}) {
  const { ref, inView } = useInView<SVGSVGElement>({ threshold: 0.4 });
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState<number | null>(null);
  useEffect(() => {
    if (pathRef.current) setLen(Math.ceil(pathRef.current.getTotalLength()));
  }, [d]);
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={cn("conn pointer-events-none absolute overflow-visible", inView && len !== null && "conn-in", className)}
      style={{ ...(len !== null ? ({ "--len": `${len}px` } as CSSProperties) : {}), ...style }}
    >
      <path ref={pathRef} className="conn-base" d={d} />
      {pulse && <path className="conn-pulse" d={d} />}
    </svg>
  );
}

/* -------------------------------------------------------------- CornerNote */

/** Short hairline dash and a muted note — the hero's corner annotations. */
export function CornerNote({
  children,
  variant = "stack",
  className,
}: {
  children: ReactNode;
  /** "stack": dash above the text (bottom-left of the hero); "inline": dash beside it (bottom-right). */
  variant?: "stack" | "inline";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-[15.5px] leading-[1.26] tracking-[-0.01em] text-muted-foreground",
        variant === "stack" ? "flex flex-col gap-3.5" : "flex items-center gap-4",
        className
      )}
    >
      <span aria-hidden="true" className="h-0.5 w-7 shrink-0 rounded-full bg-[#d9d7d2]" />
      <p>{children}</p>
    </div>
  );
}
