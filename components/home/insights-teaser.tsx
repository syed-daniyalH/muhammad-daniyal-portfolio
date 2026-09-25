"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { INSIGHTS_ARTICLES } from "@/content/insights";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export function InsightsTeaser(): React.JSX.Element {
  const featuredArticles = INSIGHTS_ARTICLES.slice(0, 3);

  return (
    <section
      id="insights-teaser"
      aria-labelledby="insights-teaser-title"
      className="border-b border-border/50 bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 border-b border-border/50 pb-8 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              Engineering Notes / 04
            </p>
            <h2
              id="insights-teaser-title"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-[3rem]"
            >
              Practical Notes on Production Architecture
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Field observations and technical post-mortems on webhook idempotency, conversational AI guardrails, and multi-CRM state synchronization.
            </p>
          </div>
          <Link
            href="/insights"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-border-strong bg-surface/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>View all technical articles</span>
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredArticles.map((article, index) => (
            <ScrollReveal
              key={article.slug}
              delay={index * 0.08}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface/40 p-6 sm:p-7 backdrop-blur-sm transition-all duration-300 hover:border-accent/50 hover:bg-surface-elevated"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border/50 pb-3 text-xs">
                  <span className="font-mono text-accent font-semibold">
                    {article.number}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-subtle">
                    {article.readTime}
                  </span>
                </div>

                <span className="mt-4 inline-block font-mono text-[10px] uppercase tracking-wider text-accent/80 font-medium">
                  {article.category}
                </span>

                <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-foreground group-hover:text-accent transition-colors">
                  {article.title}
                </h3>

                <p className="mt-3 text-xs leading-relaxed text-muted line-clamp-3">
                  {article.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-border/50 pt-4">
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent group-hover:text-accent-soft transition-colors"
                >
                  <span>Read architectural breakdown</span>
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
