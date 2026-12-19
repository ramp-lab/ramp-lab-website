import type { ReactNode } from "react";
import { Code2, LifeBuoy, PenTool, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";
import { Star } from "@/components/site/Eyebrow";
import { Connector, CornerNote, FloatingNote } from "@/components/site/HeroKit";

/**
 * What every client walks away with. Single source for the hero checklist,
 * the homepage section, and the services page — keep the three in sync by
 * editing only this list. No timelines or numbers we can't back up.
 */
export const deliverables = [
  {
    icon: Rocket,
    short: "Live, deployed product",
    title: "A live product",
    copy: "Your software running in production, on hosting and accounts you control — not a prototype, and not locked to our servers.",
  },
  {
    icon: Code2,
    short: "Full source code + IP",
    title: "The full source code",
    copy: "Every line in your own repository from day one. You own the code and the IP outright, so any team can pick it up later.",
  },
  {
    icon: PenTool,
    short: "UX/UI design files",
    title: "The design files",
    copy: "The screens, user flows, and design system behind the product — so future features look and work like they belong.",
  },
  {
    icon: LifeBuoy,
    short: "Docs, handover + support",
    title: "Docs, handover and support",
    copy: "Technical documentation, a walkthrough handover session with your team, and support after launch while real users settle in.",
  },
];

/* Decorative mini-visuals, one per deliverable. aria-hidden: the copy carries the meaning. */

function DeployLog() {
  const lines = [
    ["$", "deploy --production", "text-foreground/80"],
    ["✓", "build completed", "text-accent"],
    ["✓", "database migrated", "text-accent"],
    ["✓", "live at app.yourcompany.com", "text-foreground"],
  ];
  return (
    <div className="rounded-2xl bg-background p-4 font-mono text-[13px] shadow-[inset_0_0_0_1px_var(--border)]">
      <div className="mb-3 flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ebe9e4]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ebe9e4]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#acdf40]" />
      </div>
      {lines.map(([mark, text, tone]) => (
        <p key={text} className={cn("leading-7", tone)}>
          <span className="mr-3 text-muted-foreground">{mark}</span>
          {text}
        </p>
      ))}
    </div>
  );
}

function RepoTree() {
  return (
    <div className="rounded-2xl bg-background p-4 font-mono text-[13px] leading-7 text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]">
      <p className="text-foreground/85">your-org / your-product</p>
      <p>├── app/</p>
      <p>├── api/</p>
      <p>├── docs/</p>
      <p>
        └── <span className="text-accent">LICENSE — yours</span>
      </p>
    </div>
  );
}

function DesignFrames() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className="space-y-1.5 rounded-xl bg-background p-2 shadow-[inset_0_0_0_1px_var(--border)]">
          <div className={cn("h-8 rounded-md", i === 0 && "ic-p", i === 1 && "ic-g", i === 2 && "ic-o")} />
          <div className="h-1.5 w-3/4 rounded bg-[#e3e1db]" />
          <div className="h-1.5 w-1/2 rounded bg-[#ebe9e4]" />
        </div>
      ))}
    </div>
  );
}

function HandoverDoc() {
  const items = ["Architecture overview", "Deploy & environment guide", "Handover session", "Post-launch support"];
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <p
          key={item}
          className="flex items-center gap-2.5 rounded-xl bg-background px-3 py-2.5 text-sm text-foreground/85 shadow-[inset_0_0_0_1px_var(--border)]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#8cc22a]" />
          {item}
        </p>
      ))}
    </div>
  );
}

const visuals: ReactNode[] = [<DeployLog key="d" />, <RepoTree key="r" />, <DesignFrames key="f" />, <HandoverDoc key="h" />];
const spans = ["lg:col-span-2", "lg:col-span-1", "lg:col-span-1", "lg:col-span-2"];
const tiles = ["ic-g", "ic-p", "ic-o", "ic-b"];

