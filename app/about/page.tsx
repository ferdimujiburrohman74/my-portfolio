"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { GraduationCap, Briefcase, Users, MapPin, Target, Lightbulb, TrendingUp, CheckCircle2, ChevronDown } from "lucide-react";
import { cv } from "@/data/cv";
import Reveal, { StaggerWrap, StaggerChild } from "@/components/Reveal";

/* ── Skill bar (TIDAK DIUBAH SAMA SEKALI) ─────────── */
function SkillBar({ name, level, i }: { name: string; level: number; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between">
        <span className="text-sm font-medium" style={{ color: "var(--text-b)", fontFamily: "'DM Sans', sans-serif" }}>{name}</span>
        <span className="text-xs font-semibold" style={{ color: "var(--secondary)" }}>{level}%</span>
      </div>
      <div className="skill-track">
        <motion.div
          className="skill-fill"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: level / 100 } : {}}
          transition={{ duration: 1.1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

/* ── Timeline item (DIPERBARUI MENJADI INTERAKTIF) ── */
function TLItem({
  id, icon: Icon, title, subtitle, meta, period, active, badge, data, isOpen, onToggle
}: {
  id: string; icon: React.ElementType; title: string; subtitle: string;
  meta?: string; period: string; active?: boolean; badge?: string;
  data?: any; isOpen?: boolean; onToggle?: () => void;
}) {
  const isExpandable = data && (data.situation || data.action || (data.achievements && data.achievements.length > 0));

  return (
    <div className="relative flex gap-4 pb-8 last:pb-0">
      <div className="tl-line" />
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${isExpandable ? "cursor-pointer transition-transform hover:scale-110" : ""}`}
        onClick={isExpandable ? onToggle : undefined}
        style={{
          background: active ? "rgba(79,111,82,0.15)" : "rgba(115,144,114,0.1)",
          border: `1.5px solid ${active ? "rgba(79,111,82,0.3)" : "rgba(115,144,114,0.2)"}`,
        }}
      >
        <Icon size={13} style={{ color: active ? "var(--secondary)" : "var(--primary)" }} />
      </div>
      <div className="flex-1 min-w-0 pt-0.5">
        <div 
          className={`flex flex-wrap items-start justify-between gap-1 mb-0.5 ${isExpandable ? "cursor-pointer group" : ""}`}
          onClick={isExpandable ? onToggle : undefined}
        >
          <span className={`font-semibold text-sm flex items-center gap-1.5 ${isExpandable ? "group-hover:text-[var(--secondary)] transition-colors" : ""}`} style={{ color: "var(--text-h)", fontFamily: "'DM Sans', sans-serif" }}>
            {title}
            {isExpandable && (
              <ChevronDown size={14} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} style={{ color: "var(--text-m)" }} />
            )}
          </span>
          <span className="body-sm text-xs flex-shrink-0">{period}</span>
        </div>
        <p 
          className={`text-xs font-semibold mb-1 ${isExpandable ? "cursor-pointer" : ""}`} 
          onClick={isExpandable ? onToggle : undefined} 
          style={{ color: "var(--secondary)", fontFamily: "'DM Sans', sans-serif" }}
        >
          {subtitle}
        </p>
        {meta && <div className="flex items-center gap-1 body-sm text-xs"><MapPin size={9} />{meta}</div>}
        {badge && <span className="tag mt-1.5 inline-flex text-xs">{badge}</span>}

        {/* --- AREA EXPANDABLE S-A-R --- */}
        <AnimatePresence>
          {isOpen && isExpandable && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-3 border-t space-y-4" style={{ borderColor: "var(--border)" }}>
                {data.situation && (
                  <div className="flex gap-3">
                    <div className="mt-0.5 flex-shrink-0"><Target size={13} style={{ color: "var(--primary)" }} /></div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: "var(--text-m)" }}>Situation</p>
                      <p className="text-xs leading-relaxed" style={{ color: "var(--text-b)" }}>{data.situation}</p>
                    </div>
                  </div>
                )}
                {data.action && (
                  <div className="flex gap-3">
                    <div className="mt-0.5 flex-shrink-0"><Lightbulb size={13} style={{ color: "var(--secondary)" }} /></div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: "var(--text-m)" }}>Action</p>
                      <p className="text-xs leading-relaxed" style={{ color: "var(--text-b)" }}>{data.action}</p>
                    </div>
                  </div>
                )}
                {data.result && (
                  <div className="flex gap-3">
                    <div className="mt-0.5 flex-shrink-0"><TrendingUp size={13} style={{ color: "#6b8f71" }} /></div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: "var(--text-m)" }}>Result</p>
                      <p className="text-xs leading-relaxed" style={{ color: "var(--text-b)" }}>{data.result}</p>
                    </div>
                  </div>
                )}
                {data.achievements && data.achievements.length > 0 && (
                  <div className="mt-3 bg-[rgba(115,144,114,0.05)] p-4 rounded-xl border" style={{ borderColor: "var(--border)" }}>
                    <p className="text-[11px] font-bold uppercase tracking-wider mb-2.5" style={{ color: "var(--text-m)" }}>Key Achievements</p>
                    <ul className="space-y-2">
                      {data.achievements.map((ach: string, i: number) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs" style={{ color: "var(--text-b)" }}>
                          <CheckCircle2 size={13} className="mt-0.5 flex-shrink-0" style={{ color: "var(--secondary)" }} />
                          <span className="leading-relaxed">{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function AboutPage() {
  // State untuk melacak item mana yang terbuka (Hanya 1 yang bisa terbuka)
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen pt-16" style={{ background: "var(--bg)" }}>
      {/* Header (TIDAK DIUBAH) */}
      <section className="py-20 text-center" style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}>
        <Reveal>
          <p className="label mb-3">Get to Know Me</p>
          <h1 className="heading-xl">About Me</h1>
        </Reveal>
      </section>

      {/* Bio + identity card (TIDAK DIUBAH) */}
      <section className="section-gap">
        <div className="container-fluid">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <Reveal dir="left">
              <div className="card p-7 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 rounded-bl-full pointer-events-none" style={{ background: "radial-gradient(circle at top right, rgba(115,144,114,0.15), transparent 70%)" }} />
                <div className="flex items-center gap-4 mb-7">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, rgba(115,144,114,0.2), rgba(79,111,82,0.1))",
                      border: "1.5px solid rgba(115,144,114,0.3)",
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "var(--secondary)",
                    }}
                  >
                    FM
                  </div>
                  <div>
                    <h2 className="heading-md text-xl">{cv.name}</h2>
                    <p className="body-sm mt-0.5">{cv.title}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { k: "Location",  v: cv.location },
                    { k: "Email",     v: cv.email },
                    { k: "Phone",     v: cv.phone },
                    { k: "Degree 1",  v: "S1 Business Administration" },
                    { k: "Degree 2",  v: "S1 Electrical Engineering" },
                    { k: "Status",    v: "Open to Opportunities" },
                  ].map(row => (
                    <div key={row.k} className="flex gap-3 text-sm py-2" style={{ borderBottom: "1px solid var(--border)" }}>
                      <span className="w-24 flex-shrink-0 label text-xs">{row.k}</span>
                      <span className="font-medium" style={{ color: "var(--text-b)", fontFamily: "'DM Sans', sans-serif" }}>{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal dir="right">
              <p className="label mb-3">My Story</p>
              <h2 className="heading-lg mb-5">
                Where <em>Finance</em>
                <br />Meets <em>Engineering</em>
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-b)", fontFamily: "'DM Sans', sans-serif" }}>
                {cv.summary}
              </p>
              <div className="flex flex-wrap gap-2 mt-5">
                {cv.skills.soft.map(s => <span key={s} className="tag">{s}</span>)}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Skills (TIDAK DIUBAH) */}
      <section className="section-gap" style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container-fluid">
          <Reveal className="text-center mb-12">
            <p className="label mb-2">Capabilities</p>
            <h2 className="heading-lg">Skills &amp; Proficiencies</h2>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <Reveal dir="left" delay={0.1}>
              <div className="card p-7">
                <h3 className="heading-md text-xl mb-6">Hard Skills</h3>
                <div className="space-y-5">
                  {cv.skills.hard.map((s, i) => <SkillBar key={s.name} name={s.name} level={s.level} i={i} />)}
                </div>
              </div>
            </Reveal>
            <Reveal dir="right" delay={0.15}>
              <div className="card p-7">
                <h3 className="heading-md text-xl mb-6">Soft Skills</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cv.skills.soft.map(s => (
                    <div
                      key={s}
                      className="flex items-center gap-2.5 px-4 py-3 rounded-xl"
                      style={{ background: "rgba(115,144,114,0.08)", border: "1px solid rgba(115,144,114,0.15)" }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--secondary)" }} />
                      <span className="text-sm font-medium" style={{ color: "var(--text-b)", fontFamily: "'DM Sans', sans-serif" }}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Combined Timeline (DIPERBARUI) */}
      <section className="section-gap">
        <div className="container-fluid">
          <Reveal className="text-center mb-12">
            <p className="label mb-2">My Journey</p>
            <h2 className="heading-lg">Education &amp; Experience</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto items-start">
            {/* Kolom Kiri: Education */}
            <Reveal dir="left" delay={0.1}>
              <h3 className="heading-md text-xl mb-6 flex items-center gap-2">
                <GraduationCap size={20} style={{ color: "var(--secondary)" }} /> Education
              </h3>
              <div className="relative pl-0">
                {cv.education.map(e => (
                  <TLItem
                    key={e.id}
                    id={e.id}
                    icon={GraduationCap}
                    title={e.institution}
                    subtitle={e.degree}
                    meta={e.location}
                    period={e.period}
                    active={e.current}
                    badge={e.current ? "Currently Enrolled" : e.grade ? `Grade: ${e.grade}` : undefined}
                    data={e}
                    isOpen={openId === e.id}
                    onToggle={() => handleToggle(e.id)}
                  />
                ))}
              </div>
            </Reveal>

            {/* Kolom Kanan: Experience DAN Organisation */}
            <Reveal dir="right" delay={0.15}>
              
              {/* Bagian Experience */}
              <h3 className="heading-md text-xl mb-6 flex items-center gap-2">
                <Briefcase size={20} style={{ color: "var(--secondary)" }} /> Experience
              </h3>
              <div className="relative pl-0 mb-10">
                {cv.experience.map(e => (
                  <TLItem
                    key={e.id}
                    id={e.id}
                    icon={Briefcase}
                    title={e.company}
                    subtitle={e.role}
                    meta={e.location}
                    period={e.period}
                    active={e.period.includes("Present")}
                    data={e}
                    isOpen={openId === e.id}
                    onToggle={() => handleToggle(e.id)}
                  />
                ))}
              </div>

              {/* Bagian Organisation (DIPISAHKAN DARI EXPERIENCE SESUAI PERMINTAAN) */}
              <h3 className="heading-md text-xl mb-6 flex items-center gap-2">
                <Users size={20} style={{ color: "var(--secondary)" }} /> Organisational Leadership
              </h3>
              <div className="relative pl-0">
                <TLItem
                  id="maduscha"
                  icon={Users}
                  title={cv.organization.name}
                  subtitle={cv.organization.role}
                  meta="Organisation"
                  period="Active"
                  active
                  data={cv.organization}
                  isOpen={openId === "maduscha"}
                  onToggle={() => handleToggle("maduscha")}
                />
              </div>

            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}