"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import {
  Code2, Brain, Layers, Target, MapPin, GraduationCap, Zap, Award
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const stats = [
  { value: 3, suffix: "+", label: "Projects Shipped", icon: Layers, color: "#8B5CF6" },
  { value: 15, suffix: "+", label: "Technologies", icon: Code2, color: "#06B6D4" },
  { value: 3, suffix: "", label: "Certifications", icon: Award, color: "#10B981" },
  { value: 92, suffix: "%", label: "ML Accuracy", icon: Brain, color: "#F59E0B" },
];

const highlights = [
  {
    icon: Code2,
    title: "Full Stack Development",
    desc: "End-to-end apps with React, Next.js, Node.js, and Supabase — from design to production deployment on Vercel.",
    color: "#8B5CF6",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    desc: "Real-time computer vision systems, predictive ML models, and Gemini API integrations with sub-second latency.",
    color: "#06B6D4",
  },
  {
    icon: Zap,
    title: "Performance Focus",
    desc: "Optimizing for speed first — <800ms inference, mobile-first responsive UIs, and production-grade architecture.",
    color: "#10B981",
  },
  {
    icon: Target,
    title: "Problem Solver",
    desc: "HackerRank certified problem solver with strong DSA foundations and practical engineering mindset.",
    color: "#F59E0B",
  },
];

export default function AboutSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="relative py-24 px-6">
      {/* Subtle background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="About Me"
          title="Who I Am"
          subtitle="A final-year IT student who ships real products — not just demos."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main card */}
            <div className="glass rounded-3xl p-8 border border-primary/15 relative overflow-hidden">
              {/* Gradient accent corner */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

              {/* Avatar placeholder */}
              <div className="relative z-10 flex flex-col items-center text-center mb-8">
                <div className="relative mb-4">
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-glow-purple bg-gradient-to-br from-primary to-secondary">
                    <Image
                      src="/avatar.jpg"
                      alt="Kishore K"
                      fill
                      sizes="96px"
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-green-400 border-2 border-background z-10" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Kishore K
                </h3>
                <p className="text-primary-light text-sm font-medium" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  Full Stack & AI Engineer
                </p>
              </div>

              {/* Info rows */}
              <div className="relative z-10 space-y-3">
                {[
                  { icon: MapPin, label: "Location", value: "Chennai, India" },
                  { icon: GraduationCap, label: "Degree", value: "B.Tech IT · CGPA 8.48" },
                  { icon: Target, label: "Available", value: "Full-time · July 2026" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className="text-primary-light" />
                    </div>
                    <div>
                      <div className="text-xs text-muted" style={{ fontFamily: "'DM Sans', sans-serif" }}>{label}</div>
                      <div className="text-sm font-medium text-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating accent cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-6 -right-6 glass rounded-2xl p-4 border border-secondary/20 shadow-glow-cyan"
            >
              <div className="text-2xl font-bold gradient-text-static" style={{ fontFamily: "'Syne', sans-serif" }}>
                8.48
              </div>
              <div className="text-xs text-muted" style={{ fontFamily: "'DM Sans', sans-serif" }}>CGPA</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, delay: 1 }}
              className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 border border-primary/20 shadow-glow-purple"
            >
              <div className="text-2xl font-bold gradient-text-static" style={{ fontFamily: "'Syne', sans-serif" }}>
                3+
              </div>
              <div className="text-xs text-muted" style={{ fontFamily: "'DM Sans', sans-serif" }}>Live Apps</div>
            </motion.div>
          </motion.div>

          {/* Right — text + highlights */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="text-muted leading-relaxed text-base mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {"I'm"} a final-year B.Tech IT student at Kalasalingam University, Chennai, with a
              deep passion for building software that actually works in production. {"I've"} shipped{" "}
              <span className="text-primary-light font-medium">3 end-to-end projects</span> —
              including a real-time AI eye screening system, an intelligent e-commerce platform,
              and a cardiac risk prediction model — all publicly available on GitHub.
            </p>
            <p
              className="text-muted leading-relaxed text-base mb-10"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              My stack spans <span className="text-secondary font-medium">React, Next.js, Python, and modern AI APIs</span>,
              and I hold certifications from DeepLearning.AI and Microsoft Azure. I care deeply
              about performance, clean architecture, and shipping things that matter.
            </p>

            {/* Highlights grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="glass rounded-2xl p-4 border border-white/5 card-hover group"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: `${item.color}20` }}
                  >
                    <item.icon size={18} style={{ color: item.color }} />
                  </div>
                  <h4 className="font-semibold text-foreground text-sm mb-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {item.title}
                  </h4>
                  <p className="text-xs text-muted leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20"
        >
          {stats.map(({ value, suffix, label, icon: Icon, color }) => (
            <motion.div
              key={label}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 text-center border border-white/5 group card-hover"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}
              >
                <Icon size={22} style={{ color }} />
              </div>
              <div
                className="text-4xl font-bold mb-1"
                style={{ fontFamily: "'Syne', sans-serif", color }}
              >
                {inView ? <CountUp end={value} duration={2.5} suffix={suffix} /> : `0${suffix}`}
              </div>
              <div className="text-sm text-muted" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
