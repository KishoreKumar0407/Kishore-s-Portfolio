"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeader from "@/components/ui/SectionHeader";

const categories = [
  {
    id: "frontend",
    label: "Frontend",
    color: "#8B5CF6",
    skills: [
      { name: "React", level: 92 },
      { name: "Next.js", level: 88 },
      { name: "TypeScript", level: 82 },
      { name: "Tailwind CSS", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "HTML/CSS", level: 95 },
      { name: "Framer Motion", level: 78 },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    color: "#06B6D4",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "NestJS", level: 72 },
      { name: "REST APIs", level: 88 },
      { name: "Supabase", level: 82 },
      { name: "MySQL", level: 78 },
      { name: "SQLite", level: 75 },
    ],
  },
  {
    id: "ai",
    label: "AI & ML",
    color: "#10B981",
    skills: [
      { name: "Python", level: 90 },
      { name: "Scikit-learn", level: 85 },
      { name: "OpenCV", level: 80 },
      { name: "MediaPipe", level: 78 },
      { name: "Gemini API", level: 85 },
      { name: "Pandas/NumPy", level: 88 },
      { name: "SMOTE", level: 72 },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    color: "#F59E0B",
    skills: [
      { name: "Git/GitHub", level: 90 },
      { name: "Vercel", level: 88 },
      { name: "Postman", level: 85 },
      { name: "VS Code", level: 95 },
      { name: "Azure", level: 70 },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    color: "#EC4899",
    skills: [
      { name: "Python", level: 90 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 82 },
      { name: "Java", level: 72 },
      { name: "C", level: 68 },
      { name: "SQL", level: 80 },
    ],
  },
];

// Icon mapping (emoji fallbacks)
const skillIcons: Record<string, string> = {
  React: "⚛️",
  "Next.js": "▲",
  TypeScript: "TS",
  "Tailwind CSS": "🌊",
  JavaScript: "JS",
  "HTML/CSS": "🌐",
  "Framer Motion": "🎞",
  "Node.js": "🟢",
  NestJS: "🐱",
  "REST APIs": "🔌",
  Supabase: "⚡",
  MySQL: "🐬",
  SQLite: "💾",
  Python: "🐍",
  "Scikit-learn": "🤖",
  OpenCV: "👁",
  MediaPipe: "🖐",
  "Gemini API": "♊",
  "Pandas/NumPy": "🐼",
  SMOTE: "⚖️",
  "Git/GitHub": "🐙",
  Vercel: "▲",
  Postman: "📮",
  "VS Code": "💻",
  Azure: "☁️",
  Java: "☕",
  C: "🔧",
  SQL: "🗄",
};

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay }}
      className="group"
    >
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="text-sm">{skillIcons[name] || "•"}</span>
          <span className="text-sm font-medium text-foreground/90" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            {name}
          </span>
        </div>
        <span className="text-xs font-mono text-muted" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}90)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const [active, setActive] = useState("frontend");
  const activeCategory = categories.find((c) => c.id === active)!;

  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Tech Stack"
          title="Skills & Technologies"
          subtitle="Building across the full stack — from pixel-perfect UIs to ML models in production."
          accent="cyan"
        />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                active === cat.id
                  ? "text-white"
                  : "text-muted hover:text-foreground glass"
              }`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {active === cat.id && (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: `${cat.color}20`, border: `1px solid ${cat.color}40` }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10" style={{ color: active === cat.id ? cat.color : undefined }}>
                {cat.label}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="glass rounded-3xl p-8 border border-white/5"
          >
            <div className="flex items-center gap-3 mb-8">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
                style={{ background: `${activeCategory.color}20`, color: activeCategory.color, border: `1px solid ${activeCategory.color}30` }}
              >
                {activeCategory.label.slice(0, 2)}
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {activeCategory.label}
                </h3>
                <p className="text-xs text-muted" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {activeCategory.skills.length} technologies
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-5">
              {activeCategory.skills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={activeCategory.color}
                  delay={i * 0.07}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* All-tech badge cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10"
        >
          <p className="text-center text-xs text-muted mb-5 tracking-widest uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            All technologies I work with
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {Array.from(new Set(categories.flatMap((c) => c.skills.map((s) => s.name)))).map((name, i) => (
              <motion.span
                key={name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="skill-badge px-3 py-1.5 rounded-full text-xs font-medium text-muted cursor-default"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
