"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, GraduationCap, ChevronDown, Cpu, Shield } from "lucide-react";
import { cv } from "@/data/cv";
import Reveal, { StaggerWrap, StaggerChild } from "@/components/Reveal";

type Filter = "all" | "ai-data" | "business-finance";
const FILTERS: { key: Filter; label: string }[] = [
  { key: "all",              label: "All" },
  { key: "ai-data",          label: "AI & Technology" },
  { key: "business-finance", label: "Business & Finance" },
];

function CertCard({ cert, i }: { cert: (typeof cv.certifications)[number]; i: number }) {
  const isAI = cert.category === "ai-data";
  const color   = isAI ? "var(--primary)"   : "var(--secondary)";
  const colorBg = isAI ? "rgba(115,144,114,0.10)" : "rgba(79,111,82,0.08)";
  const colorBdr= isAI ? "rgba(115,144,114,0.2)"  : "rgba(79,111,82,0.2)";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="card p-5 flex flex-col gap-3 hover:scale-[1.02] transition-transform duration-300"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: colorBg, border: `1px solid ${colorBdr}` }}>
          {isAI ? <Cpu size={14} style={{ color }} /> : <Shield size={14} style={{ color }} />}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold leading-snug" style={{ color: "var(--text-h)", fontFamily: "'DM Sans', sans-serif" }}>{cert.name}</h3>
          <p className="text-xs mt-0.5" style={{ color, fontFamily: "'DM Sans', sans-serif" }}>{cert.issuer}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="flex items-center gap-2">
          <span
            className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: "rgba(115,144,114,0.08)", border: "1px solid var(--border)", color: "var(--text-m)", fontFamily: "'DM Sans', sans-serif" }}
          >
            {cert.year}
          </span>
          {cert.number && (
            <span className="text-xs font-mono truncate max-w-[100px]" style={{ color: "var(--text-m)" }}>
              #{cert.number.slice(0, 10)}…
            </span>
          )}
        </div>
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ background: colorBg, color, border: `1px solid ${colorBdr}`, fontFamily: "'DM Sans', sans-serif" }}
        >
          {isAI ? "AI & Tech" : "Business"}
        </span>
      </div>
    </motion.div>
  );
}

function EduAccordion() {
  const [open, setOpen] = useState<string | null>(cv.education[0]?.id ?? null);
  return (
    <div className="space-y-3">
      {cv.education.map(edu => (
        <div key={edu.id} className="card overflow-hidden">
          <button
            className="w-full flex items-center gap-3 p-5 text-left"
            onClick={() => setOpen(open === edu.id ? null : edu.id)}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: edu.current ? "rgba(79,111,82,0.12)" : "rgba(115,144,114,0.08)", border: `1px solid ${edu.current ? "rgba(79,111,82,0.25)" : "var(--border)"}` }}
            >
              <GraduationCap size={14} style={{ color: edu.current ? "var(--secondary)" : "var(--primary)" }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold" style={{ color: "var(--text-h)", fontFamily: "'DM Sans', sans-serif" }}>{edu.institution}</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {edu.current && <span className="tag text-xs">Active</span>}
                  <motion.div animate={{ rotate: open === edu.id ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown size={13} style={{ color: "var(--text-m)" }} />
                  </motion.div>
                </div>
              </div>
              <p className="body-sm text-xs mt-0.5">{edu.period}</p>
            </div>
          </button>

          <AnimatePresence>
            {open === edu.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5" style={{ borderTop: "1px solid var(--border)" }}>
                  <div className="pt-4 space-y-2">
                    {[
                      { k: "Degree",   v: edu.degree },
                      { k: "Location", v: edu.location },
                      { k: "Period",   v: edu.period },
                      ...(edu.grade ? [{ k: "Grade", v: edu.grade }] : []),
                    ].map(r => (
                      <div key={r.k} className="flex gap-3 text-sm">
                        <span className="label text-xs w-20 flex-shrink-0">{r.k}</span>
                        <span style={{ color: "var(--text-b)", fontFamily: "'DM Sans', sans-serif" }}>{r.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function CredentialsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered = filter === "all" ? cv.certifications : cv.certifications.filter(c => c.category === filter);

  const stats = [
    { v: cv.certifications.length,                                             l: "Total Certs" },
    { v: cv.certifications.filter(c => c.category === "ai-data").length,      l: "AI & Tech" },
    { v: cv.certifications.filter(c => c.category === "business-finance").length, l: "Business & Finance" },
    { v: new Set(cv.certifications.map(c => c.issuer)).size,                  l: "Issuing Bodies" },
  ];

  return (
    <div className="min-h-screen pt-16" style={{ background: "var(--bg)" }}>
      {/* Header */}
      <section className="py-20 text-center" style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}>
        <Reveal>
          <p className="label mb-3">Verified Expertise</p>
          <h1 className="heading-xl">Credentials</h1>
          <p className="body-sm mt-4 max-w-md mx-auto">Formal education and professional certifications from globally recognised institutions.</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="flex flex-wrap justify-center gap-8 mt-10">
            {stats.map(s => (
              <div key={s.l} className="text-center">
                <p className="font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.2rem", color: "var(--secondary)" }}>{s.v}</p>
                <p className="body-sm text-xs mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Certifications */}
      <section className="section-gap">
        <div className="container-fluid">
          <Reveal className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div>
              <p className="label mb-1">Earned Credentials</p>
              <h2 className="heading-lg">Certifications</h2>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {FILTERS.map(f => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
                  style={{
                    background: filter === f.key ? "rgba(115,144,114,0.15)" : "transparent",
                    border: `1px solid ${filter === f.key ? "rgba(115,144,114,0.3)" : "var(--border)"}`,
                    color: filter === f.key ? "var(--secondary)" : "var(--text-m)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((c, i) => <CertCard key={c.id} cert={c} i={i} />)}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Education */}
      <section className="section-gap" style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container-fluid">
          <Reveal className="mb-8">
            <p className="label mb-1">Academic Background</p>
            <h2 className="heading-lg">Education Transcripts</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <EduAccordion />
          </Reveal>
          {/* Dual degree callout */}
        </div>
      </section>
    </div>
  );
}
