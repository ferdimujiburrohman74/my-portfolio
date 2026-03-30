"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Code, Lightbulb, CheckCircle2 } from "lucide-react";
import { cv } from "@/data/cv";
import Reveal from "@/components/Reveal";

// 1. Ambil data projects (pastikan Anda sudah menambahkan cv.projects di data/cv.ts seperti instruksi sebelumnya)
const projectsData = cv.projects || [];

// 2. Buat daftar kategori unik secara dinamis dari data projects
const uniqueCategories = Array.from(new Set(projectsData.map(p => p.category)));
const FILTERS = [
  { key: "all", label: "All" },
  ...uniqueCategories.map(cat => ({ key: cat, label: cat }))
];

// Warna untuk tag kategori (bisa disesuaikan)
const getCategoryColor = (category: string) => {
  const hash = category.length;
  if (hash % 3 === 0) return "var(--secondary)";
  if (hash % 2 === 0) return "var(--primary)";
  return "#6b8f71";
};

// 3. Komponen Kartu Proyek (disesuaikan dengan properti cv.projects)
function ProjectCard({ project, index }: { project: any; index: number }) {
  const [open, setOpen] = useState(false);
  const color = getCategoryColor(project.category);
  const colorBg = `${color}12`;
  const colorBdr = `${color}25`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="card overflow-hidden"
    >
      {/* GAMBAR PROYEK */}
      <div className="h-48 relative overflow-hidden flex items-center justify-center" style={{ background: "rgba(115,144,114,0.05)" }}>
        {project.image ? (
          <img 
            src={project.image} 
            alt={project.title} 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center opacity-50">
            <Code size={32} style={{ color: "var(--border)", marginBottom: '8px' }} />
            <span className="text-xs font-semibold" style={{ color: "var(--text-m)", fontFamily: "'DM Sans', sans-serif" }}>
              Project Visual
            </span>
          </div>
        )}
      </div>

      {/* Card body (Header yang selalu terlihat) */}
      <div className="p-6 cursor-pointer select-none" onClick={() => setOpen(!open)}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mb-3"
              style={{ background: colorBg, color, border: `1px solid ${colorBdr}` }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
              {project.category}
            </span>
            <h3 className="heading-md text-xl mb-1">{project.title}</h3>
          </div>
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
            style={{
              background: open ? colorBg : "rgba(115,144,114,0.06)",
              border: `1px solid ${open ? colorBdr : "var(--border)"}`,
              color: open ? color : "var(--text-m)",
            }}
          >
            {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </div>
        </div>

        {/* Tech Stack Pills di header */}
        <div className="mt-4 flex flex-wrap gap-2">
           <div 
             className="text-xs px-2.5 py-1 rounded-full font-medium"
             style={{ background: "rgba(115,144,114,0.08)", border: "1px solid var(--border)", color: "var(--text-m)", fontFamily: "'DM Sans', sans-serif" }}
           >
             {project.tech}
           </div>
        </div>
      </div>

      {/* Expandable Case Study (Muncul saat diklik) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6" style={{ borderTop: "1px solid var(--border)" }}>
              <div className="space-y-5 mt-5">
                
                {/* Description / Overview */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(115,144,114,0.1)", border: "1px solid rgba(115,144,114,0.18)" }}>
                    <Lightbulb size={13} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <p className="label text-xs mb-1.5">Overview & Implementation</p>
                    <p className="body-sm text-sm leading-relaxed">{project.description}</p>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? projectsData : projectsData.filter(p => p.category === filter);

  return (
    <div className="min-h-screen pt-16" style={{ background: "var(--bg)" }}>
      {/* Header */}
      <section className="py-20 text-center" style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}>
        <Reveal>
          <p className="label mb-3">Portfolio</p>
          <h1 className="heading-xl">Technical &amp; Business Projects</h1>
          <p className="body-sm mt-4 max-w-md mx-auto">A comprehensive collection of my work. Click any card to read the description.</p>
        </Reveal>
      </section>

      {/* Sticky filter bar */}
      <div
        className="sticky top-16 z-30 border-b"
        style={{ background: "var(--bg-nav)", backdropFilter: "blur(16px)", borderColor: "var(--border)" }}
      >
        <div className="container-fluid">
          <div className="flex items-center gap-2 py-3 overflow-x-auto no-scroll-bar">
            {FILTERS.map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className="px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200"
                style={{
                  background: filter === f.key ? "rgba(115,144,114,0.18)" : "transparent",
                  border: `1px solid ${filter === f.key ? "rgba(115,144,114,0.35)" : "transparent"}`,
                  color: filter === f.key ? "var(--secondary)" : "var(--text-m)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {f.label}
                <span
                  className="ml-2 text-xs px-1.5 py-0.5 rounded-full"
                  style={{ background: "rgba(115,144,114,0.1)", color: "var(--text-m)" }}
                >
                  {f.key === "all" ? projectsData.length : projectsData.filter(p => p.category === f.key).length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="section-gap">
        <div className="container-fluid">
          
          {/* Tambahan pesan jika belum ada data (safety check) */}
          {projectsData.length === 0 && (
            <div className="text-center py-10">
              <p style={{ color: "var(--text-m)" }}>Project data is not yet available in cv.ts.</p>
            </div>
          )}

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>
    </div>
  );
}