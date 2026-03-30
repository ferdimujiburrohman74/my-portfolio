"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [show, setShow] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShow(false), 2200); return () => clearTimeout(t); }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader grain"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center gap-5">
            {/* Animated monogram */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold"
                style={{
                  background: "rgba(115,144,114,0.15)",
                  border: "1.5px solid rgba(115,144,114,0.3)",
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "var(--secondary)",
                }}
              >
                FM
              </div>
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{ border: "1.5px solid transparent", borderTopColor: "var(--secondary)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1.4, ease: "linear", repeat: Infinity }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-center"
            >
              <p className="heading-md text-lg">Ferdi Mujiburrohman</p>
              <p className="label mt-1">Portfolio</p>
            </motion.div>

            {/* Progress bar */}
            <div className="w-28 h-0.5 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: "var(--secondary)" }}
                initial={{ scaleX: 0, transformOrigin: "left" }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
