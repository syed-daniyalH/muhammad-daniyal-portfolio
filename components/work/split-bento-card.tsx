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
  const primaryImage = project.evidence.find(
    (item) => item.type === "image" && Boolean(item.src),
  );

  const displayMetrics = project.metrics ?? [];

  return (
    <Link
      href={project.route}
      className="group relative block overflow-hidden rounded-2xl border border-border bg-panel p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_8px_40px_-12px_rgba(124,123,255,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:rounded-3xl sm:p-8"
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10">
        {/* Left Content Column */}
        <div className="flex h-full flex-col justify-between space-y-5">
          <div>
            {/* Metadata Line */}
            <div className="flex items-center gap-2.5 text-xs">
              <span className="inline-flex items-center justify-center rounded-md bg-accent/15 px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
                {String(index).padStart(2, "0")}
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                {project.categoryLabel ?? "SYSTEMS ARCHITECTURE"}
              </span>
              <span className="hidden text-border-strong sm:inline">·</span>
              <span className="hidden text-xs text-muted-subtle sm:inline">
                {project.statusLabel ?? "Production"}
              </span>
            </div>

            {/* Title */}
            <h3 className="mt-3 flex items-start justify-between gap-4 text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-2xl lg:text-[1.7rem]">
              <span>{project.title}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-5 shrink-0 translate-y-1 text-muted-subtle opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-accent-soft group-hover:opacity-100"
              />
            </h3>

            {/* Summary */}
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {project.summary}
            </p>

            {/* Metrics */}
            {displayMetrics.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {displayMetrics.slice(0, 3).map((metric, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-400"
                  >
                    {metric.value} {metric.label}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
            {project.technologies.slice(0, 5).map((tool) => (
              <TechBadge key={tool.name} name={tool.name} size="sm" />
            ))}
          </div>
        </div>

        {/* Right Visual Preview */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-inner transition-all group-hover:border-border-strong">
          {/* Window Header */}
          <div className="flex h-8 items-center justify-between border-b border-border bg-surface px-3.5">
            <div className="flex items-center gap-1.5">
              <div className="size-2.5 rounded-full bg-red-400/70" />
              <div className="size-2.5 rounded-full bg-accent-soft/80" />
              <div className="size-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-2 font-mono text-[10px] text-muted-subtle">
                {project.slug}_pipeline.json
              </span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted-subtle">
              Verified
            </span>
          </div>

          {/* Screenshot Preview */}
          <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-surface-elevated">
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
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-elevated/60 via-transparent to-transparent" />
              </>
            ) : (
              <div className="space-y-2 p-6 text-center">
                <Terminal className="mx-auto size-8 text-accent-soft opacity-80" />
                <p className="font-mono text-xs font-medium text-muted">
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
