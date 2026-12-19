import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/site/Reveal";
import { FinalCta, RotatingBadge } from "@/components/site/FinalCta";
import { projects } from "@/lib/projects";
import { PageHero } from "@/components/site/PageHero";
import { PillLink } from "@/components/site/PillLink";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Connector, FloatingNote } from "@/components/site/HeroKit";
import { Star } from "@/components/site/Eyebrow";

export const metadata: Metadata = {
  title: "About",
  description:
    "RampLab is a small custom software studio — one team for architecture, UX, engineering, and deployment. Remote-first.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Software that ships beats software that's perfect",
    copy: "We scope to reach real users fast, then improve with evidence — not opinions argued in meeting rooms.",
  },
  {
    title: "You own everything",
    copy: "Clean, documented code in your repositories from day one. If you hire your own team later, they pick it up fast.",
  },
  {
    title: "Plain language, always",
    copy: "Technical decisions explained in business terms. You'll never need a translator to talk to your own build team.",
  },
  {
    title: "No borrowed credibility",
    copy: "We show our own work and say plainly what we don't know. If we're not the right team, we'll tell you.",
  },
];

const platforms = ["Web applications", "Desktop software", "iOS & Android", "AI systems", "Internal tools", "Marketing sites"];
const TILES = ["ic-g", "ic-p", "ic-o", "ic-b", "ic-k", "ic-t"];

/** Fan layout for the principle notes: tilt and drop grow toward the edges. */
const FAN = [
  { rotate: -7, drop: "lg:mt-16" },
  { rotate: -2.5, drop: "lg:mt-2" },
  { rotate: 2.5, drop: "lg:mt-2" },
  { rotate: 7, drop: "lg:mt-16" },
];

/** Hero centre: the studio mark in a large glass circle, where the hero's portrait sits. */
function StudioMark() {
  return (
    <div className="relative grid h-[270px] w-[270px] -translate-y-[170px] place-items-center rounded-full bg-[linear-gradient(150deg,#fdfdfc,#f1efea_55%,#e6e4df)] shadow-[inset_0_0_0_1px_#fff,inset_0_-24px_40px_rgba(0,0,0,0.05),0_40px_70px_-30px_rgba(40,35,25,0.4)]">
      <div aria-hidden="true" className="absolute inset-4 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/ramp-lab-logo.png" alt="RampLab" width={130} height={130} className="relative -mt-6 h-[130px] w-[130px] object-contain" />
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        id="about-heading"
        eyebrow="About"
        title={<>A small team that takes <span className="text-glow">software personally.</span></>}
        lede="RampLab is a custom software studio — designers and engineers working as one team from idea to production. Remote-first, founder-friendly, and allergic to bloated process."
        stage={{
          badge: "ONE TEAM • REMOTE-FIRST • ",
          ring: [
            { title: "Web", text: "Web applications" },
            { title: "Desktop", text: "Desktop software" },
            { title: "Mobile", text: "iOS & Android" },
            { title: "AI", text: "AI systems" },
            { title: "Tools", text: "Internal tools" },
            { title: "Sites", text: "Marketing" },
          ],
          center: <StudioMark />,
          notes: {
            left: {
              title: (
                <>
                  Designers and
                  <br />
                  engineers, one team.
                </>
              ),
              text: (
                <>
                  From idea
                  <br />
                  to production.
                </>
              ),
            },
            right: {
              icon: "stack",
              title: (
                <>
                  Remote-first,
                  <br />
                  founder-friendly.
                </>
              ),
              text: (
                <>
                  Allergic to
                  <br />
                  bloated process.
                </>
              ),
            },
          },
          corners: {
            left: (
              <>
                {projects.length} builds. One standard:
                <br />
                production-ready.
              </>
            ),
            right: (
              <>
                Plain language,
                <br />
                always.
              </>
            ),
          },
        }}
      >
        <div className="mt-9 flex flex-wrap justify-center gap-2.5">
          {platforms.map((platform, i) => (
            <p
              key={platform}
              className="inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm text-foreground shadow-[inset_0_0_0_1px_var(--border),0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${TILES[i % 6]}`} />
              {platform}
            </p>
          ))}
        </div>
        <p className="mt-4 text-center text-[13px] text-muted-foreground">
          Platforms above reflect shipped RampLab work —{" "}
          <Link href="/work" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground/40">
            see the builds
          </Link>
          .
        </p>
      </PageHero>

      <section aria-label="How we work" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 lg:pb-28 lg:pt-20">
          <SectionHeading
            align="center"
            eyebrow="Principles"
            title={
              <>
                How we <span className="text-glow">work.</span>
              </>
            }
          />

          <div className="relative">
            <Connector
              width={1000}
              height={150}
              d="M40 150C220 10 780 10 960 150"
              className="left-1/2 top-[-34px] hidden -translate-x-1/2 lg:block"
            />
            <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {principles.map((principle, i) => (
                <FloatingNote
                  key={principle.title}
                  as="li"
                  rotate={FAN[i].rotate}
                  float={i % 2 ? "b" : "a"}
                  delay={i * 120}
                  className={`h-full ${FAN[i].drop}`}
                  cardClassName="flex h-full flex-col p-7"
                >
                  <span className={`icon-tile h-9 w-9 rounded-xl font-mono text-[12px] font-medium text-white ${TILES[i]}`}>0{i + 1}</span>
                  <h3 className="mt-6 font-display text-[1.65rem] leading-[1.02] tracking-[-0.035em] text-foreground">{principle.title}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{principle.copy}</p>
                </FloatingNote>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-builds" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 lg:pb-28">
          <Reveal>
            <div className="card-glass relative overflow-hidden px-7 py-14 text-center sm:px-14 sm:py-20">
              <div
                aria-hidden="true"
                className="bg-dotgrid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)]"
              />
              <RotatingBadge id="about-badge" className="absolute right-8 top-8 hidden h-[84px] w-[84px] lg:block" />
              <Star className="animate-twinkle absolute left-10 top-12 hidden h-5 w-5 text-foreground lg:block" />
              <h2 id="about-builds" className="title-split relative mx-auto max-w-5xl font-display text-[2.6rem] [text-wrap:balance] sm:text-6xl lg:text-[4rem]">
                {projects.length} builds. <span className="text-glow">One standard: production‑ready.</span>
              </h2>
              <p className="relative mx-auto mt-6 max-w-2xl leading-relaxed text-muted-foreground">
                From GST-compliant desktop billing to ML-driven audit analytics —
                every project in our portfolio was architected, designed, and
                engineered by this studio.
              </p>
              <div className="relative mt-9">
                <PillLink href="/work">Browse the work</PillLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
