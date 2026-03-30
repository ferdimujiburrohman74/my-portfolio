"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail, Phone, MapPin, Send, MessageCircle,
  CheckCircle2, Loader2, Instagram, Linkedin, Download,
} from "lucide-react";
import { cv } from "@/data/cv";
import Reveal, { StaggerWrap, StaggerChild } from "@/components/Reveal";

type FormState = { name: string; email: string; subject: string; message: string };

const contactCards = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: cv.phone,
    href: cv.waLink,
    cta: "Chat Now",
    color: "#25D366",
    bg: "rgba(37,211,102,0.08)",
    border: "rgba(37,211,102,0.2)",
  },
  {
    icon: Mail,
    label: "Email",
    value: cv.email,
    href: `mailto:${cv.email}`,
    cta: "Send Email",
    color: "var(--secondary)",
    bg: "rgba(79,111,82,0.08)",
    border: "rgba(79,111,82,0.2)",
  },
  {
    icon: MapPin,
    label: "Location",
    value: cv.location,
    href: null,
    cta: null,
    color: "var(--primary)",
    bg: "rgba(115,144,114,0.08)",
    border: "rgba(115,144,114,0.18)",
  },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: cv.instagram, handle: "@ferdimujiburrohman" },
  { icon: Linkedin,  label: "LinkedIn",  href: cv.linkedin,  handle: "ferdimujiburrohman" },
];

