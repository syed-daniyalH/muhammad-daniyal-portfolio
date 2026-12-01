"use client";

import React from "react";
import { motion } from "framer-motion";

export interface FilterTabItem {
  id: string;
  label: string;
  count?: number;
}

export const DEFAULT_FILTER_TABS: readonly FilterTabItem[] = [
  { id: "all", label: "All Systems", count: 9 },
  { id: "ghl", label: "GoHighLevel", count: 3 },
  { id: "n8n", label: "n8n & Make", count: 4 },
  { id: "ai", label: "AI & Voice", count: 3 },
  { id: "backend", label: "Python & APIs", count: 3 },
] as const;

interface AnimatedFilterTabsProps {
  tabs?: readonly FilterTabItem[];
  active: string;
  onChange: (filterId: string) => void;
  className?: string;
}

export function AnimatedFilterTabs({
  tabs = DEFAULT_FILTER_TABS,
  active,
  onChange,
  className = "",
}: AnimatedFilterTabsProps): React.JSX.Element {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className="relative rounded-full px-4 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {isActive && (
              <motion.div
                layoutId="activeFilterPill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-foreground shadow-sm"
              />
            )}
            <span
              className={`relative z-10 flex items-center gap-1.5 transition-colors ${
                isActive
                  ? "font-bold text-background"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.count === "number" && (
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? "bg-background/15 text-background"
                      : "bg-surface-elevated text-muted-subtle"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
