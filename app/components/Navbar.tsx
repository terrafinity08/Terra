"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Collections", href: "#collections" },
  { label: "Craft", href: "#craft" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Atelier", href: "#atelier" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-nav py-3" : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <div className="relative w-8 h-8">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <circle cx="16" cy="16" r="15" stroke="url(#logo-gradient)" strokeWidth="1.5" />
                <path
                  d="M16 4 C10 8, 6 12, 6 18 C6 24, 10 28, 16 28 C22 28, 26 24, 26 18 C26 12, 22 8, 16 4Z"
                  fill="url(#leaf-fill)"
                  opacity="0.6"
                />
                <path
                  d="M16 8 C16 8, 22 14, 22 20 C22 24, 19 27, 16 27"
                  stroke="url(#logo-gradient)"
                  strokeWidth="1"
                  fill="none"
                />
                <path
                  d="M16 12 C13 15, 10 18, 11 23"
                  stroke="rgba(168,200,150,0.5)"
                  strokeWidth="0.8"
                  fill="none"
                />
                <defs>
                  <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c9a84c" />
                    <stop offset="100%" stopColor="#7ab355" />
                  </linearGradient>
                  <linearGradient id="leaf-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3d6b2a" />
                    <stop offset="100%" stopColor="#1a2e14" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="text-lg font-semibold tracking-[0.12em] uppercase text-gradient-gold">
              Terrafinity
            </span>
          </motion.a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
                className="text-sm tracking-[0.08em] uppercase text-[#a8c896] hover:text-[#f5f0e8] transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-[#c9a84c] to-[#7ab355] group-hover:w-full transition-all duration-400" />
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <motion.a
              href="#collections"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2 rounded-full text-sm tracking-[0.06em] uppercase font-medium glass-button text-[#c9a84c] hover:bg-[rgba(201,168,76,0.15)] transition-all duration-300 border-[rgba(201,168,76,0.3)]"
              style={{ border: "1px solid rgba(201,168,76,0.3)" }}
            >
              Explore
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[#a8c896] hover:text-[#f5f0e8] transition-colors p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span
                className={`block h-px bg-current transition-all duration-300 origin-center ${
                  menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block h-px bg-current transition-all duration-300 ${
                  menuOpen ? "opacity-0 w-0" : ""
                }`}
              />
              <span
                className={`block h-px bg-current transition-all duration-300 origin-center ${
                  menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 bottom-0 z-40 glass-nav flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-light tracking-[0.12em] uppercase text-[#f5f0e8] hover:text-gradient-gold transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#collections"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              onClick={() => setMenuOpen(false)}
              className="mt-4 px-8 py-3 rounded-full border text-[#c9a84c] text-sm tracking-[0.1em] uppercase"
              style={{ border: "1px solid rgba(201,168,76,0.4)" }}
            >
              Explore Collection
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
