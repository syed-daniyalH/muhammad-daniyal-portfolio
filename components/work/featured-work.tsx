"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { portfolioProjects } from "@/content";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SplitBentoCard } from "@/components/work/split-bento-card";
import { AnimatedFilterTabs, FilterTabItem } from "@/components/work/animated-filter-tabs";
import { TechBadge } from "@/components/icons/tech-badge";
import type { PortfolioProject } from "@/types/portfolio";

const CASE_STUDY_PILLS = [
  "GoHighLevel",
  "Make.com",
  "Power Automate",
  "Zoho CRM",
  "Python",
  "REST APIs",
  "n8n",
  "OpenAI",
] as const;

function matchesFilter(project: PortfolioProject, filterId: string): boolean {
  if (filterId === "all") return true;

  const techNames = project.technologies.map((t) => t.name.toLowerCase());
  const textBody = `${project.title} ${project.summary} ${project.categoryLabel ?? ""}`.toLowerCase();

  if (filterId === "ghl") {
    return (
      techNames.some((t) => t.includes("gohighlevel") || t.includes("highlevel")) ||
      textBody.includes("gohighlevel") ||
      textBody.includes("ghl")
    );
  }
  if (filterId === "n8n") {
    return (
      techNames.some((t) => t.includes("n8n") || t.includes("make")) ||
      textBody.includes("n8n") ||
      textBody.includes("make")
    );
  }
  if (filterId === "ai") {
    return (
      techNames.some((t) =>
        t.includes("openai") ||
        t.includes("synthflow") ||
        t.includes("elevenlabs") ||
        t.includes("heygen") ||
        t.includes("whisper"),
      ) ||
      textBody.includes("voice") ||
      textBody.includes("ai")
    );
  }
  if (filterId === "backend") {
    return (
      techNames.some((t) =>
        t.includes("python") ||
        t.includes("fastapi") ||
        t.includes("flask") ||
        t.includes("selenium") ||
        t.includes("postgres") ||
        t.includes("twilio") ||
        t.includes("typescript"),
      ) ||
      textBody.includes("fastapi") ||
      textBody.includes("python")
    );
  }
  return true;
}

export function FeaturedWork(): React.JSX.Element {
  const [activeFilter, setActiveFilter] = useState("all");

  const filterTabs: FilterTabItem[] = useMemo(() => {
    return [
      { id: "all", label: "All Systems", count: portfolioProjects.length },
      {
        id: "ghl",
        label: "GoHighLevel",
        count: portfolioProjects.filter((p) => matchesFilter(p, "ghl")).length,
      },
      {
        id: "n8n",
        label: "n8n & Make",
        count: portfolioProjects.filter((p) => matchesFilter(p, "n8n")).length,
      },
      {
        id: "ai",
        label: "AI & Voice",
        count: portfolioProjects.filter((p) => matchesFilter(p, "ai")).length,
      },
      {
        id: "backend",
        label: "Python & APIs",
        count: portfolioProjects.filter((p) => matchesFilter(p, "backend")).length,
      },
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    return portfolioProjects.filter((p) => matchesFilter(p, activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      className="scroll-mt-24 border-b border-border/50 bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="border-b border-border/50 pb-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2">
              <span className="flex size-5 items-center justify-center rounded bg-accent/10 text-accent border border-accent/20">
                <Sparkles className="size-3" />
              </span>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent font-semibold">
                Systems & Case Studies
              </p>
            </div>
            <h1
              id="case-studies-title"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-[3.5rem] lg:text-[4.25rem]"
            >
              Documented Systems & Implementations
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.05rem]">
              Explore {portfolioProjects.length} production-grade architectures spanning GoHighLevel workflows, AI voice agents, and fault-tolerant backend webhook pipelines. Each system is documented with architectural decisions and verified metrics.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {CASE_STUDY_PILLS.map((pill) => (
              <TechBadge key={pill} name={pill} size="md" />
            ))}
          </div>

          {/* Interactive Framer Motion Filter Tabs */}
          <div className="mt-10 pt-8 border-t border-border/40">
            <AnimatedFilterTabs
              tabs={filterTabs}
              active={activeFilter}
              onChange={setActiveFilter}
            />
          </div>
        </ScrollReveal>

        {/* Dynamic Case Study Bento Grid */}
        <div className="mt-12 space-y-8">
          {filteredProjects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={index * 0.05} y={12}>
              <SplitBentoCard project={project} index={index + 1} />
            </ScrollReveal>
          ))}
        </div>

        {/* Footer Help Banner */}
        <div className="mt-16 rounded-2xl border border-border bg-surface/60 p-8 text-center space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-foreground">
            Looking for a custom architecture audit?
          </h3>
          <p className="text-xs sm:text-sm text-muted max-w-lg mx-auto leading-relaxed">
            I can inspect your current GoHighLevel workflows, n8n webhook listeners, or database integrations to find hidden bottlenecks and silent data drops.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-accent-foreground hover:bg-accent-soft shadow-[0_0_20px_rgba(245,158,11,0.2)] transition-all"
            >
              Book an Architecture Audit <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
