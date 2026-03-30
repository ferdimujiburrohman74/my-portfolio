"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-5 pt-16" style={{ background: "var(--bg)" }}>
      <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
        <p className="font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "7rem", lineHeight: 1, color: "var(--primary)", opacity: 0.35 }}>404</p>
        <h1 className="heading-lg mt-2 mb-4">Page Not Found</h1>
        <p className="body-sm mb-8 max-w-xs mx-auto">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <Link href="/" className="btn-primary">
          <Home size={15} /> Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
