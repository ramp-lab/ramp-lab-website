"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { RampLabLogo } from "@/components/logo";
import { cn } from "@/lib/utils";
import { INTRO_CALL_URL } from "@/lib/site";

const links = [
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "Process", href: "/process" },
  { name: "About", href: "/about" },
];

/** Logo left, centred paper pill menu (active link is a raised white chip), black CTA pill right — as on the Orbit hero. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
        scrolled || open
          ? "bg-background/80 shadow-[0_1px_0_var(--border)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-[84px]"
      >
        <Link href="/" aria-label="RampLab home" className="shrink-0">
          <RampLabLogo size="sm" />
        </Link>

        <ul className="absolute left-1/2 hidden h-[38px] -translate-x-1/2 items-center rounded-full bg-background px-1 shadow-[inset_0_0_0_1px_var(--border),0_1px_2px_rgba(0,0,0,0.03)] md:flex">
          {links.map((link) => {
            const active =
              pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "grid h-[30px] place-items-center rounded-full px-4 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-200",
                    active
                      ? "bg-white text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_10px_-4px_rgba(0,0,0,0.08)]"
                      : "text-foreground/80 hover:bg-secondary hover:text-foreground"
                  )}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>

        <a
          href={INTRO_CALL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group hidden h-[38px] items-center gap-[7px] rounded-full bg-[#151515] px-5 text-[13.5px] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-black md:inline-flex"
        >
          Start a project
          <ArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-full bg-background text-foreground shadow-[inset_0_0_0_1px_var(--border)] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background md:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-5 pb-6 pt-2 sm:px-8">
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.name} className="border-b border-border last:border-0">
                  <Link
                    href={link.href}
                    aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                    className="flex items-center justify-between py-4 font-display text-3xl tracking-[-0.04em] text-foreground"
                  >
                    {link.name}
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={INTRO_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#141414] text-[15px] font-medium text-white"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
