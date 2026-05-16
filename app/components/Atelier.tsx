"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const testimonials = [
  {
    quote:
      "A Terrafinity piece is the only thing in our apartment that our guests ask about every single time they visit. It has become the heart of our home.",
    author: "Elena V.",
    location: "Milan, Italy",
  },
  {
    quote:
      "I've collected art for twenty years. This is the first piece that talks back. It grows, it mists, it breathes. Nothing else I own does that.",
    author: "James W.",
    location: "New York, USA",
  },
  {
    quote:
      "The care and knowledge that went into our Borneo piece is extraordinary. Delivered with a care manual written like a love letter to the forest.",
    author: "Naoko T.",
    location: "Tokyo, Japan",
  },
];

function TestimonialCard({
  item,
  index,
}: {
  item: (typeof testimonials)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden group"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(90,138,63,0.08) 0%, transparent 70%)",
        }}
      />

      <svg
        className="absolute top-8 right-8 opacity-10"
        width="48"
        height="36"
        viewBox="0 0 48 36"
        fill="none"
      >
        <path
          d="M0 36V22.5C0 16.5 1.5 11.25 4.5 6.75C7.5 2.25 12 0 18 0L21 4.5C17 5.5 14 7.75 12 11.25C10 14.75 9 18.5 9 22.5H18V36H0ZM27 36V22.5C27 16.5 28.5 11.25 31.5 6.75C34.5 2.25 39 0 45 0L48 4.5C44 5.5 41 7.75 39 11.25C37 14.75 36 18.5 36 22.5H45V36H27Z"
          fill="#7ab355"
        />
      </svg>

      <blockquote className="text-[#f5f0e8] font-light leading-relaxed mb-6 text-sm md:text-base">
        "{item.quote}"
      </blockquote>

      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full"
          style={{
            background: "linear-gradient(135deg, #3d6b2a, #1a2e14)",
            border: "1px solid rgba(122,179,85,0.3)",
          }}
        />
        <div>
          <div className="text-sm font-medium text-[#f5f0e8]">{item.author}</div>
          <div className="text-xs text-[#5a8a3f] tracking-wider">{item.location}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Atelier() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-15%" });
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-15%" });

  return (
    <section id="atelier" className="relative py-32 md:py-40 section-fade overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(201,168,76,0.2), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div ref={headRef} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#c9a84c]" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c]">
              The Atelier
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#c9a84c]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-light tracking-tight text-[#f5f0e8] mb-4"
          >
            Trusted by
            <br />
            <span className="text-gradient-gold italic">Collectors Worldwide</span>
          </motion.h2>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {testimonials.map((item, index) => (
            <TestimonialCard key={item.author} item={item} index={index} />
          ))}
        </div>

        {/* CTA Block */}
        <div ref={ctaRef} className="relative">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={ctaInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl overflow-hidden relative text-center py-20 px-8"
            style={{
              background: "linear-gradient(135deg, #1a2e14 0%, #0d1a0b 50%, #1a2e14 100%)",
              border: "1px solid rgba(90,138,63,0.15)",
            }}
          >
            {/* Atmospheric layers */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(45,74,34,0.5) 0%, transparent 70%)",
              }}
            />

            {/* Animated gold accent line */}
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(201,168,76,0.5), transparent)",
                width: "60%",
              }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9a84c]" />
                <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
                  <circle cx="16" cy="16" r="15" stroke="url(#cta-logo)" strokeWidth="1.5" />
                  <path d="M16 4 C10 8, 6 12, 6 18 C6 24, 10 28, 16 28 C22 28, 26 24, 26 18 C26 12, 22 8, 16 4Z" fill="url(#cta-leaf)" opacity="0.6" />
                  <defs>
                    <linearGradient id="cta-logo" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#c9a84c" />
                      <stop offset="100%" stopColor="#7ab355" />
                    </linearGradient>
                    <linearGradient id="cta-leaf" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3d6b2a" />
                      <stop offset="100%" stopColor="#1a2e14" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9a84c]" />
              </div>

              <h3 className="text-3xl md:text-5xl font-light tracking-tight text-[#f5f0e8] mb-4">
                Commission Your
                <br />
                <span className="text-gradient-gold italic">Living Sculpture</span>
              </h3>

              <p className="text-[#a8c896] font-light max-w-lg mx-auto mb-10 leading-relaxed">
                Each Terrafinity is made to order. We work with you to understand your space,
                your aesthetic, and the story you want to tell — then we bring it to life.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.a
                  href="mailto:hello@terrafinity.com"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-10 py-4 rounded-full text-sm tracking-[0.1em] uppercase font-medium relative overflow-hidden group"
                  style={{
                    background: "linear-gradient(135deg, #c9a84c 0%, #a87e30 100%)",
                  }}
                >
                  <span className="relative z-10 text-[#0a1208]">Begin Your Commission</span>
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: "linear-gradient(135deg, #e8c96a 0%, #c9a84c 100%)",
                    }}
                  />
                </motion.a>

                <motion.a
                  href="#collections"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-4 rounded-full text-sm tracking-[0.1em] uppercase font-medium text-[#a8c896] hover:text-[#f5f0e8] transition-colors duration-300"
                  style={{ border: "1px solid rgba(168,200,150,0.2)" }}
                >
                  View Catalogue
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
