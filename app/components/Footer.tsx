"use client";

import { motion } from "framer-motion";

const footerLinks = {
  Collections: ["Daintree", "Borneo", "Amazon", "Bespoke"],
  Studio: ["Our Craft", "Philosophy", "Atelier", "Journal"],
  Connect: ["Commission", "Care Guide", "Wholesale", "Press"],
};

export default function Footer() {
  return (
    <footer className="relative border-t overflow-hidden" style={{ borderColor: "rgba(45,74,34,0.3)" }}>
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                <circle cx="16" cy="16" r="15" stroke="url(#footer-logo)" strokeWidth="1.5" />
                <path d="M16 4 C10 8, 6 12, 6 18 C6 24, 10 28, 16 28 C22 28, 26 24, 26 18 C26 12, 22 8, 16 4Z" fill="url(#footer-leaf)" opacity="0.6" />
                <defs>
                  <linearGradient id="footer-logo" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c9a84c" />
                    <stop offset="100%" stopColor="#7ab355" />
                  </linearGradient>
                  <linearGradient id="footer-leaf" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3d6b2a" />
                    <stop offset="100%" stopColor="#1a2e14" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="text-base font-semibold tracking-[0.12em] uppercase text-gradient-gold">
                Terrafinity
              </span>
            </div>
            <p className="text-xs text-[#5a8a3f] leading-relaxed mb-6 font-light max-w-48">
              Living art terrariums crafted with reverence for the ancient forest.
            </p>
            <div className="flex gap-4">
              {["IG", "PI", "TK"].map((s) => (
                <motion.a
                  key={s}
                  href="#"
                  whileHover={{ y: -2, color: "#c9a84c" }}
                  className="text-[10px] tracking-[0.15em] text-[#3d6b2a] hover:text-[#c9a84c] transition-colors duration-300 uppercase"
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-[#3d6b2a] mb-4 font-medium">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4 }}
                      className="text-xs text-[#5a8a3f] hover:text-[#a8c896] transition-colors duration-300 tracking-wide"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(45,74,34,0.2)" }}
        >
          <p className="text-[10px] tracking-[0.15em] uppercase text-[#2d4a22]">
            © 2026 Terrafinity. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Sustainability"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[10px] tracking-[0.12em] uppercase text-[#2d4a22] hover:text-[#5a8a3f] transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
