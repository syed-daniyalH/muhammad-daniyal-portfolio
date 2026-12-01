"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, Zap } from "lucide-react";

import { portfolioProjects } from "@/content";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SplitBentoCard } from "@/components/work/split-bento-card";
import { AnimatedFilterTabs, FilterTabItem } from "@/components/work/animated-filter-tabs";
import { TextSplitReveal } from "@/components/motion/text-split-reveal";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { MagneticButton } from "@/components/motion/magnetic-button";
import type { PortfolioProject } from "@/types/portfolio";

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
      className="relative scroll-mt-24 bg-background pb-24 pt-20 sm:pt-28"
    >
      {/* Decorative gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-br from-amber-200/30 via-orange-100/20 to-transparent blur-3xl" />
        <div className="absolute -right-40 top-80 h-[400px] w-[400px] rounded-full bg-gradient-to-bl from-blue-100/20 via-violet-100/15 to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <ScrollReveal className="pb-12">
          <div className="max-w-4xl">
            {/* Label */}
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50 px-3.5 py-1.5">
              <Zap className="size-3.5 text-amber-600" />
              <span className="text-xs font-semibold tracking-wide text-amber-700">
                Case Studies
              </span>
            </div>

            {/* Heading */}
            <h1
              id="case-studies-title"
              className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[3.75rem] lg:text-[4.5rem]"
            >
              <TextSplitReveal>Systems that</TextSplitReveal>{" "}
              <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-transparent">
                <TextSplitReveal delay={0.3}>actually ship</TextSplitReveal>
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {portfolioProjects.length} production-grade architectures — from GoHighLevel workflows
              to AI voice agents and fault-tolerant webhook pipelines. Every system documented with
              real metrics.
            </p>

            {/* Stats row */}
            <div className="mt-8 flex flex-wrap items-center gap-6 sm:gap-10">
              <div className="flex items-baseline gap-2">
                <AnimatedCounter
                  target={portfolioProjects.length}
                  className="text-3xl font-black tracking-tight text-foreground sm:text-4xl"
                />
                <span className="text-sm font-medium text-muted">Systems Built</span>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="flex items-baseline gap-2">
                <AnimatedCounter
                  target={5}
                  suffix="+"
                  className="text-3xl font-black tracking-tight text-foreground sm:text-4xl"
                />
                <span className="text-sm font-medium text-muted">Platforms</span>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="flex items-baseline gap-2">
                <AnimatedCounter
                  target={100}
                  suffix="%"
                  className="text-3xl font-black tracking-tight text-foreground sm:text-4xl"
                />
                <span className="text-sm font-medium text-muted">Production</span>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="mt-10 border-t border-border pt-6">
            <AnimatedFilterTabs
              tabs={filterTabs}
              active={activeFilter}
              onChange={setActiveFilter}
            />
          </div>
        </ScrollReveal>

        {/* Case Study Cards */}
        <div className="space-y-6">
          {filteredProjects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={index * 0.04} y={10}>
              <SplitBentoCard project={project} index={index + 1} />
            </ScrollReveal>
          ))}
        </div>

        {/* Footer CTA */}
        <ScrollReveal>
          <div className="mt-20 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-white via-amber-50/40 to-orange-50/30 p-10 text-center shadow-sm sm:p-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
              Ready to build?
            </p>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Let&apos;s architect your next system
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              I audit GoHighLevel workflows, n8n pipelines, and database integrations to find bottlenecks and silent data drops.
            </p>
            <div className="mt-6">
              <MagneticButton strength={0.25}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-bold text-background transition-all hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
                >
                  Book an Audit
                  <ArrowUpRight className="size-4" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
