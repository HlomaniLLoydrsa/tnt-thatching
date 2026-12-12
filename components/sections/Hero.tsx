"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { INTRO_DONE_KEY } from "@/components/layout/IntroScreen";

/* ═══════════════════════════════════════════════════════════════════════════
   CANVAS GRASS ANIMATION
   Realistic thatching grass blades grow up from the bottom edge,
   sway gently in a breeze, with scattered falling strands drifting down.
═══════════════════════════════════════════════════════════════════════════ */

interface GrassBlade {
  x: number;
  baseY: number;
  height: number;
  width: number;
  color: string;
  swayOffset: number;    // phase offset for sway
  swaySpeed: number;
  swayAmp: number;       // how much it sways
  lean: number;          // natural lean angle
  segments: number;      // curve segments
  growDelay: number;
  growProgress: number;  // 0 → 1
}

interface FallingBlade {
  x: number;
  y: number;
  vy: number;
  vx: number;
  rotate: number;
  rotateV: number;
  length: number;
  width: number;
  color: string;
  opacity: number;
  life: number;          // 0 → 1 (dies at 1)
}

const GRASS_COLORS = [
  "#c8a84b", "#d4b55a", "#bfa040", "#e0c060",
  "#a89035", "#cbb050", "#d9bf6a", "#b89840",
  "#8a7230", "#c4aa48",
];

