"use client";

import { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Fired when the root layout itself throws. Must render its own html/body
 * because the layout boundary that would normally provide them has failed.
 * Kept inline-styled on purpose - no Tailwind classes, no fonts, no
 * CSS imports - so it works even if the app's stylesheet never loaded.
 */
export default function GlobalError({
  error,
  reset,
}: GlobalErrorProps): React.JSX.Element {
  useEffect(() => {
    if (typeof window !== "undefined") {
      console.error("Root layout error:", error);
    }
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#08080b",
          color: "#f5f5f7",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          padding: "24px",
        }}
      >
        <div style={{ maxWidth: "560px", textAlign: "center" }}>
          <p
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: "11px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#7c7bff",
            }}
          >
            Root Fault / Layout Crashed
          </p>
          <h1
            style={{
              marginTop: "16px",
              fontSize: "32px",
              fontWeight: 600,
              letterSpacing: "-0.025em",
              lineHeight: 1.1,
            }}
          >
            The application crashed before it could start.
          </h1>
          <p
            style={{
              marginTop: "16px",
              fontSize: "14px",
              lineHeight: 1.6,
              color: "#a1a1b0",
            }}
          >
            Try again. If this persists the deployment itself is broken, not
            something you did.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "28px",
              padding: "12px 24px",
              fontSize: "12px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#0a0a0f",
              background: "#7c7bff",
              border: "none",
              borderRadius: "9999px",
              cursor: "pointer",
            }}
          >
            Retry
          </button>
        </div>
      </body>
    </html>
  );
}