export default function ContactPage() {
  const [form, setForm]     = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise(r => setTimeout(r, 1600));
    setStatus("sent");
  };

  const inputBase: React.CSSProperties = {
    width: "100%",
    padding: "11px 15px",
    borderRadius: "12px",
    border: "1px solid var(--border)",
    background: "var(--bg)",
    color: "var(--text-b)",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.875rem",
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  return (
    <div className="min-h-screen pt-16" style={{ background: "var(--bg)" }}>
      {/* Header */}
      <section
        className="py-20 text-center"
        style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}
      >
        <Reveal>
          <p className="label mb-3">Let&apos;s Connect</p>
          <h1 className="heading-xl">Get In Touch</h1>
          <p className="body-sm mt-4 max-w-md mx-auto">
            Open to internships, collaborations, and freelance projects. Reach out — I respond fast.
          </p>
        </Reveal>
      </section>

      <section className="section-gap">
        <div className="container-fluid">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Left column */}
            <div className="lg:col-span-2 space-y-4">
              <StaggerWrap>
                {/* Contact cards */}
                {contactCards.map(card => (
                  <StaggerChild key={card.label}>
                    <div className="card p-5 flex gap-4 items-start">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: card.bg, border: `1px solid ${card.border}` }}
                      >
                        <card.icon size={16} style={{ color: card.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="label text-xs mb-1">{card.label}</p>
                        <p
                          className="text-sm font-medium mb-1.5 truncate"
                          style={{ color: "var(--text-b)", fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {card.value}
                        </p>
                        {card.href && card.cta && (
                          <a
                            href={card.href}
                            target={card.href.startsWith("http") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            className="text-xs font-semibold transition-opacity hover:opacity-70"
                            style={{ color: card.color }}
                          >
                            {card.cta} →
                          </a>
                        )}
                      </div>
                    </div>
                  </StaggerChild>
                ))}

                {/* Social links */}
                <StaggerChild>
                  <div className="card p-5">
                    <p className="label text-xs mb-3">Social Media</p>
                    <div className="flex flex-col gap-3">
                      {socials.map(s => (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 group"
                        >
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                            style={{ background: "rgba(115,144,114,0.1)", border: "1px solid var(--border)" }}
                          >
                            <s.icon size={14} style={{ color: "var(--primary)" }} />
                          </div>
                          <div>
                            <p className="text-xs font-semibold" style={{ color: "var(--text-h)", fontFamily: "'DM Sans', sans-serif" }}>
                              {s.label}
                            </p>
                            <p className="body-sm text-xs">{s.handle}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </StaggerChild>

                {/* WhatsApp CTA */}
                <StaggerChild>
                  <a
                    href={cv.waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-[1.02] hover:opacity-90"
                    style={{ background: "#25D366", color: "#fff" }}
                  >
                    <MessageCircle size={16} /> Chat on WhatsApp
                  </a>
                </StaggerChild>

                {/* Resume download */}
                <StaggerChild>
                  <a
                    href="/resume.pdf"
                    download
                    className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-[1.02]"
                    style={{
                      background: "transparent",
                      border: "1.5px solid var(--primary)",
                      color: "var(--secondary)",
                    }}
                  >
                    <Download size={15} /> Download Resume
                  </a>
                </StaggerChild>
              </StaggerWrap>

              {/* Availability badge */}
              <Reveal delay={0.35}>
                <div
                  className="rounded-xl p-4 flex items-center gap-3"
                  style={{ background: "rgba(79,111,82,0.07)", border: "1px solid rgba(79,111,82,0.18)" }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0 animate-pulse"
                    style={{ background: "var(--secondary)" }}
                  />
                  <p className="text-sm" style={{ color: "var(--text-b)", fontFamily: "'DM Sans', sans-serif" }}>
                    <span className="font-semibold" style={{ color: "var(--secondary)" }}>Available</span> for internships, part-time &amp; freelance opportunities.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right: Contact form */}
            <Reveal dir="right" className="lg:col-span-3">
              <div className="card p-7 md:p-9">
                <h2 className="heading-md text-2xl mb-6">Send a Message</h2>

                {status === "sent" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-14 gap-4 text-center"
                  >
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center"
                      style={{ background: "rgba(79,111,82,0.12)", border: "1px solid rgba(79,111,82,0.25)" }}
                    >
                      <CheckCircle2 size={28} style={{ color: "var(--secondary)" }} />
                    </div>
                    <h3 className="heading-md text-xl">Message Sent!</h3>
                    <p className="body-sm max-w-xs">Thank you for reaching out. I&apos;ll get back to you as soon as possible.</p>
                    <button
                      onClick={() => { setStatus("idle"); setForm({ name: "", email: "", subject: "", message: "" }); }}
                      className="text-sm font-semibold mt-2 transition-opacity hover:opacity-70"
                      style={{ color: "var(--secondary)" }}
                    >
                      Send another →
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label className="label text-xs block mb-1.5">Full Name *</label>
                        <input
                          type="text" name="name" required value={form.name} onChange={handleChange}
                          placeholder="Your name" style={inputBase}
                          onFocus={e => (e.target.style.borderColor = "rgba(79,111,82,0.5)")}
                          onBlur={e  => (e.target.style.borderColor = "var(--border)")}
                        />
                      </div>
                      {/* Email */}
                      <div>
                        <label className="label text-xs block mb-1.5">Email *</label>
                        <input
                          type="email" name="email" required value={form.email} onChange={handleChange}
                          placeholder="your@email.com" style={inputBase}
                          onFocus={e => (e.target.style.borderColor = "rgba(79,111,82,0.5)")}
                          onBlur={e  => (e.target.style.borderColor = "var(--border)")}
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="label text-xs block mb-1.5">Subject *</label>
                      <select
                        name="subject" required value={form.subject} onChange={handleChange}
                        style={{ ...inputBase, appearance: "none" }}
                        onFocus={e => (e.target.style.borderColor = "rgba(79,111,82,0.5)")}
                        onBlur={e  => (e.target.style.borderColor = "var(--border)")}
                      >
                        <option value="" disabled>Select a topic…</option>
                        <option>Job Opportunity</option>
                        <option>Internship</option>
                        <option>Collaboration</option>
                        <option>Freelance Project</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="label text-xs block mb-1.5">Message *</label>
                      <textarea
                        name="message" required rows={5} value={form.message} onChange={handleChange}
                        placeholder="Tell me what you have in mind…"
                        style={{ ...inputBase, resize: "vertical", minHeight: 120 }}
                        onFocus={e => (e.target.style.borderColor = "rgba(79,111,82,0.5)")}
                        onBlur={e  => (e.target.style.borderColor = "var(--border)")}
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn-primary w-full justify-center py-3.5 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {status === "sending"
                        ? <><Loader2 size={15} className="animate-spin" /> Sending…</>
                        : <><Send size={14} /> Send Message</>
                      }
                    </button>

                    <p className="body-sm text-xs text-center">
                      Prefer direct contact? Use WhatsApp or email above.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        className="py-14"
        style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)" }}
      >
        <div className="container-fluid text-center">
          <Reveal>
            <h2 className="heading-lg mb-4">Ready to work together?</h2>
            <p className="body-sm mb-7 max-w-sm mx-auto">
              I&apos;m open to internships, collaborative projects, and professional opportunities.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href={cv.waLink} target="_blank" rel="noopener noreferrer"
                className="btn-primary" style={{ background: "#25D366" }}>
                <MessageCircle size={15} /> WhatsApp Me
              </a>
              <a href={`mailto:${cv.email}`} className="btn-outline">
                <Mail size={14} /> Email Me
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
