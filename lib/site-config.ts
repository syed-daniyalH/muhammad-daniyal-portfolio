/**
 * Centralized site configuration and verified metrics.
 * Single source of truth to prevent metric and count drift across components.
 */

export interface MetricStat {
  value: string;
  label: string;
  sublabel?: string;
}

export const SITE_CONFIG = {
  // Case study inventory
  totalCaseStudies: 9,
  flagshipCaseStudies: 7,

  // Verified Proof Bar Metrics (sourced from verified production deployments)
  proofMetrics: [
    {
      value: "50+",
      label: "Production Voice Releases",
      sublabel: "Bilingual after-hours intake",
    },
    {
      value: "4hrs → 15m",
      label: "Lead Response Time",
      sublabel: "Instant CRM webhook routing",
    },
    {
      value: "70%",
      label: "Manual Ops Reclaimed",
      sublabel: "Automated contract & invoicing",
    },
    {
      value: "100%",
      label: "Scenario Pass Rate",
      sublabel: "20/20 QA scenarios verified",
    },
  ] as const satisfies readonly MetricStat[],

  // Live status helper
  getStatusPill: (now = new Date()): string => {
    const quarter = Math.floor(now.getMonth() / 3) + 1;
    return `Systems Operational • Q${quarter} Slots Open`;
  },
} as const;
