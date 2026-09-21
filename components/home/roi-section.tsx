import React from "react";
import { RoiCalculator } from "@/components/ui/roi-calculator";

export function RoiSection(): React.JSX.Element {
  return (
    <section
      id="roi-calculator"
      aria-label="ROI & Labor Savings Calculator"
      className="border-b border-border/50 bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RoiCalculator />
      </div>
    </section>
  );
}
