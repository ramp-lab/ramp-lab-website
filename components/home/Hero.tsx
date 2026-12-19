import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { projects } from "@/lib/projects";
import { INTRO_CALL_URL } from "@/lib/site";

/** Home hero: the Orbit hero with RampLab's copy. The site navbar sits on top, so the built-in nav is off. */
export function Hero() {
  return (
    <OrbitHero
      showNav={false}
      navClearance={96}
      titleLine1="We design and build"
      titleLine2="software you own."
      subtitle={
        "A design and engineering studio for founders and growing businesses —\nfrom first sketch to a live product, with the code, designs and docs handed to you."
      }
      primaryCta="Start a project"
      primaryHref={INTRO_CALL_URL}
      secondaryCta="View our work"
      secondaryHref="/work"
      secondaryIcon="arrow"
      ringCards={[
        { title: "MVPs", text: "Idea to launch, fast." },
        { title: "SaaS", text: "Built to scale." },
        { title: "AI apps", text: "Models in production." },
        { title: "Mobile", text: "iOS & Android." },
        { title: "Tools", text: "Ops, automated." },
        { title: "Code", text: "Yours to keep." },
      ]}
      leftCard={{ title: "From first sketch\nto live product.", text: "One team for design,\nbuild and launch." }}
      rightCard={{ title: "Code, designs,\ndocs — yours.", text: "Full handover,\nnothing locked in." }}
      badgeText="DESIGN • BUILD • HAND OVER • "
      cornerNote={`${projects.length} products shipped across\nAI, SaaS, web and mobile.`}
      cornerTagline={"Clear scope.\nClean handover."}
    />
  );
}
