"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle, Loader2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "kishorekumar04072004@gmail.com",
    href: "mailto:kishorekumar04072004@gmail.com",
    color: "#8B5CF6",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/KishoreKumar0407",
    href: "https://github.com/KishoreKumar0407",
    color: "#06B6D4",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/kishore-k",
    href: "https://linkedin.com/in/kishore-k",
    color: "#10B981",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Chennai, Tamil Nadu, India",
    href: null,
    color: "#F59E0B",
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (form.message.length < 10) e.message = "Message too short";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    // Simulate send
    await new Promise((res) => setTimeout(res, 1800));
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      {/* Background accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          label="Get In Touch"
          title="Let's Work Together"
          subtitle="Open to full-time roles, freelance projects, and collaborations. Let's build something great."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div>
              <h3
                className="text-2xl font-bold text-foreground mb-3"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Ready to hire or collaborate?
              </h3>
              <p
                className="text-muted leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {"I'm"} actively looking for full-time software/AI engineer roles starting July 2026.
                Whether {"it's"} a product role, R&D, or a freelance engagement — {"I'm"} all ears.
              </p>
            </div>

            {/* Status card */}
            <div className="glass rounded-2xl p-5 border border-green-500/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    Currently Available
                  </div>
                  <div className="text-xs text-muted" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    Open to full-time · Starting July 2026
                  </div>
                </div>
              </div>
            </div>

            {/* Contact links */}
            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                <motion.div
                  key={label}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-105"
                    style={{ background: `${color}15`, border: `1px solid ${color}25` }}
                  >
                    <Icon size={17} style={{ color }} />
                  </div>
                  <div>
                    <div className="text-xs text-muted mb-0.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      {label}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-foreground hover:text-primary-light transition-colors"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        {value}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass rounded-3xl p-8 border border-primary/15">
              {status === "sent" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center mb-4">
                    <CheckCircle size={28} className="text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                    Message Sent!
                  </h3>
                  <p className="text-muted text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    Thanks for reaching out. {"I'll"} get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      className="block text-sm font-medium text-foreground/80 mb-2"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-foreground placeholder-muted/50 text-sm outline-none transition-all focus:border-primary/50 focus:bg-white/8 ${
                        errors.name ? "border-red-500/50" : "border-white/10"
                      }`}
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-400 mt-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      className="block text-sm font-medium text-foreground/80 mb-2"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@company.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-foreground placeholder-muted/50 text-sm outline-none transition-all focus:border-primary/50 focus:bg-white/8 ${
                        errors.email ? "border-red-500/50" : "border-white/10"
                      }`}
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400 mt-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      className="block text-sm font-medium text-foreground/80 mb-2"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Message
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Hi Kishore, I'd love to discuss an opportunity..."
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-foreground placeholder-muted/50 text-sm outline-none transition-all focus:border-primary/50 focus:bg-white/8 resize-none ${
                        errors.message ? "border-red-500/50" : "border-white/10"
                      }`}
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-400 mt-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>{errors.message}</p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    whileHover={{ scale: status === "sending" ? 1 : 1.02 }}
                    whileTap={{ scale: status === "sending" ? 1 : 0.98 }}
                    className="w-full btn-primary py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 shadow-glow-purple disabled:opacity-70 disabled:cursor-not-allowed"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
