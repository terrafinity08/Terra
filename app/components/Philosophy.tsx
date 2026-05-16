"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const stats = [
  { value: "12+", label: "Years of Craft", sub: "Established 2012" },
  { value: "340+", label: "Pieces Created", sub: "Each one unique" },
  { value: "23", label: "Species Sourced", sub: "Ethically cultivated" },
  { value: "6 Wks", label: "Atelier Care", sub: "Before every delivery" },
];

function StatItem({ stat, index }: { stat: (typeof stats)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="text-center group"
    >
      <div
        className="text-5xl md:text-6xl font-light tracking-tight mb-2 text-gradient-gold group-hover:scale-105 transition-transform duration-300 inline-block"
      >
        {stat.value}
      </div>
      <div className="text-sm tracking-[0.12em] uppercase text-[#f5f0e8] mb-1">{stat.label}</div>
      <div className="text-xs text-[#5a8a3f] tracking-wider">{stat.sub}</div>
    </motion.div>
  );
}

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-15%" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const quoteRef = useRef<HTMLDivElement>(null);
  const quoteInView = useInView(quoteRef, { once: true, margin: "-15%" });

  return (
    <section id="philosophy" ref={sectionRef} className="relative py-32 md:py-40 overflow-hidden">
      {/* Background */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 100% 80% at 50% 50%, rgba(26,46,20,0.5) 0%, rgba(10,18,8,0) 70%)",
          }}
        />
      </motion.div>

      {/* Decorative line pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-5">
        <svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1={150 * i}
              y1="0"
              x2={150 * i + 200}
              y2="800"
              stroke="#7ab355"
              strokeWidth="0.5"
            />
          ))}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 mb-24 md:mb-32">
          {stats.map((stat, index) => (
            <StatItem key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        {/* Divider */}
        <div className="h-px mb-24 md:mb-32 mx-auto max-w-lg" style={{ background: "linear-gradient(90deg, transparent, rgba(90,138,63,0.3), transparent)" }} />

        {/* Philosophy quote */}
        <div ref={quoteRef} className="text-center max-w-4xl mx-auto mb-24 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={quoteInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3 mb-10"
          >
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#5a8a3f]" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#5a8a3f]">Philosophy</span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#5a8a3f]" />
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            animate={quoteInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl md:text-5xl font-light text-[#f5f0e8] leading-[1.25] tracking-tight mb-8"
          >
            "Nature does not hurry,
            <br />
            <span className="text-gradient-leaf italic">yet everything is accomplished."</span>
          </motion.blockquote>

          <motion.cite
            initial={{ opacity: 0 }}
            animate={quoteInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="not-italic text-xs tracking-[0.25em] uppercase text-[#5a8a3f]"
          >
            — Lao Tzu · Our guiding principle
          </motion.cite>
        </div>

        {/* Two column philosophy text */}
        <div ref={headRef} className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={headInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-xl font-light text-[#f5f0e8] mb-4 tracking-tight">
              Slow Design
            </h3>
            <p className="text-[#a8c896] leading-relaxed font-light text-sm">
              In a world of instant gratification, Terrafinity practices restraint. We take
              months to design a collection, weeks to prepare each piece, and a lifetime
              to study the ecosystems we work with. This patience is not a limitation —
              it is our greatest luxury.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={headInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-xl font-light text-[#f5f0e8] mb-4 tracking-tight">
              Ethical Sourcing
            </h3>
            <p className="text-[#a8c896] leading-relaxed font-light text-sm">
              Every plant in a Terrafinity terrarium comes with a story. We partner only
              with nurseries that practice responsible propagation. No wild collection.
              No habitat damage. We believe that true luxury must leave the earth better
              than we found it.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
