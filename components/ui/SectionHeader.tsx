"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  accent?: "purple" | "cyan";
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  accent = "purple",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <span
        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 ${
          accent === "purple"
            ? "bg-primary/10 text-primary-light border border-primary/20"
            : "bg-secondary/10 text-secondary border border-secondary/20"
        }`}
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${accent === "purple" ? "bg-primary" : "bg-secondary"} animate-pulse`} />
        {label}
      </span>

      <h2
        className="text-4xl md:text-5xl font-bold mb-4"
        style={{ fontFamily: "'Syne', sans-serif" }}
      >
        <span className="text-foreground">{title.split(" ").slice(0, -1).join(" ")} </span>
        <span className="gradient-text-static">{title.split(" ").slice(-1)}</span>
      </h2>

      {subtitle && (
        <p
          className="text-muted max-w-xl mx-auto text-base leading-relaxed"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
