"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2, Heart, ArrowUp } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/KishoreKumar0407", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/kishore-k", label: "LinkedIn" },
  { icon: Mail, href: "mailto:kishorekumar04072004@gmail.com", label: "Email" },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8 px-6">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Code2 size={16} className="text-primary-light" />
              </div>
              <span
                className="font-display font-bold text-xl gradient-text-static"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Kishore<span className="text-secondary">.</span>
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Full Stack Developer & AI Engineer based in Chennai, India.
              Building production-ready software since 2022.
            </p>
            <div className="flex items-center gap-1 text-xs text-muted" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span>Available · July 2026</span>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-5" style={{ fontFamily: "'Syne', sans-serif" }}>
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm text-muted hover:text-primary-light transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-5" style={{ fontFamily: "'Syne', sans-serif" }}>
              Connect
            </h4>
            <div className="flex gap-3 mb-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-muted hover:text-primary-light hover:border-primary/30 transition-all"
                  title={label}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
            <p className="text-xs text-muted" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              kishorekumar04072004@gmail.com
              <br />
              Chennai, Tamil Nadu, India
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-xs text-muted flex items-center gap-1.5"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            © 2025 Kishore K. Built with{" "}
            <Heart size={12} className="text-red-400 fill-red-400" /> using{" "}
            <span className="text-primary-light">Next.js</span> &{" "}
            <span className="text-secondary">Tailwind CSS</span>
          </p>

          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-xs text-muted hover:text-foreground glass px-4 py-2 rounded-xl border border-white/5 hover:border-primary/20 transition-all"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            <ArrowUp size={13} />
            Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
