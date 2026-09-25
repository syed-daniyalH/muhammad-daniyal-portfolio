import Link from "next/link";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";

import { BRAND_NAME, PROFESSIONAL_TITLE, RESUME_FILE_NAME, RESUME_PATH } from "@/lib/branding";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer(): React.JSX.Element {
  return (
    <footer className="border-t border-border/50 bg-panel text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Status Radar */}
          <div className="space-y-4">
            <Link
              href="/"
              className="font-display text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
            >
              {BRAND_NAME}
            </Link>
            <p className="text-xs leading-relaxed text-muted">
              {PROFESSIONAL_TITLE}. Architecting GoHighLevel workflows, n8n webhook pipelines, and custom Python integrations with zero dropped data.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-xs text-muted">
                {SITE_CONFIG.getStatusPill()}
              </span>
            </div>
          </div>

          {/* Column 2: Directory */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-subtle mb-4">
              Site Directory
            </p>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/case-studies" className="text-muted hover:text-foreground transition-colors">
                  Selected Work ({SITE_CONFIG.totalCaseStudies} Systems)
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted hover:text-foreground transition-colors">
                  Engagement Models & Retainers
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted hover:text-foreground transition-colors">
                  Engineering Philosophy & Process
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-muted hover:text-foreground transition-colors">
                  Technical Insights & Architecture
                </Link>
              </li>
              <li>
                <a
                  href={RESUME_PATH}
                  download={RESUME_FILE_NAME}
                  className="inline-flex items-center gap-1.5 text-muted hover:text-foreground transition-colors"
                >
                  Engineering Resume
                  <Download aria-hidden="true" className="size-3 text-muted-subtle" />
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-muted hover:text-foreground transition-colors">
                  Book Architecture Audit
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Priority Direct Channels */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-subtle mb-4">
              Direct Communication
            </p>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="mailto:daniyalhaider784@gmail.com"
                  className="inline-flex items-center gap-1.5 text-muted hover:text-foreground transition-colors"
                >
                  <Mail aria-hidden="true" className="size-3.5 text-accent" />
                  <span>Email Direct</span>
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/syeddaniyalhaider3"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted hover:text-foreground transition-colors"
                >
                  <Linkedin aria-hidden="true" className="size-3.5 text-sky-400" />
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight aria-hidden="true" className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/syed-daniyalH"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted hover:text-foreground transition-colors"
                >
                  <Github aria-hidden="true" className="size-3.5" />
                  <span>GitHub Repositories</span>
                  <ArrowUpRight aria-hidden="true" className="size-3" />
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                >
                  <span>Priority Intake Line (Direct)</span>
                  <ArrowUpRight aria-hidden="true" className="size-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Engineering Standard */}
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-subtle">
              Deployment Standards
            </p>
            <div className="rounded-xl border border-border bg-surface p-4 text-[11px] text-muted leading-relaxed">
              <p className="font-mono text-accent font-semibold mb-1">
                Idempotent Delivery
              </p>
              Every webhook pipeline is tested against duplicate payload delivery, network timeout storms, and schema shifts before production sign-off.
            </div>
          </div>
        </div>

        {/* Legal / Bottom */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row sm:items-center text-xs text-muted-subtle">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Engineered with Next.js 15, Tailwind CSS v4 & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
