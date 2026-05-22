"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award, Calendar, MapPin } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const timelineItems = [
  {
    type: "education",
    icon: GraduationCap,
    color: "#8B5CF6",
    title: "B.Tech Information Technology",
    org: "Kalasalingam University",
    location: "Tamil Nadu, India",
    period: "2022 — May 2026",
    description:
      "Final-year student with CGPA 8.48/10. Relevant coursework in Data Structures & Algorithms, Machine Learning, DBMS, Web Technologies, and Operating Systems.",
    tags: ["DSA", "Machine Learning", "DBMS", "Web Tech"],
    current: true,
  },
  {
    type: "cert",
    icon: Award,
    color: "#06B6D4",
    title: "ML Specialization — DeepLearning.AI",
    org: "Coursera · Andrew Ng",
    location: "Online",
    period: "2024",
    description:
      "Completed supervised learning, neural networks, and ML system design modules. Covered regression, classification, deep learning, and practical ML deployment.",
    tags: ["Supervised Learning", "Neural Networks", "System Design"],
    current: false,
  },
  {
    type: "cert",
    icon: Award,
    color: "#10B981",
    title: "Azure AI Fundamentals (AI-900)",
    org: "Microsoft Certified",
    location: "Online",
    period: "2024",
    description:
      "Verified credential covering ML workloads on Azure, Computer Vision, Natural Language Processing, and Conversational AI solutions.",
    tags: ["Azure ML", "Computer Vision", "NLP", "Azure AI"],
    current: false,
  },
  {
    type: "project",
    icon: Briefcase,
    color: "#F59E0B",
    title: "OptiScan AI — Production Launch",
    org: "Personal Project",
    location: "Vercel · Chennai",
    period: "2024",
    description:
      "Shipped OptiScan to production on Vercel — a real-time AI eye screening system achieving <800ms inference latency using MediaPipe and Gemini API. Full clinician dashboard with Recharts.",
    tags: ["Shipped to Production", "AI/ML", "React", "Vercel"],
    current: false,
  },
  {
    type: "cert",
    icon: Award,
    color: "#EC4899",
    title: "HackerRank Problem Solving (Intermediate)",
    org: "HackerRank",
    location: "Online",
    period: "2023",
    description:
      "Certified intermediate-level algorithmic proficiency in data structures (arrays, trees, graphs, heaps) and complexity analysis.",
    tags: ["DSA", "Algorithms", "Problem Solving"],
    current: false,
  },
];

const typeColors = {
  education: "#8B5CF6",
  cert: "#06B6D4",
  project: "#F59E0B",
};

const typeLabels = {
  education: "Education",
  cert: "Certification",
  project: "Milestone",
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="Journey"
          title="Experience & Education"
          subtitle="The path that brought me here — education, certifications, and milestones."
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px md:transform md:-translate-x-px bg-gradient-to-b from-primary/50 via-secondary/30 to-transparent" />

          <div className="space-y-10">
            {timelineItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`relative flex gap-6 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content card */}
                <div
                  className={`flex-1 ml-12 md:ml-0 ${
                    i % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <motion.div
                    whileHover={{ y: -4 }}
                    className={`glass rounded-2xl p-6 border transition-all duration-300 ${
                      item.current
                        ? "border-primary/30 shadow-glow-purple"
                        : "border-white/5 hover:border-primary/20"
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                            style={{
                              background: `${typeColors[item.type as keyof typeof typeColors]}15`,
                              color: typeColors[item.type as keyof typeof typeColors],
                              border: `1px solid ${typeColors[item.type as keyof typeof typeColors]}25`,
                              fontFamily: "'JetBrains Mono', monospace",
                            }}
                          >
                            {typeLabels[item.type as keyof typeof typeLabels]}
                          </span>
                          {item.current && (
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-green-500/15 text-green-400 border border-green-500/20 font-semibold"
                              style={{ fontFamily: "'DM Sans', sans-serif" }}>
                              Current
                            </span>
                          )}
                        </div>
                        <h3
                          className="font-bold text-foreground text-base leading-snug"
                          style={{ fontFamily: "'Syne', sans-serif" }}
                        >
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-4 mb-3 text-xs text-muted">
                      <span className="flex items-center gap-1.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        <Briefcase size={12} style={{ color: item.color }} />
                        {item.org}
                      </span>
                      <span className="flex items-center gap-1.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        <MapPin size={12} className="text-muted" />
                        {item.location}
                      </span>
                      <span className="flex items-center gap-1.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        <Calendar size={12} className="text-muted" />
                        {item.period}
                      </span>
                    </div>

                    <p className="text-sm text-muted leading-relaxed mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      {item.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg text-xs"
                          style={{
                            background: `${item.color}10`,
                            color: item.color,
                            border: `1px solid ${item.color}20`,
                            fontFamily: "'JetBrains Mono', monospace",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Center dot */}
                <div className="absolute left-6 md:left-1/2 md:transform md:-translate-x-1/2 top-7 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 + 0.3, type: "spring" }}
                    className="w-10 h-10 rounded-full flex items-center justify-center border-2"
                    style={{
                      background: `${item.color}20`,
                      borderColor: item.color,
                      boxShadow: `0 0 15px ${item.color}40`,
                    }}
                  >
                    <item.icon size={16} style={{ color: item.color }} />
                  </motion.div>
                </div>

                {/* Empty spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
