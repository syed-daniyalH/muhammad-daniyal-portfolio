"use client";

import React, { useEffect } from "react";
import { X, Calendar, ShieldCheck, Clock, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { BOOKING_CAL_URL } from "@/lib/branding";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps): React.JSX.Element | null {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl border border-border bg-panel p-5 sm:p-8 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute right-4 top-4 sm:right-6 sm:top-6 rounded-lg border border-border bg-surface p-1.5 text-muted hover:text-foreground hover:border-border-strong transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <X className="size-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-8">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent font-semibold">
            20-Min Architecture Discovery
          </span>
          <h2 id="booking-modal-title" className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Book an Automation Systems Audit
          </h2>
          <p className="text-xs sm:text-sm text-muted leading-relaxed">
            We will dissect your current CRM pipeline, identify silent failure points, and outline a resilient n8n/Python/GHL architecture blueprint.
          </p>
        </div>

        {/* Value Badges */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 border-y border-border/70 py-3 text-[11px] sm:text-xs text-foreground/90 font-medium">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4">
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5 text-accent" /> 15 Minutes
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-emerald-400" /> Pure Architecture, Zero Pitch
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="size-3.5 text-sky-400" /> Direct with Daniyal
            </span>
          </div>
          <a
            href={BOOKING_CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:underline font-bold"
          >
            Open in new tab <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        {/* Live Cal.com Scheduler Embed */}
        <div className="mt-4 flex-1 min-h-[380px] sm:min-h-[460px] w-full rounded-xl border border-border bg-zinc-950 overflow-hidden relative">
          <iframe
            src={BOOKING_CAL_URL}
            className="h-full w-full border-0"
            title="Book an Architecture Audit with Muhammad Daniyal"
            loading="lazy"
          />
        </div>

        {/* Alternative reach out footer */}
        <div className="mt-3 flex items-center justify-between text-[11px] text-muted-subtle pt-2 border-t border-border/40">
          <span>Prefer asynchronous communication?</span>
          <Link
            href="/contact"
            onClick={onClose}
            className="inline-flex items-center gap-1 text-accent hover:underline font-medium"
          >
            Direct inquiry form <ArrowUpRight className="size-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
