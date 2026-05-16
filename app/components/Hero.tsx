"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function TextReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: string;
  delay?: number;
  className?: string;
}) {
  const words = children.split(" ");
  return (
    <span className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden inline-block">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 1,
              delay: delay + i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function FloatingParticle({
  x,
  y,
  size,
  delay,
  duration,
  color,
}: {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: color,
        filter: "blur(1px)",
      }}
      animate={{
        y: [0, -30, 0, 15, 0],
        x: [0, 10, -5, 8, 0],
        opacity: [0.3, 0.7, 0.4, 0.6, 0.3],
        scale: [1, 1.2, 0.9, 1.1, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

const particles = [
  { x: 15, y: 25, size: 3, delay: 0, duration: 8, color: "rgba(122,179,85,0.5)" },
  { x: 78, y: 15, size: 2, delay: 1.5, duration: 10, color: "rgba(201,168,76,0.4)" },
  { x: 55, y: 70, size: 4, delay: 0.8, duration: 12, color: "rgba(90,138,63,0.4)" },
  { x: 30, y: 80, size: 2, delay: 2, duration: 9, color: "rgba(168,200,150,0.3)" },
  { x: 85, y: 55, size: 3, delay: 0.4, duration: 11, color: "rgba(122,179,85,0.3)" },
  { x: 10, y: 60, size: 2, delay: 1.2, duration: 7, color: "rgba(201,168,76,0.3)" },
  { x: 65, y: 30, size: 2, delay: 2.5, duration: 13, color: "rgba(90,138,63,0.5)" },
  { x: 40, y: 45, size: 3, delay: 0.6, duration: 9, color: "rgba(168,200,150,0.4)" },
  { x: 90, y: 80, size: 2, delay: 1.8, duration: 8, color: "rgba(122,179,85,0.4)" },
  { x: 20, y: 40, size: 2, delay: 3, duration: 10, color: "rgba(201,168,76,0.3)" },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-radial"
    >
      {/* Animated background mist layers */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        {/* Deep forest atmosphere */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 100% 80% at 50% 100%, rgba(26,46,20,0.8) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 30% 50%, rgba(45,74,34,0.3) 0%, transparent 70%)",
          }}
        />

        {/* Animated mist */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-2/3 pointer-events-none"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "linear-gradient(0deg, rgba(168,200,150,0.08) 0%, rgba(168,200,150,0.03) 50%, transparent 100%)",
            filter: "blur(30px)",
          }}
        />
        <motion.div
          className="absolute top-1/4 left-0 right-0 h-1/2 pointer-events-none"
          animate={{ opacity: [0.2, 0.5, 0.2], x: ["-2%", "2%", "-2%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(122,179,85,0.05) 40%, rgba(168,200,150,0.04) 60%, transparent 100%)",
            filter: "blur(40px)",
          }}
        />
      </motion.div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => (
          <FloatingParticle key={i} {...p} />
        ))}
      </div>

      {/* Decorative botanical SVG lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.svg
          viewBox="0 0 1200 800"
          className="absolute w-full h-full opacity-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.08 }}
          transition={{ duration: 2, delay: 1 }}
        >
          {/* Left leaf vine */}
          <motion.path
            d="M -50 400 C 100 300, 150 200, 200 100 S 250 0, 300 50 C 350 100, 200 250, 100 350 S -100 500, 50 600"
            stroke="url(#vine-gradient)"
            strokeWidth="1.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, delay: 0.5, ease: "easeOut" }}
          />
          {/* Right leaf vine */}
          <motion.path
            d="M 1250 200 C 1100 300, 1050 400, 1000 450 S 950 550, 1000 600 C 1050 650, 1150 500, 1200 400"
            stroke="url(#vine-gradient)"
            strokeWidth="1.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, delay: 1, ease: "easeOut" }}
          />
          {/* Horizontal accent */}
          <motion.path
            d="M 400 750 C 500 730, 600 740, 700 730 S 800 720, 900 740"
            stroke="rgba(201,168,76,0.4)"
            strokeWidth="0.8"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 1.5, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="vine-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3d6b2a" />
              <stop offset="50%" stopColor="#5a8a3f" />
              <stop offset="100%" stopColor="#7ab355" />
            </linearGradient>
          </defs>
        </motion.svg>
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{ y: textY }}
      >
        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9a84c]" />
          <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium">
            Living Art · Since Nature
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9a84c]" />
        </motion.div>

        {/* Main headline */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-light leading-[0.9] tracking-tight mb-6">
          <TextReveal delay={0.5} className="block text-[#f5f0e8] mb-2">
            Where Forest
          </TextReveal>
          <span className="block overflow-hidden">
            <motion.span
              className="block text-gradient-leaf font-normal italic"
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              Becomes Home
            </motion.span>
          </span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 text-base md:text-lg font-light tracking-wide text-[#a8c896] max-w-xl mx-auto leading-relaxed"
        >
          Handcrafted terrariums that breathe, evolve, and tell the story
          of ancient ecosystems — brought into your living space.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
        >
          <motion.a
            href="#collections"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="px-8 py-4 rounded-full text-sm tracking-[0.1em] uppercase font-medium relative overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, #3d6b2a 0%, #2d4a22 100%)",
              border: "1px solid rgba(122,179,85,0.3)",
            }}
          >
            <span className="relative z-10 text-[#f5f0e8]">Explore Collection</span>
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "linear-gradient(135deg, #5a8a3f 0%, #3d6b2a 100%)",
              }}
            />
          </motion.a>

          <motion.a
            href="#craft"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="px-8 py-4 rounded-full text-sm tracking-[0.1em] uppercase font-medium text-[#a8c896] hover:text-[#f5f0e8] transition-colors duration-300"
            style={{ border: "1px solid rgba(168,200,150,0.2)" }}
          >
            Our Craft →
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.25em] uppercase text-[#5a8a3f]">Scroll</span>
          <motion.div
            className="w-px h-12 bg-gradient-to-b from-[#5a8a3f] to-transparent"
            animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ originY: 0 }}
          />
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(0deg, #0a1208 0%, transparent 100%)" }}
      />
    </section>
  );
}
