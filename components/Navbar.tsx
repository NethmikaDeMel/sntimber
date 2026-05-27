"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/constants/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-6 transition-all duration-300 ${
          scrolled ? "glass shadow-md" : ""
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between h-[72px]">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick("#hero"); }}
            className="flex items-center gap-2.5"
            style={{ fontFamily: "var(--font-display)", color: "var(--brand-blue)" }}
          >
            <div
              className="w-9 h-9 rounded-[10px] flex items-center justify-center text-white text-base"
              style={{ background: "var(--brand-blue)" }}
            >
              🌲
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight leading-none">S N Timber</span>
              <span
                className="block text-[10px] font-normal tracking-[0.14em] uppercase leading-none mt-0.5"
                style={{ color: "var(--slate)" }}
              >
                Stores
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1 list-none">
            {NAV_LINKS.slice(0, -1).map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 hover:bg-[var(--brand-blue-glow)]"
                  style={{ color: "var(--slate)", fontFamily: "var(--font-sans)" }}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => handleNavClick("#contact")}
                className="btn-primary ml-2 !py-2.5"
              >
                Contact Us
              </button>
            </li>
          </ul>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2 bg-transparent border-none cursor-pointer"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-6 h-0.5 rounded block transition-all duration-300"
                style={{ background: "var(--wood-dark)" }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[72px] left-0 right-0 z-40 glass px-6 pb-8 pt-5 flex flex-col gap-1 shadow-lg"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-base font-medium px-4 py-3 rounded-lg text-left transition-all hover:bg-[var(--brand-blue-glow)]"
                style={{ color: "var(--slate)", fontFamily: "var(--font-sans)" }}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
