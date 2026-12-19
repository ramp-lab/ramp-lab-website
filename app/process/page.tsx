import type { Metadata } from "next";
import { Check, Compass, Hammer, PenTool, Rocket } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { FinalCta } from "@/components/site/FinalCta";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Connector, FloatingNote, WaveIcon } from "@/components/site/HeroKit";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How RampLab works: Discover, Design, Build, Launch — focused iterations with regular working releases, from idea to production.",
  alternates: { canonical: "/process" },
};

const phases = [
  {
    index: "01",
    title: "Discover",
    icon: Compass,
    summary: "Understand the business, users, and product requirements.",
    happens: [
      "Working sessions to map goals, users, and constraints",
      "Requirements distilled into a buildable scope",
      "Honest feasibility calls on timeline and complexity",
    ],
    youGet: "A clear product scope and plan — no bloated spec documents.",
  },
  {
    index: "02",
    title: "Design",
    icon: PenTool,
    summary: "Define the product experience, architecture, and technical plan.",
    happens: [
      "UX flows and interface design for the core journeys",
      "System architecture: data model, APIs, infrastructure",
      "Technical decisions made explicit before production code",
    ],
    youGet: "A product you can see and a plan your future team could build from.",
  },
  {
    index: "03",
    title: "Build",
    icon: Hammer,
    summary: "Develop the product in focused iterations with regular working releases.",
    happens: [
      "Short iterations with working software you can click",
      "Regular demos and direct feedback loops",
      "Staging environments that mirror production",
    ],
    youGet: "A product that grows visibly week by week — never a black box.",
  },
  {
    index: "04",
    title: "Launch",
    icon: Rocket,
    summary: "Deploy, measure, fix, and continue improving the product.",
    happens: [
      "Production deployment with monitoring from day one",
      "Bug fixes and hardening after real user traffic",
      "Iteration based on what users actually do",
    ],
    youGet: "Live software — and a team that stays until it's stable.",
  },
];

const TILES = ["ic-g", "ic-p", "ic-o", "ic-b"];

/** Hero centre: the four phases as a compact plan, sitting above the ring like the hero's portrait. */
function PhasePlan() {
  return (
    <div className="card-glass w-[470px] -translate-y-[245px] rounded-[28px] p-5 text-left shadow-[0_30px_60px_-30px_rgba(40,35,25,0.35)]">
      <p className="px-1 text-[13px] font-medium text-muted-foreground">Discover → Launch</p>
      <ol className="mt-3 grid grid-cols-4 gap-2">
        {phases.map((phase, i) => (
          <li key={phase.index} className="rounded-2xl bg-background/80 p-3 shadow-[inset_0_0_0_1px_var(--border)]">
            <span className="flex items-center justify-between">
              <span className={`icon-tile h-8 w-8 rounded-[10px] ${TILES[i]}`}>
                <phase.icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">{phase.index}</span>
            </span>
            <span className="mt-3 block font-display text-[20px] leading-none tracking-[-0.04em]">{phase.title}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function ProcessPage() {
  return (
    <>
      <PageHero
        id="process-heading"
        eyebrow="Process"
        title={<>Discover. Design. <span className="text-glow">Build. Launch.</span></>}
        lede="A simple way of working with no black boxes. You always know what's happening, what's next, and what you're paying for."
        stage={{
          badge: "DISCOVER • BUILD • LAUNCH • ",
          ring: [
            { title: "Discover", text: "Scope + plan" },
            { title: "Design", text: "UX + systems" },
            { title: "Build", text: "Regular demos" },
            { title: "Launch", text: "Deploy, measure" },
            { title: "Iterate", text: "What users do" },
            { title: "Clear", text: "No black box" },
          ],
          center: <PhasePlan />,
          notes: {
            left: {
              title: (
                <>
                  A simple way
                  <br />
                  of working.
                </>
              ),
              text: (
                <>
                  No black boxes —
                  <br />
                  ever.
                </>
              ),
            },
            right: {
              icon: "stack",
              title: (
                <>
                  Working software
                  <br />
                  you can click.
                </>
              ),
              text: (
                <>
                  Regular demos and
                  <br />
                  direct feedback.
                </>
              ),
            },
          },
          corners: {
            left: (
              <>
                Focused iterations with
                <br />
                regular working releases.
              </>
            ),
            right: (
              <>
                You always know
                <br />
                what&apos;s next.
              </>
            ),
          },
        }}
      />

      <section aria-labelledby="phases-heading" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 lg:pb-32 lg:pt-16">
          <SectionHeading
            align="center"
            eyebrow="Four phases"
            title={
              <span id="phases-heading">
                From idea <span className="text-glow">to production.</span>
              </span>
            }
            lede="Each phase ends with something you can see and keep — and you always know what comes next."
          />

          <ol className="relative border-l border-[#e2e0db] pl-5 sm:pl-7 lg:border-l-0 lg:pl-0">
            {phases.map((phase, i) => {
              const left = i % 2 === 0;
              const last = i === phases.length - 1;
              return (
                <li key={phase.index} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-9 h-2.5 w-2.5 rounded-full bg-foreground shadow-[0_0_0_4px_var(--background)] sm:-left-[33px] lg:hidden"
                  />
                  <div className={`grid items-start gap-5 lg:grid-cols-12 lg:gap-8 ${last ? "" : "pb-6 lg:pb-0"}`}>
                    <FloatingNote
                      as="article"
                      rotate={left ? -1.6 : 1.6}
                      float={left ? "a" : "b"}
                      className={left ? "lg:col-span-7" : "lg:order-2 lg:col-span-7 lg:col-start-6"}
                      cardClassName="p-6 sm:p-8"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`icon-tile h-11 w-11 rounded-2xl ${TILES[i]}`}>
                          <phase.icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                        <p className="text-[13px] font-medium text-muted-foreground">
                          Phase <span className="font-mono">{phase.index}</span>
                        </p>
                      </div>
                      <h2 className="mt-5 font-display text-4xl leading-[0.95] tracking-[-0.05em] sm:text-[3.4rem]">{phase.title}</h2>
                      <p className="mt-3 font-medium leading-relaxed text-foreground/90">{phase.summary}</p>
                      <h3 className="mt-6 text-[13px] font-medium text-muted-foreground">What happens</h3>
                      <ul className="mt-3 space-y-2.5">
                        {phase.happens.map((item) => (
                          <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                            <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </FloatingNote>

                    <FloatingNote
                      rotate={left ? 6 : -6}
                      float={left ? "b" : "a"}
                      delay={200}
                      icon={<WaveIcon />}
                      className={`w-full max-w-[300px] lg:mt-24 ${left ? "lg:col-span-4 lg:col-start-9" : "lg:order-1 lg:col-span-4 lg:col-start-1 lg:justify-self-end"}`}
                    >
                      <p className="text-[13px] font-medium text-muted-foreground">What you get</p>
                      <p className="mt-2 font-display text-[1.4rem] italic leading-[1.15] tracking-[-0.025em] text-foreground">{phase.youGet}</p>
                    </FloatingNote>
                  </div>

                  {!last && (
                    <div aria-hidden="true" className="relative hidden h-[120px] lg:block">
                      <Connector
                        width={460}
                        height={120}
                        d={left ? "M2 0C2 70 458 50 458 120" : "M458 0C458 70 2 50 2 120"}
                        className="left-[29%] top-0 -translate-x-[2px]"
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <FinalCta
        headline={
          <>
            Ready to start <span className="text-glow">with Discover?</span>
          </>
        }
        copy="Tell us what you're trying to accomplish. We'll map the fastest honest path from where you are to a product in users' hands."
      />
    </>
  );
}
