"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Source",
    description:
      "We travel to partner nurseries in Southeast Asia and South America to select specimens by hand. Only plants with provenance and ethical cultivation make it into a Terrafinity piece.",
    icon: "🌿",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Every terrarium begins as a botanical sketch. Our design team studies the natural layering of the biome — canopy, understory, floor — to recreate authentic depth.",
    icon: "✦",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Glass is hand-blown or precision-cut to our specification. The substrate is layered with geological precision: drainage stone, activated charcoal, living soil, leaf litter.",
    icon: "⬡",
  },
  {
    number: "04",
    title: "Cultivate",
    description:
      "Before shipping, every terrarium lives in our atelier for six weeks. We observe, adjust, and care until the micro-ecosystem reaches equilibrium.",
    icon: "◯",
  },
];

function StepItem({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="flex gap-8 group"
    >
      {/* Step number column */}
      <div className="flex flex-col items-center">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 group-hover:scale-110"
          style={{
            background: "rgba(45,74,34,0.4)",
            border: "1px solid rgba(90,138,63,0.3)",
          }}
        >
          <span className="text-xs font-semibold tracking-widest text-[#7ab355]">
            {step.number}
          </span>
        </div>
        {index < steps.length - 1 && (
          <motion.div
            className="w-px flex-1 mt-4"
            style={{
              background: "linear-gradient(180deg, rgba(90,138,63,0.3) 0%, transparent 100%)",
              minHeight: "60px",
            }}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, delay: index * 0.12 + 0.3, ease: "easeOut" }}
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-12">
        <h3 className="text-2xl font-light tracking-tight text-[#f5f0e8] mb-3 flex items-center gap-3">
          {step.title}
          <span className="text-lg opacity-50">{step.icon}</span>
        </h3>
        <p className="text-[#a8c896] leading-relaxed font-light text-sm">{step.description}</p>
      </div>
    </motion.div>
  );
}

export default function Craft() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-15%" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section id="craft" ref={sectionRef} className="relative py-32 md:py-40 overflow-hidden">
      {/* Background atmosphere */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: parallaxY }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 80% 50%, rgba(26,46,20,0.4) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 10% 60%, rgba(45,74,34,0.2) 0%, transparent 60%)",
          }}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: header + visual */}
          <div>
            <div ref={headRef}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={headInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#c9a84c]" />
                <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c]">
                  Our Process
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={headInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl md:text-5xl font-light tracking-tight text-[#f5f0e8] leading-[1.1] mb-6"
              >
                Craft as
                <br />
                <span className="text-gradient-gold italic">Reverence</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={headInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-[#a8c896] leading-relaxed font-light"
              >
                We do not assemble terrariums. We compose ecosystems. Every decision
                — from substrate to light spectrum — is guided by the ecology of the
                biome we are recreating.
              </motion.p>
            </div>

            {/* Large decorative element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={headInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 relative"
            >
              <div
                className="rounded-3xl overflow-hidden relative"
                style={{
                  height: "360px",
                  background: "linear-gradient(135deg, #1a2e14 0%, #0d1a0b 100%)",
                  border: "1px solid rgba(90,138,63,0.15)",
                }}
              >
                {/* Atmospheric visual */}
                <svg viewBox="0 0 600 360" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
                  <defs>
                    <radialGradient id="atmo-gradient" cx="50%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#3d6b2a" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#0a1208" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="mist-gradient" cx="50%" cy="80%" r="60%">
                      <stop offset="0%" stopColor="#a8c896" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#a8c896" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <rect width="600" height="360" fill="url(#atmo-gradient)" />
                  <rect width="600" height="360" fill="url(#mist-gradient)" />

                  {/* Large terrarium vessel */}
                  <path
                    d="M 180 340 L 160 120 Q 160 60, 300 60 Q 440 60, 440 120 L 420 340 Z"
                    fill="rgba(122,179,85,0.06)"
                    stroke="rgba(122,179,85,0.25)"
                    strokeWidth="1.5"
                  />

                  {/* Flora inside */}
                  <path d="M 300 320 C 300 320, 260 260, 260 200 S 280 140, 300 130" stroke="rgba(122,179,85,0.6)" strokeWidth="2" fill="none" />
                  <path d="M 300 320 C 300 320, 340 260, 340 200 S 320 140, 300 130" stroke="rgba(122,179,85,0.6)" strokeWidth="2" fill="none" />
                  <path d="M 260 200 C 220 185, 200 205, 225 218 Z" fill="rgba(90,138,63,0.5)" />
                  <path d="M 340 190 C 380 175, 400 195, 375 208 Z" fill="rgba(90,138,63,0.5)" />
                  <path d="M 265 230 C 230 218, 215 235, 238 244 Z" fill="rgba(90,138,63,0.4)" />
                  <path d="M 335 225 C 370 212, 385 228, 362 238 Z" fill="rgba(90,138,63,0.4)" />
                  <path d="M 280 160 C 255 145, 245 162, 263 170 Z" fill="rgba(122,179,85,0.4)" />
                  <path d="M 320 155 C 345 140, 355 157, 337 165 Z" fill="rgba(122,179,85,0.4)" />

                  {/* Ground layer */}
                  <ellipse cx="300" cy="325" rx="110" ry="10" fill="rgba(45,74,34,0.4)" />
                  <ellipse cx="300" cy="318" rx="80" ry="6" fill="rgba(61,107,42,0.3)" />

                  {/* Mist wisps */}
                  <ellipse cx="300" cy="300" rx="70" ry="18" fill="rgba(168,200,150,0.06)" />
                  <ellipse cx="280" cy="285" rx="50" ry="12" fill="rgba(168,200,150,0.04)" />

                  {/* Gold accent top of vessel */}
                  <path
                    d="M 200 120 Q 300 80, 400 120"
                    stroke="rgba(201,168,76,0.3)"
                    strokeWidth="1"
                    fill="none"
                  />

                  {/* Floating spores */}
                  {[
                    [220, 200], [350, 170], [240, 150], [370, 240], [290, 250]
                  ].map(([cx, cy], i) => (
                    <motion.circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r="2"
                      fill="rgba(168,200,150,0.5)"
                      animate={{ cy: [cy, cy - 20, cy], opacity: [0.3, 0.7, 0.3] }}
                      transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.7 }}
                    />
                  ))}
                </svg>

                {/* Corner detail */}
                <div className="absolute top-4 right-4 text-[10px] tracking-[0.2em] uppercase text-[#5a8a3f] opacity-60">
                  Atelier Preview
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: steps */}
          <div className="pt-0 lg:pt-20">
            {steps.map((step, index) => (
              <StepItem key={step.number} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
