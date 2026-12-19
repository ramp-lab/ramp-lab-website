import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "./Reveal";
import { Eyebrow, Star } from "./Eyebrow";
import { RotatingBadge } from "./FinalCta";
import { Connector, CornerNote, FloatingNote, StackIcon, WaveIcon } from "./HeroKit";
import { OrbitRing, type RingCard } from "./OrbitRing";

export interface HeroNote {
  title: ReactNode;
  text: ReactNode;
  /** "wave" (left card in the hero), "stack" (right card) or a custom icon. */
  icon?: "wave" | "stack" | ReactNode;
}

export interface PageHeroStage {
  /** Six short cards for the ring (title ~6 chars, text ~14 chars). */
  ring: RingCard[];
  /** What the ring orbits, in ring-stage pixels (stage is 1000px wide; keep it under ~520px wide). */
  center: ReactNode;
  /** Tilted notes on either side, joined to the ring by connector lines (large screens). */
  notes?: { left?: HeroNote; right?: HeroNote };
  /** Corner annotations under the notes (large screens). */
  corners?: { left?: ReactNode; right?: ReactNode };
  /** Rotating badge text (~30 characters). */
  badge?: string;
}

const noteIcon = (icon: HeroNote["icon"]) =>
  icon === "stack" ? <StackIcon /> : icon === "wave" || icon === undefined ? <WaveIcon /> : icon;

/**
 * Shared header for inner pages — a smaller version of the home hero: pill eyebrow, two-line editorial
 * headline (the .text-glow phrase drops to an italic second line), lede, and optionally the hero's stage:
 * the ring of glass cards orbiting page-specific content, tilted notes with connector lines, a rotating
 * badge and corner notes.
 */
export function PageHero({
  id,
  eyebrow,
  title,
  lede,
  back,
  children,
  stage,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  back?: { href: string; label: string };
  children?: ReactNode;
  stage?: PageHeroStage;
}) {
  return (
    <section aria-labelledby={id} className="relative overflow-hidden">
      <Star className="animate-twinkle absolute left-[7%] top-40 hidden h-5 w-5 text-foreground lg:block" />
      {stage?.badge ? (
        <RotatingBadge id={`${id}-badge`} text={stage.badge} className="absolute right-[7%] top-36 hidden h-[90px] w-[90px] lg:block" />
      ) : (
        <>
          <Star className="animate-twinkle absolute right-[9%] top-64 hidden h-7 w-7 text-foreground [animation-delay:1.2s] lg:block" />
          <span aria-hidden="true" className="absolute right-[9%] top-[19.5rem] hidden h-0.5 w-7 rounded-full bg-[#d9d7d2] lg:block" />
        </>
      )}

      <div className={`relative mx-auto max-w-6xl px-5 pt-36 text-center sm:px-8 sm:pt-40 ${stage ? "pb-6" : "pb-16 lg:pb-20"}`}>
        <Reveal>
          {back && (
            <Link
              href={back.href}
              className="group mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              {back.label}
            </Link>
          )}
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1
            id={id}
            className="title-split mx-auto mt-7 max-w-5xl font-display text-[2.9rem] sm:text-7xl lg:text-[6rem]"
          >
            {title}
          </h1>
          {lede && (
            <p className="mx-auto mt-7 max-w-2xl text-[17px] leading-relaxed tracking-[-0.01em] text-muted-foreground">{lede}</p>
          )}
          {children}
        </Reveal>
      </div>

      {stage && (
        <div className="relative mx-auto max-w-[1320px] px-5 pb-10 sm:px-8 lg:pb-16">
          {/* The ring only fills the middle ~60% of its stage, so on phones it is drawn wider than the column and the
              empty sides are cropped by the section's overflow-hidden. */}
          <OrbitRing
            cards={stage.ring}
            center={stage.center}
            maxWidth={860}
            className="-mt-6 -ml-[30%]! w-[160%]! sm:-mt-2 sm:ml-auto! sm:w-full!"
          />

          {stage.notes?.left && (
            <div className="absolute left-[4%] top-[2%] hidden w-[205px] lg:block">
              <FloatingNote rotate={-6} float="a" delay={250} icon={noteIcon(stage.notes.left.icon)} title={stage.notes.left.title} text={stage.notes.left.text} />
              <Connector width={230} height={170} d="M2 0C2 74 45 152 228 166" className="left-1/2 top-[calc(100%-6px)]" />
            </div>
          )}
          {stage.notes?.right && (
            <div className="absolute right-[4%] top-[20%] hidden w-[192px] lg:block">
              <FloatingNote rotate={8} float="b" delay={400} icon={noteIcon(stage.notes.right.icon)} title={stage.notes.right.title} text={stage.notes.right.text} />
              <Connector width={220} height={118} d="M218 0C216 56 178 98 2 114" className="right-1/2 top-[calc(100%-6px)]" />
            </div>
          )}
          {stage.corners?.left && (
            <CornerNote className="absolute bottom-16 left-[5%] hidden max-w-[230px] text-left lg:flex">{stage.corners.left}</CornerNote>
          )}
          {stage.corners?.right && (
            <div className="absolute bottom-16 right-[5%] hidden lg:block">
              <Star className="animate-twinkle mb-4 ml-12 h-6 w-[22px] text-foreground" />
              <CornerNote variant="inline" className="max-w-[230px] text-left">
                {stage.corners.right}
              </CornerNote>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
