"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Github, Linkedin, Mail, ArrowDown, Download, Eye, ChevronRight } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/KishoreKumar0407", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/kishore-k", label: "LinkedIn" },
  { icon: Mail, href: "mailto:kishorekumar04072004@gmail.com", label: "Email" },
];

const techBadges = ["React", "Next.js", "Python", "TypeScript", "AI/ML", "Node.js"];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-20"
    >
      {/* Decorative blobs */}
      <div className="absolute top-1/4 left-1/6 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/6 w-96 h-96 bg-secondary/8 rounded-full blur-3xl pointer-events-none" style={{ animationDelay: "2s" }} />

      {/* Grid lines decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Horizontal accent lines */}
        <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
        <div className="absolute bottom-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/10 to-transparent" />
        {/* Vertical accent lines */}
        <div className="absolute top-0 bottom-0 left-1/4 w-px bg-gradient-to-b from-transparent via-primary/8 to-transparent" />
        <div className="absolute top-0 bottom-0 right-1/4 w-px bg-gradient-to-b from-transparent via-primary/8 to-transparent" />
      </div>

      {/* Corner decorations */}
      <div className="absolute top-24 left-8 w-16 h-16 border-l border-t border-primary/20 pointer-events-none" />
      <div className="absolute top-24 right-8 w-16 h-16 border-r border-t border-primary/20 pointer-events-none" />
      <div className="absolute bottom-24 left-8 w-16 h-16 border-l border-b border-secondary/20 pointer-events-none" />
      <div className="absolute bottom-24 right-8 w-16 h-16 border-r border-b border-secondary/20 pointer-events-none" />

      {/* Floating tech badges — desktop only */}
      <div className="absolute inset-0 hidden lg:block pointer-events-none overflow-hidden">
        {techBadges.map((badge, i) => {
          const positions = [
            { top: "15%", left: "5%" },
            { top: "25%", right: "4%" },
            { top: "60%", left: "3%" },
            { top: "70%", right: "5%" },
            { top: "80%", left: "12%" },
            { top: "45%", right: "3%" },
          ];
          const pos = positions[i];
          return (
            <motion.div
              key={badge}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5 + i * 0.15, duration: 0.4 }}
              style={{
                position: "absolute",
                ...pos,
                animation: `float ${5 + i * 0.7}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
              className="glass px-3 py-1.5 rounded-full text-xs font-mono text-primary-light border border-primary/20"
            >
              {badge}
            </motion.div>
          );
        })}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm mb-8 border border-primary/20"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-muted">Available for full-time roles · </span>
          <span className="text-primary-light font-medium">Starting July 2026</span>
          <ChevronRight size={14} className="text-primary-light" />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-6xl md:text-8xl font-bold mb-4 leading-none tracking-tight"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          <span className="text-foreground">Hi, {"I'm"} </span>
          <br />
          <span className="gradient-text">Kishore K</span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-xl md:text-2xl text-muted mb-6 h-10 flex items-center justify-center gap-2"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          <span className="text-secondary">&gt;</span>
          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2000,
              "AI/ML Engineer",
              2000,
              "React & Next.js Expert",
              2000,
              "Python Developer",
              2000,
              "Software Engineer",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-foreground/90"
          />
          <span className="w-0.5 h-6 bg-primary animate-pulse" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-base md:text-lg text-muted max-w-2xl mx-auto leading-relaxed mb-10"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Building{" "}
          <span className="text-primary-light font-medium">AI-powered applications</span> that
          solve real problems. 3 production projects shipped — from real-time eye screening
          systems to intelligent e-commerce platforms.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white shadow-glow-purple"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            <Eye size={18} />
            View Projects
          </motion.button>

          <motion.a
            href="/Kishore_K_CV.pdf"
            download
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-outline flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-foreground"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            <Download size={18} />
            Download CV
          </motion.a>

          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-muted hover:text-foreground border border-white/10 hover:border-white/20 transition-all"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            <Mail size={18} />
            Contact Me
          </motion.button>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex justify-center gap-4 mb-16"
        >
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 glass rounded-xl flex items-center justify-center text-muted hover:text-primary-light hover:border-primary/40 transition-all group"
              title={label}
            >
              <Icon size={18} className="group-hover:scale-110 transition-transform" />
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted/60 tracking-widest uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            scroll down
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={16} className="text-primary/60" />
          </motion.div>
        </motion.div>
      </div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-0 right-0 hidden md:flex justify-center gap-10"
      >
        {[
          { value: "3+", label: "Production Projects" },
          { value: "92%", label: "ML Accuracy Achieved" },
          { value: "<800ms", label: "Inference Latency" },
          { value: "8.48", label: "CGPA Score" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div
              className="text-2xl font-bold gradient-text-static"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {stat.value}
            </div>
            <div className="text-xs text-muted mt-0.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