function useGrassCanvas(canvasRef: React.RefObject<HTMLCanvasElement | null>, ready: boolean) {
  const animRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const bladesRef = useRef<GrassBlade[]>([]);
  const fallingRef = useRef<FallingBlade[]>([]);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!ready || prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const c = ctx; // non-null alias used inside nested functions
    const cv = canvas; // non-null alias for canvas

    /* ── Resize handler ── */
    const resize = () => {
      canvas.width  = cv.offsetWidth  * window.devicePixelRatio;
      canvas.height = cv.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      buildBlades();
    };

    /* ── Build grass blades ── */
    function buildBlades() {
      const W = cv.offsetWidth;
      const H = cv.offsetHeight;
      const count = Math.floor(W / 7);  // density: one blade every ~7px
      bladesRef.current = Array.from({ length: count }, (_, i) => {
        const x = (i / count) * W + (Math.random() * 6 - 3);
        return {
          x,
          baseY: H + 4,
          height: 60 + Math.random() * 160,
          width: 1.5 + Math.random() * 3,
          color: GRASS_COLORS[Math.floor(Math.random() * GRASS_COLORS.length)],
          swayOffset: Math.random() * Math.PI * 2,
          swaySpeed: 0.4 + Math.random() * 0.6,
          swayAmp: 8 + Math.random() * 20,
          lean: (Math.random() - 0.5) * 0.3,
          segments: 6,
          growDelay: i * 0.008 + Math.random() * 0.3,
          growProgress: 0,
        };
      });
    }

    /* ── Spawn a falling blade ── */
    function spawnFalling() {
      const W = cv.offsetWidth;
      fallingRef.current.push({
        x: Math.random() * W,
        y: -10,
        vy: 0.6 + Math.random() * 1.2,
        vx: (Math.random() - 0.5) * 0.8,
        rotate: Math.random() * 360,
        rotateV: (Math.random() - 0.5) * 2,
        length: 18 + Math.random() * 28,
        width: 1 + Math.random() * 1.5,
        color: GRASS_COLORS[Math.floor(Math.random() * GRASS_COLORS.length)],
        opacity: 0.5 + Math.random() * 0.4,
        life: 0,
      });
    }

    /* ── Draw a single curved blade ── */
    function drawBlade(blade: GrassBlade, t: number) {
      const prog = Math.min(blade.growProgress, 1);
      if (prog <= 0) return;

      const sway = Math.sin(t * blade.swaySpeed + blade.swayOffset) * blade.swayAmp;
      const h = blade.height * prog;

      c.beginPath();
      c.moveTo(blade.x, blade.baseY);

      const tipX = blade.x + sway + blade.lean * h;
      const tipY = blade.baseY - h;
      const cp1x = blade.x + (sway * 0.1) + (blade.lean * h * 0.3);
      const cp1y = blade.baseY - h * 0.4;
      const cp2x = blade.x + (sway * 0.6) + (blade.lean * h * 0.7);
      const cp2y = blade.baseY - h * 0.75;

      c.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, tipX, tipY);

      const grad = c.createLinearGradient(blade.x, blade.baseY, tipX, tipY);
      grad.addColorStop(0,   "rgba(60, 45, 10, 0.9)");
      grad.addColorStop(0.3, blade.color + "cc");
      grad.addColorStop(1,   blade.color + "55");

      c.strokeStyle = grad;
      c.lineWidth   = blade.width * prog;
      c.lineCap     = "round";
      c.stroke();
    }

    /* ── Draw a falling strand ── */
    function drawFalling(fb: FallingBlade) {
      c.save();
      c.translate(fb.x, fb.y);
      c.rotate((fb.rotate * Math.PI) / 180);
      c.globalAlpha = fb.opacity * (1 - fb.life);
      c.beginPath();
      c.moveTo(0, -fb.length / 2);
      c.lineTo(0,  fb.length / 2);
      c.strokeStyle = fb.color;
      c.lineWidth   = fb.width;
      c.lineCap     = "round";
      c.stroke();
      c.restore();
    }

    /* ── Main animation loop — throttled to 30fps on mobile for perf ── */
    let lastSpawn = 0;
    let lastFrame = 0;
    const isMobile = window.innerWidth < 768;
    const targetInterval = isMobile ? 1000 / 30 : 1000 / 60; // 30fps mobile, 60fps desktop

    function loop(ts: number) {
      if (ts - lastFrame < targetInterval) {
        animRef.current = requestAnimationFrame(loop);
        return;
      }
      lastFrame = ts;
      const dt = Math.min((ts - timeRef.current) / 1000, 0.05);
      timeRef.current = ts;
      const t = ts / 1000;

      const W = cv.offsetWidth;
      const H = cv.offsetHeight;
      c.clearRect(0, 0, W, H);

      // Draw ground line glow
      const groundGrad = c.createLinearGradient(0, H - 2, 0, H + 20);
      groundGrad.addColorStop(0, "rgba(200, 168, 75, 0.25)");
      groundGrad.addColorStop(1, "rgba(200, 168, 75, 0)");
      c.fillStyle = groundGrad;
      c.fillRect(0, H - 4, W, 24);

      // Grow blades
      bladesRef.current.forEach((blade) => {
        if (t > blade.growDelay) {
          blade.growProgress = Math.min(blade.growProgress + dt * 0.9, 1);
        }
        drawBlade(blade, t);
      });

      // Spawn falling blades every ~1.5s
      if (t - lastSpawn > 1.4 + Math.random() * 1.2) {
        spawnFalling();
        lastSpawn = t;
      }

      // Update + draw falling blades
      fallingRef.current = fallingRef.current.filter((fb) => fb.life < 1);
      fallingRef.current.forEach((fb) => {
        fb.y      += fb.vy;
        fb.x      += fb.vx + Math.sin(t * 0.8 + fb.x) * 0.3;
        fb.rotate += fb.rotateV;
        fb.life    = fb.y / (H + 20);
        drawFalling(fb);
      });

      animRef.current = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", resize);
    animRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [ready, prefersReduced, canvasRef]);
}

/* ═══════════════════════════════════════════════════════════════════════════
   ROTATING SERVICE TICKER
═══════════════════════════════════════════════════════════════════════════ */
const SERVICES = [
  "Thatch Roof Installation",
  "Thatch Roof Repairs",
  "House Renovations",
  "House Demolition & Rebuilding",
  "Painting Services",
  "Tree Felling",
];

