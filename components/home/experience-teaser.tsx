import Link from "next/link";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";

import { ScrollReveal } from "@/components/motion/scroll-reveal";

interface TeaserRole {
  period: string;
  engagement: string;
  title: string;
  organization: string;
  headline: string;
}

const HOMEPAGE_ROLES: TeaserRole[] = [
  {
    period: "Sep 2026 — Present",
    engagement: "Full-time",
    title: "AI Automation Engineer",
    organization: "MetaViz",
    headline:
      "Retell AI voice agents, GoHighLevel pipelines, and n8n orchestration with zero dropped inquiries.",
  },
  {
    period: "Jun 2026 — Present",
    engagement: "Contract · Ongoing",
    title: "Automation Engineer & GHL Specialist",
    organization: "Hysentra · Client Engagements",
    headline:
      "VenAI onboarding automation, bilingual Brouss voice agent, Microsoft Dynamics 365 case orchestration.",
  },
  {
    period: "Dec 2025 — Jun 2026",
    engagement: "Full-time",
    title: "Junior Automation Engineer",
    organization: "Hysentra · Lahore",
    headline:
      "n8n + Make.com pipelines, QuickBooks + FastAPI invoicing, SM2 OCR analytics — 70% manual time reclaimed.",
  },
];

export function ExperienceTeaser(): React.JSX.Element {
  return (
    <section
      id="experience-teaser"
      aria-labelledby="experience-teaser-title"
      className="relative scroll-mt-24 border-b border-border/50 bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 border-b border-border/50 pb-8 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              <BriefcaseBusiness className="size-3.5" />
              Career Track / 03
            </p>
            <h2
              id="experience-teaser-title"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-[3.25rem]"
            >
              Three years shipping production automation.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Full-time roles plus contract engagements across GoHighLevel, voice AI, and
              Python-backed orchestration — not spec work, not personal projects.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-border-strong bg-surface/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Full experience
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </ScrollReveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {HOMEPAGE_ROLES.map((role, index) => (
            <ScrollReveal
              key={role.title + role.organization}
              delay={index * 0.08}
              className="group relative flex flex-col rounded-2xl border border-border bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface/70"
            >
              <span
                aria-hidden="true"
                className="absolute left-6 top-6 size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(124,123,255,0.6)]"
              />
              <div className="pl-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent font-semibold">
                    {role.period}
                  </span>
                  <span className="inline-flex items-center rounded-sm border border-border/80 bg-panel/70 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {role.engagement}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent">
                  {role.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-muted-subtle uppercase tracking-[0.12em]">
                  {role.organization}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {role.headline}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
