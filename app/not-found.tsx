import React from "react";
import Link from "next/link";
import { ArrowLeft, Terminal, Home } from "lucide-react";

export default function NotFound(): React.JSX.Element {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full rounded-2xl border border-border bg-panel p-8 text-center backdrop-blur-xl shadow-2xl">
        <div className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent border border-accent/20 mb-6">
          <Terminal className="size-6" />
        </div>
        <span className="font-mono text-xs text-accent font-bold block uppercase tracking-widest">
          Error 404 · Unhandled Route
        </span>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">
          Pipeline Path Not Found
        </h1>
        <p className="mt-3 text-xs text-muted leading-relaxed">
          The endpoint or case study URL you requested does not exist or has been migrated to an updated schema.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/case-studies"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-accent-foreground hover:bg-accent-soft shadow-[0_0_20px_rgba(124,123,255,0.28)] transition-colors"
          >
            <ArrowLeft className="size-4" /> Return to Work
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground hover:border-accent transition-colors"
          >
            <Home className="size-3.5" /> Home
          </Link>
        </div>
      </div>
    </div>
  );
}
