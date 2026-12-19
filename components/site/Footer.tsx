import Link from "next/link";
import { RampLabLogo } from "@/components/logo";
import { INTRO_CALL_URL } from "@/lib/site";

const studioLinks = [
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "Process", href: "/process" },
  { name: "About", href: "/about" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" aria-label="RampLab home" className="inline-block">
              <RampLabLogo size="md" />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">
              A custom software studio. We design and build MVPs, SaaS products,
              AI applications, and custom software for founders and growing businesses.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-background px-3.5 py-1.5 text-[13px] font-medium text-foreground/80 shadow-[inset_0_0_0_1px_var(--border)]">
              <span aria-hidden="true" className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#acdf40] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8cc22a]" />
              </span>
              Currently accepting new projects
            </p>
          </div>

          <nav aria-label="Studio" className="md:col-span-3">
            <h2 className="text-[13px] font-medium text-muted-foreground">
              Studio
            </h2>
            <ul className="mt-5 space-y-3">
              {studioLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-foreground/80 hover:text-foreground">
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={INTRO_CALL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-foreground/80 hover:text-foreground"
                >
                  Start a project
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-[13px] font-medium text-muted-foreground">
              Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:musharaf@ramplab.me"
                  className="text-foreground/80 underline decoration-border underline-offset-4 hover:decoration-foreground/40 hover:text-foreground"
                >
                  musharaf@ramplab.me
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/ramp-lab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 underline decoration-border underline-offset-4 hover:decoration-foreground/40 hover:text-foreground"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={INTRO_CALL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 underline decoration-border underline-offset-4 hover:decoration-foreground/40 hover:text-foreground"
                >
                  Book an intro call
                </a>
              </li>
            </ul>
            <p className="mt-5 text-[13px] text-muted-foreground">Remote-first</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RampLab. All rights reserved.</p>
          <p className="font-display text-base italic tracking-[-0.02em] text-foreground/70">Clear scope. Clean handover.</p>
        </div>
      </div>
    </footer>
  );
}