function ServiceTicker({ ready }: { ready: boolean }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!ready) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % SERVICES.length), 2800);
    return () => clearInterval(t);
  }, [ready]);

  return (
    <div className="flex items-center gap-3 overflow-hidden h-6">
      <span className="font-body text-xs font-semibold tracking-[0.18em] uppercase text-[#A6B49D]/60 whitespace-nowrap flex-shrink-0">
        We offer
      </span>
      <div className="relative overflow-hidden h-6 flex-1 min-w-0">
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            className="absolute inset-0 font-body text-xs font-semibold text-[#6db33f] tracking-wide whitespace-nowrap"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0,  opacity: 1 }}
            exit={{    y: -20, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {SERVICES[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   STAT COUNTER
═══════════════════════════════════════════════════════════════════════════ */
function StatItem({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <motion.div
      className="flex flex-col"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
    >
      <span className="font-display text-2xl sm:text-3xl font-bold text-white leading-none">{value}</span>
      <span className="font-body text-[10px] text-white/35 tracking-[0.15em] uppercase mt-1">{label}</span>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   FLASHING WORD — "Rooted" cycles through brand colours
═══════════════════════════════════════════════════════════════════════════ */

const FLASH_COLORS = [
  "#ffffff",   // white
  "#6db33f",   // brand green
  "#A6B49D",   // sage
  "#d4b896",   // warm straw/gold
  "#806047",   // earthy brown
  "#6db33f",   // green again (more time on green)
];

function FlashingWord({ active }: { active: boolean }) {
  const [colorIndex, setColorIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!active || prefersReduced) return;
    // Start cycling after the entrance animation settles
    const start = setTimeout(() => {
      const interval = setInterval(() => {
        setColorIndex((i) => (i + 1) % FLASH_COLORS.length);
      }, 900);
      return () => clearInterval(interval);
    }, 1800);
    return () => clearTimeout(start);
  }, [active, prefersReduced]);

  return (
    <motion.span
      animate={{ color: FLASH_COLORS[colorIndex] }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      style={{ color: FLASH_COLORS[0] }}
    >
      Rooted
    </motion.span>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   HERO COMPONENT
═══════════════════════════════════════════════════════════════════════════ */
export default function Hero() {
  const canvasRef      = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(INTRO_DONE_KEY)) { setReady(true); return; }
    const iv = setInterval(() => {
      if (sessionStorage.getItem(INTRO_DONE_KEY)) { setReady(true); clearInterval(iv); }
    }, 50);
    const fb = setTimeout(() => { setReady(true); clearInterval(iv); }, 5000);
    return () => { clearInterval(iv); clearTimeout(fb); };
  }, []);

  useGrassCanvas(canvasRef, ready);

  // Fewer blades on mobile for performance
  const bladeCount = typeof window !== "undefined" && window.innerWidth < 768 ? 12 : 22;

  const scrollToAbout = () =>
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      className="relative w-full overflow-hidden flex flex-col"
      style={{ minHeight: "100svh", background: "linear-gradient(160deg, #0f2318 0%, #173D2E 45%, #1a4a35 100%)" }}
      aria-label="Hero"
    >
      {/* ── BACKGROUND PHOTOGRAPH — sits under everything ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-installl.jpg"
          alt="TNT Thatching craftsmen installing a thatched roof"
          fill
          priority
          quality={90}
          className="object-cover object-top"
          sizes="100vw"
        />
        {/* Heavy green wash — keeps the current green aesthetic, image is a subtle texture */}
        <div className="absolute inset-0 bg-[#173D2E]/80" />
        {/* Gradient reinforcement — darker at left (text) and bottom (grass canvas) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f2318]/60 via-[#0f2318]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f2318]/70 via-transparent to-[#0f2318]/30" />
      </div>

      {/* ── BACKGROUND TEXTURE ── */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        {/* Subtle dot grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.025]">
          <defs>
            <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#A6B49D"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)"/>
        </svg>
        {/* Top-right radial light */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[#2a6040]/20 blur-3xl" />
        {/* Bottom-left warm glow */}
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-[#806047]/10 blur-3xl" />
      </div>

      {/* ── GRASS CANVAS — bottom of section ── */}
      <canvas
        ref={canvasRef}
        className="absolute bottom-0 left-0 w-full pointer-events-none z-20"
        style={{ height: "42%" }}
        aria-hidden="true"
      />

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-30 flex flex-col justify-center flex-1
                      px-8 sm:px-12 md:px-16 lg:px-20 xl:px-28
                      pt-32 pb-48 sm:pb-52 lg:pb-56">
        <div className="max-w-2xl xl:max-w-3xl">

          {/* Eyebrow — service ticker */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <ServiceTicker ready={ready} />
          </motion.div>

          {/* Headline */}
          <div className="mb-6">
            {/* Line 1 */}
            <div className="overflow-hidden">
              <motion.p
                className="font-body text-xs font-semibold tracking-[0.3em] uppercase text-[#A6B49D]/60 mb-3"
                initial={{ y: "100%", opacity: 0 }}
                animate={ready ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                TNT Thatching
              </motion.p>
            </div>

            <div className="overflow-hidden mb-0.5">
              <motion.h1
                className="font-display text-[34px] sm:text-[42px] md:text-[50px] lg:text-[52px] xl:text-[60px] font-bold leading-[1.08] tracking-[-0.01em]"
                initial={{ y: "100%", opacity: 0 }}
                animate={ready ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <FlashingWord active={ready} />
                {" in"}
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-0.5">
              <motion.h1
                className="font-display text-[34px] sm:text-[42px] md:text-[50px] lg:text-[52px] xl:text-[60px] font-bold leading-[1.08] tracking-[-0.01em]"
                style={{ color: "#6db33f" }}
                initial={{ y: "100%", opacity: 0 }}
                animate={ready ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              >
                Craftsmanship.
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                className="font-display text-[34px] sm:text-[42px] md:text-[50px] lg:text-[52px] xl:text-[60px] font-bold text-white leading-[1.08] tracking-[-0.01em]"
                initial={{ y: "100%", opacity: 0 }}
                animate={ready ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
              >
                Built to Last.
              </motion.h1>
            </div>
          </div>

          {/* Brown divider */}
          <motion.div
            className="w-12 h-[2px] bg-[#806047] mb-6"
            initial={{ scaleX: 0, transformOrigin: "left" }}
            animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.5, delay: 0.85 }}
          />

          {/* Copy */}
          <div className="overflow-hidden mb-8">
            <motion.p
              className="font-body text-sm md:text-base leading-relaxed text-white/50 max-w-sm"
              initial={{ y: "100%", opacity: 0 }}
              animate={ready ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            >
              {siteConfig.description}
            </motion.p>
          </div>

          {/* CTAs */}
          <motion.div
            className="flex flex-row flex-wrap gap-3 mb-10"
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#6db33f] text-white font-body font-semibold text-sm tracking-wide rounded-full hover:bg-[#5a9e30] transition-all duration-300 group whitespace-nowrap shadow-lg"
            >
              Explore Our Work
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/quote"
              className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-white font-body font-semibold text-sm tracking-wide rounded-full border border-white/25 hover:bg-white/10 hover:border-white/50 transition-all duration-300 group whitespace-nowrap"
            >
              Request a Quote
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-white/60 font-body font-medium text-sm tracking-wide rounded-full border border-white/15 hover:bg-white/8 hover:text-white/90 transition-all duration-300 group whitespace-nowrap"
            >
              <Phone size={13} />
              {siteConfig.contact.phone}
            </a>
          </motion.div>

          {/* Stats row */}
          {ready && (
            <div className="flex items-center gap-8 sm:gap-12">
              <StatItem value="6+" label="Services"  delay={1.3} />
              <div className="w-px h-8 bg-white/10" />
              <StatItem value={`${siteConfig.gallery.projects.length}+`} label="Projects" delay={1.4} />
              <div className="w-px h-8 bg-white/10" />
              <StatItem value="063" label="461 9644"  delay={1.5} />
            </div>
          )}
        </div>
      </div>

      {/* ── SCROLL CUE ── */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 1.7 }}
      >
        <button
          onClick={scrollToAbout}
          className="flex flex-col items-center gap-1.5 text-white/25 hover:text-white/60 transition-colors group"
          aria-label="Scroll to content"
        >
          <div className="w-5 h-8 rounded-full border border-white/15 group-hover:border-white/35 flex items-start justify-center pt-1.5 transition-colors">
            <motion.div
              className="w-1 h-2 bg-white/40 rounded-full"
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <span className="font-body text-[9px] tracking-[0.2em] uppercase">Scroll</span>
        </button>
      </motion.div>

      {/* ── CORNER ACCENTS ── */}
      <div className="absolute top-6 left-6 w-7 h-7 border-l border-t border-white/[0.08] z-30" />
      <div className="absolute top-6 right-6 w-7 h-7 border-r border-t border-white/[0.08] z-30" />
    </section>
  );
}
