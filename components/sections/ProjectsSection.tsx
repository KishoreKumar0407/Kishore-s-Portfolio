"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Eye, Star } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const projects = [
  {
    id: 1,
    title: "OptiScan — AI Eye Health Screening",
    description:
      "Real-time eye screening pipeline using MediaPipe Face Mesh + Google Gemini API. Achieved <800ms inference latency on a standard smartphone — no specialist hardware. Automated diagnostic report generation reducing turnaround from hours to seconds.",
    tags: ["AI/ML", "Python", "React", "Computer Vision"],
    tech: ["Python", "Gemini API", "MediaPipe", "OpenCV", "React", "Recharts"],
    github: "https://github.com/KishoreKumar0407/OptiScan-AI",
    live: "https://optiscan-ai.vercel.app",
    gradient: "from-purple-600 to-cyan-500",
    icon: "👁",
    featured: true,
    stats: "<800ms latency",
  },
  {
    id: 2,
    title: "Creative-Box — E-Commerce Platform",
    description:
      "Full-stack e-commerce with JWT auth, real-time inventory, cart system, and role-based admin dashboard. Gemini-powered admin assistant for natural-language stock queries. 50+ product listings with mobile-first responsive UI.",
    tags: ["Full Stack", "AI/ML", "React"],
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Gemini API"],
    github: "https://github.com/KishoreKumar0407/creative-box",
    live: null,
    gradient: "from-cyan-500 to-emerald-500",
    icon: "🛍",
    featured: true,
    stats: "50+ products",
  },
  {
    id: 3,
    title: "Heart Disease Predictor — ML System",
    description:
      "Benchmarked 4 classifiers on UCI Heart Disease dataset. Random Forest achieved 92% accuracy (+8% over baseline). Applied SMOTE for class balancing, improving minority-class recall by 11%. 12-chart EDA report for interpretability.",
    tags: ["AI/ML", "Python"],
    tech: ["Python", "Scikit-learn", "SMOTE", "Pandas", "Seaborn", "Matplotlib"],
    github: "https://github.com/KishoreKumar0407/heart-disease",
    live: null,
    gradient: "from-rose-500 to-orange-500",
    icon: "❤️",
    featured: true,
    stats: "92% accuracy",
  },
  {
    id: 4,
    title: "Spendly — Expense Tracker",
    description:
      "Smart personal finance tracker with category-wise breakdown, monthly trends, budget alerts, and beautiful data visualizations. Real-time sync with cloud backend.",
    tags: ["Full Stack", "React"],
    tech: ["React", "TypeScript", "Recharts", "Supabase", "Tailwind CSS"],
    github: "https://github.com/KishoreKumar0407",
    live: null,
    gradient: "from-green-500 to-teal-500",
    icon: "💰",
    featured: false,
    stats: null,
  },
  {
    id: 5,
    title: "Pronunciation Mistake Detector",
    description:
      "Automatic detection of pronunciation errors using speech recognition and NLP. Provides real-time feedback and suggestions for language learners.",
    tags: ["AI/ML", "Python"],
    tech: ["Python", "Speech Recognition", "NLP", "React"],
    github: "https://github.com/KishoreKumar0407",
    live: null,
    gradient: "from-indigo-500 to-purple-500",
    icon: "🎤",
    featured: false,
    stats: null,
  },
  {
    id: 6,
    title: "AI-Powered Code Explainer",
    description:
      "Paste any code snippet and get a clear, structured explanation powered by Claude. Supports multiple languages with syntax highlighting and step-by-step breakdowns.",
    tags: ["AI/ML", "Full Stack"],
    tech: ["Next.js", "TypeScript", "Anthropic API", "Tailwind CSS"],
    github: "https://github.com/KishoreKumar0407",
    live: null,
    gradient: "from-yellow-500 to-orange-500",
    icon: "💻",
    featured: false,
    stats: null,
  },
];

const filters = ["All", "Full Stack", "AI/ML", "React", "Python"];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filtered = projects.filter(
    (p) => activeFilter === "All" || p.tags.includes(activeFilter)
  );

  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="My Work"
          title="Featured Projects"
          subtitle="Production-ready applications — built, deployed, and battle-tested."
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${
                activeFilter === filter
                  ? "bg-primary text-white shadow-glow-purple"
                  : "glass text-muted hover:text-foreground border border-white/5"
              }`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {filter}
            </motion.button>
          ))}
        </div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onHoverStart={() => setHoveredId(project.id)}
                onHoverEnd={() => setHoveredId(null)}
                whileHover={{ y: -8 }}
                className={`relative glass rounded-3xl overflow-hidden border transition-all duration-300 group ${
                  hoveredId === project.id
                    ? "border-primary/40 shadow-glow-purple"
                    : "border-white/5"
                } ${project.featured ? "md:col-span-1" : ""}`}
              >
                {/* Banner */}
                <div className={`relative h-40 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                  {/* Pattern overlay */}
                  <div className="absolute inset-0 dot-pattern opacity-20" />
                  <div className="absolute inset-0 bg-black/20" />

                  {/* Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl opacity-60 group-hover:scale-110 transition-transform duration-300">
                      {project.icon}
                    </span>
                  </div>

                  {/* Featured badge */}
                  {project.featured && (
                    <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
                      <Star size={10} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-xs text-white/80 font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        Featured
                      </span>
                    </div>
                  )}

                  {/* Stats badge */}
                  {project.stats && (
                    <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
                      <span className="text-xs text-white/90 font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        {project.stats}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="font-bold text-foreground mb-2 text-base leading-snug group-hover:text-primary-light transition-colors"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-sm text-muted leading-relaxed mb-4 line-clamp-3"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 text-xs text-muted"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span
                        className="px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/15 text-xs text-primary-light"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 flex-1 justify-center py-2 rounded-xl glass border border-white/8 text-sm text-muted hover:text-foreground hover:border-primary/30 transition-all"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      <Github size={15} />
                      GitHub
                    </motion.a>
                    {project.live ? (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 flex-1 justify-center py-2 rounded-xl btn-primary text-sm text-white"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        <ExternalLink size={15} />
                        Live Demo
                      </motion.a>
                    ) : (
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        className="flex items-center gap-2 flex-1 justify-center py-2 rounded-xl bg-white/3 border border-white/5 text-sm text-muted/50 cursor-default"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        <Eye size={15} />
                        Coming Soon
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/KishoreKumar0407"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-outline px-8 py-3 rounded-xl font-semibold text-foreground"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            <Github size={18} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
