"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar, CheckCircle2, ShieldCheck, Volume2 } from "lucide-react";

import { SITE_CONFIG } from "@/lib/site-config";
import { AudioWaveform } from "@/components/case-study/audio-waveform";
import { BookingModal } from "@/components/ui/booking-modal";
import { TextSplitReveal } from "@/components/motion/text-split-reveal";
import { MagneticButton } from "@/components/motion/magnetic-button";

const HERO_FACTS = [
  {
    label: "Core Specialization",
    value:
      "GoHighLevel pipelines, 24/7 AI voice intake (Retell / Synthflow), and API integrations.",
  },
  {
    label: "Core Stack",
    value:
      "GoHighLevel, n8n, Make.com, Python, FastAPI, PostgreSQL, and RESTful webhooks.",
  },
  {
    label: "Engineering Standard",
    value:
      "Cryptographic HMAC signatures, idempotency deduplication, and 15-point live API audits.",
  },
] as const;

export function HeroSection(): React.JSX.Element {
  const reducedMotion = useReducedMotion();
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate scroll-mt-24 overflow-hidden border-b border-border/50 bg-background pt-32 sm:pt-36 lg:pt-40"
    >
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8 lg:pb-28">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)] lg:items-start lg:gap-14"
        >
          {/* Left Column: Positioning, Actions & Proof Bar */}
          <div className="max-w-3xl">
            {/* Status Radar Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted font-medium">
                {SITE_CONFIG.getStatusPill()}
              </span>
            </div>

            {/* Main Outcome-Led H1 */}
            <h1
              id="hero-title"
              className="mt-6 text-[clamp(2.35rem,5.2vw,4.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-foreground"
            >
              <TextSplitReveal delay={0.2}>
                GoHighLevel, Voice Agent & Webhook Infrastructure That Never Drops a Lead.
              </TextSplitReveal>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.08rem]">
              I design and implement custom CRM pipelines, 24/7 AI voice intake, and resilient webhook orchestration for high-volume service businesses — with cryptographic validation, idempotency, and retries built in from day one.
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <MagneticButton strength={0.25}>
                <button
                  type="button"
                  onClick={() => setBookingModalOpen(true)}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_30px_-10px_rgba(124,123,255,0.5),0_0_0_1px_rgba(124,123,255,0.4)]"
                >
                  <Calendar className="size-4" />
                  <span>Book an Architecture Audit</span>
                </button>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <Link
                  href="#work-teaser"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border-strong bg-surface/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Explore Systems</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </MagneticButton>
            </div>

            {/* Above-the-fold Proof Bar */}
            <div className="mt-12 border-t border-border/60 pt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-subtle mb-4">
                Verified Production Proof • Audited Against Live Platform APIs
              </p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {SITE_CONFIG.proofMetrics.map((metric, i) => (
                  <div
                    key={metric.label}
                    className={`rounded-xl border p-3.5 transition-colors ${
                      i === 0
                        ? "border-accent/30 bg-accent/5 hover:border-accent/50"
                        : "border-border/70 bg-surface/30 hover:border-border-strong hover:bg-surface/50"
                    }`}
                  >
                    <div
                      className={`font-mono text-2xl font-bold tracking-tight sm:text-3xl ${
                        i === 0 ? "text-accent" : "text-foreground"
                      }`}
                    >
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-foreground leading-snug">
                      {metric.label}
                    </div>
                    {metric.sublabel && (
                      <div className="mt-0.5 text-[10px] text-muted-subtle font-mono">
                        {metric.sublabel}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Voice AI Preview + Operational Profile */}
          <div className="space-y-6">
            {/* Interactive Voice Audio Demo Box */}
            <div className="rounded-2xl border border-border/80 bg-surface/50 p-5 sm:p-6 backdrop-blur-sm shadow-xl">
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <div className="flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-md bg-accent/15 text-accent">
                    <Volume2 className="size-3.5" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Live Voice AI Audio Preview
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-medium text-emerald-400">
                  <CheckCircle2 className="size-2.5" /> 50+ Releases
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-muted">
                Hear real after-hours call routing and intent classification with sub-1.5s response latency:
              </p>

              <div className="mt-4">
                <AudioWaveform
                  audioUrl="/media/brouss-synthflow-test-sanitized.wav"
                  title="After-Hours Emergency Dispatch"
                  metadata="Synthflow + ElevenLabs • 26 States Verified"
                  className="bg-panel/70 p-4 border-border/60"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-muted-subtle border-t border-border/40 pt-3">
                <span className="flex items-center gap-1 text-emerald-400">
                  <ShieldCheck className="size-3 text-emerald-400" />
                  PII Sanitized
                </span>
                <span>Bilingual Dispatch Architecture</span>
              </div>
            </div>

            {/* Operational Profile */}
            <div className="rounded-2xl border border-border/60 bg-surface/40 p-5 sm:p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-subtle mb-3">
                Operational Architecture
              </p>
              <dl className="divide-y divide-border/50">
                {HERO_FACTS.map((fact) => (
                  <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-foreground/85">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Booking Dialog Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />
    </section>
  );
}
