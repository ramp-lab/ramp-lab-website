import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { Reveal } from "@/components/site/Reveal";
import { FinalCta } from "@/components/site/FinalCta";
import { ProductMock } from "@/components/work/ProductMock";
import { PageHero } from "@/components/site/PageHero";
import { Star } from "@/components/site/Eyebrow";
import { CornerNote, FloatingNote, StackIcon } from "@/components/site/HeroKit";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected products designed and built by RampLab — AI analytics, desktop software, LMS platforms, mobile apps, and marketing sites.",
  alternates: { canonical: "/work" },
};

const mockFor = (slug: string) =>
  slug as
    | "legal-intelligence"
    | "inventory-invoicing"
    | "proiq-academy"
    | "ats-checker"
    | "lyk-social"
    | "doctor-practice"
    | "agency-landing";

const TILES = ["ic-g", "ic-p", "ic-o", "ic-b", "ic-k", "ic-t"];

/** A product mock in a rounded glass frame, sized for the ring stage (stage pixels). */
function HeroMock() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  return (
    <div className="card-glass w-[470px] rounded-[26px] p-2.5">
      <div className="h-[330px] overflow-hidden rounded-[18px] [mask-image:linear-gradient(to_bottom,black_78%,transparent)]">
        <ProductMock variant={mockFor(featured.slug)} className="rounded-[18px] text-left" />
      </div>
    </div>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageHero
        id="work-heading"
        eyebrow="Work"
        title={<>Selected products <span className="text-glow">built by RampLab.</span></>}
        lede="Real software, engineered end to end — from architecture and UX to deployment. Each build below links to a case study with the problem, the approach, and the engineering behind it."
        stage={{
          badge: "SELECTED WORK • REAL BUILDS • ",
          ring: [
            { title: "AI", text: "Legal analytics" },
            { title: "Desktop", text: "GST invoicing" },
            { title: "LMS", text: "ProIQ Academy" },
            { title: "ATS", text: "Resume checker" },
            { title: "Mobile", text: "LYK Social" },
            { title: "Health", text: "Practice app" },
          ],
          center: <HeroMock />,
          notes: {
            left: {
              icon: "wave",
              title: (
                <>
                  {projects.length} products,
                  <br />
                  end to end.
                </>
              ),
              text: (
                <>
                  Architecture and UX
                  <br />
                  to deployment.
                </>
              ),
            },
            right: {
              icon: "stack",
              title: (
                <>
                  Each build links
                  <br />
                  to a case study.
                </>
              ),
              text: (
                <>
                  Problem, approach,
                  <br />
                  engineering.
                </>
              ),
            },
          },
          corners: {
            left: (
              <>
                AI, SaaS, desktop,
                <br />
                web and mobile.
              </>
            ),
            right: (
              <>
                Walkthroughs shared
                <br />
                on intro calls.
              </>
            ),
          },
        }}
      />

      <section aria-label="All projects" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 lg:pb-28 lg:pt-16">
          <ol className="grid gap-x-6 gap-y-6 md:grid-cols-2 lg:gap-y-10">
            {projects.map((project, i) => {
              const right = i % 2 === 1;
              return (
                <Reveal as="li" key={project.slug} delay={(i % 2) * 80} className={cn("h-full", right && "md:mt-20")}>
                  <Link href={`/work/${project.slug}`} className="group block h-full rounded-3xl">
                    <article className="card-glass card-glass-hover flex h-full flex-col p-3">
                      {/* tilted mock with an overlapping note */}
                      <div className="relative">
                        <div className="h-60 overflow-hidden rounded-2xl bg-secondary p-5 shadow-[inset_0_0_0_1px_var(--border)] lg:h-72 lg:p-7">
                          <div
                            className={cn(
                              "pointer-events-none transition-transform duration-500 lg:group-hover:rotate-0 lg:group-hover:scale-[1.02]",
                              right ? "lg:rotate-[2.2deg]" : "lg:-rotate-[2.2deg]"
                            )}
                          >
                            <ProductMock
                              variant={mockFor(project.slug)}
                              className="rounded-xl shadow-[inset_0_0_0_1px_#ebe9e4,0_24px_40px_-24px_rgba(40,35,25,0.4)]"
                            />
                          </div>
                        </div>
                        <FloatingNote
                          rotate={right ? -6 : 6}
                          float={right ? "a" : "b"}
                          delay={150}
                          className={cn("absolute -bottom-8 z-10 hidden w-[200px] lg:block", right ? "-left-5" : "-right-5")}
                          cardClassName="p-5"
                          icon={<StackIcon tiles={[TILES[i % 6], TILES[(i + 1) % 6], TILES[(i + 2) % 6]]} />}
                          title={project.category}
                          text={project.stack.slice(0, 3).join(" · ")}
                        />
                      </div>

                      <div className="flex flex-1 flex-col px-4 pb-4 pt-6 lg:pt-12">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-muted-foreground">{project.index}</span>
                          <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-[#d9d7d2]" />
                          <span className="text-[13px] font-medium text-foreground/80 lg:hidden">{project.category}</span>
                        </div>
                        <h2 className="mt-3 font-display text-[1.9rem] leading-[1.02] tracking-[-0.045em] sm:text-[2.3rem]">
                          {project.name}
                        </h2>
                        <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{project.summary}</p>
                        <div className="mt-6 flex items-end justify-between gap-4">
                          <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 4).map((tech) => (
                              <li
                                key={tech}
                                className="rounded-full bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#141414] text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.5)]">
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                            <span className="sr-only">Read case study</span>
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                </Reveal>
              );
            })}
          </ol>

          <Reveal className="relative mt-24 lg:mt-36">
            <Star className="animate-twinkle absolute left-[4%] top-2 hidden h-5 w-5 text-foreground lg:block" />
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="title-split font-display text-[2.6rem] sm:text-6xl lg:text-[4.2rem]">
                A note on <span className="text-glow">evidence.</span>
              </h2>
              <p className="mx-auto mt-7 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
                We don&rsquo;t publish client names, testimonials, or metrics we
                can&rsquo;t verify. What you see here — the products, the problems
                they solve, and the engineering behind them — is the actual record
                of what this studio has built. Full product walkthroughs and code
                architecture are shared on intro calls under NDA where required.
              </p>
            </div>
            <CornerNote className="absolute bottom-0 right-[3%] hidden text-left lg:flex">
              The actual record
              <br />
              of what we&rsquo;ve built.
            </CornerNote>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
