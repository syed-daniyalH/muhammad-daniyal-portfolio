"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, DollarSign, Sparkles } from "lucide-react";

interface RoiCalculatorProps {
  onBookAudit?: () => void;
  className?: string;
}

export function RoiCalculator({ onBookAudit, className = "" }: RoiCalculatorProps): React.JSX.Element {
  const [leads, setLeads] = useState<number>(350);
  const [minutesPerLead, setMinutesPerLead] = useState<number>(15);

  const monthlyHoursSaved = Math.round((leads * minutesPerLead) / 60);
  const monthlyCostSaved = monthlyHoursSaved * 45; // Assumes conservative $45/hr blended ops labor cost
  const annualCostSaved = monthlyCostSaved * 12;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-surface/70 p-6 sm:p-8 backdrop-blur-xl shadow-2xl ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-md bg-accent/10 text-accent border border-accent/20">
            <Sparkles className="size-3.5" />
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">
            Interactive ROI Modeling
          </span>
        </div>
        <span className="font-mono text-[11px] text-muted">
          Based on $45/hr blended operations labor
        </span>
      </div>

      <div className="mt-6">
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Calculate Your Workflow Bottleneck Cost
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed max-w-2xl">
          Manual data entry, disconnected calendars, and unverified intake pipelines quietly leak thousands of operational hours. Slide the parameters to model your potential reclaim.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
        {/* Sliders */}
        <div className="space-y-6">
          <div className="rounded-xl border border-border/80 bg-panel/80 p-4 space-y-3">
            <div className="flex justify-between items-center text-xs font-semibold text-foreground">
              <span>Monthly Inbound Leads / Operational Jobs</span>
              <span className="font-mono text-sm text-accent bg-accent/10 px-2.5 py-0.5 rounded border border-accent/20">
                {leads.toLocaleString()} leads/mo
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="2000"
              step="25"
              aria-label="Monthly Inbound Leads"
              value={leads}
              onChange={(e) => setLeads(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-muted-subtle">
              <span>50 leads</span>
              <span>1,000 leads</span>
              <span>2,000 leads</span>
            </div>
          </div>

          <div className="rounded-xl border border-border/80 bg-panel/80 p-4 space-y-3">
            <div className="flex justify-between items-center text-xs font-semibold text-foreground">
              <span>Manual Time Spent Per Lead (Intake, CRM, Invoicing)</span>
              <span className="font-mono text-sm text-accent bg-accent/10 px-2.5 py-0.5 rounded border border-accent/20">
                {minutesPerLead} mins/lead
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="60"
              step="5"
              aria-label="Manual Time Spent Per Lead"
              value={minutesPerLead}
              onChange={(e) => setMinutesPerLead(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-muted-subtle">
              <span>5 mins</span>
              <span>30 mins</span>
              <span>60 mins</span>
            </div>
          </div>
        </div>

        {/* Dynamic Result Card */}
        <div className="flex flex-col justify-between rounded-xl border border-accent/40 bg-accent/[0.04] p-6 sm:p-7 shadow-inner">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-xs text-muted flex items-center gap-1.5 font-medium">
                  <Clock className="size-3.5 text-accent" /> Hours Saved / mo
                </span>
                <p className="font-mono text-3xl sm:text-4xl font-bold text-foreground">
                  {monthlyHoursSaved.toLocaleString()}
                  <span className="text-sm font-sans font-normal text-muted ml-1">hrs</span>
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-muted flex items-center gap-1.5 font-medium">
                  <DollarSign className="size-3.5 text-emerald-400" /> Labor Saved / mo
                </span>
                <p className="font-mono text-3xl sm:text-4xl font-bold text-emerald-400">
                  ${monthlyCostSaved.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs">
              <span className="text-muted">Estimated Annualized Reclaim:</span>
              <span className="font-mono font-bold text-foreground text-sm">
                ${annualCostSaved.toLocaleString()} / year
              </span>
            </div>
          </div>

          <div className="mt-6 pt-2">
            {onBookAudit ? (
              <button
                type="button"
                onClick={onBookAudit}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-xs font-bold uppercase tracking-wider text-accent-foreground hover:bg-accent-soft shadow-[0_0_20px_rgba(245,158,11,0.2)] transition-all cursor-pointer"
              >
                Reclaim These Hours With Daniyal <ArrowRight className="size-4" />
              </button>
            ) : (
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-xs font-bold uppercase tracking-wider text-accent-foreground hover:bg-accent-soft shadow-[0_0_20px_rgba(245,158,11,0.2)] transition-all"
              >
                Reclaim These Hours With Daniyal <ArrowRight className="size-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
