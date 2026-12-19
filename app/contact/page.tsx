import { CalendarClock, Mail } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { PillLink } from "@/components/site/PillLink";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Connector, FloatingNote } from "@/components/site/HeroKit";
import { Eyebrow } from "@/components/site/Eyebrow";
import { CONTACT_EMAIL, INTRO_CALL_URL } from "@/lib/site";

const CALL_LINK = INTRO_CALL_URL;

const nextSteps = [
  ["01", "We reply within 24–48 hours", "With first questions or a call invite."],
  ["02", "A working session", "We dig into goals, users, and constraints."],
  ["03", "A practical product plan", "Honest scope, approach, and timeline."],
] as const;

/** Hero centre: both ways to reach us, orbited by the ring. */
function ContactCard() {
  return (
    <div className="card-glass w-[440px] -translate-y-[232px] rounded-[28px] p-4 text-left shadow-[0_30px_60px_-30px_rgba(40,35,25,0.35)]">
      <a
        href={CALL_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 rounded-2xl bg-background/80 p-3 shadow-[inset_0_0_0_1px_var(--border)] transition-shadow hover:shadow-[inset_0_0_0_1px_#cfcdc8]"
      >
        <span aria-hidden="true" className="icon-tile ic-g h-11 w-11 shrink-0 rounded-xl">
          <CalendarClock className="h-5 w-5" />
        </span>
        <span>
          <span className="block font-display text-[22px] leading-none tracking-[-0.035em]">Book a discovery call</span>
          <span className="mt-1.5 block text-[13px] text-muted-foreground">A free 30-minute conversation.</span>
        </span>
      </a>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="mt-2 flex items-center gap-4 rounded-2xl bg-background/80 p-3 shadow-[inset_0_0_0_1px_var(--border)] transition-shadow hover:shadow-[inset_0_0_0_1px_#cfcdc8]"
      >
        <span aria-hidden="true" className="icon-tile ic-p h-11 w-11 shrink-0 rounded-xl">
          <Mail className="h-5 w-5" />
        </span>
        <span>
          <span className="block font-display text-[22px] leading-none tracking-[-0.035em]">Send a plain email</span>
          <span className="mt-1.5 block text-[13px] text-muted-foreground">{CONTACT_EMAIL}</span>
        </span>
      </a>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        id="contact-heading"
        back={{ href: "/", label: "Home" }}
        eyebrow="Start a project"
        title={<>Tell us what <span className="text-glow">you&rsquo;re building.</span></>}
        lede="You don't need a perfectly defined specification. Pick whichever is easier — a short call, or a plain email — and we'll take it from there."
        stage={{
          badge: "SHORT CALL • PLAIN EMAIL • ",
          ring: [
            { title: "Call", text: "Free 30 minutes" },
            { title: "Email", text: "In your own time" },
            { title: "Reply", text: "Within 24–48 hours" },
            { title: "Session", text: "Goals + users" },
            { title: "Plan", text: "Honest scope" },
            { title: "Decks", text: "Not needed" },
          ],
          center: <ContactCard />,
          notes: {
            left: {
              title: (
                <>
                  A short call
                  <br />
                  or a plain email.
                </>
              ),
              text: (
                <>
                  Pick whichever
                  <br />
                  is easier.
                </>
              ),
            },
            right: {
              icon: "stack",
              title: (
                <>
                  We reply within
                  <br />
                  24–48 hours.
                </>
              ),
              text: (
                <>
                  With first questions
                  <br />
                  or a call invite.
                </>
              ),
            },
          },
          corners: {
            left: (
              <>
                No perfectly defined
                <br />
                specification needed.
              </>
            ),
            right: (
              <>
                Honest scope, approach,
                <br />
                and timeline.
              </>
            ),
          },
        }}
      />

      <section aria-label="Ways to get in touch" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 lg:pb-28 lg:pt-16">
          {/* Hub the two option notes hang from, as the hero's cards hang from the ring */}
          <div className="relative mb-10 flex justify-center lg:mb-0 lg:h-[150px]">
            <Reveal>
              <Eyebrow>Pick whichever is easier</Eyebrow>
            </Reveal>
            <Connector
              width={300}
              height={118}
              d="M298 0C298 64 250 104 2 116"
              className="right-1/2 top-[34px] hidden lg:block"
            />
            <Connector
              width={300}
              height={118}
              d="M2 0C2 64 50 104 298 116"
              className="left-1/2 top-[34px] hidden lg:block"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-14">
            {/* Discovery call */}
            <FloatingNote as="article" rotate={-3} float="a" className="h-full" cardClassName="flex h-full flex-col p-8 sm:p-10">
              <span aria-hidden="true" className="icon-tile ic-g h-11 w-11 rounded-xl">
                <CalendarClock className="h-[18px] w-[18px]" />
              </span>
              <p className="mt-6 text-[13px] font-medium text-muted-foreground">Option 1 — fastest</p>
              <h2 className="mt-2 font-display text-4xl leading-[0.98] tracking-[-0.05em] sm:text-[3.2rem]">Book a discovery call</h2>
              <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">
                A free 30-minute conversation. Walk us through the idea, we&rsquo;ll
                ask sharp questions, and you&rsquo;ll leave with an honest take on
                scope, approach, and whether we&rsquo;re the right team. No pitch
                decks needed.
              </p>
              <PillLink href={CALL_LINK} external className="mt-8 self-start">
                Book a free intro call
              </PillLink>
            </FloatingNote>

            {/* Plain email */}
            <FloatingNote as="article" rotate={3} float="b" delay={150} className="h-full" cardClassName="flex h-full flex-col p-8 sm:p-10">
              <span aria-hidden="true" className="icon-tile ic-p h-11 w-11 rounded-xl">
                <Mail className="h-[18px] w-[18px]" />
              </span>
              <p className="mt-6 text-[13px] font-medium text-muted-foreground">Option 2 — in your own time</p>
              <h2 className="mt-2 font-display text-4xl leading-[0.98] tracking-[-0.05em] sm:text-[3.2rem]">Send a plain email</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">Write to us directly. A few lines on each of these is plenty:</p>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {[
                  "What you're building and who it's for",
                  "What you need help with",
                  "Rough budget and timeline, if you know them",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/70" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-6 w-fit text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground/40 sm:text-lg"
              >
                {CONTACT_EMAIL}
              </a>
              <PillLink href={`mailto:${CONTACT_EMAIL}`} variant="secondary" className="mt-8 w-full sm:w-auto sm:self-start">
                Compose email
              </PillLink>
            </FloatingNote>
          </div>
        </div>
      </section>

      <section aria-labelledby="next-heading" className="relative overflow-hidden border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <SectionHeading
            align="center"
            eyebrow="After you reach out"
            title={
              <span id="next-heading">
                What happens <span className="text-glow">next.</span>
              </span>
            }
          />
          <ol className="grid gap-5 sm:grid-cols-3 lg:gap-20">
            {nextSteps.map(([index, title, copy], i) => (
              <li key={index} className="relative">
                <FloatingNote
                  rotate={[-4, 2.5, -2.5][i]}
                  float={i % 2 ? "b" : "a"}
                  delay={i * 140}
                  className={i === 1 ? "lg:mt-10" : ""}
                  icon={
                    <span className="inline-flex rounded-full bg-background px-2.5 py-0.5 font-mono text-xs text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]">
                      {index}
                    </span>
                  }
                  title={title}
                  text={copy}
                />
                {i < nextSteps.length - 1 && (
                  <Connector
                    width={80}
                    height={60}
                    d={i === 0 ? "M0 20C30 18 50 58 80 58" : "M0 58C30 58 50 20 80 20"}
                    className="left-full top-[38%] hidden lg:block"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