export function DeliverablesGrid({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {deliverables.map((item, i) => (
        <Reveal key={item.title} delay={i * 70} className={cn("h-full", spans[i], (i === 0 || i === 3) && "sm:col-span-2")}>
          <article className="card-glass card-glass-hover flex h-full flex-col gap-7 p-6 sm:p-8">
              <div aria-hidden="true">{visuals[i]}</div>
              <div className="mt-auto">
                <div className="flex items-center gap-3">
                  <span className={cn("icon-tile h-10 w-10 shrink-0", tiles[i % tiles.length])}>
                    <item.icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-display text-2xl leading-[1.05] tracking-[-0.03em] sm:text-[1.75rem]">{item.title}</h3>
                </div>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.copy}</p>
              </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/* Home composition: a central handover card orbited by one tilted note per deliverable, joined by connector lines. */

const noteTilt = [-6, 5, 4, -5];
const noteFloat = ["a", "b", "b", "a"] as const;
/** Connector from each note's inner edge to the handover card (left notes point right, right notes point left). */
const noteLinks = [
  { d: "M0 4C46 4 58 70 104 76", side: "left-full top-[42%]" },
  { d: "M104 4C58 4 46 70 0 76", side: "right-full top-[42%]" },
  { d: "M0 76C46 76 58 10 104 4", side: "left-full bottom-[44%]" },
  { d: "M104 76C58 76 46 10 0 4", side: "right-full bottom-[44%]" },
];

function DeliverableNote({ i }: { i: number }) {
  const item = deliverables[i];
  const link = noteLinks[i];
  return (
    <div className="relative">
      <FloatingNote
        as="article"
        rotate={noteTilt[i]}
        float={noteFloat[i]}
        delay={150 + i * 120}
        icon={
          <span className={cn("icon-tile h-[33px] w-[33px] rounded-full!", tiles[i])}>
            <item.icon aria-hidden="true" className="h-[15px] w-[15px]" strokeWidth={1.8} />
          </span>
        }
        title={<h3>{item.title}</h3>}
        text={item.copy}
      />
      <Connector width={104} height={80} d={link.d} className={cn("hidden lg:block", link.side)} />
    </div>
  );
}

function HandoverCard() {
  return (
    <div className="card-glass relative mx-auto w-full max-w-[440px] p-3 lg:rotate-[-1.2deg]">
      <div aria-hidden="true">
        <DeployLog />
      </div>
      <div className="px-4 pb-4 pt-6 sm:px-5">
        <p className="text-[13px] font-medium text-muted-foreground">Every project ends with</p>
        <ul className="mt-4 space-y-2.5">
          {deliverables.map((item, i) => (
            <li
              key={item.short}
              className="glass-panel flex items-center gap-3 rounded-2xl px-3.5 py-3 text-[15px] font-medium tracking-[-0.015em] text-foreground"
            >
              <span className={cn("icon-tile h-7 w-7 shrink-0", tiles[i])}>
                <item.icon aria-hidden="true" className="h-[13px] w-[13px]" strokeWidth={1.9} />
              </span>
              {item.short}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center font-display text-[1.35rem] italic tracking-[-0.03em] text-foreground">
          Clear scope. Clean handover.
        </p>
      </div>
    </div>
  );
}

export function Deliverables() {
  return (
    <section aria-labelledby="deliverables-heading" className="relative overflow-hidden">
      <Star className="animate-twinkle absolute left-[8%] top-40 hidden h-5 w-5 text-foreground lg:block" />
      <Star className="animate-twinkle absolute right-[10%] top-[26rem] hidden h-7 w-7 text-foreground [animation-delay:1.4s] lg:block" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          align="center"
          eyebrow="What you get"
          title={
            <span id="deliverables-heading">
              Everything you need to <span className="text-glow">own and run it.</span>
            </span>
          }
          lede="Every RampLab project ends with the same four things in your hands. No lock-in, no mystery code, no starting over when you grow."
        />

        <div className="grid items-center gap-6 sm:grid-cols-2 lg:grid-cols-[minmax(0,250px)_minmax(0,1fr)_minmax(0,250px)] lg:gap-x-[104px]">
          <Reveal className="sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <HandoverCard />
          </Reveal>
          <div className="lg:col-start-1 lg:row-start-1 lg:self-start lg:pt-6">
            <DeliverableNote i={0} />
          </div>
          <div className="lg:col-start-3 lg:row-start-1 lg:self-start lg:pt-14">
            <DeliverableNote i={1} />
          </div>
          <div className="lg:col-start-1 lg:row-start-2 lg:self-end lg:pb-10">
            <DeliverableNote i={2} />
          </div>
          <div className="lg:col-start-3 lg:row-start-2 lg:self-end lg:pb-2">
            <DeliverableNote i={3} />
          </div>
        </div>

        <CornerNote className="mt-14 hidden max-w-[240px] lg:flex">
          On hosting and accounts
          <br />
          you control.
        </CornerNote>
      </div>
    </section>
  );
}
