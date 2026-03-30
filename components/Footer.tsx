"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Linkedin, ArrowUp } from "lucide-react";
import { cv } from "@/data/cv";

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)" }}>
      <div className="container-fluid py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold"
                style={{ background: "rgba(115,144,114,0.15)", border: "1px solid rgba(115,144,114,0.25)", fontFamily: "'Cormorant Garamond', serif", color: "var(--secondary)" }}
              >
                FM
              </div>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", fontWeight: 600, color: "var(--text-h)" }}>
                {cv.name}
              </span>
            </div>
          </div>

          <div>
            <p className="label mb-4">Navigation</p>
            <div className="grid grid-cols-2 gap-2">
              {["/","/about","/projects","/credentials","/contact"].map((href, i) => (
                <Link key={href} href={href} className="body-sm hover:text-forest transition-colors" style={{ color: "var(--text-m)" }}>
                  {["Home","About","Projects","Credentials","Contact"][i]}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="label mb-4">Contact</p>
            <div className="space-y-2">
              <a href={`mailto:${cv.email}`} className="flex items-center gap-2 body-sm hover:text-forest transition-colors">
                <Mail size={12} style={{ color: "var(--primary)" }} />{cv.email}
              </a>
              <a href={cv.waLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 body-sm">
                <Phone size={12} style={{ color: "var(--primary)" }} />{cv.phone}
              </a>
              <div className="flex items-center gap-2 body-sm">
                <MapPin size={12} style={{ color: "var(--primary)" }} />{cv.location}
              </div>
              <div className="flex items-center gap-3 pt-1">
                <a href={cv.instagram} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110" style={{ background: "rgba(115,144,114,0.12)", border: "1px solid var(--border)", color: "var(--text-m)" }}>
                  <Instagram size={13} />
                </a>
                <a href={cv.linkedin} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110" style={{ background: "rgba(115,144,114,0.12)", border: "1px solid var(--border)", color: "var(--text-m)" }}>
                  <Linkedin size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
          <p className="body-sm">© {new Date().getFullYear()} {cv.name}. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1.5 body-sm px-3 py-2 rounded-xl transition-all hover:scale-105"
            style={{ background: "rgba(115,144,114,0.1)", border: "1px solid var(--border)", color: "var(--secondary)" }}
          >
            <ArrowUp size={12} /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
