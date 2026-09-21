import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { flagshipProjects } from "@/content";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SplitBentoCard } from "@/components/work/split-bento-card";

export function WorkTeaser(): React.JSX.Element {
  return (
    <section
      id="work-teaser"
      aria-labelledby="work-teaser-title"
      className="border-b border-border/50 bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 border-b border-border/50 pb-8 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              Selected Work / 02
            </p>
            <h2
              id="work-teaser-title"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-[3.25rem]"
            >
              Featured Systems & Case Studies
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Explore {flagshipProjects.length} featured deployments across CRM, AI, and workflow automation. Each project highlights the operational challenge, the technical implementation, and the delivered deliverables.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-border-strong bg-surface/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            View all case studies
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </ScrollReveal>

        <div className="mt-12 space-y-8">
          {flagshipProjects.slice(0, 3).map((project, index) => (
            <ScrollReveal key={project.slug} delay={index * 0.08} y={14}>
              <SplitBentoCard project={project} index={index + 1} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
