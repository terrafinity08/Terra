"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const collections = [
  {
    id: "01",
    name: "Daintree",
    subtitle: "Ancient Canopy",
    description:
      "Inspired by Australia's oldest rainforest. Ancient ferns and primitive flora encased in hand-blown borosilicate glass.",
    dimensions: "45 × 45 × 90 cm",
    flora: "Staghorn Fern · Selaginella · Tree Moss",
    price: "From $1,200",
    accent: "#7ab355",
    gradient: "from-[#1a2e14] to-[#0a1208]",
    tag: "Best Seller",
  },
  {
    id: "02",
    name: "Borneo",
    subtitle: "Cloud Forest",
    description:
      "The world's most biodiverse island, recreated. Perpetual mist drifts through layered epiphytes and jewel orchids.",
    dimensions: "60 × 60 × 120 cm",
    flora: "Jewel Orchid · Begonia · Cloud Moss",
    price: "From $2,400",
    accent: "#c9a84c",
    gradient: "from-[#2a1f0a] to-[#0a1208]",
    tag: "Signature",
  },
  {
    id: "03",
    name: "Amazon",
    subtitle: "Living Rainforest",
    description:
      "A self-sustaining micro-ecosystem. Carnivorous specimens and rare aroids in a monolithic architectural frame.",
    dimensions: "80 × 40 × 150 cm",
    flora: "Nepenthes · Philodendron · Sphagnum",
    price: "From $3,800",
    accent: "#a8c896",
    gradient: "from-[#0d1a0b] to-[#080e06]",
    tag: "Limited Edition",
  },
];

function CollectionCard({
  collection,
  index,
}: {
  collection: (typeof collections)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div
        className="relative rounded-3xl overflow-hidden glass-card p-8 md:p-10 h-full flex flex-col"
        style={{ minHeight: "480px" }}
      >
        {/* Background gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${collection.gradient} opacity-80`}
        />

        {/* Animated accent glow */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${collection.accent}15 0%, transparent 70%)`,
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase font-medium opacity-60 text-[#a8c896]">
                Collection {collection.id}
              </span>
              <h3
                className="text-3xl md:text-4xl font-light tracking-tight mt-1"
                style={{ color: "#f5f0e8" }}
              >
                {collection.name}
              </h3>
              <p className="text-sm tracking-[0.1em] uppercase mt-1" style={{ color: collection.accent }}>
                {collection.subtitle}
              </p>
            </div>
            <div
              className="px-3 py-1.5 rounded-full text-[10px] tracking-[0.15em] uppercase font-medium"
              style={{
                background: `${collection.accent}18`,
                border: `1px solid ${collection.accent}30`,
                color: collection.accent,
              }}
            >
              {collection.tag}
            </div>
          </div>

          {/* Botanical illustration placeholder */}
          <div className="flex-1 flex items-center justify-center mb-8">
            <div className="relative w-40 h-40">
              <motion.svg
                viewBox="0 0 160 160"
                className="w-full h-full"
                whileHover={{ scale: 1.05, rotate: 3 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
              >
                {/* Glass vessel */}
                <ellipse cx="80" cy="145" rx="35" ry="5" fill={`${collection.accent}20`} />
                <path
                  d="M 45 140 L 35 60 Q 35 20, 80 20 Q 125 20, 125 60 L 115 140 Z"
                  fill="none"
                  stroke={`${collection.accent}40`}
                  strokeWidth="1.5"
                />
                <path
                  d="M 45 140 L 35 60 Q 35 20, 80 20 Q 125 20, 125 60 L 115 140 Z"
                  fill={`${collection.accent}08`}
                />
                {/* Interior flora */}
                <motion.path
                  d="M 80 130 C 80 130, 60 100, 65 70 S 80 50, 80 50"
                  stroke={collection.accent}
                  strokeWidth="1.2"
                  fill="none"
                  opacity="0.7"
                  animate={{ d: ["M 80 130 C 80 130, 60 100, 65 70 S 80 50, 80 50", "M 80 130 C 80 130, 62 98, 67 68 S 82 48, 80 50", "M 80 130 C 80 130, 60 100, 65 70 S 80 50, 80 50"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.path
                  d="M 80 130 C 80 130, 100 100, 95 70 S 80 50, 80 50"
                  stroke={collection.accent}
                  strokeWidth="1.2"
                  fill="none"
                  opacity="0.7"
                  animate={{ d: ["M 80 130 C 80 130, 100 100, 95 70 S 80 50, 80 50", "M 80 130 C 80 130, 98 102, 93 72 S 78 52, 80 50", "M 80 130 C 80 130, 100 100, 95 70 S 80 50, 80 50"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                />
                {/* Leaves */}
                <path d="M 65 80 C 45 70, 40 85, 55 90 Z" fill={collection.accent} opacity="0.5" />
                <path d="M 95 75 C 115 65, 120 80, 105 85 Z" fill={collection.accent} opacity="0.5" />
                <path d="M 70 95 C 52 88, 48 100, 62 103 Z" fill={collection.accent} opacity="0.4" />
                {/* Mist effect */}
                <ellipse cx="80" cy="120" rx="25" ry="8" fill={`${collection.accent}12`} />
                <ellipse cx="80" cy="112" rx="18" ry="5" fill={`${collection.accent}08`} />
              </motion.svg>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm leading-relaxed text-[#a8c896] mb-6 font-light">
            {collection.description}
          </p>

          {/* Specs */}
          <div className="space-y-2 mb-6">
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#5a8a3f] w-24">
                Dimensions
              </span>
              <span className="text-xs text-[#a8c896]">{collection.dimensions}</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#5a8a3f] w-24 shrink-0">
                Flora
              </span>
              <span className="text-xs text-[#a8c896]">{collection.flora}</span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px mb-6" style={{ background: `${collection.accent}20` }} />

          {/* Footer */}
          <div className="flex items-center justify-between">
            <span className="text-xl font-light" style={{ color: collection.accent }}>
              {collection.price}
            </span>
            <motion.button
              whileHover={{ scale: 1.05, x: 4 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 text-xs tracking-[0.1em] uppercase font-medium text-[#f5f0e8] hover:text-[#c9a84c] transition-colors duration-300"
            >
              Enquire
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7H13M8 2L13 7L8 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Collections() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-15%" });

  return (
    <section id="collections" className="relative py-32 md:py-40 section-fade">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div ref={headRef} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#5a8a3f]" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#5a8a3f]">
              Curated Collections
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#5a8a3f]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-light tracking-tight text-[#f5f0e8] mb-4"
          >
            Three Worlds,
            <br />
            <span className="text-gradient-leaf italic">One Vision</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[#a8c896] text-base font-light max-w-lg mx-auto leading-relaxed"
          >
            Each collection is a distinct biome — a world you can hold. Designed for those
            who see nature as the ultimate luxury.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {collections.map((collection, index) => (
            <CollectionCard key={collection.id} collection={collection} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
