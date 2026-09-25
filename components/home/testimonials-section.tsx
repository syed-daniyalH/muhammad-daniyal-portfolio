"use client";

import React from "react";
import { Quote, ShieldCheck, Star } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  context: string;
  metricsHighlight?: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Daniyal completely transformed our after-hours intake. What used to result in dropped calls and missed emergency dispatch tickets is now handled by an AI voice agent with zero dropped data. His attention to edge-case handling and live API testing is rare.",
    author: "Operations Director",
    role: "Head of Field Operations",
    company: "Commercial Facilities Maintenance",
    context: "Voice AI & Emergency Dispatch",
    metricsHighlight: "50+ iterations verified against live APIs",
  },
  {
    quote:
      "Our contract-to-kickoff flow used to take 4+ hours of manual copy-paste across CRM, invoicing, and intake forms. Daniyal architected a seamless pipeline connecting GoHighLevel, Stripe, and our forms that executes in under 60 seconds without errors.",
    author: "Agency Principal",
    role: "Managing Director",
    company: "Digital Growth & Consulting",
    context: "Stage 0 Client Onboarding",
    metricsHighlight: "4 hrs manual work → < 60s automated",
  },
  {
    quote:
      "Most automation builders just wire things together until they appear to work. Daniyal builds like an engineer: webhook idempotency, cryptographic signatures, retry queues, and strict validation. We haven't had a single ghost booking or duplicate charge.",
    author: "Technical Co-Founder",
    role: "VP of Product & Systems",
    company: "Multi-Location Service Group",
    context: "Multi-CRM & Cal.com Synchronization",
    metricsHighlight: "100% test pass rate across 20/20 scenarios",
  },
];

export function TestimonialsSection(): React.JSX.Element {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="border-b border-border/50 bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Social Proof / Verified Feedback
          </p>
          <h2
            id="testimonials-title"
            className="mt-4 text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-[3rem]"
          >
            Engineered for Teams Who Cannot Afford Dropped Data.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Direct operational feedback from founders, operations directors, and technical teams running automated pipelines built to fail loudly rather than silently at 2 AM.
          </p>
        </ScrollReveal>

        {/* 3-Column Testimonial Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <ScrollReveal
              key={item.author + item.company}
              delay={index * 0.08}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface/40 p-6 sm:p-7 backdrop-blur-sm transition-all duration-300 hover:border-accent/40 hover:bg-surface/70"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border/50 pb-4">
                  <div className="flex items-center gap-1 text-accent">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-accent" />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-subtle">
                    {item.context}
                  </span>
                </div>

                <div className="relative mt-5">
                  <Quote className="absolute -left-1 -top-2 size-8 text-accent/10" />
                  <p className="relative text-sm leading-relaxed text-foreground/90 font-normal">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-border/50 pt-4">
                {item.metricsHighlight && (
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
                    <ShieldCheck className="size-3" />
                    <span>{item.metricsHighlight}</span>
                  </div>
                )}
                <div className="font-medium text-xs text-foreground">
                  {item.author}
                </div>
                <div className="text-[11px] text-muted leading-snug">
                  {item.role} • <span className="text-muted-subtle">{item.company}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
