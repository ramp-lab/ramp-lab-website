import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, LayoutDashboard, Rocket, Sparkles, Wrench } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { FinalCta } from "@/components/site/FinalCta";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PageHero } from "@/components/site/PageHero";
import { Star } from "@/components/site/Eyebrow";
import { Connector, CornerNote, FloatingNote } from "@/components/site/HeroKit";
import { DeliverablesGrid } from "@/components/home/Deliverables";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "MVP development, SaaS and web applications, AI products, and internal tools — designed and built end to end by RampLab.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    index: "01",
    title: "MVP Development",
    icon: Rocket,
    tile: "ic-g",
    youGet: ["A launched first version real users can sign up to", "Code built to grow, not to throw away"],
    outcome: "Turn an idea into a working product that can reach real users.",
    copy: "We scope ruthlessly, design the core experience, and build the smallest product that proves your idea in the hands of users — architected so it can grow instead of being thrown away.",
    includes: ["Product scoping & roadmap", "UX & interface design", "Full-stack build", "Deployment & launch support"],
    proof: { label: "Related build", name: "Resume ATS Checker", href: "/work/ats-checker" },
  },
  {
    index: "02",
    title: "SaaS & Web Applications",
    icon: LayoutDashboard,
    tile: "ic-p",
    youGet: ["A production app with accounts, roles, and billing", "Admin tools to run it day to day"],
    outcome: "Production-ready applications, dashboards, and platforms.",
    copy: "Multi-user products with real data, real permissions, and real uptime requirements. Auth, billing, roles, and integrations — engineered as one system, not bolted on later.",
    includes: ["Dashboards & platforms", "Authentication & role-based access", "Billing & subscriptions", "APIs & third-party integrations"],
    proof: { label: "Related build", name: "ProIQ Academy LMS", href: "/work/proiq-academy" },
  },
  {
    index: "03",
    title: "AI Products",
    icon: Sparkles,
    tile: "ic-o",
    youGet: ["AI features working on your own data, in production", "Review screens where people stay in control"],
    outcome: "AI capabilities turned into software people actually use.",
    copy: "RAG systems, analysis pipelines, and AI-powered workflows grounded in your data and deployed in production — with humans in the loop where judgment matters.",
    includes: ["RAG systems & AI workflows", "Analysis & scoring pipelines", "Agents & automation", "Human-in-the-loop review UX"],
    proof: { label: "Related build", name: "Legal Intelligence & Audit Analytics", href: "/work/legal-intelligence" },
  },
  {
    index: "04",
    title: "Internal Tools",
    icon: Wrench,
    tile: "ic-b",
    youGet: ["A tool your team uses daily instead of spreadsheets", "Reports and data you can actually trust"],
    outcome: "Software designed around how your business actually operates.",
    copy: "Replace spreadsheets, manual processes, and fragmented workflows with purpose-built tools for operations, administration, and reporting.",
    includes: ["Workflow automation", "Admin & operations tooling", "Data & reporting systems", "Desktop & offline-capable apps"],
    proof: { label: "Related build", name: "Inventory & Invoice Management System", href: "/work/inventory-invoicing" },
  },
];

