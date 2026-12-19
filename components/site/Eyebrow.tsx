import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Four-point star used as a small ornament across the site (from the Orbit hero). */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="-15 -15 30 30" aria-hidden="true" className={className}>
      <path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="currentColor" />
    </svg>
  );
}

/** Small pill label above section headlines, styled like the hero's nav pill. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-background px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] text-foreground/80",
        "shadow-[inset_0_0_0_1px_var(--border),0_1px_2px_rgba(0,0,0,0.03)]",
        className
      )}
    >
      <Star className="h-2.5 w-2.5 text-foreground" />
      {children}
    </p>
  );
}
