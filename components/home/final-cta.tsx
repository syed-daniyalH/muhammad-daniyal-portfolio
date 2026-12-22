"use client";

import { useState } from "react";
import { ArrowUpRight, Calendar, Mail, Radar, ShieldCheck, Zap } from "lucide-react";

import { MagneticButton } from "@/components/motion/magnetic-button";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { BookingModal } from "@/components/ui/booking-modal";

const REASSURANCES = [
  { icon: Radar, label: "15-point live API audit" },
  { icon: ShieldCheck, label: "HMAC + idempotency by default" },
  { icon: Zap, label: "Prototype in week one" },
];

export function FinalCta(): React.JSX.Element {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-title"
      className="relative isolate overflow-hidden border-b border-border/50 bg-background py-24 sm:py-28 lg:py-32"
    >
      {/* Aurora wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-[520px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,123,255,0.22),transparent_60%)] blur-2xl" />
        <div className="absolute left-1/2 bottom-0 h-[260px] w-[720px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(165,164,255,0.1),transparent_60%)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted backdrop-blur-md">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
            Accepting one engagement for next sprint
          </p>

          <h2
            id="final-cta-title"
            className="mt-6 text-[clamp(2.1rem,4.6vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-foreground"
          >
            Ready to audit the pipeline
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-indigo-300 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
              that keeps losing leads?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Thirty minutes. I audit your GoHighLevel, webhook, and voice-agent
            architecture against the same 15-point checklist I use before every
            production handoff. You leave with a punch list — whether we work together
            or not.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <MagneticButton strength={0.25}>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_14px_40px_-10px_rgba(124,123,255,0.55),0_0_0_1px_rgba(124,123,255,0.4)]"
              >
                <Calendar className="size-4" />
                <span>Book an Architecture Audit</span>
              </button>
            </MagneticButton>

            <MagneticButton strength={0.2}>
              <a
                href="mailto:daniyalhaider784@gmail.com?subject=Pipeline%20audit%20request"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-border-strong bg-surface/40 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Mail className="size-4" />
                <span>Email directly</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </MagneticButton>
          </div>

          {/* Reassurance strip */}
          <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] font-mono uppercase tracking-[0.14em] text-muted-subtle">
            {REASSURANCES.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2">
                <Icon className="size-3.5 text-accent-soft" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </section>
  );
}
