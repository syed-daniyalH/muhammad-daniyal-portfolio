import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Terminal } from "lucide-react";

import { TechBadge } from "@/components/icons/tech-badge";
import type { PortfolioProject } from "@/types/portfolio";

export function SplitBentoCard({
  project,
  index,
}: {
  project: PortfolioProject;
  index: number;
}): React.JSX.Element {
  // Find first renderable image from evidence or fallback
  const primaryImage = project.evidence.find(
    (item) => item.type === "image" && Boolean(item.src),
  );

  const displayMetrics = project.metrics ?? [];

  return (
    <Link
      href={project.route}
      className="group relative block overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 sm:p-8 transition-all duration-300 hover:border-accent/50 hover:bg-surface-elevated hover:shadow-[0_0_30px_-10px_rgba(245,158,11,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        {/* Left Content Column */}
        <div className="flex flex-col justify-between h-full space-y-6">
          <div>
            {/* Metadata Line */}
            <div className="flex items-center gap-2.5 text-xs">
              <span className="font-mono font-bold text-accent">
                {String(index).padStart(2, "0")}
              </span>
              <span className="text-border-strong font-mono">/</span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted font-medium">
                {project.categoryLabel ?? "SYSTEMS ARCHITECTURE"}
              </span>
              <span className="text-border-strong font-mono">•</span>
              <span className="text-xs text-muted-subtle">
                {project.statusLabel ?? "Production"}
              </span>
            </div>

            {/* Title with Baseline-Aligned Hover Arrow */}
            <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent flex items-start justify-between gap-4">
              <span>{project.title}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-5 shrink-0 opacity-0 -translate-x-2 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 text-accent"
              />
            </h3>

            {/* Clear Summary */}
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.summary}
            </p>

            {/* Quantified Impact Chips */}
            {displayMetrics.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {displayMetrics.slice(0, 3).map((metric, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400 font-mono"
                  >
                    {metric.value} {metric.label}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Unified Tech Stack Bar */}
          <div className="pt-4 border-t border-border/50 flex flex-wrap items-center gap-2">
            {project.technologies.slice(0, 5).map((tool) => (
              <TechBadge key={tool.name} name={tool.name} size="sm" />
            ))}
          </div>
        </div>

        {/* Right Visual Architecture Preview Window */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-panel shadow-inner transition-all group-hover:border-border-strong">
          {/* Dev Console Window Header */}
          <div className="flex h-8 items-center justify-between border-b border-border bg-surface/90 px-3.5">
            <div className="flex items-center gap-1.5">
              <div className="size-2.5 rounded-full bg-red-500/60" />
              <div className="size-2.5 rounded-full bg-amber-500/60" />
              <div className="size-2.5 rounded-full bg-emerald-500/60" />
              <span className="ml-2 font-mono text-[10px] text-muted-subtle">
                {project.slug}_pipeline.json
              </span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted-subtle">
              Verified Architecture
            </span>
          </div>

          {/* Screenshot / Architecture Preview */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 flex items-center justify-center">
            {primaryImage?.src ? (
              <>
                <Image
                  src={primaryImage.src}
                  alt={primaryImage.caption || project.title}
                  fill
                  priority={index === 1}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-panel/70 via-transparent to-transparent pointer-events-none" />
              </>
            ) : (
              <div className="p-6 text-center space-y-2">
                <Terminal className="size-8 mx-auto text-accent opacity-80" />
                <p className="font-mono text-xs text-muted font-medium">
                  {project.shortTitle}
                </p>
                <p className="font-mono text-[10px] text-muted-subtle">
                  Sanitized enterprise pipeline schema
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
