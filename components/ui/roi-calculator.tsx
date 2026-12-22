"use client";

import React, { useState } from "react";
import { ArrowRight, Clock, DollarSign, Info, Sparkles } from "lucide-react";
import { BookingModal } from "@/components/ui/booking-modal";

interface RoiCalculatorProps {
  onBookAudit?: () => void;
  className?: string;
}

export function RoiCalculator({ onBookAudit, className = "" }: RoiCalculatorProps): React.JSX.Element {
  const [leads, setLeads] = useState<number>(350);
  const [minutesPerLead, setMinutesPerLead] = useState<number>(15);
  const [hourlyRate, setHourlyRate] = useState<number>(45);
  const [internalModalOpen, setInternalModalOpen] = useState<boolean>(false);

  // 75% conservative automation efficiency factor for repetitive tasks
  const automationEfficiency = 0.75;
  const monthlyGrossHours = (leads * minutesPerLead) / 60;
  const monthlyHoursSaved = Math.round(monthlyGrossHours * automationEfficiency);
  const monthlyCostSaved = Math.round(monthlyHoursSaved * hourlyRate);
  const annualCostSaved = monthlyCostSaved * 12;

  const handleAuditClick = () => {
    if (onBookAudit) {
      onBookAudit();
    } else {
      setInternalModalOpen(true);
    }
  };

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
            Interactive ROI & Capacity Modeling
          </span>
        </div>
        <span className="font-mono text-[11px] text-muted flex items-center gap-1">
          <Info className="size-3 text-muted-subtle" />
          Transparent 75% automation factor
        </span>
      </div>

      <div className="mt-6">
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Model Your Operations Bottleneck Cost
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed max-w-2xl">
          Manual intake, duplicate data entry, and unverified webhook pipelines quietly drain team focus. Adjust the sliders to calculate how many hours your team can reclaim each month.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
        {/* 3 Sliders */}
        <div className="space-y-5">
          {/* Slider 1: Leads */}
          <div className="rounded-xl border border-border/80 bg-panel/80 p-4 space-y-3">
            <div className="flex justify-between items-center text-xs font-semibold text-foreground">
              <span>Monthly Inbound Leads / Service Inquiries</span>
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
              className="w-full accent-indigo-400 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-muted-subtle">
              <span>50 leads</span>
              <span>1,000 leads</span>
              <span>2,000 leads</span>
            </div>
          </div>

          {/* Slider 2: Time spent */}
          <div className="rounded-xl border border-border/80 bg-panel/80 p-4 space-y-3">
            <div className="flex justify-between items-center text-xs font-semibold text-foreground">
              <span>Manual Time Per Lead (Intake, CRM, Invoicing)</span>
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
              className="w-full accent-indigo-400 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-muted-subtle">
              <span>5 mins</span>
              <span>30 mins</span>
              <span>60 mins</span>
            </div>
          </div>

          {/* Slider 3: Hourly Labor Cost */}
          <div className="rounded-xl border border-border/80 bg-panel/80 p-4 space-y-3">
            <div className="flex justify-between items-center text-xs font-semibold text-foreground">
              <span>Blended Ops Labor Rate (Loaded Cost)</span>
              <span className="font-mono text-sm text-accent bg-accent/10 px-2.5 py-0.5 rounded border border-accent/20">
                ${hourlyRate}/hr
              </span>
            </div>
            <input
              type="range"
              min="20"
              max="120"
              step="5"
              aria-label="Blended Operations Hourly Rate"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full accent-indigo-400 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-muted-subtle">
              <span>$20/hr (entry ops)</span>
              <span>$45/hr (standard)</span>
              <span>$120/hr (exec/sales)</span>
            </div>
          </div>
        </div>

        {/* Dynamic Result Card */}
        <div className="flex flex-col justify-between rounded-xl border border-accent/40 bg-accent/[0.04] p-6 sm:p-7 shadow-inner">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-xs text-muted flex items-center gap-1.5 font-medium">
                  <Clock className="size-3.5 text-accent" /> Reclaimed Time
                </span>
                <p className="font-mono text-3xl sm:text-4xl font-bold text-foreground">
                  ~{monthlyHoursSaved.toLocaleString()}
                  <span className="text-sm font-sans font-normal text-muted ml-1">hrs/mo</span>
                </p>
                <p className="text-[10px] text-muted-subtle font-mono">
                  {(monthlyHoursSaved * 12).toLocaleString()} hrs annually
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-muted flex items-center gap-1.5 font-medium">
                  <DollarSign className="size-3.5 text-emerald-400" /> Capital Saved
                </span>
                <p className="font-mono text-3xl sm:text-4xl font-bold text-emerald-400">
                  ${monthlyCostSaved.toLocaleString()}
                  <span className="text-sm font-sans font-normal text-muted ml-1">/mo</span>
                </p>
                <p className="text-[10px] text-muted-subtle font-mono">
                  ${annualCostSaved.toLocaleString()} annualized
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border/60 text-xs text-muted leading-relaxed">
              <span className="font-semibold text-foreground">Defensible calculation:</span>{" "}
              Based on {leads} inquiries × {minutesPerLead} mins at ${hourlyRate}/hr loaded cost, assuming 75% automation capture.
            </div>
          </div>

          <div className="mt-6 pt-2">
            <button
              type="button"
              onClick={handleAuditClick}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-xs font-bold uppercase tracking-wider text-accent-foreground hover:bg-accent-strong shadow-[0_0_24px_rgba(124,123,255,0.3)] transition-all cursor-pointer"
            >
              Reclaim These Hours With Daniyal <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={internalModalOpen}
        onClose={() => setInternalModalOpen(false)}
      />
    </div>
  );
}
