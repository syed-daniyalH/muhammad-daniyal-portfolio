import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FlaskConical } from "lucide-react";

import { getLabProjects } from "@/content";
import { BRAND_NAME } from "@/lib/branding";

export const metadata: Metadata = {
  title: "Systems Lab",
  description: `Personal R&D and technical prototypes from ${BRAND_NAME} - browser automation, agent harnesses, and experimental system designs that aren't client deliverables.`,
  alternates: {
    canonical: "/lab",
  },
};

export default function LabIndexPage(): React.JSX.Element {
  const projects = getLabProjects();

  return (
    <main
      id="main-content"
      className="min-h-screen bg-background pt-28 pb-20 text-foreground sm:pt-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-subtle transition-colors hover:text-accent"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Back to case studies
        </Link>

        <header className="mt-10 border-b border-border/50 pb-10">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            <FlaskConical aria-hidden="true" className="size-3.5" />
            Systems Lab / Personal R&D
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-6xl">
            Prototypes, probes, and <span className="bg-gradient-to-r from-indigo-300 via-violet-400 to-indigo-400 bg-clip-text text-transparent">experiments.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Personal R&D work — not client deliverables. Browser automation,
            agent harnesses, and system designs I build to stress-test tools
            and ideas before they appear in production engagements.
          </p>
        </header>

        {projects.length === 0 ? (
          <p className="mt-16 text-center text-sm text-muted-subtle">
            No lab entries published yet. Check back soon.
          </p>
        ) : (
          <ul className="mt-12 grid gap-5">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={project.route}
                  className="group flex flex-col gap-3 rounded-2xl border border-border bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:flex-row sm:items-center sm:justify-between sm:p-7"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                        {project.statusLabel ?? "Technical Prototype"}
                      </span>
                    </div>
                    <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                      {project.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-muted-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
