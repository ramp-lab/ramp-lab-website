import { MessagesSquare, Users, Zap } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Star } from "@/components/site/Eyebrow";
import { RotatingBadge } from "@/components/site/FinalCta";
import { CornerNote, FloatingNote } from "@/components/site/HeroKit";
import { cn } from "@/lib/utils";

const reasons = [
  {
    title: "One team, start to finish",
    icon: Users,
    copy: "Product thinking, design, engineering, and deployment under one roof. Nothing gets lost between a designer, a contractor, and a dev shop — and when something breaks, there's exactly one team responsible.",
  },
  {
    title: "Direct communication",
    icon: MessagesSquare,
    copy: "You work directly with the people designing and building your product. No account managers relaying messages.",
  },
  {
    title: "Fast iteration",
    icon: Zap,
    copy: "We ship working software early, put it in front of users, and improve continuously — instead of disappearing for months.",
  },
];

const tiles = ["ic-k", "ic-t", "ic-g"];
/** A loose fan, like the hero's side cards: outer notes tilt out and sit lower, the middle one rises. */
const fan = [
  { rotate: -6, float: "a", place: "lg:mt-16 lg:-mr-4" },
  { rotate: 3, float: "b", place: "lg:z-10 lg:-mt-2" },
  { rotate: 7, float: "a", place: "lg:mt-20 lg:-ml-4" },
] as const;

export function WhyRampLab() {
  return (
    <section aria-labelledby="why-heading" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <RotatingBadge id="why-badge" className="absolute right-[7%] top-28 hidden h-[90px] w-[90px] lg:block" />
      <Star className="animate-twinkle absolute left-[9%] top-56 hidden h-5 w-5 text-foreground lg:block" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          align="center"
          eyebrow="Why RampLab"
          title={
            <span id="why-heading">
              A team you&rsquo;d <span className="text-glow">trust with the build.</span>
            </span>
          }
          lede="Hiring software help is a trust decision. Here's concretely what changes when you build with us instead of a generic agency."
        />
        <ol className="grid gap-5 md:grid-cols-3 lg:items-start lg:gap-0 lg:px-6">
          {reasons.map((reason, i) => (
            <FloatingNote
              key={reason.title}
              as="li"
              rotate={fan[i].rotate}
              float={fan[i].float}
              delay={i * 140}
              className={cn("relative", fan[i].place)}
              cardClassName="p-7 sm:p-8"
              icon={
                <span className={cn("icon-tile h-[38px] w-[38px] rounded-full!", tiles[i])}>
                  <reason.icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </span>
              }
            >
              <h3 className="font-display text-[1.75rem] leading-[1.02] tracking-[-0.04em]">{reason.title}</h3>
              <p className="mt-3 text-[14.5px] leading-[1.5] tracking-[-0.01em] text-[#8c8b88]">{reason.copy}</p>
            </FloatingNote>
          ))}
        </ol>

        <div className="mt-16 hidden items-end justify-between lg:flex">
          <CornerNote>
            No account managers
            <br />
            relaying messages.
          </CornerNote>
          <div>
            <Star className="animate-twinkle mb-4 ml-12 h-6 w-[22px] text-foreground" />
            <CornerNote variant="inline">
              Exactly one team
              <br />
              responsible.
            </CornerNote>
          </div>
        </div>
      </div>
    </section>
  );
}
