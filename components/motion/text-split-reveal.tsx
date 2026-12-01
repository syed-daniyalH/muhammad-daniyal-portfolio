"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

interface TextSplitRevealProps {
  children: string;
  className?: string;
  delay?: number;
  splitBy?: "word" | "char";
  staggerDelay?: number;
}

const containerVariants: Variants = {
  hidden: {},
  visible: (custom: { delay: number; stagger: number }) => ({
    transition: {
      staggerChildren: custom.stagger,
      delayChildren: custom.delay,
    },
  }),
};

const itemVariants: Variants = {
  hidden: {
    y: "100%",
    opacity: 0,
  },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function TextSplitReveal({
  children,
  className = "",
  delay = 0,
  splitBy = "word",
  staggerDelay = 0.04,
}: TextSplitRevealProps): React.JSX.Element {
  const parts =
    splitBy === "word" ? children.split(" ") : children.split("");

  return (
    <motion.span
      className={`inline-flex flex-wrap ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      custom={{ delay, stagger: staggerDelay }}
    >
      {parts.map((part, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span className="inline-block" variants={itemVariants}>
            {part}
            {splitBy === "word" && i < parts.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
