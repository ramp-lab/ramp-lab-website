import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./Eyebrow";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  className?: string;
  align?: "left" | "center";
}

/** Section header in the hero's voice: pill eyebrow, two-line editorial headline (the .text-glow phrase drops to an italic second line), muted lede. */
export function SectionHeading({ eyebrow, title, lede, className, align = "left" }: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mb-14 lg:mb-16",
        align === "center" && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
      <h2 className="title-split font-display text-[2.7rem] text-foreground sm:text-6xl lg:text-[4.6rem]">
        {title}
      </h2>
      {lede && (
        <p
          className={cn(
            "mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground",
            align === "center" && "mx-auto"
          )}
        >
          {lede}
        </p>
      )}
    </Reveal>
  );
}
