"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Download, Menu, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cv } from "@/data/cv";

const NAV = [
  { href: "/",            label: "Home" },
  { href: "/about",       label: "About" },
  { href: "/projects",    label: "Projects" },
  { href: "/credentials", label: "Credentials" },
  { href: "/contact",     label: "Contact" },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobile]   = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setMobile(false), [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 2.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "var(--bg-nav)" : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        }}
      >
        <div className="container-fluid">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold transition-transform duration-200 group-hover:scale-105"
                style={{
                  background: "rgba(115,144,114,0.18)",
                  border: "1px solid rgba(115,144,114,0.3)",
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "var(--secondary)",
                }}
              >
                FM
              </div>
              <span className="font-semibold text-sm hidden sm:block" style={{ color: "var(--text-h)", fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}>
                {cv.name}
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-0.5">
              {NAV.map(({ href, label }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className="relative px-4 py-2 text-sm font-medium rounded-xl transition-colors duration-200"
                    style={{ color: active ? "var(--secondary)" : "var(--text-m)" }}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-xl"
                        style={{ background: "rgba(115,144,114,0.12)" }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105"
                style={{ background: "rgba(115,144,114,0.1)", border: "1px solid var(--border)", color: "var(--text-m)" }}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              <a
                href="/resume.pdf"
                download
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
                style={{ background: "var(--secondary)", color: isDark ? "#0d110d" : "rgb(236,227,206)", fontSize: "0.8rem" }}
              >
                <Download size={13} />
                Resume
              </a>

              <button
                onClick={() => setMobile(!mobileOpen)}
                className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(115,144,114,0.1)", border: "1px solid var(--border)", color: "var(--text-h)" }}
              >
                {mobileOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="fixed top-16 left-0 right-0 z-40 p-3"
            style={{ background: "var(--bg-nav)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border)" }}
          >
            {NAV.map(({ href, label }, i) => (
              <motion.div
                key={href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Link
                  href={href}
                  className="flex items-center px-4 py-3 rounded-xl text-sm font-medium"
                  style={{
                    color: pathname === href ? "var(--secondary)" : "var(--text-m)",
                    background: pathname === href ? "rgba(115,144,114,0.1)" : "transparent",
                  }}
                >
                  {label}
                </Link>
              </motion.div>
            ))}
            <div className="mt-2 pt-2 px-4" style={{ borderTop: "1px solid var(--border)" }}>
              <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 py-2 text-sm font-semibold"
                style={{ color: "var(--secondary)" }}
              >
                <Download size={14} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
