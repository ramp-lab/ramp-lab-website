import { Marquee } from "@/components/ui/marquee";
import { Star } from "@/components/site/Eyebrow";
import { projects } from "@/lib/projects";

/** Every technology used across the real builds in lib/projects.ts — no borrowed logos. */
const stack = Array.from(new Set(projects.flatMap((p) => p.stack)));

export function TechMarquee() {
  return (
    <section aria-label="Technologies we ship with" className="relative overflow-hidden border-y border-border py-10">
      <div className="mb-7 flex items-center justify-center gap-4 text-[15px] tracking-[-0.01em] text-muted-foreground">
        <span aria-hidden="true" className="h-0.5 w-7 rounded-full bg-[#d9d7d2]" />
        <p>
          The stack behind our <span className="font-display text-[1.15em] italic text-foreground">shipped builds</span>
        </p>
        <span aria-hidden="true" className="h-0.5 w-7 rounded-full bg-[#d9d7d2]" />
      </div>
      <Star className="animate-twinkle absolute left-[6%] top-8 hidden h-4 w-4 text-foreground lg:block" />
      <Star className="animate-twinkle absolute right-[6%] top-9 hidden h-5 w-5 text-foreground [animation-delay:1.1s] lg:block" />
      <div className="relative">
        <Marquee pauseOnHover className="[--duration:40s] [--gap:0.75rem]">
          {stack.map((tech, i) => (
            <span
              key={tech}
              className={`glass-panel inline-flex items-center gap-2 rounded-full! px-4 py-2 text-sm font-medium tracking-[-0.01em] text-foreground/80 ${i % 2 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]"}`}
            >
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${["ic-g", "ic-p", "ic-o", "ic-b", "ic-k", "ic-t"][i % 6]}`} />
              {tech}
            </span>
          ))}
        </Marquee>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background" />
      </div>
    </section>
  );
}
