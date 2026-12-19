import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, projects } from "@/lib/projects";
import { Reveal } from "@/components/site/Reveal";
import { FinalCta } from "@/components/site/FinalCta";
import { ProductMock } from "@/components/work/ProductMock";
import { PageHero } from "@/components/site/PageHero";
import { PillLink } from "@/components/site/PillLink";
import { Star } from "@/components/site/Eyebrow";
import { CornerNote, FloatingNote, StackIcon, WaveIcon } from "@/components/site/HeroKit";
import { cn } from "@/lib/utils";
import { INTRO_CALL_URL } from "@/lib/site";

/** How each build was approached — grounded in the product facts, no invented timelines. */
const approachBySlug: Record<string, string> = {
  "legal-intelligence":
    "We started from the data, not the interface — modelling audit records first, then building detection and review workflows on top, with a human in the loop for every flagged finding.",
  "inventory-invoicing":
    "We encoded the GST rules as the foundation, designed the invoicing flow around daily high-volume use, and kept everything local-first so billing never depends on connectivity.",
  "proiq-academy":
    "We modelled courses, cohorts, and progress as one system, separated student, instructor, and admin roles early, and built administration workflows alongside the learning experience.",
  "ats-checker":
    "We designed around a tight feedback loop — every analysis result maps to an action the job seeker can take, with scoring that updates as the resume changes.",
  "lyk-social":
    "We shipped both platforms from one codebase, treated real-time interaction as core infrastructure rather than a feature, and designed engagement flows for speed.",
  "doctor-practice":
    "We mapped the clinic day first — appointments, records, prescriptions — then built role-aware workflows so clinical and administrative staff each get exactly what they need.",
  "agency-landing":
    "We treated performance as the design brief — static generation, a strict performance budget, and a visual identity that loads instantly on any device.",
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

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Case study not found" };
  return {
    title: `${project.name} — Case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

/** Split a project name into two balanced lines (never ending line one on "&" or "—"); line two becomes the italic accent. */
function splitTitle(name: string) {
  const words = name.split(" ");
  let best = 0;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    if (/^[&—–-]$/.test(words[i - 1])) continue;
    const diff = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i;
    }
  }
  return best ? [words.slice(0, best).join(" "), words.slice(best).join(" ")] : [name, ""];
}

/** One stop on the case-study rail: numbered node on the line, glass card, optional tilted fact note. */
function CaseSection({
  index,
  title,
  note,
  children,
}: {
  index: string;
  title: string;
  note?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className="relative lg:pl-24">
      {/* rail node */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-10 hidden h-[54px] w-[54px] place-items-center rounded-full bg-[#fdfdfc] font-mono text-xs text-foreground shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_12px_24px_-14px_rgba(40,35,25,0.4)] lg:grid"
      >
        {index}
      </span>
      <Reveal>
        <section aria-labelledby={`case-${index}`} className="card-glass relative grid gap-6 p-7 sm:grid-cols-12 sm:p-10 lg:p-12">
          <div className="sm:col-span-4 lg:col-span-4">
            <p className="inline-flex rounded-full bg-background px-3 py-1 font-mono text-xs text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)] lg:hidden">
              {index}
            </p>
            <h2 id={`case-${index}`} className="title-split mt-4 font-display text-[2.2rem] sm:text-[2.6rem] lg:mt-0 lg:text-5xl">
              {title}
            </h2>
          </div>
          <div className="sm:col-span-8 lg:col-span-8">{children}</div>
        </section>
      </Reveal>
      {note && (
        <div
          className="pointer-events-none absolute -right-8 -top-12 z-10 hidden w-[220px] xl:block"
        >
          {note}
        </div>
      )}
    </li>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const [line1, line2] = splitTitle(project.name);

  return (
    <>
      <article>
        <PageHero
          id="case-heading"
          back={{ href: "/work", label: "All work" }}
          eyebrow={project.category}
          title={
            line2 ? (
              <>
                {line1} <span className="text-glow">{line2}</span>
              </>
            ) : (
              project.name
            )
          }
          lede={project.summary}
          stage={{
            badge: "CASE STUDY • BUILT BY RAMPLAB • ",
            ring: [
              { title: "Problem", text: "What it solves" },
              { title: "Approach", text: "How we built it" },
              { title: "Build", text: "Shipped scope" },
              { title: "Stack", text: `${project.stack.length} technologies` },
              { title: "Design", text: "UX & interface" },
              { title: "Deploy", text: "End to end" },
            ],
            center: (
              <div className="card-glass w-[470px] rounded-[26px] p-2.5">
                <div className="h-[330px] overflow-hidden rounded-[18px] [mask-image:linear-gradient(to_bottom,black_78%,transparent)]">
                  <ProductMock variant={mockFor(project.slug)} figLabel={project.name.toLowerCase()} className="rounded-[18px] text-left" />
                </div>
              </div>
            ),
            notes: {
              left: {
                icon: "wave",
                title: project.category,
                text: (
                  <>
                    Case study
                    <br />
                    {project.index} of {String(projects.length).padStart(2, "0")}
                  </>
                ),
              },
              right: {
                icon: "stack",
                title: (
                  <>
                    Illustrative
                    <br />
                    interface concept.
                  </>
                ),
                text: (
                  <>
                    Walkthroughs shared
                    <br />
                    on intro calls.
                  </>
                ),
              },
            },
            corners: {
              left: (
                <>
                  Shipped as a
                  <br />
                  working product.
                </>
              ),
              right: (
                <>
                  From architecture
                  <br />
                  through to deployment.
                </>
              ),
            },
          }}
        >
          <ul aria-label="Technologies" className="mt-8 flex flex-wrap justify-center gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-background px-3 py-1 font-mono text-xs text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </PageHero>

        <div className="relative overflow-hidden">
          <div className="relative mx-auto max-w-6xl px-5 pt-8 sm:px-8 lg:pt-14">
            {/* the rail */}
            <span
              aria-hidden="true"
              className="absolute bottom-40 left-[calc(2rem+27px)] top-24 hidden w-px bg-[linear-gradient(to_bottom,transparent,#cfcdc8_6%,#cfcdc8_94%,transparent)] lg:block"
            />
            <Star className="animate-twinkle absolute left-[calc(2rem+19px)] top-6 hidden h-4 w-4 text-foreground lg:block" />

            <ol className="space-y-5 lg:space-y-8">
              <CaseSection
                index="01"
                title="Overview"
                note={
                  <FloatingNote
                    rotate={6}
                    float="b"
                    icon={<WaveIcon />}
                    title={
                      <>
                        Engineered
                        <br />
                        end to end.
                      </>
                    }
                    text="Architecture, UX and deployment by RampLab."
                    cardClassName="p-6"
                  />
                }
              >
                <p className="text-lg leading-relaxed text-foreground/90 xl:pr-52">{project.summary}</p>
              </CaseSection>

              <CaseSection index="02" title="The problem">
                <p className="leading-relaxed text-muted-foreground">{project.problem}</p>
              </CaseSection>

              <CaseSection
                index="03"
                title="The approach"
              >
                <p className="leading-relaxed text-muted-foreground">{approachBySlug[project.slug]}</p>
              </CaseSection>

              <CaseSection index="04" title="What we built">
                <ul className="space-y-4">
                  {project.built.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span aria-hidden="true" className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/70" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <div className="rounded-2xl bg-secondary p-3 shadow-[inset_0_0_0_1px_var(--border)] lg:p-6">
                    <div className="transition-transform duration-500 lg:-rotate-[1.4deg] lg:hover:rotate-0">
                      <ProductMock
                        variant={mockFor(project.slug)}
                        figLabel={project.name.toLowerCase()}
                        className="rounded-xl shadow-[inset_0_0_0_1px_#ebe9e4,0_24px_40px_-24px_rgba(40,35,25,0.4)]"
                      />
                    </div>
                  </div>
                  <CornerNote variant="inline" className="mt-5 text-[13px]">
                    Illustrative interface concept. Full product walkthroughs are shared on intro calls.
                  </CornerNote>
                </div>
              </CaseSection>

              <CaseSection
                index="05"
                title="Engineering"
                note={
                  <FloatingNote
                    rotate={-5}
                    float="a"
                    icon={<StackIcon />}
                    title="Built with"
                    text={project.stack.join(" · ")}
                    cardClassName="p-6"
                  />
                }
              >
                <ul className="space-y-4 xl:pr-52">
                  {project.engineering.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span aria-hidden="true" className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CaseSection>

              {/* 06 outcome — scope only, never invented metrics */}
              <CaseSection index="06" title="Outcome">
                <p className="leading-relaxed text-muted-foreground">
                  Shipped as a working product, engineered end to end by RampLab —
                  from architecture and UX through to deployment. Detailed results
                  and references are shared directly with serious project inquiries.
                </p>
              </CaseSection>
            </ol>

            {/* prev / next */}
            <nav aria-label="More case studies" className="mt-16 grid gap-4 sm:grid-cols-2 lg:pl-24">
              <Link href={`/work/${prev.slug}`} className="card-glass card-glass-hover group p-6 sm:p-8">
                <p className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  Previous
                </p>
                <p className="mt-3 font-display text-2xl leading-[1.1] tracking-[-0.03em] sm:text-[1.75rem]">{prev.name}</p>
              </Link>
              <Link href={`/work/${next.slug}`} className="card-glass card-glass-hover group p-6 text-right sm:p-8">
                <p className="flex items-center justify-end gap-2 text-[13px] font-medium text-muted-foreground">
                  Next
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </p>
                <p className="mt-3 font-display text-2xl leading-[1.1] tracking-[-0.03em] sm:text-[1.75rem]">{next.name}</p>
              </Link>
            </nav>

            <div className="flex justify-center py-14 lg:py-16 lg:pl-24">
              <PillLink href={INTRO_CALL_URL} external>
                Building something similar? Start a project
              </PillLink>
            </div>
          </div>
        </div>
      </article>

      <FinalCta />
    </>
  );
}
