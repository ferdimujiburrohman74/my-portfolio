"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowRight, Download, ChevronRight, ChevronLeft, Mail, MessageCircle, ImageIcon } from "lucide-react";
import { cv } from "@/data/cv";
import Reveal, { StaggerWrap, StaggerChild } from "@/components/Reveal";

/* ── Typing hook ──────────────────────────────────── */
function useTyping(texts: string[], speed = 55, pause = 1900) {
  const [text, setText] = useState("");
  const [ri, setRi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const cur = texts[ri];
    let t: ReturnType<typeof setTimeout>;
    if (!del && ci < cur.length)   t = setTimeout(() => setCi(c => c + 1), speed);
    else if (!del && ci === cur.length) t = setTimeout(() => setDel(true), pause);
    else if (del  && ci > 0)       t = setTimeout(() => setCi(c => c - 1), speed / 2);
    else { setDel(false); setRi(r => (r + 1) % texts.length); }
    setText(cur.slice(0, ci));
    return () => clearTimeout(t);
  }, [ci, del, ri, texts, speed, pause]);

  return text;
}

/* ── Interactive Experience Carousel (Split-Screen) ── */
function ExperienceCarousel() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  const experiences = cv.experience;

  const go = (d: number) => {
    setDir(d);
    setIdx(i => (i + d + experiences.length) % experiences.length);
  };

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 50 : -50 }),
    center: { opacity: 1, x: 0 },
    exit:  (d: number) => ({ opacity: 0, x: d > 0 ? -50 : 50 }),
  };

  const exp = experiences[idx];
  if (!exp) return null;

  return (
    <div className="relative w-full">
      <AnimatePresence custom={dir} mode="wait">
        <motion.div
          key={exp.id}
          custom={dir}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="p-8 md:p-10 rounded-3xl overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
        >
          {/* Header Card */}
          <h3 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--text-h)" }}>
            {exp.role}
          </h3>
          <p className="text-sm font-semibold mb-6" style={{ color: "var(--primary)", fontFamily: "'DM Sans', sans-serif" }}>
            {exp.company} • {exp.period} • {exp.location}
          </p>

          {/* Middle: Brief Description (Action only) */}
          <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-b)" }}>
            {exp.action}
          </p>

          {/* Bottom: Highlight Achievements */}
          <div className="mb-10 space-y-3">
            {exp.achievements.slice(0, 2).map((ach, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <span className="font-bold flex-shrink-0" style={{ color: "var(--secondary)" }}>—</span>
                <span className="leading-relaxed" style={{ color: "var(--text-b)" }}>{ach}</span>
              </div>
            ))}
          </div>

          {/* Card Navigation Footer */}
          <div className="flex items-center justify-end pt-6 border-t" style={{ borderColor: "var(--border)" }}>
            
            <div className="flex gap-2">
              <button 
                onClick={() => go(-1)} 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors border" 
                style={{ borderColor: "var(--border)", color: "var(--text-m)", background: "rgba(115,144,114,0.05)" }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(115,144,114,0.15)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "rgba(115,144,114,0.05)"}
              >
                <ChevronLeft size={18} />
              </button>
              <button 
                onClick={() => go(1)} 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors border" 
                style={{ borderColor: "var(--border)", color: "var(--text-m)", background: "rgba(115,144,114,0.05)" }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(115,144,114,0.15)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "rgba(115,144,114,0.05)"}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── Stat counter ─────────────────────────────────── */
