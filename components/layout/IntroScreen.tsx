"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────────────────
   INTRO SCREEN
   Session key "tnt-intro-done" is written to sessionStorage the moment the
   exit animation completes. The Hero reads that same key so it knows whether
   to wait or start immediately.
───────────────────────────────────────────────────────────────────────────── */

export const INTRO_DONE_KEY = "tnt-intro-done";

const LETTERS = ["T", "N", "T"];

export default function IntroScreen() {
  const [show, setShow]   = useState(false);
  const [phase, setPhase] = useState<"enter" | "exit">("enter");
  const prefersReduced    = useReducedMotion();

  useEffect(() => {
    // If intro already played this session, or user prefers reduced motion — skip entirely
    const alreadyDone = sessionStorage.getItem(INTRO_DONE_KEY);
    if (alreadyDone || prefersReduced) {
      // Make sure Hero knows it can start immediately
      sessionStorage.setItem(INTRO_DONE_KEY, "1");
      return;
    }

    setShow(true);

    // Start exit curtain at 2.8s
    const exitTimer = setTimeout(() => setPhase("exit"), 2800);

    // Mark done and unmount at 3.8s — Hero listens for this
    const doneTimer = setTimeout(() => {
      sessionStorage.setItem(INTRO_DONE_KEY, "1");
      setShow(false);
    }, 3800);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [prefersReduced]);

  if (!show) return null;

  return (
    <AnimatePresence>
      {show && (
        <div
          className="fixed inset-0 z-[9999] overflow-hidden"
          aria-hidden="true"
          role="presentation"
        >
          {/* ── LEFT CURTAIN ─────────────────────────────────────── */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-[#173D2E] origin-left"
            initial={{ scaleX: 1 }}
            animate={phase === "exit" ? { scaleX: 0 } : { scaleX: 1 }}
            transition={
              phase === "exit"
                ? { duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0 }
                : { duration: 0 }
            }
          />

          {/* ── RIGHT CURTAIN ────────────────────────────────────── */}
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-[#173D2E] origin-right"
            initial={{ scaleX: 1 }}
            animate={phase === "exit" ? { scaleX: 0 } : { scaleX: 1 }}
            transition={
              phase === "exit"
                ? { duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.06 }
                : { duration: 0 }
            }
          />

          {/* ── BACKGROUND TEXTURE & LINES ───────────────────────── */}
          <div className="absolute inset-0 pointer-events-none">
            <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#A6B49D" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {[22, 50, 78].map((top, i) => (
              <motion.div
                key={i}
                className="absolute left-0 right-0 h-px bg-[#A6B49D]/20"
                style={{ top: `${top}%` }}
                initial={{ scaleX: 0, transformOrigin: i % 2 === 0 ? "left" : "right" }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.8, delay: 0.3 + i * 0.15, ease: [0.25, 1, 0.5, 1] }}
              />
            ))}
          </div>

          {/* ── CENTRE STAGE ─────────────────────────────────────── */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center"
            animate={phase === "exit" ? { opacity: 0 } : { opacity: 1 }}
            transition={phase === "exit" ? { duration: 0.25 } : { duration: 0 }}
          >
            {/* Brand diamond mark */}
            <motion.div
              className="relative mb-8 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <div className="w-20 h-20 border border-[#A6B49D]/30 rounded-full absolute" />
              <div className="w-10 h-10 border border-[#A6B49D]/60 rotate-45" />
              <motion.div
                className="absolute w-1.5 h-1.5 bg-[#806047] rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.9 }}
              />
            </motion.div>

            {/* T · N · T — each letter sweeps up */}
            <div className="flex items-end gap-3 md:gap-5 mb-3">
              {LETTERS.map((letter, i) => (
                <div key={i} className="overflow-hidden leading-none">
                  <motion.span
                    className="block font-display text-[72px] sm:text-[100px] md:text-[130px] font-bold text-[#F5F1E8] tracking-tight"
                    style={{ lineHeight: 1 }}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.75, delay: 0.75 + i * 0.12, ease: [0.25, 1, 0.5, 1] }}
                  >
                    {letter}
                  </motion.span>
                </div>
              ))}
            </div>

            {/* THATCHING */}
            <div className="overflow-hidden mb-7">
              <motion.p
                className="font-display text-xl sm:text-3xl md:text-4xl font-light text-[#F5F1E8]/70 tracking-[0.18em] uppercase"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 1.2, ease: [0.25, 1, 0.5, 1] }}
              >
                Thatching
              </motion.p>
            </div>

            {/* Tagline */}
            <motion.div
              className="flex items-center gap-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.75 }}
            >
              <motion.div
                className="bg-[#A6B49D]/40 h-px"
                initial={{ width: 0 }}
                animate={{ width: 32 }}
                transition={{ duration: 0.5, delay: 1.95 }}
              />
              <span className="font-body text-[10px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-[#A6B49D]/60">
                Rooted in Craftsmanship
              </span>
              <motion.div
                className="bg-[#A6B49D]/40 h-px"
                initial={{ width: 0 }}
                animate={{ width: 32 }}
                transition={{ duration: 0.5, delay: 1.95 }}
              />
            </motion.div>
          </motion.div>

          {/* ── PROGRESS BAR ─────────────────────────────────────── */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A6B49D]/10">
            <motion.div
              className="h-full bg-[#A6B49D]/50"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.6, delay: 0.4, ease: "linear" }}
            />
          </div>

          {/* ── CORNER ACCENTS ───────────────────────────────────── */}
          {[
            "top-6 left-6 border-l border-t",
            "top-6 right-6 border-r border-t",
            "bottom-6 left-6 border-l border-b",
            "bottom-6 right-6 border-r border-b",
          ].map((cls, i) => (
            <motion.div
              key={i}
              className={`absolute w-6 h-6 border-[#A6B49D]/25 ${cls}`}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
