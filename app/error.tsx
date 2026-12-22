"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowLeft, RefreshCcw, Terminal } from "lucide-react";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({
  error,
  reset,
}: ErrorBoundaryProps): React.JSX.Element {
  useEffect(() => {
    if (typeof window !== "undefined") {
      console.error("App route error:", error);
    }
  }, [error]);

  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center justify-center bg-background px-6 pt-28 text-foreground"
    >
      <div className="w-full max-w-xl text-center">
        <div className="mx-auto inline-flex size-12 items-center justify-center rounded-full border border-border-strong bg-surface text-accent">
          <Terminal aria-hidden="true" className="size-5" />
        </div>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          Runtime Fault / Unhandled
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
          Something broke on the way here.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          A route handler threw before the page could render. The fault has been
          logged. Try again, or head back to a stable surface.
        </p>

        {error.digest && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-md border border-border bg-panel px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-subtle">
            digest · {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_30px_-10px_rgba(124,123,255,0.5)]"
          >
            <RefreshCcw aria-hidden="true" className="size-4" />
            Retry
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-border-strong bg-surface/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