function StatNum({ to, label }: { to: string; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="text-center">
      <motion.p
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="font-bold"
        style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,5vw,3rem)", color: "var(--secondary)" }}
      >
        {to}
      </motion.p>
      <p className="body-sm mt-1">{label}</p>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────── */
export default function HomePage() {
  const role = useTyping(cv.roles, 55, 2000);

  return (
    <div>
      {/* 1. ── HERO (DIKEMBALIKAN KE VERSI AWAL) ──────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "var(--bg-hero-light, radial-gradient(ellipse 90% 70% at 65% 40%, rgba(115,144,114,0.18) 0%, transparent 70%))" }} />
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)", backgroundSize: "64px 64px", opacity: 0.4 }} />

        <div className="container-fluid w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center py-16 md:py-24">
            
            <div>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className="flex items-center gap-2 mb-6">
                <span className="tag">
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--secondary)" }} />
                  Google Student Ambassador · Class 2025
                </span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }} className="heading-xl mb-5">
                Business<br /><em>meets</em><br />Technology.
              </motion.h1>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center gap-2 mb-5 h-7">
                <span className="body-sm">I&apos;m a</span>
                <span className="font-semibold text-sm" style={{ color: "var(--secondary)", fontFamily: "'DM Sans', sans-serif" }}>
                  {role}<span className="animate-pulse">|</span>
                </span>
              </motion.div>

              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }} className="body-sm text-base leading-relaxed max-w-md mb-8">
                Dual-degree student pursuing Business Administration &amp; Electrical Engineering, with proven experience in financial management, AI tools, and building ventures that bridge the gap between strategy and technology.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.7 }} className="flex flex-wrap gap-3">
                <Link href="/projects" className="btn-primary">
                  View Portfolio <ArrowRight size={15} />
                </Link>
                <Link href="/contact" className="btn-outline">
                  Contact Me
                </Link>
                <a href="/resume.pdf" download className="btn-outline" style={{ borderColor: "var(--border)" }}>
                  <Download size={14} /> Resume
                </a>
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }} className="flex justify-center lg:justify-end">
              <div className="relative w-[280px] sm:w-[340px] lg:w-[400px]">
                {/* Pastikan file profil.jpeg ada di folder public Anda */}
                {/* ── BINGKAI FOTO PREMIUM (DENGAN AKSEN DEKORATIF) ────────────────────────── */}
{/* Menambah aspect ratio container utama agar dekorasi tidak terpotong */}
<div className="relative aspect-[3/4] p-6">
  
  {/* 1. Aksesoris: Cincin Dekoratif Mengambang (Sangat Tipis & Halus) */}
  {/* Top-Right Ring */}
  <motion.div
    animate={{ 
      y: [0, -10, 0],
      rotate: [0, 10, 0] 
    }}
    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    className="absolute -top-1 -right-1 w-24 h-24 rounded-full pointer-events-none z-0"
    style={{ border: "1px solid rgba(115,144,114,0.15)" }} 
  />
  {/* Bottom-Left Ring */}
  <motion.div
    animate={{ 
      y: [0, 8, 0],
      rotate: [0, -8, 0] 
    }}
    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
    className="absolute -bottom-2 -left-3 w-16 h-16 rounded-full pointer-events-none z-0"
    style={{ border: "1px solid rgba(79,111,82,0.1)" }} 
  />

  {/* 2. Bingkai Garis Luar Statis (Elegant Outer Outline) */}
  <div className="absolute inset-0 rounded-[30px] z-0" style={{ border: "1px solid rgba(184,134,11,0.1)" }} />

  {/* 3. Bingkai Foto Utama (Dengan Bayangan Soft) */}
  <div 
    className="hero-img-frame aspect-[3/4] relative overflow-hidden rounded-3xl z-10 shadow-lg hover:shadow-2xl transition-shadow duration-500"
    style={{ border: "2px solid var(--border)" }}
  >
    {/* FOTO ANDA (TIDAK DIUBAH) */}
    <img 
      src="/profil.jpg" 
      alt="Ferdi Mujiburrohman" 
      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105" 
    />
    
    {/* 4. Floating badge (Google Ambassador) - Animasi Dibuat Lebih Halus */}
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-xl z-10"
      style={{ 
        background: "var(--bg-card)", 
        border: "1px solid var(--border)", 
        boxShadow: "0 4px 16px var(--shadow)", 
        backdropFilter: "blur(8px)" 
      }}
    >
      <span className="text-xs font-semibold" style={{ color: "var(--secondary)", fontFamily: "'DM Sans', sans-serif" }}>
        Ferdi Mujiburrohman
        </span>
    </motion.div>
  </div>
</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ── BIOGRAPHY PREVIEW ─────────────────────── */}
      <section className="section-gap" style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container-fluid">
          <div className="max-w-3xl mx-auto text-center">
            <Reveal>
              <p className="label mb-3">About Me</p>
              <h2 className="heading-lg mb-5">A Story of Two Disciplines</h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: "var(--text-b)", fontFamily: "'DM Sans', sans-serif" }}>
                {cv.summaryShort} With certifications spanning tax reporting, accounting, AI implementation, and cloud computing, I bring a multi-disciplinary perspective to every challenge.
              </p>
              <Link href="/about" className="btn-outline">
                Read More <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. ── QUICK STATS ───────────────────────────── */}
      <section className="section-gap" style={{ background: "var(--bg)" }}>
        <div className="container-fluid">
          <Reveal className="text-center mb-12">
            <h2 className="heading-lg">Credential</h2>
            <p className="label mb-2">By the Numbers</p>
          </Reveal>
          <StaggerWrap className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {cv.stats.map(s => (
              <StaggerChild key={s.label}>
                <div className="card p-7 text-center">
                  <StatNum to={s.value} label={s.label} />
                </div>
              </StaggerChild>
            ))}
          </StaggerWrap>
        </div>
      </section>

      {/* 5. ── FEATURED PROJECTS HIGHLIGHT ─────────────────────── */}
      <section className="section-gap relative overflow-hidden" style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}>
        
        {/* ELEMEN BARU: Cahaya Bias (Radial Glow) di latar belakang atas */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full pointer-events-none z-0" 
          style={{ background: "radial-gradient(ellipse at top, rgba(115,144,114,0.15) 0%, transparent 70%)" }} 
        />

        {/* Tambahkan relative z-10 di sini agar teks dan kartu tidak tertutup cahaya */}
        <div className="container-fluid relative z-10">
          <Reveal className="text-center mb-10">
            <p className="label mb-2">Portfolio Highlights</p>
            <h2 className="heading-lg">Selected Projects</h2>
          </Reveal>

          <StaggerWrap className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cv.projects?.slice(0, 3).map((project, idx) => (
              <StaggerChild key={idx}>
                <div 
                  className="card h-full flex flex-col overflow-hidden group hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-xl"
                  style={{ background: "var(--bg)", border: "1px solid var(--border)" }}
                >
                  {/* Bagian Atas / Thumbnail Proyek */}
                  <div className="h-40 relative flex items-center justify-center overflow-hidden" style={{ background: "rgba(115,144,114,0.1)" }}>
                    {project.image ? (
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <ImageIcon size={40} style={{ color: "var(--primary)", opacity: 0.4 }} className="group-hover:scale-110 transition-transform duration-500" />
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "var(--secondary)" }}>
                      {project.category}
                    </span>
                    <h4 className="text-xl font-bold mb-3" style={{ color: "var(--text-h)", fontFamily: "'Cormorant Garamond', serif" }}>
                      {project.title}
                    </h4>
                    <p className="text-sm line-clamp-3 mb-4 flex-1" style={{ color: "var(--text-b)", fontFamily: "'DM Sans', sans-serif", lineHeight: "1.6" }}>
                      {project.description}
                    </p>
                  </div>
                </div>
              </StaggerChild>
            ))}
          </StaggerWrap>

          <Reveal className="mt-10 flex justify-center">
            <Link href="/projects" className="btn-primary">
              View All Projects <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

   {/* 4. ── VENTURES & EXPERIENCES (SPLIT-SCREEN LAYOUT) ─────────────────────── */}
      <section className="section-gap" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container-fluid">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start">
            
            {/* KOLOM KIRI (Lebar 40%) */}
            <div className="w-full md:w-[40%] md:sticky md:top-32 flex-shrink-0">
              <Reveal dir="left">
                <p className="label mb-3">Professional Track Record</p>
                <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--text-h)", lineHeight: "1.2" }}>
                  Ventures &amp; Experiences
                </h2>
                <p className="text-base leading-relaxed mb-8" style={{ color: "var(--text-m)", fontFamily: "'DM Sans', sans-serif" }}>
                  A track record of bridging technical execution with managerial strategy, from leading campus technology initiatives to building independent retail operations.
                </p>
                <Link href="/about" className="btn-outline inline-flex">
                  View All Experiences →
                </Link>
              </Reveal>
            </div>

            {/* KOLOM KANAN (Lebar 60%) */}
            <div className="w-full md:w-[60%] overflow-hidden px-1 py-2">
              <Reveal dir="right" delay={0.1}>
                <ExperienceCarousel />
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* 6. ── TECH STACK ────────────────────── */}
      <section className="section-gap" style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)"}}>
        <Reveal className="text-center mb-10 container-fluid">
          <p className="label mb-2">Tools I Work With</p>
          <h2 className="heading-lg">Tech Stack</h2>
        </Reveal>

        <div className="container-fluid flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {cv.techStack.map((t, i) => (
            <div
              key={i}
              className="flex items-center px-6 py-3 rounded-xl"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-m)" }}
            >
              <span className="text-sm font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {t.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. ── CONTACT STRIP ─────────────────────────── */}
      <section className="section-gap" style={{ background: "var(--bg)" }}>
        <div className="container-fluid text-center">
          <Reveal>
            <p className="label mb-3">Let&apos;s Connect</p>
            <h2 className="heading-lg mb-4">Open to Opportunities</h2>
            <p className="body-sm max-w-md mx-auto mb-8">
              Internships, collaborations, freelance, or just a conversation — reach out and let&apos;s talk.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href={cv.waLink} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: "#25D366" }}>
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