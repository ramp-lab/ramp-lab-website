import Link from "next/link";
import { ArrowRight, Compass, Hammer, PenTool, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { Star } from "@/components/site/Eyebrow";
import { Connector, CornerNote, FloatingNote } from "@/components/site/HeroKit";
import { cn } from "@/lib/utils";

const steps = [
  {
    index: "01",
    icon: Compass,
    title: "Discover",
    youGet: "A clear scope and build plan",
    copy: "We learn the business, the users, and the constraints — then define the smallest product worth building.",
  },
  {
    index: "02",
    icon: PenTool,
    title: "Design",
    youGet: "Clickable designs you can review",
    copy: "We define the product experience, the system architecture, and the technical plan before writing production code.",
  },
  {
    index: "03",
    icon: Hammer,
    title: "Build",
    youGet: "Working builds you can test as we go",
    copy: "We develop in focused iterations with regular working releases you can click, test, and react to.",
  },
  {
    index: "04",
    icon: Rocket,
    title: "Launch",
    youGet: "The live product, code, and handover",
    copy: "We deploy to production, monitor, fix, and keep improving the product with you after go-live.",
  },
];

const tiles = ["ic-g", "ic-p", "ic-o", "ic-b"];
const tilt = [-4, 3, -3, 4];

/**
 * Four step notes strung along one curved connector with a travelling pulse (desktop: a wave across the row,
 * notes staggered up and down; mobile: a stacked list threaded by a vertical hairline).
 */
export function Process() {
  return (
    <section aria-labelledby="process-heading" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <Star className="animate-twinkle absolute left-[7%] top-48 hidden h-6 w-6 text-foreground lg:block" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title={
            <span id="process-heading">
              Idea to production, <span className="text-glow">in four steps.</span>
            </span>
          }
          lede="Every step ends with something concrete in your hands, so you always know what's happening, what's next, and what you're paying for."
        />

        <div className="relative">
          {/* Desktop: one wave through all four notes (the notes sit on top of it). */}
          <Connector
            width={1000}
            height={220}
            d="M-60 120C20 120 60 70 125 70S300 170 375 170S560 70 625 70S800 170 875 170S1010 120 1060 120"
            className="left-0 top-[18%] hidden h-auto w-full lg:block"
          />
          {/* Mobile: a vertical thread behind the stacked notes. */}
          <span aria-hidden="true" className="absolute bottom-6 left-[38px] top-6 w-px bg-[#d9d7d2] lg:hidden" />

          <ol className="relative grid gap-5 lg:grid-cols-4 lg:items-start lg:gap-10">
            {steps.map((step, i) => (
              <FloatingNote
                key={step.index}
                as="li"
                rotate={tilt[i]}
                float={i % 2 ? "b" : "a"}
                delay={i * 140}
                className={cn(i % 2 === 1 && "lg:mt-24")}
                cardClassName="flex flex-col p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className={cn("icon-tile h-[38px] w-[38px] rounded-full!", tiles[i])}>
                    <step.icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <span className="font-mono text-[13px] text-muted-foreground">{step.index}</span>
                </div>
                <h3 className="mt-6 font-display text-[1.9rem] leading-[1] tracking-[-0.045em]">{step.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.45] tracking-[-0.01em] text-[#8c8b88]">{step.copy}</p>
                <p className="mt-6 rounded-2xl bg-background shadow-[inset_0_0_0_1px_var(--border)] px-4 py-3 text-sm text-foreground">
                  <span className="flex items-center gap-1.5 text-[13px] font-medium text-accent">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#8cc22a]" />
                    You get
                  </span>
                  <span className="mt-1 block">{step.youGet}</span>
                </p>
              </FloatingNote>
            ))}
          </ol>
        </div>

        <div className="mt-14 flex flex-col items-center gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <CornerNote className="hidden lg:flex">
            Something concrete
            <br />
            at every step.
          </CornerNote>
          <Reveal>
            <Link
              href="/process"
              className="group inline-flex items-center gap-2 text-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground/40"
            >
              How each phase works in practice
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <span aria-hidden="true" className="hidden w-[180px] lg:block" />
        </div>
      </div>
    </section>
  );
}