/** The four services as a 2×2 glass card — what the hero ring orbits. Laid out in ring-stage pixels. */
function ServicesCard() {
  return (
    <div className="card-glass w-[452px] rounded-[30px] p-4 text-left">
      <div className="grid grid-cols-2 gap-3">
        {services.map((s) => (
          <div key={s.title} className="rounded-[20px] bg-[#fdfdfc] p-5 shadow-[inset_0_0_0_1px_#ebe9e4]">
            <div className="flex items-center justify-between">
              <span aria-hidden="true" className={cn("icon-tile h-10 w-10 rounded-xl", s.tile)}>
                <s.icon className="h-[18px] w-[18px]" strokeWidth={2} />
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">{s.index}</span>
            </div>
            <p className="mt-6 text-[17px] font-medium leading-[1.12] tracking-[-0.025em] text-foreground">{s.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        id="services-heading"
        eyebrow="Services"
        title={<>What we <span className="text-glow">build.</span></>}
        lede="We design and build custom software end to end — and every project ends with the live product, the source code, the design files, and the docs in your hands. Each service below links to a real build."
        stage={{
          badge: "MVPS • SAAS • AI • TOOLS • ",
          ring: [
            { title: "MVPs", text: "Scope to launch" },
            { title: "SaaS", text: "Auth & billing" },
            { title: "AI", text: "RAG workflows" },
            { title: "Tools", text: "Ops & admin" },
            { title: "Design", text: "UX & interface" },
            { title: "Code", text: "Handed over" },
          ],
          center: <ServicesCard />,
          notes: {
            left: {
              icon: "wave",
              title: (
                <>
                  Designed and built
                  <br />
                  end to end.
                </>
              ),
              text: (
                <>
                  Architecture, UX,
                  <br />
                  engineering, deploy.
                </>
              ),
            },
            right: {
              icon: "stack",
              title: (
                <>
                  Real builds
                  <br />
                  behind each.
                </>
              ),
              text: (
                <>
                  Every service links
                  <br />
                  to a case study.
                </>
              ),
            },
          },
          corners: {
            left: (
              <>
                Live product, source code,
                <br />
                design files and docs.
              </>
            ),
            right: (
              <>
                Every project ends
                <br />
                in your hands.
              </>
            ),
          },
        }}
      />

      <section aria-label="Services" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 lg:pb-28 lg:pt-16">
          <ol>
            {services.map((service, i) => {
              const flip = i % 2 === 1;
              return (
                <li key={service.title} className="relative">
                  <Reveal>
                    <article
                      aria-labelledby={`service-${service.index}`}
                      className="card-glass relative grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14"
                    >
                      {/* copy */}
                      <div className={cn("lg:col-span-7", flip && "lg:order-2 lg:col-start-6")}>
                        <div className="flex items-center gap-3">
                          <span aria-hidden="true" className={cn("icon-tile h-11 w-11 rounded-xl", service.tile)}>
                            <service.icon className="h-5 w-5" strokeWidth={2} />
                          </span>
                          <span className="inline-flex rounded-full bg-background px-3 py-1 font-mono text-xs text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]">
                            {service.index}
                          </span>
                        </div>
                        <h2
                          id={`service-${service.index}`}
                          className="title-split mt-7 font-display text-[2.6rem] sm:text-6xl lg:text-[4.2rem]"
                        >
                          {service.title}
                        </h2>
                        <p className="mt-6 font-display text-2xl italic leading-[1.15] tracking-[-0.03em] text-foreground">
                          {service.outcome}
                        </p>
                        <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">{service.copy}</p>

                        <h3 className="mt-9 text-[13px] font-medium text-muted-foreground">What&rsquo;s included</h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {service.includes.map((item) => (
                            <li key={item} className="glass-panel rounded-full px-3.5 py-2 text-[13px] text-foreground/85">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* what you get (tilted note on lg) + related build */}
                      <div
                        className={cn(
                          "flex flex-col justify-between gap-8 lg:col-span-5",
                          flip && "lg:order-1 lg:col-start-1"
                        )}
                      >
                        <FloatingNote
                          rotate={flip ? -5 : 5}
                          float={flip ? "a" : "b"}
                          className={cn("lg:-mt-24 lg:w-[300px]", flip ? "lg:-ml-8" : "lg:ml-auto lg:-mr-8")}
                          icon={
                            <span aria-hidden="true" className="icon-tile ic-g h-[33px] w-[33px] rounded-full">
                              <Check className="h-4 w-4" strokeWidth={2.5} />
                            </span>
                          }
                          title="What you get"
                        >
                          <ul className="mt-4 space-y-3">
                            {service.youGet.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-[14px] leading-snug text-foreground">
                                <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </FloatingNote>

                        <div className={cn("lg:max-w-[300px]", !flip && "lg:ml-auto")}>
                          <CornerNote className="text-[13px]">{service.proof.label}</CornerNote>
                          <Link
                            href={service.proof.href}
                            className="group mt-3 inline-flex items-start gap-1.5 font-display text-[1.7rem] leading-[1.08] tracking-[-0.035em] underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground/40"
                          >
                            {service.proof.name}
                            <ArrowUpRight className="mt-1.5 h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>

                  {/* connector to the next panel's note (lg) */}
                  {i < services.length - 1 && (
                    <div aria-hidden="true" className="relative h-10 lg:h-36">
                      <Connector
                        width={640}
                        height={144}
                        d={flip ? "M2 0C2 84 638 60 638 144" : "M638 0C638 84 2 60 2 144"}
                        className={cn("top-0 hidden lg:block", flip ? "left-[17%]" : "right-[17%]")}
                      />
                      <Star
                        className={cn(
                          "animate-twinkle absolute top-1/2 hidden h-4 w-4 -translate-y-1/2 text-foreground lg:block",
                          flip ? "right-[12%]" : "left-[12%]"
                        )}
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          <div className="mt-24 lg:mt-32">
            <SectionHeading
              eyebrow="Every project, every service"
              title={<>What you <span className="text-glow">walk away with.</span></>}
              lede="Whichever service you start with, the project ends with these four things in your hands."
            />
            <DeliverablesGrid />
          </div>

          <div className="relative mt-24 lg:mt-32">
            <Star className="animate-twinkle absolute right-[6%] top-4 hidden h-6 w-6 text-foreground lg:block" />
            <SectionHeading
              align="center"
              eyebrow="Not listed?"
              title={<>If it runs in production, <span className="text-glow">we can probably build it.</span></>}
              lede="Mobile apps, healthcare systems, marketing sites — our work spans platforms. Describe your problem and we'll tell you honestly whether we're the right team."
              className="mb-0"
            />
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
