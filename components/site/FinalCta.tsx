import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { Eyebrow, Star } from "./Eyebrow";
import { PillLink } from "./PillLink";
import { Connector, CornerNote, FloatingNote, StackIcon, WaveIcon } from "./HeroKit";
import { cn } from "@/lib/utils";
import { INTRO_CALL_URL } from "@/lib/site";

interface FinalCtaProps {
  /** Wrap the accent phrase in <span className="text-glow"> to put it on an italic second line. */
  headline?: ReactNode;
  copy?: string;
}

/**
 * Closing conversion block used on every page, composed like the home hero: two-line editorial headline
 * and pill CTAs, flanked by tilted notes whose connector lines lead to the buttons, a rotating badge,
 * twinkling stars and corner notes.
 */
export function FinalCta({
  headline = (
    <>
      Tell us what <span className="text-glow">you&apos;re building.</span>
    </>
  ),
  copy = "You don't need a perfectly defined specification. Tell us what you're trying to accomplish — we'll help turn the idea into a practical product plan.",
}: FinalCtaProps) {
  return (
    <section aria-labelledby="final-cta-heading" className="relative overflow-hidden border-t border-border">
      <div
        aria-hidden="true"
        className="bg-dotgrid absolute inset-0 [mask-image:radial-gradient(ellipse_55%_60%_at_50%_45%,white,transparent_75%)]"
      />
      <div className="relative mx-auto max-w-[1320px] px-5 py-28 sm:px-8 lg:py-40">
        <RotatingBadge id="final-cta-badge" className="absolute right-[6%] top-16 hidden h-[90px] w-[90px] lg:block" />
        <Star className="animate-twinkle absolute left-[9%] top-24 hidden h-5 w-5 text-foreground lg:block" />

        <div className="absolute left-[4%] top-[30%] hidden w-[205px] xl:block">
          <FloatingNote
            rotate={-6}
            float="a"
            icon={<WaveIcon />}
            title={
              <>
                A short call
                <br />
                or a plain email.
              </>
            }
            text={
              <>
                No spec needed —
                <br />
                just the idea.
              </>
            }
          />
          <Connector width={230} height={120} d="M2 0C2 60 50 110 228 116" className="left-1/2 top-[calc(100%-6px)]" />
        </div>
        <div className="absolute right-[4%] top-[38%] hidden w-[192px] xl:block">
          <FloatingNote
            rotate={8}
            float="b"
            delay={150}
            icon={<StackIcon />}
            title={
              <>
                We reply within
                <br />
                24–48 hours.
              </>
            }
            text={
              <>
                With first questions
                <br />
                or a call invite.
              </>
            }
          />
          <Connector width={220} height={90} d="M218 0C216 46 178 80 2 88" className="right-1/2 top-[calc(100%-6px)]" />
        </div>

        <Reveal className="relative mx-auto max-w-3xl text-center">
          <Eyebrow>Start a project</Eyebrow>
          <h2 id="final-cta-heading" className="title-split mx-auto mt-6 font-display text-[2.8rem] sm:text-7xl lg:text-[5.6rem]">
            {headline}
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-[17px] leading-relaxed tracking-[-0.01em] text-muted-foreground">{copy}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <PillLink href={INTRO_CALL_URL} external>
              Start a project
            </PillLink>
            <PillLink href="mailto:musharaf@ramplab.me" variant="secondary">
              musharaf@ramplab.me
            </PillLink>
          </div>
        </Reveal>

        <CornerNote className="absolute bottom-14 left-[5%] hidden text-left lg:flex">
          Remote-first.
          <br />
          Founder-friendly.
        </CornerNote>
        <div className="absolute bottom-14 right-[5%] hidden lg:block">
          <Star className="animate-twinkle mb-4 ml-12 h-6 w-[22px] text-foreground" />
          <CornerNote variant="inline" className="text-left">
            Clear scope.
            <br />
            Clean handover.
          </CornerNote>
        </div>
      </div>
    </section>
  );
}

/** Circular text badge that slowly spins around a star, as on the hero. */
export function RotatingBadge({
  text = "DESIGN • BUILD • HAND OVER • ",
  id = "badge-circle",
  className,
}: {
  text?: string;
  /** Unique id for the text path when several badges share a page. */
  id?: string;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={cn("relative", className)}>
      <svg viewBox="0 0 90 90" className="h-full w-full animate-[spin_22s_linear_infinite]">
        <defs>
          <path id={id} d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" />
        </defs>
        <text className="fill-foreground text-[8.6px] font-semibold tracking-[0.2em]">
          <textPath href={`#${id}`} startOffset="0" textLength="222">
            {text}
          </textPath>
        </text>
      </svg>
      <Star className="animate-twinkle absolute left-1/2 top-1/2 -ml-[14.5px] -mt-[14.5px] h-[29px] w-[29px] text-foreground" />
    </div>
  );
}
