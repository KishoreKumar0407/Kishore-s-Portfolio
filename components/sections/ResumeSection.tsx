"use client";

import { motion } from "framer-motion";
import { Download, FileText, Eye, Award, Code2, Brain, ExternalLink } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const highlights = [
  { icon: Brain, label: "AI/ML Projects", value: "3 shipped", color: "#8B5CF6" },
  { icon: Code2, label: "Tech Stack", value: "15+ tools", color: "#06B6D4" },
  { icon: Award, label: "Certifications", value: "3 earned", color: "#10B981" },
  { icon: FileText, label: "CGPA", value: "8.48 / 10", color: "#F59E0B" },
];

export default function ResumeSection() {
  return (
    <section id="resume" className="relative py-24 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />

      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Resume"
          title="Download My CV"
          subtitle="A concise one-page overview of my skills, projects, and achievements."
          accent="cyan"
        />

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left — resume card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Resume preview mockup */}
            <motion.div
              whileHover={{ y: -6, rotateZ: 0.5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="glass rounded-3xl border border-primary/20 overflow-hidden shadow-glass"
            >
              {/* Header bar */}
              <div className="bg-gradient-to-r from-primary/30 to-secondary/20 px-8 py-6 border-b border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400/70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                    <div className="w-3 h-3 rounded-full bg-green-400/70" />
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText size={14} className="text-primary-light" />
                    <span className="text-xs text-muted font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      Kishore_K_CV.pdf
                    </span>
                  </div>
                </div>
                <div>
                  <div className="h-6 w-48 rounded bg-white/10 mb-2" />
                  <div className="h-3 w-32 rounded bg-white/6" />
                </div>
              </div>

              {/* Resume preview content (skeleton) */}
              <div className="p-8 space-y-4">
                {[
                  { w: "w-24", label: "SUMMARY" },
                  null,
                  null,
                  { w: "w-20", label: "SKILLS" },
                  null,
                  { w: "w-24", label: "PROJECTS" },
                  null,
                  null,
                  null,
                  { w: "w-28", label: "EDUCATION" },
                  null,
                ].map((item, i) =>
                  item ? (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1 h-3 rounded-full bg-primary/60" />
                      <div className={`h-2 ${item.w} rounded bg-primary/20`} />
                    </div>
                  ) : (
                    <div key={i} className={`h-2 rounded bg-white/6 ${i % 3 === 0 ? "w-full" : i % 3 === 1 ? "w-5/6" : "w-4/6"}`} />
                  )
                )}
              </div>
            </motion.div>

            {/* Floating accent */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 border border-primary/20 shadow-glow-purple"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-foreground font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Updated May 2025
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — CTA content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3
              className="text-3xl font-bold text-foreground mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Get a complete view of{" "}
              <span className="gradient-text-static">my work</span>
            </h3>
            <p
              className="text-muted leading-relaxed mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              My resume covers all projects, technical skills, certifications, and academic
              achievements in one clean document — optimized for ATS and recruiter review.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map(({ icon: Icon, label, value, color }) => (
                <div
                  key={label}
                  className="glass rounded-xl p-4 border border-white/5"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center mb-2"
                    style={{ background: `${color}15` }}
                  >
                    <Icon size={16} style={{ color }} />
                  </div>
                  <div className="text-base font-bold text-foreground" style={{ fontFamily: "'Syne', sans-serif", color }}>
                    {value}
                  </div>
                  <div className="text-xs text-muted" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="/Kishore_K_CV.pdf"
                download
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-white flex-1 shadow-glow-purple"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <Download size={18} />
                Download Resume
              </motion.a>

              <motion.a
                href="https://linkedin.com/in/kishore-k"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-outline flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-foreground"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <ExternalLink size={18} />
                LinkedIn Profile
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
