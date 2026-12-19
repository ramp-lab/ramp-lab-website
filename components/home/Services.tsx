import Link from "next/link";
import { ArrowUpRight, Check, LayoutDashboard, Rocket, Sparkles, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Star } from "@/components/site/Eyebrow";
import { RotatingBadge } from "@/components/site/FinalCta";
import { FloatingNote } from "@/components/site/HeroKit";
import { cn } from "@/lib/utils";

const tiles = ["ic-g", "ic-p", "ic-o", "ic-b"];

const services = [
  {
    index: "01",
    title: "MVP Development",
    icon: Rocket,
    who: "For founders with an idea",
    examples: "Customer-facing apps, marketplaces, booking tools, first versions of a startup.",
    proof: { name: "Resume ATS Checker", href: "/work/ats-checker" },
    outcome:
      "Turn an idea into a working product that reaches real users — scoped to prove the concept, not to impress a demo room.",
    points: ["Product scoping & architecture", "UX & interface design", "Full build & deployment"],
  },
  {
    index: "02",
    title: "SaaS & Web Applications",
    icon: LayoutDashboard,
    who: "For businesses selling software",
    examples: "Subscription products, customer portals, dashboards, learning platforms.",
    proof: { name: "ProIQ Academy LMS", href: "/work/proiq-academy" },
    outcome:
      "Production-ready applications, dashboards, and platforms your team can run a business on — with auth, payments, and data modelled properly.",
    points: ["Dashboards & platforms", "Auth, billing & roles", "APIs & integrations"],
  },
  {
    index: "03",
    title: "AI Products",
    icon: Sparkles,
    who: "For teams adopting AI",
    examples: "Document analysis, AI assistants over your data, scoring and review workflows.",
    proof: { name: "Legal Intelligence & Audit Analytics", href: "/work/legal-intelligence" },
    outcome:
      "Turn AI capabilities into software people actually use — grounded workflows and agents wired into your data, not chatbot demos.",
    points: ["RAG systems & AI workflows", "Agents & automation", "Analysis & scoring pipelines"],
  },
  {
    index: "04",
    title: "Internal Tools",
    icon: Workflow,
    who: "For teams outgrowing spreadsheets",
    examples: "Billing and inventory systems, admin panels, reporting, desktop apps that work offline.",
    proof: { name: "Inventory & Invoice Management", href: "/work/inventory-invoicing" },
    outcome:
      "Replace spreadsheets and manual processes with software designed around how your business actually operates.",
    points: ["Workflow automation", "Admin & ops tooling", "Data & reporting systems"],
  },
];

const tilt = [-1.6, 1.4, 1.2, -1.5];

export function Services() {
  return (
    <section aria-labelledby="services-heading" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <Star className="animate-twinkle absolute right-[8%] top-36 hidden h-6 w-6 text-foreground lg:block" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          align="center"
          eyebrow="What we build"
          title={
            <span id="services-heading">
              One team. <span className="text-glow">Four kinds of product.</span>
            </span>
          }
          lede="Whatever you need built, it's designed, engineered, and launched by the same team. Here's what that usually looks like."
        />
        <div className="relative grid gap-5 md:grid-cols-2 lg:gap-x-10 lg:gap-y-12">
          {/* The hero's rotating badge, pinned where the four cards meet. */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-background p-2.5 shadow-[0_0_0_1px_var(--border)] lg:block"
          >
            <RotatingBadge id="services-badge" text="MVP • SAAS • AI • TOOLS • " className="h-[84px] w-[84px]" />
          </div>
          {services.map((service, i) => (
            <FloatingNote
              key={service.title}
              as="article"
              rotate={tilt[i]}
              float={i % 3 === 0 ? "a" : "b"}
              delay={(i % 2) * 120}
              className="h-full [&>.note-card]:h-full"
              cardClassName="flex flex-col p-7 sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <span className={cn("icon-tile h-11 w-11 rounded-full!", tiles[i % tiles.length])}>
                  <service.icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-[13px] text-muted-foreground">{service.index}</span>
              </div>
              <p className="mt-7 text-[13.5px] font-medium tracking-[-0.01em] text-[#8c8b88]">{service.who}</p>
              <h3 className="mt-2 font-display text-[2rem] leading-[1] tracking-[-0.045em] sm:text-[2.4rem]">{service.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{service.outcome}</p>
              <p className="mt-6 rounded-2xl bg-background shadow-[inset_0_0_0_1px_var(--border)] px-4 py-3.5 text-sm leading-relaxed text-foreground/85">
                <span className="font-medium text-foreground">For example: </span>
                {service.examples}
              </p>
              <ul className="mt-6 flex flex-1 flex-wrap content-start gap-2">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1.5 text-[13px] text-foreground/80 shadow-[inset_0_0_0_1px_var(--border)]"
                  >
                    <Check aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-accent" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={service.proof.href}
                className="group mt-7 inline-flex items-center gap-1.5 border-t border-border pt-5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>
                  See a real build:{" "}
                  <span className="text-foreground underline decoration-border underline-offset-4 group-hover:decoration-foreground/40">{service.proof.name}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </FloatingNote>
          ))}
        </div>
      </div>
    </section>
  );
}
