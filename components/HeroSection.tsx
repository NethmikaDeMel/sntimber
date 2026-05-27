"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HERO_CYCLES } from "@/constants/content";

export default function HeroSection() {
  const [cycleIndex, setCycleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCycleIndex((i) => (i + 1) % HERO_CYCLES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=80')",
        }}
      />

      {/* Right-side blur panel (clip-path diagonal) */}
      <div
        className="absolute top-0 right-0 w-[55%] h-full"
        style={{
          backdropFilter: "blur(8px) brightness(0.65)",
          WebkitBackdropFilter: "blur(8px) brightness(0.65)",
          background:
            "linear-gradient(135deg, rgba(107,63,31,0.25) 0%, rgba(14,30,50,0.7) 100%)",
          clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, transparent 48%, rgba(14,30,50,0.55) 55%, rgba(14,30,50,0.88) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full flex items-center">
        {/* Left: static clear content */}
        <motion.div
          className="flex-1 pr-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          <div
            className="flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] uppercase mb-5"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            <span
              className="block w-7 h-px"
              style={{ background: "var(--wood-light)" }}
            />
            Est. 1987 · Premium Timber
          </div>

          <h1
            className="text-5xl lg:text-7xl font-extrabold leading-none tracking-tight text-white mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Strength<br />
            rooted in<br />
            <em
              className="not-italic"
              style={{ color: "var(--wood-light)", fontStyle: "italic" }}
            >
              nature.
            </em>
          </h1>

          <p
            className="text-base leading-relaxed mb-9 max-w-md"
            style={{
              fontFamily: "var(--font-serif)",
              color: "rgba(255,255,255,0.75)",
            }}
          >
            Sustainably sourced hardwoods and precision-crafted timber products,
            delivered to builders, architects, and artisans across the country.
          </p>

          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => scrollTo("#products")}
              className="btn-primary"
            >
              Explore Products
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3 7h8M7 3l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="btn-outline"
              style={{ color: "white", borderColor: "rgba(255,255,255,0.5)" }}
            >
              Get a Quote
            </button>
          </div>
        </motion.div>

        {/* Right: cycling text */}
        <div className="hidden lg:flex w-[42%] flex-shrink-0 items-center justify-center">
          <div className="relative w-full text-center min-h-[240px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={cycleIndex}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
                className="px-8 py-10 text-center"
              >
                <h2
                  className="text-4xl xl:text-5xl font-extrabold text-white leading-tight tracking-tight mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {HERO_CYCLES[cycleIndex].title
                    .split("\n")
                    .map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < HERO_CYCLES[cycleIndex].title.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                </h2>
                <div
                  className="w-10 h-0.5 mx-auto my-3.5 rounded"
                  style={{ background: "var(--wood-light)" }}
                />
                <p
                  className="text-sm italic leading-relaxed"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--wood-light)",
                    letterSpacing: "0.06em",
                  }}
                >
                  {HERO_CYCLES[cycleIndex].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        style={{
          color: "rgba(255,255,255,0.5)",
          fontFamily: "var(--font-sans)",
          fontSize: "0.7rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M10 4v12M4 10l6 6 6-6"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
        </svg>
        Scroll
      </motion.div>
    </section>
  );
}
