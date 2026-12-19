import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Pill CTAs from the Orbit hero.
 * - primary: ink-black pill with a trailing arrow.
 * - secondary: paper pill with a hairline ring and a leading black circle icon.
 */
export function PillLink({
  href,
  children,
  variant = "primary",
  external = false,
  icon = true,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  /** Open in a new tab (e.g. the booking link). */
  external?: boolean;
  /** Show the built-in arrow (primary) / circle icon (secondary). */
  icon?: boolean;
  className?: string;
}) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  if (variant === "secondary") {
    return (
      <Link
        href={href}
        {...ext}
        className={cn(
          "group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#fdfcfa] text-[15px] font-medium tracking-[-0.015em] text-foreground",
          "shadow-[inset_0_0_0_1px_#ecebe7,0_6px_18px_-12px_rgba(0,0,0,0.18)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_#d9d7d2,0_10px_22px_-12px_rgba(0,0,0,0.22)]",
          icon ? "pl-3.5 pr-6" : "px-6",
          className
        )}
      >
        {icon && (
          <span aria-hidden="true" className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#141414] text-white">
            <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" strokeWidth={2.25} />
          </span>
        )}
        {children}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      {...ext}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#141414] px-6 text-[15px] font-medium tracking-[-0.015em] text-white",
        "shadow-[0_10px_24px_-12px_rgba(0,0,0,0.5)] transition-[background-color,transform] duration-300 hover:bg-black active:translate-y-px",
        className
      )}
    >
      {children}
      {icon && (
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-[3px]" strokeWidth={1.75} />
      )}
    </Link>
  );
}
