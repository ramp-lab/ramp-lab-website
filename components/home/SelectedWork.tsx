import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/lib/projects";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { ProductMock } from "@/components/work/ProductMock";
import { cn } from "@/lib/utils";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { Connector, FloatingNote, StackIcon } from "@/components/site/HeroKit";
import { Star } from "@/components/site/Eyebrow";

const noteTiles = [
  ["ic-o", "ic-p", "ic-b"],
  ["ic-g", "ic-t", "ic-o"],
  ["ic-p", "ic-k", "ic-g"],
];

const mockVariant = {
  "legal-intelligence": "legal-intelligence",
  "inventory-invoicing": "inventory-invoicing",
  "proiq-academy": "proiq-academy",
} as const;

/** Homepage: three featured builds as mini case studies. No invented metrics. */
export function SelectedWork() {
  return (
    <section aria-labelledby="work-heading" className="relative overflow-hidden">
      <Star className="animate-twinkle absolute left-[8%] top-40 hidden h-5 w-5 text-foreground lg:block" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          align="center"
          eyebrow="Selected work"
          title={
            <span id="work-heading">
              Proof, <span className="text-glow">not promises.</span>
            </span>
          }
          lede="Every project below is real software RampLab designed and built. Read what problem it solved, what we shipped, and how it was engineered — then judge for yourself."
        />

        <div className="space-y-16 lg:space-y-32">
          {featuredProjects.map((project, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={project.slug}>
                <article className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className={cn("relative lg:col-span-7", flip && "lg:order-2")}>
                    <div className={cn(flip ? "lg:rotate-[1.6deg]" : "lg:-rotate-[1.6deg]")}>
                      <CardContainer containerClassName="py-0" className="w-full">
                        <CardBody className="h-auto w-full">
                          <CardItem translateZ={40} className="w-full">
                            <div className="card-glass rounded-[1.75rem] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_0_1px_rgba(0,0,0,0.045),0_40px_70px_-36px_rgba(40,35,25,0.35)]">
                              <ProductMock
                                variant={mockVariant[project.slug as keyof typeof mockVariant]}
                                figLabel={project.name.toLowerCase()}
                                className="rounded-[1.25rem]"
                              />
                            </div>
                          </CardItem>
                        </CardBody>
                      </CardContainer>
                    </div>
                    {/* Tilted note overlapping the mock's inner corner, with a line up to the story. */}
                    <div className={cn("absolute -bottom-12 z-20 hidden w-[230px] lg:block", flip ? "-left-10" : "-right-10")}>
                      <FloatingNote
                        rotate={flip ? -6 : 7}
                        float={flip ? "a" : "b"}
                        delay={300}
                        icon={<StackIcon tiles={noteTiles[i % noteTiles.length]} />}
                        title="Built with"
                        text={project.stack.slice(0, 3).join(" · ")}
                        cardClassName="p-6"
                      />
                      <Connector
                        width={60}
                        height={150}
                        d={flip ? "M14 150C14 84 20 40 30 2" : "M46 150C46 84 40 40 30 2"}
                        className={cn("bottom-[calc(100%-4px)]", flip ? "right-[160px]" : "left-[160px]")}
                      />
                    </div>
                  </div>
                  <div className={cn("self-center lg:col-span-5", flip && "lg:order-1")}>
                    <p className="inline-flex rounded-full bg-background px-3 py-1 text-xs font-medium text-foreground/80 shadow-[inset_0_0_0_1px_var(--border)]">
                      {project.category}
                    </p>
                    <h3 className="mt-5 font-display text-[2.1rem] leading-[1.02] tracking-[-0.04em] sm:text-[2.6rem]">
                      {project.name}
                    </h3>
                    <p className="mt-5 leading-relaxed text-muted-foreground">
                      <span className="font-medium text-foreground">The problem — </span>
                      {project.problem}
                    </p>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      <span className="font-medium text-foreground">What we built — </span>
                      {project.built[0]}
                    </p>
                    <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/work/${project.slug}`}
                      className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground/40"
                    >
                      View case study
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16 lg:mt-20">
          <Link
            href="/work"
            className="card-glass card-glass-hover group flex items-center justify-between gap-4 px-6 py-5 sm:px-8 sm:py-6"
          >
            <span className="font-display text-2xl tracking-[-0.03em] sm:text-[1.75rem]">
              See all seven builds, with engineering detail
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#141414] text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.5)] transition-colors group-hover:bg-[#000]">
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
